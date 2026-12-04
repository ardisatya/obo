export default {
 G001:{
  id:'G001',
  strandLabel:'Time, Aspect & Change · Abilities & Habits',
  meaning:{
   heading:'Express a change from not being able or not doing something to now doing it.',
   lead:'In N5 you learned changes with adjectives and nouns (**寒[さむ]くなる** = become cold). For **verbs**—whether a new skill you finally gained or a habit that gradually formed—Japanese uses ==ようになる==. The focus is not on conscious effort, but on the **resulting shift in state**.',
   beforeAfter:{
    beforeLabel:'Earlier state',
    beforeText:'前[まえ]は日本語[にほんご]の新聞[しんぶん]が読[よ]めませんでした。',
    beforeIsJapanese:true,
    beforeSub:'Before, I could not read Japanese newspapers.',
    afterLabel:'After the change (ようになる)',
    afterJa:'日本語[にほんご]の新聞[しんぶん]が==読[よ]めるようになりました==。',
    afterSub:'Now I have become able to read Japanese newspapers.',
   },
   breakdownTitle:'Sentence breakdown · 3 clean blocks',
   tokens:[
    {ja:'最近[さいきん]は',role:'Time frame',literal:'lately'},
    {ja:'日本語[にほんご]の新聞[しんぶん]が読[よ]める',role:'New ability (potential V)',literal:'can read Japanese newspapers'},
    {ja:'==ようになりました==',role:'Change marker',literal:'came to be able to',focus:true},
   ],
   contextSignals:['前[まえ]は〜が、今[いま]は〜','最近[さいきん]','ようやく','毎朝[まいあさ]'],
  },
  formation:{
   heading:'Attach ようになる to a plain-form verb.',
   lead:'Use the **potential form** for newly acquired abilities and the **dictionary form** for new habits. The verb before **ように** stays in plain form; politeness and past tense go at the very end on **なる → なりました**.',
   chainTitle:'Transformation · dictionary form to new ability',
   chainKind:'transform',
   steps:[
    {form:'読[よ]む',label:'Dictionary form'},
    {form:'読[よ]める',label:'Potential form'},
    {form:'==読[よ]めるようになる==',label:'Become able to read',focus:true},
   ],
   tables:[
    {
     heading:'Three core uses of 〜ようになる',
     headers:['Type of change','Connection','Example sentence','Meaning'],
     rows:[
      {
       cells:['New ability','Potential V + ==ようになる==','漢字[かんじ]が==書[か]けるようになりました==。','I have become able to write kanji.'],
       jaCols:[2],
       badge:{text:'Ability',tone:'mint'},
      },
      {
       cells:['New habit','Dictionary V + ==ようになる==','毎朝[まいあさ]コーヒーを==飲[の]むようになりました==。','I started drinking coffee every morning.'],
       jaCols:[2],
       badge:{text:'Habit',tone:'neutral'},
      },
      {
       cells:['Stopped doing','V-ない + ようになる / ==V-なくなる==','夜遅[よるおそ]くまで==起[お]きなくなりました==。','I no longer stay up late at night.'],
       jaCols:[2],
       badge:{text:'Stopped',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Key rule:** To say you **stopped or no longer** do something, native speakers overwhelmingly prefer **V-なくなる** (食[た]べなくなる, 飲[の]まなくなる) over V-ないようになる.',
   qa:[
    {speaker:'A',ja:'自転車[じてんしゃ]に==乗[の]れるようになりましたか==。',translation:'Have you become able to ride a bicycle?'},
    {speaker:'B',ja:'はい、毎日[まいにち]練習[れんしゅう]して、やっと==乗[の]れるようになりました==！',translation:'Yes, after practicing every day, I can finally ride one!'},
   ],
  },
  examples:{
   heading:'Used for personal progress, lifestyle shifts, and results of practice.',
   lead:'Notice how speakers often contrast “before” and “now” so the change stands out immediately.',
   sentence:{
    label:'Sentence · Habit shift',
    ja:'最近[さいきん]は、毎朝[まいあさ]パンを==食[た]べるようになりました==。',
    translation:'Lately, I have started eating bread every morning.',
    note:'毎朝[まいあさ] signals that eating bread is no longer a one-off event, but a settled routine.',
   },
   dialogue:{
    label:'Dialogue · Fellow Japanese learners',
    turns:[
     {speaker:'A',ja:'駅[えき]のアナウンス、分[わ]かりましたか。',translation:'Did you understand the station announcement?'},
     {speaker:'B',ja:'はい。最近[さいきん]は、電車[でんしゃ]の行[い]き先[さき]が==聞[き]き取[と]れるようになりました==。',translation:'Yes. Lately I have been able to catch where the train is headed.'},
    ],
    note:'聞[き]き取[と]れる (potential form) highlights the newly gained listening skill.',
   },
   reading:{
    label:'Short reading · Rina’s study note',
    ja:'前[まえ]は、夜[よる]の授業[じゅぎょう]が終[お]わると、すぐに家[いえ]に帰[かえ]っていました。でも、最近[さいきん]は帰[かえ]る前[まえ]に、その日[ひ]に習[なら]ったことをノートに短[みじか]く==書[か]くようになりました==。おかげで、新[あたら]しい言葉[ことば]も少[すこ]しずつ==覚[おぼ]えられるようになりました==。',
    translation:'Before, I went straight home as soon as evening class ended. Lately, though, I have started jotting down a brief note of what I learned before going home. Thanks to that, I have also gradually become able to remember new words.',
    note:'The second sentence uses dictionary form (new habit); the third uses potential form (new ability).',
   },
   comparison:{
    heading:'Comparison · 〜ようになる vs 〜ようにする',
    columns:[
     {label:'〜ようになる',tone:'mint'},
     {label:'〜ようにする',tone:'sky'},
    ],
    rows:[
     {aspect:'Core focus',cells:['**Resulting change** (natural shift / achieved state)','**Conscious effort** (making a point of doing something)']},
     {aspect:'Verb before ように',cells:['Potential / dictionary (ability or habit shift)','Controllable action verb (V-辞書形[じしょけい] / V-ない)']},
     {aspect:'Example',ja:true,cells:['毎朝[まいあさ]==走[はし]るようになりました==。','毎朝[まいあさ]==走[はし]るようにしています==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Wrong verb form before ように',
     wrong:'日本語[にほんご]を話[はな]しますようになりました。',
     right:'日本語[にほんご]が==話[はな]せるようになりました==。',
     reason:'The verb before ように must be **plain form** (and potential form for abilities), never polite ます form.',
    },
    {
     kind:'boundary',
     badge:'Not for one-time events',
     wrong:'昨日[きのう]、初[はじ]めてすしを食[た]べるようになりました。',
     right:'昨日[きのう]、初[はじ]めてすしを==食[た]べました==。',
     reason:'To simply report a single completed action, use plain past tense. ようになる requires a shift in ability or ongoing habit.',
    },
   ],
  },
  writing:{
   heading:'Describe one way you have progressed since starting Japanese.',
   prompt:'Compare how things were before and now in 1–2 sentences—either a new skill or a new study habit.',
   starter:'前[まえ]は（earlier state）でしたが、今[いま]は（potential / dictionary V）==ようになりました==。',
   aids:[
    {ja:'前[まえ]は',meaning:'before'},
    {ja:'最近[さいきん]は',meaning:'lately'},
    {ja:'読[よ]める',meaning:'can read'},
    {ja:'聞[き]き取[と]れる',meaning:'can catch (spoken audio)'},
    {ja:'毎日[まいにち]勉強[べんきょう]する',meaning:'study every day'},
   ],
   placeholder:'Write your progress sentence here…',
   rubric:[
    'The verb before ように is in plain form (potential for ability, dictionary form for habit).',
    'Shows a real shift from “before” to “now” rather than a single one-off event.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Ability',value:'Potential V + ==ようになる==',isJa:true},
    {key:'Habit',value:'Dictionary V + ==ようになる==',isJa:true},
    {key:'Stopped',value:'==V-なくなる== (more natural)'},
    {key:'Register',value:'Spoken & Written'},
   ],
   exceptionTitle:'Do not confuse with ようにする',
   exceptionBody:'**ようになる** = change that has taken hold; **ようにする** = deliberate effort you keep making.',
   reminder:{ja:'日本語[にほんご]が少[すこ]し==話[はな]せるようになりました==。',translation:'I have become able to speak a little Japanese.'},
   relatedTitle:'Related change patterns',
   related:[
    {ja:'〜ようにする',meaning:'make an effort to'},
    {ja:'〜くなる / になる',meaning:'adj / noun change'},
    {ja:'〜なくなる',meaning:'no longer do'},
   ],
  },
  practiceLead:'Watch the verb form before ように (potential for ability, dictionary for habit) and separate achieved change from deliberate effort (〜ようにする).',
 },

 G002:{
  id:'G002',
  strandLabel:'Ability, Plans & Intentions · Conscious Effort',
  meaning:{
   heading:'Express a deliberate effort to do or avoid something regularly.',
   lead:'Want to say **“I make a point of sleeping before eleven”** or **“I try not to drink soda”**? Use ==〜ようにする==! Unlike ようになる, which reports a resulting change, **ようにする** highlights **active, conscious effort**—and ==〜ようにしています== is the go-to form for an ongoing daily habit you keep working at.',
   beforeAfter:{
    beforeLabel:'Plain statement of habit',
    beforeText:'毎朝[まいあさ]、水[みず]を持[も]って行[い]きます。',
    beforeIsJapanese:true,
    beforeSub:'Every morning I bring water.',
    afterLabel:'Ongoing conscious effort (ようにしています)',
    afterJa:'毎朝[まいあさ]、水[みず]を==持[も]って行[い]くようにしています==。',
    afterSub:'Every morning I make a point of bringing water.',
   },
   breakdownTitle:'Sentence breakdown · target action + ようにしています',
   tokens:[
    {ja:'毎朝[まいあさ]',role:'Routine',literal:'every morning'},
    {ja:'水[みず]を持[も]って行[い]く',role:'Action kept up (dictionary V)',literal:'bring water'},
    {ja:'==ようにしています==',role:'Ongoing effort',literal:'make a point of',focus:true},
   ],
   contextSignals:['毎日[まいにち] / 毎朝[まいあさ]','健康[けんこう]のために','忘[わす]れないように','〜ないようにしている'],
  },
  formation:{
   heading:'Attach plain dictionary form or ない-form to ようにする.',
   lead:'For something you **try to do**, use **dictionary V + ようにする**. For something you **try to avoid**, use **V-ない + ようにする**. Then conjugate **する** at the end: **します** (starting to commit), **しています** (ongoing routine effort), or **してください** (gentle reminder).',
   chainTitle:'Choosing the right ending for ようにする',
   chainKind:'transform',
   steps:[
    {form:'V 辞書形[じしょけい] / ない形[けい]',label:'持[も]って行[い]く · 遅[おく]れない'},
    {form:'＋ ように',label:'持[も]って行[い]くように'},
    {form:'==する / しています==',label:'Commit / ongoing effort',focus:true},
   ],
   tables:[
    {
     heading:'Four key variations of 〜ようにする',
     headers:['Purpose','Pattern','Example sentence','Meaning'],
     rows:[
      {
       cells:['Ongoing effort','Dictionary V + ==ようにしています==','毎日[まいにち]野菜[やさい]を==食[た]べるようにしています==。','I make sure to eat vegetables every day.'],
       jaCols:[2],
       badge:{text:'Most common',tone:'mint'},
      },
      {
       cells:['Avoiding a habit','V-ない + ==ようにしています==','夜[よる]スマホを==見[み]ないようにしています==。','I try not to look at my phone at night.'],
       jaCols:[2],
       badge:{text:'Negative',tone:'sand'},
      },
      {
       cells:['New commitment','Dictionary V + ==ようにします==','明日[あした]から早[はや]く==起[お]きるようにします==。','Starting tomorrow I will try to wake up early.'],
       jaCols:[2],
      },
      {
       cells:['Polite reminder','V + ==ようにしてください==','忘[わす]れ物[もの]を==しないようにしてください==。','Please try not to leave anything behind.'],
       jaCols:[2],
      },
     ],
    },
   ],
   constraintNote:'**Key rule:** The verb before **ようにする** must be a **controllable action** (eat, sleep, check, wake up). Do not pair it with non-volitional or potential verbs like 分[わ]かる or 晴[は]れる.',
   qa:[
    {speaker:'A',ja:'健康[けんこう]のために何[なに]かしていますか。',translation:'Do you do anything for your health?'},
    {speaker:'B',ja:'エレベーターを使[つか]わず、階段[かいだん]で==上[あ]がるようにしています==。',translation:'I make a point of taking the stairs instead of the elevator.'},
   ],
  },
  examples:{
   heading:'Ideal for healthy habits, study resolutions, and gentle reminders.',
   lead:'Notice the contrast between **ようにします** (resolving from now on) and **ようにしています** (an effort already maintained regularly).',
   sentence:{
    label:'Sentence · Daily habit effort',
    ja:'毎朝[まいあさ]、水[みず]を==持[も]って行[い]くようにしています==。',
    translation:'Every morning I make a point of bringing water with me.',
    note:'ようにしています emphasizes an ongoing conscious effort rather than a one-time event.',
   },
   dialogue:{
    label:'Dialogue · Chatting about sleep habits',
    turns:[
     {speaker:'A',ja:'最近[さいきん]、よく眠[ねむ]れていますか。',translation:'Have you been sleeping well lately?'},
     {speaker:'B',ja:'はい。寝[ね]る前[まえ]はコーヒーを==飲[の]まないようにしています==。',translation:'Yes. I try not to drink coffee before bed.'},
    ],
    note:'Plain ない-form (飲[の]まない) + ようにしています expresses deliberately avoiding an action.',
   },
   reading:{
    label:'Short reading · Rina’s work resolution',
    ja:'先月[せんげつ]、仕事[しごと]で大切[たいせつ]なメールを忘[わす]れてしまいました。それから、朝[あさ]会社[かいしゃ]に着[つ]いたら、まずメモを==確認[かくにん]するようにしています==。また、急[いそ]いでいるときも確認[かくにん]を==省[はぶ]かないようにします==。',
    translation:'Last month I forgot to answer an important work email. Since then, as soon as I arrive at the office each morning I make sure to check my notes first. Also, even when I am in a rush, I will try not to skip double-checking.',
    note:'確認[かくにん]するようにしています = effort already maintained; 省[はぶ]かないようにします = resolution going forward.',
   },
   comparison:{
    heading:'Comparison · 〜ようにしています vs 〜ようになりました vs 〜ことにしています',
    columns:[
     {label:'〜ようにしています',tone:'mint'},
     {label:'〜ようになりました',tone:'sky'},
     {label:'〜ことにしています',tone:'sand'},
    ],
    rows:[
     {aspect:'Core nuance',cells:['**Conscious effort** (trying your best)','**Achieved change** (before → now)','**Personal rule** decided firmly']},
     {aspect:'If skipped once',cells:['Natural—it is an **effort**','Not applicable (reports outcome)','Feels like breaking your own rule']},
     {aspect:'Example',ja:true,cells:['六時[ろくじ]に==起[お]きるようにしています==。','六時[ろくじ]に==起[お]きるようになりました==。','六時[ろくじ]に==起[お]きることにしています==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Never use ません before ように',
     wrong:'夜[よる]おそくに食[た]べませんようにしています。',
     right:'夜[よる]おそくに==食[た]べないようにしています==。',
     reason:'Negative verbs before ように must use **plain ない-form** (食[た]べない), never polite ません.',
    },
    {
     kind:'boundary',
     badge:'Confusing effort with achieved change (ようになる)',
     wrong:'練習[れんしゅう]して、泳[およ]げるようにしました。',
     right:'練習[れんしゅう]して、==泳[およ]げるようになりました==。',
     reason:'To report a new ability gained through practice, use **ようになりました**. Use ようにする for controllable actions you deliberately keep up.',
    },
   ],
  },
  writing:{
   heading:'Write one good habit you are actively trying to keep up.',
   prompt:'Share 1–2 things you make an effort to do—or avoid doing—in your daily life or study routine.',
   starter:'健康[けんこう]のために、（dictionary V / V-ない）==ようにしています==。',
   aids:[
    {ja:'毎日[まいにち]',meaning:'every day'},
    {ja:'早[はや]く寝[ね]る',meaning:'go to bed early'},
    {ja:'遅[おく]れない',meaning:'not be late'},
    {ja:'運動[うんどう]する',meaning:'exercise'},
    {ja:'忘[わす]れない',meaning:'not forget'},
   ],
   placeholder:'Write about your ongoing effort here…',
   rubric:[
    'Uses plain dictionary form or plain ない-form before ように (never ます/ません).',
    'Uses ようにしています for an ongoing effort or ようにします for a fresh commitment.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Try to do',value:'Dictionary V + ==ようにする==',isJa:true},
    {key:'Try not to',value:'V-ない + ==ようにする==',isJa:true},
    {key:'Ongoing',value:'V + ==ようにしています==',isJa:true},
    {key:'Register',value:'Spoken & Written'},
   ],
   exceptionTitle:'Contrast with ようになる',
   exceptionBody:'**ようにする** = conscious effort (works with V-ない); **ようになる** = resulting shift in ability or habit.',
   reminder:{ja:'毎晩[まいばん]、日本語[にほんご]を==勉強[べんきょう]するようにしています==。',translation:'Every night I make a point of studying Japanese.'},
   relatedTitle:'Related habit & intention patterns',
   related:[
    {ja:'〜ようになる',meaning:'achieved change'},
    {ja:'〜ことにしている',meaning:'firm personal rule'},
    {ja:'〜ように',meaning:'so that (purpose)'},
   ],
  },
  practiceLead:'Keep the verb before ように in plain form (dictionary or ない), and separate conscious effort (ようにする / ようにしています) from achieved change (ようになる).',
 },

 G003:{
  id:'G003',
  strandLabel:'Time, Aspect & Change · Starting an Activity (始める)',
  meaning:{
   heading:'State that an activity or event starts taking place.',
   lead:'Want to say **“I started studying Japanese last month”** or **“It started to rain”**? Attach ==始[はじ]める== right onto the **ます-stem** of your main verb! Together they form a single compound verb focused on the **starting point of a process**.',
   beforeAfter:{
    beforeLabel:'Simple action',
    beforeText:'日本語[にほんご]を勉強[べんきょう]します。',
    beforeIsJapanese:true,
    beforeSub:'I study Japanese.',
    afterLabel:'Highlighting the start (V-stem + 始める)',
    afterJa:'先月[せんげつ]から日本語[にほんご]を==勉強[べんきょう]し始[はじ]めました==。',
    afterSub:'I started studying Japanese last month.',
   },
   breakdownTitle:'Sentence breakdown · V ます-stem + 始める',
   tokens:[
    {ja:'先月[せんげつ]から',role:'Starting point',literal:'since last month'},
    {ja:'日本語[にほんご]を勉強[べんきょう]し',role:'ます-stem (drop ます)',literal:'study Japanese'},
    {ja:'==始[はじ]めました==',role:'Start marker',literal:'started',focus:true},
   ],
   contextSignals:['〜から (since)','そろそろ (soon)','さっき (just now)','〜時[じ]ごろ'],
  },
  formation:{
   heading:'Drop ます from the main verb, then attach 始[はじ]める.',
   lead:'It works just like **V-たい** from N5! Take the **ます-stem** (読[よ]みます → 読[よ]み) and attach ==始[はじ]める==. Because 始[はじ]める is a Group 2 verb, put all tense, negation, and politeness at the very end (**始[はじ]めます・始[はじ]めました・始[はじ]めない**).',
   chainTitle:'Building the compound verb V-stem + 始める',
   chainKind:'transform',
   steps:[
    {form:'V ます',label:'読[よ]みます · 食[た]べます · 勉強[べんきょう]します'},
    {form:'Drop ます',label:'読[よ]み · 食[た]べ · 勉強[べんきょう]し'},
    {form:'==＋ 始[はじ]める==',label:'読[よ]み始[はじ]める · 食[た]べ始[はじ]める',focus:true},
   ],
   tables:[
    {
     heading:'Examples across verb groups',
     headers:['Group','ます-form','Stem + 始[はじ]める (polite past)','Meaning'],
     rows:[
      {
       cells:['Group 1','読[よ]みます / 降[ふ]ります','==読[よ]み始[はじ]めました== / ==降[ふ]り始[はじ]めました==','started reading / started raining'],
       jaCols:[1,2],
      },
      {
       cells:['Group 2','食[た]べます / 見[み]ます','==食[た]べ始[はじ]めました== / ==見[み]始[はじ]めました==','started eating / started watching'],
       jaCols:[1,2],
      },
      {
       cells:['Group 3','勉強[べんきょう]します','==勉強[べんきょう]し始[はじ]めました==','started studying'],
       jaCols:[1,2],
       badge:{text:'する → し',tone:'mint'},
      },
     ],
    },
   ],
   constraintNote:'**Key rule:** **〜始[はじ]める** pairs with actions that **have duration** (reading, walking, raining). Instantaneous events without duration like “arrive” or “get married” do not normally take 始[はじ]める.',
   qa:[
    {speaker:'A',ja:'いつからギターを==弾[ひ]き始[はじ]めましたか==。',translation:'When did you start playing the guitar?'},
    {speaker:'B',ja:'大学生[だいがくせい]になってから==弾[ひ]き始[はじ]めました==。',translation:'I started playing after I became a university student.'},
   ],
  },
  examples:{
   heading:'Used for starting habits, tasks, and natural events smoothly.',
   lead:'Notice that **〜始[はじ]める** is **neutral**—it fits both planned activities and gradual natural changes.',
   sentence:{
    label:'Sentence · Starting a study routine',
    ja:'先月[せんげつ]から、日本語[にほんご]を==勉強[べんきょう]し始[はじ]めました==。',
    translation:'I started studying Japanese last month.',
    note:'勉強[べんきょう]します → 勉強[べんきょう]し + 始[はじ]めました.',
   },
   dialogue:{
    label:'Dialogue · Looking out the window',
    turns:[
     {speaker:'A',ja:'あ、外[そと]、雨[あめ]が==降[ふ]り始[はじ]めました==よ。',translation:'Oh, it has started raining outside.'},
     {speaker:'B',ja:'本当[ほんとう]だ。洗濯物[せんたくもの]を取[と]り込[こ]みましょう。',translation:'You’re right. Let’s bring the laundry in.'},
    ],
    note:'降[ふ]り始[はじ]めました reports the start of rain neutrally without implying shock.',
   },
   reading:{
    label:'Short reading · Kicking off a team project',
    ja:'午前[ごぜん]九時[くじ]に会議[かいぎ]が終[お]わったので、みんなすぐ資料[しりょう]を==作[つく]り始[はじ]めました==。最初[さいしょ]は少[すこ]し大変[たいへん]でしたが、午後[ごご]には順調[じゅんちょう]に進[すす]み始[はじ]めて、安心[あんしん]しました。',
    translation:'Once the meeting ended at nine in the morning, everyone immediately started putting the materials together. It was a little tough at first, but by the afternoon things began moving smoothly and I felt relieved.',
    note:'作[つく]り始[はじ]めました (intentional action) and 進[すす]み始[はじ]めて (gradual progress) both fit 始[はじ]める.',
   },
   comparison:{
    heading:'Quick Choice Map · 4 Compound Phase Verbs (Unit 01)',
    columns:[
     {label:'〜始[はじ]める',tone:'mint'},
     {label:'〜続[つづ]ける',tone:'sky'},
     {label:'〜終[お]わる',tone:'neutral'},
     {label:'〜出[だ]す',tone:'sand'},
    ],
    rows:[
     {aspect:'Phase',cells:['**Start** (neutral / gradual)','**Continue**','**Finish completely**','**Start suddenly** / unexpectedly']},
     {aspect:'Works for plans?',cells:['**Yes** (natural)','**Yes**','**Yes**','**No** (sounds involuntary)']},
     {aspect:'Example',ja:true,cells:['雨[あめ]が==降[ふ]り始[はじ]めた==。','雨[あめ]が==降[ふ]り続[つづ]けた==。','雨[あめ]が==降[ふ]り終[お]わった==。','雨[あめ]が==降[ふ]り出[だ]した==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Do not attach 始める to dictionary form',
     wrong:'昨日[きのう]、新[あたら]しい本[ほん]を読[よ]む始[はじ]めました。',
     right:'昨日[きのう]、新[あたら]しい本[ほん]を==読[よ]み始[はじ]めました==。',
     reason:'始[はじ]める always attaches to the **ます-stem** (読[よ]み), never the dictionary form 読[よ]む.',
    },
    {
     kind:'boundary',
     badge:'Do not leave ます in the middle',
     wrong:'十時[じゅうじ]から会議[かいぎ]の資料[しりょう]を作[つく]ります始[はじ]めました。',
     right:'十時[じゅうじ]から会議[かいぎ]の資料[しりょう]を==作[つく]り始[はじ]めました==。',
     reason:'Drop ます from the first verb; mark politeness once at the end (**始[はじ]めました**).',
    },
   ],
  },
  writing:{
   heading:'Share one activity you recently started.',
   prompt:'Write 1–2 sentences using V-stem + 始[はじ]めました about a hobby, book, or project you began.',
   starter:'（time）から、（object）を（V-stem）==始[はじ]めました==。',
   aids:[
    {ja:'先月[せんげつ]から',meaning:'since last month'},
    {ja:'読[よ]み始[はじ]める',meaning:'start reading'},
    {ja:'勉強[べんきょう]し始[はじ]める',meaning:'start studying'},
    {ja:'作[つく]り始[はじ]める',meaning:'start making'},
   ],
   placeholder:'Write about something you recently started…',
   rubric:[
    'Uses the ます-stem (without ます) before 始[はじ]める.',
    'Places polite and past endings on 始[はじ]めました at the end.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pattern',value:'V (ます-stem) + ==始[はじ]める==',isJa:true},
    {key:'Polite past',value:'V-stem + ==始[はじ]めました==',isJa:true},
    {key:'Nuance',value:'Start (neutral / gradual)'},
    {key:'Register',value:'Spoken & Written'},
   ],
   exceptionTitle:'Contrast with 〜出す',
   exceptionBody:'**〜始[はじ]める** is neutral (works for plans and gradual starts); **〜出[だ]す** emphasizes a **sudden / unexpected** start.',
   reminder:{ja:'先週[せんしゅう]から新[あたら]しい小説[しょうせつ]を==読[よ]み始[はじ]めました==。',translation:'I started reading a new novel last week.'},
   relatedTitle:'Phase verb family',
   related:[
    {ja:'〜続[つづ]ける',meaning:'continue doing'},
    {ja:'〜終[お]わる',meaning:'finish completely'},
    {ja:'〜出[だ]す',meaning:'suddenly start'},
   ],
  },
  practiceLead:'Take the ます-stem before 始[はじ]める and distinguish a neutral start from a sudden burst (〜出[だ]す).',
 },

 G004:{
  id:'G004',
  strandLabel:'Time, Aspect & Change · Continuing an Activity (続ける)',
  meaning:{
   heading:'Express that an activity or event keeps going without stopping.',
   lead:'Want to highlight that rain **kept falling for three hours** or that you **have kept studying without quitting since last year**? Attach ==続[つづ]ける== to the **ます-stem**! It works for both non-stop stretches and long-term habits maintained consistently.',
   beforeAfter:{
    beforeLabel:'Simple report',
    beforeText:'雨[あめ]が降[ふ]りました。',
    beforeIsJapanese:true,
    beforeSub:'It rained.',
    afterLabel:'Highlighting continuation (V-stem + 続ける)',
    afterJa:'雨[あめ]が三時間[さんじかん]==降[ふ]り続[つづ]けました==。',
    afterSub:'It kept raining for three straight hours.',
   },
   breakdownTitle:'Sentence breakdown · duration + V ます-stem + 続ける',
   tokens:[
    {ja:'雨[あめ]が',role:'Subject',literal:'rain'},
    {ja:'三時間[さんじかん]降[ふ]り',role:'Duration + ます-stem',literal:'fall for 3 hours'},
    {ja:'==続[つづ]けました==',role:'Continuation marker',literal:'kept on',focus:true},
   ],
   contextSignals:['ずっと (continuously)','三時間[さんじかん] (duration)','去年[きょねん]から','〜続[つづ]けている'],
  },
  formation:{
   heading:'Drop ます from the main verb, then attach 続[つづ]ける.',
   lead:'Use **〜続[つづ]けました** for a stretch that has already ended (e.g., walking for two hours yesterday), and **〜続[つづ]けています** for an activity that **is still continuing right up to now**.',
   chainTitle:'Building V-stem + 続ける',
   chainKind:'transform',
   steps:[
    {form:'V ます',label:'歩[ある]きます · 働[はたら]きます · 練習[れんしゅう]します'},
    {form:'Drop ます',label:'歩[ある]き · 働[はたら]き · 練習[れんしゅう]し'},
    {form:'==＋ 続[つづ]ける==',label:'歩[ある]き続[つづ]ける · 練習[れんしゅう]し続[つづ]ける',focus:true},
   ],
   tables:[
    {
     heading:'Choosing the right tense for 〜続[つづ]ける',
     headers:['Situation','Pattern','Example sentence','Meaning'],
     rows:[
      {
       cells:['Still ongoing now','V-stem + ==続[つづ]けています==','去年[きょねん]から日記[にっき]を==書[か]き続[つづ]けています==。','I have kept writing a diary since last year.'],
       jaCols:[2],
       badge:{text:'Still ongoing',tone:'mint'},
      },
      {
       cells:['Continued in the past','V-stem + ==続[つづ]けました==','二時間[にじかん]ずっと==歩[ある]き続[つづ]けました==。','I kept walking for two solid hours.'],
       jaCols:[2],
      },
      {
       cells:['Wish to keep going','V-stem + ==続[つづ]けたいです==','これからも日本語[にほんご]を==勉強[べんきょう]し続[つづ]けたいです==。','I want to keep studying Japanese going forward too.'],
       jaCols:[2],
      },
     ],
    },
   ],
   constraintNote:'**Key rule:** Read time clues together with the verb ending! **去年[きょねん]から〜続[つづ]けています** places the start last year and shows the activity is **still going on today**.',
   qa:[
    {speaker:'A',ja:'どのくらいジョギングを==続[つづ]けていますか==。',translation:'How long have you kept up jogging?'},
    {speaker:'B',ja:'三年前[さんねんまえ]から毎週末[まいしゅうまつ]==走[はし]り続[つづ]けています==。',translation:'I have kept running every weekend since three years ago.'},
   ],
  },
  examples:{
   heading:'Captures persistence, prolonged weather, and ongoing trends.',
   lead:'Compare a single unbroken stretch (three hours of rain) with a repeated habit kept up over years (writing a blog every week).',
   sentence:{
    label:'Sentence · Prolonged weather',
    ja:'雨[あめ]が三時間[さんじかん]==降[ふ]り続[つづ]けました==。',
    translation:'It kept raining for three hours.',
    note:'降[ふ]ります → 降[ふ]り + 続[つづ]けました; highlights rain that did not let up.',
   },
   dialogue:{
    label:'Dialogue · Catching up on hobbies',
    turns:[
     {speaker:'A',ja:'ブログ、まだ==書[か]き続[つづ]けていますか==。',translation:'Are you still keeping up your blog?'},
     {speaker:'B',ja:'はい、忙[いそが]しいですが週[しゅう]に一回[いっかい]は==書[か]き続[つづ]けています==。',translation:'Yes, even when busy I keep writing at least once a week.'},
    ],
    note:'書[か]き続[つづ]けています highlights a consistent habit that has never stopped.',
   },
   reading:{
    label:'Short reading · Cold snap in the city',
    ja:'今週[こんしゅう]は月曜日[げつようび]からずっと雪[ゆき]が==降[ふ]り続[つづ]けています==。道[みち]がすべりやすいので、毎日[まいにち]気[き]をつけて歩[ある]いています。天気予報[てんきよほう]によると、明日[あした]の朝[あさ]まで==降[ふ]り続[つづ]ける==そうです。',
    translation:'This week it has kept snowing continuously since Monday. Because the roads are slippery, I walk carefully every day. According to the forecast, it will keep snowing until tomorrow morning.',
    note:'降[ふ]り続[つづ]けています (still ongoing now) followed by 降[ふ]り続[つづ]ける (continuing through tomorrow).',
   },
   comparison:{
    heading:'Comparison · V-ている vs V-stem + 続[つづ]けている',
    columns:[
     {label:'V-ている',tone:'sky'},
     {label:'V-stem + 続[つづ]けている',tone:'mint'},
    ],
    rows:[
     {aspect:'Core focus',cells:['Simply **in progress** right now','Emphasizes **non-stop persistence / duration**']},
     {aspect:'Weight of effort/time',cells:['Neutral','Strong sense of long stretch or consistency']},
     {aspect:'Example',ja:true,cells:['雨[あめ]が==降[ふ]っています==。','朝[あさ]から雨[あめ]が==降[ふ]り続[つづ]けています==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Wrong stem before 続ける',
     wrong:'二時間[にじかん]ずっと歩[ある]く続[つづ]けました。',
     right:'二時間[にじかん]ずっと==歩[ある]き続[つづ]けました==。',
     reason:'続[つづ]ける must attach to the **ます-stem** (歩[ある]き), never the dictionary form 歩[ある]く.',
    },
    {
     kind:'boundary',
     badge:'Avoid pairing with instantaneous verbs',
     wrong:'その店[みせ]は毎日[まいにち]開[あ]き続[つづ]けています。',
     right:'その店[みせ]は毎日[まいにち]==営業[えいぎょう]し続[つづ]けています==。',
     reason:'Use an ongoing action or process verb (such as 働[はたら]く, 降[ふ]る, 営業[えいぎょう]する) before 続[つづ]ける.',
    },
   ],
  },
  writing:{
   heading:'Share something you have consistently kept doing.',
   prompt:'Write 1–2 sentences with V-stem + 続[つづ]けています about a study routine, sport, or hobby you have stuck with.',
   starter:'（time）から、ずっと（object）を（V-stem）==続[つづ]けています==。',
   aids:[
    {ja:'去年[きょねん]から',meaning:'since last year'},
    {ja:'ずっと',meaning:'continuously'},
    {ja:'勉強[べんきょう]し続[つづ]ける',meaning:'keep studying'},
    {ja:'練習[れんしゅう]し続[つづ]ける',meaning:'keep practicing'},
    {ja:'書[か]き続[つづ]ける',meaning:'keep writing'},
   ],
   placeholder:'Write about something you have kept up…',
   rubric:[
    'Uses the ます-stem before 続[つづ]ける.',
    'Matches 続[つづ]けています (still ongoing) or 続[つづ]けました (ended past stretch) to the timeframe.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pattern',value:'V (ます-stem) + ==続[つづ]ける==',isJa:true},
    {key:'Ongoing',value:'V-stem + ==続[つづ]けています==',isJa:true},
    {key:'Past stretch',value:'V-stem + ==続[つづ]けました==',isJa:true},
    {key:'Register',value:'Spoken & Written'},
   ],
   exceptionTitle:'Watch the ending tense',
   exceptionBody:'For a habit **still continuing today**, use **〜続[つづ]けています** rather than plain past 〜続[つづ]けました.',
   reminder:{ja:'三年前[さんねんまえ]から日本語[にほんご]を==勉強[べんきょう]し続[つづ]けています==。',translation:'I have kept studying Japanese since three years ago.'},
   relatedTitle:'Phase verb family',
   related:[
    {ja:'〜始[はじ]める',meaning:'start doing'},
    {ja:'〜終[お]わる',meaning:'finish completely'},
    {ja:'〜出[だ]す',meaning:'suddenly start'},
   ],
  },
  practiceLead:'Use the ます-stem before 続[つづ]ける and match 続[つづ]けています vs 続[つづ]けました to the timeframe in the sentence.',
 },

 G005:{
  id:'G005',
  strandLabel:'Time, Aspect & Change · Finishing Completely (終わる)',
  meaning:{
   heading:'State that an activity has been carried through to completion.',
   lead:'Want to say **“I finished writing the report”** or **“After we finish eating, let’s head out”**? Attach ==終[お]わる== to the **ます-stem**! It stresses that the task reached **its actual finish**, rather than simply stopping partway through.',
   beforeAfter:{
    beforeLabel:'Simple past action',
    beforeText:'レポートを書[か]きました。',
    beforeIsJapanese:true,
    beforeSub:'I wrote a report.',
    afterLabel:'Emphasizing completion (V-stem + 終わる)',
    afterJa:'午後[ごご]五時[ごじ]にレポートを==書[か]き終[お]わりました==。',
    afterSub:'I finished writing the report at five in the afternoon.',
   },
   breakdownTitle:'Sentence breakdown · completed object + V ます-stem + 終わる',
   tokens:[
    {ja:'午後[ごご]五時[ごじ]に',role:'Completion time',literal:'at 5 p.m.'},
    {ja:'レポートを書[か]き',role:'Action + object (ます-stem)',literal:'write the report'},
    {ja:'==終[お]わりました==',role:'Completion marker',literal:'finished',focus:true},
   ],
   contextSignals:['やっと (finally)','もう (already)','〜終[お]わったら (once finished)','全部[ぜんぶ] (all of it)'],
  },
  formation:{
   heading:'Drop ます from the main verb, then attach 終[お]わる.',
   lead:'Watch the verb group: **終[お]わる** is a **Group 1 verb**, so its polite form is **終[お]わります**, plain past is **終[お]わった**, and combined with たら it becomes ==〜終[お]わったら== (“once you finish…”).',
   chainTitle:'Building V-stem + 終わる',
   chainKind:'transform',
   steps:[
    {form:'V ます',label:'書[か]きます · 読[よ]みます · 食[た]べます'},
    {form:'Drop ます',label:'書[か]き · 読[よ]み · 食[た]べ'},
    {form:'==＋ 終[お]わる==',label:'書[か]き終[お]わる · 読[よ]み終[お]わる',focus:true},
   ],
   tables:[
    {
     heading:'Most useful forms of 〜終[お]わる',
     headers:['Form','Example sentence','Meaning'],
     rows:[
      {
       cells:['Polite past','やっと本[ほん]を==読[よ]み終[お]わりました==。','I finally finished reading the book.'],
       jaCols:[1],
       badge:{text:'Most common',tone:'mint'},
      },
      {
       cells:['Sequence (〜終[お]わったら)','==食[た]べ終[お]わったら==、お皿[さら]を洗[あら]います。','Once I finish eating, I will wash the dishes.'],
       jaCols:[1],
      },
      {
       cells:['Not finished yet','まだレポートを==書[か]き終[お]わっていません==。','I have not finished writing the report yet.'],
       jaCols:[1],
       badge:{text:'Negative',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Key rule:** **〜終[お]わる** means finishing **all the way to the end** (one chapter, one meal, one report). If you stop halfway before finishing, use **やめる** (“quit / stop”), not 終[お]わる.',
   qa:[
    {speaker:'A',ja:'その小説[しょうせつ]、もう==読[よ]み終[お]わりましたか==。',translation:'Have you finished reading that novel yet?'},
    {speaker:'B',ja:'はい、昨日[きのう]の夜[よる]==読[よ]み終[お]わりました==。とても面白[おもしろ]かったです。',translation:'Yes, I finished it last night. It was really good!'},
   ],
  },
  examples:{
   heading:'Great for reporting completed tasks and chaining what comes next.',
   lead:'Notice how the object before the verb defines the exact scope of what is completed (one chapter, all emails, an entire book).',
   sentence:{
    label:'Sentence · Task finished on time',
    ja:'午後[ごご]五時[ごじ]にレポートを==書[か]き終[お]わりました==。',
    translation:'I finished writing the report at five in the afternoon.',
    note:'書[か]きます → 書[か]き + 終[お]わりました.',
   },
   dialogue:{
    label:'Dialogue · At the office',
    turns:[
     {speaker:'A',ja:'メールの返信[へんしん]、もう==書[か]き終[お]わりましたか==。',translation:'Have you finished writing the email replies?'},
     {speaker:'B',ja:'あと一通[いっつう]だけです。五分[ごふん]で==書[か]き終[お]わります==。',translation:'Just one more left. I will finish writing them in five minutes.'},
    ],
    note:'Non-past 書[か]き終[お]わります states when the task will wrap up.',
   },
   reading:{
    label:'Short reading · Productive Saturday morning',
    ja:'土曜日[どようび]の朝[あさ]、まず部屋[へや]の掃除[そうじ]をしました。掃除[そうじ]を==し終[お]わってから==、図書館[としょかん]で借[か]りた本[ほん]を最後[さいご]まで==読[よ]み終[お]わりました==。やるべきことが全部[ぜんぶ]片付[かたづ]いて、すっきりしました。',
    translation:'On Saturday morning, I cleaned my room first. After finishing the cleaning, I finished reading the library book all the way to the end. Getting everything on my list done felt refreshing.',
    note:'し終[お]わってから links the completed first task to the next activity.',
   },
   comparison:{
    heading:'Comparison · V-stem + 終[お]わる vs V-てしまう (completion)',
    columns:[
     {label:'V-stem + 終[お]わる',tone:'mint'},
     {label:'V-てしまう (completion)',tone:'sky'},
    ],
    rows:[
     {aspect:'Core nuance',cells:['**Objective & neutral**: reached the end of the task','**Emphatic completion**: completely done / relieved']},
     {aspect:'Works for “not finished yet”?',cells:['**Yes** (まだ〜終[お]わっていない)','Rarely used for unfinished status']},
     {aspect:'Example',ja:true,cells:['本[ほん]を==読[よ]み終[お]わりました==。','本[ほん]を全部[ぜんぶ]==読[よ]んでしまいました==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Do not use て-form before 終わる',
     wrong:'ご飯[はん]を食[た]べて終[お]わりました。',
     right:'ご飯[はん]を==食[た]べ終[お]わりました==。',
     reason:'終[お]わる attaches directly to the **ます-stem** (食[た]べ), not the て-form (食[た]べて).',
    },
    {
     kind:'boundary',
     badge:'Stopping halfway ≠ finishing',
     wrong:'眠[ねむ]くなったので、映画[えいが]を途中[とちゅう]で見[み]終[お]わりました。',
     right:'眠[ねむ]くなったので、映画[えいが]を途中[とちゅう]で==見[み]るのをやめました==。',
     reason:'見[み]終[お]わる means watching until the end of the movie. To stop partway through, use **やめる**.',
    },
   ],
  },
  writing:{
   heading:'Write about one task or book you recently finished.',
   prompt:'Write 1–2 sentences using V-stem + 終[お]わりました (or 終[お]わったら) about homework, reading, or a meal.',
   starter:'（object）を（V-stem）==終[お]わったら==、（next action）。',
   aids:[
    {ja:'宿題[しゅくだい]',meaning:'homework'},
    {ja:'書[か]き終[お]わる',meaning:'finish writing'},
    {ja:'読[よ]み終[お]わる',meaning:'finish reading'},
    {ja:'食[た]べ終[お]わる',meaning:'finish eating'},
    {ja:'やっと',meaning:'finally'},
   ],
   placeholder:'Write about something you finished here…',
   rubric:[
    'Uses the ます-stem before 終[お]わる (never て-form or dictionary form).',
    'Describes completing something to its end rather than quitting partway through.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pattern',value:'V (ます-stem) + ==終[お]わる==',isJa:true},
    {key:'Past',value:'V-stem + ==終[お]わりました==',isJa:true},
    {key:'Sequence',value:'V-stem + ==終[お]わったら==',isJa:true},
    {key:'Register',value:'Spoken & Written'},
   ],
   exceptionTitle:'Completed to the end',
   exceptionBody:'**〜終[お]わる** means reaching the end of an activity. If you quit midway, use **やめる** instead.',
   reminder:{ja:'やっとレポートを==書[か]き終[お]わりました==。',translation:'I finally finished writing the report.'},
   relatedTitle:'Phase verb family',
   related:[
    {ja:'〜始[はじ]める',meaning:'start doing'},
    {ja:'〜続[つづ]ける',meaning:'continue doing'},
    {ja:'〜てしまう',meaning:'finish completely'},
   ],
  },
  practiceLead:'Attach 終[お]わる to the ます-stem and make sure the context represents completing the task all the way to its end.',
 },

 G006:{
  id:'G006',
  strandLabel:'Time, Aspect & Change · Sudden Start (出す)',
  meaning:{
   heading:'Highlight an event or reaction that suddenly starts out of nowhere.',
   lead:'Picture a clear sky when **rain suddenly pours down**, or a quiet room where a **baby bursts into tears**. For those abrupt, spontaneous moments, Japanese uses ==V-stem + 出[だ]す==—far more vivid than neutral 〜始[はじ]める!',
   beforeAfter:{
    beforeLabel:'Neutral start (始める)',
    beforeText:'赤[あか]ちゃんが泣[な]き始[はじ]めました。',
    beforeIsJapanese:true,
    beforeSub:'The baby started crying. (Plain / neutral)',
    afterLabel:'Sudden / spontaneous start (出す)',
    afterJa:'静[しず]かな部屋[へや]で、赤[あか]ちゃんが==泣[な]き出[だ]しました==。',
    afterSub:'In the quiet room, the baby suddenly burst out crying!',
   },
   breakdownTitle:'Sentence breakdown · setting + V ます-stem + 出す',
   tokens:[
    {ja:'静[しず]かな部屋[へや]で',role:'Contrasting setting',literal:'in a quiet room'},
    {ja:'赤[あか]ちゃんが泣[な]き',role:'Subject + ます-stem',literal:'baby cry'},
    {ja:'==出[だ]しました==',role:'Sudden onset',literal:'suddenly started',focus:true},
   ],
   contextSignals:['急[きゅう]に (suddenly)','突然[とつぜん] (abruptly)','泣[な]き出[だ]す / 笑[わら]い出[だ]す','降[ふ]り出[だ]す'],
  },
  formation:{
   heading:'Drop ます from the main verb, then attach 出[だ]す.',
   lead:'Just like the previous three patterns, take the **ます-stem** (笑[わら]います → 笑[わら]い, 走[はし]ります → 走[はし]り) and attach ==出[だ]す==. Its polite past is **出[だ]しました** and plain past is **出[だ]した**.',
   chainTitle:'Building V-stem + 出す',
   chainKind:'transform',
   steps:[
    {form:'V ます',label:'泣[な]きます · 笑[わら]います · 降[ふ]ります'},
    {form:'Drop ます',label:'泣[な]き · 笑[わら]い · 降[ふ]り'},
    {form:'==＋ 出[だ]す==',label:'泣[な]き出[だ]す · 笑[わら]い出[だ]す · 降[ふ]り出[だ]す',focus:true},
   ],
   tables:[
    {
     heading:'Most natural pairings with 〜出[だ]す',
     headers:['Category','V-stem + 出[だ]す examples','Meaning'],
     rows:[
      {
       cells:['Sudden weather','雨[あめ]が==降[ふ]り出[だ]した== / 風[かぜ]が==吹[ふ]き出[だ]した==','rain suddenly fell / wind suddenly blew'],
       jaCols:[1],
       badge:{text:'Very common',tone:'mint'},
      },
      {
       cells:['Emotional reactions','==笑[わら]い出[だ]す== / ==泣[な]き出[だ]す== / ==怒[おこ]り出[だ]す==','burst out laughing / crying / getting angry'],
       jaCols:[1],
      },
      {
       cells:['Spontaneous motion','==走[はし]り出[だ]す== / ==動[うご]き出[だ]す==','break into a run / start moving'],
       jaCols:[1],
      },
     ],
    },
   ],
   constraintNote:'**Key rule:** Do not use **〜出[だ]す** for **planned future actions** or invitations (“Let’s start studying!” → use **始[はじ]める**). Also note that compounds like **取[と]り出[だ]す** (“take out”) use the literal physical meaning of 出[だ]す, not “suddenly start.”',
   qa:[
    {speaker:'A',ja:'さっきみんな急[きゅう]に==笑[わら]い出[だ]しました==ね。何[なに]があったんですか。',translation:'Everyone suddenly burst out laughing a moment ago. What happened?'},
    {speaker:'B',ja:'田中[たなか]さんが面白[おもしろ]い冗談[じょうだん]を言[い]ったんです。',translation:'Mr. Tanaka told a really funny joke.'},
   ],
  },
  examples:{
   heading:'Brings stories to life when weather shifts abruptly or someone reacts spontaneously.',
   lead:'Watch for cues like **急[きゅう]に** (“suddenly”) or a calm scene unexpectedly broken.',
   sentence:{
    label:'Sentence · Spontaneous reaction',
    ja:'静[しず]かな部屋[へや]で、赤[あか]ちゃんが==泣[な]き出[だ]しました==。',
    translation:'In the quiet room, the baby suddenly started crying.',
    note:'泣[な]き出[だ]しました captures the quiet suddenly breaking.',
   },
   dialogue:{
    label:'Dialogue · Caught in a sudden shower',
    turns:[
     {speaker:'A',ja:'さっきまで晴[は]れていたのに、急[きゅう]に雨[あめ]が==降[ふ]り出[だ]しました==ね。',translation:'It was sunny just a minute ago, and suddenly it started raining!'},
     {speaker:'B',ja:'本当[ほんとう]ですね。駅[えき]まで走[はし]りましょう！',translation:'It really did. Let’s run to the station!'},
    ],
    note:'降[ふ]り出[だ]しました feels much livelier than 降[ふ]り始[はじ]めました when the sky changes abruptly.',
   },
   reading:{
    label:'Short reading · Funny slip in class',
    ja:'発表[はっぴょう]の練習[れんしゅう]をしていたとき、ケンが急[きゅう]に言葉[ことば]を言[い]い間違[まちが]えました。一瞬[いっしゅん]みんな黙[だま]りましたが、次[つぎ]の瞬間[しゅんかん]、クラス全員[ぜんいん]が==笑[わら]い出[だ]しました==。緊張[きんちょう]していた空気[くうき]が一気[いっき]に和[なご]みました。',
    translation:'During presentation practice, Ken suddenly mispronounced a word. Everyone went silent for a split second, and the very next instant the whole class burst out laughing. The tense atmosphere melted away immediately.',
    note:'笑[わら]い出[だ]しました vividly expresses spontaneous, unplanned laughter.',
   },
   comparison:{
    heading:'Comparison · 〜出[だ]す (sudden) vs 〜始[はじ]める (neutral)',
    columns:[
     {label:'V-stem + 出[だ]す',tone:'mint'},
     {label:'V-stem + 始[はじ]める',tone:'sky'},
    ],
    rows:[
     {aspect:'Onset nuance',cells:['**Sudden / spontaneous / unexpected**','**Neutral / gradual / planned**']},
     {aspect:'Works for plans / invitations?',cells:['**Not natural**','**Yes, very natural**']},
     {aspect:'Example',ja:true,cells:['急[きゅう]に雨[あめ]が==降[ふ]り出[だ]した==。','来週[らいしゅう]から==勉強[べんきょう]し始[はじ]めます==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Wrong stem before 出す',
     wrong:'犬[いぬ]が急[きゅう]に走[はし]る出[だ]しました。',
     right:'犬[いぬ]が急[きゅう]に==走[はし]り出[だ]しました==。',
     reason:'出[だ]す always attaches to the **ます-stem** (走[はし]り), not the dictionary form 走[はし]る.',
    },
    {
     kind:'boundary',
     badge:'Do not use 出す for scheduled plans',
     wrong:'来月[らいげつ]から毎日[まいにち]日本語[にほんご]を勉強[べんきょう]し出[だ]します。',
     right:'来月[らいげつ]から毎日[まいにち]日本語[にほんご]を==勉強[べんきょう]し始[はじ]めます==。',
     reason:'A scheduled plan starting next month is not sudden; use **〜始[はじ]めます**.',
    },
   ],
  },
  writing:{
   heading:'Describe a sudden moment you witnessed recently.',
   prompt:'Write 1–2 sentences using V-stem + 出[だ]しました about sudden weather or someone’s spontaneous reaction.',
   starter:'急[きゅう]に（subject）が（V-stem）==出[だ]しました==。',
   aids:[
    {ja:'急[きゅう]に',meaning:'suddenly'},
    {ja:'降[ふ]り出[だ]す',meaning:'suddenly start raining'},
    {ja:'笑[わら]い出[だ]す',meaning:'burst out laughing'},
    {ja:'泣[な]き出[だ]す',meaning:'burst into tears'},
    {ja:'走[はし]り出[だ]す',meaning:'break into a run'},
   ],
   placeholder:'Write your sudden-event sentence here…',
   rubric:[
    'Uses the ます-stem before 出[だ]す.',
    'Describes an abrupt or spontaneous event rather than a planned future schedule.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pattern',value:'V (ます-stem) + ==出[だ]す==',isJa:true},
    {key:'Past',value:'V-stem + ==出[だ]しました==',isJa:true},
    {key:'Nuance',value:'Sudden / spontaneous onset'},
    {key:'Register',value:'Spoken & Written'},
   ],
   exceptionTitle:'Not for planned starts',
   exceptionBody:'Avoid **〜出[だ]す** for future plans or invitations—use **〜始[はじ]める**. Remember 取[と]り出[だ]す means “to take out.”',
   reminder:{ja:'急[きゅう]に雨[あめ]が==降[ふ]り出[だ]しました==。',translation:'It suddenly started raining.'},
   relatedTitle:'Phase verb family',
   related:[
    {ja:'〜始[はじ]める',meaning:'start (neutral)'},
    {ja:'〜続[つづ]ける',meaning:'continue doing'},
    {ja:'〜終[お]わる',meaning:'finish completely'},
   ],
  },
  practiceLead:'Attach 出[だ]す to the ます-stem, and choose it when an event or reaction begins abruptly or unexpectedly.',
 },
};
