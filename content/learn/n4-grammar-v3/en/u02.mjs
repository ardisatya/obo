export default {
 G007:{
  id:'G007',
  strandLabel:'Verb Forms & Voice · Volitional Form (意向形)',
  meaning:{
   heading:'Suggest an activity casually or make a spontaneous decision to yourself.',
   lead:'In N5 you used **〜ましょう** for polite invitations. The ==意向形[いこうけい]== (volitional form) is its **plain/casual counterpart**! With friends it means **“Let’s…”**; when talking to yourself in thoughts or a diary it means **“Alright, I think I’ll…!”** It is also the building block for intention patterns like 〜ようと思[おも]う.',
   beforeAfter:{
    beforeLabel:'Polite suggestion (〜ましょう)',
    beforeText:'先[さき]に駅[えき]へ行[い]きましょう。',
    beforeIsJapanese:true,
    beforeSub:'Let’s go to the station first. (Polite)',
    afterLabel:'Casual suggestion (意向形)',
    afterJa:'先[さき]に駅[えき]へ==行[い]こう==。',
    afterSub:'Let’s head to the station first! (Casual with friends)',
   },
   breakdownTitle:'Sentence breakdown · the verb itself shifts at the end',
   tokens:[
    {ja:'先[さき]に',role:'Order',literal:'ahead / first'},
    {ja:'駅[えき]へ',role:'Destination',literal:'to the station'},
    {ja:'==行[い]こう==',role:'Volitional (行[い]く → 行[い]こう)',literal:'let’s go!',focus:true},
   ],
   contextSignals:['一緒[いっしょ]に〜よう','〜ようか (shall we…?)','よし、〜よう！(alright, I’ll…!)'],
  },
  formation:{
   heading:'Change the verb ending to ～おう or ～よう.',
   lead:'Master these three conjugation paths once—you will reuse the volitional form constantly across N4 and N3. Memorize the two irregular verbs: **する →** ==しよう== and **来[く]る →** ==来[こ]よう==!',
   chainTitle:'Quick Group 1 shift (う-row → お-row + う)',
   chainKind:'transform',
   steps:[
    {form:'行[い]く',label:'Dictionary form (ku)'},
    {form:'行[い]こ',label:'Shift to お-row (ko)'},
    {form:'==行[い]こう==',label:'Add う → let’s go',focus:true},
   ],
   tables:[
    {
     heading:'Complete 意向形[いこうけい] conjugation table (Groups 1, 2, 3)',
     headers:['Group','Rule','Examples','Meaning'],
     rows:[
      {
       cells:['Group 1','う-row → お-row + ==う==','行[い]く → ==行[い]こう== · 飲[の]む → ==飲[の]もう== · 待[ま]つ → ==待[ま]とう==','let’s go / drink / wait'],
       jaCols:[2],
       badge:{text:'u → o + う',tone:'mint'},
      },
      {
       cells:['Group 2','Drop る + ==よう==','食[た]べる → ==食[た]べよう== · 見[み]る → ==見[み]よう==','let’s eat / watch'],
       jaCols:[2],
      },
      {
       cells:['Group 3 (irregular)','Memorize directly','する → ==しよう== · 来[く]る → ==来[こ]よう==','let’s do / come'],
       jaCols:[2],
       badge:{text:'Irregular',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Key rule:** Used on its own, the volitional form is **casual**. When speaking to teachers, bosses, or people you just met, stick to polite **〜ましょう** (or **〜ましょうか** to offer gently).',
   qa:[
    {speaker:'A',ja:'おなかすいたね。何[なに]==食[た]べようか==。',translation:'I’m hungry. What should we eat?'},
    {speaker:'B',ja:'駅前[えきまえ]のカレー屋[や]に==行[い]こう==よ！',translation:'Let’s go to the curry place in front of the station!'},
   ],
  },
  examples:{
   heading:'Used both to invite close friends and to motivate yourself.',
   lead:'Adding **か** at the end (**休[やす]もうか** = “Shall we take a break?”) softens a suggestion into a friendly question.',
   sentence:{
    label:'Sentence · Casual suggestion to a friend',
    ja:'疲[つか]れたね。あそこのカフェで少[すこ]し==休[やす]もう==。',
    translation:'We’re tired, huh. Let’s rest a bit at that café over there.',
    note:'休[やす]む (Group 1, mu → mo + う) becomes 休[やす]もう.',
   },
   dialogue:{
    label:'Dialogue · Making weekend plans with a friend',
    turns:[
     {speaker:'A',ja:'日曜日[にちようび]、天気[てんき]がいいらしいよ。公園[こうえん]へ==行[い]こうか==。',translation:'I heard Sunday will be sunny. Shall we go to the park?'},
     {speaker:'B',ja:'いいね！お弁当[べんとう]も==作[つく]って行[い]こう==。',translation:'Sounds great! Let’s pack lunch boxes to bring too.'},
    ],
    note:'行[い]こうか asks gently; 作[つく]って行[い]こう enthusiastically builds on the plan.',
   },
   reading:{
    label:'Short reading · Rina’s self-talk before an exam',
    ja:'来週[らいしゅう]は日本語[にほんご]のテストだ。今日[きょう]はスマホを見[み]ないで、まず漢字[かんじ]を二十個[にじゅっこ]==覚[おぼ]えよう==。それが終[お]わったら、問題集[もんだいしゅう]も一[ひと]つ==解[と]こう==。よし、今[いま]すぐ==始[はじ]めよう==！',
    translation:'Next week is the Japanese test. Today I won’t look at my phone—first, let’s memorize twenty kanji. Once that’s done, I’ll work through one practice set too. Alright, let’s start right now!',
    note:'In monologues or journals, the volitional form expresses spontaneous resolve.',
   },
   comparison:{
    heading:'Comparison · 意向形[いこうけい] vs 〜ましょう vs 〜ませんか',
    columns:[
     {label:'意向形[いこうけい] (行[い]こう)',tone:'mint'},
     {label:'〜ましょう (行[い]きましょう)',tone:'sky'},
     {label:'〜ませんか (行[い]きませんか)',tone:'sand'},
    ],
    rows:[
     {aspect:'Politeness',cells:['**Casual** (friends, family)','**Polite** (general, teachers, coworkers)','**Polite & very considerate**']},
     {aspect:'Tone',cells:['Enthusiastic, direct suggestion','Friendly, upbeat invitation','Leaves easy room to decline']},
     {aspect:'Example',ja:true,cells:['一緒[いっしょ]に==行[い]こう==！','一緒[いっしょ]に==行[い]きましょう==。','一緒[いっしょ]に==行[い]きませんか==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Do not attach よう to Group 1 verbs',
     wrong:'一緒[いっしょ]にコーヒーを飲[の]むよう。',
     right:'一緒[いっしょ]にコーヒーを==飲[の]もう==。',
     reason:'よう is only for Group 2 verbs (食[た]べよう, 見[み]よう). Group 1 verbs shift the final sound to the お-row + う (飲[の]む → 飲[の]もう).',
    },
    {
     kind:'boundary',
     badge:'Too casual for superiors or teachers',
     wrong:'先生[せんせい]、そろそろ会議[かいぎ]を始[はじ]めよう。',
     right:'先生[せんせい]、そろそろ会議[かいぎ]を==始[はじ]めましょう==。',
     reason:'Plain volitional sounds abrupt to teachers or bosses; always use **〜ましょう** (or 〜ましょうか).',
    },
   ],
  },
  writing:{
   heading:'Invite a friend to do something fun, or write a quick personal pep talk.',
   prompt:'Write 1–2 sentences using the volitional form (〜おう / 〜よう / しよう) in casual speech or a diary note.',
   starter:'今日[きょう]は（activity）を（意向形[いこうけい]）！',
   aids:[
    {ja:'行[い]こう',meaning:'let’s go'},
    {ja:'食[た]べよう',meaning:'let’s eat'},
    {ja:'勉強[べんきょう]しよう',meaning:'let’s study'},
    {ja:'休[やす]もうか',meaning:'shall we rest?'},
    {ja:'よし',meaning:'alright!'},
   ],
   placeholder:'Write your casual suggestion or self-pep talk…',
   rubric:[
    'Correctly shifts Group 1 to お-row + う, Group 2 to よう, and する→しよう / 来[く]る→来[こ]よう.',
    'Fits a casual conversation with peers or self-talk.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Group 1',value:'う-row → お + ==う== (行[い]こう)',isJa:true},
    {key:'Group 2',value:'Drop る + ==よう== (見[み]よう)',isJa:true},
    {key:'Group 3',value:'する→==しよう== · 来[く]る→==来[こ]よう==',isJa:true},
    {key:'Register',value:'Casual / Self-talk'},
   ],
   exceptionTitle:'Politeness boundary',
   exceptionBody:'Never use plain **意向形[いこうけい]** directly toward bosses or teachers—use **〜ましょう** instead.',
   reminder:{ja:'ちょっと休憩[きゅうけい]==しようか==。',translation:'Shall we take a short break?'},
   relatedTitle:'Patterns built on 意向形[いこうけい]',
   related:[
    {ja:'〜ようと思[おも]う',meaning:'thinking of doing'},
    {ja:'〜ましょう',meaning:'polite equivalent'},
    {ja:'〜つもりだ',meaning:'firm personal intention'},
   ],
  },
  practiceLead:'Conjugate each verb into its volitional form according to its group (Group 1 お-row+う, Group 2 +よう, する→しよう, 来[く]る→来[こ]よう).',
 },

 G008:{
  id:'G008',
  strandLabel:'Ability, Plans & Intentions · Intention Under Consideration (ようと思う)',
  meaning:{
   heading:'Express a plan or intention you are thinking of carrying out.',
   lead:'Not yet an official calendar entry, yet you are **thinking of doing something**? Pair the **volitional form** with ==と思[おも]う==! In conversation, **と思[おも]います** feels like a fresh idea formed on the spot, whereas ==と思[おも]っています== shows an intention you have already been holding for a while.',
   beforeAfter:{
    beforeLabel:'Spontaneous thought (意向形)',
    beforeText:'受付[うけつけ]を手伝[てつだ]おう。',
    beforeIsJapanese:true,
    beforeSub:'I’ll help out at the reception desk.',
    afterLabel:'Sharing your intention politely (ようと思う)',
    afterJa:'受付[うけつけ]を==手伝[てつだ]おうと思[おも]います==。',
    afterSub:'I’m thinking of helping out at the reception desk.',
   },
   breakdownTitle:'Sentence breakdown · volitional form + と思う',
   tokens:[
    {ja:'受付[うけつけ]を',role:'Object',literal:'the reception desk'},
    {ja:'手伝[てつだ]おう',role:'Volitional form (意向形[いこうけい])',literal:'will help'},
    {ja:'==と思[おも]います==',role:'“I think / intend”',literal:'I’m thinking of',focus:true},
   ],
   contextSignals:['これから (from now)','今度[こんど] (next time)','〜ようと思[おも]っている','将来[しょうらい] (in the future)'],
  },
  formation:{
   heading:'Attach と思[おも]う directly after the volitional form.',
   lead:'Never add an extra よう once the verb is already in its volitional form! Also note the difference between **と思[おも]います** (fresh thought, first person only) and **と思[おも]っています** (held plan—and **required** for third-person intentions!).',
   chainTitle:'Dictionary form → Volitional → + と思う',
   chainKind:'transform',
   steps:[
    {form:'手伝[てつだ]う / 受[う]ける',label:'Dictionary form'},
    {form:'手伝[てつだ]おう / 受[う]けよう',label:'Volitional form'},
    {form:'==＋ と思[おも]います / っています==',label:'Fresh thought / held plan',focus:true},
   ],
   tables:[
    {
     heading:'Distinguishing と思[おも]います and と思[おも]っています',
     headers:['Form','When to use','Example sentence','Meaning'],
     rows:[
      {
       cells:['〜ようと==思[おも]います==','Intention formed on the spot (speaker)','今日[きょう]は早[はや]く==帰[かえ]ろうと思[おも]います==。','I think I’ll head home early today.'],
       jaCols:[2],
      },
      {
       cells:['〜ようと==思[おも]っています==','Plan already considered beforehand','来年[らいねん]日本[にほん]へ==行[い]こうと思[おも]っています==。','I’m thinking of going to Japan next year.'],
       jaCols:[2],
       badge:{text:'Very common',tone:'mint'},
      },
      {
       cells:['Third person','Must use ==と思[おも]っています==','リナさんは車[くるま]を==買[か]おうと思[おも]っています==。','Rina is thinking of buying a car.'],
       jaCols:[2],
       badge:{text:'3rd person',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Key rule:** When describing **someone else’s** intention (Rina, a friend, your sibling), never use plain と思[おも]います—use **と思[おも]っている / と思[おも]っています** (or と思[おも]っているそうです).',
   qa:[
    {speaker:'A',ja:'夏休[なつやす]みは何[なに]をする予定[よてい]ですか。',translation:'What are your plans for summer vacation?'},
    {speaker:'B',ja:'田舎[いなか]へ==帰[かえ]ろうと思[おも]っています==。',translation:'I’m thinking of going back to my hometown.'},
   ],
  },
  examples:{
   heading:'The softest, most natural way to share personal plans in Japanese.',
   lead:'Because it ends with 思[おも]う (“think”), it sounds **unforced** and leaves polite room for plans to evolve.',
   sentence:{
    label:'Sentence · Offering to help at an event',
    ja:'受付[うけつけ]を==手伝[てつだ]おうと思[おも]います==。',
    translation:'I’m thinking of helping out at the reception desk.',
    note:'手伝[てつだ]う → 手伝[てつだ]おう + と思[おも]います; polite and modest.',
   },
   dialogue:{
    label:'Dialogue · Coworkers wrapping up for the day',
    turns:[
     {speaker:'A',ja:'この後[あと]、どこか寄[よ]って帰[かえ]りますか。',translation:'Are you stopping anywhere on your way home?'},
     {speaker:'B',ja:'スーパーで夕飯[ゆうはん]の材料[ざいりょう]を==買[か]って帰[かえ]ろうと思[おも]います==。',translation:'I think I’ll stop by the supermarket to pick up dinner ingredients.'},
    ],
    note:'買[か]って帰[かえ]ろうと思[おも]います shares a casual evening plan smoothly.',
   },
   reading:{
    label:'Short reading · Ken’s plan for next year',
    ja:'今年[ことし]の十二月[じゅうにがつ]にJLPTのN4を==受[う]けようと思[おも]っています==。そのために、来月[らいげつ]から毎日[まいにち]三十分[さんじゅっぷん]ずつ読解[どっかい]を==練習[れんしゅう]しようと思[おも]います==。合格[ごうかく]できたら、日本[にほん]の大学[だいがく]も調[しら]べるつもりです。',
    translation:'I am planning to take JLPT N4 this December. For that, starting next month I think I’ll practice reading for thirty minutes every day. If I pass, I also intend to research Japanese universities.',
    note:'受[う]けようと思[おも]っています = ongoing held plan; 練習[れんしゅう]しようと思[おも]います = fresh resolve made while writing.',
   },
   comparison:{
    heading:'Quick Choice Map · Scale of Commitment (Unit 02)',
    columns:[
     {label:'〜ようと思[おも]う',tone:'mint'},
     {label:'〜つもりだ',tone:'sky'},
     {label:'〜予定[よてい]だ',tone:'neutral'},
     {label:'〜ことにする',tone:'sand'},
    ],
    rows:[
     {aspect:'Commitment level',cells:['**Considering** (flexible)','**Firm personal intent**','**Arranged schedule**','**Explicitly decided**']},
     {aspect:'Focus',cells:['Idea / thought in mind','Speaker’s inner intent','Official / shared timetable','Moment of choosing']},
     {aspect:'Example',ja:true,cells:['日本[にほん]へ==行[い]こうと思[おも]っています==。','日本[にほん]へ==行[い]くつもりです==。','来月[らいげつ]日本[にほん]へ==行[い]く予定[よてい]です==。','日本[にほん]へ==行[い]くことにしました==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Do not double up よう on Group 1 verbs',
     wrong:'先生[せんせい]に聞[き]くようと思[おも]います。',
     right:'先生[せんせい]に==聞[き]こうと思[おも]います==。',
     reason:'聞[き]く (Group 1) already becomes **聞[き]こう**—never attach よう onto the dictionary form.',
    },
    {
     kind:'boundary',
     badge:'Use と思っています for third-person intentions',
     wrong:'妹[いもうと]は来年[らいねん]留学[りゅうがく]しようと思[おも]います。',
     right:'妹[いもうと]は来年[らいねん]留学[りゅうがく]==しようと思[おも]っています==。',
     reason:'と思[おも]います expresses only the speaker’s own thought. For someone else’s plan, use **と思[おも]っています**.',
    },
   ],
  },
  writing:{
   heading:'Share one plan you are thinking about for next week or next month.',
   prompt:'Write 1–2 sentences using V-volitional + と思[おも]っています (or と思[おも]います).',
   starter:'来月[らいげつ]、（object）を（意向形[いこうけい]）==と思[おも]っています==。',
   aids:[
    {ja:'行[い]こう',meaning:'think of going'},
    {ja:'始[はじ]めよう',meaning:'think of starting'},
    {ja:'受[う]けよう',meaning:'think of taking (an exam)'},
    {ja:'買[か]おう',meaning:'think of buying'},
    {ja:'思[おも]っています',meaning:'have been thinking of'},
   ],
   placeholder:'Write about a plan on your mind…',
   rubric:[
    'The verb before と思[おも]う is properly conjugated into the volitional form.',
    'Uses と思[おも]っています for an ongoing plan or third-person intention.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Fresh thought',value:'V (意向形[いこうけい]) + ==と思[おも]います==',isJa:true},
    {key:'Held plan',value:'V (意向形[いこうけい]) + ==と思[おも]っています==',isJa:true},
    {key:'3rd person',value:'Must use ==と思[おも]っています==',isJa:true},
    {key:'Register',value:'Spoken & Written'},
   ],
   exceptionTitle:'Do not confuse with dictionary V + と思う',
   exceptionBody:'**行[い]くと思[おも]います** means “I think (they) will go” (**guess**), whereas **行[い]こうと思[おも]います** means “I **intend** to go”!',
   reminder:{ja:'週末[しゅうまつ]は映画[えいが]を==見[み]ようと思[おも]っています==。',translation:'I’m thinking of watching a movie this weekend.'},
   relatedTitle:'Plan & intention family',
   related:[
    {ja:'〜つもりだ',meaning:'firm intention'},
    {ja:'〜予定[よてい]だ',meaning:'scheduled plan'},
    {ja:'〜ことにする',meaning:'decide for oneself'},
   ],
  },
  practiceLead:'Make sure the verb before と思[おも]う is in the volitional form (not dictionary form, which expresses an opinion/guess) and choose と思[おも]います vs と思[おも]っています carefully.',
 },

 G009:{
  id:'G009',
  strandLabel:'Ability, Plans & Intentions · Personal Intention (つもりだ)',
  meaning:{
   heading:'State a personal intention that is already fairly settled.',
   lead:'When your plan feels firmer than a passing thought (`〜ようと思[おも]う`), reach for ==〜つもりだ== (**〜つもりです**)! It also works effortlessly in the negative (**行[い]かないつもりです** = “I intend not to go”).',
   beforeAfter:{
    beforeLabel:'Passing thought (ようと思う)',
    beforeText:'ボランティアに参加[さんか]しようと思[おも]います。',
    beforeIsJapanese:true,
    beforeSub:'I’m thinking of joining the volunteer activity.',
    afterLabel:'Firmer personal intention (つもりです)',
    afterJa:'土曜日[どようび]のボランティアに==参加[さんか]するつもりです==。',
    afterSub:'I intend to join Saturday’s volunteer activity.',
   },
   breakdownTitle:'Sentence breakdown · plain verb + つもりです',
   tokens:[
    {ja:'土曜日[どようび]のボランティアに',role:'Target event',literal:'in Saturday’s volunteering'},
    {ja:'参加[さんか]する',role:'Dictionary V (plain)',literal:'participate'},
    {ja:'==つもりです==',role:'Personal intention',literal:'intend to',focus:true},
   ],
   contextSignals:['〜するつもりです','〜ないつもりです','そのつもりです (that’s the plan)','〜つもりでした (had intended to)'],
  },
  formation:{
   heading:'Attach plain dictionary form or ない-form to つもりだ.',
   lead:'**つもり** behaves like a noun, so its polite form is **つもりです** and its past form is **つもりでした** (“I had intended to…”, often used when plans fell through!). To state an intention not to do something, put the negative on the verb: **V-ない + つもりです**.',
   chainTitle:'Positive & negative connections for 〜つもりだ',
   chainKind:'transform',
   steps:[
    {form:'V 辞書形[じしょけい] / ない形[けい]',label:'参加[さんか]する · 買[か]わない'},
    {form:'＋ ==つもり==',label:'参加[さんか]するつもり · 買[か]わないつもり'},
    {form:'==です / でした==',label:'Current intent / unrealized intent',focus:true},
   ],
   tables:[
    {
     heading:'Three core forms of 〜つもりだ',
     headers:['Purpose','Pattern','Example sentence','Meaning'],
     rows:[
      {
       cells:['Intend to do','Dictionary V + ==つもりです==','大学[だいがく]を卒業[そつぎょう]したら、日本[にほん]で==働[はたら]くつもりです==。','After graduating, I intend to work in Japan.'],
       jaCols:[2],
       badge:{text:'Positive',tone:'mint'},
      },
      {
       cells:['Intend not to do','V-ない + ==つもりです==','今年[ことし]は新[あたら]しい服[ふく]を==買[か]わないつもりです==。','This year I intend not to buy new clothes.'],
       jaCols:[2],
       badge:{text:'Negative',tone:'sand'},
      },
      {
       cells:['Had intended (cancelled)','Dictionary V + ==つもりでした==','早[はや]く起[お]きる==つもりでしたが==、寝坊[ねぼう]しました。','I had intended to wake up early, but I overslept.'],
       jaCols:[2],
      },
     ],
    },
   ],
   constraintNote:'**Key rule:** Avoid asking a **boss or teacher** directly with **〜つもりですか**, as it can sound prying (“Just what do you intend to do?”). With superiors, ask **〜ご予定[よてい]ですか** instead.',
   qa:[
    {speaker:'A',ja:'連休[れんきゅう]はどこかへ行[い]く==つもりですか==。',translation:'Do you intend to go anywhere over the long weekend?'},
    {speaker:'B',ja:'いいえ、どこへも==行[い]かないつもりです==。家[いえ]でゆっくりします。',translation:'No, I intend not to go anywhere. I’ll relax at home.'},
   ],
  },
  examples:{
   heading:'Clear, direct, and especially handy for unrealized intentions.',
   lead:'Watch for past **〜つもりでした** in the reading—it appears constantly in real conversation and JLPT N4 questions.',
   sentence:{
    label:'Sentence · Personal intention to join',
    ja:'土曜日[どようび]のボランティア活動[かつどう]に==参加[さんか]するつもりです==。',
    translation:'I intend to take part in Saturday’s volunteer activity.',
    note:'参加[さんか]する (dictionary form) attaches straight to つもりです without の.',
   },
   dialogue:{
    label:'Dialogue · Friends talking about part-time work',
    turns:[
     {speaker:'A',ja:'試験[しけん]が終[お]わったら、アルバイトを増[ふ]やしますか。',translation:'Once exams are over, will you pick up more shifts?'},
     {speaker:'B',ja:'はい、貯金[ちょきん]したいので週[しゅう]に四日[よっか]==働[はたら]くつもりです==。',translation:'Yes, I want to save money so I plan to work four days a week.'},
    ],
    note:'Among peers, asking with つもりですか feels completely natural.',
   },
   reading:{
    label:'Short reading · Weekend hike rescheduled',
    ja:'本当[ほんとう]は今日[きょう]、友達[ともだち]と山[やま]へ==行[い]くつもりでした==。でも、朝[あさ]から強[つよ]い雨[あめ]が降[ふ]っていたので、中止[ちゅうし]になりました。次[つぎ]の晴[は]れた日曜日[にちようび]にまた==行[い]くつもりです==。',
    translation:'Actually, today I had intended to hike in the mountains with a friend. However, it was pouring rain from the morning, so it got canceled. On the next sunny Sunday, I intend to go again.',
    note:'行[い]くつもりでした = original intention that did not happen; 行[い]くつもりです = renewed intention.',
   },
   comparison:{
    heading:'Comparison · 〜つもりだ (personal intent) vs 〜予定[よてい]だ (schedule)',
    columns:[
     {label:'〜つもりだ',tone:'mint'},
     {label:'〜予定[よてい]だ',tone:'sky'},
    ],
    rows:[
     {aspect:'Source of plan',cells:['Speaker’s **personal will / intent**','**Timetable / agenda** (personal, team, or official)']},
     {aspect:'With nouns',cells:['Cannot be used as `N のつもり` for schedules','Supports **`N の予定[よてい]だ`** (会議[かいぎ]の予定[よてい]です)']},
     {aspect:'Example',ja:true,cells:['明日[あした]は早[はや]く==起[お]きるつもりです==。','会議[かいぎ]は十時[じゅうじ]に==始[はじ]まる予定[よてい]です==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Do not use ます-form before つもり',
     wrong:'来週[らいしゅう]、祖母[そぼ]の家[いえ]へ行[い]きますつもりです。',
     right:'来週[らいしゅう]、祖母[そぼ]の家[いえ]へ==行[い]くつもりです==。',
     reason:'Verbs before つもり must be **plain form** (dictionary 行[い]く or negative 行[い]かない), never polite ます.',
    },
    {
     kind:'boundary',
     badge:'Do not use for train or event timetables',
     wrong:'電車[でんしゃ]は三時[さんじ]に到着[とうちゃく]するつもりです。',
     right:'電車[でんしゃ]は三時[さんじ]に==到着[とうちゃく]する予定[よてい]です==。',
     reason:'Trains do not have personal intentions. Use **〜予定[よてい]です** for schedules and timetables.',
    },
   ],
  },
  writing:{
   heading:'Write one firm intention (or something you intend not to do) this month.',
   prompt:'Write 1–2 sentences using dictionary V / V-ない + つもりです.',
   starter:'今月[こんげつ]は（object）を（dictionary V / V-ない）==つもりです==。',
   aids:[
    {ja:'参加[さんか]する',meaning:'participate'},
    {ja:'貯金[ちょきん]する',meaning:'save money'},
    {ja:'買[か]わない',meaning:'not buy'},
    {ja:'つもりでした',meaning:'had intended to'},
   ],
   placeholder:'Write your personal intention here…',
   rubric:[
    'Uses plain dictionary form or plain ない-form before つもり.',
    'Describes a person’s own intention rather than an inanimate schedule.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Positive',value:'Dictionary V + ==つもりです==',isJa:true},
    {key:'Negative',value:'V-ない + ==つもりです==',isJa:true},
    {key:'Unrealized',value:'Dictionary V + ==つもりでした==',isJa:true},
    {key:'Register',value:'Spoken & Written'},
   ],
   exceptionTitle:'Politeness etiquette',
   exceptionBody:'Avoid asking bosses/teachers **〜つもりですか** directly (can sound intrusive); ask **ご予定[よてい]ですか** instead.',
   reminder:{ja:'来年[らいねん]はもっと本[ほん]を==読[よ]むつもりです==。',translation:'Next year I intend to read more books.'},
   relatedTitle:'Plan & intention family',
   related:[
    {ja:'〜ようと思[おも]う',meaning:'thinking of doing'},
    {ja:'〜予定[よてい]だ',meaning:'arranged schedule'},
    {ja:'〜ことにする',meaning:'decide for oneself'},
   ],
  },
  practiceLead:'Use plain dictionary or ない-form before つもり, and distinguish personal intention (つもりだ) from an objective timetable (予定[よてい]だ).',
 },

 G010:{
  id:'G010',
  strandLabel:'Ability, Plans & Intentions · Arranged Schedule (予定だ)',
  meaning:{
   heading:'State an arranged schedule, timetable, or agenda objectively.',
   lead:'When announcing a **meeting start time**, **flight arrival**, or **travel itinerary already laid out**, Japanese uses ==〜予定[よてい]だ== (**〜予定[よてい]です**). Unlike personal つもりだ, **予定[よてい]だ** sounds **informative, neutral, and ready to share**.',
   beforeAfter:{
    beforeLabel:'Personal intention (つもりです)',
    beforeText:'九時[くじ]に準備[じゅんび]を始[はじ]めるつもりです。',
    beforeIsJapanese:true,
    beforeSub:'I intend to start preparing at nine. (Personal)',
    afterLabel:'Arranged schedule (予定です)',
    afterJa:'日曜日[にちようび]は午前[ごぜん]九時[くじ]に準備[じゅんび]を==始[はじ]める予定[よてい]です==。',
    afterSub:'On Sunday, setup is scheduled to begin at nine a.m.',
   },
   breakdownTitle:'Sentence breakdown · dictionary V / N の + 予定です',
   tokens:[
    {ja:'日曜日[にちようび]は午前[ごぜん]九時[くじ]に',role:'Schedule slot',literal:'Sunday at 9 a.m.'},
    {ja:'準備[じゅんび]を始[はじ]める',role:'Agenda item (dictionary V)',literal:'begin setup'},
    {ja:'==予定[よてい]です==',role:'Schedule marker',literal:'is scheduled to',focus:true},
   ],
   contextSignals:['〜時[じ]に (at … o’clock)','来週[らいしゅう] / 来月[らいげつ]','出発[しゅっぱつ]の予定[よてい]','変更[へんこう]になる可能性[かのうせい]'],
  },
  formation:{
   heading:'Attach 予定[よてい]だ to a dictionary verb or a noun with の.',
   lead:'This is a classic JLPT N4 connection trap: **NO の** after verbs (**始[はじ]める予定[よてい]です**), but **の is REQUIRED** after nouns (**出張[しゅっちょう]の予定[よてい]です** = “scheduled for a business trip”).',
   chainTitle:'Two connection paths for 〜予定だ',
   chainKind:'formula',
   steps:[
    {form:'V 辞書形[じしょけい] / ない形[けい]',label:'始[はじ]める · 休[やす]まない (no の!)'},
    {form:'N + ==の==',label:'会議[かいぎ]の · 出張[しゅっちょう]の (with の!)'},
    {form:'==予定[よてい]です==',label:'Is scheduled …',focus:true},
   ],
   tables:[
    {
     heading:'Connection matrix for 〜予定[よてい]だ (Verbs vs Nouns)',
     headers:['Word class','Connection rule','Example sentence','Meaning'],
     rows:[
      {
       cells:['Verb (positive)','Dictionary V + ==予定[よてい]です==','飛行機[ひこうき]は十時[じゅうじ]に==着[つ]く予定[よてい]です==。','The plane is scheduled to arrive at ten.'],
       jaCols:[2],
       badge:{text:'No の',tone:'mint'},
      },
      {
       cells:['Verb (negative)','V-ない + ==予定[よてい]です==','明日[あした]は会議[かいぎ]を==開[ひら]かない予定[よてい]です==。','No meeting is scheduled for tomorrow.'],
       jaCols:[2],
      },
      {
       cells:['Noun (event/time)','N + ==の予定[よてい]です==','来週[らいしゅう]は大阪[おおさか]へ==出張[しゅっちょう]の予定[よてい]です==。','I am scheduled for a business trip to Osaka next week.'],
       jaCols:[2],
       badge:{text:'Needs の',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Key rule:** **予定[よてい]だ** applies to things that **can be scheduled** (meetings, trips, notices, trains). Do not use it for uncontrollable natural events like weather (“Tomorrow is scheduled to rain” ✗).',
   qa:[
    {speaker:'A',ja:'イベントは何時[なんじ]に==終[お]わる予定[よてい]ですか==。',translation:'What time is the event scheduled to end?'},
    {speaker:'B',ja:'午後[ごご]四時[よじ]ごろに==終[お]わる予定[よてい]です==。',translation:'It is scheduled to finish around four in the afternoon.'},
   ],
  },
  examples:{
   heading:'Essential for work coordination, travel itineraries, and public notices.',
   lead:'Also note polite **ご予定[よてい]** when asking about a boss’s or guest’s schedule.',
   sentence:{
    label:'Sentence · Event setup schedule',
    ja:'日曜日[にちようび]は午前[ごぜん]九時[くじ]に準備[じゅんび]を==始[はじ]める予定[よてい]です==。',
    translation:'On Sunday, setup is scheduled to begin at nine a.m.',
    note:'始[はじ]める connects directly to 予定[よてい]です without の.',
   },
   dialogue:{
    label:'Dialogue · Office scheduling',
    turns:[
     {speaker:'A',ja:'来週[らいしゅう]の火曜日[かようび]、午後[ごご]は==ご予定[よてい]==がありますか。',translation:'Do you have any plans next Tuesday afternoon?'},
     {speaker:'B',ja:'二時[にじ]からお客様[きゃくさま]と==打[う]ち合[あ]わせの予定[よてい]です==。',translation:'I have a meeting scheduled with a client from two o’clock.'},
    ],
    note:'打[う]ち合[あ]わせ is a noun, so it takes の before 予定[よてい]です.',
   },
   reading:{
    label:'Short reading · Weekend Kyoto itinerary',
    ja:'今度[こんど]の週末[しゅうまつ]、一泊二日[いっぱくふつか]で京都[きょうと]へ==旅行[りょこう]する予定[よてい]です==。一日目[いちにちめ]はお寺[てら]を回[まわ]って、二日目[ふつかめ]は嵐山[あらしやま]へ==行[い]く予定[よてい]です==。夜[よる]八時[はちじ]の新幹線[しんかんせん]で帰[かえ]る==予定[よてい]==なので、お土産[みやげ]は夕方[ゆうがた]までに見[み]つけます。',
    translation:'This weekend I am scheduled to take a two-day trip to Kyoto. On day one I’ll visit temples, and on day two I’m scheduled to go to Arashiyama. Since I’m scheduled to return on the 8 p.m. Shinkansen, I’ll pick up souvenirs before evening.',
    note:'Before なので mid-sentence, 予定[よてい]だ becomes 予定[よてい]なので (like any noun).',
   },
   comparison:{
    heading:'Comparison · 〜予定[よてい]だ vs 〜つもりだ vs 〜ことになる',
    columns:[
     {label:'〜予定[よてい]だ',tone:'mint'},
     {label:'〜つもりだ',tone:'sky'},
     {label:'〜ことになる',tone:'sand'},
    ],
    rows:[
     {aspect:'Core focus',cells:['**Objective schedule / agenda**','**Personal will / intention**','**Established decision / rule**']},
     {aspect:'Works for trains/events?',cells:['**Yes** (very natural)','**No** (living beings only)','**Yes** (committee/external outcome)']},
     {aspect:'Example',ja:true,cells:['三時[さんじ]に==出発[しゅっぱつ]する予定[よてい]です==。','三時[さんじ]に==出発[しゅっぱつ]するつもりです==。','三時[さんじ]に==出発[しゅっぱつ]することになりました==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Never insert の after a verb',
     wrong:'九時[くじ]に駅[えき]へ集[あつ]まるの予定[よてい]です。',
     right:'九時[くじ]に駅[えき]へ==集[あつ]まる予定[よてい]です==。',
     reason:'**の** only connects **nouns** (会議[かいぎ]の予定[よてい]です). Verbs attach straight to 予定[よてい]です.',
    },
    {
     kind:'boundary',
     badge:'Do not drop の after a noun',
     wrong:'明日[あした]は出張[しゅっちょう]予定[よてい]です。',
     right:'明日[あした]は==出張[しゅっちょう]の予定[よてい]です==。',
     reason:'In a full sentence, link event nouns (出張[しゅっちょう], 会議[かいぎ], 休[やす]み) with **の** before 予定[よてい]です.',
    },
   ],
  },
  writing:{
   heading:'Write a quick schedule for your weekend or next week.',
   prompt:'Write 1–2 sentences using dictionary V + 予定[よてい]です and/or N + の予定[よてい]です.',
   starter:'来週[らいしゅう]は（time）に（dictionary V / N の）==予定[よてい]です==。',
   aids:[
    {ja:'出発[しゅっぱつ]する',meaning:'depart'},
    {ja:'会議[かいぎ]の予定[よてい]',meaning:'meeting schedule'},
    {ja:'旅行[りょこう]の予定[よてい]',meaning:'trip schedule'},
    {ja:'終[お]わる予定[よてい]',meaning:'scheduled to end'},
   ],
   placeholder:'Write your schedule here…',
   rubric:[
    'No の after verbs (dictionary V + 予定[よてい]です).',
    'Includes の after nouns (N の予定[よてい]です).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Verb',value:'Dictionary V / V-ない + ==予定[よてい]です==',isJa:true},
    {key:'Noun',value:'N + ==の予定[よてい]です==',isJa:true},
    {key:'Polite ask',value:'==ご予定[よてい]==はいかがですか',isJa:true},
    {key:'Register',value:'Polite / Business & Everyday'},
   ],
   exceptionTitle:'Check の on V vs N',
   exceptionBody:'**V + 予定[よてい]です** (no の) vs **N + の予定[よてい]です** (requires の). Keep them straight!',
   reminder:{ja:'飛行機[ひこうき]は五時[ごじ]に==着[つ]く予定[よてい]です==。',translation:'The plane is scheduled to arrive at five.'},
   relatedTitle:'Plan & intention family',
   related:[
    {ja:'〜つもりだ',meaning:'personal intent'},
    {ja:'〜ことにする',meaning:'decide for oneself'},
    {ja:'〜ことになる',meaning:'established outcome'},
   ],
  },
  practiceLead:'Watch verb (no の) vs noun (with の) connections before 予定[よてい]だ, and separate an objective schedule from personal intention.',
 },

 G011:{
  id:'G011',
  strandLabel:'Ability, Plans & Intentions · Personal Decision (ことにする)',
  meaning:{
   heading:'State a decision that you actively chose and settled on yourself.',
   lead:'After weighing your options and finally deciding—“Alright, I’ve decided to take the morning class!” or “I decided not to buy it”—use ==〜ことにする==! The past form ==〜ことにしました== is constantly used to announce a decision you just made, even if the action itself happens tomorrow or next month.',
   beforeAfter:{
    beforeLabel:'Still weighing options (ようと思う)',
    beforeText:'受付[うけつけ]を手伝[てつだ]おうと思[おも]います。',
    beforeIsJapanese:true,
    beforeSub:'I’m thinking of helping at the reception desk.',
    afterLabel:'Actively decided (ことにしました)',
    afterJa:'受付[うけつけ]を==手伝[てつだ]うことにしました==。',
    afterSub:'I decided to help out at the reception desk.',
   },
   breakdownTitle:'Sentence breakdown · plain verb + ことにしました',
   tokens:[
    {ja:'受付[うけつけ]を',role:'Object',literal:'the reception desk'},
    {ja:'手伝[てつだ]う',role:'Chosen action (dictionary V)',literal:'help out'},
    {ja:'==ことにしました==',role:'Active decision',literal:'I decided to',focus:true},
   ],
   contextSignals:['いろいろ考[かんが]えて','悩[なや]んだ結果[けっか]','〜ことにしました','〜ないことにしました'],
  },
  formation:{
   heading:'Attach plain dictionary form or ない-form to ことにする.',
   lead:'Use **〜ことにします** when making the choice right as you speak, and **〜ことにしました** to report a choice **already settled** (including one you just finalized).',
   chainTitle:'Positive & negative decision connections',
   chainKind:'transform',
   steps:[
    {form:'V 辞書形[じしょけい] / ない形[けい]',label:'行[い]く · 買[か]わない'},
    {form:'＋ こと',label:'行[い]くこと · 買[か]わないこと'},
    {form:'==にします / にしました==',label:'Decide / have decided',focus:true},
   ],
   tables:[
    {
     heading:'Three core uses of 〜ことにする',
     headers:['Purpose','Pattern','Example sentence','Meaning'],
     rows:[
      {
       cells:['Already decided','Dictionary V + ==ことにしました==','来年[らいねん]日本[にほん]へ==留学[りゅうがく]することにしました==。','I decided to study abroad in Japan next year.'],
       jaCols:[2],
       badge:{text:'Most common',tone:'mint'},
      },
      {
       cells:['Decided not to','V-ない + ==ことにしました==','高[たか]すぎるので、その時計[とけい]は==買[か]わないことにしました==。','It was too expensive, so I decided not to buy that watch.'],
       jaCols:[2],
       badge:{text:'Negative',tone:'sand'},
      },
      {
       cells:['Deciding on the spot','Dictionary V + ==ことにします==','もう遅[おそ]いので、今日[きょう]はここで==帰[かえ]ることにします==。','It’s late already, so I’ll decide to head home now.'],
       jaCols:[2],
      },
     ],
    },
   ],
   constraintNote:'**Key rule:** When choosing a **noun** (like ordering coffee at a café), drop こと and simply use **N にします** (`コーヒーにします`). Use **V ことにする** specifically for choosing an **action (verb)**.',
   qa:[
    {speaker:'A',ja:'夏休[なつやす]みの旅行[りょこう]、どこへ行[い]くか決[き]まりましたか。',translation:'Have you decided where to go for summer vacation?'},
    {speaker:'B',ja:'はい、家族[かぞく]と話[はな]し合[あ]って北海道[ほっかいどう]へ==行[い]くことにしました==。',translation:'Yes, after talking it over with my family, we decided to go to Hokkaido.'},
   ],
  },
  examples:{
   heading:'Decisive yet natural for sharing personal choices or group decisions.',
   lead:'Remember that past **ことにしました** does not mean the action already happened—only the **moment of deciding** is complete!',
   sentence:{
    label:'Sentence · Choosing a role at an event',
    ja:'受付[うけつけ]を==手伝[てつだ]うことにしました==。',
    translation:'I decided to help out at the reception desk.',
    note:'Highlights that the choice came directly from the speaker’s own decision.',
   },
   dialogue:{
    label:'Dialogue · Making a shopping choice',
    turns:[
     {speaker:'A',ja:'さっき見[み]たスニーカー、買[か]いますか。',translation:'Are you going to buy the sneakers we just saw?'},
     {speaker:'B',ja:'うーん、サイズが少[すこ]しきつかったので、==買[か]わないことにしました==。',translation:'Hmm, they were a bit tight, so I decided not to buy them.'},
    ],
    note:'買[か]わないことにしました is the go-to way to say you decided against something.',
   },
   reading:{
    label:'Short reading · Choosing a commute',
    ja:'新[あたら]しい会社[かいしゃ]は家[いえ]から自転車[じてんしゃ]で二十分[にじゅっぷん]くらいです。最初[さいしょ]は電車[でんしゃ]で通[かよ]うつもりでしたが、駅[えき]がとても込[こ]むので、自転車[じてんしゃ]で==通[かよ]うことにしました==。雨[あめ]の日[ひ]だけはバスに==乗[の]ることにします==。',
    translation:'My new office is about twenty minutes by bike from home. At first I intended to commute by train, but since the station gets so crowded, I decided to commute by bike. Only on rainy days will I opt to take the bus.',
    note:'通[かよ]うことにしました = settled decision; 乗[の]ることにします = situational choice.',
   },
   comparison:{
    heading:'Comparison · 〜ことにする vs 〜ことになる',
    columns:[
     {label:'〜ことにする (active choice)',tone:'mint'},
     {label:'〜ことになる (established result)',tone:'sky'},
    ],
    rows:[
     {aspect:'Who is spotlighted?',cells:['**The speaker / actor** making the choice','**The resulting arrangement** (external rule, situation, or consensus)']},
     {aspect:'Tone',cells:['Proactive, decisive (“I decided to…”)','Objective, modest (“It has been decided that…”)']},
     {aspect:'Example',ja:true,cells:['来月[らいげつ]東京[とうきょう]へ==引[ひ]っ越[こ]すことにしました==。','来月[らいげつ]東京[とうきょう]へ==引[ひ]っ越[こ]すことになりました==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Do not use ます-form before こと',
     wrong:'明日[あした]は家[いえ]で休[やす]みますことにしました。',
     right:'明日[あした]は家[いえ]で==休[やす]むことにしました==。',
     reason:'Before こと you must use **plain form** (休[やす]む or 休[やす]まない), never polite ます.',
    },
    {
     kind:'boundary',
     badge:'Confusing a company order with personal choice (ことになる)',
     wrong:'会社[かいしゃ]の命令[めいれい]で、来月[らいげつ]大阪[おおさか]へ転勤[てんきん]することにしました。',
     right:'会社[かいしゃ]の命令[めいれい]で、来月[らいげつ]大阪[おおさか]へ==転勤[てんきん]することになりました==。',
     reason:'Because the transfer comes from a company order rather than your own choice, use **ことになりました**.',
    },
   ],
  },
  writing:{
   heading:'Share one decision you made this week.',
   prompt:'Write 1–2 sentences using dictionary V / V-ない + ことにしました along with a brief reason.',
   starter:'（reason）ので、（dictionary V / V-ない）==ことにしました==。',
   aids:[
    {ja:'〜ので',meaning:'because…'},
    {ja:'参加[さんか]する',meaning:'join'},
    {ja:'やめる',meaning:'quit / cancel'},
    {ja:'買[か]わない',meaning:'not buy'},
    {ja:'通[かよ]う',meaning:'commute'},
   ],
   placeholder:'Write about your decision here…',
   rubric:[
    'Uses plain dictionary or ない-form before ことにしました.',
    'Represents an active personal choice rather than an external mandate.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Decide yes',value:'Dictionary V + ==ことにしました==',isJa:true},
    {key:'Decide no',value:'V-ない + ==ことにしました==',isJa:true},
    {key:'Right now',value:'Dictionary V + ==ことにします==',isJa:true},
    {key:'Register',value:'Spoken & Written'},
   ],
   exceptionTitle:'Choosing a noun vs a verb',
   exceptionBody:'To pick an item/menu use **N にします**; to decide on an action (verb) use **V ことにします / ことにしました**.',
   reminder:{ja:'健康[けんこう]のために毎日[まいにち]==歩[ある]くことにしました==。',translation:'For my health, I decided to walk every day.'},
   relatedTitle:'Decision pattern family',
   related:[
    {ja:'〜ことになる',meaning:'established outcome'},
    {ja:'〜ことにしている',meaning:'personal rule'},
    {ja:'N にする',meaning:'choose a noun'},
   ],
  },
  practiceLead:'Use plain form (dictionary or ない) before ことにする and distinguish an active choice (ことにする) from an established outcome (ことになる).',
 },

 G012:{
  id:'G012',
  strandLabel:'Ability, Plans & Intentions · Established Outcome (ことになる)',
  meaning:{
   heading:'Report a decision or arrangement set by an external party or circumstance.',
   lead:'When a company transfer is decided, rain moves an event indoors, or a meeting reaches a conclusion, use ==〜ことになる== (**〜ことになりました**)! Even if you participated in the discussion, **ことになりました** shifts the spotlight onto the **established outcome**, sounding objective and modest in Japanese.',
   beforeAfter:{
    beforeLabel:'Highlighting active choosing (ことにしました)',
    beforeText:'体育館[たいいくかん]で活動[かつどう]を行[おこな]うことにしました。',
    beforeIsJapanese:true,
    beforeSub:'We decided to hold the activity in the gym. (Focus on choosing)',
    afterLabel:'Highlighting established result (ことになりました)',
    afterJa:'雨[あめ]のため、体育館[たいいくかん]で活動[かつどう]を==行[おこな]うことになりました==。',
    afterSub:'Due to rain, it has been decided to hold the activity in the gym.',
   },
   breakdownTitle:'Sentence breakdown · reason + dictionary V + ことになりました',
   tokens:[
    {ja:'雨[あめ]のため',role:'Reason / circumstance',literal:'due to rain'},
    {ja:'体育館[たいいくかん]で活動[かつどう]を行[おこな]う',role:'Established plan (dictionary V)',literal:'hold activity in gym'},
    {ja:'==ことになりました==',role:'Established outcome',literal:'it was decided that',focus:true},
   ],
   contextSignals:['雨[あめ]のため (due to rain)','急[きゅう]に (suddenly)','来月[らいげつ]から','〜ことになっています (standing rule)'],
  },
  formation:{
   heading:'Attach plain dictionary form or ない-form to ことになる.',
   lead:'Keep two endings distinct: ==〜ことになりました== announces a **newly established decision** (e.g., a transfer just announced), while ==〜ことになっています== states a **standing rule or existing arrangement** (e.g., dorm rules).',
   chainTitle:'New decision vs standing rule',
   chainKind:'transform',
   steps:[
    {form:'V 辞書形[じしょけい] / ない形[けい]',label:'行[おこな]う · 吸[す]わない'},
    {form:'＋ こと',label:'行[おこな]うこと · 吸[す]わないこと'},
    {form:'==になりました / になっています==',label:'New outcome / standing rule',focus:true},
   ],
   tables:[
    {
     heading:'Three core uses of 〜ことになる',
     headers:['Situation','Pattern','Example sentence','Meaning'],
     rows:[
      {
       cells:['New decision / news','Dictionary V + ==ことになりました==','来月[らいげつ]から東京[とうきょう]で==働[はたら]くことになりました==。','It has been arranged that I’ll work in Tokyo from next month.'],
       jaCols:[2],
       badge:{text:'New update',tone:'mint'},
      },
      {
       cells:['Cancellation','V-ない + ==ことになりました==','台風[たいふう]で試合[しあい]は==行[おこな]わないことになりました==。','Due to the typhoon, it was decided not to hold the match.'],
       jaCols:[2],
       badge:{text:'Negative',tone:'sand'},
      },
      {
       cells:['Standing rule','V + ==ことになっています==','この建物[たてもの]では靴[くつ]を==脱[ぬ]ぐことになっています==。','The rule in this building is to take off your shoes.'],
       jaCols:[2],
      },
     ],
    },
   ],
   constraintNote:'**Key rule:** In Japan, **〜ことになりました** is also commonly used for personal announcements like marriage (`結婚[けっこん]することになりました`) because it sounds softer and less self-centered.',
   qa:[
    {speaker:'A',ja:'来週[らいしゅう]の発表[はっぴょう]、誰[だれ]が担当[たんとう]しますか。',translation:'Who is in charge of next week’s presentation?'},
    {speaker:'B',ja:'私[わたし]が最初[さいしょ]に==話[はな]すことになりました==。',translation:'It has been arranged that I will speak first.'},
   ],
  },
  examples:{
   heading:'Heard constantly in campus notices, workplace updates, and facility rules.',
   lead:'Notice how **ことになりました** marks a new change while **ことになっています** states an ongoing rule.',
   sentence:{
    label:'Sentence · Venue change notice',
    ja:'雨[あめ]のため、体育館[たいいくかん]で活動[かつどう]を==行[おこな]うことになりました==。',
    translation:'Because of the rain, it was decided to hold the activity in the gym.',
    note:'Spotlights the final arrangement triggered by weather.',
   },
   dialogue:{
    label:'Dialogue · Coworker’s transfer news',
    turns:[
     {speaker:'A',ja:'佐藤[さとう]さん、大阪[おおさか]へ==転勤[てんきん]することになった==そうですね。',translation:'Sato-san, I heard you’re being transferred to Osaka?'},
     {speaker:'B',ja:'はい、急[きゅう]ですが来月[らいげつ]から==行[い]くことになりました==。',translation:'Yes, it’s sudden, but it’s been decided I’ll go starting next month.'},
    ],
    note:'Before そうです, the plain past form ことになった is used.',
   },
   reading:{
    label:'Short reading · Library policy notice',
    ja:'来月[らいげつ]から図書館[としょかん]の開館時間[かいかんじかん]が少[すこ]し==変[か]わることになりました==。平日[へいじつ]は夜[よる]九時[くじ]まで==利用[りよう]できることになりました==。なお、閲覧室[えつらんしつ]では飲[の]み物[もの]を==飲[の]まないことになっています==ので、ご注意[ちゅうい]ください。',
    translation:'Starting next month, it has been decided that library hours will change slightly. On weekdays, it will be open until nine at night. Please also note that the rule in the reading room is no drinks.',
    note:'変[か]わることになりました = new change; 飲[の]まないことになっています = standing rule.',
   },
   comparison:{
    heading:'Comparison · 〜ことになりました vs 〜ことになっています vs 〜ことにしました',
    columns:[
     {label:'〜ことになりました',tone:'mint'},
     {label:'〜ことになっています',tone:'sky'},
     {label:'〜ことにしました',tone:'sand'},
    ],
    rows:[
     {aspect:'Source & timing',cells:['**New arrangement** (external / consensus)','**Standing rule / schedule** already in effect','**Active choice** made by the speaker']},
     {aspect:'Typical uses',cells:['Transfers, venue shifts, marriage','Building rules, set timetables','Diets, purchases, study plans']},
     {aspect:'Example',ja:true,cells:['会議[かいぎ]は延期[えんき]==することになりました==。','ここでは禁煙[きんえん]==することになっています==。','明日[あした]から==走[はし]ることにしました==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Do not use て-form before こと',
     wrong:'来週[らいしゅう]、京都[きょうと]へ出張[しゅっちょう]してことになりました。',
     right:'来週[らいしゅう]、京都[きょうと]へ==出張[しゅっちょう]することになりました==。',
     reason:'Before こと you need **dictionary form** or **plain ない-form**, never て-form or ます-form.',
    },
    {
     kind:'boundary',
     badge:'Standing rule vs new announcement',
     wrong:'この寮[りょう]では十一時[じゅういちじ]に門[もん]が閉[し]まることになりました。',
     right:'この寮[りょう]では十一時[じゅういちじ]に門[もん]が==閉[し]まることになっています==。',
     reason:'To explain an established dorm curfew, use **ことになっています** (unless the curfew was just changed today).',
    },
   ],
  },
  writing:{
   heading:'Announce a plan change or a rule at your school or workplace.',
   prompt:'Write 1–2 sentences using dictionary V / V-ない + ことになりました (new update) or ことになっています (standing rule).',
   starter:'（reason / place）で、（dictionary V / V-ない）==ことになりました==。',
   aids:[
    {ja:'雨[あめ]のため',meaning:'due to rain'},
    {ja:'来月[らいげつ]から',meaning:'from next month'},
    {ja:'行[おこな]う',meaning:'hold (an event)'},
    {ja:'変更[へんこう]する',meaning:'change'},
    {ja:'ことになっています',meaning:'the rule is…'},
   ],
   placeholder:'Write your update or rule announcement here…',
   rubric:[
    'Uses plain dictionary or ない-form before ことになる.',
    'Correctly chooses ことになりました (new arrangement) vs ことになっています (standing rule).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'New outcome',value:'Dictionary V / V-ない + ==ことになりました==',isJa:true},
    {key:'Standing rule',value:'Dictionary V / V-ない + ==ことになっています==',isJa:true},
    {key:'Tone',value:'Focuses on outcome, not personal ego'},
    {key:'Register',value:'Spoken & Written (Polite / Business)'},
   ],
   exceptionTitle:'Contrast with ことにしました',
   exceptionBody:'**ことにしました** = I chose it myself; **ことになりました** = it ended up decided (by external factors, consensus, or circumstances).',
   reminder:{ja:'来月[らいげつ]から日本[にほん]で==働[はたら]くことになりました==。',translation:'It has been decided that I’ll work in Japan from next month.'},
   relatedTitle:'Decision pattern family',
   related:[
    {ja:'〜ことにする',meaning:'decide for oneself'},
    {ja:'〜ことにしている',meaning:'personal rule'},
    {ja:'〜予定[よてい]だ',meaning:'arranged schedule'},
   ],
  },
  practiceLead:'Use plain form before こと, and distinguish a newly established arrangement (ことになりました) from a standing rule (ことになっています) or personal choice (ことにしました).',
 },

 G013:{
  id:'G013',
  strandLabel:'Ability, Plans & Intentions · Personal Rule (ことにしている)',
  meaning:{
   heading:'State a personal rule or routine you consistently stick to.',
   lead:'Do you live by a personal rule—like **“I make it a rule to read five pages before bed”** or **“I never check work email on weekends”**? That is ==〜ことにしている== (**〜ことにしています**): a personal choice (`ことにする`) turned into an **ongoing self-imposed rule**.',
   beforeAfter:{
    beforeLabel:'One-time initial decision (ことにしました)',
    beforeText:'前日[ぜんじつ]に必要[ひつよう]な物[もの]を用意[ようい]することにしました。',
    beforeIsJapanese:true,
    beforeSub:'I decided to prepare what I need the day before.',
    afterLabel:'Ongoing personal rule (ことにしています)',
    afterJa:'活動[かつどう]の前日[ぜんじつ]に必要[ひつよう]な物[もの]を==用意[ようい]することにしています==。',
    afterSub:'I make it a personal rule to prepare what I need the day before every activity.',
   },
   breakdownTitle:'Sentence breakdown · plain verb + ことにしています',
   tokens:[
    {ja:'活動[かつどう]の前日[ぜんじつ]に',role:'When the rule applies',literal:'the day before an activity'},
    {ja:'必要[ひつよう]な物[もの]を用意[ようい]する',role:'Personal rule (dictionary V)',literal:'prepare needed items'},
    {ja:'==ことにしています==',role:'Ongoing personal rule',literal:'I make it a rule to',focus:true},
   ],
   contextSignals:['いつも (always)','毎日[まいにち] / 毎週[まいしゅう]','必[かなら]ず (without fail)','〜ないことにしている'],
  },
  formation:{
   heading:'Attach plain dictionary form or ない-form to ことにしている.',
   lead:'The standard polite form is ==〜ことにしています== (works cleanly with **V-ない** for personal “don’ts”). For a personal rule you used to follow in the past, use **〜ことにしていました**.',
   chainTitle:'Forming a self-made routine rule',
   chainKind:'transform',
   steps:[
    {form:'V 辞書形[じしょけい] / ない形[けい]',label:'用意[ようい]する · 飲[の]まない'},
    {form:'＋ ことに',label:'用意[ようい]することに'},
    {form:'==しています==',label:'Personal rule kept consistently',focus:true},
   ],
   tables:[
    {
     heading:'Three variations of 〜ことにしている',
     headers:['Purpose','Pattern','Example sentence','Meaning'],
     rows:[
      {
       cells:['Positive rule','Dictionary V + ==ことにしています==','朝[あさ]起[お]きたら、まず水[みず]を==飲[の]むことにしています==。','I make it a rule to drink water right after waking up.'],
       jaCols:[2],
       badge:{text:'Positive',tone:'mint'},
      },
      {
       cells:['Personal “don’t”','V-ない + ==ことにしています==','休[やす]みの日[ひ]は仕事[しごと]のメールを==見[み]ないことにしています==。','I make it a rule not to check work email on days off.'],
       jaCols:[2],
       badge:{text:'Negative',tone:'sand'},
      },
      {
       cells:['Past personal rule','V + ==ことにしていました==','学生[がくせい]のころは毎日[まいにち]自炊[じすい]==することにしていました==。','Back in college I made it a rule to cook for myself every day.'],
       jaCols:[2],
      },
     ],
    },
   ],
   constraintNote:'**Key rule:** Never mix up **〜ことにしています** (a rule **you set for yourself**) with **〜ことになっています** (a rule **set by your school, office, or society**)!',
   qa:[
    {speaker:'A',ja:'毎日[まいにち]元気[げんき]ですね。何[なに]か秘訣[ひけつ]がありますか。',translation:'You always look so energetic. What’s your secret?'},
    {speaker:'B',ja:'どんなに忙[いそが]しくても、七時間[ななじかん]は==寝[ね]ることにしています==。',translation:'No matter how busy I am, I make it a rule to sleep at least seven hours.'},
   ],
  },
  examples:{
   heading:'Shows personal discipline, work-life boundaries, and consistent routines.',
   lead:'Because it builds on **ことにする**, it sounds firmer and more principled than the gentler ようにしています.',
   sentence:{
    label:'Sentence · Routine preparation rule',
    ja:'ボランティア活動[かつどう]の前日[ぜんじつ]に、必要[ひつよう]な物[もの]を==用意[ようい]することにしています==。',
    translation:'I make it a rule to get everything ready the day before every volunteer activity.',
    note:'用意[ようい]する + ことにしています reflects a consistent personal standard.',
   },
   dialogue:{
    label:'Dialogue · Coworkers at lunch',
    turns:[
     {speaker:'A',ja:'今日[きょう]もお弁当[べんとう]ですか。すごいですね！',translation:'Homemade lunch again today? Impressive!'},
     {speaker:'B',ja:'節約[せつやく]のために、平日[へいじつ]はお弁当[べんとう]を==作[つく]ることにしています==。',translation:'To save money, I make it a rule to pack lunch on weekdays.'},
    ],
    note:'Sounds more firmly established than 作[つく]るようにしています.',
   },
   reading:{
    label:'Short reading · How Ari stays balanced',
    ja:'私[わたし]は毎日[まいにち]の生活[せいかつ]で二[ふた]つ大切[たいせつ]にしていることがあります。一[ひと]つ目[め]は、毎朝[まいあさ]三十分[さんじゅっぷん]散歩[さんぽ]==することにしています==。二[ふた]つ目[め]は、夜[よる]十時[じゅうじ]を過[す]ぎたら甘[あま]いものを==食[た]べないことにしています==。このルールのおかげで、体調[たいちょう]がとてもいいです。',
    translation:'There are two habits I stick to every day. First, I make it a rule to walk for thirty minutes every morning. Second, I make it a rule not to eat sweets after ten at night. Thanks to these rules, I feel great.',
    note:'Pairs a positive rule (散歩[さんぽ]する) with a personal boundary (食[た]べない) using ことにしています.',
   },
   comparison:{
    heading:'Comparison · 〜ことにしています vs 〜ことになっています vs 〜ようにしています',
    columns:[
     {label:'〜ことにしています',tone:'mint'},
     {label:'〜ことになっています',tone:'sky'},
     {label:'〜ようにしています',tone:'sand'},
    ],
    rows:[
     {aspect:'Rule maker',cells:['**Yourself** (personal rule)','**External authority** (office, school, law)','**Yourself** (ongoing effort)']},
     {aspect:'Firmness',cells:['**Firm** (“I make it a rule to”)','**Official / objective** (“The rule is”)','**Gentler** (“I try my best to”)']},
     {aspect:'Example',ja:true,cells:['毎日[まいにち]==走[はし]ることにしています==。','制服[せいふく]を==着[き]ることになっています==。','毎日[まいにち]==走[はし]るようにしています==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Do not use ません before こと',
     wrong:'平日[へいじつ]はお酒[さけ]を飲[の]みませんことにしています。',
     right:'平日[へいじつ]はお酒[さけ]を==飲[の]まないことにしています==。',
     reason:'Use **plain ない-form** (飲[の]まない) before ことにしています, never polite ません.',
    },
    {
     kind:'boundary',
     badge:'Company rule vs personal rule',
     wrong:'この会社[かいしゃ]では九時[くじ]に出社[しゅっしゃ]することにしています。',
     right:'この会社[かいしゃ]では九時[くじ]に==出社[しゅっしゃ]することになっています==。',
     reason:'Office start times are set by the company, not as a personal rule—use **ことになっています**.',
    },
   ],
  },
  writing:{
   heading:'Write one personal rule or boundary you stick to.',
   prompt:'Write 1–2 sentences using dictionary V / V-ない + ことにしています about studying, spending, or resting.',
   starter:'私[わたし]は（time / situation）は（dictionary V / V-ない）==ことにしています==。',
   aids:[
    {ja:'毎日[まいにち]',meaning:'every day'},
    {ja:'休[やす]みの日[ひ]は',meaning:'on days off'},
    {ja:'確認[かくにん]する',meaning:'check / confirm'},
    {ja:'見[み]ない',meaning:'not look at'},
    {ja:'節約[せつやく]のために',meaning:'to save money'},
   ],
   placeholder:'Write your personal rule here…',
   rubric:[
    'Uses plain dictionary or ない-form before ことにしています.',
    'Describes a self-imposed rule rather than an external regulation (ことになっています).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Positive rule',value:'Dictionary V + ==ことにしています==',isJa:true},
    {key:'Personal don’t',value:'V-ない + ==ことにしています==',isJa:true},
    {key:'Past rule',value:'V + ==ことにしていました==',isJa:true},
    {key:'Register',value:'Spoken & Written'},
   ],
   exceptionTitle:'Personal rule vs external rule',
   exceptionBody:'**ことにしています** = rule you set for yourself; **ことになっています** = official rule set by an outside party.',
   reminder:{ja:'寝[ね]る前[まえ]に十分[じゅっぷん]本[ほん]を==読[よ]むことにしています==。',translation:'I make it a rule to read for ten minutes before bed.'},
   relatedTitle:'Habit & decision family',
   related:[
    {ja:'〜ことにする',meaning:'initial decision'},
    {ja:'〜ことになっている',meaning:'external rule'},
    {ja:'〜ようにしている',meaning:'gentle ongoing effort'},
   ],
  },
  practiceLead:'Use plain form before ことにしています, and distinguish a personal rule (ことにしています) from an initial choice (ことにしました) and an external rule (ことになっています).',
 },
};
