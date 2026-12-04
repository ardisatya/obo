export default {
 G042:{
  id:'G042',
  strandLabel:'Conditions, Reasons & Purpose · Automatic Results (と)',
  meaning:{
   heading:'Link a trigger to an inevitable, automatic result.',
   lead:'Picture pressing an elevator button: the door **automatically** opens! That is ==〜と==—connecting a trigger in Clause 1 to an **objective, predictable, repeatable outcome**. Because the result happens automatically, Clause 2 **cannot** contain requests, invitations, or speaker intentions.',
   visual:{
    mode:'clause-bridge',
    leftLabel:'Clause 1 · Trigger (non-past plain)',
    leftJa:'このボタンを押[お]==す==',
    leftSub:'Press this button',
    bridgeJa:'==と==',
    bridgeLabel:'“whenever / and then”',
    rightLabel:'Clause 2 · Inevitable / automatic result',
    rightJa:'ドアが開[あ]きます。',
    rightSub:'The door opens.',
   },
   breakdownTitle:'Sentence breakdown · trigger + と + automatic outcome',
   tokens:[
    {ja:'このボタンを押[お]す',role:'Trigger (dict V)',literal:'press this button'},
    {ja:'==と==',role:'Automatic bridge',literal:'and inevitably…',focus:true},
    {ja:'ドアが開[あ]きます',role:'Objective outcome',literal:'the door opens'},
   ],
   contextSignals:['〜と、〜ます (machines / nature)','まっすぐ行[い]くと (directions)','〜といつも〜 (routines)','〜と、〜た (instant discovery)'],
  },
  formation:{
   heading:'Attach と to the non-past plain form.',
   lead:'Strict rule: **never use past tense before **==と== (`押[お]したと` ×)! Always use the non-past plain form: **dict V / V-ない**, **い-adjective**, or **な-adjective / Noun + **==だ== (`静[しず]かだと`, `冬[ふゆ]だと`).',
   chainTitle:'Non-past plain form + と + Automatic result',
   chainKind:'formula',
   steps:[
    {form:'Dict V / V-ない',label:'押[お]す · 食[た]べない'},
    {form:'い-adj / な・N＋だ',label:'寒[さむ]い · 静[しず]かだ · 春[はる]だ'},
    {form:'==＋ と==',label:'押[お]すと · 寒[さむ]いと · 春[はる]だと',focus:true},
   ],
   tables:[
    {
     heading:'Four classic uses of 〜と',
     headers:['Situation','Example sentence','Meaning'],
     rows:[
      {
       cells:['Machine operation','このボタンを押[お]す==と==、ドアが開[あ]きます。','When you press this button, the door opens.'],
       jaCols:[1],
       badge:{text:'Automatic',tone:'mint'},
      },
      {
       cells:['Nature / Seasons','春[はる]になる==と==、桜[さくら]が咲[さ]きます。','When spring comes, cherry blossoms bloom.'],
       jaCols:[1],
      },
      {
       cells:['Giving directions','この道[みち]をまっすぐ行[い]く==と==、右[みぎ]に駅[えき]があります。','Go straight down this road and the station is on your right.'],
       jaCols:[1],
       badge:{text:'Directions',tone:'sky'},
      },
      {
       cells:['Unexpected discovery (past)','窓[まど]を開[あ]ける==と==、外[そと]は雪[ゆき]でした。','When I opened the window, it was snowing outside.'],
       jaCols:[1],
       badge:{text:'〜と、〜た',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Golden rule of 〜と:** Never close Clause 2 with **〜てください** (requests), **〜ましょう** (invitations), **〜たい** (desires), or **〜つもり** (plans)! Whenever you want to ask or invite someone, switch immediately to **〜たら**.',
   qa:[
    {speaker:'A',ja:'すみません、郵便局[ゆうびんきょく]はどこですか。',translation:'Excuse me, where is the post office?'},
    {speaker:'B',ja:'あの角[かど]を左[ひだり]へ曲[ま]がる==と==、すぐ左[ひだり]に見[み]えますよ。',translation:'Turn left at that corner and you’ll see it right on your left.'},
   ],
  },
  examples:{
   heading:'Essential for appliance manuals, street directions, natural laws, and narrative discoveries.',
   lead:'Notice that even when Clause 2 is past tense (`開[あ]きました` / `雪[ゆき]でした`), Clause 1 before **と** stays **non-past** (`開[あ]けると`).',
   sentence:{
    label:'Sentence · How an automatic door works',
    ja:'このボタンを押[お]す==と==、ドアが開[あ]きます。',
    translation:'When you press this button, the door opens.',
    note:'押[お]す (dict V) + と + 開[あ]きます (guaranteed mechanical result).',
   },
   dialogue:{
    label:'Dialogue · Talking about a personal habit',
    turns:[
     {speaker:'A',ja:'いつも元気[げんき]ですね。何[なに]か気[き]をつけていることはありますか。',translation:'You always look so energetic. Is there anything you pay attention to?'},
     {speaker:'B',ja:'私[わたし]はコーヒーを夜[よる]飲[の]む==と==、眠[ねむ]れなくなるんです。だから夕方[ゆうがた]から飲[の]みません。',translation:'Whenever I drink coffee at night, I can’t fall asleep. So I stop drinking it in the afternoon.'},
    ],
    note:'Predictable bodily reactions and routines fit 〜と naturally.',
   },
   reading:{
    label:'Short reading · Directions to the city library',
    ja:'駅[えき]の北口[きたぐち]を出[で]て、大[おお]きい道[みち]を五分[ごふん]くらいまっすぐ歩[ある]く==と==、銀行[ぎんこう]が見[み]えます。その銀行[ぎんこう]の角[かど]を右[みぎ]へ曲[ま]がる==と==、すぐ前[まえ]に図書館[としょかん]があります。迷[まよ]いにくいので安心[あんしん]です。',
    translation:'Leave the station’s north exit and walk straight along the main road for about five minutes, and you’ll see a bank. Turn right at that bank corner, and the library is right in front of you. It’s hard to get lost, so don’t worry.',
    note:'歩[ある]くと and 曲[ま]がると are the textbook Japanese way to give street directions.',
   },
   comparison:{
    heading:'Comparison · 〜と vs 〜たら',
    columns:[
     {label:'〜と',tone:'mint'},
     {label:'〜たら',tone:'sky'},
    ],
    rows:[
     {aspect:'Clause 1 form',cells:['**Non-past plain** (`押[お]すと`, `雨[あめ]だと`)','**Plain past + ら** (`押[お]したら`, `雨[あめ]だったら`)']},
     {aspect:'Requests / invitations in Clause 2?',cells:['**Not allowed!** (objective results only)','**Freely allowed!** (`〜てください`, `〜ましょう`)']},
     {aspect:'Example',ja:true,cells:['右[みぎ]へ曲[ま]がる==と==、駅[えき]があります。','駅[えき]に着[つ]い==たら==、電話[でんわ]してください。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'No past tense before と',
     wrong:'このボタンを押[お]したと、おつりが出[で]ます。',
     right:'このボタンを押[お]す==と==、おつりが出[で]ます。',
     reason:'Before と always use the **non-past** plain form (`押[お]すと`), never `押[お]したと`.',
    },
    {
     kind:'boundary',
     badge:'Do not end 〜と with a request or invitation',
     wrong:'駅[えき]に着[つ]くと、電話[でんわ]してください。',
     right:'駅[えき]に着[つ]い==たら==、電話[でんわ]してください。',
     reason:'Clause 2 is a request (`電話[でんわ]してください`), which **〜と** forbids—switch to **〜たら**.',
    },
   ],
  },
  writing:{
   heading:'Write a street direction, machine instruction, or personal routine using 〜と.',
   prompt:'Write 1–2 sentences using dictionary V + と with an objective result in Clause 2 (avoid 〜てください / 〜ましょう).',
   starter:'（non-past trigger）==と==、（automatic result / habit）。',
   aids:[
    {ja:'まっすぐ行[い]くと',meaning:'if you go straight'},
    {ja:'ボタンを押[お]すと',meaning:'when you press the button'},
    {ja:'春[はる]になると',meaning:'when spring comes'},
    {ja:'眠[ねむ]くなります',meaning:'get sleepy'},
    {ja:'見[み]えます',meaning:'comes into view'},
   ],
   placeholder:'Write your automatic cause-effect sentence here…',
   rubric:[
    'Uses the non-past plain form before と.',
    'Clause 2 states an objective result or habit rather than a request or invitation.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Verb',value:'Dict V / V-ない + ==と==',isJa:true},
    {key:'い-adj',value:'〜い + ==と== (寒[さむ]いと)',isJa:true},
    {key:'な-adj / N',value:'〜==だと== (静[しず]かだと)',isJa:true},
    {key:'Restriction',value:'Clause 2 ≠ commands / invitations / plans'},
   ],
   exceptionTitle:'Check the second clause!',
   exceptionBody:'If Clause 2 ends in **てください・ましょう・たい・つもり**, swap **と** for **たら** right away!',
   reminder:{ja:'このボタンを押[お]す==と==、ドアが開[あ]きます。',translation:'When you press this button, the door opens.'},
   relatedTitle:'Conditional family',
   related:[
    {ja:'〜たら',meaning:'if / once (versatile)'},
    {ja:'〜ば',meaning:'logical condition'},
    {ja:'〜なら',meaning:'respond to topic'},
    {ja:'〜ないと',meaning:'if not…, bad result'},
   ],
  },
  practiceLead:'Use the non-past plain form before と, and verify Clause 2 describes an objective or habitual result—never a request or invitation.',
 },

 G043:{
  id:'G043',
  strandLabel:'Conditions, Reasons & Purpose · Conditionals (たら)',
  meaning:{
   heading:'Express a versatile condition or what happens once something finishes.',
   lead:'Even though it is built on the plain past form (**た**), ==〜たら== **does not mean past tense!** Adding ==ら== turns it into a bridge: **once condition A is met or completed, B happens next**. Because it pairs with almost any ending, it is the safest everyday “if / when” pattern.',
   visual:{
    mode:'clause-bridge',
    leftLabel:'Clause 1 · Condition / A happens first',
    leftJa:'駅[えき]に着[つ]い==た==',
    leftSub:'Arrive at the station',
    bridgeJa:'==ら==',
    bridgeLabel:'“if / once”',
    rightLabel:'Clause 2 · Decision / follow-up B',
    rightJa:'電話[でんわ]してください。',
    rightSub:'Please give me a call.',
   },
   breakdownTitle:'Sentence breakdown · 2 main clauses',
   tokens:[
    {ja:'雨[あめ]が降[ふ]っ',role:'Condition (plain past)',literal:'rain falls'},
    {ja:'==たら==',role:'Conditional bridge',literal:'if / when …',focus:true},
    {ja:'イベントを体育館[たいいくかん]で行[おこな]います',role:'Backup plan (Clause B)',literal:'hold the event in the gym'},
   ],
   contextSignals:['もし〜たら','〜たら、どうですか','〜たら、〜た (surprise)'],
  },
  formation:{
   heading:'Attach ら directly to the plain past form.',
   lead:'Convert the predicate in the first clause to its plain past form (**た / かった / だった**), then attach ==ら==. For negative conditions (“if not…”), use **なかったら / くなかったら / じゃなかったら**.',
   chainTitle:'Formation flow · all word classes',
   chainKind:'transform',
   steps:[
    {form:'Base form',label:'降[ふ]る · 寒[さむ]い · 雨[あめ]'},
    {form:'Plain past',label:'降[ふ]った · 寒[さむ]かった · 雨[あめ]だった'},
    {form:'==＋ ら==',label:'降[ふ]ったら · 寒[さむ]かったら · 雨[あめ]だったら',focus:true},
   ],
   tables:[
    {
     heading:'Connection matrix for 〜たら (V / い / な / N)',
     headers:['Word class','Positive (if …)','Negative (if not …)','Note'],
     rows:[
      {
       cells:['Verb (V)','降[ふ]る → 降[ふ]っ==たら==','降[ふ]ら==なかったら==','Follows た形[けい] rules (行[い]く→行[い]ったら)'],
       jaCols:[1,2],
      },
      {
       cells:['い-adjective','寒[さむ]い → 寒[さむ]かっ==たら==','寒[さむ]く==なかったら==','Exception: いい → よかったら'],
       jaCols:[1,2],
       badge:{text:'いい→よかったら',tone:'sand'},
      },
      {
       cells:['な-adjective','静[しず]か → 静[しず]かだっ==たら==','静[しず]かじゃ==なかったら==','Uses だった, not なら'],
       jaCols:[1,2],
      },
      {
       cells:['Noun (N)','雨[あめ] → 雨[あめ]だっ==たら==','雨[あめ]じゃ==なかったら==','“If it is rainy”'],
       jaCols:[1,2],
      },
     ],
    },
   ],
   constraintNote:'**Key rule:** Unlike **〜と**, the second clause of **〜たら** freely takes invitations (〜ましょう), requests (〜てください), or advice (〜たほうがいい). The main rule: **A must happen before B**.',
   qa:[
    {speaker:'A',ja:'明日[あした]、雨[あめ]が==降[ふ]ったら==どうしますか。',translation:'What will we do if it rains tomorrow?'},
    {speaker:'B',ja:'雨[あめ]が==降[ふ]ったら==、体育館[たいいくかん]で準備[じゅんび]を続[つづ]けましょう。',translation:'If it rains, let’s continue setting up in the gym.'},
   ],
  },
  examples:{
   heading:'One pattern for three real situations: backup plans, time order, and surprises.',
   lead:'Watch the timeframe: in (1) and (2) the event has not happened yet, while in the reading (3) **〜たら、〜た** reports an unexpected discovery.',
   sentence:{
    label:'Sentence · Backup plan (hypothetical)',
    ja:'雨[あめ]が==降[ふ]ったら==、イベントを体育館[たいいくかん]で行[おこな]います。',
    translation:'If it rains, we will hold the event in the gymnasium.',
    note:'Rain is uncertain; 降[ふ]ったら sets the trigger for the backup plan.',
   },
   dialogue:{
    label:'Dialogue · Coworkers at the office',
    turns:[
     {speaker:'A',ja:'この資料[しりょう]、いつ確認[かくにん]しましょうか。',translation:'When should we review this document?'},
     {speaker:'B',ja:'会議[かいぎ]が==終[お]わったら==、すぐに見[み]ますね。',translation:'As soon as the meeting ends, I will look at it right away.'},
    ],
    note:'Since the meeting is sure to end, たら naturally means **“once / after it finishes.”**',
   },
   reading:{
    label:'Short reading · Heading home after work',
    ja:'昨日[きのう]、仕事[しごと]が==終[お]わったら==友達[ともだち]とラーメンを食[た]べに行[い]くつもりでした。でも、駅[えき]の改札[かいさつ]を==出[で]たら==、すごい雨[あめ]が降[ふ]っていました。傘[かさ]がなかったので、その日[ひ]はまっすぐ家[いえ]に帰[かえ]りました。',
    translation:'Yesterday, I planned to go eat ramen with a friend once work finished. However, when I stepped out of the station ticket gate, it was pouring rain. Since I had no umbrella, I went straight home that day.',
    note:'終[お]わったら = planned sequence; 改札[かいさつ]を出[で]たら、降[ふ]っていた = **unexpected discovery** in the past.',
   },
   comparison:{
    heading:'Quick Choice Map · 4 JLPT N4 Conditionals',
    columns:[
     {label:'〜たら',tone:'mint'},
     {label:'〜と',tone:'sky'},
     {label:'〜ば',tone:'neutral'},
     {label:'〜なら',tone:'sand'},
    ],
    rows:[
     {aspect:'Core nuance',cells:['Versatile; **A first → then B**','**Automatic / inevitable** (nature, machines)','**General condition** (“provided A”)','**Respond to topic** (“if it’s A…”)']},
     {aspect:'Allows requests / invitations?',cells:['**Yes, freely**','**Not allowed**','Limited (avoid on action verbs)','**Yes, freely**']},
     {aspect:'Order of A & B',cells:['A **before** B','A triggers B directly','Logical condition','B can happen **before** A']},
     {aspect:'Example',ja:true,cells:['駅[えき]に着[つ]い==たら==、電話[でんわ]して。','ボタンを押[お]す==と==、開[あ]きます。','安[やす]けれ==ば==、買[か]います。','日本[にほん]へ行[い]く==なら==、春[はる]がいいよ。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Do not attach ら to dictionary form',
     wrong:'明日[あした]、雨[あめ]が降[ふ]るたら中止[ちゅうし]です。',
     right:'明日[あした]、雨[あめ]が==降[ふ]ったら==中止[ちゅうし]です。',
     reason:'Convert to plain past (**降[ふ]った** / **雨[あめ]だった**) first, then add **ら**.',
    },
    {
     kind:'boundary',
     badge:'Reversed time order (use なら)',
     wrong:'日本[にほん]へ行[い]ったら、出発[しゅっぱつ]の前[まえ]にカメラを買[か]ったほうがいい。',
     right:'日本[にほん]へ==行[い]くなら==、出発[しゅっぱつ]の前[まえ]にカメラを買[か]ったほうがいい。',
     reason:'Buying the camera happens **before** leaving, not after arriving in Japan. Use **〜なら** for advice before A occurs.',
    },
   ],
  },
  writing:{
   heading:'Write a backup plan or follow-up plan for this week.',
   prompt:'Imagine a friend asks about your weekend plans. Write 1–2 sentences using 〜たら (such as a rainy-day backup plan or what you will do once class ends).',
   starter:'もし（condition）==たら==、（plan / invitation）。',
   aids:[
    {ja:'もし',meaning:'if (supposing)'},
    {ja:'晴[は]れる',meaning:'clear up / sunny'},
    {ja:'終[お]わる',meaning:'finish'},
    {ja:'暇[ひま]',meaning:'free / not busy'},
    {ja:'〜ましょう',meaning:'let’s…'},
   ],
   placeholder:'Write your conditional sentence here…',
   rubric:[
    'The first clause uses plain past (た / かった / だった) + ら.',
    'The action in the second clause genuinely follows after the first condition is met.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Verb',value:'V-た + ==ら== (行[い]ったら)',isJa:true},
    {key:'い-adj',value:'〜かった + ==ら== (よかったら)',isJa:true},
    {key:'な-adj / N',value:'〜だった + ==ら== (暇[ひま]だったら)',isJa:true},
    {key:'Register',value:'Spoken & Written (most versatile)'},
   ],
   exceptionTitle:'Remember the boundary',
   exceptionBody:'Clause **A** must occur before **B**. When B takes place before A, switch to **〜なら**.',
   reminder:{ja:'家[いえ]に着[つ]い==たら==、連絡[れんらく]してください。',translation:'Please message me once you get home.'},
   relatedTitle:'Conditional family',
   related:[
    {ja:'〜と',meaning:'automatic / inevitable'},
    {ja:'〜ば',meaning:'general condition'},
    {ja:'〜なら',meaning:'respond to topic'},
    {ja:'〜ても',meaning:'even if'},
   ],
  },
  practiceLead:'Convert the first clause to plain past + ら, and verify that the second clause happens after the first condition is fulfilled.',
 },

 G044:{
  id:'G044',
  strandLabel:'Conditions, Reasons & Purpose · Responding to a Premise (なら)',
  meaning:{
   heading:'Pick up the listener’s topic or plan to offer tailored advice.',
   lead:'Your friend says “I’m going to Kyoto by train tomorrow,” and you reply: **“If you’re going by train, you’d better leave early!”** That is ==〜なら==! Its big advantage over 〜たら: **Clause 2 can happen BEFORE Clause 1 takes place**.',
   visual:{
    mode:'clause-bridge',
    leftLabel:'Clause 1 · Listener’s premise / plan',
    leftJa:'電車[でんしゃ]で行[い]く',
    leftSub:'(If you’re) going by train',
    bridgeJa:'==なら==',
    bridgeLabel:'“if it’s … / speaking of …”',
    rightLabel:'Clause 2 · Advice / Recommendation / Decision',
    rightJa:'早[はや]く出[で]たほうがいいですよ。',
    rightSub:'You’d better leave early.',
   },
   breakdownTitle:'Sentence breakdown · premise (なら) + tailored response',
   tokens:[
    {ja:'電車[でんしゃ]で行[い]く',role:'Premise / plan',literal:'go by train'},
    {ja:'==なら==',role:'Topic catch',literal:'if indeed…',focus:true},
    {ja:'早[はや]く出[で]たほうがいいですよ',role:'Prep advice (before A!)',literal:'better leave early'},
   ],
   contextSignals:['〜なら、〜たほうがいいですよ','〜なら、〜がおすすめです','それなら (in that case)','N + なら (if you want N…)'],
  },
  formation:{
   heading:'Attach なら to plain forms, dropping だ on な-adjectives and nouns.',
   lead:'Memorize the small catch: **verbs & い-adjectives** take plain form (`行[い]くなら`, `安[やす]いなら`, `行[い]ったなら`), while **な-adjectives & nouns** attach **directly without だ** (`静[しず]か==なら==`, `学生[がくせい]==なら==`, `京都[きょうと]==なら==`)!',
   chainTitle:'Plain V・い / Bare な・N (no だ) + なら',
   chainKind:'formula',
   steps:[
    {form:'Plain V / い-adj',label:'行[い]く · 買[か]わない · 安[やす]い'},
    {form:'な-adj / N (drop だ!)',label:'静[しず]か · 学生[がくせい] · ラーメン'},
    {form:'==＋ なら==',label:'行[い]くなら · 静[しず]かなら · ラーメンなら',focus:true},
   ],
   tables:[
    {
     heading:'Connecting 〜なら across word classes',
     headers:['Word class','Connection','Example sentence','Meaning'],
     rows:[
      {
       cells:['Verb (V)','Plain form + ==なら==','京都[きょうと]へ==行[い]くなら==、新幹線[しんかんせん]が便利[べんり]ですよ。','If you’re going to Kyoto, the Shinkansen is convenient.'],
       jaCols:[1,2],
       badge:{text:'Pre-trip advice',tone:'mint'},
      },
      {
       cells:['い-adjective','Plain form + ==なら==','あまり==辛[から]くないなら==、私[わたし]も食[た]べられます。','If it’s not too spicy, I can eat it too.'],
       jaCols:[1,2],
      },
      {
       cells:['な-adjective','Stem (no だ!) + ==なら==','==暇[ひま]なら==、少[すこ]し手伝[てつだ]ってくれませんか。','If you’re free, could you help me for a moment?'],
       jaCols:[1,2],
       badge:{text:'Drop だ!',tone:'sand'},
      },
      {
       cells:['Noun (N)','Noun (no だ!) + ==なら==','おいしい==ラーメンなら==、駅[えき]の北口[きたぐち]にいい店[みせ]がありますよ。','If it’s good ramen you want, there’s a great shop by the north exit.'],
       jaCols:[1,2],
      },
     ],
    },
   ],
   constraintNote:'**Key rule:** Do not use **〜なら** for automatic natural laws like “when spring comes, cherry blossoms bloom” (that belongs to **〜と**). Use **〜なら** to respond to a plan, topic, or assumption on the table.',
   qa:[
    {speaker:'A',ja:'来月[らいげつ]、北海道[ほっかいどう]へ旅行[りょこう]に行[い]くんです。',translation:'Next month I’m taking a trip to Hokkaido.'},
    {speaker:'B',ja:'北海道[ほっかいどう]へ==行[い]くなら==、暖[あたた]かいコートを持[も]って行[い]ったほうがいいですよ。',translation:'If you’re going to Hokkaido, you should pack a warm coat.'},
   ],
  },
  examples:{
   heading:'Go-to pattern for restaurant tips, travel prep advice, and natural conversational responses.',
   lead:'Notice how crisp **N + なら** (“If you’re looking for N…”) is for recommending shops, spots, or people.',
   sentence:{
    label:'Sentence · Pre-departure advice',
    ja:'電車[でんしゃ]で==行[い]くなら==、早[はや]く出[で]たほうがいいですよ。',
    translation:'If you’re going by train, you’d better leave early.',
    note:'Leaving early happens BEFORE riding the train—ideal for なら, not たら.',
   },
   dialogue:{
    label:'Dialogue · Lunch recommendation',
    turns:[
     {speaker:'A',ja:'この辺[あた]りで安[やす]くておいしいランチはありませんか。',translation:'Is there a cheap, tasty lunch spot around here?'},
     {speaker:'B',ja:'==カレーなら==、あのビルの一階[いっかい]のお店[みせ]がおすすめです。',translation:'If you’re in the mood for curry, I recommend the place on the first floor of that building.'},
    ],
    note:'カレーなら catches the food topic cleanly without needing a long verb phrase.',
   },
   reading:{
    label:'Short reading · Advice on buying a new laptop',
    ja:'友達[ともだち]に「新[あたら]しいパソコンを買[か]いたい」と相談[そうだん]されました。大学[だいがく]へ毎日[まいにち]==持[も]って行[い]くなら==、軽[かる]いモデルのほうが楽[らく]です。でも、家[いえ]だけで==使[つか]うなら==、画面[がめん]が大[おお]きいタイプがいいと思[おも]います。',
    translation:'A friend asked my advice about buying a new laptop. If you’re carrying it to campus every day, a lightweight model is easier. On the other hand, if you’re only using it at home, I think a bigger screen is better.',
    note:'持[も]って行[い]くなら vs 使[つか]うなら tailors advice to each intended use.',
   },
   comparison:{
    heading:'Comparison · 〜なら vs 〜たら (time order!)',
    columns:[
     {label:'〜なら (B can precede A)',tone:'mint'},
     {label:'〜たら (A first → then B)',tone:'sky'},
    ],
    rows:[
     {aspect:'Order of events',cells:['**B can happen before A** (prep / advice)','**A must finish first**, then B follows']},
     {aspect:'Focus',cells:['Responding to a **topic / plan**','Setting a **trigger / time sequence**']},
     {aspect:'Example',ja:true,cells:['日本[にほん]へ==行[い]くなら==、ガイドブックを買[か]おう。','日本[にほん]へ==行[い]ったら==、お土産[みやげ]を買[か]おう。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Drop だ before なら on な-adj / nouns',
     wrong:'明日[あした]が雨[あめ]だなら、家[いえ]で映画[えいが]を見[み]ましょう。',
     right:'明日[あした]が==雨[あめ]なら==、家[いえ]で映画[えいが]を見[み]ましょう。',
     reason:'Nouns and な-adjectives attach directly to **なら** without だ (`雨[あめ]なら`, `静[しず]かなら`).',
    },
    {
     kind:'boundary',
     badge:'Don’t use なら for automatic natural laws',
     wrong:'春[はる]になるなら、桜[さくら]が咲[さ]きます。',
     right:'春[はる]に==なると==、桜[さくら]が咲[さ]きます。',
     reason:'Cherry blossoms blooming in spring is an automatic law of nature—use **〜と**, not なら.',
    },
   ],
  },
  writing:{
   heading:'Give advice or a recommendation to a friend planning a trip, meal, or purchase!',
   prompt:'Write 1–2 sentences using V/N + なら followed by advice (〜たほうがいい / 〜がおすすめです / 〜ましょう).',
   starter:'（plan / topic）==なら==、（advice / recommendation）。',
   aids:[
    {ja:'日本[にほん]へ行[い]くなら',meaning:'if you’re going to Japan'},
    {ja:'〜たほうがいいですよ',meaning:'you’d better …'},
    {ja:'〜がおすすめです',meaning:'I recommend …'},
    {ja:'暇[ひま]なら',meaning:'if you’re free'},
    {ja:'それなら',meaning:'in that case'},
   ],
   placeholder:'Write your 〜なら advice here…',
   rubric:[
    'Drops だ before なら on nouns and な-adjectives.',
    'Responds to a premise or plan with logical advice or a decision.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'V / い-adj',value:'Plain form + ==なら==',isJa:true},
    {key:'な-adj / N',value:'Bare stem (no だ!) + ==なら==',isJa:true},
    {key:'Time order',value:'Clause 2 may happen BEFORE Clause 1'},
    {key:'Best for',value:'Tips · Prep advice · Topic replies'},
   ],
   exceptionTitle:'Drop だ before なら!',
   exceptionBody:'Always write **学生[がくせい]なら** and **暇[ひま]なら**—never `学生[がくせい]だなら` or `暇[ひま]だなら`.',
   reminder:{ja:'カメラを==買[か]うなら==、秋葉原[あきはばら]がいいですよ。',translation:'If you’re buying a camera, Akihabara is a great place.'},
   relatedTitle:'Conditional family',
   related:[
    {ja:'〜たら',meaning:'A first → then B'},
    {ja:'〜と',meaning:'automatic result'},
    {ja:'〜ば',meaning:'logical condition'},
   ],
  },
  practiceLead:'Drop だ on nouns and な-adjectives before なら, and use なら to respond to plans or give preparation advice before A happens.',
 },

 G045:{
  id:'G045',
  strandLabel:'Conditions, Reasons & Purpose · Logical Conditions (ば)',
  meaning:{
   heading:'Highlight the key logical condition that enables a result.',
   lead:'Want to spotlight the **decisive condition**—like “**Provided the weather is good**, we can hold the event outdoors” or “**If it’s cheap**, I’ll buy it”? Use the conditional ==〜ば== form! Unlike 〜たら (time sequence), ==〜ば== focuses on **what condition makes the result possible**.',
   visual:{
    mode:'clause-bridge',
    leftLabel:'Clause 1 · Prerequisite (ば-form)',
    leftJa:'天気[てんき]が==よけれ==',
    leftSub:'The weather is good',
    bridgeJa:'==ば==',
    bridgeLabel:'“provided / if”',
    rightLabel:'Clause 2 · Enabled outcome',
    rightJa:'イベントを外[そと]で開[ひら]けます。',
    rightSub:'We can hold the event outdoors.',
   },
   breakdownTitle:'Sentence breakdown · prerequisite (ば-form) + logical outcome',
   tokens:[
    {ja:'天気[てんき]が',role:'Condition subject',literal:'the weather'},
    {ja:'==よければ==',role:'ば-form of いい (よい)',literal:'if it is good',focus:true},
    {ja:'イベントを外[そと]で開[ひら]けます',role:'Enabled outcome',literal:'can hold the event outside'},
   ],
   contextSignals:['〜ば〜できる / わかる','よければ (if good / if you like)','安[やす]ければ (if cheap)','〜なければ (if not…)'],
  },
  formation:{
   heading:'Change the ending to ～ば, ～れば, or ～ければ.',
   lead:'Clean conjugation rules: **Group 1 (`u → e + ば`)**, **Group 2 (`る → れば`)**, **する → **==すれば==, **来[く]る → **==来[く]れば==, **い-adjectives (`い → ければ`)**, and **negatives (`〜ない → 〜なければ`)**. Memorize the #1 exam exception: **いい → **==よければ==!',
   chainTitle:'Forming 〜ば (Verbs & い-adjectives)',
   chainKind:'transform',
   steps:[
    {form:'行[い]く · 食[た]べる · 安[やす]い',label:'Base form'},
    {form:'行[い]け · 食[た]べれ · 安[やす]けれ',label:'Shift ending'},
    {form:'==＋ ば==',label:'行[い]けば · 食[た]べれば · 安[やす]ければ',focus:true},
   ],
   tables:[
    {
     heading:'Complete 〜ば conjugation table',
     headers:['Word class','Rule','Examples','Meaning'],
     rows:[
      {
       cells:['Verb Group 1','う-row → ==え + ば==','行[い]く → ==行[い]けば== · 読[よ]む → ==読[よ]めば==','if you go / read'],
       jaCols:[2],
       badge:{text:'u → e + ば',tone:'mint'},
      },
      {
       cells:['Verb Group 2','Drop る + ==れば==','見[み]る → ==見[み]れば== · 食[た]べる → ==食[た]べれば==','if you look / eat'],
       jaCols:[2],
      },
      {
       cells:['Verb Group 3','Memorize directly','する → ==すれば== · 来[く]る → ==来[く]れば==','if you do / come'],
       jaCols:[2],
      },
      {
       cells:['い-adjective','い → ==ければ==','安[やす]い → ==安[やす]ければ== · いい → ==よければ==','if cheap / good'],
       jaCols:[2],
       badge:{text:'いい→よければ',tone:'sand'},
      },
      {
       cells:['な-adj / Noun','〜==であれば== / 〜なら','静[しず]か==であれば== · 学生[がくせい]==であれば==','if quiet / a student (formal)'],
       jaCols:[2],
      },
     ],
    },
   ],
   constraintNote:'**Key rule:** When Clause 1 is an **action verb with the same subject** as Clause 2, avoid ending with a request or personal intention (`家[いえ]に帰[かえ]れば、電話[でんわ]してください` sounds unnatural → use **帰[かえ]ったら**). When Clause 1 is a **state** (`よければ`, `時間[じかん]があれば`), requests and offers are completely fine!',
   qa:[
    {speaker:'A',ja:'この漢字[かんじ]の読[よ]み方[かた]、どうしたら分[わ]かりますか。',translation:'How can I figure out how to read this kanji?'},
    {speaker:'B',ja:'辞書[じしょ]で==調[しら]べれば==、すぐ分[わ]かりますよ。',translation:'If you look it up in a dictionary, you’ll know right away.'},
   ],
  },
  examples:{
   heading:'Sharp and natural for general rules, logical conditions, practical solutions, and polite offers.',
   lead:'Pairs seamlessly with potential verbs (`行[い]けば見[み]られます`, `練習[れんしゅう]すれば上手[じょうず]になります`).',
   sentence:{
    label:'Sentence · Outdoor event prerequisite',
    ja:'天気[てんき]が==よければ==、イベントを外[そと]で開[ひら]けます。',
    translation:'If the weather is good, we can hold the event outside.',
    note:'いい → よければ + 開[ひら]けます (potential form).',
   },
   dialogue:{
    label:'Dialogue · Politely offering a souvenir snack',
    turns:[
     {speaker:'A',ja:'京都[きょうと]のお土産[みやげ]です。==よければ==、どうぞ召[め]し上[あ]がってください。',translation:'Here’s a souvenir from Kyoto. If you’d like, please go ahead and enjoy some.'},
     {speaker:'B',ja:'わあ、ありがとうございます！いただきます。',translation:'Oh, thank you so much! I’d love some.'},
    ],
    note:'よければ (“if you don’t mind / if you like”) is a staple polite softener in daily Japanese.',
   },
   reading:{
    label:'Short reading · Smart supermarket savings',
    ja:'近所[きんじょ]のスーパーは、夜[よる]七時[しちじ]すぎに==行[い]けば==、お弁当[べんとう]が半額[はんがく]になります。少[すこ]し==歩[ある]けば==着[つ]くので、時間[じかん]が==あれば==よく利用[りよう]しています。うまく使[つか]えば、食費[しょくひ]をかなり減[へ]らせます。',
    translation:'At the neighborhood supermarket, if you go after 7 p.m., bento boxes are half price. It’s just a short walk away, so whenever I have time I shop there often. If you use it smartly, you can cut food costs quite a bit.',
    note:'行[い]けば, 歩[ある]けば, あれば, and 使[つか]えば each frame a logical enabling condition.',
   },
   comparison:{
    heading:'Comparison · 〜ば vs 〜たら (when is ば better?)',
    columns:[
     {label:'〜ば (Logical condition)',tone:'mint'},
     {label:'〜たら (Sequence / Versatile)',tone:'sky'},
    ],
    rows:[
     {aspect:'Core spotlight',cells:['**Provided condition A holds**, B follows / is possible','**Once A occurs**, then B happens']},
     {aspect:'Best fit example',ja:true,cells:['地図[ちず]を==見[み]れば==、すぐ分[わ]かります。','駅[えき]に==着[つ]いたら==、連絡[れんらく]してください。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'いい becomes よければ, never いければ!',
     wrong:'明日[あした]、天気[てんき]がいければ山[やま]へ登[のぼ]ります。',
     right:'明日[あした]、天気[てんき]が==よければ==山[やま]へ登[のぼ]ります。',
     reason:'いい always conjugates from よい → **よければ** (never いければ or よかったば).',
    },
    {
     kind:'boundary',
     badge:'Avoid requests after an action-verb V-ば',
     wrong:'家[いえ]に帰[かえ]れば、すぐ電話[でんわ]してください。',
     right:'家[いえ]に==帰[かえ]ったら==、すぐ電話[でんわ]してください。',
     reason:'Because 帰[かえ]る is an action verb followed by a request, switch to **〜たら** (`帰[かえ]ったら`).',
    },
   ],
  },
  writing:{
   heading:'Write a logical condition or practical tip using the 〜ば form.',
   prompt:'Write 1–2 sentences using V-ば or い→ければ (such as study advice, weather conditions, or general rules).',
   starter:'（condition V-ば / 〜ければ）、（enabled outcome）。',
   aids:[
    {ja:'天気[てんき]がよければ',meaning:'if the weather is good'},
    {ja:'練習[れんしゅう]すれば',meaning:'if you practice'},
    {ja:'時間[じかん]があれば',meaning:'if there is time'},
    {ja:'安[やす]ければ',meaning:'if it is cheap'},
    {ja:'〜できます',meaning:'can do …'},
   ],
   placeholder:'Write your logical 〜ば sentence here…',
   rubric:[
    'Conjugates 〜ば accurately (including いい → よければ and 来[く]る → 来[く]れば).',
    'Clause 2 presents a logical result enabled by Clause 1.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Group 1',value:'う-row → ==え + ば== (行[い]けば)',isJa:true},
    {key:'Group 2',value:'る → ==れば== (見[み]れば)',isJa:true},
    {key:'Group 3',value:'==すれば== · ==来[く]れば==',isJa:true},
    {key:'い-adj',value:'い → ==ければ== (いい→==よければ==)',isJa:true},
   ],
   exceptionTitle:'いい → よければ!',
   exceptionBody:'Always build いい from よい (**よければ**). And for requests following action verbs, use **〜たら** instead.',
   reminder:{ja:'毎日[まいにち]==練習[れんしゅう]すれば==、必[かなら]ず上手[じょうず]になります。',translation:'If you practice every day, you will definitely improve.'},
   relatedTitle:'Conditional family',
   related:[
    {ja:'〜ば〜ほど',meaning:'the more …, the more …'},
    {ja:'〜ばよかった',meaning:'wish I had … (regret)'},
    {ja:'〜たら',meaning:'if / once'},
   ],
  },
  practiceLead:'Conjugate 〜ば across Groups 1, 2, 3, and い-adjectives (remember よければ!), and keep the condition-result link logical.',
 },

 G046:{
  id:'G046',
  strandLabel:'Conditions, Reasons & Purpose · Unwanted Consequences (ないと)',
  meaning:{
   heading:'Warn of a bad consequence if an action is skipped.',
   lead:'==〜ないと== pairs negative **V-ない** with **と** (“if you don’t …, something unwanted will happen!”). Big spoken bonus: Japanese speakers often **drop Clause 2 completely** (`もう帰[かえ]らないと！`), which instantly means **“I’ve gotta head home!”**',
   visual:{
    mode:'clause-bridge',
    leftLabel:'Clause 1 · If not done (V-ない)',
    leftJa:'早[はや]く出[で]==ない==',
    leftSub:'If we don’t leave soon',
    bridgeJa:'==と==',
    bridgeLabel:'“or else …”',
    rightLabel:'Clause 2 · Bad consequence (often omitted)',
    rightJa:'バスに間[ま]に合[あ]いません。',
    rightSub:'We’ll miss the bus.',
   },
   breakdownTitle:'Sentence breakdown · V-ない + と + unwanted result',
   tokens:[
    {ja:'早[はや]く出[で]ない',role:'Negative condition (V-ない)',literal:'not leave quickly'},
    {ja:'==と==',role:'Consequence trigger',literal:'otherwise…',focus:true},
    {ja:'バスに間[ま]に合[あ]いません',role:'Unwanted outcome',literal:'won’t make the bus'},
   ],
   contextSignals:['早[はや]く〜ないと (if not quickly…)','〜ないと間[ま]に合[あ]わない','もう〜ないと！(gotta …!)','〜ないとだめ (must)'],
  },
  formation:{
   heading:'Convert the verb to ない-form, then attach と.',
   lead:'Effortless formula: **V-ない + **==と== (`急[いそ]がないと`, `勉強[べんきょう]しないと`, `来[こ]ないと`). In full sentences, Clause 2 names the unwanted result (`遅[おく]れます`, `風邪[かぜ]をひきます`); in casual speech or self-talk, stopping right at ==〜ないと== implies “or else it’ll be bad (so I must)!”',
   chainTitle:'Dict V → V-ない → V-ないと (+ bad outcome)',
   chainKind:'transform',
   steps:[
    {form:'出[で]る / 帰[かえ]る',label:'Dictionary form'},
    {form:'出[で]ない / 帰[かえ]らない',label:'ない-form'},
    {form:'==出[で]ないと / 帰[かえ]らないと==',label:'If we don’t… / Gotta…',focus:true},
   ],
   tables:[
    {
     heading:'Two everyday styles of 〜ないと',
     headers:['Style','Example sentence','Meaning & Nuance'],
     rows:[
      {
       cells:['Full sentence (reminder)','早[はや]く==出[で]ないと==、バスに間[ま]に合[あ]いません。','If we don’t leave soon, we’ll miss the bus.'],
       jaCols:[1],
       badge:{text:'Full form',tone:'mint'},
      },
      {
       cells:['Clipped (spoken)','あっ、もう八時[はちじ]だ！そろそろ==帰[かえ]らないと==。','Oh, it’s eight already! I’ve gotta head home soon.'],
       jaCols:[1],
       badge:{text:'Natural spoken',tone:'sand'},
      },
      {
       cells:['With いけない / だめ','明日[あした]までに==終[お]わらせないと==いけません。','I have to get it finished by tomorrow.'],
       jaCols:[1],
      },
     ],
    },
   ],
   constraintNote:'**Key rule:** **ない** inside 〜ないと is **hypothetical (“if not …”)**, not a fact that someone already skipped it! Also, 〜ないと sounds like a **practical, friendly nudge**, not anger or a threat.',
   qa:[
    {speaker:'A',ja:'まだ準備[じゅんび]してるの？もう七時[しちじ]半[はん]だよ。',translation:'Still getting ready? It’s 7:30 already.'},
    {speaker:'B',ja:'わあ、急[いそ]いで==出[で]ないと==、電車[でんしゃ]に遅[おく]れる！',translation:'Whoa, if I don’t hurry out, I’ll miss my train!'},
   ],
  },
  examples:{
   heading:'Vibrant for beating deadlines, staying healthy, and voicing personal reminders.',
   lead:'Trailing off at **〜ないと。** is one of the most frequent spoken alternatives to 〜なければいけない in daily Japanese.',
   sentence:{
    label:'Sentence · Catching the bus on time',
    ja:'早[はや]く==出[で]ないと==、バスに間[ま]に合[あ]いません。',
    translation:'If we don’t leave early, we won’t make the bus.',
    note:'出[で]る → 出[で]ない + と + unwanted result (間[ま]に合[あ]いません).',
   },
   dialogue:{
    label:'Dialogue · Coworkers wrapping up late',
    turns:[
     {speaker:'A',ja:'もうすぐ終電[しゅうでん]の時間[じかん]じゃないですか。',translation:'Isn’t it almost time for the last train?'},
     {speaker:'B',ja:'本当[ほんとう]ですね！あと五分[ごふん]で片付[かたづ]けて==帰[かえ]らないと==。',translation:'You’re right! I’ve gotta tidy up in five minutes and head home.'},
    ],
    note:'帰[かえ]らないと naturally leaves いけません / the bad outcome unspoken.',
   },
   reading:{
    label:'Short reading · Staying healthy in winter',
    ja:'最近[さいきん]、とても寒[さむ]くなってきました。暖[あたた]かい服[ふく]を==着[き]ないと==、すぐ風邪[かぜ]をひいてしまいます。それから、夜[よる]しっかり==寝[ね]ないと==、次[つぎ]の日[ひ]の仕事[しごと]に集中[しゅうちゅう]できません。今週[こんしゅう]は早[はや]めに==休[やす]まないと==。',
    translation:'It’s gotten really cold lately. If you don’t wear warm clothes, you’ll catch a cold right away. Plus, if you don’t sleep well at night, you can’t focus on work the next day. I really need to get some early rest this week.',
    note:'The first two sentences spell out the consequences; the last ends concisely with 休[やす]まないと.',
   },
   comparison:{
    heading:'Comparison · 〜ないと vs 〜なければいけない',
    columns:[
     {label:'〜ないと (+ result / trailing)',tone:'mint'},
     {label:'〜なければいけない',tone:'sky'},
    ],
    rows:[
     {aspect:'Tone & Register',cells:['**Practical, concise, casual** (spoken)','**Complete & polite** (rules, work, writing)']},
     {aspect:'Names specific risk?',cells:['**Yes, directly** (`遅[おく]れます`, `風邪[かぜ]をひきます`)','No (states obligation generally)']},
     {aspect:'Example',ja:true,cells:['メモを==取[と]らないと==、忘[わす]れますよ。','メモを==取[と]らなければいけません==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Convert to V-ない first (watch こないと)',
     wrong:'時間[じかん]どおりに来[く]るないと、入[はい]れません。',
     right:'時間[じかん]どおりに==来[こ]ないと==、入[はい]れません。',
     reason:'Attach と to **V-ない** (`来[こ]ない` → **来[こ]ないと**), never dictionary form.',
    },
    {
     kind:'boundary',
     badge:'Avoid trailing 〜ないと in very formal settings',
     wrong:'社長[しゃちょう]、明日[あした]までに資料[しりょう]を作[つく]らないと。',
     right:'社長[しゃちょう]、明日[あした]までに資料[しりょう]を==作[つく]らなければなりません==。',
     reason:'Trailing off at `〜ないと。` is too casual for a boss or formal writing—use the full polite obligation form.',
    },
   ],
  },
  writing:{
   heading:'Write a practical reminder to avoid being late, forgetting, or burning out using 〜ないと.',
   prompt:'Write 1–2 sentences using V-ないと + an unwanted consequence (and optionally a trailing 〜ないと).',
   starter:'（V-ない）==と==、（unwanted consequence）。',
   aids:[
    {ja:'早[はや]く出[で]ないと',meaning:'if we don’t leave soon'},
    {ja:'メモしないと',meaning:'if I don’t take notes'},
    {ja:'間[ま]に合[あ]いません',meaning:'won’t make it in time'},
    {ja:'忘[わす]れてしまいます',meaning:'will end up forgetting'},
    {ja:'もう帰[かえ]らないと',meaning:'gotta head home'},
   ],
   placeholder:'Write your 〜ないと reminder here…',
   rubric:[
    'Accurately builds V-ない + と.',
    'Links to a logical unwanted consequence (or uses the concise spoken necessity nuance).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Full form',value:'V-ない + ==と== + Bad consequence',isJa:true},
    {key:'Clipped',value:'V-ない + ==と==。（= gotta…）',isJa:true},
    {key:'来る',value:'来[こ]ない → ==来[こ]ないと==',isJa:true},
    {key:'Register',value:'Practical & Casual Spoken'},
   ],
   exceptionTitle:'Stopping at ないと = “Gotta!”',
   exceptionBody:'**もう行[い]かないと。** isn’t an incomplete error—it’s the most natural spoken way to say “I really have to go now!”',
   reminder:{ja:'急[いそ]が==ないと==、電車[でんしゃ]に遅[おく]れますよ。',translation:'If we don’t hurry, we’ll miss the train.'},
   relatedTitle:'Obligation & conditional family',
   related:[
    {ja:'〜と',meaning:'automatic result'},
    {ja:'〜なければいけない',meaning:'have to (full form)'},
    {ja:'〜たら',meaning:'if / once'},
   ],
  },
  practiceLead:'Form V-ない + と to warn of an unwanted outcome, and recognize clipped 〜ないと as natural spoken necessity.',
 },

 G047:{
  id:'G047',
  strandLabel:'Conditions, Reasons & Purpose · Proportional Change (ば〜ほど)',
  meaning:{
   heading:'Express proportional change between two rising qualities or actions.',
   lead:'Want to say **“The more you practice, the better you get”** or **“The closer to the station, the higher the rent”**? Use rhythmic ==〜ば〜ほど==! Its trademark is unmistakable: **repeat the same word twice**—first in **ば-form**, then immediately in **base form + ほど**!',
   visual:{
    mode:'clause-bridge',
    leftLabel:'Clause 1 · Repeated pair (ば-form + base)',
    leftJa:'練習[れんしゅう]==すればする==',
    leftSub:'The more you practice',
    bridgeJa:'==ほど==',
    bridgeLabel:'“the more …”',
    rightLabel:'Clause 2 · Proportional change',
    rightJa:'上手[じょうず]になります。',
    rightSub:'The better you become.',
   },
   breakdownTitle:'Sentence breakdown · X-ば + base X + ほど + changing Y',
   tokens:[
    {ja:'練習[れんしゅう]==すれば==',role:'ば-form',literal:'if you practice',focus:true},
    {ja:'==するほど==',role:'Dict form + ほど',literal:'to the degree you do',focus:true},
    {ja:'上手[じょうず]になります',role:'Proportional outcome',literal:'become more skilled'},
   ],
   contextSignals:['V-ば Vほど','〜ければ〜いほど','〜なら〜なほど','どんどん〜になる'],
  },
  formation:{
   heading:'Repeat the same word as ば-form plus base form and ほど.',
   lead:'Never drop the repetition! **Verbs:** `V-ば + dict V + ==ほど==` (`読[よ]めば読[よ]むほど`). **い-adjectives:** `〜ければ + 〜い + ==ほど==` (`安[やす]ければ安[やす]いほど`, `よければいいほど`). **な-adjectives:** `〜なら + 〜な + ==ほど==` (`静[しず]かなら静[しず]かなほど`).',
   chainTitle:'X (ば-form) + X (base form) + ほど',
   chainKind:'formula',
   steps:[
    {form:'ば-form',label:'すれば · 安[やす]ければ · 静[しず]かなら'},
    {form:'Repeat base form',label:'する · 安[やす]い · 静[しず]かな'},
    {form:'==＋ ほど==',label:'すればするほど · 安[やす]ければ安[やす]いほど',focus:true},
   ],
   tables:[
    {
     heading:'Repetition patterns for 〜ば〜ほど across V, い-adj, and な-adj',
     headers:['Word class','Pattern','Example sentence','Meaning'],
     rows:[
      {
       cells:['Verb (V)','V-ば + dict V + ==ほど==','この歌[うた]は==聞[き]けば聞[き]くほど==好[す]きになります。','The more I listen to this song, the more I like it.'],
       jaCols:[1,2],
       badge:{text:'Repeat verb',tone:'mint'},
      },
      {
       cells:['い-adjective','〜ければ + 〜い + ==ほど==','駅[えき]に==近[ちか]ければ近[ちか]いほど==家賃[やちん]が高[たか]いです。','The closer it is to the station, the higher the rent.'],
       jaCols:[1,2],
      },
      {
       cells:['な-adjective','〜なら + 〜な + ==ほど==','操作[そうさ]は==簡単[かんたん]なら簡単[かんたん]なほど==いいです。','The simpler the controls are, the better.'],
       jaCols:[1,2],
       badge:{text:'なら + なほど',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Key rule:** Clause 2 does **not** have to go up—it can also describe a **decrease**, such as `練習[れんしゅう]すればするほど、緊張[きんちょう]が少[すく]なくなります` (“The more you practice, the less nervous you feel”).',
   qa:[
    {speaker:'A',ja:'日本語[にほんご]の漢字[かんじ]、なかなか覚[おぼ]えられません。',translation:'I really struggle to memorize Japanese kanji.'},
    {speaker:'B',ja:'大変[たいへん]ですが、==使[つか]えば使[つか]うほど==自然[しぜん]に覚[おぼ]えられますよ。',translation:'It’s tough, but the more you use them, the more naturally they stick.'},
   ],
  },
  examples:{
   heading:'Expressive for learning curves, life wisdom, personal taste, and comparing properties.',
   lead:'The compact set phrase **〜ば〜ほどいい** (“the more …, the better”) is super common for stating ideal preferences (`早[はや]ければ早[はや]いほどいい`).',
   sentence:{
    label:'Sentence · Effort paying off',
    ja:'==練習[れんしゅう]すればするほど==、上手[じょうず]になります。',
    translation:'The more you practice, the better you get.',
    note:'For 〜する compound verbs, you only need to repeat する (練習[れんしゅう]すればするほど).',
   },
   dialogue:{
    label:'Dialogue · Planning a group barbecue',
    turns:[
     {speaker:'A',ja:'来週[らいしゅう]のバーベキュー、何人[なんにん]くらい集[あつ]まったらいいかな。',translation:'For next week’s BBQ, how many people do you think should come?'},
     {speaker:'B',ja:'==多[おお]ければ多[おお]いほど==楽[たの]しいよ！みんな誘[さそ]おう。',translation:'The more the merrier! Let’s invite everyone.'},
    ],
    note:'多[おお]ければ多[おお]いほど repeats the い-adjective to show a direct trend.',
   },
   reading:{
    label:'Short reading · Charm of an old town',
    ja:'この古[ふる]い町[まち]は、==歩[ある]けば歩[ある]くほど==新[あたら]しい発見[はっけん]があります。小[ちい]さなカフェや昔[むかし]ながらのパン屋[や]さんがあって、==知[し]れば知[し]るほど==魅力[みりょく]を感[かん]じます。今度[こんど]はもっと長[なが]く滞在[たいざい]したいです。',
    translation:'The more you stroll through this old town, the more new discoveries you make. With tiny cafés and traditional bakeries, the better you get to know it, the more charming it feels. Next time I want to stay longer.',
    note:'歩[ある]けば歩[ある]くほど and 知[し]れば知[し]るほど build a deepening sense of appreciation.',
   },
   comparison:{
    heading:'Comparison · 〜ば〜ほど vs 〜ほど〜ない',
    columns:[
     {label:'X-ば X-ほど (The more…)',tone:'mint'},
     {label:'AはBほど〜ない (Not as… as)',tone:'sky'},
    ],
    rows:[
     {aspect:'Structure',cells:['**Repeats the same word** + ほど','**Two different items** + ほど + **negative**']},
     {aspect:'Meaning',cells:['The more X rises, the more Y shifts','A falls short of B’s level']},
     {aspect:'Example',ja:true,cells:['==考[かんが]えれば考[かんが]えるほど==分[わ]からない。','去年[きょねん]==ほど==暑[あつ]==くない==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Never omit the repeated word before ほど!',
     wrong:'日本語[にほんご]は勉強[べんきょう]すればほど面白[おもしろ]くなります。',
     right:'日本語[にほんご]は==勉強[べんきょう]すればするほど==面白[おもしろ]くなります。',
     reason:'You must repeat the base form before ほど (**勉強[べんきょう]すればするほど**), never `すればほど`.',
    },
    {
     kind:'boundary',
     badge:'な-adjectives use なら〜なほど',
     wrong:'部屋[へや]は静[しず]かば静[しず]かほどいいです。',
     right:'部屋[へや]は==静[しず]かなら静[しず]かなほど==いいです。',
     reason:'な-adjectives don’t take ば directly—use **静[しず]かなら静[しず]かなほど** (or 静[しず]かであればあるほど).',
    },
   ],
  },
  writing:{
   heading:'Write a “the more …, the more …” observation from study, hobbies, or daily life.',
   prompt:'Write 1–2 sentences using V-ばVほど or 〜ければ〜いほど.',
   starter:'（X-ば）==（base X）ほど==、（proportional change）。',
   aids:[
    {ja:'練習[れんしゅう]すればするほど',meaning:'the more you practice'},
    {ja:'読[よ]めば読[よ]むほど',meaning:'the more you read'},
    {ja:'早[はや]ければ早[はや]いほどいい',meaning:'the earlier the better'},
    {ja:'安[やす]ければ安[やす]いほど',meaning:'the cheaper'},
    {ja:'面白[おもしろ]くなります',meaning:'becomes more interesting'},
   ],
   placeholder:'Write your 〜ば〜ほど sentence here…',
   rubric:[
    'Repeats the same predicate (ば-form + base form + ほど).',
    'Clause 2 shows a proportional change or preference.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Verb',value:'V-ば + dict V + ==ほど==',isJa:true},
    {key:'い-adj',value:'〜ければ + 〜い + ==ほど==',isJa:true},
    {key:'な-adj',value:'〜なら + 〜な + ==ほど==',isJa:true},
    {key:'Favorite',value:'早[はや]ければ早[はや]い==ほどいい==',isJa:true},
   ],
   exceptionTitle:'Always repeat the word twice!',
   exceptionBody:'Never drop the second word before ほど (`読[よ]めばほど` × → **読[よ]めば読[よ]むほど** ✓). For `〜する` verbs, repeating `する` is enough (`練習[れんしゅう]すればするほど`).',
   reminder:{ja:'==練習[れんしゅう]すればするほど==、上手[じょうず]になります。',translation:'The more you practice, the better you get.'},
   relatedTitle:'Comparison & conditional family',
   related:[
    {ja:'〜ば',meaning:'logical condition'},
    {ja:'〜ほど〜ない',meaning:'not as … as'},
    {ja:'〜ようになる',meaning:'come to be able / accustomed'},
   ],
  },
  practiceLead:'Repeat the predicate in ば-form + base form + ほど (never drop the second word!), and match it with a proportional outcome.',
 },

 G048:{
  id:'G048',
  strandLabel:'Time, Aspect & Change · Time Reference (とき)',
  meaning:{
   heading:'Use an action or state as a time anchor.',
   lead:'You met ==〜とき== (“when…”) at N5. At N4, the real game-changer is mastering **dictionary form (`Vる＋とき`) vs past form (`Vた＋とき`)** right before とき: swapping that single form flips whether the main action happens **before** or **after**!',
   visual:{
    mode:'clause-bridge',
    leftLabel:'Clause 1 · Time anchor (before leaving)',
    leftJa:'事務所[じむしょ]を出[で]==る==',
    leftSub:'When (about to) leave the office',
    bridgeJa:'==とき==',
    bridgeLabel:'“when”',
    rightLabel:'Clause 2 · Main action',
    rightJa:'道具[どうぐ]をもう一度[いちど]確[たし]かめました。',
    rightSub:'I double-checked the tools.',
   },
   breakdownTitle:'Sentence breakdown · time anchor (とき) + main event',
   tokens:[
    {ja:'事務所[じむしょ]を出[で]る',role:'Dictionary form (not yet out)',literal:'about to leave the office'},
    {ja:'==とき==、',role:'Time marker',literal:'when / at the time',focus:true},
    {ja:'道具[どうぐ]を確[たし]かめました',role:'Main event (past)',literal:'checked the tools'},
   ],
   contextSignals:['Vる＋とき (before / about to)','Vた＋とき (after completing)','な-adj＋なとき','N＋のとき'],
  },
  formation:{
   heading:'Connect plain verbs, い-adjectives, な-adjectives with な, or nouns with の to とき.',
   lead:'Basic links follow noun modification: **plain V**, **い-adjective**, **な-adjective + **==な==, **Noun + **==の==. For action verbs, remember the sensei rule: ==dict V＋とき==** = before / in the middle of the action**; ==V-た＋とき==** = after completing / arriving**—even when the main sentence is past tense!',
   chainTitle:'(Vる/Vた · い-adj · な＋な · N＋の) + とき',
   chainKind:'formula',
   steps:[
    {form:'Vる / Vた / Vている',label:'出[で]るとき · 着[つ]いたとき'},
    {form:'い / な＋==な== / N＋==の==',label:'暑[あつ]いとき · 暇[ひま]なとき · 子[こ]どものとき'},
    {form:'==＋ とき（に）==',label:'Time anchor for the main event',focus:true},
   ],
   tables:[
    {
     heading:'Crucial N4 contrast · dict V＋とき vs V-た＋とき',
     headers:['Front form','Timing meaning','Example sentence','When was it bought?'],
     rows:[
      {
       cells:['==dict V==＋とき','**Before / heading off to** do it','日本[にほん]へ==行[い]くとき==、カメラを買[か]いました。','Bought back home **BEFORE** leaving!'],
       jaCols:[1,2],
       badge:{text:'Before A',tone:'mint'},
      },
      {
       cells:['==V-た==＋とき','**After** finishing / arriving','日本[にほん]へ==行[い]ったとき==、カメラを買[か]いました。','Bought in Japan **AFTER** arriving!'],
       jaCols:[1,2],
       badge:{text:'After A',tone:'sky'},
      },
      {
       cells:['な-adj + ==な== / N + ==の==','Ongoing state / period','==暇[ひま]なとき==や==休[やす]みのとき==、本[ほん]を読[よ]みます。','When free or on a day off.'],
       jaCols:[1,2],
       badge:{text:'な & の!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Key rule:** Past tense in the **main clause** (`買[か]いました` / `確[たし]かめました`) does **NOT** force the verb before とき into た-form! Pick Vる or Vた strictly by whether the main action happened **before** or **after** the とき action.',
   qa:[
    {speaker:'A',ja:'そのきれいなバッグ、どこで買[か]ったんですか。',translation:'Where did you buy that lovely bag?'},
    {speaker:'B',ja:'去年[きょねん]、京都[きょうと]へ==行[い]ったとき==、駅[えき]の近[ちか]くの店[みせ]で買[か]いました。',translation:'When I went to Kyoto last year, I bought it at a shop near the station.'},
   ],
  },
  examples:{
   heading:'Key to accurate timelines in stories, workplace routines, and classic JLPT N4 tense traps.',
   lead:'Compare (1) `出[で]るとき` (just before stepping out) with (3) `着[つ]いたとき` (right after arriving).',
   sentence:{
    label:'Sentence · Double-checking before heading out',
    ja:'事務所[じむしょ]を==出[で]るとき==、道具[どうぐ]をもう一度[いちど]確[たし]かめました。',
    translation:'When leaving the office, I double-checked the tools.',
    note:'出[で]るとき (dictionary form) places the check right BEFORE stepping out, even though 確[たし]かめました is past tense.',
   },
   dialogue:{
    label:'Dialogue · Commuting habits on the train',
    turns:[
     {speaker:'A',ja:'電車[でんしゃ]に==乗[の]るとき==、いつも何[なに]をしていますか。',translation:'What do you usually do when you ride the train?'},
     {speaker:'B',ja:'座[すわ]れた==とき==は本[ほん]を読[よ]みますが、==眠[ねむ]いとき==は音楽[おんがく]を聞[き]いています。',translation:'When I manage to get a seat I read, and when I’m sleepy I listen to music.'},
    ],
    note:'座[すわ]れたとき (once seated) and 眠[ねむ]いとき (state of being sleepy).',
   },
   reading:{
    label:'Short reading · Summer trip to Hokkaido',
    ja:'去年[きょねん]の夏[なつ]、北海道[ほっかいどう]へ==行[い]くとき==、空港[くうこう]でガイドブックを買[か]いました。そして、札幌[さっぽろ]に==着[つ]いたとき==、すぐにおいしいラーメンを食[た]べました。==子[こ]どものとき==からの夢[ゆめ]だったので、とてもうれしかったです。',
    translation:'Last summer, when heading to Hokkaido, I bought a guidebook at the airport. Then, when I arrived in Sapporo, I immediately ate delicious ramen. It had been a dream since I was a child, so I was thrilled.',
    note:'Three anchors in action: 行[い]くとき (before flying), 着[つ]いたとき (after arriving), 子[こ]どものとき (N＋のとき).',
   },
   comparison:{
    heading:'Comparison · dict V＋とき vs V-た＋とき (different moments!)',
    columns:[
     {label:'dict V＋とき',tone:'mint'},
     {label:'V-た＋とき',tone:'sky'},
    ],
    rows:[
     {aspect:'Timing',cells:['**Before / right as** you start V','**After** completing / arriving at V']},
     {aspect:'Classic pair',ja:true,cells:['家[いえ]を==出[で]るとき==、「いってきます」と言[い]います。','家[いえ]に==帰[かえ]ったとき==、「ただいま」と言[い]います。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Nouns need の, な-adjectives need な!',
     wrong:'子[こ]どもとき、よく川[かわ]で泳[およ]ぎました。',
     right:'==子[こ]どものとき==、よく川[かわ]で泳[およ]ぎました。',
     reason:'Because とき is a noun, attach nouns with **の** (`子[こ]どものとき`) and な-adjectives with **な** (`暇[ひま]なとき`).',
    },
    {
     kind:'boundary',
     badge:'Mixing up dict V＋とき vs V-た＋とき',
     wrong:'寝[ね]たとき、「おやすみなさい」と言[い]いました。',
     right:'==寝[ね]るとき==、「おやすみなさい」と言[い]いました。',
     reason:'You say “good night” **before** falling asleep (`寝[ね]るとき`), not after you are already asleep (`寝[ね]たとき`)!',
    },
   ],
  },
  writing:{
   heading:'Write two sentences with 〜とき: one using dict V＋とき (before) and one using V-た＋とき or Nのとき.',
   prompt:'Describe a habit before leaving home, what you do when free, or a childhood memory.',
   starter:'（Vる / Vた / Nの）==とき==、（main event）。',
   aids:[
    {ja:'家[いえ]を出[で]るとき',meaning:'when leaving home'},
    {ja:'国[くに]へ帰[かえ]ったとき',meaning:'when I returned home'},
    {ja:'暇[ひま]なとき',meaning:'when I’m free'},
    {ja:'子[こ]どものとき',meaning:'when I was a child'},
    {ja:'眠[ねむ]いとき',meaning:'when sleepy'},
   ],
   placeholder:'Write your 〜とき time-reference sentence here…',
   rubric:[
    'Uses の for nouns and な for な-adjectives before とき.',
    'Chooses dictionary form (before) or た-form (after) to match the true timeline.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Before V',value:'dict V + ==とき== (出[で]るとき)',isJa:true},
    {key:'After V',value:'V-た + ==とき== (着[つ]いたとき)',isJa:true},
    {key:'い / な-adj',value:'い + とき · な + ==なとき==',isJa:true},
    {key:'Noun',value:'N + ==のとき== (子[こ]どものとき)',isJa:true},
   ],
   exceptionTitle:'Check “before” vs “after”!',
   exceptionBody:'Don’t copy the main clause’s past tense blindly: **行[い]くとき買[か]った** = bought before going; **行[い]ったとき買[か]った** = bought after arriving!',
   reminder:{ja:'寝[ね]==るとき==、電気[でんき]を消[け]します。',translation:'When I’m about to sleep, I turn off the light.'},
   relatedTitle:'Time family',
   related:[
    {ja:'〜前[まえ]に',meaning:'before …'},
    {ja:'〜後[あと]で',meaning:'after …'},
    {ja:'〜間[あいだ]に',meaning:'while …'},
   ],
  },
  practiceLead:'Use の/な properly on nouns and な-adjectives, and choose dictionary form (before) or た-form (after) to fit the real timeline.',
 },
};
