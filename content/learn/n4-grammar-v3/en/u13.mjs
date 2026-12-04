export default {
 G085:{
  id:'G085',
  strandLabel:'Time, Aspect & Change · Past Experiences (たことがある)',
  meaning:{
   heading:'Talk about life experiences you have or have never had.',
   lead:'Want to share that you **have** climbed Mt. Fuji or **have never** tried natto? Use ==V-たことがある== (**たことがあります**)! Rather than reporting a specific day (`昨日[きのう]食[た]べました`), this pattern spotlights whether an experience **exists in your life history**.',
   beforeAfter:{
    beforeLabel:'Specific past event',
    beforeText:'去年[きょねん]、富士山[ふじさん]に登[のぼ]りました。',
    beforeIsJapanese:true,
    beforeSub:'I climbed Mt. Fuji last year.',
    afterLabel:'Highlighting life experience (たことがある)',
    afterJa:'富士山[ふじさん]に==登[のぼ]ったことがあります==。',
    afterSub:'I have climbed Mt. Fuji before.',
   },
   breakdownTitle:'Sentence breakdown · V-た (including だ) + ことがある',
   tokens:[
    {ja:'富士山[ふじさん]に登[のぼ]った',role:'Experience (V-た)',literal:'climbed Mt. Fuji'},
    {ja:'==ことがあります==',role:'Exists in life history',literal:'have the experience of',focus:true},
   ],
   contextSignals:['〜たことがありますか (have you ever?)','一度[いちど]も〜たことがありません (never once)','何度[なんど]も〜たことがある','V-た＋ことがある'],
  },
  formation:{
   heading:'Put the verb in plain past form, then attach ことがある.',
   lead:'Watch the negative (“have never”): **keep V-た up front**, and negate only the ending into ==ありません== (`北海道[ほっかいどう]へ==行[い]ったことがありません==` — never `行[い]かなかったことがある`!). Pair **一度[いちど]も** (“not even once”) with **〜たことがありません** for strong emphasis.',
   chainTitle:'Dict V → V-た / V-だ → + ことがあります / ありません',
   chainKind:'transform',
   steps:[
    {form:'登[のぼ]る · 読[よ]む · 乗[の]る',label:'Dictionary form'},
    {form:'登[のぼ]った · 読[よ]んだ · 乗[の]った',label:'V-た / V-だ form'},
    {form:'==登[のぼ]ったことがあります / ありません==',label:'Have / Have never',focus:true},
   ],
   tables:[
    {
     heading:'Three everyday uses of 〜たことがある',
     headers:['Purpose','Pattern','Example sentence','Meaning'],
     rows:[
      {
       cells:['Have experienced','V-た==ことがあります==','日本[にほん]の小説[しょうせつ]を==読[よ]んだことがあります==。','I have read a Japanese novel before.'],
       jaCols:[1,2],
       badge:{text:'Experience',tone:'mint'},
      },
      {
       cells:['Asking “have you ever?”','V-た==ことがありますか==','着物[きもの]を==着[き]たことがありますか==。','Have you ever worn a kimono?'],
       jaCols:[1,2],
      },
      {
       cells:['Never once','一度[いちど]も V-た==ことがありません==','一度[いちど]もスキーを==したことがありません==。','I have never been skiing even once.'],
       jaCols:[1,2],
       badge:{text:'Keep V-た!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Usage boundary:** Don’t use **〜たことがある** for ordinary recent actions like yesterday’s lunch (`昨日[きのう]ラーメンを食[た]べたことがあります` sounds odd → just say `昨日[きのう]ラーメンを食[た]べました`). Save it for notable life experiences!',
   qa:[
    {speaker:'A',ja:'納豆[なっとう]を==食[た]べたことがありますか==。',translation:'Have you ever tried natto?'},
    {speaker:'B',ja:'はい、一度[いちど]だけ==食[た]べたことがあります==。思[おも]ったよりおいしかったですよ。',translation:'Yes, just once. It was better than I expected!'},
   ],
  },
  examples:{
   heading:'An icebreaker favorite for self-introductions, travel stories, food talk, and interviews.',
   lead:'Watch the one-form split with G086: **V-た＋ことがある** = “have ever done,” while **dict V＋ことがある** = “sometimes happens”!',
   sentence:{
    label:'Sentence · Sharing a reading experience',
    ja:'英語[えいご]で長[なが]い小説[しょうせつ]を==読[よ]んだことがあります==。',
    translation:'I have read a long novel in English before.',
    note:'読[よ]む → 読[よ]んだ (だ-ending) + ことがあります.',
   },
   dialogue:{
    label:'Dialogue · Chatting about trips in Japan',
    turns:[
     {speaker:'A',ja:'アリさんは京都[きょうと]へ==行[い]ったことがありますか==。',translation:'Ali, have you ever been to Kyoto?'},
     {speaker:'B',ja:'いいえ、まだ一度[いちど]も==行[い]ったことがありません==。秋[あき]にぜひ行[い]ってみたいです。',translation:'No, I’ve never been there once yet. I’d love to try visiting in autumn.'},
    ],
    note:'まだ一度[いちど]も〜たことがありません (“not even once yet”) is the most natural negative reply.',
   },
   reading:{
    label:'Short reading · Memory of a school piano recital',
    ja:'私[わたし]は中学生[ちゅうがくせい]のとき、大[おお]きいホールでピアノを==弾[ひ]いたことがあります==。あんなにたくさんの人[ひと]の前[まえ]に==立[た]ったことがなかった==ので、とても緊張[きんちょう]しました。今[いま]でも大切[たいせつ]な思[おも]い出[で]です。',
    translation:'Back in junior high, I once played piano in a huge concert hall. Because I had never stood in front of so many people before, I was super nervous. Even today it’s a treasured memory.',
    note:'弾[ひ]いたことがあります (have experienced) and 立[た]ったことがなかった (had never experienced up to that point).',
   },
   comparison:{
    heading:'Comparison · V-たことがある (Ever done) vs dict Vことがある (Sometimes)',
    columns:[
     {label:'V-た＋ことがある',tone:'mint'},
     {label:'dict V / V-ない＋ことがある',tone:'sky'},
    ],
    rows:[
     {aspect:'Meaning',cells:['**Have experienced** (life history)','**Sometimes** happens / is done']},
     {aspect:'Negative form',cells:['`V-た==ことがない==` (“have never”)','`V-==ないことがある==` (“sometimes don’t”)']},
     {aspect:'Example',ja:true,cells:['遅刻[ちこく]==したことがあります==。','たまに遅刻[ちこく]==することがあります==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'“Have never” keeps V-た + ことがありません!',
     wrong:'私[わたし]は北海道[ほっかいどう]へ行[い]かなかったことがあります。',
     right:'私[わたし]は北海道[ほっかいどう]へ==行[い]ったことがありません==。',
     reason:'Put the negative on **ありません** while keeping **V-た** up front (`行[い]ったことがありません`).',
    },
    {
     kind:'boundary',
     badge:'Don’t use たことがある for ordinary yesterday errands',
     wrong:'昨日[きのう]、駅前[えきまえ]のスーパーでりんごを買[か]ったことがあります。',
     right:'昨日[きのう]、駅前[えきまえ]のスーパーでりんごを==買[か]いました==。',
     reason:'A specific event yesterday uses simple past (`買[か]いました`), not the life-experience pattern `〜たことがある`.',
    },
   ],
  },
  writing:{
   heading:'Share one memorable experience you have (or have never) tried using 〜たことがある!',
   prompt:'Write 1–2 sentences using V-たことがあります or 一度[いちど]も V-たことがありません.',
   starter:'私[わたし]は（experience V-た）==ことがあります / ことがありません==。',
   aids:[
    {ja:'一度[いちど]だけ',meaning:'just once'},
    {ja:'何度[なんど]も',meaning:'many times'},
    {ja:'まだ一度[いちど]も',meaning:'not even once yet'},
    {ja:'行[い]ったことがあります',meaning:'have been to'},
    {ja:'食[た]べたことがありません',meaning:'have never eaten'},
   ],
   placeholder:'Write your life experience with 〜たことがある here…',
   rubric:[
    'Uses plain past V-た / V-だ directly before ことがある.',
    'Negates ありません (keeping V-た up front) to express “have never.”',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Have done',value:'V-た / V-だ + ==ことがあります==',isJa:true},
    {key:'Have never',value:'V-た / V-だ + ==ことがありません==',isJa:true},
    {key:'Emphasis',value:'一度[いちど]も 〜た==ことがありません==',isJa:true},
    {key:'vs G086',value:'V-た = ever experienced · dict V = sometimes'},
   ],
   exceptionTitle:'Keep V-た for “have never”!',
   exceptionBody:'Never negate the front verb (`行[い]かなかったことがある` means “sometimes didn’t go”!). For never: **行[い]ったことがありません**.',
   reminder:{ja:'富士山[ふじさん]に==登[のぼ]ったことがあります==。',translation:'I have climbed Mt. Fuji before.'},
   relatedTitle:'Experience & frequency family',
   related:[
    {ja:'dict V＋ことがある',meaning:'sometimes happens'},
    {ja:'〜てみる',meaning:'try doing'},
    {ja:'〜たばかり',meaning:'just happened (feels recent)'},
   ],
  },
  practiceLead:'Put plain past V-た/V-だ before ことがある, and keep V-た while negating ありません to express “have never.”',
 },

 G086:{
  id:'G086',
  strandLabel:'Time, Aspect & Change · Happens Sometimes (ことがある)',
  meaning:{
   heading:'Say that an event or habit happens on occasion.',
   lead:'Want to say you **sometimes** oversleep, or **there are times** you skip breakfast when busy? Swap `V-た` from G085 for **dictionary form (`dict V`) or `V-ない`** → ==Vる / Vない＋ことがある==! Adverbs like **たまに** and **ときどき** (“sometimes”) are its best friends.',
   beforeAfter:{
    beforeLabel:'Regular routine',
    beforeText:'週末[しゅうまつ]は家[いえ]で映画[えいが]を見[み]ます。',
    beforeIsJapanese:true,
    beforeSub:'I watch movies at home on weekends (regular habit).',
    afterLabel:'Happens on some occasions (dict V＋ことがある)',
    afterJa:'週末[しゅうまつ]は家[いえ]で映画[えいが]を==見[み]ることがあります==。',
    afterSub:'On weekends I sometimes watch movies at home.',
   },
   breakdownTitle:'Sentence breakdown · (dict V / V-ない) + ことがあります',
   tokens:[
    {ja:'忙[いそが]しいとき、',role:'Trigger condition',literal:'when busy'},
    {ja:'朝[あさ]ごはんを食[た]べない',role:'Not done (V-ない)',literal:'not eat breakfast'},
    {ja:'==ことがあります==',role:'“Sometimes / there are times”',literal:'that happens sometimes',focus:true},
   ],
   contextSignals:['たまに〜ことがあります','ときどき〜ことがあります','V-ない＋ことがあります (sometimes don’t…)','dict V＋ことがあります'],
  },
  formation:{
   heading:'Attach ことがある to a dictionary-form or ない-form verb.',
   lead:'Watch where the negative sits: to say **“sometimes I do NOT join,”** put **V-ない BEFORE こと** and keep the ending affirmative ==あります== (`参加[さんか]==しないことがあります==`)! Never change `あります` to `ありません` for this meaning, and never put polite `ます` before こと!',
   chainTitle:'(Dict V / V-ない) + ことがあります',
   chainKind:'formula',
   steps:[
    {form:'dict V (sometimes happens)',label:'行[い]く · 忘[わす]れる · 遅[おく]れる'},
    {form:'V-ない (sometimes skipped)',label:'食[た]べない · 参加[さんか]しない · 眠[ねむ]れない'},
    {form:'==＋ ことがあります==',label:'忘[わす]れることがあります · 食[た]べないことがあります',focus:true},
   ],
   tables:[
    {
     heading:'Affirmative vs negative inside 〜ことがある',
     headers:['Meaning','Pattern','Example sentence','Translation'],
     rows:[
      {
       cells:['Sometimes happens','dict V + ==ことがあります==','冬[ふゆ]はこの町[まち]でも雪[ゆき]が==降[ふ]ることがあります==。','In winter, it sometimes snows even in this town.'],
       jaCols:[1,2],
       badge:{text:'Dict V',tone:'mint'},
      },
      {
       cells:['Sometimes does NOT happen','V-ない + ==ことがあります==','仕事[しごと]が忙[いそが]しくて、昼[ひる]ごはんを==食[た]べないことがあります==。','Work gets busy, so there are times I skip lunch.'],
       jaCols:[1,2],
       badge:{text:'V-ない + あります!',tone:'sand'},
      },
      {
       cells:['Watch out! Contrast V-た','V-た + ことがあります','去年[きょねん]この町[まち]で雪[ゆき]が==降[ふ]ったことがあります==。','It has snowed here before (experience, G085!).'],
       jaCols:[1,2],
       badge:{text:'vs V-た!',tone:'sky'},
      },
     ],
    },
   ],
   constraintNote:'**Key rule:** **Never** use ます-form before こと (`行[い]きますことがあります` × → **行[い]くことがあります** ✓). Always keep plain form before こと and put politeness only on final **あります**!',
   qa:[
    {speaker:'A',ja:'毎日[まいにち]自炊[じすい]しているんですか。',translation:'Do you cook for yourself every day?'},
    {speaker:'B',ja:'たいてい作[つく]りますが、疲[つか]れた日[ひ]は外[そと]で==食[た]べることがあります==。',translation:'Usually, though on tiring days I sometimes eat out.'},
   ],
  },
  examples:{
   heading:'Natural for realistic habits, occasional weather, and polite caveats about your schedule.',
   lead:'**V-ない＋ことがあります** is a super handy, polite way to say “there are times when I don’t / can’t.”',
   sentence:{
    label:'Sentence · Occasional schedule exceptions',
    ja:'仕事[しごと]が遅[おそ]くなると、練習[れんしゅう]に==参加[さんか]しないことがあります==。',
    translation:'When work runs late, there are times I don’t attend practice.',
    note:'参加[さんか]しない (V-ない) + ことがあります = “sometimes don’t join.”',
   },
   dialogue:{
    label:'Dialogue · Mentioning occasional train delays',
    turns:[
     {speaker:'A',ja:'この路線[ろせん]は朝[あさ]いつも時間[じかん]どおりに来[き]ますか。',translation:'Does this train line always run on time in the morning?'},
     {speaker:'B',ja:'ふつうは大丈夫[だいじょうぶ]ですが、雨[あめ]の日[ひ]は五分[ごふん]くらい==遅[おく]れることがあります==よ。',translation:'Usually it’s fine, though on rainy days it’s sometimes about five minutes late.'},
    ],
    note:'遅[おく]れることがあります notes an occasional risk calmly and accurately.',
   },
   reading:{
    label:'Short reading · Sleep habits during crunch weeks',
    ja:'私[わたし]はふだん夜[よる]十一時[じゅういちじ]ごろ寝[ね]ますが、締[し]め切[き]りの前[まえ]は夜中[よなか]までパソコンに向[む]かって==いることがあります==。そんな日[ひ]は、次[つぎ]の朝[あさ]コーヒーを飲[の]んでもなかなか==起[お]きられないことがあります==。',
    translation:'I normally go to bed around 11 p.m., but before deadlines there are times I stay at my laptop past midnight. On days like that, even after drinking coffee the next morning, there are times I just can’t wake up.',
    note:'Shows both ていることがあります and negative potential 起[お]きられないことがあります.',
   },
   comparison:{
    heading:'Comparison · V-ないことがあります vs V-たことがありません',
    columns:[
     {label:'V-ない＋ことがあります',tone:'mint'},
     {label:'V-た＋ことがありません',tone:'sky'},
    ],
    rows:[
     {aspect:'Meaning',cells:['**Sometimes don’t** do it','**Have never** done it at all']},
     {aspect:'Where negative sits',cells:['On the **front verb** (`食[た]べない`) + `あります`','On the **final verb** (`ありません`) with `V-た`']},
     {aspect:'Example',ja:true,cells:['朝[あさ]ごはんを==食[た]べないことがあります==。','フランス料理[りょうり]を==食[た]べたことがありません==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'“Sometimes don’t” uses V-ない + あります, not ありません!',
     wrong:'忙[いそが]しいときは、会議[かいぎ]に出[で]たことがありません。',
     right:'忙[いそが]しいときは、会議[かいぎ]に==出[で]ないことがあります==。',
     reason:'`出[で]たことがありません` means “have never attended a meeting ever”! For “sometimes don’t attend,” use **出[で]ないことがあります**.',
    },
    {
     kind:'boundary',
     badge:'Never use ます-form before こと!',
     wrong:'たまに図書館[としょかん]で勉強[べんきょう]しますことがあります。',
     right:'たまに図書館[としょかん]で==勉強[べんきょう]することがあります==。',
     reason:'Keep the verb before こと in **plain form** (`勉強[べんきょう]する`), placing politeness only on final `あります`.',
    },
   ],
  },
  writing:{
   heading:'Write about one thing that happens occasionally—or that you sometimes skip—in daily life!',
   prompt:'Write 1–2 sentences using dict V＋ことがあります or V-ない＋ことがあります.',
   starter:'（condition）とき、（dict V / V-ない）==ことがあります==。',
   aids:[
    {ja:'たまに',meaning:'occasionally'},
    {ja:'ときどき',meaning:'sometimes'},
    {ja:'食[た]べないことがあります',meaning:'sometimes don’t eat'},
    {ja:'遅[おく]れることがあります',meaning:'sometimes run late'},
    {ja:'忘[わす]れることがあります',meaning:'sometimes forget'},
   ],
   placeholder:'Write your occasional habit with 〜ことがあります here…',
   rubric:[
    'Uses plain dict V or V-ない (never ます) before ことがあります.',
    'Describes an occasional occurrence rather than a past life experience (V-た).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Sometimes do',value:'==dict V== + ==ことがあります==',isJa:true},
    {key:'Sometimes don’t',value:'==V-ない== + ==ことがあります==',isJa:true},
    {key:'Cue words',value:'たまに · ときどき',isJa:true},
    {key:'vs G085',value:'V-た＋ことがある = have experienced'},
   ],
   exceptionTitle:'Check where the negative sits!',
   exceptionBody:'**V-ない＋あります** = sometimes don’t. **V-た＋ありません** = have never. Never swap them!',
   reminder:{ja:'忙[いそが]しい日[ひ]は、昼[ひる]ごはんを==食[た]べないことがあります==。',translation:'On busy days, I sometimes skip lunch.'},
   relatedTitle:'Frequency & experience family',
   related:[
    {ja:'V-たことがある',meaning:'have ever experienced'},
    {ja:'〜たり〜たりする',meaning:'do things like A and B'},
    {ja:'〜ことにしている',meaning:'make a habit of'},
   ],
  },
  practiceLead:'Use plain dict V or V-ない before ことがあります, and keep “sometimes don’t” (V-ない＋あります) distinct from “have never” (V-た＋ありません).',
 },

 G087:{
  id:'G087',
  strandLabel:'Comparison & Quantity · Representative Activities (たり〜たりする)',
  meaning:{
   heading:'List sample activities from a habit or experience.',
   lead:'Someone asks “What did you do over the weekend?” You don’t need a minute-by-minute timeline! Pick two representative examples and pair them with ==〜たり〜たりする== (`写真[しゃしん]を==選[えら]んだり==、昔[むかし]の話[はなし]を==したりしました==`)—implying other activities happened too.',
   beforeAfter:{
    beforeLabel:'Strict chronological sequence (V-て、V-ます)',
    beforeText:'写真[しゃしん]を選[えら]んで、昔[むかし]の話[はなし]をしました。',
    beforeIsJapanese:true,
    beforeSub:'I picked photos and then talked about old times.',
    afterLabel:'Open sample list of activities (たり〜たりする)',
    afterJa:'写真[しゃしん]を==選[えら]んだり==、昔[むかし]の話[はなし]を==したりしました==。',
    afterSub:'We did things like picking photos and reminiscing about old times.',
   },
   breakdownTitle:'Sentence breakdown · V1-たり + V2-たり + する (sets tense)',
   tokens:[
    {ja:'写真[しゃしん]を選[えら]ん==だり==、',role:'Sample 1 (V-だ + り)',literal:'picking photos,',focus:true},
    {ja:'昔[むかし]の話[はなし]をし==たり==',role:'Sample 2 (V-た + り)',literal:'reminiscing,',focus:true},
    {ja:'==しました==',role:'Sets tense & politeness',literal:'and such (past)',focus:true},
   ],
   contextSignals:['V1-たり、V2-たりします (habit)','V1-たり、V2-たりしました (past)','V1-たり、V2-たりしたい (want to…)','V-だり (読[よ]んだり・飲[の]んだり)'],
  },
  formation:{
   heading:'Add り to each plain past verb, then close the chain with する.',
   lead:'One clean rule: take **V-た / V-だ** and attach **り** (`撮[と]った → 撮[と]っ==たり==`, `選[えら]んだ → 選[えら]ん==だり==`, `した → し==たり==`), then **close with する**! Even though each たり comes from V-た, **sentence tense comes strictly from final する** (`します` = present habit, `しました` = past, `したい` = desire)!',
   chainTitle:'V-た / V-だ → + り → … + する / します / しました',
   chainKind:'transform',
   steps:[
    {form:'撮[と]る · 選[えら]ぶ · する',label:'Dictionary form'},
    {form:'撮[と]った · 選[えら]んだ · した',label:'V-た / V-だ form'},
    {form:'==撮[と]ったり、選[えら]んだりします==',label:'＋ り ＋ する (required ending!)',focus:true},
   ],
   tables:[
    {
     heading:'Using たり〜たりする across tenses & moods',
     headers:['Time / Intent','Final する','Example sentence','Meaning'],
     rows:[
      {
       cells:['Routine habit','==します==','休[やす]みの日[ひ]は本[ほん]を==読[よ]んだり==、散歩[さんぽ]==したりします==。','On days off I do things like reading and taking walks.'],
       jaCols:[1,2],
       badge:{text:'Habit!',tone:'mint'},
      },
      {
       cells:['Past experience','==しました==','旅行[りょこう]では温泉[おんせん]に==入[はい]ったり==、おいしいものを==食[た]べたりしました==。','On our trip we soaked in hot springs, ate great food, and more.'],
       jaCols:[1,2],
      },
      {
       cells:['Desire / Plan','==したいです==','次[つぎ]の連休[れんきゅう]は映画[えいが]を==見[み]たり==、部屋[へや]を==片付[かたづ]けたりしたい==です。','Over the long weekend I want to watch movies, tidy up, etc.'],
       jaCols:[1,2],
       badge:{text:'Conjugates freely!',tone:'sky'},
      },
     ],
    },
   ],
   constraintNote:'**Key reading tip:** **〜たり〜たりする** lists **representative examples only**—it does NOT state chronological order, does NOT claim those were the only two activities, and **MUST end with する** after the final たり!',
   qa:[
    {speaker:'A',ja:'日曜日[にちようび]はいつも何[なに]をしていますか。',translation:'What do you usually do on Sundays?'},
    {speaker:'B',ja:'掃除[そうじ]を==したり==、スーパーへ買[か]い物[もの]に==行[い]ったりします==。',translation:'I do things like cleaning and going grocery shopping.'},
   ],
  },
  examples:{
   heading:'Versatile for summarizing trips, weekend routines, and open-ended lists without strict order.',
   lead:'For verbs whose た-form ends in **だ** (`飲[の]んだ`, `読[よ]んだ`, `泳[およ]いだ`, `選[えら]んだ`), keep the voiced **だり** (`飲[の]んだり`, `選[えら]んだり`)!',
   sentence:{
    label:'Sentence · Reminiscing with friends',
    ja:'みんなで写真[しゃしん]を==選[えら]んだり==、昔[むかし]の話[はなし]を==したりしました==。',
    translation:'Together we did things like picking out photos and talking about old times.',
    note:'選[えら]ぶ → 選[えら]んだ → 選[えら]んだり (だり!), closed with past しました.',
   },
   dialogue:{
    label:'Dialogue · Recapping an Okinawa trip',
    turns:[
     {speaker:'A',ja:'沖縄[おきなわ]旅行[りょこう]、どうでしたか。',translation:'How was your trip to Okinawa?'},
     {speaker:'B',ja:'最高[さいこう]でした！きれいな海[うみ]で==泳[およ]いだり==、おいしい沖縄[おきなわ]そばを==食[た]べたりしました==。',translation:'Amazing! We swam in the gorgeous sea, ate delicious Okinawa soba, and more.'},
    ],
    note:'泳[およ]ぐ → 泳[およ]いだ → 泳[およ]いだり (keeps だり!).',
   },
   reading:{
    label:'Short reading · Enjoying a rainy day indoors',
    ja:'雨[あめ]の日[ひ]の週末[しゅうまつ]は、外[そと]へ出[で]かけないで家[いえ]でゆっくり過[す]ごします。好[す]きな音楽[おんがく]を==聞[き]いたり==、新[あたら]しいレシピでお菓子[かし]を==作[つく]ったりします==。たまには何[なに]もしないで==ごろごろしたりする==のもいいものです。',
    translation:'On rainy weekends, I stay in and take it easy at home. I do things like listening to favorite music and baking sweets from new recipes. Now and then, just lounging around doing nothing is nice too.',
    note:'All たり verbs end in present します / する because this describes a recurring habit, not the past!',
   },
   comparison:{
    heading:'Comparison · 〜たり〜たりする vs V1-て、V2-ます',
    columns:[
     {label:'V1-たり、V2-たりする',tone:'mint'},
     {label:'V1-て、V2-ます',tone:'sky'},
    ],
    rows:[
     {aspect:'Time order',cells:['**Unordered samples**','**Chronological sequence** (V1 → then V2)']},
     {aspect:'Completeness',cells:['**Open-ended** (other actions implied)','Lists the specific steps taken']},
     {aspect:'Example',ja:true,cells:['歌[うた]っ==たり==踊[おど]っ==たりしました==。','手[て]を==洗[あら]って==、ごはんを==食[た]べました==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Build from V-た/V-だ, never dict V or V-て!',
     wrong:'公園[こうえん]で写真[しゃしん]を撮[と]ってり、ベンチで本[ほん]を読[よ]むたりしました。',
     right:'公園[こうえん]で写真[しゃしん]を==撮[と]ったり==、ベンチで本[ほん]を==読[よ]んだりしました==。',
     reason:'Always start from **V-た / V-だ** + **り** (`撮[と]った → 撮[と]ったり`, `読[よ]んだ → 読[よ]んだり`), never `ってり` or `むたり`.',
    },
    {
     kind:'boundary',
     badge:'Don’t forget closing する after the last たり!',
     wrong:'休[やす]みの日[ひ]は映画[えいが]を見[み]たり、買[か]い物[もの]に行[い]ったりです。',
     right:'休[やす]みの日[ひ]は映画[えいが]を==見[み]たり==、買[か]い物[もの]に==行[い]ったりします==。',
     reason:'Always close the final たり with **する / します / しました** (never bare です).',
    },
   ],
  },
  writing:{
   heading:'List two sample activities from your typical weekend or last trip using 〜たり〜たりする!',
   prompt:'Write 1–2 sentences using V1-たり、V2-たりします (habit) or しました (past).',
   starter:'（time）は、（V1-た）==り==、（V2-た）==りします / しました==。',
   aids:[
    {ja:'本[ほん]を読[よ]んだり',meaning:'reading books'},
    {ja:'音楽[おんがく]を聞[き]いたり',meaning:'listening to music'},
    {ja:'買[か]い物[もの]をしたり',meaning:'shopping'},
    {ja:'友達[ともだち]と会[あ]ったり',meaning:'meeting friends'},
    {ja:'〜たりします / しました',meaning:'and so on'},
   ],
   placeholder:'Write your sample activities with 〜たり〜たりする here…',
   rubric:[
    'Builds each たり/だり from V-た / V-だ (never dictionary form or て-form).',
    'Closes with する / します / しました matching the intended timeframe.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pattern',value:'V1-==たり==、V2-==たり== + ==する==',isJa:true},
    {key:'だり forms',value:'読[よ]ん==だり== · 飲[の]ん==だり== · 泳[およ]い==だり==',isJa:true},
    {key:'Sentence tense',value:'Set by final ==する== (`します` / `しました`)',isJa:true},
    {key:'Meaning',value:'Sample activities (no fixed order / non-exhaustive)'},
   ],
   exceptionTitle:'Always V-た/だ + り, close with する!',
   exceptionBody:'Even with た stems, **〜たり〜たりします** can express present habits—only the final **する** decides tense!',
   reminder:{ja:'週末[しゅうまつ]は掃除[そうじ]を==したり==、映画[えいが]を==見[み]たりします==。',translation:'On weekends I do things like cleaning and watching movies.'},
   relatedTitle:'Listing & activity family',
   related:[
    {ja:'V1-て、V2',meaning:'chronological steps'},
    {ja:'〜し、〜し',meaning:'listing reasons/traits'},
    {ja:'〜ことがある',meaning:'sometimes happens'},
   ],
  },
  practiceLead:'Form たり/だり from V-た/V-だ, always finish with する for tense/politeness, and treat the list as non-exhaustive examples.',
 },

 G088:{
  id:'G088',
  strandLabel:'Time, Aspect & Change · Feels Just Happened (たばかり)',
  meaning:{
   heading:'Say that an event still feels very fresh or recent to the speaker.',
   lead:'Moved to a new town last week, got married last month, or joined a company three months ago—yet it still feels **brand new** to you? Use ==V-たばかりだ== (**たばかりです**)! Unlike 〜たところ (G089), **たばかり reflects the speaker’s subjective sense of recency**, so it works smoothly for minutes, weeks, or even months ago!',
   beforeAfter:{
    beforeLabel:'Neutral past statement',
    beforeText:'先週[せんしゅう]、この町[まち]に引[ひ]っ越[こ]しました。',
    beforeIsJapanese:true,
    beforeSub:'I moved to this town last week.',
    afterLabel:'Emphasizing how fresh it still feels (たばかり)',
    afterJa:'先週[せんしゅう]、この町[まち]に==引[ひ]っ越[こ]したばかりです==。',
    afterSub:'I only just moved to this town last week (everything still feels brand new!).',
   },
   breakdownTitle:'Sentence breakdown · V-た + ばかりです',
   tokens:[
    {ja:'先週[せんしゅう]、',role:'Actual time elapsed',literal:'last week'},
    {ja:'この町[まち]に引[ひ]っ越[こ]した',role:'Completed action (V-た)',literal:'moved to this town'},
    {ja:'==ばかりです==',role:'Feels recent (subjective)',literal:'only just!',focus:true},
   ],
   contextSignals:['先週[せんしゅう]〜たばかりです','さっき〜たばかりです','〜たばかりのN (brand-new N)','〜たばかりなので (since I just…)'],
  },
  formation:{
   heading:'Put the verb in plain past form, then attach ばかりだ.',
   lead:'Notice how **ばかり** connects to what follows: use ==の== before a noun (`買[か]った==ばかりの==靴[くつ]` = “shoes I just bought”), and ==な== before **ので / のに** (`始[はじ]めた==ばかりなので==` = “since I only just started”)!',
   chainTitle:'Dict V → V-た / V-だ → + ばかりです / ばかりのN',
   chainKind:'transform',
   steps:[
    {form:'引[ひ]っ越[こ]す · 買[か]う · 始[はじ]める',label:'Dictionary form'},
    {form:'引[ひ]っ越[こ]した · 買[か]った · 始[はじ]めた',label:'V-た form'},
    {form:'==引[ひ]っ越[こ]したばかりです==',label:'Only just moved (feels brand new)',focus:true},
   ],
   tables:[
    {
     heading:'Using 〜たばかり at the end and middle of sentences',
     headers:['Position','Pattern','Example sentence','Meaning'],
     rows:[
      {
       cells:['Sentence end','V-た==ばかりです==','先月[せんげつ]、日本[にほん]へ==来[き]たばかりです==。','I only just arrived in Japan last month.'],
       jaCols:[1,2],
       badge:{text:'Feels fresh!',tone:'mint'},
      },
      {
       cells:['Modifying a noun','V-た==ばかりの== + N','==買[か]ったばかりの==傘[かさ]をなくしてしまいました。','I lost the umbrella I had just bought.'],
       jaCols:[1,2],
       badge:{text:'ばかりのN',tone:'sky'},
      },
      {
       cells:['Before ので / のに','V-た==ばかりなので==','日本語[にほんご]は==始[はじ]めたばかりなので==、まだ難[むずか]しいです。','Since I only just started Japanese, it’s still hard.'],
       jaCols:[1,2],
       badge:{text:'ばかりなので',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Look-alike 〜ばかり trap:** Never mix this up with **V-てばかりいる** (G105)! **V-**==た==**ばかり** = “only just happened” (`食[た]べ==た==ばかり` = just ate), whereas **V-**==て==**ばかりいる** = “doing nothing but…” (`食[た]べ==て==ばかりいる` = eating nonstop)!',
   qa:[
    {speaker:'A',ja:'この辺[あた]りの道[みち]、もう覚[おぼ]えましたか。',translation:'Have you learned the streets around here yet?'},
    {speaker:'B',ja:'いいえ、先週[せんしゅう]==引[ひ]っ越[こ]してきたばかり==なので、まだよく分[わ]からないんです。',translation:'No, I only just moved here last week, so I still don’t know my way well.'},
   ],
  },
  examples:{
   heading:'Natural for newcomers, brand-new purchases, and explaining why you’re still getting used to something.',
   lead:'Direct test against G089: `去年[きょねん]結婚[けっこん]したばかりです` is **totally natural** (still newlyweds!), whereas `去年[きょねん]結婚[けっこん]したところです` is **wrong**!',
   sentence:{
    label:'Sentence · New hire introducing themselves',
    ja:'私[わたし]は先月[せんげつ]この会社[かいしゃ]に==入[はい]ったばかりです==。',
    translation:'I only just joined this company last month.',
    note:'入[はい]る → 入[はい]った + ばかりです; one month still feels brand new at a new job.',
   },
   dialogue:{
    label:'Dialogue · Politely declining another snack',
    turns:[
     {speaker:'A',ja:'ケーキ、もう一[ひと]ついかがですか。',translation:'Would you like another piece of cake?'},
     {speaker:'B',ja:'ありがとうございます。でも、さっき昼[ひる]ごはんを==食[た]べたばかり==なので、おなかがいっぱいです。',translation:'Thank you, but I just had lunch a little while ago, so I’m full.'},
    ],
    note:'食[た]べたばかりなので gives a smooth, polite reason.',
   },
   reading:{
    label:'Short reading · Heart-stopping drop of a brand-new phone',
    ja:'先週[せんしゅう]、新[あたら]しいスマートフォンを買[か]いました。==買[か]ったばかりの==スマホを落[お]としてしまって、とても驚[おどろ]きました。幸[さいわ]い画面[がめん]は割[わ]れていませんでしたが、これから気[き]をつけようと思[おも]います。',
    translation:'Last week I bought a new smartphone. I dropped the phone I had just bought and nearly had a heart attack. Luckily the screen didn’t crack, though I’m going to be much more careful from now on.',
    note:'買[か]ったばかりのスマホ links smoothly to a noun with の (something ところ cannot do!).',
   },
   comparison:{
    heading:'Comparison · 〜たばかり (Subjectively recent) vs 〜たところ (Literally just now)',
    columns:[
     {label:'V-たばかり',tone:'mint'},
     {label:'V-たところ',tone:'sky'},
    ],
    rows:[
     {aspect:'Time window',cells:['**Flexible / subjective** (minutes, weeks, even months ago!)','**Strict / objective** (seconds or minutes ago only!)']},
     {aspect:'Modifies nouns?',cells:['**Yes!** (`買[か]った==ばかりの==車[くるま]`)','**No**']},
     {aspect:'Example',ja:true,cells:['去年[きょねん]==結婚[けっこん]したばかり==です。','たった今[いま]==着[つ]いたところ==です。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Use V-た, never V-て (that changes the meaning!)',
     wrong:'さっき家[いえ]に帰[かえ]ってばかりです。',
     right:'さっき家[いえ]に==帰[かえ]ったばかりです==。',
     reason:'For “just got home,” you must use **V-た** (`帰[かえ]ったばかりです`). V-て＋ばかりいる means “doing nothing but…”',
    },
    {
     kind:'boundary',
     badge:'Noun modification takes ばかりの, never ばかりな!',
     wrong:'昨日[きのう]作[つく]ったばかりなケーキです。',
     right:'昨日[きのう]==作[つく]ったばかりの==ケーキです。',
     reason:'Before a noun, always link with **V-た＋ばかりの＋N** (`作[つく]ったばかりのケーキ`).',
    },
   ],
  },
  writing:{
   heading:'Write about something that still feels “brand new” to you (a hobby, home, purchase, or meal) using 〜たばかり!',
   prompt:'Write 1–2 sentences using V-たばかりです or V-たばかりのN.',
   starter:'（time / さっき）、（V-た）==ばかりです==。',
   aids:[
    {ja:'始[はじ]めたばかりです',meaning:'just started'},
    {ja:'買[か]ったばかりの',meaning:'just bought'},
    {ja:'食[た]べたばかりです',meaning:'just ate'},
    {ja:'引[ひ]っ越[こ]したばかりです',meaning:'just moved'},
    {ja:'終[お]わったばかりです',meaning:'just finished'},
   ],
   placeholder:'Write about something that feels recent here…',
   rubric:[
    'Uses plain past V-た (not V-て) before ばかりです.',
    'Uses ばかりの before nouns and ばかりなので before ので.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Sentence end',value:'V-た / V-だ + ==ばかりです==',isJa:true},
    {key:'Before noun',value:'V-た + ==ばかりの== + N',isJa:true},
    {key:'Before ので',value:'V-た + ==ばかりなので==',isJa:true},
    {key:'Timeframe',value:'Subjective (minutes, weeks, even months!)'},
   ],
   exceptionTitle:'V-たばかり vs V-てばかり!',
   exceptionBody:'**V-たばかり** = only just happened. **V-てばかりいる** = constantly doing nothing but. Watch that single `た` vs `て`!',
   reminder:{ja:'先月[せんげつ]、日本語[にほんご]を==始[はじ]めたばかりです==。',translation:'I only just started learning Japanese last month.'},
   relatedTitle:'Time & aspect family',
   related:[
    {ja:'〜たところ',meaning:'just finished this second'},
    {ja:'〜てばかりいる',meaning:'doing nothing but (complaint)'},
    {ja:'〜たことがある',meaning:'have ever experienced'},
   ],
  },
  practiceLead:'Use plain past V-た before ばかりです (and ばかりのN for nouns), and keep its subjective recency clear from 〜たところ.',
 },

 G089:{
  id:'G089',
  strandLabel:'Time, Aspect & Change · Just Finished Right Now (たところ)',
  meaning:{
   heading:'Report that an action or task finished literally moments ago.',
   lead:'Meet stage 3 of the **ところ time camera** (completing G061 `dict V＋ところ` & G062 `V-ている＋ところ`)! The second you hit send on an email, step off a train, or wrap up selecting photos, report that split-second completion with ==V-たところだ== (**たところです**)!',
   beforeAfter:{
    beforeLabel:'Still in progress (ているところです)',
    beforeText:'今[いま]、写真[しゃしん]を選[えら]んでいるところです。',
    beforeIsJapanese:true,
    beforeSub:'Right now I’m in the middle of picking photos.',
    afterLabel:'Literally just finished moments ago (たところです)',
    afterJa:'たった今[いま]、写真[しゃしん]を==選[えら]んだところです==。',
    afterSub:'Just this second I finished picking out the photos.',
   },
   breakdownTitle:'Sentence breakdown · V-た / V-だ + ところです',
   tokens:[
    {ja:'たった今[いま]、',role:'Split-second recency cue',literal:'just this moment'},
    {ja:'写真[しゃしん]を選[えら]んだ',role:'Just completed (V-だ)',literal:'selected the photos'},
    {ja:'==ところです==',role:'Point right after finishing',literal:'literally just finished!',focus:true},
   ],
   contextSignals:['たった今[いま]〜たところです','今[いま]ちょうど〜たところです','〜たところなので','V-た＋ところでした (had just finished)'],
  },
  formation:{
   heading:'Put the verb in plain past form, then attach ところだ.',
   lead:'Remember that plain past includes **だ** endings (`選[えら]んだ`, `読[よ]んだ`, `飲[の]んだ`), attaching directly to ==ところです== (`今[いま]メールを==読[よ]んだところです==`). Never put polite `ました` before ところ!',
   chainTitle:'Dict V → V-た / V-だ → + ところです',
   chainKind:'transform',
   steps:[
    {form:'着[つ]く · 終[お]わる · 選[えら]ぶ',label:'Dictionary form'},
    {form:'着[つ]いた · 終[お]わった · 選[えら]んだ',label:'V-た / V-だ form'},
    {form:'==着[つ]いたところです · 選[えら]んだところです==',label:'Literally just arrived / picked!',focus:true},
   ],
   tables:[
    {
     heading:'Complete 3-stage 〜ところだ time-camera recap',
     headers:['Stage','Pattern','Example (work update)','Status'],
     rows:[
      {
       cells:['1. About to start (G061)','dict V + ところです','これから資料[しりょう]を==送[おく]るところです==。','Not sent yet (about to click send)'],
       jaCols:[1,2],
      },
      {
       cells:['2. In progress (G062)','V-ている + ところです','今[いま]、資料[しりょう]を==送[おく]っているところです==。','Currently uploading'],
       jaCols:[1,2],
      },
      {
       cells:['3. Just finished (G089)','==V-た + ところです==','たった今[いま]、資料[しりょう]を==送[おく]ったところです==。','**Sent literally moments ago!**'],
       jaCols:[1,2],
       badge:{text:'G089 focus',tone:'mint'},
      },
     ],
    },
   ],
   constraintNote:'**Strict objective window:** Unlike **〜たばかり**, **〜たところ** **CANNOT** refer to last week or last month (`先月[せんげつ]日本[にほん]へ来[き]たところです` ×)! Reserve 〜たところ strictly for actions completed **seconds or minutes ago**.',
   qa:[
    {speaker:'A',ja:'すみません、山田[やまだ]さんはもう帰[かえ]りましたか。',translation:'Excuse me, has Yamada-san left already?'},
    {speaker:'B',ja:'ええ、たった今[いま]==出[で]たところです==よ。走[はし]ればまだエレベーターの前[まえ]にいるかもしれません。',translation:'Yes, they literally just walked out. If you hurry, you might still catch them by the elevator.'},
   ],
  },
  examples:{
   heading:'Spot-on for live work status reports, arrival texts, and split-second timing.',
   lead:'**たった今[いま]** (“just this very moment”) is the signature partner of **〜たところです**.',
   sentence:{
    label:'Sentence · Reporting freshly finished prep',
    ja:'たった今[いま]、発表[はっぴょう]に使[つか]う写真[しゃしん]を==選[えら]んだところです==。',
    translation:'I literally just finished choosing the photos for the presentation.',
    note:'選[えら]ぶ → 選[えら]んだ + ところです reports immediate completion.',
   },
   dialogue:{
    label:'Dialogue · Calling a friend right upon arrival',
    turns:[
     {speaker:'A',ja:'もしもし、今[いま]どのへん？',translation:'Hey, where are you right now?'},
     {speaker:'B',ja:'ちょうど今[いま]、駅[えき]に==着[つ]いたところ==だよ。これから改札[かいさつ]を出[で]るね！',translation:'I literally just pulled into the station. Heading out the ticket gate now!'},
    ],
    note:'着[つ]いたところだよ pinpoints arrival right at this moment.',
   },
   reading:{
    label:'Short reading · Perfect timing at the bakery',
    ja:'人気[にんき]のパン屋[や]さんに行[い]ったら、ちょうどクロワッサンが==焼[や]き上[あ]がったところでした==。店員[てんいん]さんが「たった今[いま]オーブンから==出[だ]したところです==よ」と笑顔[えがお]で教[おし]えてくれました。温[あたた]かくて最高[さいこう]においしかったです。',
    translation:'When I stopped by a popular bakery, the croissants had just finished baking. The clerk smiled and told me, “We literally just pulled them out of the oven!” Still warm, they were unbelievably delicious.',
    note:'焼[や]き上[あ]がったところでした (just finished in past scene) and 出[だ]したところです (live update).',
   },
   comparison:{
    heading:'Comparison · V-たところ vs V-たばかり (don’t mix them up!)',
    columns:[
     {label:'V-たところ',tone:'mint'},
     {label:'V-たばかり',tone:'sky'},
    ],
    rows:[
     {aspect:'Time range',cells:['**Objective seconds/minutes ago** (`たった今[いま]`)','**Subjectively feels fresh** (weeks/months okay)']},
     {aspect:'With 先週[せんしゅう] / 去年[きょねん]?',cells:['**Not allowed!**','**Completely natural!**']},
     {aspect:'Example',ja:true,cells:['たった今[いま]家[いえ]に==着[つ]いたところです==。','先週[せんしゅう]この町[まち]に==来[き]たばかりです==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Don’t use たところ for weeks or months ago!',
     wrong:'三[さん]か月[げつ]前[まえ]にこの会社[かいしゃ]に入[はい]ったところです。',
     right:'三[さん]か月[げつ]前[まえ]にこの会社[かいしゃ]に==入[はい]ったばかりです==。',
     reason:'Three months ago is no longer “just this second”—use **〜たばかりです** for subjective recency.',
    },
    {
     kind:'boundary',
     badge:'Never put ました before ところです!',
     wrong:'今[いま]、レポートを書[か]き終[お]わりましたところです。',
     right:'今[いま]、レポートを==書[か]き終[お]わったところです==。',
     reason:'Always keep **plain past V-た** (`書[か]き終[お]わった`) before ところ, putting `です` only at the end.',
    },
   ],
  },
  writing:{
   heading:'Report a task or action you literally just finished moments ago using 〜たところです!',
   prompt:'Write 1–2 sentences using たった今[いま] / ちょうど今[いま] + V-たところです.',
   starter:'たった今[いま]、（V-た / V-だ）==ところです==。',
   aids:[
    {ja:'たった今[いま]',meaning:'just this second'},
    {ja:'着[つ]いたところです',meaning:'just arrived'},
    {ja:'終[お]わったところです',meaning:'just finished'},
    {ja:'送[おく]ったところです',meaning:'just sent'},
    {ja:'選[えら]んだところです',meaning:'just chose'},
   ],
   placeholder:'Write your “literally just finished” report here…',
   rubric:[
    'Uses plain past V-た / V-だ (never ました) before ところです.',
    'Describes something completed moments before speaking (not weeks/months ago).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Just finished',value:'V-た / V-だ + ==ところです==',isJa:true},
    {key:'Past moment',value:'V-た / V-だ + ==ところでした==',isJa:true},
    {key:'Cue words',value:'たった今[いま] · ちょうど今[いま]',isJa:true},
    {key:'vs ばかり',value:'==ところ== = moments ago · ばかり = feels fresh'},
   ],
   exceptionTitle:'Strictly moments ago!',
   exceptionBody:'If it happened yesterday, last week, or last month yet still feels fresh, switch to **〜たばかりです**.',
   reminder:{ja:'たった今[いま]、メールを==送[おく]ったところです==。',translation:'I literally just sent the email.'},
   relatedTitle:'ところ time-camera family',
   related:[
    {ja:'dict V＋ところ',meaning:'just about to start'},
    {ja:'V-ているところ',meaning:'right in the middle'},
    {ja:'V-たばかり',meaning:'still feels recent'},
   ],
  },
  practiceLead:'Put plain past V-た/V-だ before ところです for tasks completed right before speaking, and separate it cleanly from 〜たばかり.',
 },

 G090:{
  id:'G090',
  strandLabel:'Feelings & Perception · Relief & Gladness (てよかった)',
  meaning:{
   heading:'Express genuine relief or gladness over a real past outcome.',
   lead:'It suddenly pours rain, and you packed your umbrella! Or you worried about running late, yet made it right on time! Voice that **warm relief over reality** with ==V-てよかった== (positive) and ==V-なくてよかった== (negative: glad something bad did NOT happen)!',
   beforeAfter:{
    beforeLabel:'Regret for NOT doing it (ばよかった)',
    beforeText:'雨[あめ]が降[ふ]ってきました。傘[かさ]を持[も]って来[く]ればよかったです。',
    beforeIsJapanese:true,
    beforeSub:'It started raining. I wish I had brought an umbrella (regret!).',
    afterLabel:'Relief because you DID do it (てよかった)',
    afterJa:'雨[あめ]が降[ふ]ってきました。傘[かさ]を==持[も]って来[き]てよかった==です！',
    afterSub:'It started raining. I’m so glad I brought an umbrella! (relief!)',
   },
   breakdownTitle:'Sentence breakdown · (V-て / V-なくて) + よかったです',
   tokens:[
    {ja:'雨[あめ]が降[ふ]ってきました。',role:'Real situation',literal:'it started raining.'},
    {ja:'傘[かさ]を持[も]って来[き]==て==',role:'Actual action done (V-て)',literal:'bringing an umbrella'},
    {ja:'==よかった==です',role:'Relief / gladness',literal:'I’m so glad!',focus:true},
   ],
   contextSignals:['〜てよかったです (glad I did…)','〜なくてよかったです (glad it didn’t…)','本当[ほんとう]に〜てよかった','会[あ]えてよかった (glad we met)'],
  },
  formation:{
   heading:'Use V-て＋よかった for affirmative and V-なくて＋よかった for negative.',
   lead:'Underline that negative form: change V-ない to **V-なくて** (`遅[おく]れない → 遅[おく]れ==なくて==よかった`, `降[ふ]らない → 降[ふ]ら==なくて==よかった`)—**NEVER write `V-ないでよかった`**! Adjectives and nouns work too: `安[やす]==くて==よかった` (“glad it was cheap”), `晴[は]れ==で==よかった` (“glad it’s sunny”).',
   chainTitle:'V-て (+) / V-なくて (−) + よかった（です）',
   chainKind:'transform',
   steps:[
    {form:'持[も]って来[く]る / 遅[おく]れない',label:'Real outcome'},
    {form:'持[も]って来[き]て / 遅[おく]れなくて',label:'て / なくて form'},
    {form:'==持[も]って来[き]てよかった / 遅[おく]れなくてよかった==',label:'Glad I brought it / Glad I wasn’t late!',focus:true},
   ],
   tables:[
    {
     heading:'Affirmative vs negative 〜てよかった in real moments',
     headers:['Feeling','Pattern','Example sentence','Meaning'],
     rows:[
      {
       cells:['Glad you did it','V-==てよかった==','早[はや]めに駅[えき]へ==行[い]ってよかった==です。','I’m glad I headed to the station early.'],
       jaCols:[1,2],
       badge:{text:'Relief (+)',tone:'mint'},
      },
      {
       cells:['Glad bad thing didn’t happen','V-==なくてよかった==','電車[でんしゃ]に==遅[おく]れなくてよかった==です！','What a relief I didn’t miss the train!'],
       jaCols:[1,2],
       badge:{text:'なくてよかった!',tone:'sand'},
      },
      {
       cells:['Glad to meet / join','Potential V-==てよかった==','今日[きょう]、あなたに==会[あ]えてよかった==です。','I’m so glad I got to see you today.'],
       jaCols:[1,2],
       badge:{text:'Warm',tone:'sky'},
      },
     ],
    },
   ],
   constraintNote:'**Classic JLPT N4 pair:** Keep these twins miles apart! **〜**==て==**よかった** = **ACTUALLY happened → RELIEF** (`買[か]ってよかった` = glad I bought it!). **〜**==ば==**よかった** = **DIDN’T happen → REGRET** (`買[か]えばよかった` = wish I had bought it!).',
   qa:[
    {speaker:'A',ja:'昨日[きのう]のテスト、どうでしたか。',translation:'How did yesterday’s exam go?'},
    {speaker:'B',ja:'思[おも]ったより難[むずか]しかったですが、前[まえ]の日[ひ]によく==復習[ふくしゅう]しておいてよかった==です。',translation:'Harder than I expected, so I’m really glad I reviewed thoroughly the day before.'},
   ],
  },
  examples:{
   heading:'Radiates warmth—from sighing with relief after dodging trouble to heartfelt goodbyes.',
   lead:'**「〜さんに出会[であ]えてよかったです」** (“I’m so glad our paths crossed”) is one of the warmest compliments you can give in Japanese.',
   sentence:{
    label:'Sentence · Relieved to arrive on time',
    ja:'道[みち]が混[こ]んでいましたが、約束[やくそく]の時間[じかん]に==遅[おく]れなくてよかった==です。',
    translation:'Traffic was heavy, so I’m relieved I wasn’t late for our appointment.',
    note:'遅[おく]れない → 遅[おく]れなくて + よかったです (exact negative form!).',
   },
   dialogue:{
    label:'Dialogue · Leaving a community mixer',
    turns:[
     {speaker:'A',ja:'今日[きょう]の交流会[こうりゅうかい]、楽[たの]しかったですね！',translation:'Today’s social event was so much fun!'},
     {speaker:'B',ja:'本当[ほんとう]ですね！最初[さいしょ]は少[すこ]し迷[まよ]いましたが、思[おも]い切[き]って==参加[さんか]してよかった==です。',translation:'It really was! I hesitated at first, so I’m glad I took the leap and joined.'},
    ],
    note:'参加[さんか]してよかったです voices satisfaction over a real choice made.',
   },
   reading:{
    label:'Short reading · Saved by backup handouts',
    ja:'今日[きょう]は大切[たいせつ]な発表[はっぴょう]の日[ひ]でした。会場[かいじょう]のパソコンが急[きゅう]に動[うご]かなくなってあせりましたが、予備[よび]の資料[しりょう]を==印刷[いんさつ]して持[も]って行[い]ってよかった==です。おかげで発表[はっぴょう]が==中止[ちゅうし]にならなくてよかった==とほっとしました。',
    translation:'Today was a big presentation day. I panicked when the hall’s computer suddenly froze, so I was so glad I had printed and brought backup handouts. Thanks to that, I sighed in relief that the talk wasn’t canceled.',
    note:'Combines 持[も]って行[い]ってよかった (positive relief) and 中止[ちゅうし]にならなくてよかった (negative relief).',
   },
   comparison:{
    heading:'Comparison · V-てよかった (Relief) vs V-ばよかった (Regret)',
    columns:[
     {label:'V-て / V-なくてよかった',tone:'mint'},
     {label:'V-ば / V-なければよかった',tone:'sky'},
    ],
    rows:[
     {aspect:'Reality',cells:['**Actually happened** as stated','**Did NOT happen** (counterfactual)']},
     {aspect:'Emotion',cells:['**Relief / gratitude / joy**','**Regret**']},
     {aspect:'Example',ja:true,cells:['日本[にほん]へ==来[き]てよかった==！','もっと早[はや]く==来[く]ればよかった==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Negative is V-なくてよかった, never V-ないでよかった!',
     wrong:'雨[あめ]が降[ふ]らないでよかったです。',
     right:'雨[あめ]が==降[ふ]らなくてよかった==です。',
     reason:'To express relief that something didn’t happen, always use **V-なくてよかった** (`降[ふ]らなくてよかった`), never `ないでよかった`.',
    },
    {
     kind:'boundary',
     badge:'Mixing up 〜てよかった (relief) vs 〜ばよかった (regret)',
     wrong:'テストに落[お]ちてしまった。もっと勉強[べんきょう]してよかった。',
     right:'テストに落[お]ちてしまった。もっと==勉強[べんきょう]すればよかった==。',
     reason:'Because you failed and **regret** not studying harder, use **勉強[べんきょう]すればよかった** (never `してよかった`).',
    },
   ],
  },
  writing:{
   heading:'Share one real thing that made you feel relieved or genuinely glad recently using 〜てよかった / 〜なくてよかった!',
   prompt:'Write 1–2 sentences using V-てよかったです or V-なくてよかったです.',
   starter:'（reason / situation）、（V-て / V-なくて）==よかった==です。',
   aids:[
    {ja:'持[も]って来[き]てよかった',meaning:'glad I brought it'},
    {ja:'参加[さんか]してよかった',meaning:'glad I joined'},
    {ja:'遅[おく]れなくてよかった',meaning:'glad I wasn’t late'},
    {ja:'降[ふ]らなくてよかった',meaning:'glad it didn’t rain'},
    {ja:'会[あ]えてよかった',meaning:'glad I could see you'},
   ],
   placeholder:'Write your relief or gladness sentence here…',
   rubric:[
    'Uses V-てよかった (affirmative) or V-なくてよかった (negative, never ないでよかった).',
    'Refers to a real event you feel relieved about (not counterfactual regret ばよかった).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Relief (+)',value:'V-==てよかった==です',isJa:true},
    {key:'Relief (−)',value:'V-==なくてよかった==です (never ないで!)',isJa:true},
    {key:'Adj / Noun',value:'い→==くて== · な/N + ==でよかった==',isJa:true},
    {key:'Regret twin',value:'V-==ばよかった== (regret)',isJa:true},
   ],
   exceptionTitle:'Negative is always 〜なくてよかった!',
   exceptionBody:'Never write `遅[おく]れないでよかった`—use **遅[おく]れなくてよかった**! And make sure the event really happened (relief), not regret (`ばよかった`).',
   reminder:{ja:'傘[かさ]を==持[も]って来[き]てよかった==です！',translation:'I’m so glad I brought my umbrella!'},
   relatedTitle:'Feelings & evaluation family',
   related:[
    {ja:'〜ばよかった',meaning:'wish I had… (regret)'},
    {ja:'〜といい',meaning:'hope that… (wish)'},
    {ja:'〜おかげで',meaning:'thanks to… (gratitude)'},
   ],
  },
  practiceLead:'Use V-てよかった and V-なくてよかった (never ないでよかった) for relief over real events, and keep it distinct from regret 〜ばよかった.',
 },

 G091:{
  id:'G091',
  strandLabel:'Time, Aspect & Change · Staying As Is (まま)',
  meaning:{
   heading:'Say that a state remains unchanged while another action takes place.',
   lead:'Fell asleep **with the light still on**, ran to work **still without breakfast**, or walked inside **with your shoes still on**? Capture a state left unchanged with ==〜まま==! It often highlights an **unchanged or slightly unusual condition** persisting during another action.',
   visual:{
    mode:'clause-bridge',
    leftLabel:'Clause 1 · Unchanged state (V-た / V-ない / Nの)',
    leftJa:'電気[でんき]をつけ==た==',
    leftSub:'With the light left on',
    bridgeJa:'==まま==',
    bridgeLabel:'“as is / still”',
    rightLabel:'Clause 2 · Another action happens',
    rightJa:'寝[ね]てしまいました。',
    rightSub:'I ended up falling asleep.',
   },
   breakdownTitle:'Sentence breakdown · (V-た / V-ない / Nの) + まま + main action',
   tokens:[
    {ja:'電気[でんき]をつけた',role:'Resultant state (V-た)',literal:'turned on the light'},
    {ja:'==まま==',role:'Left unchanged',literal:'remaining like that',focus:true},
    {ja:'寝[ね]てしまいました',role:'Action occurring',literal:'ended up falling asleep'},
   ],
   contextSignals:['V-たまま (left in that state)','V-ないまま (left undone)','靴[くつ]のまま (with shoes on)','そのままで (leave as is)'],
  },
  formation:{
   heading:'Attach まま to V-た, V-ない, adjectives, or a noun with の.',
   lead:'Four clean links for ==〜まま==: **(1) V-た＋**==まま== for a resulting state (`窓[まど]を==開[あ]けたまま==`, `メガネを==かけたまま==` — never dict V!); **(2) V-ない＋**==まま== for a step left undone (`返事[へんじ]を==しないまま==`); **(3) い-adj / な-adj＋**==な== (`==古[ふる]いまま==`, `==静[しず]かなまま==`); **(4) Noun＋**==の== (`==靴[くつ]のまま==`, `==そのまま==`).',
   chainTitle:'(V-た / V-ない / い / な＋な / N＋の) + まま',
   chainKind:'formula',
   steps:[
    {form:'V-た (result) / V-ない (undone)',label:'つけた · 開[あ]けた · 食[た]べない'},
    {form:'い / な＋==な== / N＋==の==',label:'新[あたら]しい · きれいな · 靴[くつ]の'},
    {form:'==＋ まま==',label:'つけたままで · 靴[くつ]のまま',focus:true},
   ],
   tables:[
    {
     heading:'Connecting 〜まま across word classes',
     headers:['Word class','Pattern','Example sentence','Meaning'],
     rows:[
      {
       cells:['Result verb (+)','==V-た＋まま==','エアコンを==つけたまま==出[で]かけてしまいました。','I accidentally went out with the AC left on.'],
       jaCols:[1,2],
       badge:{text:'Must be V-た!',tone:'mint'},
      },
      {
       cells:['Undone verb (−)','==V-ない＋まま==','朝[あさ]ごはんを==食[た]べないまま==会社[かいしゃ]へ来[き]ました。','I came to work still without having eaten breakfast.'],
       jaCols:[1,2],
       badge:{text:'Left undone',tone:'sky'},
      },
      {
       cells:['Noun (N＋の)','==N＋のまま==','どうぞ、==靴[くつ]のまま==お上[あ]がりください。','Please come right in with your shoes on.'],
       jaCols:[1,2],
       badge:{text:'Needs の!',tone:'sand'},
      },
      {
       cells:['い / な-adjective','い / な＋==なまま==','この町[まち]は十年前[じゅうねんまえ]と==同[おな]じまま==で==静[しず]かなまま==です。','This town remains the same as ten years ago and just as quiet.'],
       jaCols:[1,2],
      },
     ],
    },
   ],
   constraintNote:'**Key rule:** Affirmative verbs before まま **NEVER use dictionary form** (`窓[まど]を開[あ]けるまま` ×) and **NEVER use ている** (`窓[まど]を開[あ]けているまま` ×)—always use **V-た** (`窓[まど]を==開[あ]けたまま==`)!',
   qa:[
    {speaker:'A',ja:'すみません、このいす、片付[かたづ]けましょうか。',translation:'Excuse me, should I put these chairs away?'},
    {speaker:'B',ja:'あ、午後[ごご]も使[つか]うので、==そのまま==にしておいてください。',translation:'Oh, we’ll use them this afternoon too, so please leave them as they are.'},
   ],
  },
  examples:{
   heading:'Everyday essential for appliances left on, eating/wearing things as is, and timeless places.',
   lead:'Master the ultra-handy phrase **そのまま** (“just like that / as is”): shop staff in Japan constantly say `そのままお待[ま]ちください` (“Please wait right there”).',
   sentence:{
    label:'Sentence · Falling asleep with the lights on',
    ja:'昨夜[さくや]、電気[でんき]を==つけたまま==寝[ね]てしまいました。',
    translation:'Last night I fell asleep with the light still on.',
    note:'つける → つけた + まま (light stayed on unchanged).',
   },
   dialogue:{
    label:'Dialogue · Stepping into an exhibition studio',
    turns:[
     {speaker:'A',ja:'すみません、ここで靴[くつ]を脱[ぬ]いだほうがいいですか。',translation:'Excuse me, should I take my shoes off here?'},
     {speaker:'B',ja:'いいえ、==靴[くつ]のまま==入[はい]ってもかまいませんよ。',translation:'No, you’re welcome to come in with your shoes on.'},
    ],
    note:'靴[くつ]のまま (noun + の + まま) is heard constantly in Japan.',
   },
   reading:{
    label:'Short reading · Returning to a childhood village',
    ja:'十年[じゅうねん]ぶりにふるさとの村[むら]へ帰[かえ]りました。駅[えき]の小[ちい]さな建物[たてもの]も、川[かわ]のきれいな景色[けしき]も、==昔[むかし]のまま==でした。本屋[ほんや]さんだけは閉[し]まっていましたが、他[ほか]の店[みせ]はほとんど==変[か]わらないまま==残[のこ]っていて安心[あんしん]しました。',
    translation:'For the first time in ten years, I returned to my hometown village. Both the tiny station building and the lovely river view were just as they used to be. Only the bookstore had closed; nearly all the other shops remained unchanged, which warmed my heart.',
    note:'昔[むかし]のまま (N＋のまま) and 変[か]わらないまま (V-ない＋まま).',
   },
   comparison:{
    heading:'Comparison · V-たまま vs V-ないで vs V-ながら',
    columns:[
     {label:'V-た / V-ないまま',tone:'mint'},
     {label:'V-ないで',tone:'sky'},
     {label:'V-stem＋ながら',tone:'sand'},
    ],
    rows:[
     {aspect:'Focus',cells:['**State remains unchanged** (often accidental / unusual)','Do B **without** doing A','**Two active actions** simultaneously']},
     {aspect:'Example',ja:true,cells:['テレビを==つけたまま==寝[ね]た。','辞書[じしょ]を==使[つか]わないで==読[よ]んだ。','音楽[おんがく]を==聞[き]きながら==歩[ある]く。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Affirmative verbs before まま must be V-た, not dict V!',
     wrong:'かばんに鍵[かぎ]を入[い]れるまま、かばんを忘[わす]れました。',
     right:'かばんに鍵[かぎ]を==入[い]れたまま==、かばんを忘[わす]れました。',
     reason:'To express an unchanged resulting state, always use **V-た** (`入[い]れたまま`), never dictionary form `入[い]れるまま`.',
    },
    {
     kind:'boundary',
     badge:'Nouns require の before まま!',
     wrong:'この果物[くだもの]は皮[かわ]まま食[た]べられますよ。',
     right:'この果物[くだもの]は==皮[かわ]のまま==食[た]べられますよ。',
     reason:'Connect nouns to まま with **の** (`皮[かわ]のまま` = “with the peel still on”).',
    },
   ],
  },
  writing:{
   heading:'Write about accidentally leaving something on—or something that stayed unchanged—using 〜まま!',
   prompt:'Write 1–2 sentences using V-たまま, V-ないまま, or Nのまま.',
   starter:'（V-た / V-ない / Nの）==まま==、（action that took place）。',
   aids:[
    {ja:'電気[でんき]をつけたまま',meaning:'with the light left on'},
    {ja:'窓[まど]を開[あ]けたまま',meaning:'with the window left open'},
    {ja:'食[た]べないまま',meaning:'still without eating'},
    {ja:'靴[くつ]のまま',meaning:'with shoes still on'},
    {ja:'昔[むかし]のまま',meaning:'just like the old days'},
   ],
   placeholder:'Write your unchanged-state 〜まま sentence here…',
   rubric:[
    'Uses V-た (not dictionary form), V-ない, or N＋の before まま.',
    'Shows a state persisting unchanged while another event happens.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Verb (+)',value:'==V-た== + ==まま== (つけたまま · 開[あ]けたまま)',isJa:true},
    {key:'Verb (−)',value:'==V-ない== + ==まま== (食[た]べないまま)',isJa:true},
    {key:'Noun',value:'N + ==のまま== (靴[くつ]のまま · 昔[むかし]のまま)',isJa:true},
    {key:'Key phrase',value:'==そのまま== (leave it as is)',isJa:true},
   ],
   exceptionTitle:'Always V-た, never dict V!',
   exceptionBody:'Never write `開[あ]けるまま` or `開[あ]けているまま`—for a positive state left as is, always use **開[あ]けたまま**.',
   reminder:{ja:'窓[まど]を==開[あ]けたまま==出[で]かけてしまいました。',translation:'I went out leaving the window open.'},
   relatedTitle:'State & aspect family',
   related:[
    {ja:'〜てある',meaning:'intentionally set & remaining so'},
    {ja:'〜ないで',meaning:'without doing'},
    {ja:'〜ながら',meaning:'while doing (2 active verbs)'},
   ],
  },
  practiceLead:'Use V-た (state left as is), V-ない (left undone), or N＋の before まま, and never use dictionary form for affirmative verbs.',
 },
};
