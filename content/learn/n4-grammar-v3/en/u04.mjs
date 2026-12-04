export default {
 G021:{
  id:'G021',
  strandLabel:'Interaction & Politeness · Giving Favors (てあげる)',
  meaning:{
   heading:'Express doing a kind action for someone else.',
   lead:'When you carry a friend’s heavy bag, read to a younger sibling, or fix a friend’s bike, the favor flows **outward from you to someone else**—and that is ==〜てあげる== (**〜てあげます**)! Remember one golden Japanese etiquette rule: **never say 〜てあげます directly to a boss, teacher, or stranger**, as it can sound patronizing.',
   visual:{
    mode:'perspective',
    actorRole:'Giver subject (は / が)',
    actorJa:'私[わたし]は',
    actorSub:'Me / the helper',
    actionJa:'重[おも]い荷物[にもつ]を運[はこ]んで==あげました==',
    actionLabel:'Favor flows outward to someone else',
    targetRole:'Beneficiary (に)',
    targetJa:'アユに',
    targetSub:'Friend / younger sibling / other',
   },
   breakdownTitle:'Sentence breakdown · giver は + beneficiary に + V-てあげる',
   tokens:[
    {ja:'私[わたし]は',role:'Giver subject',literal:'I'},
    {ja:'アユに',role:'Beneficiary (must use に)',literal:'for Ayu'},
    {ja:'重[おも]い荷物[にもつ]を運[はこ]んで==あげました==',role:'Favor (V-て + あげる)',literal:'carried the heavy bags',focus:true},
   ],
   contextSignals:['私[わたし]は〜に','弟[おとうと]に / 妹[いもうと]に / 友達[ともだち]に','〜てあげたよ (casual)','To superiors: use 〜ましょうか'],
  },
  formation:{
   heading:'Put the main verb in て-form, then attach あげる.',
   lead:'**あげる** conjugates like a Group 2 verb (**あげます・あげました・あげない・あげた**). For pets, plants, or much younger children, casual **やる** (`〜てやる`) is sometimes used, but **〜てあげる** is the standard safe form at N4.',
   chainTitle:'Formation flow · V-て + あげる',
   chainKind:'transform',
   steps:[
    {form:'運[はこ]ぶ',label:'Dictionary form'},
    {form:'運[はこ]んで',label:'て-form'},
    {form:'==運[はこ]んであげる==',label:'Carry (as a favor)',focus:true},
   ],
   tables:[
    {
     heading:'Using 〜てあげる & polite offers to superiors',
     headers:['Situation','Pattern','Example sentence','Note'],
     rows:[
      {
       cells:['For a sibling / child','V-て + ==あげました==','弟[おとうと]に漢字[かんじ]を==教[おし]えてあげました==。','Warm & natural'],
       jaCols:[2],
       badge:{text:'Safe',tone:'mint'},
      },
      {
       cells:['Between third parties','B は C に V-て + ==あげた==','兄[あに]が祖母[そぼ]の荷物[にもつ]を==持[も]ってあげました==。','Reporting someone else’s favor'],
       jaCols:[2],
      },
      {
       cells:['Offering to a boss / teacher','Switch to ==〜ましょうか==','お荷物[にもつ]を==お持[も]ちしましょうか==。','Never use 〜てあげます!'],
       jaCols:[2],
       badge:{text:'Keigo etiquette',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Key rule:** (1) **〜てあげる** can NEVER be used when the recipient is **私[わたし]** (me) or my own family—use **〜てくれる** instead. (2) When offering help directly to a boss, teacher, or stranger, avoid `手伝[てつだ]ってあげますか` and offer gently with **手伝[てつだ]いましょうか** (“Shall I help you?”).',
   qa:[
    {speaker:'A',ja:'昨日[きのう]の午後[ごご]、何[なに]をしていたの？',translation:'What were you up to yesterday afternoon?'},
    {speaker:'B',ja:'妹[いもうと]の宿題[しゅくだい]を==手伝[てつだ]ってあげた==よ。',translation:'I helped my younger sister with her homework.'},
   ],
  },
  examples:{
   heading:'Used when talking about favors you or another person did for peers or younger family.',
   lead:'Notice who receives the favor: younger siblings, close friends, children, or third-party reporting.',
   sentence:{
    label:'Sentence · Helping a close friend',
    ja:'私[わたし]はアユに重[おも]い荷物[にもつ]を==運[はこ]んであげました==。',
    translation:'I carried the heavy luggage for Ayu.',
    note:'The benefit flows outward from 私[わたし] to アユ, so てあげました fits.',
   },
   dialogue:{
    label:'Dialogue · Close friends caught in the rain',
    turns:[
     {speaker:'A',ja:'わあ、傘[かさ]を忘[わす]れちゃった！',translation:'Oh no, I forgot my umbrella!'},
     {speaker:'B',ja:'駅[えき]まで一緒[いっしょ]に==入[い]れてあげる==よ。',translation:'I’ll share mine with you all the way to the station.'},
    ],
    note:'With close friends, 〜てあげるよ sounds warm and caring.',
   },
   reading:{
    label:'Short reading · Younger sister’s birthday',
    ja:'日曜日[にちようび]は妹[いもうと]の誕生日[たんじょうび]でした。私[わたし]は妹[いもうと]が大好[だいす]きなチョコレートケーキを==作[つく]ってあげました==。父[ちち]は記念[きねん]の写真[しゃしん]をたくさん==撮[と]ってあげました==。妹[いもうと]がとても喜[よろこ]んでくれてうれしかったです。',
    translation:'Sunday was my younger sister’s birthday. I baked her favorite chocolate cake for her. My dad took lots of commemorative photos for her. I was so happy to see how delighted she was.',
    note:'作[つく]ってあげました (me → sister) and 撮[と]ってあげました (dad → sister) both direct favors toward the sister.',
   },
   comparison:{
    heading:'Comparison · 〜てあげる vs 〜てくれる vs 〜ましょうか',
    columns:[
     {label:'〜てあげる',tone:'mint'},
     {label:'〜てくれる',tone:'sky'},
     {label:'〜ましょうか',tone:'sand'},
    ],
    rows:[
     {aspect:'Direction',cells:['**Me → Someone else**','**Someone else → Me**','**Offering help** politely']},
     {aspect:'Safe for superiors?',cells:['**No!** (sounds condescending)','Upgrade to **〜てくださる**','**Yes, very polite**']},
     {aspect:'Example',ja:true,cells:['弟[おとうと]に==教[おし]えてあげた==。','友達[ともだち]が==教[おし]えてくれた==。','私[わたし]が==持[も]ちましょうか==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Reversed direction: speaker is the beneficiary',
     wrong:'友達[ともだち]が私[わたし]に駅[えき]まで送[おく]ってあげました。',
     right:'友達[ともだち]が私[わたし]を駅[えき]まで==送[おく]ってくれました==。',
     reason:'When a favor flows **toward me**, あげる is impossible—always use **〜てくれる**.',
    },
    {
     kind:'boundary',
     badge:'Patronizing when offering help to a teacher or boss',
     wrong:'先生[せんせい]、そのかばんを持[も]ってあげます。',
     right:'先生[せんせい]、そのかばんを==お持[も]ちしましょうか==。',
     reason:'Saying てあげます directly to a superior sounds boastful (“I’ll do you the favor of…”). Offer with **〜ましょうか** or **お〜しましょうか**.',
    },
   ],
  },
  writing:{
   heading:'Share one favor you did for a sibling, friend, or family member.',
   prompt:'Write 1–2 sentences using （私[わたし]は）Person に + V-てあげました (or てあげた).',
   starter:'私[わたし]は（friend / sibling）に（object）を（V-て）==あげました==。',
   aids:[
    {ja:'弟[おとうと]に / 妹[いもうと]に',meaning:'for my younger sibling'},
    {ja:'友達[ともだち]に',meaning:'for my friend'},
    {ja:'教[おし]えてあげる',meaning:'teach / show'},
    {ja:'作[つく]ってあげる',meaning:'make for'},
    {ja:'貸[か]してあげる',meaning:'lend to'},
   ],
   placeholder:'Write about a favor you did for someone…',
   rubric:[
    'The beneficiary is someone else (marked with に), never 私[わたし].',
    'Uses て-form before あげました and avoids addressing a superior directly.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Core pattern',value:'Aは Bに V-て + ==あげる==',isJa:true},
    {key:'Polite past',value:'V-て + ==あげました==',isJa:true},
    {key:'Direction',value:'Me / other → Someone else (not me)'},
    {key:'Register',value:'Close friends / younger / reporting'},
   ],
   exceptionTitle:'Watch etiquette with superiors!',
   exceptionBody:'Never say **〜てあげます** directly to bosses, teachers, or elders—offer politely with **〜ましょうか** instead.',
   reminder:{ja:'妹[いもうと]に自転車[じてんしゃ]を==直[なお]してあげました==。',translation:'I fixed my younger sister’s bicycle for her.'},
   relatedTitle:'Giving & receiving family',
   related:[
    {ja:'〜てくれる',meaning:'someone helps me'},
    {ja:'〜てもらう',meaning:'I receive help'},
    {ja:'〜ましょうか',meaning:'polite offer to help'},
   ],
  },
  practiceLead:'Make sure 〜てあげる points outward to someone else (never to me), and switch to 〜ましょうか when offering help to a superior.',
 },

 G022:{
  id:'G022',
  strandLabel:'Interaction & Politeness · Favors for Me (てくれる)',
  meaning:{
   heading:'Highlight someone else doing a kind action for you or your side.',
   lead:'In Japanese, reporting a favor with a plain verb (**ミカが本[ほん]を貸[か]しました**) sounds flat and detached. Adding ==〜てくれる== keeps the **helper as the subject** while building in warmth and gratitude: “Mika kindly lent it **to me**.”',
   visual:{
    mode:'perspective',
    actorRole:'Helper subject (が / は)',
    actorJa:'ミカが',
    actorSub:'Someone else (kind initiative)',
    actionJa:'参考書[さんこうしょ]を貸[か]して==くれた==',
    actionLabel:'Favor flows inward toward me',
    targetRole:'Recipient (often omitted)',
    targetJa:'（私[わたし]に）',
    targetSub:'Me / my close family',
   },
   breakdownTitle:'Sentence breakdown · who helps whom',
   tokens:[
    {ja:'ミカが',role:'Helper subject',literal:'Mika (took the initiative)'},
    {ja:'（私[わたし]に）参考書[さんこうしょ]を貸[か]して',role:'Kind action (V-て)',literal:'lent a reference book'},
    {ja:'==くれました==',role:'Inward direction + gratitude',literal:'kindly did for me',focus:true},
   ],
   contextSignals:['友達[ともだち]が / 母[はは]が / 店員[てんいん]が','私[わたし]に is usually omitted','Warmth / appreciation'],
  },
  formation:{
   heading:'Put the main verb in て-form, then attach くれる.',
   lead:'Because **くれる** itself already means “toward me / my side,” **私[わたし]に** is almost always dropped in natural conversation—unless the beneficiary is a family member such as **妹[いもうと]に** (“for my younger sister”).',
   chainTitle:'Formation flow · V-て + くれる',
   chainKind:'transform',
   steps:[
    {form:'貸[か]す',label:'Dictionary form'},
    {form:'貸[か]して',label:'て-form'},
    {form:'==貸[か]してくれる==',label:'Kindly lend (for me)',focus:true},
   ],
   tables:[
    {
     heading:'Forms & politeness levels of 〜てくれる',
     headers:['Form / Setting','Pattern','Example sentence','Meaning & Nuance'],
     rows:[
      {
       cells:['Polite past','V-て + ==くれました==','荷物[にもつ]を==運[はこ]んでくれました==。','(They) carried my bags for me.'],
       jaCols:[2],
       badge:{text:'Most common',tone:'mint'},
      },
      {
       cells:['Casual past','V-て + ==くれた==','机[つくえ]を==組[く]み立[た]ててくれた==よ。','(They) put the desk together for me.'],
       jaCols:[2],
      },
      {
       cells:['Past negative','V-て + ==くれなかった==','答[こた]えを==教[おし]えてくれなかった==。','(They) would not tell me the answer.'],
       jaCols:[2],
      },
      {
       cells:['From boss / teacher','V-て + ==くださいました==','部長[ぶちょう]が書類[しょるい]を==直[なお]してくださいました==。','The manager kindly corrected my document.'],
       jaCols:[2],
       badge:{text:'Honorific Keigo',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Key rule:** **〜てくれる** is strictly for favors from **someone else → me / my side**. Never use くれる when you are the giver. For bosses or teachers in formal settings, elevate to **〜てくださる**.',
   qa:[
    {speaker:'A',ja:'新[あたら]しい机[つくえ]はもう使[つか]える？',translation:'Can you use your new desk yet?'},
    {speaker:'B',ja:'うん、アユが昨日[きのう]==組[く]み立[た]ててくれた==よ。',translation:'Yes, Ayu put it together for me yesterday.'},
   ],
  },
  examples:{
   heading:'Used whenever you want to appreciate help from friends, family, or people around you.',
   lead:'Notice that **私[わたし]に** never appears in any of the three examples below, yet listeners immediately know the speaker is the beneficiary thanks to ==くれる==.',
   sentence:{
    label:'Sentence · Help on moving day',
    ja:'ケンが私[わたし]の重[おも]いスーツケースを三階[さんがい]まで==運[はこ]んでくれました==。',
    translation:'Ken carried my heavy suitcase up to the third floor for me.',
    note:'私[わたし]の already makes the beneficiary obvious, so repeating 私[わたし]に is unnecessary.',
   },
   dialogue:{
    label:'Dialogue · Close friends (casual)',
    turns:[
     {speaker:'A',ja:'この写真[しゃしん]、すごくきれいに撮[と]れているね！',translation:'This photo turned out really nicely!'},
     {speaker:'B',ja:'ありがとう。近[ちか]くにいた親切[しんせつ]な人[ひと]が==撮[と]ってくれた==んだ。',translation:'Thanks. A kind person nearby took it for me.'},
    ],
    note:'Spots the stranger’s generosity by placing them as the subject (人[ひと]が).',
   },
   reading:{
    label:'Short reading · Moving-day diary entry',
    ja:'今日[きょう]は引[ひ]っ越[こ]しの日[ひ]だった。朝[あさ]から友達[ともだち]が部屋[へや]の片付[かたづ]けを==手伝[てつだ]ってくれた==。隣[となり]の山本[やまもと]さんも冷[つめ]たい麦茶[むぎちゃ]を==持[も]って来[き]てくれて==、とてもうれしかった。今度[こんど]お礼[れい]にお菓子[かし]を渡[わた]そうと思[おも]う。',
    translation:'Today was moving day. My friends helped tidy my room from the morning. My next-door neighbor Mr. Yamamoto also brought over cold barley tea for me, which made me really happy. Next time I want to give him some snacks as a thank-you.',
    note:'手伝[てつだ]ってくれた and 持[も]って来[き]てくれて connect two kind gestures from different people that both warm the speaker’s heart.',
   },
   comparison:{
    heading:'Quick Choice Map · 3 Directions of Favors',
    columns:[
     {label:'〜てくれる',tone:'mint'},
     {label:'〜てもらう',tone:'sky'},
     {label:'〜てあげる',tone:'sand'},
    ],
    rows:[
     {aspect:'Direction',cells:['**Someone else → Me**','**Someone else → Me**','**Me → Someone else**']},
     {aspect:'Subject (は / が)',cells:['**Helper** (ミカが…)','**Recipient / Me** (私[わたし]はミカに…)','**Giver / Me** (私[わたし]は弟[おとうと]に…)']},
     {aspect:'Nuance',cells:['Highlights the helper’s **kind initiative**','Focuses on **me receiving / asking for** help','**I give** a favor (avoid toward superiors!)']},
     {aspect:'Honorific',ja:true,cells:['==〜てくださる==','==〜ていただく==','〜てさしあげる']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Reversed direction of favor',
     wrong:'私[わたし]が友達[ともだち]に日本語[にほんご]を教[おし]えてくれました。',
     right:'私[わたし]が友達[ともだち]に日本語[にほんご]を==教[おし]えてあげました==。',
     reason:'くれる always points **inward toward my side**—it can never be used when 私[わたし] is the one helping.',
    },
    {
     kind:'boundary',
     badge:'Too casual for a boss (use くださる)',
     wrong:'部長[ぶちょう]がレポートをチェックしてくれました。',
     right:'部長[ぶちょう]がレポートを==チェックしてくださいました==。',
     reason:'Grammatically valid, yet for a boss or teacher in a formal setting, **〜てくださる** is much more respectful. For unwelcome actions, use the passive 〜られる.',
    },
   ],
  },
  writing:{
   heading:'Share one small favor someone did for you this week.',
   prompt:'Think of a helpful gesture from a friend, family member, or someone nearby. Write 1–2 sentences with that person as the subject + 〜てくれました (or 〜てくれた).',
   starter:'（Person）が（object）を（V-て）==くれました==。',
   aids:[
    {ja:'友達[ともだち]が',meaning:'friend'},
    {ja:'母[はは]が',meaning:'mother'},
    {ja:'手伝[てつだ]う',meaning:'help'},
    {ja:'貸[か]す',meaning:'lend'},
    {ja:'教[おし]えてくれる',meaning:'teach / show me'},
   ],
   placeholder:'Write your thank-you or favor sentence here…',
   rubric:[
    'The subject (が / は) is someone else (the helper), not 私[わたし].',
    'Uses V-て + くれました / くれた (or くださいました if the helper is a boss or teacher).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Core pattern',value:'Bが（私[わたし]に）V-て + ==くれる==',isJa:true},
    {key:'Polite past',value:'V-て + ==くれました==',isJa:true},
    {key:'Honorific',value:'V-て + ==くださいます==',isJa:true},
    {key:'Register',value:'Spoken & Written (Peers)'},
   ],
   exceptionTitle:'Remember the boundaries',
   exceptionBody:'**〜てくれる** always points **Outside → Me/My family**. Never use it when you are the giver, never for annoying events, and upgrade to **〜てくださる** for superiors.',
   reminder:{ja:'友達[ともだち]が駅[えき]まで==送[おく]ってくれました==。',translation:'My friend saw me off to the station.'},
   relatedTitle:'Giving & receiving family',
   related:[
    {ja:'〜てもらう',meaning:'receive help'},
    {ja:'〜てあげる',meaning:'give help'},
    {ja:'〜てくださる',meaning:'honorific'},
    {ja:'〜られる',meaning:'unwelcome / passive'},
   ],
  },
  practiceLead:'Check who the subject is and which way the favor flows: 〜てくれる spotlights the helper as subject and always points toward the speaker’s side.',
 },

 G023:{
  id:'G023',
  strandLabel:'Interaction & Politeness · Receiving Help (てもらう)',
  meaning:{
   heading:'Report help you received from your viewpoint as the beneficiary.',
   lead:'The exact same event as 〜てくれる, just with **the camera pivoted onto you**! With ==〜てもらう== (**〜てもらいます**), **you (私[わたし]は) are the subject**, and the person who helped you is marked with **に** (or から). It shines when you asked for the favor or want to keep a multi-sentence story anchored on yourself.',
   visual:{
    mode:'perspective',
    actorRole:'Helper (に / から)',
    actorJa:'同僚[どうりょう]に',
    actorSub:'Person who helps',
    actionJa:'重[おも]い机[つくえ]を運[はこ]んで==もらいました==',
    actionLabel:'Help received by the subject',
    targetRole:'Beneficiary subject (は / が)',
    targetJa:'私[わたし]は',
    targetSub:'Me (main perspective)',
   },
   breakdownTitle:'Sentence breakdown · recipient は + helper に + V-てもらう',
   tokens:[
    {ja:'私[わたし]は',role:'Recipient subject (optional)',literal:'I'},
    {ja:'同僚[どうりょう]に',role:'Helper (must use に)',literal:'by a coworker'},
    {ja:'重[おも]い机[つくえ]を運[はこ]んで==もらいました==',role:'Received favor (V-て + もらう)',literal:'had them carry the heavy desk',focus:true},
   ],
   contextSignals:['（私[わたし]は）〜にV-てもらう','友達[ともだち]に教[おし]えてもらった','医者[いしゃ]に見[み]てもらう','To superiors: 〜ていただく'],
  },
  formation:{
   heading:'Put the main verb in て-form, then attach もらう.',
   lead:'Watch the conjugation: unlike あげる and くれる (Group 2), **もらう is a Group 1 verb**! Its negative is **もらわない** (never もらない), its casual past is **もらった**, and its humble Keigo counterpart for bosses/teachers is ==〜ていただく== (**〜ていただきました**).',
   chainTitle:'Formation flow · V-て + もらう',
   chainKind:'transform',
   steps:[
    {form:'運[はこ]ぶ',label:'Dictionary form'},
    {form:'運[はこ]んで',label:'て-form'},
    {form:'==運[はこ]んでもらう==',label:'Have (someone) carry',focus:true},
   ],
   tables:[
    {
     heading:'Conjugation & politeness levels of 〜てもらう',
     headers:['Form / Setting','Pattern','Example sentence','Meaning'],
     rows:[
      {
       cells:['Polite past','V-て + ==もらいました==','友達[ともだち]に写真[しゃしん]を==撮[と]ってもらいました==。','I had a friend take my photo.'],
       jaCols:[2],
       badge:{text:'Most common',tone:'mint'},
      },
      {
       cells:['Casual past','V-て + ==もらった==','兄[あに]にパソコンを==直[なお]してもらった==。','I got my brother to fix my laptop.'],
       jaCols:[2],
      },
      {
       cells:['Negative (Group 1!)','V-て + ==もらわない==','誰[だれ]にも==手伝[てつだ]ってもらわなかった==。','I didn’t have anyone help me.'],
       jaCols:[2],
       badge:{text:'わ not ら',tone:'sand'},
      },
      {
       cells:['From boss / teacher (Keigo)','V-て + ==いただきました==','先生[せんせい]に作文[さくぶん]を==直[なお]していただきました==。','I had my teacher kindly correct my essay.'],
       jaCols:[2],
       badge:{text:'Humble Keigo',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Key rule:** **〜てもらう** is strictly for actions you **appreciate as a benefit**. Never use it for unwelcome or irritating events (like getting your foot stepped on or caught in rain → use the passive **〜られる**).',
   qa:[
    {speaker:'A',ja:'その自転車[じてんしゃ]、もう直[なお]りましたか。',translation:'Is that bicycle fixed already?'},
    {speaker:'B',ja:'はい、近[ちか]くの店[みせ]の人[ひと]に==直[なお]してもらいました==。',translation:'Yes, I had someone at the nearby shop fix it for me.'},
   ],
  },
  examples:{
   heading:'Keeps multi-step personal stories smoothly anchored on “I” while acknowledging help.',
   lead:'Notice how staying with **〜てもらう** avoids jumping subjects back and forth across a paragraph.',
   sentence:{
    label:'Sentence · Help at the office',
    ja:'私[わたし]は同僚[どうりょう]に重[おも]い机[つくえ]を==運[はこ]んでもらいました==。',
    translation:'I had a coworker help me carry the heavy desk.',
    note:'同僚[どうりょう]に (with に) marks the helper; 私[わたし]は is the recipient subject.',
   },
   dialogue:{
    label:'Dialogue · After visiting the clinic',
    turns:[
     {speaker:'A',ja:'のどの調子[ちょうし]、大丈夫[だいじょうぶ]ですか。',translation:'How is your throat feeling?'},
     {speaker:'B',ja:'今朝[けさ]、病院[びょういん]で医者[いしゃ]に==見[み]てもらいました==。薬[くすり]も出[で]ました。',translation:'This morning I had a doctor examine me at the clinic. I got medicine too.'},
    ],
    note:'医者[いしゃ]に見[み]てもらう (“have a doctor examine you”) is an everyday set expression.',
   },
   reading:{
    label:'Short reading · Preparing for a first presentation',
    ja:'来週[らいしゅう]、会社[かいしゃ]で初[はじ]めて日本語[にほんご]の発表[はっぴょう]をします。昨日[きのう]は先輩[せんぱい]にスライドを==チェックしてもらいました==。分[わ]かりにくい表現[ひょうげん]も直[なお]してもらって、発表[はっぴょう]の練習[れんしゅう]にも==付[つ]き合[あ]ってもらいました==。',
    translation:'Next week I’m giving my first Japanese presentation at work. Yesterday I had my senior check my slides. They fixed awkward phrasing for me and even practiced the presentation with me.',
    note:'Keeps the whole story anchored on “I” via チェックしてもらいました and 付[つ]き合[あ]ってもらいました.',
   },
   comparison:{
    heading:'Comparison · 〜てもらう vs 〜てくれる vs Passive (〜られる)',
    columns:[
     {label:'〜てもらう',tone:'mint'},
     {label:'〜てくれる',tone:'sky'},
     {label:'Passive (〜られる)',tone:'sand'},
    ],
    rows:[
     {aspect:'Subject',cells:['**Recipient (私[わたし]は)**','**Helper (友達[ともだち]が)**','**Recipient / affected (私[わたし]は)**']},
     {aspect:'Feeling',cells:['**Gratitude / received help** (often requested)','**Spotlights helper’s kindness**','**Neutral or annoyed / harmed**']},
     {aspect:'Example',ja:true,cells:['母[はは]に==起[お]こしてもらった==。','母[はは]が==起[お]こしてくれた==。','弟[おとうと]に==起[お]こされた==。(annoyed)']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Mark the helper with に, not が',
     wrong:'私[わたし]は友達[ともだち]が駅[えき]まで送[おく]ってもらいました。',
     right:'私[わたし]は友達[ともだち]に駅[えき]まで==送[おく]ってもらいました==。',
     reason:'With もらう, 私[わたし]は is already the subject. The helper must be marked with **に** (or から), never が.',
    },
    {
     kind:'boundary',
     badge:'Never use もらう for unwelcome events',
     wrong:'電車[でんしゃ]で知[し]らない人[ひと]に足[あし]を踏[ふ]んでもらいました。',
     right:'電車[でんしゃ]で知[し]らない人[ひと]に足[あし]を==踏[ふ]まれました==。',
     reason:'Having your foot stepped on is unwelcome, not a favor—use the passive **踏[ふ]まれました**.',
    },
   ],
  },
  writing:{
   heading:'Share one time you asked for or received someone’s help.',
   prompt:'Write 1–2 sentences with yourself as subject + Person に + V-てもらいました.',
   starter:'（私[わたし]は）（Person）に（object）を（V-て）==もらいました==。',
   aids:[
    {ja:'先輩[せんぱい]に',meaning:'from/by a senior'},
    {ja:'同僚[どうりょう]に',meaning:'from/by a coworker'},
    {ja:'直[なお]してもらう',meaning:'have (it) fixed'},
    {ja:'撮[と]ってもらう',meaning:'have a photo taken'},
    {ja:'チェックしてもらう',meaning:'have (it) checked'},
   ],
   placeholder:'Write about help you received here…',
   rubric:[
    'Marks the helper with に (never が).',
    'Conjugates もらう as a Group 1 verb (もらいました / もらった / もらわない) for a welcome favor.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Core pattern',value:'Aは B==に== V-て + ==もらう==',isJa:true},
    {key:'Polite past',value:'V-て + ==もらいました==',isJa:true},
    {key:'Humble Keigo',value:'V-て + ==いただきました==',isJa:true},
    {key:'Verb group',value:'Group 1 (もらわない・もらった)'},
   ],
   exceptionTitle:'Helper takes に!',
   exceptionBody:'Do not mix up **友達[ともだち]が〜てくれた** vs **（私[わたし]は）友達[ともだち]に〜てもらった**. For unpleasant events, use passive 〜られる.',
   reminder:{ja:'友達[ともだち]に日本語[にほんご]を==教[おし]えてもらいました==。',translation:'I had my friend teach me Japanese.'},
   relatedTitle:'Giving & receiving family',
   related:[
    {ja:'〜てくれる',meaning:'helper as subject'},
    {ja:'〜てもらえる',meaning:'polite request'},
    {ja:'〜ていただく',meaning:'humble Keigo'},
   ],
  },
  practiceLead:'Mark the helper with に, conjugate もらう as a Group 1 verb, and separate the recipient’s perspective (もらう) from the helper’s perspective (くれる).',
 },

 G024:{
  id:'G024',
  strandLabel:'Interaction & Politeness · Polite Requests (てもらえる)',
  meaning:{
   heading:'Ask for a favor warmly without sounding bossy.',
   lead:'Want to ask a friend or coworker for help without sounding as direct as 〜てください? Put もらう into its potential form ==〜てもらえる==! Phrased as a question (**〜てもらえますか** / **〜てもらえませんか**), it gently asks: “Could I get your help to…?”',
   visual:{
    mode:'perspective',
    actorRole:'Listener (asked for help)',
    actorJa:'（あなたが）',
    actorSub:'Friend / coworker',
    actionJa:'この箱[はこ]を持[も]って==もらえますか==',
    actionLabel:'Gently asking if they are willing to help',
    targetRole:'Speaker (requesting)',
    targetJa:'（私[わたし]に）',
    targetSub:'Friendly & unpushy',
   },
   breakdownTitle:'Sentence breakdown · V-て + もらえますか',
   tokens:[
    {ja:'すみません、少[すこ]しの間[あいだ]',role:'Polite cushion',literal:'excuse me, just a moment'},
    {ja:'この箱[はこ]を持[も]って',role:'Requested favor (V-て)',literal:'hold this box'},
    {ja:'==もらえますか==',role:'Potential question (soft)',literal:'could you please…?',focus:true},
   ],
   contextSignals:['すみません、〜てもらえますか','ちょっと〜てもらえる？','〜てもらえませんか (softer)','To superiors: 〜ていただけますか'],
  },
  formation:{
   heading:'Attach もらえる to the て-form and ask it as a question.',
   lead:'Climb the politeness ladder to fit your listener: **〜てもらえる？** (close friends) → **〜てもらえますか** (standard polite) → **〜てもらえませんか** (softer negative question) → **〜ていただけますか / いただけませんか** (bosses & clients)!',
   chainTitle:'V-て → + もらえる → Politeness ladder',
   chainKind:'transform',
   steps:[
    {form:'持[も]つ → 持[も]って',label:'て-form'},
    {form:'持[も]って==もらえる==',label:'Can receive the favor'},
    {form:'==もらえますか / もらえませんか==',label:'Could you please…?',focus:true},
   ],
   tables:[
    {
     heading:'Politeness ladder for asking favors',
     headers:['Level','Pattern','Example','Who to use with'],
     rows:[
      {
       cells:['Casual','V-て + ==もらえる？==','ちょっと窓[まど]を==開[あ]けてもらえる？==','Close friends, family'],
       jaCols:[2],
      },
      {
       cells:['Friendly polite','V-て + ==もらえますか==','この箱[はこ]を==持[も]ってもらえますか==。','Coworkers, acquaintances'],
       jaCols:[2],
       badge:{text:'N4 standard',tone:'mint'},
      },
      {
       cells:['Softer polite','V-て + ==もらえませんか==','もう一度[いちど]==説明[せつめい]してもらえませんか==。','Colleagues, seniors, staff'],
       jaCols:[2],
       badge:{text:'Gentler',tone:'sky'},
      },
      {
       cells:['Honorific (Keigo)','V-て + ==いただけますか==','ご確認[かくにん]==いただけますか==。','Bosses, teachers, clients'],
       jaCols:[2],
       badge:{text:'Superiors',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Key rule:** Do not mix up **〜てもらえますか** (**asking for a favor right now**: “Could you…?”) with **〜てもらいました** (**reporting past help**: “I had them do…”).',
   qa:[
    {speaker:'A',ja:'すみません、もう少[すこ]しゆっくり==話[はな]してもらえますか==。',translation:'Excuse me, could you speak a little more slowly?'},
    {speaker:'B',ja:'あ、すみません！わかりました、ゆっくり話[はな]しますね。',translation:'Oh, sorry! Sure, I’ll speak more slowly.'},
   ],
  },
  examples:{
   heading:'Warmer and more considerate than 〜てください whenever you ask someone a favor.',
   lead:'Adding softeners like **すみません** (“excuse me”) or **ちょっと** (“just a bit”) makes your request sound completely native.',
   sentence:{
    label:'Sentence · Asking a quick favor',
    ja:'すみません、少[すこ]しの間[あいだ]この箱[はこ]を==持[も]ってもらえますか==。',
    translation:'Excuse me, could you hold this box for a moment?',
    note:'持[も]って + もらえますか sounds polite and respects the listener’s willingness.',
   },
   dialogue:{
    label:'Dialogue · Casual request between friends',
    turns:[
     {speaker:'A',ja:'ねえ、明日[あした]のノート、写真[しゃしん]に撮[と]って==送[おく]ってもらえる？==',translation:'Hey, could you snap a photo of tomorrow’s notes and send it to me?'},
     {speaker:'B',ja:'うん、いいよ！授業[じゅぎょう]が終[お]わったらすぐ送[おく]るね。',translation:'Sure thing! I’ll send it right after class ends.'},
    ],
    note:'In casual speech, simply raise your intonation on 〜てもらえる？ without か.',
   },
   reading:{
    label:'Short reading · Asking a coworker for help',
    ja:'新[あたら]しいパソコンの設定[せってい]がうまくいかなくて困[こま]っていました。隣[となり]の席[せき]の山田[やまだ]さんに「すみません、ちょっと==見[み]てもらえませんか==」と頼[たの]んだら、すぐに来[き]て手伝[てつだ]ってくれました。おかげで十分[じゅっぷん]で解決[かいけつ]しました。',
    translation:'I was stuck trying to set up my new computer. When I asked Yamada at the next desk, “Excuse me, could you take a quick look?”, they came right over and helped. Thanks to that, it was solved in ten minutes.',
    note:'Negative question 見[み]てもらえませんか sounds extra considerate when asking for a coworker’s time.',
   },
   comparison:{
    heading:'Comparison · 〜てもらえますか vs 〜てください vs 〜ていただけますか',
    columns:[
     {label:'〜てもらえますか',tone:'mint'},
     {label:'〜てください',tone:'sky'},
     {label:'〜ていただけますか',tone:'sand'},
    ],
    rows:[
     {aspect:'Tone',cells:['**Friendly & checks willingness**','**Direct instruction / prompt**','**Highly respectful** (business Keigo)']},
     {aspect:'Best with',cells:['Coworkers, friends, acquaintances','Form instructions, offers (“Please sit”)','Bosses, teachers, clients, guests']},
     {aspect:'Example',ja:true,cells:['窓[まど]を==開[あ]けてもらえますか==。','ここに名前[なまえ]を==書[か]いてください==。','資料[しりょう]を==送[おく]っていただけますか==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Must use て-form before もらえる',
     wrong:'すみません、ドアを開[あ]けるもらえますか。',
     right:'すみません、ドアを==開[あ]けてもらえますか==。',
     reason:'もらえる always attaches to the **て-form** (開[あ]けて), never the dictionary form 開[あ]ける.',
    },
    {
     kind:'boundary',
     badge:'Too casual for a boss or client',
     wrong:'社長[しゃちょう]、この書類[しょるい]を見[み]てもらえる？',
     right:'社長[しゃちょう]、この書類[しょるい]を==見[み]ていただけますか==。',
     reason:'〜てもらえる？ is only for close friends or family. For bosses or clients, use **〜ていただけますか** or **〜ていただけませんか**.',
    },
   ],
  },
  writing:{
   heading:'Write a friendly request to a friend or coworker.',
   prompt:'Write 1–2 sentences using すみません + V-てもらえますか / もらえませんか (or casual 〜てもらえる？).',
   starter:'すみません、（object）を（V-て）==もらえますか==。',
   aids:[
    {ja:'すみません',meaning:'excuse me'},
    {ja:'ちょっと',meaning:'just a bit'},
    {ja:'教[おし]えてもらえますか',meaning:'could you teach me?'},
    {ja:'見[み]てもらえませんか',meaning:'could you take a look?'},
    {ja:'送[おく]ってもらえる？',meaning:'can you send it? (casual)'},
   ],
   placeholder:'Write your polite request here…',
   rubric:[
    'Uses the て-form before もらえますか / もらえませんか.',
    'Matches the politeness level to the listener (friend, coworker, or superior).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Casual',value:'V-て + ==もらえる？==',isJa:true},
    {key:'Polite',value:'V-て + ==もらえますか==',isJa:true},
    {key:'Softer',value:'V-て + ==もらえませんか==',isJa:true},
    {key:'Honorific',value:'V-て + ==いただけますか==',isJa:true},
   ],
   exceptionTitle:'Request vs past report',
   exceptionBody:'**もらえますか** (potential) = asking for help now; **もらいました** (past) = reporting help you already received.',
   reminder:{ja:'すみません、写真[しゃしん]を==撮[と]ってもらえますか==。',translation:'Excuse me, could you take a photo for me?'},
   relatedTitle:'Request pattern family',
   related:[
    {ja:'〜てもらう',meaning:'receive help'},
    {ja:'〜ていただけますか',meaning:'honorific request'},
    {ja:'〜てください',meaning:'please do (direct)'},
   ],
  },
  practiceLead:'Attach もらえる to the て-form, separate requests (もらえますか) from past reports (もらいました), and match politeness to your listener.',
 },

 G025:{
  id:'G025',
  strandLabel:'Feelings & Perception · Wanting Someone’s Help (てもらいたい)',
  meaning:{
   heading:'Express a desire for someone to do something as a favor for you.',
   lead:'Is your laptop acting up and you want your brother to look at it (`兄[あに]に見[み]てもらいたい`), or do you hope a teacher will check your essay? Combine **V-て + もらう** with the desire suffix **〜たい** to get ==〜てもらいたい==! It focuses on **your wish to receive help** from that person.',
   visual:{
    mode:'perspective',
    actorRole:'Expected helper (に)',
    actorJa:'兄[あに]に',
    actorSub:'Person you hope will help',
    actionJa:'パソコンを見[み]て==もらいたいです==',
    actionLabel:'Desire to receive their help',
    targetRole:'Speaker (は — implied)',
    targetJa:'（私[わたし]は）',
    targetSub:'Hoping to be helped',
   },
   breakdownTitle:'Sentence breakdown · helper に + V-てもらいたい',
   tokens:[
    {ja:'パソコンの調子[ちょうし]が悪[わる]いので',role:'Reason',literal:'since my laptop is acting up'},
    {ja:'兄[あに]に',role:'Expected helper (must use に)',literal:'by my older brother'},
    {ja:'見[み]て==もらいたいです==',role:'Want to be helped (V-て + もらいたい)',literal:'want him to check it',focus:true},
   ],
   contextSignals:['〜にV-てもらいたい','〜てもらいたいんですが (softened)','〜てもらいたくない (don’t want them to…)'],
  },
  formation:{
   heading:'Put the verb in て-form, then attach もらいたい.',
   lead:'**もらいたい** combines the stem もらい + たい, so it conjugates just like an **い-adjective** (**もらいたくない** = don’t want them to, **もらいたかった** = wanted them to). The person you want to act is always marked with **に**.',
   chainTitle:'V-て → もらいます → もらいたい',
   chainKind:'transform',
   steps:[
    {form:'見[み]る → 見[み]て',label:'て-form'},
    {form:'見[み]てもらいます',label:'Receive help'},
    {form:'==見[み]てもらいたいです==',label:'Want them to take a look',focus:true},
   ],
   tables:[
    {
     heading:'Three common forms of 〜てもらいたい',
     headers:['Purpose','Pattern','Example sentence','Meaning'],
     rows:[
      {
       cells:['Stating a wish','Person に + V-て==もらいたいです==','兄[あに]にパソコンを==見[み]てもらいたいです==。','I want my brother to take a look at my laptop.'],
       jaCols:[2],
       badge:{text:'Standard',tone:'mint'},
      },
      {
       cells:['Softened direct ask','V-て==もらいたいんですが==','ちょっと相談[そうだん]に==乗[の]ってもらいたいんですが==。','I was hoping to ask your advice for a moment…'],
       jaCols:[2],
       badge:{text:'Softened',tone:'sky'},
      },
      {
       cells:['To boss / teacher (Keigo)','V-て==いただきたいです==','先生[せんせい]に一度[いちど]==読[よ]んでいただきたいです==。','I would like my teacher to kindly read it once.'],
       jaCols:[2],
       badge:{text:'Humble Keigo',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Key rule:** Saying **〜てもらいたいです** bluntly to a teacher or boss can feel demanding! Soften it with **〜てもらいたいんですが…**, or upgrade to **〜ていただきたいんですが…** / **〜ていただけますか**.',
   qa:[
    {speaker:'A',ja:'スピーチの原稿[げんこう]、もうできあがりましたか。',translation:'Have you finished your speech draft?'},
    {speaker:'B',ja:'はい、本番[ほんばん]の前[まえ]に先輩[せんぱい]に==聞[き]いてもらいたい==と思[おも]っています。',translation:'Yes, I’m hoping to have my senior listen to it before the big day.'},
   ],
  },
  examples:{
   heading:'Expresses whose help you hope for—with a clear sense of receiving a benefit.',
   lead:'Compare with **〜てほしい**: both overlap closely, yet **〜てもらいたい** slightly emphasizes **your position as the beneficiary**.',
   sentence:{
    label:'Sentence · Hoping for family help',
    ja:'パソコンの調子[ちょうし]が悪[わる]いので、兄[あに]に==見[み]てもらいたいです==。',
    translation:'My laptop is acting up, so I want my brother to check it.',
    note:'The helper (兄[あに]) takes に, never が.',
   },
   dialogue:{
    label:'Dialogue · Asking a coworker for feedback',
    turns:[
     {speaker:'A',ja:'あのう、今[いま]お時間[じかん]ありますか。新[あたら]しい企画[きかく]について意見[いけん]を==聞[き]かせてもらいたいんですが==。',translation:'Um, do you have a minute? I was hoping to hear your thoughts on a new proposal…'},
     {speaker:'B',ja:'いいですよ！どんな内容[ないよう]ですか。',translation:'Sure! What’s it about?'},
    ],
    note:'Ending softly with んですが leaves polite room for the listener to respond.',
   },
   reading:{
    label:'Short reading · Preparing a photo exhibition',
    ja:'来月[らいげつ]、サークルで写真展[しゃしんてん]を開[ひら]きます。たくさんのお客[きゃく]さんに私[わたし]たちの作品[さくひん]を==見[み]てもらいたいです==。特[とく]に、いつも応援[おうえん]してくれる家族[かぞく]にもぜひ==来[き]てもらいたい==と思[おも]っています。',
    translation:'Next month our club is holding a photo exhibition. I hope lots of visitors come see our work. Most of all, I’d really love for my family, who always supports me, to come too.',
    note:'見[み]てもらいたい and 来[き]てもらいたい express warm hopes for others to visit and enjoy the work.',
   },
   comparison:{
    heading:'Comparison · 〜てもらいたい vs 〜てほしい',
    columns:[
     {label:'〜てもらいたい',tone:'mint'},
     {label:'〜てほしい',tone:'sky'},
    ],
    rows:[
     {aspect:'Core focus',cells:['Emphasizes **receiving a favor / benefit**','**General wish** for someone to do something']},
     {aspect:'Humble Keigo form',cells:['Upgrades smoothly to **〜ていただきたい**','Has no direct Keigo equivalent']},
     {aspect:'Example',ja:true,cells:['先輩[せんぱい]に==手伝[てつだ]ってもらいたい==。','友達[ともだち]に早[はや]く==元気[げんき]になってほしい==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Mark the expected helper with に, not が',
     wrong:'友達[ともだち]が私[わたし]の作文[さくぶん]を読[よ]んでもらいたいです。',
     right:'友達[ともだち]に私[わたし]の作文[さくぶん]を==読[よ]んでもらいたいです==。',
     reason:'私[わたし]は is the subject of もらいたい. The person you want to act must be marked with **に**.',
    },
    {
     kind:'boundary',
     badge:'Too demanding when spoken directly to a boss',
     wrong:'部長[ぶちょう]、明日[あした]までにこれを確認[かくにん]してもらいたいです。',
     right:'部長[ぶちょう]、明日[あした]までにこれを==ご確認[かくにん]いただけますか==。',
     reason:'To a boss, avoid blunt 〜てもらいたいです; use **〜ていただけますか** or **〜ていただきたいんですが**.',
    },
   ],
  },
  writing:{
   heading:'Write one thing you would like a friend, family member, or teacher to help you with.',
   prompt:'Write 1–2 sentences using Person に + V-てもらいたいです (or 〜てもらいたいんですが).',
   starter:'（reason）ので、（Person）に（V-て）==もらいたいです==。',
   aids:[
    {ja:'友達[ともだち]に',meaning:'from a friend'},
    {ja:'家族[かぞく]に',meaning:'from family'},
    {ja:'見[み]てもらいたい',meaning:'want them to check/look'},
    {ja:'手伝[てつだ]ってもらいたい',meaning:'want them to help'},
    {ja:'来[き]てもらいたい',meaning:'want them to come'},
   ],
   placeholder:'Write your wish for help here…',
   rubric:[
    'Marks the person you want to act with に (never が).',
    'Uses て-form before もらいたい and softens it when asking directly.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Positive',value:'Person ==に== V-て + ==もらいたいです==',isJa:true},
    {key:'Softened',value:'V-て + ==もらいたいんですが==',isJa:true},
    {key:'Keigo',value:'V-て + ==いただきたいです==',isJa:true},
    {key:'Word class',value:'Conjugates like an い-adjective'},
   ],
   exceptionTitle:'Soften direct requests',
   exceptionBody:'Toward teachers or bosses, replace blunt 〜てもらいたいです with **〜ていただけますか** or **〜ていただきたいんですが**.',
   reminder:{ja:'たくさんの人[ひと]にこの本[ほん]を==読[よ]んでもらいたいです==。',translation:'I hope lots of people will read this book.'},
   relatedTitle:'Wish & favor family',
   related:[
    {ja:'〜てほしい',meaning:'want someone to do'},
    {ja:'〜てもらう',meaning:'receive help'},
    {ja:'〜ていただきたい',meaning:'humble Keigo'},
   ],
  },
  practiceLead:'Mark the helper with に (not が), attach もらいたい to the て-form, and watch politeness when making a direct request.',
 },

 G026:{
  id:'G026',
  strandLabel:'Interaction & Politeness · Thanking for a Specific Action (てくれてありがとう)',
  meaning:{
   heading:'Thank someone directly while naming the kind act they did.',
   lead:'A simple “ありがとう” is nice, yet naming **specifically what they did for you** feels far warmer! Use ==V-てくれてありがとう== (**〜てくれてありがとうございます**): the て-form **くれて** bridges their kindness straight into your thanks.',
   visual:{
    mode:'perspective',
    actorRole:'Listener (who helped)',
    actorJa:'（あなたが）',
    actorSub:'Friend / coworker who helped',
    actionJa:'手伝[てつだ]って==くれてありがとう==',
    actionLabel:'Appreciating their favor directly',
    targetRole:'Speaker (thanking)',
    targetJa:'（私[わたし]から）',
    targetSub:'Warm direct gratitude',
   },
   breakdownTitle:'Sentence breakdown · kind action (V-て) + くれて + ありがとう',
   tokens:[
    {ja:'引[ひ]っ越[こ]しを手伝[てつだ]って',role:'Kind action (V-て)',literal:'helped with moving'},
    {ja:'==くれて==',role:'Favor bridge (くれる → くれて)',literal:'for kindly doing for me',focus:true},
    {ja:'==ありがとう==',role:'Thanks',literal:'thank you!',focus:true},
   ],
   contextSignals:['手伝[てつだ]ってくれてありがとう','教[おし]えてくれてありがとう','来[き]てくれてありがとう','To superiors: 〜てくださってありがとうございます'],
  },
  formation:{
   heading:'Put the verb in て-form, add くれて, and close with ありがとう.',
   lead:'Remember **two vital rules**: (1) **くれる must turn into its て-form** ==くれて== before ありがとう; (2) For **teachers, bosses, or clients**, elevate くれて to ==くださって== (**〜てくださってありがとうございます**)!',
   chainTitle:'V-て → + くれて → + ありがとう',
   chainKind:'transform',
   steps:[
    {form:'手伝[てつだ]う → 手伝[てつだ]って',label:'Action (て-form)'},
    {form:'＋ ==くれて==',label:'くれる → くれて (reason bridge)'},
    {form:'==ありがとう（ございます）==',label:'Thank you for …',focus:true},
   ],
   tables:[
    {
     heading:'Three politeness levels for thanking someone',
     headers:['Level','Pattern','Example sentence','Listener'],
     rows:[
      {
       cells:['Casual','V-て + ==くれてありがとう==','誕生日[たんじょうび]を祝[いわ]って==くれてありがとう==！','Close friends, family'],
       jaCols:[2],
       badge:{text:'Casual',tone:'mint'},
      },
      {
       cells:['Polite','V-て + ==くれてありがとうございます==','わざわざ届[とど]けて==くれてありがとうございます==。','Coworkers, acquaintances'],
       jaCols:[2],
       badge:{text:'Polite',tone:'sky'},
      },
      {
       cells:['Honorific (Keigo)','V-て + ==くださってありがとうございます==','お忙[いそが]しい中[なか]、教[おし]えて==くださってありがとうございます==。','Teachers, bosses, clients'],
       jaCols:[2],
       badge:{text:'Use for superiors',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Key rule:** Direct thanks always use **くれて** (or honorific **くださって**)—never `あげてありがとう` or `もらってありがとう`! When thanking someone for a finished past favor (like yesterday), close with **ありがとうございました**.',
   qa:[
    {speaker:'A',ja:'お待[ま]たせしました。調[しら]べてきた資料[しりょう]です。',translation:'Sorry for the wait. Here are the materials I looked up.'},
    {speaker:'B',ja:'わあ、早[はや]く調[しら]べて==くれてありがとう==！すごく助[たす]かるよ。',translation:'Wow, thank you for looking that up so fast! That helps a ton.'},
   ],
  },
  examples:{
   heading:'One of the warmest expressions in friendships, text messages, and thank-you emails.',
   lead:'Adding **いつも** (“always”) or **わざわざ** (“going out of your way”) makes your gratitude sound even more heartfelt.',
   sentence:{
    label:'Sentence · Thanking a friend on moving day',
    ja:'休[やす]みの日[ひ]なのに、引[ひ]っ越[こ]しを手伝[てつだ]って==くれてありがとう==。',
    translation:'Even though it’s your day off, thank you for helping me move.',
    note:'手伝[てつだ]って + くれて + ありがとう names the specific kindness directly.',
   },
   dialogue:{
    label:'Dialogue · Coworkers covering a shift',
    turns:[
     {speaker:'A',ja:'昨日[きのう]はシフトを代[か]わって==くれて、本当[ほんとう]にありがとうございました==。',translation:'Thank you so much for covering my shift yesterday.'},
     {speaker:'B',ja:'いえいえ、お互[たが]い様[さま]ですよ！体調[たいちょう]はもう大丈夫[だいじょうぶ]ですか。',translation:'Not at all, we all help each other out! Are you feeling better now?'},
    ],
    note:'For a completed favor from yesterday, past ありがとうございました fits best.',
   },
   reading:{
    label:'Short reading · Thank-you message after a farewell party',
    ja:'みんな、今日[きょう]は送別会[そうべつかい]を開[ひら]いて==くれてありがとう==！忙[いそが]しい中[なか]、こんなにすてきなアルバムまで作[つく]って==くれて、本当[ほんとう]にうれしいです==。また、いつも親切[しんせつ]に指導[しどう]して==くださった==先生[せんせい]にも心[こころ]から感謝[かんしゃ]しています。',
    translation:'Everyone, thank you for throwing a farewell party today! Even while busy, you even made such a wonderful album for me—I’m truly happy. And I am deeply grateful to Sensei, who always guided us so kindly.',
    note:'Uses てくれてありがとう for classmates, then naturally shifts up to てくださった for the teacher.',
   },
   comparison:{
    heading:'Comparison · 〜てくれてありがとう vs 〜てくれました',
    columns:[
     {label:'〜てくれてありがとう',tone:'mint'},
     {label:'〜てくれました',tone:'sky'},
    ],
    rows:[
     {aspect:'Role',cells:['**Thanking directly** face-to-face or in a message','**Reporting** someone’s favor to another person']},
     {aspect:'Form of くれる',cells:['Must be て-form: **`くれて`** + ありがとう','Sentence-final verb: **`くれました / くれた`**']},
     {aspect:'Example',ja:true,cells:['駅[えき]まで送[おく]って==くれてありがとう==。','友達[ともだち]が駅[えき]まで送[おく]って==くれました==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Use くれて, never くれる',
     wrong:'いつも日本語[にほんご]を教[おし]えてくれるありがとう。',
     right:'いつも日本語[にほんご]を教[おし]えて==くれてありがとう==。',
     reason:'Before ありがとう, くれる must be converted to its **て-form (くれて)** to link as the reason for thanks.',
    },
    {
     kind:'boundary',
     badge:'Use くださって for teachers or bosses',
     wrong:'先生[せんせい]、推薦状[すいせんじょう]を書[か]いてくれてありがとうございます。',
     right:'先生[せんせい]、推薦状[すいせんじょう]を書[か]いて==くださってありがとうございます==。',
     reason:'To teachers, bosses, or clients in formal settings, always elevate くれて to honorific **くださって**.',
    },
   ],
  },
  writing:{
   heading:'Write a heartfelt thank-you message to a friend, family member, or teacher.',
   prompt:'Write 1–2 sentences using V-て + くれてありがとう(ございます) or honorific V-て + くださってありがとうございます.',
   starter:'いつも（kind action V-て）==くれてありがとう==！',
   aids:[
    {ja:'手伝[てつだ]ってくれて',meaning:'for helping'},
    {ja:'教[おし]えてくれて',meaning:'for teaching'},
    {ja:'来[き]てくれて',meaning:'for coming'},
    {ja:'話[はなし]を聞[き]いてくれて',meaning:'for listening'},
    {ja:'くださってありがとうございます',meaning:'thank you (honorific)'},
   ],
   placeholder:'Write your thank-you message here…',
   rubric:[
    'Converts くれる to its て-form (くれて) before ありがとう.',
    'Uses くださってありがとうございます when thanking a teacher or superior.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Casual',value:'V-て + ==くれてありがとう==',isJa:true},
    {key:'Polite',value:'V-て + ==くれてありがとうございます==',isJa:true},
    {key:'Honorific',value:'V-て + ==くださってありがとうございます==',isJa:true},
    {key:'Past favor',value:'〜==ありがとうございました==',isJa:true},
   ],
   exceptionTitle:'Always くれて / くださって!',
   exceptionBody:'Never say `くれるありがとう` or `もらってありがとう`. For teachers or bosses, upgrade to **〜てくださってありがとうございます**.',
   reminder:{ja:'今日[きょう]は来[き]て==くれてありがとう==！',translation:'Thank you for coming today!'},
   relatedTitle:'Appreciation & favor family',
   related:[
    {ja:'〜てくれる',meaning:'report a favor'},
    {ja:'〜てくださる',meaning:'honorific くれる'},
    {ja:'〜てもらう',meaning:'receive help'},
   ],
  },
  practiceLead:'Convert くれる to て-form (くれて) before ありがとう, and elevate to くださってありがとうございます for teachers or superiors.',
 },
};
