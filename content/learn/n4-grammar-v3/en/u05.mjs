export default {
 G027:{
  id:'G027',
  strandLabel:'Interaction & Politeness · Formal Obligation (なければならない)',
  meaning:{
   heading:'State an objective obligation rooted in rules or formal duties.',
   lead:'Literally, ==〜なければならない== means “if you do not do it, it will not turn out right”—two negatives combining into **“must / have to”**! Among all N4 obligation patterns, this one sounds the **most formal, objective, and standard**—common in workplace policies, schools, forms, and news.',
   beforeAfter:{
    beforeLabel:'Plain action',
    beforeText:'初日[しょにち]までに申込書[もうしこみしょ]を出[だ]します。',
    beforeIsJapanese:true,
    beforeSub:'I submit the application form by the first day.',
    afterLabel:'Formal obligation (なければならない)',
    afterJa:'初日[しょにち]までに申込書[もうしこみしょ]を==出[だ]さなければなりません==。',
    afterSub:'You must submit the application form by the first day.',
   },
   breakdownTitle:'Sentence breakdown · V-ない (い → ければ) + なりません',
   tokens:[
    {ja:'初日[しょにち]までに',role:'Deadline',literal:'by the first day'},
    {ja:'申込書[もうしこみしょ]を出[だ]さな',role:'V-ない stem (drop い)',literal:'not submit the form'},
    {ja:'==ければなりません==',role:'Formal obligation',literal:'must / have to',focus:true},
   ],
   contextSignals:['〜までに (by deadline)','必[かなら]ず (definitely / must)','ルールで (by rule)','〜なければなりません'],
  },
  formation:{
   heading:'Change V-ない by swapping い → ければ, then add なりません.',
   lead:'Follow the chain: **dictionary V → V-ない → swap い to **==ければ==** + **==なりません==. Watch the irregulars: **する → しなければなりません** and **来[く]る → **==来[こ]なければなりません== (pronounced ko!).',
   chainTitle:'Dictionary V → V-ない → V-なければなりません',
   chainKind:'transform',
   steps:[
    {form:'出[だ]す',label:'Dictionary form'},
    {form:'出[だ]さない',label:'ない-form'},
    {form:'==出[だ]さなければなりません==',label:'い → ければ + なりません',focus:true},
   ],
   tables:[
    {
     heading:'Formation across verb groups',
     headers:['Group','ない-form','〜なければなりません','Meaning'],
     rows:[
      {
       cells:['Group 1','出[だ]さない / 行[い]かない','==出[だ]さなければなりません== / ==行[い]かなければなりません==','must submit / must go'],
       jaCols:[1,2],
      },
      {
       cells:['Group 2','覚[おぼ]えない / 見[み]ない','==覚[おぼ]えなければなりません== / ==見[み]なければなりません==','must memorize / must look'],
       jaCols:[1,2],
      },
      {
       cells:['Group 3','しない / 来[こ]ない','==しなければなりません== / ==来[こ]なければなりません==','must do / must come'],
       jaCols:[1,2],
       badge:{text:'来[こ]なければ',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Key rule:** Even though it contains two negatives (**なければ** + **なりません**), it means **MUST do**, never “must not”! Use **〜てはいけません** for prohibition and **〜なくてもいいです** for “don’t have to.”',
   qa:[
    {speaker:'A',ja:'レポートはいつまでに==出[だ]さなければなりませんか==。',translation:'By when do we have to submit the report?'},
    {speaker:'B',ja:'金曜日[きんようび]の五時[ごじ]までに==出[だ]さなければなりません==。',translation:'You must submit it by five o’clock on Friday.'},
   ],
  },
  examples:{
   heading:'The cleanest choice for official notices, organizational rules, and formal writing.',
   lead:'Notice how **〜なければならない** stresses **external rules and objective duties** rather than casual personal feelings.',
   sentence:{
    label:'Sentence · Volunteer registration rule',
    ja:'ボランティアは初日[しょにち]までに申込書[もうしこみしょ]を==出[だ]さなければなりません==。',
    translation:'Volunteers must submit their application form by the first day.',
    note:'出[だ]す → 出[だ]さない → 出[だ]さなければなりません.',
   },
   dialogue:{
    label:'Dialogue · At an administrative desk',
    turns:[
     {speaker:'A',ja:'ビザの更新[こうしん]には何[なに]が必要[ひつよう]ですか。',translation:'What is required to renew a visa?'},
     {speaker:'B',ja:'パスポートと写真[しゃしん]を==持[も]って来[こ]なければなりません==。',translation:'You must bring your passport and a photo.'},
    ],
    note:'持[も]って来[く]る → 持[も]って来[こ]ない → 持[も]って来[こ]なければなりません (reading こ!).',
   },
   reading:{
    label:'Short reading · Official JLPT exam rules',
    ja:'試験[しけん]の当日[とうじつ]は、開始[かいし]の三十分前[さんじゅっぷんまえ]までに会場[かいじょう]に==着[つ]かなければなりません==。また、教室[きょうしつ]に入[はい]る前[まえ]に、スマートフォンなどの電源[でんげん]を==切[き]らなければなりません==。受験票[じゅけんひょう]を忘[わす]れないように気[き]をつけましょう。',
    translation:'On exam day, examinees must arrive at the venue at least thirty minutes before the start. In addition, before entering the classroom, phones and other devices must be powered off. Let’s be careful not to forget our test vouchers.',
    note:'In written guidelines, 〜なければなりません sets a clear, formal tone.',
   },
   comparison:{
    heading:'Quick Choice Map · 3 Levels of Obligation (JLPT N4)',
    columns:[
     {label:'〜なければならない',tone:'mint'},
     {label:'〜なければいけない',tone:'sky'},
     {label:'〜なくてはいけない',tone:'sand'},
    ],
    rows:[
     {aspect:'Formality',cells:['**Most formal / official** (rules, writing)','**Everyday polite / work** (neutral)','**Conversational / personal** (natural speech)']},
     {aspect:'Casual shortcut',cells:['〜なきゃ (rare in writing)','〜なきゃ (very common)','〜なくちゃ (casual)']},
     {aspect:'Example',ja:true,cells:['規則[きそく]を==守[まも]らなければならない==。','そろそろ==帰[かえ]らなければいけません==。','今日[きょう]中[じゅう]に==出[だ]さなくてはいけません==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Build from V-ない, not dictionary form',
     wrong:'明日[あした]までにこの書類[しょるい]を出[だ]すなければなりません。',
     right:'明日[あした]までにこの書類[しょるい]を==出[だ]さなければなりません==。',
     reason:'The stem before なければ always comes from **V-ない** (出[だ]さない → 出[だ]さなければ), never dictionary form 出[だ]す.',
    },
    {
     kind:'boundary',
     badge:'Must (なければならない) ≠ don’t have to (なくてもいい)',
     wrong:'入場[にゅうじょう]は無料[むりょう]ですから、お金[かね]を払[はら]わなければなりません。',
     right:'入場[にゅうじょう]は無料[むりょう]ですから、お金[かね]を==払[はら]わなくてもいいです==。',
     reason:'Because admission is free, you don’t have to pay—use **〜なくてもいいです**. なければなりません means payment is mandatory.',
    },
   ],
  },
  writing:{
   heading:'Write one official rule at your school, campus, or workplace.',
   prompt:'Write 1–2 sentences using V-なければなりません about a deadline, registration, or policy.',
   starter:'（time / place）は、（object）を（V-ない without い）==なければなりません==。',
   aids:[
    {ja:'〜までに',meaning:'by (deadline)'},
    {ja:'出[だ]さなければなりません',meaning:'must submit'},
    {ja:'守[まも]らなければなりません',meaning:'must follow'},
    {ja:'持[も]って来[こ]なければなりません',meaning:'must bring'},
   ],
   placeholder:'Write your official rule here…',
   rubric:[
    'Builds from V-ない (dropping い) + ければなりません.',
    'Expresses genuine obligation rather than prohibition or optionality.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pattern',value:'V-ない (い→==ければ==) + ==なりません==',isJa:true},
    {key:'Past',value:'〜なければ==なりませんでした==',isJa:true},
    {key:'来る',value:'==来[こ]なければなりません==',isJa:true},
    {key:'Register',value:'Formal / Written & Procedures'},
   ],
   exceptionTitle:'Two negatives = MUST!',
   exceptionBody:'Do not be fooled by なければ + なりません: together they mean **must / have to**, not “must not.”',
   reminder:{ja:'約束[やくそく]の時間[じかん]は==守[まも]らなければなりません==。',translation:'You must keep your appointed time.'},
   relatedTitle:'Obligation & permission family',
   related:[
    {ja:'〜なければいけない',meaning:'have to (everyday)'},
    {ja:'〜なくてはいけない',meaning:'have to (spoken)'},
    {ja:'〜なくてもいい',meaning:'don’t have to'},
    {ja:'〜てはいけない',meaning:'must not'},
   ],
  },
  practiceLead:'Convert the verb to V-ない, swap い → ければ + なりません, and separate obligation (なければならない) from optionality (なくてもいい) and prohibition (てはいけない).',
 },

 G028:{
  id:'G028',
  strandLabel:'Interaction & Politeness · Everyday Necessity (なければいけない)',
  meaning:{
   heading:'Express practical everyday obligations or personal duties.',
   lead:'Equivalent in meaning to 〜なければならない, ==〜なければいけない== (**〜なければいけません**) feels **closer to everyday spoken Japanese**! It sounds completely natural when excusing yourself to head home, reminding someone of tidy desk rules, or naming daily tasks.',
   beforeAfter:{
    beforeLabel:'Plain action',
    beforeText:'使[つか]ったはさみを棚[たな]に戻[もど]します。',
    beforeIsJapanese:true,
    beforeSub:'I put the used scissors back on the shelf.',
    afterLabel:'Everyday necessity (なければいけません)',
    afterJa:'使[つか]ったはさみは、すぐ棚[たな]に==戻[もど]さなければいけません==。',
    afterSub:'You have to put used scissors right back on the shelf.',
   },
   breakdownTitle:'Sentence breakdown · V-ない (い → ければ) + いけません',
   tokens:[
    {ja:'使[つか]ったはさみは',role:'Topic',literal:'used scissors'},
    {ja:'すぐ棚[たな]に戻[もど]さな',role:'V-ない stem (drop い)',literal:'not return to shelf'},
    {ja:'==ければいけません==',role:'Everyday obligation',literal:'have to / must',focus:true},
   ],
   contextSignals:['もう〜なければいけません','すぐ〜なければいけません','〜なきゃ (casual)','明日[あした]までに'],
  },
  formation:{
   heading:'Change V-ない by swapping い → ければ, then add いけません.',
   lead:'In casual chat with close friends, **なければいけない** is often shortened to ==〜なきゃ== (`もう帰[かえ]らなきゃ！` = “Gotta head home!”). In polite settings and written exams, always use the full form **〜なければいけません**.',
   chainTitle:'Dictionary V → V-ない → V-なければいけません',
   chainKind:'transform',
   steps:[
    {form:'戻[もど]す / 帰[かえ]る',label:'Dictionary form'},
    {form:'戻[もど]さない / 帰[かえ]らない',label:'ない-form'},
    {form:'==戻[もど]さなければいけません==',label:'Have to return',focus:true},
   ],
   tables:[
    {
     heading:'Registers of 〜なければいけない',
     headers:['Level','Form','Example sentence','Meaning'],
     rows:[
      {
       cells:['Everyday polite','V-なければ==いけません==','もう八時[はちじ]なので、そろそろ==帰[かえ]らなければいけません==。','It’s eight already, so I have to head home soon.'],
       jaCols:[2],
       badge:{text:'Standard',tone:'mint'},
      },
      {
       cells:['Past (had to)','V-なければ==いけませんでした==','昨日[きのう]は夜[よる]まで==残業[ざんぎょう]しなければいけませんでした==。','Yesterday I had to work overtime until night.'],
       jaCols:[2],
      },
      {
       cells:['Casual spoken','V-==なきゃ==（いけない）','あっ、明日[あした]テストだから==勉強[べんきょう]しなきゃ==！','Oh, I have a test tomorrow so I gotta study!'],
       jaCols:[2],
       badge:{text:'Casual',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Key rule:** Watch out for the twin **いけません** ending! **V-なければいけません** = **MUST** do, while **V-てはいけません** = **MUST NOT** do. Always check the front half!',
   qa:[
    {speaker:'A',ja:'もう帰[かえ]るんですか。',translation:'Heading home already?'},
    {speaker:'B',ja:'すみません、今日[きょう]は七時[しちじ]までに家[いえ]に==帰[かえ]らなければいけません==。',translation:'Sorry, today I have to be home by seven.'},
   ],
  },
  examples:{
   heading:'Smooth and versatile for work routines, daily chores, and polite leave-taking.',
   lead:'Compared with なければならない, it feels warmer and more grounded in real conversation.',
   sentence:{
    label:'Sentence · Office tidiness rule',
    ja:'使[つか]ったはさみは、すぐ棚[たな]に==戻[もど]さなければいけません==。',
    translation:'You have to return used scissors to the shelf right away.',
    note:'戻[もど]す → 戻[もど]さない → 戻[もど]さなければいけません.',
   },
   dialogue:{
    label:'Dialogue · Coworkers in the late afternoon',
    turns:[
     {speaker:'A',ja:'今日[きょう]の仕事[しごと]、もう終[お]わりましたか。',translation:'Are you done with work for today?'},
     {speaker:'B',ja:'いいえ、あと二本[にほん]メールを==返[かえ]さなければいけません==。',translation:'No, I still have to reply to two more emails.'},
    ],
    note:'返[かえ]さなければいけません naturally names remaining personal tasks.',
   },
   reading:{
    label:'Short reading · Preparing for an early trip',
    ja:'明日[あした]は朝[あさ]七時[しちじ]のバスに乗[の]るので、六時[ろくじ]には家[いえ]を==出[で]なければいけません==。だから、今夜[こんや]のうちに荷物[にもつ]を全部[ぜんぶ]==準備[じゅんび]しなければいけません==。寝坊[ねぼう]しないように目覚[めざ]まし時計[どけい]を二[ふた]つセットしました。',
    translation:'I’m catching the 7 a.m. bus tomorrow, so I have to leave the house by six. That means I have to pack everything tonight. To make sure I don’t oversleep, I set two alarm clocks.',
    note:'Uses 出[で]なければいけません and 準備[じゅんび]しなければいけません for practical personal duties.',
   },
   comparison:{
    heading:'Comparison · V-なければいけません vs V-てはいけません',
    columns:[
     {label:'V-なければいけません',tone:'mint'},
     {label:'V-てはいけません',tone:'sky'},
    ],
    rows:[
     {aspect:'Meaning',cells:['**Have to / must** do','**Must not / forbidden** to do']},
     {aspect:'Front form',cells:['**V-ない stem + ければ**','**V-て + は**']},
     {aspect:'Example',ja:true,cells:['薬[くすり]を==飲[の]まなければいけません==。','お酒[さけ]を==飲[の]んではいけません==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Irregular 来る becomes 来なければ (ko)',
     wrong:'明日[あした]は九時[くじ]までに来[く]るなければいけません。',
     right:'明日[あした]は九時[くじ]までに==来[こ]なければいけません==。',
     reason:'The ない-form of 来[く]る is **来[こ]ない** (ko), yielding **来[こ]なければいけません**.',
    },
    {
     kind:'boundary',
     badge:'Mixing up “must” and “must not”',
     wrong:'熱[ねつ]があるので、早[はや]く寝[ね]てはいけません。',
     right:'熱[ねつ]があるので、早[はや]く==寝[ね]なければいけません==。',
     reason:'寝[ね]てはいけません means “must not sleep”! With a fever you **have to** sleep early, so use **寝[ね]なければいけません**.',
    },
   ],
  },
  writing:{
   heading:'Write one thing you have to get done today or tomorrow.',
   prompt:'Write 1–2 sentences using V-なければいけません along with a brief reason.',
   starter:'（reason）ので、（V-ない without い）==なければいけません==。',
   aids:[
    {ja:'帰[かえ]らなければいけません',meaning:'have to go home'},
    {ja:'勉強[べんきょう]しなければいけません',meaning:'have to study'},
    {ja:'準備[じゅんび]しなければいけません',meaning:'have to prepare'},
    {ja:'買[か]わなければいけません',meaning:'have to buy'},
   ],
   placeholder:'Write what you have to do here…',
   rubric:[
    'Builds from V-ない (dropping い) + ければいけません.',
    'Does not confuse obligation with prohibition (V-てはいけません).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Polite',value:'V-ない (い→==ければ==) + ==いけません==',isJa:true},
    {key:'Past',value:'〜なければ==いけませんでした==',isJa:true},
    {key:'Casual',value:'V-==なきゃ==（いけない）',isJa:true},
    {key:'Register',value:'Everyday Spoken & Work'},
   ],
   exceptionTitle:'Check before いけません!',
   exceptionBody:'**なければいけません** = MUST do; **てはいけません** = MUST NOT do. Never mix them up!',
   reminder:{ja:'もう遅[おそ]いので、==帰[かえ]らなければいけません==。',translation:'It’s late already, so I have to go home.'},
   relatedTitle:'Obligation & permission family',
   related:[
    {ja:'〜なければならない',meaning:'must (more formal)'},
    {ja:'〜なくてはいけない',meaning:'have to (spoken)'},
    {ja:'〜てはいけない',meaning:'must not'},
   ],
  },
  practiceLead:'Convert to V-ない, swap い → ければ + いけません, and make sure you never confuse it with prohibition (V-てはいけません).',
 },

 G029:{
  id:'G029',
  strandLabel:'Interaction & Politeness · Spoken Necessity (なくてはいけない)',
  meaning:{
   heading:'Express a warm, personal sense of necessity in conversation.',
   lead:'Ever hear ==〜なくてはいけません== (or casual ==〜なくちゃ==) in Japanese dramas and conversations? It also means **“have to …”**, with a **more personal, conversational feel** than stiff なければならない—like saying “Leaving this undone just won’t do!”',
   beforeAfter:{
    beforeLabel:'Plain action',
    beforeText:'出席者[しゅっせきしゃ]の人数[にんずう]を数[かぞ]えます。',
    beforeIsJapanese:true,
    beforeSub:'I count the number of attendees.',
    afterLabel:'Spoken necessity (なくてはいけません)',
    afterJa:'授業[じゅぎょう]の前[まえ]に、出席者[しゅっせきしゃ]の人数[にんずう]を==数[かぞ]えなくてはいけません==。',
    afterSub:'Before class starts, I need to count the number of attendees.',
   },
   breakdownTitle:'Sentence breakdown · V-ない (い → くて) + はいけません',
   tokens:[
    {ja:'授業[じゅぎょう]の前[まえ]に',role:'Deadline',literal:'before class'},
    {ja:'人数[にんずう]を数[かぞ]えなく',role:'V-ない stem (drop い)',literal:'not count the headcount'},
    {ja:'==てはいけません==',role:'Spoken necessity (くて + はいけない)',literal:'can’t leave undone',focus:true},
   ],
   contextSignals:['〜なくてはいけません','〜なくちゃ (casual)','〜なくてはなりません','前[まえ]に (before…)'],
  },
  formation:{
   heading:'Change V-ない by swapping い → くて, then add はいけません.',
   lead:'Because **ない** conjugates like an い-adjective, its connective form changes **い → **==くて== (確認[かくにん]しない → 確認[かくにん]し**なくて**), never `しないて`! In casual speech, **なくては** contracts to ==〜なくちゃ== (`行[い]かなくちゃ` = “Gotta go!”).',
   chainTitle:'Dictionary V → V-ない → V-なくてはいけません',
   chainKind:'transform',
   steps:[
    {form:'確認[かくにん]する',label:'Dictionary form'},
    {form:'確認[かくにん]しない',label:'ない-form'},
    {form:'==確認[かくにん]しなくてはいけません==',label:'い → くて + はいけません',focus:true},
   ],
   tables:[
    {
     heading:'Polite & casual forms of 〜なくてはいけない',
     headers:['Level','Pattern','Example sentence','Meaning'],
     rows:[
      {
       cells:['Polite spoken','V-なくて==はいけません==','出[で]かける前[まえ]に鍵[かぎ]を==閉[し]めなくてはいけません==。','I have to lock up before going out.'],
       jaCols:[2],
       badge:{text:'Natural polite',tone:'mint'},
      },
      {
       cells:['Past','V-なくて==はいけませんでした==','昨日[きのう]は朝[あさ]早[はや]く==起[お]きなくてはいけませんでした==。','Yesterday I had to get up early.'],
       jaCols:[2],
      },
      {
       cells:['Casual shortcut','V-==なくちゃ==','あっ、もうすぐ電車[でんしゃ]が来[く]る！==走[はし]らなくちゃ==！','Oh, the train’s almost here! I gotta run!'],
       jaCols:[2],
       badge:{text:'Casual spoken',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Key rule:** Watch a single particle that flips the entire meaning: **V-なくて**==は==**いけません** = **HAVE TO** do, while **V-なくて**==も==**いいです** = **DON’T HAVE TO** do!',
   qa:[
    {speaker:'A',ja:'今日[きょう]の夜[よる]、ご飯[はん]に行[い]きませんか。',translation:'Would you like to grab dinner tonight?'},
    {speaker:'B',ja:'ごめんなさい、明日[あした]の発表[はっぴょう]のスライドを==作[つく]らなくてはいけません==。',translation:'Sorry, I have to make slides for tomorrow’s presentation.'},
   ],
  },
  examples:{
   heading:'Natural in daily dialogue, friendly reminders, and polite reasons for turning down invitations.',
   lead:'Notice that **〜なくてはいけません** stays perfectly polite with coworkers while feeling warmer than 〜なければなりません.',
   sentence:{
    label:'Sentence · Pre-class responsibility',
    ja:'授業[じゅぎょう]が始[はじ]まる前[まえ]に、出席者[しゅっせきしゃ]の人数[にんずう]を==数[かぞ]えなくてはいけません==。',
    translation:'Before class begins, I have to count the number of attendees.',
    note:'数[かぞ]える → 数[かぞ]えない → 数[かぞ]えなくてはいけません.',
   },
   dialogue:{
    label:'Dialogue · Friends chatting in the afternoon',
    turns:[
     {speaker:'A',ja:'そろそろ五時[ごじ]だよ。大丈夫[だいじょうぶ]？',translation:'It’s almost five o’clock. You good?'},
     {speaker:'B',ja:'わあ、もうそんな時間[じかん]！アルバイトに==行[い]かなくちゃ==！',translation:'Whoa, already?! I’ve gotta head to my part-time job!'},
    ],
    note:'行[い]かなくちゃ is the super common casual contraction of 行[い]かなくてはいけない.',
   },
   reading:{
    label:'Short reading · Pre-trip checklist',
    ja:'来週[らいしゅう]から一週間[いっしゅうかん]、旅行[りょこう]に出[で]かけます。出発[しゅっぱつ]の前[まえ]にホテルの予約[よやく]をもう一度[いちど]==確認[かくにん]しなくてはいけません==。それに、冷蔵庫[れいぞうこ]の中[なか]も==片付[かたづ]けなくてはいけません==。忘[わす]れないようにメモに書[か]いておきました。',
    translation:'Starting next week I’m going away on a week-long trip. Before leaving, I have to double-check my hotel booking. On top of that, I have to clear out the fridge too. I wrote a note so I won’t forget.',
    note:'Ideal for personal to-do lists before leaving on a trip.',
   },
   comparison:{
    heading:'Comparison · V-なくてはいけません vs V-なくてもいいです',
    columns:[
     {label:'V-なくてはいけません',tone:'mint'},
     {label:'V-なくてもいいです',tone:'sky'},
    ],
    rows:[
     {aspect:'Meaning',cells:['**Have to do**','**Don’t have to do** (optional)']},
     {aspect:'Ending',cells:['`なくて` + **`はいけません`**','`なくて` + **`もいいです`**']},
     {aspect:'Example',ja:true,cells:['予約[よやく]==しなくてはいけません==。','予約[よやく]==しなくてもいいです==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Swap い → くて, never write ないて',
     wrong:'出発[しゅっぱつ]の前[まえ]にチケットを確認[かくにん]しないてはいけません。',
     right:'出発[しゅっぱつ]の前[まえ]にチケットを==確認[かくにん]しなくてはいけません==。',
     reason:'The connective form of ない is always **なくて** (い → くて), never `ないて`.',
    },
    {
     kind:'boundary',
     badge:'Avoid 〜なくちゃ in formal situations',
     wrong:'部長[ぶちょう]、今日[きょう]中[じゅう]に報告書[ほうこくしょ]を出[だ]さなくちゃ。',
     right:'部長[ぶちょう]、今日[きょう]中[じゅう]に報告書[ほうこくしょ]を==出[だ]さなくてはいけません==。',
     reason:'**〜なくちゃ** is strictly for close friends or self-talk; use the full polite form with superiors.',
    },
   ],
  },
  writing:{
   heading:'Write one task you need to finish before an upcoming event or the weekend.',
   prompt:'Write 1–2 sentences using V-なくてはいけません (or casual V-なくちゃ for a friend dialogue).',
   starter:'（time / event）の前[まえ]に、（V-ない without い）==なくてはいけません==。',
   aids:[
    {ja:'確認[かくにん]しなくてはいけません',meaning:'have to check'},
    {ja:'片付[かたづ]けなくてはいけません',meaning:'have to tidy up'},
    {ja:'買[か]わなくてはいけません',meaning:'have to buy'},
    {ja:'連絡[れんらく]しなくてはいけません',meaning:'have to contact'},
   ],
   placeholder:'Write your to-do task here…',
   rubric:[
    'Swaps い on V-ない to くて + はいけません (never ないて).',
    'Clearly distinguishes はいけません (must) from もいいです (optional).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Polite',value:'V-ない (い→==くて==) + ==はいけません==',isJa:true},
    {key:'Past',value:'〜なくて==はいけませんでした==',isJa:true},
    {key:'Casual',value:'V-==なくちゃ==',isJa:true},
    {key:'Register',value:'Everyday Spoken & Personal'},
   ],
   exceptionTitle:'い → くて, never ないて!',
   exceptionBody:'Always turn **ない → なくて** (`行[い]かなくてはいけません`). Also watch **なくてはいけません** (must) vs **なくてもいいです** (optional).',
   reminder:{ja:'明日[あした]までに本[ほん]を==返[かえ]さなくてはいけません==。',translation:'I have to return the book by tomorrow.'},
   relatedTitle:'Obligation & permission family',
   related:[
    {ja:'〜なければいけない',meaning:'have to (standard)'},
    {ja:'〜なければならない',meaning:'must (formal)'},
    {ja:'〜なくてもいい',meaning:'don’t have to'},
   ],
  },
  practiceLead:'Turn い on V-ない into くて + はいけません, and separate necessity (なくてはいけません) from optionality (なくてもいいです).',
 },

 G030:{
  id:'G030',
  strandLabel:'Interaction & Politeness · Not Required (なくてもいい)',
  meaning:{
   heading:'State that an action is optional and fine to skip.',
   lead:'This is the direct opposite of “have to”! Want to say **“You don’t need to bring a pen—there are some at the desk”** or **“Tomorrow’s a holiday so I don’t have to wake up early”**? Use ==〜なくてもいい== (**〜なくてもいいです**). Crucial point: it **removes an obligation, NOT permission**—doing it is still fine!',
   beforeAfter:{
    beforeLabel:'Required (なければいけません)',
    beforeText:'家[いえ]からペンを持[も]って来[こ]なければいけません。',
    beforeIsJapanese:true,
    beforeSub:'You have to bring a pen from home.',
    afterLabel:'Optional / not needed (なくてもいいです)',
    afterJa:'ペンは受付[うけつけ]にありますから、家[いえ]から==持[も]って来[こ]なくてもいいです==。',
    afterSub:'Pens are at the reception desk, so you don’t need to bring one from home.',
   },
   breakdownTitle:'Sentence breakdown · V-ない (い → くて) + もいいです',
   tokens:[
    {ja:'ペンは受付[うけつけ]にありますから',role:'Reason',literal:'since pens are at reception'},
    {ja:'家[いえ]から持[も]って来[こ]なく',role:'V-ない stem (drop い)',literal:'not bring from home'},
    {ja:'==てもいいです==',role:'Fine / optional',literal:'even if not, it’s fine',focus:true},
   ],
   contextSignals:['〜なくてもいいです','〜なくてもいいですか (is it okay not to…?)','〜なくても大丈夫[だいじょうぶ]です','〜なくてもよかった (didn’t need to)'],
  },
  formation:{
   heading:'Change V-ない by swapping い → くて, then add もいいです.',
   lead:'Same connection rule as なくてはいけません: drop **い** from V-ない and attach ==くてもいいです==. Watch the past tense (“didn’t have to”): **いい → **==よかった== (**〜なくてもよかったです**), never `いいでした`!',
   chainTitle:'Dictionary V → V-ない → V-なくてもいいです',
   chainKind:'transform',
   steps:[
    {form:'書[か]く / 来[く]る',label:'Dictionary form'},
    {form:'書[か]かない / 来[こ]ない',label:'ない-form'},
    {form:'==書[か]かなくてもいいです==',label:'Don’t need to write',focus:true},
   ],
   tables:[
    {
     heading:'Three handy uses of 〜なくてもいい',
     headers:['Purpose','Pattern','Example sentence','Meaning'],
     rows:[
      {
       cells:['Lifting a requirement','V-なくても==いいです==','靴[くつ]は==脱[ぬ]がなくてもいいです==よ。','You don’t need to take off your shoes.'],
       jaCols:[2],
       badge:{text:'Most common',tone:'mint'},
      },
      {
       cells:['Checking if required','V-なくても==いいですか==','名前[なまえ]は漢字[かんじ]で==書[か]かなくてもいいですか==。','Is it okay if I don’t write my name in kanji?'],
       jaCols:[2],
       badge:{text:'Asking',tone:'sky'},
      },
      {
       cells:['Past (turned out unneeded)','V-なくても==よかったです==','雨[あめ]が降[ふ]らなかったので、傘[かさ]を==持[も]って行[い]かなくてもよかったです==。','It didn’t rain, so I didn’t need to bring an umbrella.'],
       jaCols:[2],
       badge:{text:'よかった!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Key rule:** **〜なくてもいい** ≠ **〜てはいけない**! “You don’t need to wear a tie” (**ネクタイをしなくてもいいです**) means wearing one is optional. To **forbid** wearing one, use **してはいけません**.',
   qa:[
    {speaker:'A',ja:'明日[あした]の練習[れんしゅう]、タオルを持[も]って行[い]かなければいけませんか。',translation:'Do I have to bring a towel to practice tomorrow?'},
    {speaker:'B',ja:'いいえ、貸[か]してもらえるので==持[も]って行[い]かなくてもいいです==よ。',translation:'No, they lend them out so you don’t need to bring one.'},
   ],
  },
  examples:{
   heading:'Reassuring when hosting guests, explaining flexible rules, or answering “Do I have to…?”.',
   lead:'Notice the classic JLPT N4 Q&A pair: answering “no” to **〜なければいけませんか** (“Must I…?”) uses **いいえ、〜なくてもいいです**!',
   sentence:{
    label:'Sentence · Helpful info at registration',
    ja:'ペンは受付[うけつけ]にありますから、家[いえ]から==持[も]って来[こ]なくてもいいです==。',
    translation:'There are pens at reception, so you don’t have to bring one from home.',
    note:'持[も]って来[く]る → 持[も]って来[こ]ない → 持[も]って来[こ]なくてもいいです.',
   },
   dialogue:{
    label:'Dialogue · In the classroom',
    turns:[
     {speaker:'A',ja:'先生[せんせい]、このプリントは今日[きょう]中[じゅう]に出[だ]さなければいけませんか。',translation:'Sensei, do we have to turn in this handout today?'},
     {speaker:'B',ja:'いいえ、今日[きょう]は==出[だ]さなくてもいいです==よ。来週[らいしゅう]で大丈夫[だいじょうぶ]です。',translation:'No, you don’t have to turn it in today. Next week is fine.'},
    ],
    note:'Must-know exam pair: `〜なければいけませんか` → `いいえ、〜なくてもいいです`.',
   },
   reading:{
    label:'Short reading · Casual social gathering notice',
    ja:'今度[こんど]の交流会[こうりゅうかい]はカジュアルな雰囲気[ふんいき]ですので、スーツは==着[き]て来[こ]なくてもいいです==。また、飲[の]み物[もの]はこちらで用意[ようい]しますから、何[なに]も==買[か]って来[こ]なくてもいいです==。気軽[きがる]に参加[さんか]してください。',
    translation:'Our upcoming mixer has a casual atmosphere, so you don’t need to wear a suit. Also, we’ll provide drinks here, so you don’t need to buy anything to bring. Please feel free to drop in.',
    note:'Both sentences relieve guests of obligation without forbidding anyone from wearing a suit or bringing snacks.',
   },
   comparison:{
    heading:'Comparison · 〜なくてもいい vs 〜てはいけない vs 〜なければならない',
    columns:[
     {label:'〜なくてもいい',tone:'mint'},
     {label:'〜てはいけない',tone:'sky'},
     {label:'〜なければならない',tone:'sand'},
    ],
    rows:[
     {aspect:'Rule status',cells:['**Optional** (skipping is fine; doing is fine)','**Forbidden** (not allowed at all)','**Mandatory** (must be done)']},
     {aspect:'Front form',cells:['V-ない → **`なくても`**','V-て → **`ては`**','V-ない → **`なければ`**']},
     {aspect:'Example',ja:true,cells:['靴[くつ]を==脱[ぬ]がなくてもいい==。','ここで写真[しゃしん]を==撮[と]ってはいけない==。','名前[なまえ]を==書[か]かなければならない==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Swap い → くて, never ないても',
     wrong:'辞書[じしょ]は持[も]って来[こ]ないてもいいです。',
     right:'辞書[じしょ]は==持[も]って来[こ]なくてもいいです==。',
     reason:'Change い on V-ない to **くて** (`来[こ]なくてもいいです`), never `来[こ]ないてもいいです`.',
    },
    {
     kind:'boundary',
     badge:'Past of いい is よかった',
     wrong:'昨日[きのう]は残業[ざんぎょう]しなくてもいいでした。',
     right:'昨日[きのう]は残業[ざんぎょう]==しなくてもよかったです==。',
     reason:'いい conjugates from よい, so past tense is always **よかったです**, never いいでした.',
    },
   ],
  },
  writing:{
   heading:'Reassure a friend about something they don’t need to do or worry about.',
   prompt:'Write 1–2 sentences using V-なくてもいいです (or ask V-なくてもいいですか).',
   starter:'（reason）から、（V-ない without い）==なくてもいいです==よ。',
   aids:[
    {ja:'持[も]って来[こ]なくてもいい',meaning:'don’t need to bring'},
    {ja:'急[いそ]がなくてもいい',meaning:'don’t need to rush'},
    {ja:'心配[しんぱい]しなくてもいい',meaning:'don’t need to worry'},
    {ja:'払[はら]わなくてもいい',meaning:'don’t need to pay'},
   ],
   placeholder:'Write your “don’t have to …” sentence here…',
   rubric:[
    'Converts V-ない to V-なくてもいいです (never ないてもいい).',
    'Removes an obligation rather than stating a prohibition.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Polite',value:'V-ない (い→==くて==) + ==もいいです==',isJa:true},
    {key:'Question',value:'V-なくても==いいですか==',isJa:true},
    {key:'Past',value:'V-なくても==よかったです==',isJa:true},
    {key:'Register',value:'Spoken & Written'},
   ],
   exceptionTitle:'Optional ≠ forbidden!',
   exceptionBody:'**なくてもいい** only removes a requirement (doing it is still allowed). For prohibitions, use **〜てはいけない**.',
   reminder:{ja:'明日[あした]は休[やす]みなので、早[はや]く==起[お]きなくてもいいです==。',translation:'Tomorrow is a day off, so I don’t have to wake up early.'},
   relatedTitle:'Obligation & permission family',
   related:[
    {ja:'〜なければならない',meaning:'must do'},
    {ja:'〜てはいけない',meaning:'must not do'},
    {ja:'〜てもかまわない',meaning:'don’t mind / allowed'},
   ],
  },
  practiceLead:'Change い on V-ない to くて + もいいです, use よかったです for past tense, and separate optionality (なくてもいい) from prohibition (てはいけない).',
 },

 G031:{
  id:'G031',
  strandLabel:'Interaction & Politeness · Prohibition (てはいけない)',
  meaning:{
   heading:'State a firm prohibition based on rules or safety.',
   lead:'The direct opposite of permission (**〜てもいい**) is ==〜てはいけない== (**〜てはいけません**)! Literally “if you do it, that won’t do,” it is the standard polite way to explain **rules, safety limits, or firmly decline a request for permission**.',
   beforeAfter:{
    beforeLabel:'Permitted (てもいいです)',
    beforeText:'この資料室[しりょうしつ]に入[はい]ってもいいです。',
    beforeIsJapanese:true,
    beforeSub:'You may enter this archive room.',
    afterLabel:'Firmly forbidden (てはいけません)',
    afterJa:'関係者[かんけいしゃ]以外[いがい]は、この資料室[しりょうしつ]に==入[はい]ってはいけません==。',
    afterSub:'Unauthorized personnel must not enter this archive room.',
   },
   breakdownTitle:'Sentence breakdown · V-て + はいけません',
   tokens:[
    {ja:'関係者[かんけいしゃ]以外[いがい]は',role:'Who is restricted',literal:'non-authorized people'},
    {ja:'この資料室[しりょうしつ]に入[はい]って',role:'Action (V-て)',literal:'enter this archive room'},
    {ja:'==はいけません==',role:'Prohibition',literal:'must not!',focus:true},
   ],
   contextSignals:['ここで〜てはいけません','〜中[ちゅう]は〜てはいけません','〜ちゃだめ (casual)','いいえ、〜てはいけません'],
  },
  formation:{
   heading:'Put the verb in て-form, then attach はいけません.',
   lead:'Watch verbs whose connective form ends in **で** (`飲[の]んで`, `泳[およ]いで`, `遊[あそ]んで`): keep the **で** sound to make ==〜ではいけません==! In casual speech to friends or kids, **ては / では** contracts to ==〜ちゃ / 〜じゃだめ== (`食[た]べちゃだめ！`).',
   chainTitle:'Dictionary V → V-て / V-で → + はいけません',
   chainKind:'transform',
   steps:[
    {form:'入[はい]る / 飲[の]む',label:'Dictionary form'},
    {form:'入[はい]って / 飲[の]んで',label:'て / で form'},
    {form:'==入[はい]ってはいけません==',label:'Must not enter',focus:true},
   ],
   tables:[
    {
     heading:'ては vs では prohibitions & casual variant',
     headers:['Form','Example sentence','Meaning'],
     rows:[
      {
       cells:['V-て + ==はいけません==','図書館[としょかん]で大[おお]きな声[こえ]で==話[はな]してはいけません==。','You must not speak loudly in the library.'],
       jaCols:[1],
       badge:{text:'Standard',tone:'mint'},
      },
      {
       cells:['V-で + ==はいけません==','この川[かわ]は深[ふか]いので、ここで==泳[およ]いではいけません==。','This river is deep, so you must not swim here.'],
       jaCols:[1],
       badge:{text:'Keep で!',tone:'sand'},
      },
      {
       cells:['Casual (friends/kids)','まだ熱[あつ]いから==触[さわ]っちゃだめ==だよ！','It’s still hot, so don’t touch it!'],
       jaCols:[1],
      },
     ],
    },
   ],
   constraintNote:'**Key rule:** Directed at customers, guests, or superiors, **〜てはいけません** can sound overly stern like scolding a child. In public service, Japanese softens it to **ご遠慮[えんりょ]ください** (“Please refrain from…”) or **お控[ひか]えください**.',
   qa:[
    {speaker:'A',ja:'すみません、ここに自転車[じてんしゃ]を止[と]めてもいいですか。',translation:'Excuse me, may I park my bike here?'},
    {speaker:'B',ja:'すみません、ここは入口[いりぐち]の前[まえ]なので==止[と]めてはいけません==。あちらの駐輪場[ちゅうりんじょう]をお使[つか]いください。',translation:'Sorry, this is right by the entrance so you must not park here. Please use the bike lot over there.'},
   ],
  },
  examples:{
   heading:'Clear and unambiguous for safety rules, exam guidelines, and public policies.',
   lead:'Always double-check that you don’t confuse **V-てはいけません** (forbidden) with **V-なければいけません** (required).',
   sentence:{
    label:'Sentence · Archive room rule',
    ja:'関係者[かんけいしゃ]以外[いがい]は、この資料室[しりょうしつ]に==入[はい]ってはいけません==。',
    translation:'Anyone other than authorized staff must not enter this archive room.',
    note:'入[はい]る (Group 1) → 入[はい]って + はいけません.',
   },
   dialogue:{
    label:'Dialogue · Exam proctor answering a question',
    turns:[
     {speaker:'A',ja:'テスト中[ちゅう]に電子辞書[でんしじしょ]を使[つか]ってもいいですか。',translation:'May I use an electronic dictionary during the test?'},
     {speaker:'B',ja:'いいえ、テスト中[ちゅう]は辞書[じしょ]を==使[つか]ってはいけません==。',translation:'No, you must not use dictionaries during the test.'},
    ],
    note:'Firmly declining `〜てもいいですか` pairs naturally with `いいえ、〜てはいけません`.',
   },
   reading:{
    label:'Short reading · Bicycle rules in Japan',
    ja:'日本[にほん]で自転車[じてんしゃ]に乗[の]るときは、大切[たいせつ]なルールがあります。まず、夜[よる]はライトをつけずに==走[はし]ってはいけません==。また、スマートフォンを見[み]ながら==運転[うんてん]してはいけません==。安全[あんぜん]のために必[かなら]ず守[まも]りましょう。',
    translation:'There are important rules when riding a bicycle in Japan. First, at night you must not ride without turning on your light. Also, you must not ride while looking at your smartphone. Let’s be sure to follow them for safety.',
    note:'走[はし]ってはいけません and 運転[うんてん]してはいけません state traffic safety bans clearly.',
   },
   comparison:{
    heading:'Comparison · 〜てはいけません vs 〜ないでください vs Dictionary V + な',
    columns:[
     {label:'〜てはいけません',tone:'mint'},
     {label:'〜ないでください',tone:'sky'},
     {label:'Dictionary V + な',tone:'sand'},
    ],
    rows:[
     {aspect:'Tone',cells:['**Firm prohibition** (rules / safety)','**Polite request** (“Please don’t…”)','**Blunt ban / emergency** (harsh)']},
     {aspect:'Best setting',cells:['School rules, exams, public regulations','Friendly reminders, polite requests','Danger warnings, signs, fiction']},
     {aspect:'Example',ja:true,cells:['ここに==入[はい]ってはいけません==。','ここに==入[はい]らないでください==。','ここに==入[はい]るな==！']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Keep で on で-form verbs',
     wrong:'運転[うんてん]の前[まえ]にお酒[さけ]を飲[の]んてはいけません。',
     right:'運転[うんてん]の前[まえ]にお酒[さけ]を==飲[の]んではいけません==。',
     reason:'飲[の]む takes **飲[の]んで** (with で), so the prohibition is **飲[の]んではいけません**.',
    },
    {
     kind:'boundary',
     badge:'Forbidden (ては) vs optional (なくても)',
     wrong:'美術館[びじゅつかん]の中[なか]でフラッシュを使[つか]わなくてもいいです。',
     right:'美術館[びじゅつかん]の中[なか]でフラッシュを==使[つか]ってはいけません==。',
     reason:'Flash photography in a museum is **prohibited**, not optional—use **使[つか]ってはいけません**.',
    },
   ],
  },
  writing:{
   heading:'Write two important rules for a classroom, library, or road.',
   prompt:'Write 1–2 sentences using V-てはいけません / V-ではいけません.',
   starter:'（place / time）では、（V-て / V-で）==はいけません==。',
   aids:[
    {ja:'入[はい]ってはいけません',meaning:'must not enter'},
    {ja:'飲[の]んではいけません',meaning:'must not drink'},
    {ja:'写真[しゃしん]を撮[と]ってはいけません',meaning:'must not take photos'},
    {ja:'触[さわ]ってはいけません',meaning:'must not touch'},
   ],
   placeholder:'Write your prohibition rules here…',
   rubric:[
    'Uses the proper て or で form (e.g., 飲[の]んでは, 泳[およ]いでは).',
    'States a true prohibition rather than an obligation (なければいけません) or option (なくてもいい).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pattern',value:'V-て / V-で + ==はいけません==',isJa:true},
    {key:'で-form',value:'飲[の]ん==では== · 泳[およ]い==では==いけません',isJa:true},
    {key:'Casual',value:'V-==ちゃだめ== / V-==じゃだめ==',isJa:true},
    {key:'Register',value:'Public rules & Safety'},
   ],
   exceptionTitle:'Three look-alike traps!',
   exceptionBody:'**てはいけません** = forbidden · **なければいけません** = required · **なくてもいいです** = optional.',
   reminder:{ja:'ここで写真[しゃしん]を==撮[と]ってはいけません==。',translation:'You must not take photos here.'},
   relatedTitle:'Rules & prohibitions family',
   related:[
    {ja:'〜てもいい',meaning:'allowed / may'},
    {ja:'〜ないでください',meaning:'please don’t'},
    {ja:'Dictionary V + な',meaning:'blunt prohibition'},
   ],
  },
  practiceLead:'Use the exact て/で form before はいけません, and separate prohibitions (てはいけません) from obligations (なければいけません) and options (なくてもいい).',
 },

 G032:{
  id:'G032',
  strandLabel:'Interaction & Politeness · Firm Instructions (なさい)',
  meaning:{
   heading:'Give a firm instruction from a position of authority downward.',
   lead:'Seen test instructions like **次[つぎ]の文[ぶん]を読[よ]みなさい** (“Read the following passage”) or heard a parent tell a child **早[はや]く寝[ね]なさい** (“Go to bed now!”)? That is ==V-stem + なさい==! Grammatically polite yet **strictly top-down**, so **never use it toward bosses, teachers, or guests**.',
   visual:{
    mode:'perspective',
    actorRole:'Authority figure',
    actorJa:'先生[せんせい]・親[おや]',
    actorSub:'Teacher / parent / test prompt',
    actionJa:'名前[なまえ]を==書[か]きなさい==',
    actionLabel:'Firm top-down instruction',
    targetRole:'Recipient',
    targetJa:'生徒[せいと]・子[こ]ども',
    targetSub:'Student / child / examinee',
   },
   breakdownTitle:'Sentence breakdown · V ます-stem + なさい',
   tokens:[
    {ja:'用紙[ようし]の上[うえ]に',role:'Location',literal:'at the top of the sheet'},
    {ja:'名前[なまえ]を書[か]き',role:'ます-stem',literal:'write your name'},
    {ja:'==なさい==',role:'Firm instruction (top→down)',literal:'do (write)!',focus:true},
   ],
   contextSignals:['早[はや]く〜なさい','よく聞[き]きなさい','答[こた]えなさい (exam prompt)','来[き]なさい (from 来[き]ます)'],
  },
  formation:{
   heading:'Drop ます from the verb, then attach なさい.',
   lead:'Simple and uniform: take the **ます-stem** (書[か]きます → 書[か]き, 答[こた]えます → 答[こた]え, します → し) and attach ==なさい==. Watch **来[く]る**: its ます-stem is **来[き]ます**, so it becomes ==来[き]なさい== (kinasai), never konasai!',
   chainTitle:'V ます → drop ます → + なさい',
   chainKind:'transform',
   steps:[
    {form:'V ます',label:'書[か]きます · 答[こた]えます · 来[き]ます'},
    {form:'Drop ます',label:'書[か]き · 答[こた]え · 来[き]'},
    {form:'==＋ なさい==',label:'書[か]きなさい · 答[こた]えなさい · 来[き]なさい',focus:true},
   ],
   tables:[
    {
     heading:'Examples of 〜なさい in exams, classrooms, and homes',
     headers:['Setting','Example sentence','Meaning'],
     rows:[
      {
       cells:['Exam prompt','正[ただ]しい答[こた]えを一[ひと]つ==選[えら]びなさい==。','Choose one correct answer.'],
       jaCols:[1],
       badge:{text:'Exams',tone:'mint'},
      },
      {
       cells:['Parent to child','もう十時[じゅうじ]ですよ。早[はや]く==寝[ね]なさい==。','It’s ten o’clock already. Go to bed now.'],
       jaCols:[1],
      },
      {
       cells:['Irregular verbs','こっちへ==来[き]なさい==。 / ちゃんと==しなさい==。','Come here! / Do it properly!'],
       jaCols:[1],
       badge:{text:'来[き]なさい!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Key rule:** **〜なさい has no negative form** (× 書[か]かなさい). To firmly tell a child or student **not** to do something, use **〜てはいけません** or **〜ないでください**.',
   qa:[
    {speaker:'A',ja:'お母[かあ]さん、ゲームしてもいい？',translation:'Mom, can I play video games?'},
    {speaker:'B',ja:'まず宿題[しゅくだい]を==終[お]わらせなさい==。それからですよ。',translation:'Finish your homework first! Then you can.'},
   ],
  },
  examples:{
   heading:'Essential for understanding written exam instructions and family/classroom dialogues.',
   lead:'Although softer than 命令形[めいれいけい], **〜なさい** still speaks downward from a position of authority.',
   sentence:{
    label:'Sentence · Written exam prompt',
    ja:'テストが始[はじ]まる前[まえ]に、用紙[ようし]の上[うえ]に名前[なまえ]を==書[か]きなさい==。',
    translation:'Before the test begins, write your name at the top of the sheet.',
    note:'書[か]きます → 書[か]き + なさい; standard in school and exam directions.',
   },
   dialogue:{
    label:'Dialogue · Mother and child in the morning',
    turns:[
     {speaker:'A',ja:'いってきまーす！',translation:'I’m heading out!'},
     {speaker:'B',ja:'ちょっと待[ま]って！今日[きょう]は雨[あめ]が降[ふ]るから、傘[かさ]を==持[も]って行[い]きなさい==。',translation:'Wait a second! It’s going to rain today, so take an umbrella!'},
    ],
    note:'Firm yet caring—classic parent-to-child Japanese.',
   },
   reading:{
    label:'Short reading · Worksheet directions',
    ja:'次[つぎ]の文章[ぶんしょう]をよく==読[よ]みなさい==。その後[あと]で、質問[しつもん]一[いち]から五[ご]まで==答[こた]えなさい==。分[わ]からない言葉[ことば]があっても、辞書[じしょ]は見[み]てはいけません。時間[じかん]は二十分[にじゅっぷん]です。',
    translation:'Read the following passage carefully. Afterward, answer questions one through five. Even if there are unfamiliar words, you must not look at a dictionary. You have twenty minutes.',
    note:'Positive directives use 読[よ]みなさい / 答[こた]えなさい, while the prohibition switches to 見[み]てはいけません.',
   },
   comparison:{
    heading:'Comparison · 〜なさい vs 〜てください vs 命令形[めいれいけい]',
    columns:[
     {label:'V-stem + なさい',tone:'mint'},
     {label:'V-てください',tone:'sky'},
     {label:'命令形[めいれいけい] (書[か]け)',tone:'sand'},
    ],
    rows:[
     {aspect:'Social angle',cells:['**Top → Down** (teachers, parents, tests)','**Peers / Polite general** (requests / prompts)','**Emergency / harsh / cheering**']},
     {aspect:'Safe for peers/bosses?',cells:['**No!** (sounds bossy)','**Yes** (for bosses, prefer 〜ていただけますか)','**Very rude**']},
     {aspect:'Example',ja:true,cells:['静[しず]かに==しなさい==。','静[しず]かに==してください==。','静[しず]かに==しろ==！']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Reading of 来る is きなさい, not こ',
     wrong:'危[あぶ]ないから、早[はや]くこっちへ来[こ]なさい。',
     right:'危[あぶ]ないから、早[はや]くこっちへ==来[き]なさい==。',
     reason:'なさい attaches to the **ます-stem** (来[き]ます → 来[き]), so it is read **来[き]なさい**, never こ.',
    },
    {
     kind:'boundary',
     badge:'Never use 〜なさい toward bosses, coworkers, or guests',
     wrong:'お客様[きゃくさま]、こちらのいすにお座[すわ]りなさい。',
     right:'お客様[きゃくさま]、こちらのいすに==お座[すわ]りください==。',
     reason:'なさい puts the speaker above the listener. To guests or superiors, use **お座[すわ]りください** (or 座[すわ]ってください).',
    },
   ],
  },
  writing:{
   heading:'Write a test-prompt directive or a parent-to-child reminder using 〜なさい.',
   prompt:'Write 1–2 sentences with V-stem + なさい in a worksheet or parent/child context.',
   starter:'（exam / home context）、（V-stem）==なさい==。',
   aids:[
    {ja:'読[よ]みなさい',meaning:'read'},
    {ja:'答[こた]えなさい',meaning:'answer'},
    {ja:'選[えら]びなさい',meaning:'choose'},
    {ja:'早[はや]く寝[ね]なさい',meaning:'go to bed early'},
    {ja:'よく聞[き]きなさい',meaning:'listen carefully'},
   ],
   placeholder:'Write your firm instruction here…',
   rubric:[
    'Uses the ます-stem before なさい (including 来[き]なさい).',
    'Fits an authentic top-down context (exam prompt, teacher→student, parent→child).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pattern',value:'V (ます-stem) + ==なさい==',isJa:true},
    {key:'来る',value:'来[き]ます → ==来[き]なさい==',isJa:true},
    {key:'Negative',value:'None (use 〜てはいけません)'},
    {key:'Direction',value:'Top → Down (Teachers, Parents, Exams)'},
   ],
   exceptionTitle:'Never to superiors or guests!',
   exceptionBody:'Though polite in form, **〜なさい** speaks downward. For peers or guests, use **〜てください** / **お〜ください**.',
   reminder:{ja:'質問[しつもん]をよく読[よ]んで==答[こた]えなさい==。',translation:'Read the question carefully and answer.'},
   relatedTitle:'Command & instruction family',
   related:[
    {ja:'命令形[めいれいけい]',meaning:'direct imperative'},
    {ja:'〜てください',meaning:'please do'},
    {ja:'お〜ください',meaning:'please (honorific)'},
   ],
  },
  practiceLead:'Attach なさい to the ます-stem (remember 来[き]なさい!), and respect its strictly top-down social scope.',
 },

 G033:{
  id:'G033',
  strandLabel:'Verb Forms & Voice · Direct Imperative (命令形)',
  meaning:{
   heading:'Recognize and form the strongest, most direct command.',
   lead:'The ==命令形[めいれいけい]== is Japanese’s most forceful command form. At JLPT N4, your goal is **not** to bark orders in daily life, but to **instantly recognize it** on road signs (**止[と]まれ** = STOP), emergency shouts (**逃[に]げろ！** = RUN!), sports cheering (**頑張[がんば]れ！** = YOU GOT THIS!), and quoted speech in news or fiction.',
   beforeAfter:{
    beforeLabel:'Polite request (てください)',
    beforeText:'そこで止[と]まってください。',
    beforeIsJapanese:true,
    beforeSub:'Please stop there. (Polite)',
    afterLabel:'Emergency / sign command (命令形)',
    afterJa:'危[あぶ]ない、そこですぐ==止[と]まれ==！',
    afterSub:'Watch out! Stop right there immediately!',
   },
   breakdownTitle:'Sentence breakdown · verb itself shifts into a direct command',
   tokens:[
    {ja:'危[あぶ]ない、',role:'Danger alert',literal:'watch out!'},
    {ja:'そこですぐ',role:'Spot & urgency',literal:'right there now'},
    {ja:'==止[と]まれ==！',role:'Imperative (止[と]まる → 止[と]まれ)',literal:'STOP!',focus:true},
   ],
   contextSignals:['止[と]まれ (STOP sign)','頑張[がんば]れ！(cheering)','危[あぶ]ない！ (emergency)','〜と言[い]われた (quoted order)'],
  },
  formation:{
   heading:'Change the verb ending to the え-row or ろ.',
   lead:'Clean and punchy: **Group 1 simply shifts `u → e`** with nothing added (止[と]まる → ==止[と]まれ==, 行[い]く → ==行[い]け==). **Group 2 replaces る with **==ろ== (出[で]る → ==出[で]ろ==). Memorize the two irregulars: **する → **==しろ== (written: **せよ**) and **来[く]る → **==来[こ]い==!',
   chainTitle:'Group 1 shift (う-row → え-row)',
   chainKind:'transform',
   steps:[
    {form:'止[と]まる / 行[い]く',label:'Dictionary form (ru / ku)'},
    {form:'Shift to え-row',label:'ru → re · ku → ke'},
    {form:'==止[と]まれ / 行[い]け==',label:'Stop! / Go!',focus:true},
   ],
   tables:[
    {
     heading:'Complete 命令形[めいれいけい] conjugation table (Groups 1, 2, 3)',
     headers:['Group','Rule','Examples','Real-world use'],
     rows:[
      {
       cells:['Group 1','う-row → ==え-row==','止[と]まる → ==止[と]まれ== · 頑張[がんば]る → ==頑張[がんば]れ==','STOP signs / cheering'],
       jaCols:[2],
       badge:{text:'u → e',tone:'mint'},
      },
      {
       cells:['Group 2','Drop る + ==ろ==','逃[に]げる → ==逃[に]げろ== · 出[で]る → ==出[で]ろ==','Emergency warnings'],
       jaCols:[2],
      },
      {
       cells:['Group 3 (irregular)','Memorize directly','する → ==しろ== (せよ) · 来[く]る → ==来[こ]い==','Commands / signs / drama'],
       jaCols:[2],
       badge:{text:'Irregular',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Key rule:** In real life, **頑張[がんば]れ！** (“Go for it!”) and **走[はし]れ！** (“Run!”) are actually **warm, encouraging cheers** at sports games! Outside emergencies, signs, and cheering, never use 命令形[めいれいけい] for ordinary requests.',
   qa:[
    {speaker:'A',ja:'あの赤[あか]い標識[ひょうしき]に書[か]いてある「==止[と]まれ==」ってどういう意味[いみ]ですか。',translation:'What does “止まれ” on that red road sign mean?'},
    {speaker:'B',ja:'「ここで一時停止[いちじていし]してください」という強[つよ]い命令[めいれい]ですよ。',translation:'It’s a strong command meaning “Come to a full stop here.”'},
   ],
  },
  examples:{
   heading:'Key to reading Japanese traffic signs, emergency alerts, and quoted directives.',
   lead:'Also watch the short reading: **命令形[めいれいけい]** appears often inside indirect quotes with **`〜と言[い]われた`** (“was told to…”).',
   sentence:{
    label:'Sentence · Urgent danger warning',
    ja:'危[あぶ]ない、そこですぐ==止[と]まれ==！',
    translation:'Watch out! Stop right there immediately!',
    note:'Emergencies demand the shortest possible call—止[と]まれ cuts straight through.',
   },
   dialogue:{
    label:'Dialogue · Cheering at a track race',
    turns:[
     {speaker:'A',ja:'ケンがもうすぐゴールだよ！==頑張[がんば]れ==、ケン！',translation:'Ken is almost at the finish line! You got this, Ken!'},
     {speaker:'B',ja:'あと少[すこ]し！==走[はし]れ==、==走[はし]れ==！',translation:'Just a bit more! Run, run!'},
    ],
    note:'In sports cheering, 頑張[がんば]れ and 走[はし]れ feel enthusiastic and supportive, not rude.',
   },
   reading:{
    label:'Short reading · Office earthquake drill',
    ja:'今日[きょう]、会社[かいしゃ]で地震[じしん]の避難訓練[ひなんくんれん]がありました。係[かかり]の人[ひと]から「揺[ゆ]れが収[おさ]まったら、すぐ外[そと]へ==出[で]ろ==」と指示[しじ]がありました。その後[あと]、看板[かんばん]の「==立[た]ち止[ど]まるな==」「==前[まえ]へ進[すす]め==」という表示[ひょうじ]を見[み]ながら広場[ひろば]へ移動[いどう]しました。',
    translation:'Today we had an earthquake evacuation drill at work. Staff gave the instruction, “Once the shaking stops, get outside immediately!” Afterward, following signs reading “Do not stop” and “Move forward,” we headed to the open plaza.',
    note:'出[で]ろ (Group 2) and 進[すす]め (Group 1) show real emergency instructions and signage.',
   },
   comparison:{
    heading:'Comparison · 命令形[めいれいけい] vs 可能形[かのうけい] (look-alikes in Group 1!)',
    columns:[
     {label:'命令形[めいれいけい] (Imperative)',tone:'mint'},
     {label:'可能形[かのうけい] (Potential)',tone:'sky'},
    ],
    rows:[
     {aspect:'Group 1 ending',cells:['Stops on **え-row** (`行[い]け`, `飲[の]め`)','え-row + **`る`** (`行[い]ける`, `飲[の]める`)']},
     {aspect:'Group 2 ending',cells:['Drop る + **`ろ`** (`見[み]ろ`, `出[で]ろ`)','Drop る + **`られる`** (`見[み]られる`, `出[で]られる`)']},
     {aspect:'Example',ja:true,cells:['早[はや]く==行[い]け==！','一人[ひとり]で==行[い]ける==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Do not add ろ to Group 1 verbs',
     wrong:'危[あぶ]ないから早[はや]く止[と]まろ！',
     right:'危[あぶ]ないから早[はや]く==止[と]まれ==！',
     reason:'ろ is strictly for Group 2 verbs (見[み]ろ, 出[で]ろ). Group 1 verbs like 止[と]まる simply shift to the え-row: **止[と]まれ**.',
    },
    {
     kind:'boundary',
     badge:'Never use for ordinary requests',
     wrong:'すみません、駅[えき]までの道[みち]を教[おし]えろ。',
     right:'すみません、駅[えき]までの道[みち]を==教[おし]えてください==。',
     reason:'Using 命令形[めいれいけい] with strangers or acquaintances is extremely rude. Use **〜てください** or **〜てもらえますか**.',
    },
   ],
  },
  writing:{
   heading:'Write a sports cheer or quote a road sign using 命令形[めいれいけい].',
   prompt:'Write 1–2 sentences using 命令形[めいれいけい] in a cheering context (頑張[がんば]れ!) or explaining a sign (「止[と]まれ」と書[か]いてあります).',
   starter:'標識[ひょうしき]に「（命令形[めいれいけい]）」と書[か]いてあります。',
   aids:[
    {ja:'止[と]まれ',meaning:'stop (sign)'},
    {ja:'頑張[がんば]れ',meaning:'go for it!'},
    {ja:'逃[に]げろ',meaning:'run / evacuate!'},
    {ja:'進[すす]め',meaning:'move forward!'},
    {ja:'来[こ]い',meaning:'come here!'},
   ],
   placeholder:'Write your cheer or sign quote here…',
   rubric:[
    'Correctly shifts Group 1 to え-row, Group 2 to ろ, and する→しろ / 来[く]る→来[こ]い.',
    'Used in an appropriate context (emergency, signage, sports cheer, or quote).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Group 1',value:'う-row → ==え== (止[と]まれ · 行[い]け)',isJa:true},
    {key:'Group 2',value:'Drop る + ==ろ== (出[で]ろ · 見[み]ろ)',isJa:true},
    {key:'Group 3',value:'する→==しろ== · 来[く]る→==来[こ]い==',isJa:true},
    {key:'Contexts',value:'Emergencies · Signs · Cheers · Quotes'},
   ],
   exceptionTitle:'Mostly for recognition!',
   exceptionBody:'Outside emergencies, signs, and cheering (**頑張[がんば]れ!**), avoid aiming **命令形[めいれいけい]** at people.',
   reminder:{ja:'標識[ひょうしき]に「==止[と]まれ==」と書[か]いてあります。',translation:'The sign says “STOP.”'},
   relatedTitle:'Command & prohibition family',
   related:[
    {ja:'Dictionary V + な',meaning:'blunt prohibition'},
    {ja:'〜なさい',meaning:'firm instruction'},
    {ja:'〜てください',meaning:'polite request'},
   ],
  },
  practiceLead:'Shift Group 1 to the え-row, Group 2 to ろ, and する→しろ / 来[く]る→来[こ]い, and recognize emergency, sign, and cheering contexts.',
 },

 G034:{
  id:'G034',
  strandLabel:'Interaction & Politeness · Blunt Prohibition (Dictionary V + な)',
  meaning:{
   heading:'Recognize the strongest, most direct prohibition in urgent situations.',
   lead:'The negative twin of 命令形[めいれいけい] is ==dictionary V + な== (`入[はい]るな！` = DO NOT ENTER!, `触[さわ]るな！` = DO NOT TOUCH!). Formation could not be simpler—just stick **な** right after the **full dictionary form**—and recognizing it instantly is vital for hazard signs, news quotes, and urgent warnings.',
   beforeAfter:{
    beforeLabel:'Polite request not to (ないでください)',
    beforeText:'その柵[さく]の中[なか]に入[はい]らないでください。',
    beforeIsJapanese:true,
    beforeSub:'Please do not enter inside that fence.',
    afterLabel:'Blunt / emergency ban (dictionary V + な)',
    afterJa:'危[あぶ]ないから、その柵[さく]の中[なか]に==入[はい]るな==！',
    afterSub:'It’s dangerous—DO NOT go inside that fence!',
   },
   breakdownTitle:'Sentence breakdown · full dictionary form + な',
   tokens:[
    {ja:'危[あぶ]ないから',role:'Urgent reason',literal:'because it’s dangerous'},
    {ja:'その柵[さく]の中[なか]に入[はい]る',role:'Full dictionary form',literal:'go inside that fence'},
    {ja:'==な==！',role:'Blunt prohibition',literal:'DON’T!',focus:true},
   ],
   contextSignals:['入[はい]るな (Do not enter)','触[さわ]るな (Do not touch)','忘[わす]れるな (Don’t forget!)','〜なと書[か]いてある'],
  },
  formation:{
   heading:'Attach な directly after the full dictionary form.',
   lead:'One 100% uniform rule for Group 1, 2, and 3: **zero conjugation changes**—even **する → **==するな== and **来[く]る → **==来[く]るな== (reading stays ku!).',
   chainTitle:'Uniform formula · dictionary V + な',
   chainKind:'formula',
   steps:[
    {form:'V 辞書形[じしょけい]',label:'入[はい]る · 触[さわ]る · する · 来[く]る'},
    {form:'＋ ==な==',label:'Blunt prohibition particle'},
    {form:'==入[はい]るな / 触[さわ]るな==',label:'Don’t enter! / Don’t touch!',focus:true},
   ],
   tables:[
    {
     heading:'Examples of dictionary V + な on signs & warnings',
     headers:['Group','Dictionary V + な','Meaning & Context'],
     rows:[
      {
       cells:['Group 1','==入[はい]るな== / ==触[さわ]るな== / ==押[お]すな==','Do not enter! / Do not touch! / Do not push!'],
       jaCols:[1],
       badge:{text:'Hazard signs',tone:'mint'},
      },
      {
       cells:['Group 2','==忘[わす]れるな== / ==あきらめるな==','Don’t forget! / Don’t give up! (cheers)'],
       jaCols:[1],
      },
      {
       cells:['Group 3','==するな== / ==来[く]るな==','Don’t do it! / Don’t come!'],
       jaCols:[1],
       badge:{text:'来[く]るな (ku!)',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Critical trap:** **Never** attach な to the **ます-stem** (`入[はい]りな`, `食[た]べな`)! **V-stem + な** is actually a casual shortcut for **〜なさい** meaning a **positive command (“Go ahead and enter / eat”)**—the exact opposite of dictionary V + な!',
   qa:[
    {speaker:'A',ja:'あの機械[きかい]に「==触[さわ]るな==」と貼[は]ってありますね。',translation:'There’s a sticker reading “触るな” on that machine.'},
    {speaker:'B',ja:'はい、高圧[こうあつ]で危[あぶ]ないので「触[さわ]ってはいけません」という意味[いみ]です。',translation:'Yes, it’s high voltage and dangerous, so it means “Do not touch.”'},
   ],
  },
  examples:{
   heading:'Key to reading hazard warnings, strict bans, and fiery pep talks like “Don’t give up!”.',
   lead:'Just like 命令形[めいれいけい], you will encounter it frequently on signs, in stories, and in quoted speech **`〜なと言[い]われた`**.',
   sentence:{
    label:'Sentence · Urgent safety warning',
    ja:'危[あぶ]ないから、その柵[さく]の中[なか]に==入[はい]るな==！',
    translation:'It’s dangerous—don’t go inside that fence!',
    note:'入[はい]る (dictionary) + な delivers an immediate warning.',
   },
   dialogue:{
    label:'Dialogue · Explaining a warning sign',
    turns:[
     {speaker:'A',ja:'あそこの看板[かんばん]に「ごみを==捨[す]てるな==」と書[か]いてありますよ。',translation:'That sign over there says “ごみを捨てるな.”'},
     {speaker:'B',ja:'なるほど、「ここにごみを捨[す]ててはいけません」ということですね。',translation:'I see, so it means “You must not litter here.”'},
    ],
    note:'When paraphrasing blunt signs politely, 〜てはいけません is the standard equivalent.',
   },
   reading:{
    label:'Short reading · Coach’s pep talk before the finals',
    ja:'決勝戦[けっしょうせん]の前[まえ]、コーチは私[わたし]たちに「最後[さいご]まで==あきらめるな==。ミスをしても==あわてるな==」と言[い]いました。その言葉[ことば]を思[おも]い出[だ]して、チームみんなで最後[さいご]まで力[ちから]を合[あ]わせて戦[たたか]いました。',
    translation:'Before the championship match, our coach told us, “Don’t give up until the end! Even if you make a mistake, don’t panic!” Remembering those words, the whole team fought together right to the finish.',
    note:'In team pep talks, あきらめるな! (“Don’t give up!”) feels inspiring and passionate.',
   },
   comparison:{
    heading:'Comparison · Dictionary V + な vs V-stem + な (opposite meanings!)',
    columns:[
     {label:'Dictionary V + な (Ban)',tone:'mint'},
     {label:'V-stem + な (Short なさい)',tone:'sky'},
    ],
    rows:[
     {aspect:'Meaning',cells:['**DON’T do it!** (harsh prohibition)','**Go ahead and do it** (casual positive)']},
     {aspect:'Verb form',cells:['**Full dictionary form** (`食[た]べるな`, `入[はい]るな`)','**ます-stem** (`食[た]べな`, `入[はい]りな`)']},
     {aspect:'Example',ja:true,cells:['これを==食[た]べるな==！(Don’t eat this!)','これを==食[た]べな==！(Go ahead and eat!)']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Do not confuse with V-stem + な!',
     wrong:'危[あぶ]ないから、このボタンを押[お]しな！',
     right:'危[あぶ]ないから、このボタンを==押[お]すな==！',
     reason:'押[お]しな means “Go ahead and press it!” (short for 押[お]しなさい). To forbid (“Don’t press it!”), use full dictionary form **押[お]すな**.',
    },
    {
     kind:'boundary',
     badge:'Never use dictionary V + な with acquaintances or customers',
     wrong:'すみません、ここでたばこを吸[す]うな。',
     right:'すみません、ここでたばこを==吸[す]わないでください==。',
     reason:'Dictionary V + な is far too abrasive for polite interaction. Use **〜ないでください** or **〜てはいけません**.',
    },
   ],
  },
  writing:{
   heading:'Write a quoted warning sign or a spirited “Don’t give up!” quote.',
   prompt:'Write 1–2 sentences using dictionary V + な inside a sign quote (「〜な」と書[か]いてあります) or sports motivation.',
   starter:'看板[かんばん]に「（dictionary V）==な==」と書[か]いてあります。',
   aids:[
    {ja:'入[はい]るな',meaning:'do not enter'},
    {ja:'触[さわ]るな',meaning:'do not touch'},
    {ja:'捨[す]てるな',meaning:'do not litter'},
    {ja:'あきらめるな',meaning:'don’t give up'},
    {ja:'忘[わす]れるな',meaning:'don’t forget'},
   ],
   placeholder:'Write your warning-sign quote or cheer here…',
   rubric:[
    'Attaches な to the full dictionary form (including 来[く]るな), never the ます-stem.',
    'Used in an appropriate context (signage, emergency, quote, or cheering).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pattern',value:'Full dictionary V + ==な==',isJa:true},
    {key:'Group 3',value:'==するな== · ==来[く]るな== (stays ku!)',isJa:true},
    {key:'Polite equiv.',value:'〜てはいけません / 〜ないでください',isJa:true},
    {key:'Contexts',value:'Hazards · Signs · Quotes · Cheers'},
   ],
   exceptionTitle:'Watch out for V-stem + な!',
   exceptionBody:'**食[た]べるな** (dictionary + な) = **DON’T eat**; **食[た]べな** (stem + な) = **Eat up** (short for なさい). Total opposites!',
   reminder:{ja:'「ここに==入[はい]るな==」と書[か]いてあります。',translation:'It says “Do not enter here.”'},
   relatedTitle:'Command & prohibition family',
   related:[
    {ja:'命令形[めいれいけい]',meaning:'direct command (twin)'},
    {ja:'〜てはいけない',meaning:'polite prohibition'},
    {ja:'〜ないでください',meaning:'please don’t'},
   ],
  },
  practiceLead:'Attach な to the full dictionary form (never the ます-stem, which flips the meaning!), and recognize danger warnings, signs, and quotes.',
 },
};
