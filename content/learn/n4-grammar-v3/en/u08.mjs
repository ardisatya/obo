export default {
 G049:{
  id:'G049',
  strandLabel:'Conditions, Reasons & Purpose · Concession / Even If (ても)',
  meaning:{
   heading:'State that an outcome still holds despite an obstacle.',
   lead:'Imagine pouring rain or a missing presentation folder—yet the show goes on! To show that **an obstacle in Clause 1 does not change the result in Clause 2**, use ==〜ても== (**〜でも**). It works smoothly for both **hypothetical future hurdles** and **real situations**.',
   visual:{
    mode:'clause-bridge',
    leftLabel:'Clause 1 · Obstacle / Unfavorable condition',
    leftJa:'フォルダーが見[み]つから==なく==',
    leftSub:'The folder isn’t found',
    bridgeJa:'==ても==',
    bridgeLabel:'“even if / even though”',
    rightLabel:'Clause 2 · Outcome still holds',
    rightJa:'発表[はっぴょう]を続[つづ]けます。',
    rightSub:'We continue the presentation.',
   },
   breakdownTitle:'Sentence breakdown · obstacle (ても) + unchanged outcome',
   tokens:[
    {ja:'フォルダーが見[み]つからなく',role:'V-ない stem (い→く)',literal:'folder not found'},
    {ja:'==ても==、',role:'Concession bridge',literal:'even if so',focus:true},
    {ja:'発表[はっぴょう]を続[つづ]けます',role:'Outcome holding firm',literal:'continue the presentation'},
   ],
   contextSignals:['V-ても / V-でも','V-なくても (even if not…)','〜くても (い-adjective)','N / な-adj + でも'],
  },
  formation:{
   heading:'Use て＋も for verbs, くても for い-adjectives, and でも for な-adjectives or nouns.',
   lead:'Learn the full set at once: **V-て/で + **==も== (`降[ふ]っても`, `飲[の]んでも`), **V-ない (い→く) + **==ても== (`見[み]つからなくても`), **い-adj (い→く) + **==ても== (`高[たか]くても`, `よくても`), **な-adj & Noun + **==でも== (`雨[あめ]でも`, `便利[べんり]でも`).',
   chainTitle:'Connective form (て / くて / で) + も',
   chainKind:'transform',
   steps:[
    {form:'降[ふ]る · 高[たか]い · 雨[あめ]',label:'Base form'},
    {form:'降[ふ]って · 高[たか]くて · 雨[あめ]で',label:'て / で connective'},
    {form:'==＋ も==',label:'降[ふ]っても · 高[たか]くても · 雨[あめ]でも',focus:true},
   ],
   tables:[
    {
     heading:'Complete formation matrix for 〜ても / 〜でも',
     headers:['Word class','Rule','Example','Meaning'],
     rows:[
      {
       cells:['Verb (positive)','V-て / V-で + ==も==','雨[あめ]が==降[ふ]っても==行[い]きます。','Even if it rains, I will go.'],
       jaCols:[1,2],
       badge:{text:'て / で + も',tone:'mint'},
      },
      {
       cells:['Verb (negative)','V-ない (い→==く==) + ==ても==','答[こた]えが==分[わ]からなくても==諦[あきら]めません。','Even if I don’t know the answer, I won’t give up.'],
       jaCols:[1,2],
       badge:{text:'なくて + も!',tone:'sand'},
      },
      {
       cells:['い-adjective','い → ==くても==','少[すこ]し==高[たか]くても==、品質[ひんしつ]がいいものを買[か]います。','Even if it’s a bit pricey, I buy good quality.'],
       jaCols:[1,2],
      },
      {
       cells:['な-adj / Noun','Stem / N + ==でも==','==日曜日[にちようび]でも==、この店[みせ]は開[あ]いています。','Even on Sundays, this shop is open.'],
       jaCols:[1,2],
      },
     ],
    },
   ],
   constraintNote:'**Key rule:** The negative verb form is always **〜なくても** (swap い → くて + も), never `〜ないても`! Also remember: **〜ても** freely handles **future hypotheticals**, unlike **〜のに**, which is reserved for real facts that cause frustration or surprise.',
   qa:[
    {speaker:'A',ja:'明日[あした]、雨[あめ]が==降[ふ]っても==試合[しあい]はありますか。',translation:'Will the match still be held tomorrow even if it rains?'},
    {speaker:'B',ja:'はい、台風[たいふう]でなければ、==雨[あめ]でも==行[おこな]います。',translation:'Yes, as long as there’s no typhoon, we’ll hold it even in the rain.'},
   ],
  },
  examples:{
   heading:'Powerful for determination, rain-or-shine schedules, rule exceptions, and everyday concessions.',
   lead:'Notice the sharp contrast between **〜たら** (trigger leading to an expected outcome) and **〜ても** (outcome resisting an obstacle).',
   sentence:{
    label:'Sentence · Staying calm through a technical hitch',
    ja:'フォルダーが見[み]つから==なくても==、発表[はっぴょう]を続[つづ]けます。',
    translation:'Even if we can’t find the folder, we will keep going with the presentation.',
    note:'見[み]つからない → い→く + ても = 見[み]つからなくても.',
   },
   dialogue:{
    label:'Dialogue · Checking clinic holiday hours',
    turns:[
     {speaker:'A',ja:'この病院[びょういん]は、==祝日[しゅくじつ]でも==診[み]てもらえますか。',translation:'Can I see a doctor at this hospital even on public holidays?'},
     {speaker:'B',ja:'はい、午前中[ごぜんちゅう]なら、==休日[きゅうじつ]でも==開[あ]いていますよ。',translation:'Yes, in the mornings it’s open even on holidays.'},
    ],
    note:'Noun + でも (祝日[しゅくじつ]でも / 休日[きゅうじつ]でも) concisely states opening policies.',
   },
   reading:{
    label:'Short reading · Training for a marathon',
    ja:'来月[らいげつ]のマラソン大会[たいかい]に向[む]けて、毎日[まいにち]走[はし]っています。朝[あさ]==寒[さむ]くても==、少[すこ]し==疲[つか]れていても==、三十分[さんじゅっぷん]は必[かなら]ず練習[れんしゅう]します。本番[ほんばん]で途中[とちゅう]で苦[くる]しく==なっても==、最後[さいご]まで完走[かんそう]したいです。',
    translation:'I’ve been running every day for next month’s marathon. Even when mornings are cold or I’m a bit tired, I always train for thirty minutes. On race day, even if it gets tough halfway through, I want to finish the whole course.',
    note:'Combines い-adj (寒[さむ]くても), V-ている (疲[つか]れていても), and a future hypothetical (なっても).',
   },
   comparison:{
    heading:'Comparison · 〜ても vs 〜のに vs 〜たら',
    columns:[
     {label:'〜ても (Even if / though)',tone:'mint'},
     {label:'〜のに (Even though — fact!)',tone:'sky'},
     {label:'〜たら (If — trigger)',tone:'sand'},
    ],
    rows:[
     {aspect:'Allows future hypotheticals?',cells:['**Yes, very common!**','**No** (real facts only)','**Yes**']},
     {aspect:'Tone',cells:['Neutral / firm resolve / rule','**Disappointment / surprise**','Expected cause-effect']},
     {aspect:'Example',ja:true,cells:['雨[あめ]が==降[ふ]っても==行[い]く。','傘[かさ]を持[も]った==のに==、降[ふ]らなかった。','雨[あめ]が==降[ふ]ったら==中止[ちゅうし]だ。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Negative is 〜なくても, never 〜ないても',
     wrong:'時間[じかん]がないても、朝[あさ]ごはんは食[た]べます。',
     right:'時間[じかん]が==なくても==、朝[あさ]ごはんは食[た]べます。',
     reason:'Final い on ない always shifts to **く** before ても (`なくても`, `行[い]かなくても`).',
    },
    {
     kind:'boundary',
     badge:'Mixing up 〜ても (against obstacle) vs 〜たら (expected trigger)',
     wrong:'この薬[くすり]を飲[の]んでも、熱[ねつ]が下[さ]がりますよ。',
     right:'この薬[くすり]を==飲[の]んだら==、熱[ねつ]が下[さ]がりますよ。',
     reason:'Medicine lowering a fever is the expected result (**飲[の]んだら**). `飲[の]んでも` fits the opposite outcome (“Even though I took medicine, the fever **didn’t** go down”).',
    },
   ],
  },
  writing:{
   heading:'Write about a habit or commitment you stick with even when obstacles appear!',
   prompt:'Write 1–2 sentences using 〜ても / 〜なくても / 〜くても / 〜でも.',
   starter:'（obstacle）==ても / でも==、（decision that still holds）。',
   aids:[
    {ja:'雨[あめ]が降[ふ]っても',meaning:'even if it rains'},
    {ja:'忙[いそが]しくても',meaning:'even when busy'},
    {ja:'分[わ]からなくても',meaning:'even if I don’t understand'},
    {ja:'大変[たいへん]でも',meaning:'even if it’s tough'},
    {ja:'続[つづ]けます',meaning:'keep going'},
   ],
   placeholder:'Write your 〜ても concession sentence here…',
   rubric:[
    'Forms て/でも, なくても, くても, or Nでも accurately.',
    'Clause 2 genuinely holds firm despite the obstacle in Clause 1.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Verb (+)',value:'V-て / V-で + ==も==',isJa:true},
    {key:'Verb (−)',value:'V-ない (い→==く==) + ==ても==',isJa:true},
    {key:'い-adj',value:'い → ==くても== (いい→==よくても==)',isJa:true},
    {key:'な-adj / N',value:'Stem / N + ==でも==',isJa:true},
   ],
   exceptionTitle:'Negative is always 〜なくても!',
   exceptionBody:'Never write `ないても`—always change **い → く** (`見[み]つからなくても`, `安[やす]くなくても`).',
   reminder:{ja:'忙[いそが]==しくても==、毎日[まいにち]日本語[にほんご]を勉強[べんきょう]します。',translation:'Even when I’m busy, I study Japanese every day.'},
   relatedTitle:'Concession & conditional family',
   related:[
    {ja:'いくら〜ても',meaning:'no matter how much …'},
    {ja:'N＋でも',meaning:'even N'},
    {ja:'〜のに',meaning:'even though (fact)'},
   ],
  },
  practiceLead:'Form て/でも, なくても, くても, and でも accurately, and distinguish resisting an obstacle (〜ても) from an expected trigger (〜たら).',
 },

 G050:{
  id:'G050',
  strandLabel:'Conditions, Reasons & Purpose · Even N (N＋でも)',
  meaning:{
   heading:'Emphasize that something holds even for an extreme example.',
   lead:'Want to highlight an app so easy that **“Even a beginner can use it!”** or a shop open **“Even late at night!”**? Attach ==でも== straight to the noun (**初心者[しょしんしゃ]**==でも==)! Punchy, clear, and needs no extra clause.',
   beforeAfter:{
    beforeLabel:'General statement',
    beforeText:'みんなこのアプリを使[つか]えます。',
    beforeIsJapanese:true,
    beforeSub:'Everyone can use this app.',
    afterLabel:'Highlighting an extreme case (N＋でも)',
    afterJa:'==初心者[しょしんしゃ]でも==、このアプリを使[つか]えます。',
    afterSub:'Even beginners can use this app.',
   },
   breakdownTitle:'Sentence breakdown · extreme example noun + でも',
   tokens:[
    {ja:'初心者[しょしんしゃ]',role:'Extreme category (usually tough)',literal:'beginners'},
    {ja:'==でも==、',role:'Extreme inclusion marker',literal:'even …',focus:true},
    {ja:'このアプリを使[つか]えます',role:'Capability that still holds',literal:'can use this app'},
   ],
   contextSignals:['初心者[しょしんしゃ]でも (even beginners)','子[こ]どもでも (even children)','一人[ひとり]でも (even alone)','誰[だれ]でも / いつでも / どこでも'],
  },
  formation:{
   heading:'Attach でも directly after the noun.',
   lead:'Super clean: **Noun + **==でも== (`子[こ]どもでも`, `雨[あめ]の日[ひ]でも`). **でも replaces が and を directly** (never `初心者[しょしんしゃ]がでも` ×), while other particles like **に・で・から** stay right in front of でも (`ここから==でも==見[み]えます`).',
   chainTitle:'Noun (no だ / が / を) + でも',
   chainKind:'formula',
   steps:[
    {form:'Extreme example noun',label:'初心者[しょしんしゃ] · 子[こ]ども · 一人[ひとり]'},
    {form:'＋ ==でも==',label:'No だ; replaces が / を',focus:true},
    {form:'Predicate holds true',label:'使[つか]えます · 分[わ]かります · できます'},
   ],
   tables:[
    {
     heading:'Three key flavors of N＋でも at JLPT N4',
     headers:['Type','Example sentence','Meaning'],
     rows:[
      {
       cells:['Extreme case (“even …”)','==子[こ]どもでも==簡単[かんたん]に作[つく]れます。','Even children can make it easily.'],
       jaCols:[1],
       badge:{text:'Lesson focus',tone:'mint'},
      },
      {
       cells:['Question word + でも (“any…”)','この公園[こうえん]は==いつでも==入[はい]れます。','You can enter this park anytime.'],
       jaCols:[1],
       badge:{text:'誰/いつ/どこでも',tone:'sky'},
      },
      {
       cells:['Different use! (Casual offer)','ちょっと休憩[きゅうけい]して、==お茶[ちゃ]でも==飲[の]みませんか。','Let’s take a break—care for tea or something?'],
       jaCols:[1],
       badge:{text:'Other nuance!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Key rule:** Read context to separate the two **N＋でも** meanings! In `初心者[しょしんしゃ]でもできる`, it means **“even beginners.”** In a casual offer like `コーヒーでも飲[の]みませんか`, でも softens a sample suggestion (“coffee or something”).',
   qa:[
    {speaker:'A',ja:'料理[りょうり]が苦手[にがて]なんですが、このレシピは難[むずか]しいですか。',translation:'I’m not great at cooking—is this recipe difficult?'},
    {speaker:'B',ja:'大丈夫[だいじょうぶ]ですよ。==初心者[しょしんしゃ]でも==十分[じゅうぷん]で作[つく]れます。',translation:'Not at all. Even a beginner can make it in ten minutes.'},
   ],
  },
  examples:{
   heading:'Sharp for product descriptions, user-friendly guides, and highlighting wide accessibility.',
   lead:'Expressions like **一人[ひとり]でも** (“even by yourself”) and **夜[よる]でも** (“even at night”) are everyday favorites.',
   sentence:{
    label:'Sentence · Introducing a beginner-friendly app',
    ja:'==初心者[しょしんしゃ]でも==、このアプリを使[つか]えます。',
    translation:'Even beginners can use this app.',
    note:'でも replaces が (初心者[しょしんしゃ]が使[つか]えます → 初心者[しょしんしゃ]でも使[つか]えます).',
   },
   dialogue:{
    label:'Dialogue · Checking if a café is solo-friendly',
    turns:[
     {speaker:'A',ja:'あのお店[みせ]、==一人[ひとり]でも==入[はい]りやすいですか。',translation:'Is that place easy to walk into even by yourself?'},
     {speaker:'B',ja:'ええ、カウンター席[せき]がたくさんあるので、==一人[ひとり]でも==気楽[きらく]に食[た]べられますよ。',translation:'Yes, they have plenty of counter seats, so you can eat comfortably even alone.'},
    ],
    note:'一人[ひとり]でも pinpoints the situation people worry about and reassures them.',
   },
   reading:{
    label:'Short reading · An accessible neighborhood sports center',
    ja:'駅[えき]の前[まえ]に新[あたら]しいスポーツセンターができました。運動[うんどう]が苦手[にがて]な==人[ひと]でも==楽[たの]しめるクラスがたくさんあります。道具[どうぐ]を借[か]りられるので、==手[て]ぶらでも==参加[さんか]できます。==仕事[しごと]の後[あと]でも==通[かよ]いやすいです。',
    translation:'A new sports center opened in front of the station. There are plenty of classes that even people who aren’t athletic can enjoy. Since you can rent gear, you can join even empty-handed. It’s easy to drop by even after work.',
    note:'人[ひと]でも, 手[て]ぶらでも, and 仕事[しごと]の後[あと]でも emphasize broad accessibility.',
   },
   comparison:{
    heading:'Comparison · N＋でも (“even N”) vs N＋でも (“N or something”)',
    columns:[
     {label:'N＋でも (Even N)',tone:'mint'},
     {label:'N＋でも (Casual sample)',tone:'sky'},
    ],
    rows:[
     {aspect:'Sentence clue',cells:['**Extreme case** + capability or rule','**Light invitation / offer** (`〜ませんか`, `〜ましょう`)']},
     {aspect:'Example',ja:true,cells:['==小学生[しょうがくせい]でも==読[よ]めます。','映画[えいが]==でも==見[み]に行[い]きませんか。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Never insert だ, が, or を before でも!',
     wrong:'この本[ほん]は小学生[しょうがくせい]がでも分[わ]かります。',
     right:'この本[ほん]は==小学生[しょうがくせい]でも==分[わ]かります。',
     reason:'でも directly replaces subject **が** and object **を** (with no だ)—write **小学生[しょうがくせい]でも**.',
    },
    {
     kind:'boundary',
     badge:'Pick the right extreme category',
     wrong:'このカメラはプロでも使[つか]えます（when you mean easy for anyone）。',
     right:'このカメラは==初心者[しょしんしゃ]でも==使[つか]えます。',
     reason:'To prove something is easy, choose the group that usually struggles most (beginners or kids), not pros!',
    },
   ],
  },
  writing:{
   heading:'Write about something so easy or flexible that it holds true even in an extreme case using N＋でも.',
   prompt:'Write 1–2 sentences using N＋でも (such as 初心者[しょしんしゃ]でも, 子[こ]どもでも, 一人[ひとり]でも, 雨[あめ]の日[ひ]でも).',
   starter:'（category N）==でも==、（what still holds true）。',
   aids:[
    {ja:'初心者[しょしんしゃ]でも',meaning:'even beginners'},
    {ja:'子[こ]どもでも',meaning:'even children'},
    {ja:'一人[ひとり]でも',meaning:'even alone'},
    {ja:'夜[よる]でも',meaning:'even at night'},
    {ja:'簡単[かんたん]にできます',meaning:'can do easily'},
   ],
   placeholder:'Write your N＋でも sentence here…',
   rubric:[
    'Attaches でも directly to the noun without だ, が, or を.',
    'Picks an extreme example noun that logically reinforces the predicate.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pattern',value:'Noun + ==でも== (“even N”)',isJa:true},
    {key:'が / を',value:'Dropped (`初心者[しょしんしゃ]==でも==できる`)',isJa:true},
    {key:'に / から',value:'Kept (`ここ==からでも==見[み]える`)',isJa:true},
    {key:'Wh-words',value:'==誰[だれ]でも== · ==いつでも== · ==どこでも==',isJa:true},
   ],
   exceptionTitle:'Check “even” vs “casual offer”!',
   exceptionBody:'In statements of ability/rules, **N＋でも** = “even N.” In invitations (`お茶[ちゃ]でも飲[の]みませんか`), it means “tea or something.”',
   reminder:{ja:'このゲームは==子[こ]どもでも==楽[たの]しめます。',translation:'Even children can enjoy this game.'},
   relatedTitle:'Concession & emphasis family',
   related:[
    {ja:'〜ても',meaning:'even if (clause)'},
    {ja:'いくら〜ても',meaning:'no matter how much …'},
    {ja:'〜さえ',meaning:'even (N3, stronger)'},
   ],
  },
  practiceLead:'Attach でも directly to nouns (replacing が/を with no だ), and choose an extreme example that proves how broadly the statement holds.',
 },

 G051:{
  id:'G051',
  strandLabel:'Conditions, Reasons & Purpose · No Matter How Much (いくら〜ても)',
  meaning:{
   heading:'Stress that the outcome never changes no matter how high the effort.',
   lead:'Searched everywhere and still can’t find it? Ate tons of food and never gain a pound? Put ==いくら== in front of ==〜ても==! Here **いくら does NOT ask the price**—it adds emotional punch: **“No matter how hard / how much / how expensive …, still …!”**',
   visual:{
    mode:'clause-bridge',
    leftLabel:'Clause 1 · Repeated effort / high degree',
    leftJa:'==いくら==探[さが]し',
    leftSub:'No matter how much I search',
    bridgeJa:'==ても==',
    bridgeLabel:'“still …”',
    rightLabel:'Clause 2 · Unchanged outcome',
    rightJa:'フォルダーが見[み]つかりません。',
    rightSub:'I can’t find the folder.',
   },
   breakdownTitle:'Sentence breakdown · いくら + (V-て / い-くて / な・Nで) + も',
   tokens:[
    {ja:'==いくら==',role:'Degree intensifier',literal:'no matter how much',focus:true},
    {ja:'探[さが]し==ても==、',role:'ても-form (required partner!)',literal:'even if searching',focus:true},
    {ja:'フォルダーが見[み]つかりません',role:'Unchanging outcome',literal:'folder isn’t found'},
   ],
   contextSignals:['いくら〜ても〜ない (still fails)','いくら〜くても (no matter how…)','いくら〜でも (no matter how…)','どんなに〜ても (emotion twin)'],
  },
  formation:{
   heading:'Open the clause with いくら and close it with ～ても or ～でも.',
   lead:'**いくら** and **〜ても / 〜でも** are a locked pair! Verbs take **て/で + も** (`いくら考[かんが]えても`), い-adjectives take **〜くても** (`いくら高[たか]くても`), and な-adjectives / nouns take **〜でも** (`いくら便利[べんり]でも`, `いくら友達[ともだち]でも`).',
   chainTitle:'いくら + (V-て / い-くて / な・Nで) + も',
   chainKind:'formula',
   steps:[
    {form:'==いくら==',label:'“no matter how much …”'},
    {form:'V-て / い-くて / な・Nで',label:'探[さが]して · 高[たか]くて · 忙[いそが]しくて'},
    {form:'==＋ も==',label:'いくら探[さが]しても · いくら高[たか]くても',focus:true},
   ],
   tables:[
    {
     heading:'いくら〜ても across verbs, adjectives, and nouns',
     headers:['Word class','Example sentence','Meaning'],
     rows:[
      {
       cells:['Verb (V)','==いくら==練習[れんしゅう]==しても==、まだうまく弾[ひ]けません。','No matter how much I practice, I still can’t play it well.'],
       jaCols:[1],
       badge:{text:'Repeated effort',tone:'mint'},
      },
      {
       cells:['い-adjective','==いくら==安[やす]==くても==、使[つか]わないものは買[か]いません。','No matter how cheap it is, I don’t buy things I won’t use.'],
       jaCols:[1],
      },
      {
       cells:['な-adj / Noun','==いくら==親切[しんせつ]==でも==、約束[やくそく]を守[まも]らないのは困[こま]ります。','No matter how kind someone is, breaking promises is a problem.'],
       jaCols:[1],
       badge:{text:'な / N + でも',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Key rule:** Once a clause starts with **いくら**, it **must** end with **〜ても / 〜でも**—never pair it with `〜たら`, `〜のに`, or `〜から`!',
   qa:[
    {speaker:'A',ja:'かぎ、見[み]つかりましたか。',translation:'Did you find your keys?'},
    {speaker:'B',ja:'いいえ、部屋[へや]の中[なか]を==いくら==探[さが]==しても==見[み]つからないんです。',translation:'No, no matter how thoroughly I search my room, I can’t find them.'},
   ],
  },
  examples:{
   heading:'Expressive for stubborn dead ends and unshakable personal principles.',
   lead:'Compare (1) repeated effort that fails to pay off with (3) firm shopping standards.',
   sentence:{
    label:'Sentence · Searching with no luck',
    ja:'==いくら==探[さが]==しても==、フォルダーが見[み]つかりません。',
    translation:'No matter how much I look, I cannot find the folder.',
    note:'探[さが]す → 探[さが]して + も, paired directly with いくら.',
   },
   dialogue:{
    label:'Dialogue · Envying a friend’s metabolism',
    turns:[
     {speaker:'A',ja:'ケンさん、さっきもケーキ食[た]べてたよね。太[ふと]らないの？',translation:'Ken, you were eating cake earlier too. Don’t you gain weight?'},
     {speaker:'B',ja:'うん、僕[ぼく]は==いくら==食[た]==べても==ぜんぜん太[ふと]らない体質[たいしつ]なんだ。',translation:'Yeah, I’m just built so that no matter how much I eat, I never put on weight.'},
    ],
    note:'いくら食[た]べても spotlights extreme quantity with zero change in outcome.',
   },
   reading:{
    label:'Short reading · Buying things built to last',
    ja:'私[わたし]は買[か]い物[もの]をするとき、長[なが]く使[つか]えるかどうかを大切[たいせつ]にしています。==いくら==値段[ねだん]が安[やす]==くても==、すぐ壊[こわ]れるものは買[か]いません。逆[ぎゃく]に、==いくら==時間[じかん]がかかっ==ても==、本当[ほんとう]に気[き]に入[い]ったものを探[さが]すようにしています。',
    translation:'When I shop, I care about whether something will last. No matter how cheap the price is, I won’t buy things that break easily. Conversely, no matter how long it takes, I try to find something I truly love.',
    note:'Pairs いくら安[やす]くても (い-adj) and いくら時間[じかん]がかかっても (verb) to express firm values.',
   },
   comparison:{
    heading:'Comparison · 〜ても vs いくら〜ても',
    columns:[
     {label:'〜ても',tone:'mint'},
     {label:'いくら〜ても',tone:'sky'},
    ],
    rows:[
     {aspect:'Intensity',cells:['Standard concession (“even if …”)','**Pushed to the extreme** (“no matter how much/hard …”)']},
     {aspect:'Signature feel',cells:['Schedules, rules, steady resolve','**Repeated fruitless effort** or **firm principles**']},
     {aspect:'Example',ja:true,cells:['考[かんが]え==ても==分[わ]かりません。','==いくら==考[かんが]え==ても==分[わ]かりません。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Convert to て-form first, not dictionary form!',
     wrong:'いくら探[さが]すても、財布[さいふ]が出[で]てきません。',
     right:'==いくら==探[さが]==しても==、財布[さいふ]が出[で]てきません。',
     reason:'Always convert to **て-form** (`探[さが]す → 探[さが]して + も`), never dictionary form `探[さが]すても`.',
    },
    {
     kind:'boundary',
     badge:'いくら must pair with 〜ても, never 〜のに / 〜たら',
     wrong:'いくら説明[せつめい]したのに、彼[かれ]は納得[なっとく]しませんでした。',
     right:'==いくら==説明[せつめい]==しても==、彼[かれ]は納得[なっとく]しませんでした。',
     reason:'The grammatical partner of **いくら** is **〜ても / 〜でも** (`いくら説明[せつめい]しても`), never 〜のに or 〜たら.',
    },
   ],
  },
  writing:{
   heading:'Write about a stubborn effort that didn’t budge or a personal rule you never break using いくら〜ても.',
   prompt:'Write 1–2 sentences using いくら + V-ても / 〜くても / 〜でも.',
   starter:'==いくら==（V-て / い-くて / な・Nで）==も==、（unchanged outcome）。',
   aids:[
    {ja:'いくら探[さが]しても',meaning:'no matter how much I search'},
    {ja:'いくら考[かんが]えても',meaning:'no matter how hard I think'},
    {ja:'いくら忙[いそが]しくても',meaning:'no matter how busy I am'},
    {ja:'いくら安[やす]くても',meaning:'no matter how cheap it is'},
    {ja:'分[わ]かりません',meaning:'still don’t understand'},
   ],
   placeholder:'Write your いくら〜ても sentence here…',
   rubric:[
    'Pairs いくら at the start with 〜ても / 〜でも at the end of Clause 1.',
    'Uses accurate て / くても / でも forms.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Verb',value:'==いくら== + V-て/で + ==も==',isJa:true},
    {key:'い-adj',value:'==いくら== + い→==くても==',isJa:true},
    {key:'な-adj / N',value:'==いくら== + Stem/N + ==でも==',isJa:true},
    {key:'いくら here',value:'“No matter how much” (not price!)'},
   ],
   exceptionTitle:'Locked pair: いくら … ても!',
   exceptionBody:'Never pair **いくら** with 〜たら or 〜のに—always close Clause 1 with **〜ても / 〜でも**.',
   reminder:{ja:'==いくら==考[かんが]え==ても==、答[こた]えが分[わ]かりません。',translation:'No matter how hard I think, I can’t figure out the answer.'},
   relatedTitle:'Concession family',
   related:[
    {ja:'〜ても',meaning:'even if'},
    {ja:'N＋でも',meaning:'even N'},
    {ja:'どんなに〜ても',meaning:'no matter how (intensity/feeling)'},
   ],
  },
  practiceLead:'Pair いくら with the right 〜ても/〜でも form, and recognize its meaning here as “no matter how much,” not a price question.',
 },

 G052:{
  id:'G052',
  strandLabel:'Interaction & Politeness · Practical Suggestions (たらどうですか)',
  meaning:{
   heading:'Offer a practical suggestion or idea to your listener.',
   lead:'Your friend lost something or feels stuck, and you want to suggest an option: **“Why not ask at the first-floor reception desk?”** Use ==V-たらどうですか==! **V-たら** means “if you did…”, and **どうですか** invites your listener to weigh that option.',
   beforeAfter:{
    beforeLabel:'Direct request / instruction',
    beforeText:'一階[いっかい]の受付[うけつけ]で聞[き]いてください。',
    beforeIsJapanese:true,
    beforeSub:'Please ask at the first-floor reception desk.',
    afterLabel:'Offering a helpful option (たらどうですか)',
    afterJa:'忘[わす]れ物[もの]なら、一階[いっかい]の受付[うけつけ]で==聞[き]いたらどうですか==。',
    afterSub:'If you lost something, how about asking at the first-floor reception desk?',
   },
   breakdownTitle:'Sentence breakdown · V-た + らどうですか',
   tokens:[
    {ja:'忘[わす]れ物[もの]なら',role:'Problem context',literal:'if it’s a lost item'},
    {ja:'一階[いっかい]の受付[うけつけ]で聞[き]い',role:'Suggested action (V-た)',literal:'ask at 1st-floor reception'},
    {ja:'==たらどうですか==',role:'Suggestion (“how about?”)',literal:'how about doing that?',focus:true},
   ],
   contextSignals:['〜たらどうですか','〜てみたらどうですか (warmer!)','〜たらどう？ (casual)','〜なら、〜たらどうですか'],
  },
  formation:{
   heading:'Put the verb in plain past form, then attach らどうですか.',
   lead:'Even though it builds on **た**, it suggests a **future action**! Sensei tip: adding **てみる** to make ==〜てみたらどうですか== (“how about **trying** …?”) softens the tone dramatically and keeps it warm and friendly.',
   chainTitle:'Dict V → V-た → V-たらどうですか',
   chainKind:'transform',
   steps:[
    {form:'聞[き]く / 休[やす]む',label:'Dictionary form'},
    {form:'聞[き]いた / 休[やす]んだ',label:'Plain past V-た'},
    {form:'==聞[き]いたらどうですか==',label:'How about asking?',focus:true},
   ],
   tables:[
    {
     heading:'Softness levels of 〜たらどうですか',
     headers:['Level','Pattern','Example sentence','Tone'],
     rows:[
      {
       cells:['Standard (peers / friends)','V-==たらどうですか==','疲[つか]れているなら、少[すこ]し==休[やす]んだらどうですか==。','Direct, practical suggestion'],
       jaCols:[1,2],
       badge:{text:'Standard',tone:'mint'},
      },
      {
       cells:['Warmer (recommended!)','V-==てみたらどうですか==','先生[せんせい]に一度[いちど]==相談[そうだん]してみたらどうですか==。','“How about trying…?” (friendly)'],
       jaCols:[1,2],
       badge:{text:'Softer',tone:'sky'},
      },
      {
       cells:['Casual (close friends)','V-==たらどう==？','明日[あした]は早[はや]く==寝[ね]たらどう==？','Casual peer-to-peer'],
       jaCols:[1,2],
       badge:{text:'Casual',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Crucial social rule:** **Avoid 〜たらどうですか toward bosses, teachers, or clients!** Because it can carry a hint of “why don’t you just…”, it can sound pushy or lecturing—especially in a flat tone. With superiors, switch to **〜てみてはいかがでしょうか**.',
   qa:[
    {speaker:'A',ja:'最近[さいきん]、よく眠[ねむ]れなくて困[こま]っているんです。',translation:'Lately I’ve been having trouble sleeping well.'},
    {speaker:'B',ja:'寝[ね]る前[まえ]に暖[あたた]かいお茶[ちゃ]を==飲[の]んでみたらどうですか==。',translation:'How about trying a cup of warm tea before bed?'},
   ],
  },
  examples:{
   heading:'Handy whenever a friend vents a problem, asks for ideas, or needs a fresh angle.',
   lead:'Notice how **〜たほうがいい** (“you’d better…”, stronger advice) differs from **〜たらどうですか** (“how about…?”, offering an option).',
   sentence:{
    label:'Sentence · Solving a lost-item problem',
    ja:'忘[わす]れ物[もの]なら、一階[いっかい]の受付[うけつけ]で==聞[き]いたらどうですか==。',
    translation:'If it’s a lost item, how about asking at the first-floor reception desk?',
    note:'聞[き]く → 聞[き]いた + らどうですか.',
   },
   dialogue:{
    label:'Dialogue · Brainstorming a farewell gift at work',
    turns:[
     {speaker:'A',ja:'山田[やまだ]さんの送別会[そうべつかい]のプレゼント、何[なに]がいいと思[おも]いますか。',translation:'What do you think would make a good farewell gift for Yamada-san?'},
     {speaker:'B',ja:'山田[やまだ]さんはコーヒーが好[す]きだから、いいコーヒー豆[まめ]を==贈[おく]ったらどうですか==。',translation:'Since Yamada-san loves coffee, how about gifting some nice coffee beans?'},
    ],
    note:'Among peers, 贈[おく]ったらどうですか sounds helpful and collaborative.',
   },
   reading:{
    label:'Short reading · Advice on practicing Japanese conversation',
    ja:'友達[ともだち]に「日本語[にほんご]を話[はな]す機会[きかい]が少[すこ]ない」と相談[そうだん]されました。私[わたし]は「地域[ちいき]の国際交流会[こくさいこうりゅうかい]に==参加[さんか]してみたらどうですか==」と勧[すす]めました。また、「毎日[まいにち]五分[ごふん]でも日本語[にほんご]で日記[にっき]を==書[か]いたらどうですか==」ともアドバイスしました。',
    translation:'A friend asked my advice because they didn’t get many chances to speak Japanese. I suggested, “How about trying out a local international exchange meetup?” I also added, “How about writing a Japanese diary for even five minutes a day?”',
    note:'参加[さんか]してみたらどうですか sounds inviting and gentle.',
   },
   comparison:{
    heading:'Comparison · 〜たらどうですか vs 〜たほうがいい vs 〜てみてはいかがですか',
    columns:[
     {label:'〜たらどうですか',tone:'mint'},
     {label:'〜たほうがいい',tone:'sky'},
     {label:'〜てみてはいかがですか',tone:'sand'},
    ],
    rows:[
     {aspect:'Tone',cells:['Offers an **option** (peers / downward)','Stronger **recommendation** (“better to”)','**Very polite** (safe for bosses / guests)']},
     {aspect:'Safe for superiors?',cells:['**Avoid!** (can sound lecturing)','**Avoid** (too directive)','**Yes, ideal!**']},
     {aspect:'Example',ja:true,cells:['病院[びょういん]へ==行[い]ったらどうですか==。','病院[びょういん]へ==行[い]ったほうがいい==です。','一度[いちど]ご==相談[そうだん]なさってはいかがですか==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Attach ら to V-た, not dictionary form!',
     wrong:'分[わ]からないなら、辞書[じしょ]で調[しら]べるらどうですか。',
     right:'分[わ]からないなら、辞書[じしょ]で==調[しら]べたらどうですか==。',
     reason:'Just like 〜たら, always use plain past **V-た** (`調[しら]べた` + らどうですか), never dictionary form.',
    },
    {
     kind:'boundary',
     badge:'Avoid 〜たらどうですか with bosses or teachers',
     wrong:'部長[ぶちょう]、少[すこ]し休[やす]んだらどうですか。',
     right:'部長[ぶちょう]、少[すこ]し==お休[やす]みになってはいかがですか==。',
     reason:'Directed at a boss or teacher, 〜たらどうですか sounds presumptuous. Use honorific **〜てはいかがですか**.',
    },
   ],
  },
  writing:{
   heading:'A friend feels worn out or stuck studying—offer a friendly suggestion!',
   prompt:'Write 1–2 sentences using V-たらどうですか or V-てみたらどうですか for a friend or coworker.',
   starter:'（friend’s problem）なら、（V-た）==らどうですか==。',
   aids:[
    {ja:'聞[き]いたらどうですか',meaning:'how about asking'},
    {ja:'休[やす]んだらどうですか',meaning:'how about resting'},
    {ja:'相談[そうだん]してみたらどうですか',meaning:'how about consulting'},
    {ja:'調[しら]べてみたらどうですか',meaning:'how about looking it up'},
    {ja:'使[つか]ってみたらどうですか',meaning:'how about trying it out'},
   ],
   placeholder:'Write your practical suggestion here…',
   rubric:[
    'Builds from plain past V-た + らどうですか (not dictionary form).',
    'Uses a helpful peer-appropriate tone rather than addressing a superior.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Standard',value:'V-た + ==らどうですか==',isJa:true},
    {key:'Warmer',value:'V-てみ==たらどうですか==',isJa:true},
    {key:'Casual',value:'V-た + ==らどう==？',isJa:true},
    {key:'Audience',value:'Friends · Peers · Juniors'},
   ],
   exceptionTitle:'Not for bosses, and watch your tone!',
   exceptionBody:'Use **〜てはいかがですか** with superiors. With peers, adding **〜てみたら** makes suggestions sound warm rather than critical.',
   reminder:{ja:'分[わ]からないことは先生[せんせい]に==聞[き]いてみたらどうですか==。',translation:'How about trying to ask the teacher what you don’t understand?'},
   relatedTitle:'Advice & suggestion family',
   related:[
    {ja:'〜たほうがいい',meaning:'had better…'},
    {ja:'〜てみる',meaning:'try doing'},
    {ja:'〜ばよかった',meaning:'wish I had…'},
   ],
  },
  practiceLead:'Attach らどうですか to V-た, soften with 〜てみたらどうですか when friendly, and avoid using it toward superiors.',
 },

 G053:{
  id:'G053',
  strandLabel:'Feelings & Perception · Past Regret (ばよかった)',
  meaning:{
   heading:'Express regret over a past choice.',
   lead:'Got lost because you skipped checking the map, or bought shoes that turned out too tight? Voice that hindsight with ==V-ばよかった==! The polarity is crystal clear: ==V-ばよかった== = regret **NOT doing** it (“I should have…”); ==V-なければよかった== = regret **HAVING done** it (“I shouldn’t have…”).',
   beforeAfter:{
    beforeLabel:'Past fact you regret',
    beforeText:'出発[しゅっぱつ]の前[まえ]に地図[ちず]を調[しら]べませんでした。',
    beforeIsJapanese:true,
    beforeSub:'I didn’t check the map before leaving (and got lost).',
    afterLabel:'Voicing regret (ばよかった)',
    afterJa:'出発[しゅっぱつ]の前[まえ]に地図[ちず]をよく==調[しら]べればよかったです==。',
    afterSub:'I wish I had checked the map carefully before leaving.',
   },
   breakdownTitle:'Sentence breakdown · V-ば / V-なければ + よかった',
   tokens:[
    {ja:'出発[しゅっぱつ]の前[まえ]に地図[ちず]を',role:'Past situation',literal:'the map before departing'},
    {ja:'よく調[しら]べれ==ば==',role:'Unfulfilled condition (V-ば)',literal:'if only I had checked well',focus:true},
    {ja:'==よかったです==',role:'Regret (“would have been good”)',literal:'it would have been good (but I didn’t!)',focus:true},
   ],
   contextSignals:['もっと〜ばよかった (wish I had… more)','〜なければよかった (wish I hadn’t…)','〜ばよかったなあ (sigh of regret)','〜たらよかった (spoken twin)'],
  },
  formation:{
   heading:'Attach よかった after the ば-form or なければ-form.',
   lead:'Builds straight off the **ば-form** from U07! Notice the **polarity always flips the real past**: didn’t study → **勉強[べんきょう]すればよかった**; ate too much → **食[た]べなければよかった**.',
   chainTitle:'Past reality → Flip polarity (V-ば / V-なければ) + よかった',
   chainKind:'transform',
   steps:[
    {form:'Fact: Didn’t check / Bought it',label:'調[しら]べなかった · 買[か]った'},
    {form:'Flip polarity into ば-form',label:'調[しら]べれば · 買[か]わなければ'},
    {form:'==＋ よかった（です）==',label:'調[しら]べればよかった · 買[か]わなければよかった',focus:true},
   ],
   tables:[
    {
     heading:'Polarity guide for 〜ばよかった',
     headers:['What actually happened','Regret expression','Meaning'],
     rows:[
      {
       cells:['**DID NOT** do it (`持[も]って来[こ]なかった`)','傘[かさ]を==持[も]って来[く]ればよかった==です。','I wish I had brought an umbrella!'],
       jaCols:[1],
       badge:{text:'V-ば + よかった',tone:'mint'},
      },
      {
       cells:['**DID** do it (`買[か]ってしまった`)','あんな高[たか]い靴[くつ]、==買[か]わなければよかった==。','I wish I hadn’t bought such expensive shoes!'],
       jaCols:[1],
       badge:{text:'V-なければ + よかった',tone:'sand'},
      },
      {
       cells:['With degree / self-talk','もっと==早[はや]く起[お]きればよかった==なあ。','Man, I wish I’d woken up earlier…'],
       jaCols:[1],
      },
     ],
    },
   ],
   constraintNote:'**Classic JLPT N4 trap:** Never confuse **〜ばよかった** with **〜てよかった**! **行[い]けばよかった** = **regret** for **not** going (“I wish I had gone”). **行[い]ってよかった** = **relief / gladness** because you **did** go (“I’m so glad I went!”).',
   qa:[
    {speaker:'A',ja:'昨日[きのう]のコンサート、どうでしたか。',translation:'How was yesterday’s concert?'},
    {speaker:'B',ja:'行[い]けなかったんです。写真[しゃしん]を見[み]て、無理[むり]をしてでも==行[い]けばよかった==と思[おも]いました。',translation:'I couldn’t make it. Seeing the photos, I wished I had pushed myself to go.'},
   ],
  },
  examples:{
   heading:'Heartfelt and natural for everyday hindsight, exam reflections, impulse buys, and casual sighs.',
   lead:'Adding **〜なあ** (`買[か]えばよかったなあ`) captures a wistful spoken sigh of regret.',
   sentence:{
    label:'Sentence · Regretting not checking the route',
    ja:'道[みち]が分[わ]かりにくかったので、出発[しゅっぱつ]の前[まえ]に地図[ちず]をよく==調[しら]べればよかった==です。',
    translation:'The route was hard to follow, so I wish I had checked the map carefully before leaving.',
    note:'調[しら]べる (Group 2) → 調[しら]べれば + よかった.',
   },
   dialogue:{
    label:'Dialogue · Regretting staying up late before an exam',
    turns:[
     {speaker:'A',ja:'すごく眠[ねむ]そうだね。昨日[きのう]遅[おそ]かったの？',translation:'You look super sleepy. Up late last night?'},
     {speaker:'B',ja:'うん、ゲームをやりすぎて……。あんなに遅[おそ]くまで==やらなければよかった==よ。',translation:'Yeah, played way too many games…. I really shouldn’t have stayed up that late playing.'},
    ],
    note:'やらなければよかった = did play too late, now regretting it.',
   },
   reading:{
    label:'Short reading · Lesson from a sale purchase',
    ja:'先週[せんしゅう]のセールで安[やす]いコートを買[か]いましたが、家[いえ]で着[き]てみたらサイズが少[すこ]し小[ちい]さかったです。お店[みせ]でちゃんと==試着[しちゃく]すればよかった==です。それに、よく考[かんが]えないで==買[か]わなければよかった==と反省[はんせい]しています。',
    translation:'Last week I bought a cheap coat on sale, but when I tried it on at home it was a bit too small. I should have tried it on properly at the store. I also regret buying it without thinking carefully.',
    note:'試着[しちゃく]すればよかった (didn’t do) & 買[か]わなければよかった (did do).',
   },
   comparison:{
    heading:'Comparison · 〜ばよかった (Regret) vs 〜てよかった (Relief / Gladness)',
    columns:[
     {label:'V-ばよかった',tone:'mint'},
     {label:'V-てよかった',tone:'sky'},
    ],
    rows:[
     {aspect:'Did V actually happen?',cells:['**NO** (counterfactual wish)','**YES** (real event)']},
     {aspect:'Speaker’s feeling',cells:['**Regret** (“I wish I had…”)','**Gladness / relief** (“I’m glad I…”)']},
     {aspect:'Example',ja:true,cells:['傘[かさ]を==持[も]って来[く]ればよかった==。','傘[かさ]を==持[も]って来[き]てよかった==！']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Don’t flip positive vs negative polarity!',
     wrong:'おなかが痛[いた]い。昨日[きのう]、辛[から]いラーメンを食[た]べればよかった。',
     right:'おなかが痛[いた]い。昨日[きのう]、辛[から]いラーメンを==食[た]べなければよかった==。',
     reason:'Since you already ate the spicy ramen and now have a stomachache, your regret must be negative: **食[た]べなければよかった**.',
    },
    {
     kind:'boundary',
     badge:'Mixing up 〜ばよかった (regret) vs 〜てよかった (relief)',
     wrong:'雨[あめ]が降[ふ]ってきたけど、傘[かさ]を持[も]って来[く]ればよかった！（while opening your umbrella）',
     right:'雨[あめ]が降[ふ]ってきたけど、傘[かさ]を==持[も]って来[き]てよかった==！',
     reason:'If you actually **did** bring an umbrella and feel relieved, use **〜てよかった** (`持[も]って来[き]てよかった`), never ばよかった.',
    },
   ],
  },
  writing:{
   heading:'Share one small recent regret (forgetting something, staying up late, or an impulse buy).',
   prompt:'Write 1–2 sentences using V-ばよかった or V-なければよかった with a quick reason.',
   starter:'（event）ので、（V-ば / V-なければ）==よかった==です。',
   aids:[
    {ja:'もっと勉強[べんきょう]すればよかった',meaning:'wish I’d studied harder'},
    {ja:'早[はや]く寝[ね]ればよかった',meaning:'wish I’d gone to bed earlier'},
    {ja:'持[も]って来[く]ればよかった',meaning:'wish I’d brought it'},
    {ja:'買[か]わなければよかった',meaning:'wish I hadn’t bought it'},
    {ja:'食[た]べすぎなければよかった',meaning:'wish I hadn’t overeaten'},
   ],
   placeholder:'Write your regret sentence here…',
   rubric:[
    'Picks the right polarity: V-ばよかった (didn’t do it) vs V-なければよかった (did do it).',
    'Clearly separates counterfactual regret from relief (V-てよかった).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Regret skipping',value:'V-==ばよかった== (行[い]けばよかった)',isJa:true},
    {key:'Regret doing',value:'V-==なければよかった== (買[か]わなければ)',isJa:true},
    {key:'Relief twin',value:'V-==てよかった== (glad I did…)',isJa:true},
    {key:'Casual sigh',value:'〜ばよかった==なあ==',isJa:true},
   ],
   exceptionTitle:'Always flip from the real fact!',
   exceptionBody:'Didn’t do it → **V-ばよかった**. Already did it → **V-なければよかった**. Glad it happened → **V-てよかった**.',
   reminder:{ja:'もっと早[はや]く==出発[しゅっぱつ]すればよかった==です。',translation:'I wish I had left earlier.'},
   relatedTitle:'Conditional & feelings family',
   related:[
    {ja:'〜ば',meaning:'logical condition'},
    {ja:'〜てよかった',meaning:'glad that… (relief)'},
    {ja:'〜といい',meaning:'I hope… (wish)'},
   ],
  },
  practiceLead:'Flip past facts into V-ばよかった (didn’t do) or V-なければよかった (did do), and keep it distinct from relief (V-てよかった).',
 },

 G054:{
  id:'G054',
  strandLabel:'Feelings & Perception · Wishing Well (といい)',
  meaning:{
   heading:'Express a warm hope that a good outcome will come true.',
   lead:'Want to tell a friend **“I hope it’s sunny tomorrow!”** or hope for yourself **“I hope traffic isn’t bad this weekend…”**? Use ==plain V + といい==! The native-sounding secret is right at the tail: ==といいですね== wishes well for **someone else**, while ==といいんですが / といいなあ== voices a **personal hope**!',
   beforeAfter:{
    beforeLabel:'Neutral prediction',
    beforeText:'今度[こんど]の週末[しゅうまつ]は、道[みち]があまり混[こ]みません。',
    beforeIsJapanese:true,
    beforeSub:'Roads won’t be too crowded this weekend.',
    afterLabel:'Expressing a personal hope (といいんですが)',
    afterJa:'今度[こんど]の週末[しゅうまつ]は、道[みち]があまり==混[こ]まないといいんですが==。',
    afterSub:'I hope the roads aren’t too crowded this weekend…',
   },
   breakdownTitle:'Sentence breakdown · non-past plain V + といい (ですね / んですが)',
   tokens:[
    {ja:'今度[こんど]の週末[しゅうまつ]は',role:'Timeframe',literal:'this coming weekend'},
    {ja:'道[みち]があまり混[こ]まない',role:'Hoped-for state (plain form)',literal:'roads aren’t too crowded'},
    {ja:'==といいんですが==',role:'Humble personal hope',literal:'it’d be nice if…',focus:true},
   ],
   contextSignals:['〜といいですね (for others)','〜といいんですが (for yourself)','〜といいなあ (casual self-wish)','晴[は]れるといい / 合格[ごうかく]するといい'],
  },
  formation:{
   heading:'Use the non-past plain form before といい.',
   lead:'Never put ます-form before ==といい== (`晴[は]れますといい` × → **晴[は]れるといい** ✓)! For hoping something does NOT happen, use **V-ない + といい** (`降[ふ]らないといい`). Match the tail with care: **〜といいですね** (for your listener / shared) vs **〜といいんですが** (polite, modest personal wish).',
   chainTitle:'Non-past plain form + といい + (ですね / んですが / なあ)',
   chainKind:'formula',
   steps:[
    {form:'Non-past plain form',label:'晴[は]れる · 混[こ]まない · 良[よ]くなる'},
    {form:'＋ ==といい==',label:'“it would be nice if…”'},
    {form:'==ですね / んですが / なあ==',label:'Others / Yourself / Casual',focus:true},
   ],
   tables:[
    {
     heading:'Choosing the right 〜といい ending like a native speaker',
     headers:['Who is it for?','Best ending','Example sentence','Nuance'],
     rows:[
      {
       cells:['Wishing well for others','==〜といいですね==','明日[あした]の試合[しあい]、==勝[か]てるといいですね==。','Warm & supportive (“Hope you win!”)'],
       jaCols:[1,2],
       badge:{text:'For others',tone:'mint'},
      },
      {
       cells:['Personal wish (polite)','==〜といいんですが==','来月[らいげつ]の試験[しけん]に==合格[ごうかく]できるといいんですが==。','Modest & natural'],
       jaCols:[1,2],
       badge:{text:'For yourself',tone:'sky'},
      },
      {
       cells:['Self-talk / close friends','==〜といいなあ==','今年[ことし]の冬[ふゆ]は雪[ゆき]が==降[ふ]るといいなあ==。','Relaxed, daydreaming tone'],
       jaCols:[1,2],
       badge:{text:'Casual',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Key social nuance:** Avoid using **〜といいですね** for a purely personal wish about yourself alone (like “I hope I get a raise!”)—`ですね` can sound self-centered as if expecting agreement. Switch to **〜といいんですが** or **〜といいなあ**!',
   qa:[
    {speaker:'A',ja:'週末[しゅうまつ]、家族[かぞく]でピクニックに行[い]く予定[よてい]なんです。',translation:'We’re planning a family picnic this weekend.'},
    {speaker:'B',ja:'わあ、楽[たの]しみですね。いい天気[てんき]に==なるといいですね==！',translation:'Oh, how exciting! I hope you get great weather!'},
   ],
  },
  examples:{
   heading:'One of the warmest everyday expressions in Japanese—from get-well wishes to exam hopes.',
   lead:'**〜といい** also accepts adjectives (`安[やす]いといい`, `元気[げんき]だといい`), though **dictionary V** and **V-ない** are by far the most common.',
   sentence:{
    label:'Sentence · Personal hope for weekend travel',
    ja:'今度[こんど]の週末[しゅうまつ]は、道[みち]があまり==混[こ]まないといいんですが==。',
    translation:'I hope the roads won’t be too crowded this coming weekend…',
    note:'混[こ]まない (plain V-ない) + といいんですが (modest personal wish).',
   },
   dialogue:{
    label:'Dialogue · Checking in on a sick coworker',
    turns:[
     {speaker:'A',ja:'風邪[かぜ]の具合[ぐあい]、いかがですか。',translation:'How is your cold doing?'},
     {speaker:'B',ja:'だいぶ楽[らく]になりました。明日[あした]までに熱[ねつ]が==下[さ]がるといいんですが==。',translation:'Much better. I hope my fever goes down by tomorrow…'},
     {speaker:'A',ja:'お大事[だいじ]に。早[はや]く==良[よ]くなるといいですね==。',translation:'Take care. I hope you feel better soon.'},
    ],
    note:'See the textbook contrast side by side: B uses `といいんですが` (self), A replies with `といいですね` (wishing B well)!',
   },
   reading:{
    label:'Short reading · Waiting for JLPT results',
    ja:'明日[あした]はJLPTの結果[けっか]発表[はっぴょう]の日[ひ]です。たくさん勉強[べんきょう]したので、N4に==合格[ごうかく]しているといいんですが==。一緒[いっしょ]に勉強[べんきょう]したクラスメイトも、みんな==受[う]かるといいなあ==と思[おも]っています。',
    translation:'Tomorrow is JLPT results day. I studied hard, so I’m hoping I passed N4. I also really hope all the classmates I studied with pass too.',
    note:'合格[ごうかく]しているといいんですが expresses hopeful anticipation about an already-graded result.',
   },
   comparison:{
    heading:'Comparison · 〜といいですね vs 〜といいんですが vs 〜ばよかった',
    columns:[
     {label:'〜といいですね',tone:'mint'},
     {label:'〜といいんですが',tone:'sky'},
     {label:'〜ばよかった',tone:'sand'},
    ],
    rows:[
     {aspect:'Focus',cells:['**Future hope** (for someone else)','**Future hope** (for yourself)','**Past regret**']},
     {aspect:'Example',ja:true,cells:['早[はや]く==治[なお]るといいですね==。','試験[しけん]に==受[う]かるといいんですが==。','もっと==勉強[べんきょう]すればよかった==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Always use plain form before といい, not ます!',
     wrong:'明日[あした]の運動会[うんどうかい]、晴[は]れますといいですね。',
     right:'明日[あした]の運動会[うんどうかい]、==晴[は]れるといいですね==。',
     reason:'Before といい you must use **plain form** (`晴[は]れる`, `降[ふ]らない`), never polite `晴[は]れます`.',
    },
    {
     kind:'boundary',
     badge:'Use といいんですが for personal wishes',
     wrong:'私[わたし]のスピーチがうまくいくといいですね。',
     right:'私[わたし]のスピーチが==うまくいくといいんですが==。',
     reason:'For a personal wish about yourself, use **といいんですが** (polite) or **といいなあ** (casual) to sound humble and natural.',
    },
   ],
  },
  writing:{
   heading:'Write a personal hope (といいんですが) or a warm wish for a friend (といいですね).',
   prompt:'Write 1–2 sentences using plain V + といいんですが / といいですね.',
   starter:'（time / event）、（plain V / V-ない）==といいんですが / といいですね==。',
   aids:[
    {ja:'晴[は]れるといいですね',meaning:'hope it’s sunny'},
    {ja:'合格[ごうかく]するといいんですが',meaning:'hope I pass…'},
    {ja:'早[はや]く良[よ]くなるといいですね',meaning:'hope you get well soon'},
    {ja:'雨[あめ]が降[ふ]らないといいんですが',meaning:'hope it doesn’t rain…'},
    {ja:'うまくいくといいなあ',meaning:'hope it goes well'},
   ],
   placeholder:'Write your hopeful sentence here…',
   rubric:[
    'Uses non-past plain form before といい (never ます-form).',
    'Matches といいですね (for others) vs といいんですが / といいなあ (for self).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Front form',value:'Plain V (Vる / Vない) + ==といい==',isJa:true},
    {key:'For others',value:'〜==といいですね== (warm)',isJa:true},
    {key:'For yourself',value:'〜==といいんですが== (modest)',isJa:true},
    {key:'Casual wish',value:'〜==といいなあ==',isJa:true},
   ],
   exceptionTitle:'Match the ending to the target!',
   exceptionBody:'Always plain form before **といい**. For others → **といいですね**; for yourself → **といいんですが / といいなあ**.',
   reminder:{ja:'明日[あした]、いい天気[てんき]に==なるといいですね==。',translation:'I hope the weather is nice tomorrow.'},
   relatedTitle:'Hopes & feelings family',
   related:[
    {ja:'〜ばよかった',meaning:'wish I had… (regret)'},
    {ja:'〜てよかった',meaning:'glad that… (relief)'},
    {ja:'〜たい',meaning:'want to do'},
   ],
  },
  practiceLead:'Use plain form before といい, and pick といいですね (for others) vs といいんですが / といいなあ (for personal wishes).',
 },

 G055:{
  id:'G055',
  strandLabel:'Interaction & Politeness · No Objection / Permission (てもかまわない)',
  meaning:{
   heading:'Express no objection or grant permission in a calm, polite tone.',
   lead:'Literally “I don’t mind even if …”, ==〜てもかまわない== (**〜てもかまいません**) belongs to the same family as **〜てもいい**, yet feels **calmer, more measured, and slightly more formal**—ideal when staff allow visitors to use something or clarify flexible guidelines.',
   beforeAfter:{
    beforeLabel:'Everyday permission (てもいいです)',
    beforeText:'受付[うけつけ]の電話[でんわ]を使[つか]ってもいいです。',
    beforeIsJapanese:true,
    beforeSub:'You may use the reception phone.',
    afterLabel:'Calm, measured permission (てもかまいません)',
    afterJa:'必要[ひつよう]なら、受付[うけつけ]の電話[でんわ]を==使[つか]ってもかまいません==。',
    afterSub:'If needed, it’s completely fine to use the reception phone.',
   },
   breakdownTitle:'Sentence breakdown · (V-て / い-くて / な・Nで) + もかまいません',
   tokens:[
    {ja:'必要[ひつよう]なら',role:'Condition',literal:'if needed'},
    {ja:'受付[うけつけ]の電話[でんわ]を使[つか]っ',role:'Permitted action (V-て)',literal:'use the reception phone'},
    {ja:'==てもかまいません==',role:'No objection / permitted',literal:'I don’t mind / it’s fine',focus:true},
   ],
   contextSignals:['〜てもかまいません','〜なくてもかまいません (fine to skip)','〜でもかまいません (N / な-adj)','必要[ひつよう]なら〜てもかまいません'],
  },
  formation:{
   heading:'Use the ～ても or ～でも link, then close with かまいません.',
   lead:'Because it builds straight on **〜ても** + **かまわない** (“don’t mind”), every link mirrors G049: **V-て/で + **==もかまいません==, **V-ない (い→く) + **==てもかまいません== (“fine not to do”), **い-adj (い→く) + **==てもかまいません==, and **な-adj / Noun + **==でもかまいません==.',
   chainTitle:'〜ても / 〜でも form + かまいません',
   chainKind:'formula',
   steps:[
    {form:'V-て / V-なくて',label:'使[つか]って · 書[か]かなくて'},
    {form:'い-adj くて / な・N で',label:'少[すこ]し遅[おそ]くて · 鉛筆[えんぴつ]で'},
    {form:'==＋ もかまいません==',label:'使[つか]ってもかまいません · 鉛筆[えんぴつ]でもかまいません',focus:true},
   ],
   tables:[
    {
     heading:'Common patterns of 〜てもかまいません',
     headers:['Form','Example sentence','Meaning'],
     rows:[
      {
       cells:['Granting permission (V-ても)','メモを==取[と]ってもかまいません==。','You’re welcome to take notes.'],
       jaCols:[1],
       badge:{text:'Calm permission',tone:'mint'},
      },
      {
       cells:['Allowing to skip (V-なくても)','名前[なまえ]は==書[か]かなくてもかまいません==。','It’s fine not to write your name.'],
       jaCols:[1],
       badge:{text:'Optional',tone:'sky'},
      },
      {
       cells:['Accepting options (N＋でも)','ボールペンでも==鉛筆[えんぴつ]でもかまいません==。','Either a pen or a pencil is fine.'],
       jaCols:[1],
      },
     ],
    },
   ],
   constraintNote:'**Key politeness boundary:** **Do not grant permission to a superior with 〜てもかまいません**—saying “I don’t mind” sounds like judging from above! Likewise, avoid asking a boss `〜てもかまいませんか`; use **〜てもよろしいでしょうか** or **〜てもいいですか** instead.',
   qa:[
    {speaker:'A',ja:'このアンケート、ペンじゃなくて鉛筆[えんぴつ]で書[か]いてもいいですか。',translation:'May I fill out this survey in pencil instead of pen?'},
    {speaker:'B',ja:'はい、==鉛筆[えんぴつ]でもかまいません==よ。',translation:'Yes, pencil is completely fine.'},
   ],
  },
  examples:{
   heading:'Clean and composed for staff guidelines, survey forms, and flexible classroom rules.',
   lead:'Keep a clear line between **〜てもかまいません** (“doing it is fine”) and **〜なくてもかまいません** (“skipping it is fine”).',
   sentence:{
    label:'Sentence · Allowing use of office equipment',
    ja:'必要[ひつよう]なら、受付[うけつけ]の電話[でんわ]を==使[つか]ってもかまいません==。',
    translation:'If necessary, you may use the phone at the reception desk.',
    note:'使[つか]う → 使[つか]って + もかまいません.',
   },
   dialogue:{
    label:'Dialogue · Teacher clarifying a report rule',
    turns:[
     {speaker:'A',ja:'先生[せんせい]、レポートは手書[てが]きじゃないとだめですか。',translation:'Sensei, does the report have to be handwritten?'},
     {speaker:'B',ja:'いいえ、パソコンで==作[つく]ってもかまいません==よ。読[よ]みやすければ大丈夫[だいじょうぶ]です。',translation:'No, typing it on a computer is fine too. As long as it’s easy to read, you’re good.'},
    ],
    note:'The teacher relaxes the rule calmly with 作[つく]ってもかまいません.',
   },
   reading:{
    label:'Short reading · Event survey instructions',
    ja:'本日[ほんじつ]のイベントにご参加[さんか]いただき、ありがとうございます。お帰[かえ]りの前[まえ]にアンケートにご協力[きょうりょく]ください。なお、お名前[なまえ]は==書[か]かなくてもかまいません==。また、感想[かんそう]は==短[みじか]くてもかまいません==ので、率直[そっちょく]なご意見[いけん]をお聞[き]かせください。',
    translation:'Thank you for joining today’s event. Before leaving, please take a moment to fill out our survey. Please note that you do not need to write your name. Also, short comments are completely fine, so please share your honest thoughts.',
    note:'書[か]かなくてもかまいません (optional) and 短[みじか]くてもかまいません (い-adjective).',
   },
   comparison:{
    heading:'Comparison · 〜てもかまいません vs 〜てもいいです vs 〜てもよろしいでしょうか',
    columns:[
     {label:'〜てもかまいません',tone:'mint'},
     {label:'〜てもいいです',tone:'sky'},
     {label:'〜てもよろしいでしょうか',tone:'sand'},
    ],
    rows:[
     {aspect:'Main role',cells:['**Calmly granting permission / relaxing rules**','**Everyday** asking & giving permission','**Very polite permission request** to bosses/guests']},
     {aspect:'Use with superiors?',cells:['**Avoid!** (sounds top-down)','Fine for asking (`いいですか`)','**Ideal!**']},
     {aspect:'Example',ja:true,cells:['休[やす]んで==もかまいません==。','ここに座[すわ]って==もいいですか==。','質問[しつもん]して==もよろしいでしょうか==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Separate 〜ても (allowed) vs 〜なくても (optional)',
     wrong:'時間[じかん]がなければ、今日[きょう]は出[だ]してもかまいません（meaning ok not to submit）。',
     right:'時間[じかん]がなければ、今日[きょう]は==出[だ]さなくてもかまいません==。',
     reason:'To say “you don’t have to submit it today,” use the negative form **出[だ]さなくてもかまいません**.',
    },
    {
     kind:'boundary',
     badge:'Don’t ask superiors with 〜てもかまいませんか',
     wrong:'社長[しゃちょう]、明日[あした]休[やす]んでもかまいませんか。',
     right:'社長[しゃちょう]、明日[あした]==お休[やす]みをいただいてもよろしいでしょうか==。',
     reason:'Asking a boss with 〜てもかまいませんか sounds stiff and insufficiently humble; use **〜てもよろしいでしょうか**.',
    },
   ],
  },
  writing:{
   heading:'Write a flexible guideline or permission notice using 〜てもかまいません / 〜なくてもかまいません.',
   prompt:'Write 1–2 sentences from the perspective of an event organizer, teacher, or host.',
   starter:'（condition）なら、（V-て / V-なくて / Nで）==もかまいません==。',
   aids:[
    {ja:'使[つか]ってもかまいません',meaning:'fine to use'},
    {ja:'書[か]かなくてもかまいません',meaning:'fine not to write'},
    {ja:'鉛筆[えんぴつ]でもかまいません',meaning:'pencil is fine too'},
    {ja:'短[みじか]くてもかまいません',meaning:'short is fine too'},
    {ja:'休[やす]んでもかまいません',meaning:'fine to take a break'},
   ],
   placeholder:'Write your calm permission or flexible rule here…',
   rubric:[
    'Uses accurate て / なくて / くても / でも + かまいません connections.',
    'Distinguishes allowing (ても) from skipping (なくても) and respects social boundaries.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Allow (+)',value:'V-て / V-で + ==もかまいません==',isJa:true},
    {key:'Skip (−)',value:'V-==なくてもかまいません==',isJa:true},
    {key:'Adj / Noun',value:'い→==くても== · な/N + ==でもかまいません==',isJa:true},
    {key:'Register',value:'Calm & Slightly formal (staff/teachers)'},
   ],
   exceptionTitle:'Avoid toward superiors!',
   exceptionBody:'Do not grant or ask permission upward with **かまいません**. For polite upward requests, use **〜てもよろしいでしょうか**.',
   reminder:{ja:'写真[しゃしん]を==撮[と]ってもかまいません==が、フラッシュはご遠慮[えんりょ]ください。',translation:'You may take photos, though please refrain from using flash.'},
   relatedTitle:'Permission & rules family',
   related:[
    {ja:'〜てもいい',meaning:'may / allowed (everyday)'},
    {ja:'〜なくてもいい',meaning:'don’t have to'},
    {ja:'〜てはいけない',meaning:'must not'},
   ],
  },
  practiceLead:'Build 〜ても/〜なくても/〜でも + かまいません accurately, and respect politeness boundaries by keeping it away from superiors.',
 },
};
