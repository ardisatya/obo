export default {
 G071:{
  id:'G071',
  strandLabel:'Feelings & Perception · Visible Signs of a Feeling (がる)',
  meaning:{
   heading:'Describe recurring outward signs of another person’s feeling or sensation.',
   lead:'In Japanese, you don’t directly assert another person’s private feelings—saying `彼[かれ]は寒[さむ]いです` sounds unnatural! Instead, turn the feeling adjective into a verb with ==〜がる== (`寒[さむ]がる`, `怖[こわ]がる`, `嫌[いや]がる`) to describe **visible outward reactions** (shivering, flinching, complaining).',
   beforeAfter:{
    beforeLabel:'Your own feeling (direct adjective)',
    beforeText:'私[わたし]は冬[ふゆ]になると寒[さむ]いです。',
    beforeIsJapanese:true,
    beforeSub:'When winter comes, I feel cold.',
    afterLabel:'Another person’s visible reaction (〜がる)',
    afterJa:'兄[あに]は冬[ふゆ]になるとすぐ==寒[さむ]がります==。',
    afterSub:'When winter comes, my older brother gets cold right away.',
   },
   breakdownTitle:'Sentence breakdown · feeling adjective stem + がる (Group 1 verb)',
   tokens:[
    {ja:'兄[あに]は',role:'Third person (subject)',literal:'my older brother'},
    {ja:'冬[ふゆ]になるとすぐ',role:'Recurring habit',literal:'as soon as winter arrives'},
    {ja:'==寒[さむ]がります==',role:'Shows feeling cold (G1 verb)',literal:'acts / feels cold',focus:true},
   ],
   contextSignals:['寒[さむ]がる / 暑[あつ]がる','怖[こわ]がる (act afraid of)','嫌[いや]がる (dislike / resist)','恥[は]ずかしがる / 寂[さび]しがる'],
  },
  formation:{
   heading:'Drop い on い-adjectives or だ on な-adjectives, then attach がる.',
   lead:'Clean and uniform: **drop い / だ → + **==がる== (`寒[さむ]い → 寒[さむ]==がる==`, `怖[こわ]い → 怖[こわ]==がる==`, `嫌[いや]だ → 嫌[いや]==がる==`). Once がる attaches, the adjective **transforms into a Group 1 verb** (`寒[さむ]がります`, `寒[さむ]がらない`, `寒[さむ]がった`)!',
   chainTitle:'Feeling adj (drop い / だ) → + がる (Group 1 verb)',
   chainKind:'transform',
   steps:[
    {form:'寒[さむ]い · 怖[こわ]い · 嫌[いや]だ',label:'Feeling adjective'},
    {form:'Drop い / だ',label:'寒[さむ] · 怖[こわ] · 嫌[いや]'},
    {form:'==＋ がる / がります==',label:'寒[さむ]がる · 怖[こわ]がる · 嫌[いや]がる',focus:true},
   ],
   tables:[
    {
     heading:'Top feeling adjectives paired with 〜がる',
     headers:['Source','〜がる verb','Example sentence','Meaning'],
     rows:[
      {
       cells:['寒[さむ]い / 暑[あつ]い','==寒[さむ]がる== / ==暑[あつ]がる==','弟[おとうと]は少[すこ]し涼[すず]しくなるとすぐ==寒[さむ]がります==。','My little brother feels cold as soon as it cools down a bit.'],
       jaCols:[0,1,2],
       badge:{text:'Temperature',tone:'mint'},
      },
      {
       cells:['怖[こわ]い / 痛[いた]い','==怖[こわ]がる== / ==痛[いた]がる==','うちの犬[いぬ]は雷[かみなり]の音[おと]をとても==怖[こわ]がります==。','Our dog is terrified of the sound of thunder.'],
       jaCols:[0,1,2],
       badge:{text:'Object takes を!',tone:'sand'},
      },
      {
       cells:['嫌[いや]だ / 残念[ざんねん]だ','==嫌[いや]がる== / ==残念[ざんねん]がる==','子[こ]どもは苦[にが]い薬[くすり]を==嫌[いや]がります==。','Children hate taking bitter medicine.'],
       jaCols:[0,1,2],
      },
     ],
    },
   ],
   constraintNote:'**Two golden rules:** **(1)** Never use 〜がる for your own immediate feeling (say `寒[さむ]いです`, not `寒[さむ]がります`). **(2)** Because 〜がる is a **verb**, mark the object of fear or dislike with **を** (`雷[かみなり]==を==怖[こわ]がる`), not が!',
   qa:[
    {speaker:'A',ja:'お宅[たく]の猫[ねこ]ちゃん、お風呂[ふろ]は大丈夫[だいじょうぶ]ですか。',translation:'Does your cat handle baths okay?'},
    {speaker:'B',ja:'いいえ、水[みず]をとても==嫌[いや]がります==。すぐ逃[に]げてしまうんです。',translation:'Not at all—she hates water and runs away immediately.'},
   ],
  },
  examples:{
   heading:'Essential for naturally describing traits, habits, and reactions of other people and pets.',
   lead:'Contrast with **〜がっている** (G072): plain/ます **〜がる** reports **general habits or traits** (`いつも怖[こわ]がります`), while **〜がっている** reports **what is visibly happening right now**.',
   sentence:{
    label:'Sentence · A family member’s sensitivity to cold',
    ja:'兄[あに]は冬[ふゆ]になるとすぐ==寒[さむ]がります==。',
    translation:'My older brother feels cold right away whenever winter arrives.',
    note:'寒[さむ]い → drop い → 寒[さむ]がります (general trait).',
   },
   dialogue:{
    label:'Dialogue · A child’s shyness around strangers',
    turns:[
     {speaker:'A',ja:'ゆいちゃん、人前[ひとまえ]で歌[うた]うのは好[す]きですか。',translation:'Does Yui-chan like singing in front of people?'},
     {speaker:'B',ja:'家[いえ]では元気[げんき]ですが、知[し]らない人[ひと]の前[まえ]ではいつも==恥[は]ずかしがります==。',translation:'She’s lively at home, but she always gets shy around strangers.'},
    ],
    note:'恥[は]ずかしい → drop い → 恥[は]ずかしがります.',
   },
   reading:{
    label:'Short reading · Raising a new puppy',
    ja:'先月[せんげつ]、家[いえ]に小[ちい]さな犬[いぬ]が来[き]ました。一人[ひとり]で留守番[るすばん]をさせるとすぐ==寂[さび]しがります==。また、掃除機[そうじき]の大[おお]きな音[おと]をとても==怖[こわ]がる==ので、掃除[そうじ]のときは別[べつ]の部屋[へや]にいてもらっています。',
    translation:'Last month a little puppy joined our home. Whenever we leave him alone, he gets lonely right away. Also, because he is terrified of the loud vacuum cleaner, we have him wait in another room while we clean.',
    note:'寂[さび]しがります and 怖[こわ]がる capture recurring traits seen in the puppy’s behavior.',
   },
   comparison:{
    heading:'Comparison · Direct adjective (self) vs 〜がる (habit, others) vs 〜がっている (now)',
    columns:[
     {label:'Direct adjective',tone:'mint'},
     {label:'〜がる (Habit)',tone:'sky'},
     {label:'〜がっている (Right now)',tone:'sand'},
    ],
    rows:[
     {aspect:'Subject',cells:['**Yourself** (“I”)','**Others / pets** (general habit)','**Others / pets** (right now)']},
     {aspect:'Object particle',cells:['**が** (`犬[いぬ]が怖[こわ]い`)','**を** (`犬[いぬ]を怖[こわ]がる`)','**を** (`犬[いぬ]を怖[こわ]がっている`)']},
     {aspect:'Example',ja:true,cells:['私[わたし]は寒[さむ]いです。','母[はは]はよく==寒[さむ]がります==。','弟[おとうと]が今[いま]==寒[さむ]がっています==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Drop い / だ before attaching がる!',
     wrong:'子[こ]どもは暗[くら]い部屋[へや]を怖[こわ]いがります。',
     right:'子[こ]どもは暗[くら]い部屋[へや]を==怖[こわ]がります==。',
     reason:'Always strip final **い** on い-adjectives (**怖[こわ]がる**, never `怖[こわ]いがる`) and **だ** on な-adjectives (**嫌[いや]がる**).',
    },
    {
     kind:'boundary',
     badge:'Don’t use 〜がる for your own feelings',
     wrong:'今日[きょう]は風[かぜ]が強[つよ]くて、私[わたし]はとても寒[さむ]がります。',
     right:'今日[きょう]は風[かぜ]が強[つよ]くて、私[わたし]はとても==寒[さむ]いです==。',
     reason:'〜がる reports outward signs of someone else; for your own coldness, simply say **寒[さむ]いです**.',
    },
   ],
  },
  writing:{
   heading:'Describe a recurring reaction of a family member, friend, or pet using 〜がる!',
   prompt:'Write 1–2 sentences using 寒[さむ]がる / 暑[あつ]がる / 怖[こわ]がる / 嫌[いや]がる / 恥[は]ずかしがる.',
   starter:'（other person / pet）は（situation / objectを）（adj stem）==がります==。',
   aids:[
    {ja:'寒[さむ]がります',meaning:'gets cold easily'},
    {ja:'暑[あつ]がります',meaning:'feels the heat easily'},
    {ja:'〜を怖[こわ]がります',meaning:'is afraid of…'},
    {ja:'〜を嫌[いや]がります',meaning:'dislikes / resists…'},
    {ja:'恥[は]ずかしがります',meaning:'gets shy'},
   ],
   placeholder:'Write your observation of someone’s recurring reaction here…',
   rubric:[
    'Drops い / だ before がる and marks any object of emotion with を.',
    'Refers to another person or animal (not your own direct feeling).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'い-adj',value:'Drop い + ==がる== (寒[さむ]がる · 怖[こわ]がる)',isJa:true},
    {key:'な-adj',value:'Drop だ + ==がる== (嫌[いや]がる · 残念[ざんねん]がる)',isJa:true},
    {key:'Object',value:'Object + ==を== + 〜がる (never が!)',isJa:true},
    {key:'Subject',value:'Third person / pets (general habits)'},
   ],
   exceptionTitle:'Not for yourself & object takes を!',
   exceptionBody:'Yourself → `私[わたし]は犬[いぬ]が怖[こわ]い`. Someone else → `彼[かれ]は犬[いぬ]を怖[こわ]がる`. Watch the particle flip!',
   reminder:{ja:'妹[いもうと]は虫[むし]をとても==怖[こわ]がります==。',translation:'My younger sister is really scared of bugs.'},
   relatedTitle:'Others’ feelings family',
   related:[
    {ja:'〜がっている',meaning:'visibly feeling (right now)'},
    {ja:'〜たがる',meaning:'recurring desire (others)'},
    {ja:'〜たがっている',meaning:'visibly wanting (right now)'},
   ],
  },
  practiceLead:'Drop い/だ before がる, mark the object with を, and reserve it for outward recurring reactions of other people or animals.',
 },

 G072:{
  id:'G072',
  strandLabel:'Feelings & Perception · Observing a Feeling Right Now (がっている)',
  meaning:{
   heading:'Report another person’s feeling or sensation visibly showing right now.',
   lead:'See your friend hugging their arms and shivering right now, or a coworker beaming at good news? Report that live observation with ==〜がっている== (**〜がっています**)! It is the progressive form of 〜がる—and for a past moment, simply use ==〜がっていました==.',
   beforeAfter:{
    beforeLabel:'General recurring trait (〜がる)',
    beforeText:'弟[おとうと]は犬[いぬ]を怖[こわ]がります。',
    beforeIsJapanese:true,
    beforeSub:'My little brother is afraid of dogs (in general).',
    afterLabel:'Visibly happening right before your eyes (〜がっている)',
    afterJa:'弟[おとうと]があの大[おお]きい犬[いぬ]を==怖[こわ]がっています==。',
    afterSub:'My little brother is clearly scared of that big dog right now.',
   },
   breakdownTitle:'Sentence breakdown · feeling adjective stem + がっている',
   tokens:[
    {ja:'弟[おとうと]が',role:'Observed third person',literal:'my little brother'},
    {ja:'あの大[おお]きい犬[いぬ]==を==',role:'Object of feeling (must be を!)',literal:'that big dog'},
    {ja:'==怖[こわ]がっています==',role:'Visibly afraid right now',literal:'is showing fear',focus:true},
   ],
   contextSignals:['今[いま]〜がっています','とても〜がっていました (past)','Nを〜がっている','うれしがっている / 残念[ざんねん]がっている'],
  },
  formation:{
   heading:'Change ～がる into the ongoing form ～がっている or ～がっています.',
   lead:'Because **がる** is a Group 1 verb ending in **る**, its て-form takes a small っ: **がる → がって → **==がっている== (`寒[さむ]い → 寒[さむ]==がっています==`, `うれしい → うれし==がっています==`, `残念[ざんねん]だ → 残念[ざんねん]==がっていました==`).',
   chainTitle:'Adjective (drop い / だ) → がる → がっている / がっています',
   chainKind:'transform',
   steps:[
    {form:'寒[さむ]い · うれしい · 残念[ざんねん]だ',label:'Feeling adjective'},
    {form:'寒[さむ]がる · うれしがる · 残念[ざんねん]がる',label:'Group 1 verb (がる)'},
    {form:'==寒[さむ]がっている / 残念[ざんねん]がっていた==',label:'Visible right now / back then',focus:true},
   ],
   tables:[
    {
     heading:'Live observations with 〜がっている (present & past)',
     headers:['Timeframe','Example sentence','Meaning'],
     rows:[
      {
       cells:['Right before your eyes','子[こ]どもたちが==寒[さむ]がっています==よ。エアコンを弱[よわ]くしましょう。','The kids look cold! Let’s turn the AC down.'],
       jaCols:[1],
       badge:{text:'Live right now',tone:'mint'},
      },
      {
       cells:['With object (must be を!)','犬[いぬ]が病院[びょういん]へ入[はい]るのを==嫌[いや]がっています==。','The dog is resisting going into the vet clinic.'],
       jaCols:[1],
       badge:{text:'Object takes を!',tone:'sand'},
      },
      {
       cells:['Past scene (がっていた)','田中[たなか]さんは試合[しあい]に出[で]られなくて、とても==残念[ざんねん]がっていました==。','Tanaka-san seemed really disappointed about missing the match.'],
       jaCols:[1],
      },
     ],
    },
   ],
   constraintNote:'**Key rule:** Whenever you name **what** someone fears, dislikes, or misses, switch **が → を** (`暗[くら]いところ==を==怖[こわ]がっている`, `野菜[やさい]==を==嫌[いや]がっている`)! And never use 〜がっている for your own current feelings.',
   qa:[
    {speaker:'A',ja:'山田[やまだ]さん、プレゼンが無事[ぶじ]に終[お]わってどうでしたか。',translation:'How did Yamada-san react after the presentation went smoothly?'},
    {speaker:'B',ja:'部長[ぶちょう]にほめられて、とても==うれしがっていました==よ。',translation:'After the manager praised them, they looked thrilled.'},
   ],
  },
  examples:{
   heading:'Everyday go-to for reporting how people around you are reacting right now or reacted earlier.',
   lead:'In real conversation, **〜がっている / 〜がっていた** shows up far more often than plain 〜がる because we usually describe reactions we just witnessed!',
   sentence:{
    label:'Sentence · Noticing someone shivering in a room',
    ja:'妹[いもうと]が==寒[さむ]がっています==から、窓[まど]を閉[し]めてもいいですか。',
    translation:'My little sister looks cold right now, so may I close the window?',
    note:'寒[さむ]い → 寒[さむ]がっています reports live visible coldness.',
   },
   dialogue:{
    label:'Dialogue · Reporting a coworker’s reaction',
    turns:[
     {speaker:'A',ja:'佐藤[さとう]さん、今日[きょう]の送別会[そうべつかい]に来[こ]られなかったんですね。',translation:'So Sato-san couldn’t make it to today’s farewell party.'},
     {speaker:'B',ja:'ええ、急[きゅう]な出張[しゅっちょう]が入[はい]って、すごく==残念[ざんねん]がっていました==よ。',translation:'Yes, a sudden business trip came up, and they seemed really bummed about it.'},
    ],
    note:'残念[ざんねん]だ (な-adj) → drop だ → 残念[ざんねん]がっていました.',
   },
   reading:{
    label:'Short reading · Visiting a relative with a toddler',
    ja:'昨日[きのう]、姉[あね]の家[いえ]へ遊[あそ]びに行[い]きました。一歳[いっさい]のめいは最初[さいしょ]、私[わたし]を見[み]て少[すこ]し==恥[は]ずかしがっていました==。でも、おもちゃをあげるとすぐ慣[な]れて、とても==うれしがっていました==。',
    translation:'Yesterday I visited my older sister’s house. At first, my one-year-old niece acted a bit shy when she saw me. Once I gave her a toy, though, she warmed right up and looked overjoyed.',
    note:'恥[は]ずかしがっていました and うれしがっていました vividly portray observed reactions.',
   },
   comparison:{
    heading:'Comparison · 〜がっている vs 〜そうだ (appearance)',
    columns:[
     {label:'〜がっている',tone:'mint'},
     {label:'〜そうだ (appearance)',tone:'sky'},
    ],
    rows:[
     {aspect:'Basis',cells:['**Active behavior / signs** (shivering, pulling away, complaining)','**Quick visual impression** (“looks happy / looks delicious”)']},
     {aspect:'Word range',cells:['Specific **feeling / sensation** adjectives (`寒[さむ]い`, `怖[こわ]い`, `嫌[いや]だ`, `ほしい`)','Almost any adjective or verb (`おいしそう`, `楽[たの]しそう`)']},
     {aspect:'Example',ja:true,cells:['彼[かれ]は足[あし]を==痛[いた]がっている==。','彼[かれ]は==うれしそうだ==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Object of feeling takes を, never が!',
     wrong:'あの子[こ]は大[おお]きい音[おと]が怖[こわ]がっています。',
     right:'あの子[こ]は大[おお]きい音[おと]==を怖[こわ]がっています==。',
     reason:'Because 怖[こわ]がる is a transitive verb, mark what is feared with **を** (`音[おと]を怖[こわ]がっています`).',
    },
    {
     kind:'boundary',
     badge:'Drop い before がっている!',
     wrong:'お客[きゃく]さんが少[すこ]し暑[あつ]いがっているようです。',
     right:'お客[きゃく]さんが少[すこ]し==暑[あつ]がっている==ようです。',
     reason:'Always drop final **い** on い-adjectives (**暑[あつ]がっている**, never `暑[あつ]いがっている`).',
    },
   ],
  },
  writing:{
   heading:'Report a visible reaction you noticed in someone today or recently using 〜がっている / 〜がっていた!',
   prompt:'Write 1–2 sentences using 寒[さむ]がっている / うれしがっていた / 残念[ざんねん]がっていた / 怖[こわ]がっている.',
   starter:'（other person）は（reason / objectを）（adj stem）==がっています / がっていました==。',
   aids:[
    {ja:'寒[さむ]がっています',meaning:'looks cold right now'},
    {ja:'暑[あつ]がっています',meaning:'looks hot right now'},
    {ja:'うれしがっていました',meaning:'looked happy (earlier)'},
    {ja:'残念[ざんねん]がっていました',meaning:'looked disappointed'},
    {ja:'〜を怖[こわ]がっています',meaning:'is scared of… right now'},
   ],
   placeholder:'Write your live observation of someone’s feeling here…',
   rubric:[
    'Drops い/だ before がっている and uses を for any object of emotion.',
    'Reports another person’s visible feeling at a specific moment.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Right now',value:'Adj (drop い/だ) + ==がっています==',isJa:true},
    {key:'Past scene',value:'Adj (drop い/だ) + ==がっていました==',isJa:true},
    {key:'Object',value:'Object + ==を== + 〜がっている',isJa:true},
    {key:'vs がる',value:'がる = habit · ==がっている== = visible now'},
   ],
   exceptionTitle:'Always を for the object!',
   exceptionBody:'Even though the base adjective takes **が** (`犬[いぬ]が怖[こわ]い`), the verb **怖[こわ]がっている** requires **を** (`犬[いぬ]を怖[こわ]がっている`)!',
   reminder:{ja:'みんなとても==うれしがっていました==よ。',translation:'Everyone looked really thrilled earlier.'},
   relatedTitle:'Others’ feelings family',
   related:[
    {ja:'〜がる',meaning:'recurring reaction (habit)'},
    {ja:'〜たがっている',meaning:'visibly wanting to do (now)'},
    {ja:'〜そうだ (appearance)',meaning:'looks / seems…'},
   ],
  },
  practiceLead:'Drop い/だ before がっている, mark the object with を, and use it to report another person’s feeling visibly showing at a given moment.',
 },

 G073:{
  id:'G073',
  strandLabel:'Feelings & Perception · Someone’s Recurring Desire (たがる)',
  meaning:{
   heading:'Report another person’s recurring desire or reluctance to act.',
   lead:'At N5 you used **V-たい** (“want to…”) for yourself. To describe **another person’s habitual desire**—like “Kids always want to eat sweets” or “Dad never wants to go to the doctor”—replace the final `い` of `たい` with ==がる== → ==V-stem + たがる==!',
   beforeAfter:{
    beforeLabel:'Your own desire (V-たい)',
    beforeText:'私[わたし]はいつも甘[あま]いお菓子[かし]が食[た]べたいです。',
    beforeIsJapanese:true,
    beforeSub:'I always want to eat sweet snacks.',
    afterLabel:'Another person’s recurring desire (V-たがる)',
    afterJa:'子[こ]どもたちはいつも甘[あま]いお菓子[かし]==を食[た]べたがります==。',
    afterSub:'Kids always want to eat sweet snacks.',
   },
   breakdownTitle:'Sentence breakdown · V ます-stem + たがる (Group 1 verb)',
   tokens:[
    {ja:'子[こ]どもたちは',role:'Third person',literal:'children'},
    {ja:'甘[あま]いお菓子[かし]==を==',role:'Object (MUST be を!)',literal:'sweet snacks'},
    {ja:'==食[た]べたがります==',role:'Recurring desire (V-stem + たがる)',literal:'always want to eat',focus:true},
   ],
   contextSignals:['いつも〜たがる (always wants to…)','すぐ〜たがる (immediately wants to…)','〜たがらない (reluctant to…)','Vます-stem + たがります'],
  },
  formation:{
   heading:'Drop ます from the verb, then attach たがる.',
   lead:'Super clean chain: **ます-stem** (`行[い]き`, `食[た]べ`, `し`, `来[き]`) + ==たがる== (`行[い]きたがる`, `食[た]べたがる`, `したがる`, `来[き]たがる`). The negative **〜たがらない** is extra useful for “refuses / is reluctant to” (`病院[びょういん]へ==行[い]きたがりません==`)!',
   chainTitle:'V ます → drop ます → + たがる (Group 1 verb)',
   chainKind:'transform',
   steps:[
    {form:'食[た]べます · 行[い]きます · します',label:'ます-form'},
    {form:'食[た]べ · 行[い]き · し',label:'ます-stem (drop ます)'},
    {form:'==食[た]べたがる · 行[い]きたがる · したがる==',label:'Habitual desire (others)',focus:true},
   ],
   tables:[
    {
     heading:'Using 〜たがる in positive & negative habits',
     headers:['Form','Example sentence','Meaning'],
     rows:[
      {
       cells:['Positive habit','うちの猫[ねこ]は朝[あさ]になると外[そと]へ==出[で]たがります==。','Our cat always wants to go outside in the morning.'],
       jaCols:[1],
       badge:{text:'Habit',tone:'mint'},
      },
      {
       cells:['Negative (reluctant)','父[ちち]は具合[ぐあい]が悪[わる]くても病院[びょういん]へ==行[い]きたがりません==。','Even when Dad feels unwell, he never wants to go to the clinic.'],
       jaCols:[1],
       badge:{text:'たがらない',tone:'sky'},
      },
      {
       cells:['Direct object (MUST be を!)','弟[おとうと]は何[なん]でも自分[じぶん]で==やりたがります==。','My little brother always wants to do everything himself.'],
       jaCols:[1],
       badge:{text:'Use を!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Crucial particle trap:** With **〜たい**, objects can take が or を (`お菓子[かし]が/を食[た]べたい`). Once it becomes **〜たがる**, it is a **pure verb**, so the direct object **MUST take を** (`お菓子[かし]==を==食[た]べたがる`), never が!',
   qa:[
    {speaker:'A',ja:'お父[とう]さんは海外旅行[かいがいりょこう]に行[い]きますか。',translation:'Does your dad go on overseas trips?'},
    {speaker:'B',ja:'いいえ、飛行機[ひこうき]が苦手[にがて]なので、あまり==行[い]きたがりません==。',translation:'No, he’s not fond of planes, so he rarely wants to go.'},
   ],
  },
  examples:{
   heading:'Spot-on for describing recurring habits, enthusiasm, or reluctance in other people and pets.',
   lead:'Contrast with **〜たがっている** (G074): use **〜たがる** for recurring patterns (`いつも`, `よく`), and **〜たがっている** for a desire visibly showing right now.',
   sentence:{
    label:'Sentence · Kids’ recurring craving',
    ja:'子[こ]どもたちはいつも甘[あま]いお菓子[かし]==を食[た]べたがります==。',
    translation:'Children always want to eat sweet snacks.',
    note:'食[た]べます → 食[た]べ + たがります; object takes を.',
   },
   dialogue:{
    label:'Dialogue · Chatting about a camera-shy coworker',
    turns:[
     {speaker:'A',ja:'田中[たなか]さん、写真[しゃしん]にあまり写[うつ]らないですね。',translation:'Tanaka-san rarely appears in photos.'},
     {speaker:'B',ja:'そうなんです。カメラを向[む]けられても、いつも==写[うつ]りたがらない==んですよ。',translation:'Right. Even if you point a camera at them, they never want to be in pictures.'},
    ],
    note:'写[うつ]りたがらない (“never wants to be photographed”) captures a steady habit.',
   },
   reading:{
    label:'Short reading · A curious little brother',
    ja:'五歳[ごさい]の弟[おとうと]は好奇心[こうきしん]がいっぱいです。大人[おとな]が料理[りょうり]をしていると、すぐ「僕[ぼく]もやる」と言[い]って==手伝[てつだ]いたがります==。でも、夜[よる]九時[くじ]になってもなかなか==寝[ね]たがらない==ので、母[はは]は毎晩[まいばん]大変[たいへん]そうです。',
    translation:'My five-year-old brother is full of curiosity. Whenever adults are cooking, he immediately says “Me too!” and wants to help. Yet even past 9 p.m., he refuses to go to bed, so Mom looks exhausted every night.',
    note:'手伝[てつだ]いたがります (recurring desire) and 寝[ね]たがらない (recurring reluctance).',
   },
   comparison:{
    heading:'Comparison · 〜たい vs 〜たがる vs 〜たがっている',
    columns:[
     {label:'V-たい',tone:'mint'},
     {label:'V-たがる',tone:'sky'},
     {label:'V-たがっている',tone:'sand'},
    ],
    rows:[
     {aspect:'Who wants it?',cells:['**I** (or direct question “you?”)','**Others** (recurring habit)','**Others** (visibly right now)']},
     {aspect:'Object particle',cells:['**を / が**','**MUST be を**','**MUST be を**']},
     {aspect:'Example',ja:true,cells:['日本[にほん]へ==行[い]きたい==。','姉[あね]はすぐ買[か]い物[もの]に==行[い]きたがる==。','兄[あに]は日本[にほん]へ==行[い]きたがっている==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Attach to ます-stem, never dictionary form!',
     wrong:'弟[おとうと]は毎日[まいにち]公園[こうえん]へ行[い]くたがります。',
     right:'弟[おとうと]は毎日[まいにち]公園[こうえん]へ==行[い]きたがります==。',
     reason:'たがる attaches to the **ます-stem** (`行[い]きます → 行[い]き＋たがる`), never dictionary form `行[い]くたがる`.',
    },
    {
     kind:'boundary',
     badge:'Direct object must take を, not が!',
     wrong:'子[こ]どもはいつもしょっぱいスナックが食[た]べたがります。',
     right:'子[こ]どもはいつもしょっぱいスナック==を食[た]べたがります==。',
     reason:'Unlike 〜たい, **〜たがる** is a verb whose direct object must take **を** (`スナックを食[た]べたがります`).',
    },
   ],
  },
  writing:{
   heading:'Describe a recurring desire or reluctance of a family member, friend, or pet using 〜たがる / 〜たがらない!',
   prompt:'Write 1–2 sentences using V-stem + たがります / たがりません.',
   starter:'（other person）はいつも（objectを）（V-stem）==たがります / たがりません==。',
   aids:[
    {ja:'食[た]べたがります',meaning:'always wants to eat'},
    {ja:'行[い]きたがりません',meaning:'doesn’t want to go'},
    {ja:'買[か]いたがります',meaning:'always wants to buy'},
    {ja:'話[はな]したがりません',meaning:'doesn’t want to talk about'},
    {ja:'手伝[てつだ]いたがります',meaning:'always wants to help'},
   ],
   placeholder:'Write about someone’s recurring desire here…',
   rubric:[
    'Attaches たがる to the ます-stem (never dictionary form) and uses を for direct objects.',
    'Describes a third person’s recurring habit or tendency.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Positive',value:'ます-stem + ==たがる / たがります==',isJa:true},
    {key:'Negative',value:'ます-stem + ==たがらない== (reluctant)',isJa:true},
    {key:'Object',value:'Object + ==を== + V-たがる (never が!)',isJa:true},
    {key:'Subject',value:'Third person / pets (recurring habits)'},
   ],
   exceptionTitle:'ます-stem + Object を!',
   exceptionBody:'Always build from the **ます-stem** (`行[い]きたがる`, `来[き]たがる`) and mark direct objects with **を** (`ゲームをしたがる`).',
   reminder:{ja:'父[ちち]はあまり写真[しゃしん]を==撮[と]られたがりません==。',translation:'My dad rarely wants his picture taken.'},
   relatedTitle:'Desire family',
   related:[
    {ja:'〜たがっている',meaning:'visibly wanting (right now)'},
    {ja:'〜たい',meaning:'want to (yourself)'},
    {ja:'〜がほしい',meaning:'want a thing (yourself)'},
   ],
  },
  practiceLead:'Attach たがる to the ます-stem, mark direct objects with を, and use it to report another person’s recurring desire or reluctance.',
 },

 G074:{
  id:'G074',
  strandLabel:'Feelings & Perception · Someone’s Visible Desire Right Now (たがっている)',
  meaning:{
   heading:'Report another person’s desire visibly showing at a given moment.',
   lead:'Your little sister can’t take her eyes off a new comic at the bookstore, or your friend has been itching to visit Kyoto? Report that visible third-person desire with ==V-stem + たがっている== (**たがっています**)! In everyday speech, this is the go-to pattern for **what someone else currently wants to do**.',
   beforeAfter:{
    beforeLabel:'Your own desire (V-たい)',
    beforeText:'私[わたし]はこの本[ほん]を買[か]いたいです。',
    beforeIsJapanese:true,
    beforeSub:'I want to buy this book.',
    afterLabel:'Another person’s visible desire right now (V-たがっている)',
    afterJa:'妹[いもうと]はこの本[ほん]==を買[か]いたがっています==。',
    afterSub:'My little sister clearly wants to buy this book.',
   },
   breakdownTitle:'Sentence breakdown · V ます-stem + たがっている',
   tokens:[
    {ja:'妹[いもうと]は',role:'Third person',literal:'my little sister'},
    {ja:'この本[ほん]==を==',role:'Object (must be を!)',literal:'this book'},
    {ja:'==買[か]いたがっています==',role:'Visibly wanting right now',literal:'is wanting to buy',focus:true},
   ],
   contextSignals:['〜たがっています (now)','〜たがっていました (earlier / lately)','〜たがっていない (doesn’t seem to want)','Vます-stem + たがっている'],
  },
  formation:{
   heading:'Change ～たがる into ～たがっている or ～たがっています.',
   lead:'Clean and predictable: **ます-stem** (`買[か]い`, `会[あ]い`, `行[い]き`, `し`) + ==たがっています== (now) or ==たがっていました== (past scene). Just like 〜たがる, **direct objects always take を** (`カメラ==を==買[か]いたがっている`), and **never use it for yourself**!',
   chainTitle:'V ます-stem → + たがる → + たがっています / たがっていました',
   chainKind:'transform',
   steps:[
    {form:'買[か]います · 会[あ]います · 行[い]きます',label:'ます-form'},
    {form:'買[か]い · 会[あ]い · 行[い]き',label:'ます-stem'},
    {form:'==買[か]いたがっている · 会[あ]いたがっていた==',label:'Visibly wants now / earlier',focus:true},
   ],
   tables:[
    {
     heading:'Real-world uses of 〜たがっている',
     headers:['Situation','Example sentence','Meaning'],
     rows:[
      {
       cells:['Current observation','ケンさんは新[あたら]しいパソコン==を買[か]いたがっています==。','Ken really seems to want to buy a new laptop.'],
       jaCols:[1],
       badge:{text:'Right now',tone:'mint'},
      },
      {
       cells:['Past scene (たがっていた)','山田[やまだ]さんがあなたに==会[あ]いたがっていました==よ。','Yamada-san was saying they really wanted to see you.'],
       jaCols:[1],
       badge:{text:'Passing word',tone:'sky'},
      },
      {
       cells:['Politeness boundary!','× 部長[ぶちょう]は行[い]きたがっています → ○ 部長[ぶちょう]は行[い]きたいとおっしゃっています','Avoid 〜たがっている for superiors!'],
       jaCols:[1],
       badge:{text:'Not for bosses!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Subtle N4 etiquette:** Because **〜たがっている** can sound slightly observant from above (great for kids, family, or close peers), **avoid using it for bosses or honored guests**! For superiors, quote their words respectfully: **部長[ぶちょう]は〜たいとおっしゃっています**.',
   qa:[
    {speaker:'A',ja:'ユキさん、来月[らいげつ]の京都[きょうと]旅行[りょこう]に誘[さそ]ってみようかな。',translation:'Should we invite Yuki on next month’s Kyoto trip?'},
    {speaker:'B',ja:'ぜひ誘[さそ]ってあげて！前[まえ]からずっと京都[きょうと]へ==行[い]きたがっていた==よ。',translation:'Definitely invite her! She’s been wanting to go to Kyoto for ages.'},
   ],
  },
  examples:{
   heading:'Everyday staple for relaying what friends, family members, or kids want to do.',
   lead:'**「〜さんが会[あ]いたがっていましたよ」** (“… was really wanting to see you”) is a super warm, natural line in Japanese social life.',
   sentence:{
    label:'Sentence · Observing a sibling at the bookstore',
    ja:'妹[いもうと]はその新[あたら]しい本[ほん]==を買[か]いたがっています==。',
    translation:'My little sister visibly wants to buy that new book.',
    note:'買[か]います → 買[か]い + たがっています; object takes を.',
   },
   dialogue:{
    label:'Dialogue · Passing along a classmate’s interest',
    turns:[
     {speaker:'A',ja:'明日[あした]の勉強会[べんきょうかい]、あと一人[ひとり]参加[さんか]できそう？',translation:'Is there room for one more person at tomorrow’s study group?'},
     {speaker:'B',ja:'うん、大丈夫[だいじょうぶ]だよ！誰[だれ]か==参加[さんか]したがっている==の？',translation:'Sure, no problem! Is someone wanting to join?'},
     {speaker:'A',ja:'うん、新[あたら]しく入[はい]ったアリさんがぜひ==参加[さんか]したがっている==んだ。',translation:'Yeah, Ali—who just joined—is really eager to take part.'},
    ],
    note:'参加[さんか]する → 参加[さんか]し + たがっている.',
   },
   reading:{
    label:'Short reading · Planning a surprise birthday dinner',
    ja:'来週[らいしゅう]は母[はは]の誕生日[たんじょうび]です。最近[さいきん]、母[はは]は駅前[えきまえ]にできたフランス料理[りょうり]の店[みせ]へ==行[い]きたがっていました==。そこで、父[ちち]と相談[そうだん]して、日曜[にちよう]の夜[よる]にその店[みせ]を予約[よやく]しました。きっと喜[よろこ]んでくれると思[おも]います。',
    translation:'Next week is Mom’s birthday. Lately she’s been wanting to try the new French restaurant in front of the station. So Dad and I talked it over and booked a table for Sunday night. I’m sure she’ll love it.',
    note:'行[い]きたがっていました reports Mom’s visible desire over recent days.',
   },
   comparison:{
    heading:'Comparison · 〜たがっている vs 〜たいと言[い]っている',
    columns:[
     {label:'〜たがっている',tone:'mint'},
     {label:'〜たいと言[い]っている',tone:'sky'},
    ],
    rows:[
     {aspect:'Source of clue',cells:['Shown through **behavior, glances, or eagerness**','Directly from **their spoken words** (“says they want to…”)']},
     {aspect:'Safe for superiors?',cells:['**Avoid** (feels slightly top-down)','**Safe** (upgrade to `おっしゃっています` for bosses)']},
     {aspect:'Example',ja:true,cells:['弟[おとうと]はゲームを==したがっている==。','先輩[せんぱい]は参加[さんか]==したいと言[い]っている==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Direct object must take を, not が!',
     wrong:'友達[ともだち]は日本語[にほんご]が勉強[べんきょう]したがっています。',
     right:'友達[ともだち]は日本語[にほんご]==を勉強[べんきょう]したがっています==。',
     reason:'Just like 〜たがる, direct objects with **〜たがっている** require **を** (`日本語[にほんご]を勉強[べんきょう]したがっています`).',
    },
    {
     kind:'boundary',
     badge:'Never use 〜たがっている for yourself!',
     wrong:'私[わたし]は来年[らいねん]、京都[きょうと]へ行[い]きたがっています。',
     right:'私[わたし]は来年[らいねん]、京都[きょうと]へ==行[い]きたいと思[おも]っています==。',
     reason:'For your own desire, use **行[い]きたいです** or **行[い]きたいと思[おも]っています**, never たがっている.',
    },
   ],
  },
  writing:{
   heading:'Write about something a friend or family member has been wanting to do lately using 〜たがっています!',
   prompt:'Write 1–2 sentences using V-stem + たがっています / たがっていました.',
   starter:'（other person）は最近[さいきん]、（objectを）（V-stem）==たがっています==。',
   aids:[
    {ja:'行[い]きたがっています',meaning:'is wanting to go'},
    {ja:'買[か]いたがっています',meaning:'is wanting to buy'},
    {ja:'会[あ]いたがっていました',meaning:'was wanting to meet'},
    {ja:'参加[さんか]したがっています',meaning:'is wanting to join'},
    {ja:'食[た]べたがっています',meaning:'is wanting to eat'},
   ],
   placeholder:'Write about someone’s current visible desire here…',
   rubric:[
    'Uses ます-stem + たがっています and marks direct objects with を.',
    'Describes a third person (family/peer, not yourself or a superior).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Right now',value:'ます-stem + ==たがっています==',isJa:true},
    {key:'Past scene',value:'ます-stem + ==たがっていました==',isJa:true},
    {key:'Object',value:'Object + ==を== + V-たがっている',isJa:true},
    {key:'Yourself',value:'Use ==V-たい== / ==V-たいと思[おも]っている==',isJa:true},
   ],
   exceptionTitle:'Third person only (not superiors)!',
   exceptionBody:'Never use for yourself (use **〜たい**) or for bosses (use **〜たいとおっしゃっています**).',
   reminder:{ja:'田中[たなか]さんがあなたに==会[あ]いたがっていました==よ。',translation:'Tanaka-san was really wanting to see you.'},
   relatedTitle:'Desire family',
   related:[
    {ja:'〜たがる',meaning:'recurring desire (habit)'},
    {ja:'〜てほしい',meaning:'want someone else to do'},
    {ja:'〜たい',meaning:'want to (yourself)'},
   ],
  },
  practiceLead:'Combine ます-stem + たがっている with を for direct objects to report a third person’s currently visible desire.',
 },

 G075:{
  id:'G075',
  strandLabel:'Feelings & Perception · Wanting Someone to Do (てほしい)',
  meaning:{
   heading:'Express that you want someone else to do or avoid an action.',
   lead:'While **V-たい** means “I want to do it myself,” what if you want **SOMEONE ELSE** to act—like “I want you to come to my party” or “Please don’t open that box”? Use ==(Person)に V-てほしい== (positive) and ==V-ないでほしい== (negative)!',
   visual:{
    mode:'perspective',
    actorRole:'Speaker wishing (I)',
    actorJa:'私[わたし]は',
    actorSub:'Voicing a personal wish',
    actionJa:'早[はや]く==来[き]てほしい==',
    actionLabel:'Want them to do this',
    targetRole:'Person wished upon (に)',
    targetJa:'友達[ともだち]==に==',
    targetSub:'Person expected to act',
   },
   breakdownTitle:'Sentence breakdown · Person (に) + V-てほしい / V-ないでほしい',
   tokens:[
    {ja:'私[わたし]は友達[ともだち]==に==',role:'Person wished upon (に)',literal:'to my friend'},
    {ja:'パーティーに==来[き]て==',role:'Desired action (V-て)',literal:'come to the party'},
    {ja:'==ほしい==です',role:'Speaker’s wish',literal:'I want (them to)',focus:true},
   ],
   contextSignals:['〜に V-てほしい','V-ないでほしい (want them not to)','〜てほしいんですが (soft)','〜てもらいたい (synonym)'],
  },
  formation:{
   heading:'Mark the person with に, then use V-てほしい or V-ないでほしい.',
   lead:'Clean structure: **Person + **==に==** + V-て + **==ほしい== (`手伝[てつだ]ってほしい`). When hoping someone **does NOT** do something, the natural form is ==V-ないでほしい== (`忘[わす]れないでほしい`, `開[あ]けないでほしい`)—much softer and more idiomatic than `V-てほしくない`!',
   chainTitle:'Person + に + (V-て / V-ないで) + ほしい',
   chainKind:'formula',
   steps:[
    {form:'Person wished upon + ==に==',label:'友達[ともだち]に · 弟[おとうと]に'},
    {form:'V-て (+) / V-ないで (−)',label:'来[き]て · 忘[わす]れないで'},
    {form:'==＋ ほしい（です）==',label:'来[き]てほしい · 忘[わす]れないでほしい',focus:true},
   ],
   tables:[
    {
     heading:'Positive vs negative 〜てほしい',
     headers:['Intent','Pattern','Example sentence','Meaning'],
     rows:[
      {
       cells:['Want them to do it','Bに V-==てほしい==','みんなにこの本[ほん]を==読[よ]んでほしい==です。','I want everyone to read this book.'],
       jaCols:[1,2],
       badge:{text:'Positive',tone:'mint'},
      },
      {
       cells:['Want them NOT to do it','Bに V-==ないでほしい==','まだ誰[だれ]にも==言[い]わないでほしい==んだ。','I’d really rather you didn’t tell anyone yet.'],
       jaCols:[1,2],
       badge:{text:'ないでほしい!',tone:'sky'},
      },
      {
       cells:['Soft favor to a peer','V-==てほしいんですが==','ちょっと荷物[にもつ]を==持[も]ってほしいんですが==。','I’d love a hand holding this bag for a sec…'],
       jaCols:[1,2],
      },
     ],
    },
   ],
   constraintNote:'**Essential social rule:** Because **〜てほしい** voices a blunt personal desire, **NEVER direct it straight to a boss, teacher, or client** (`部長[ぶちょう]、確認[かくにん]してほしいです` sounds too forward!). With superiors, always use **〜ていただけませんか**.',
   qa:[
    {speaker:'A',ja:'来月[らいげつ]の発表会[はっぴょうかい]、緊張[きんちょう]するなあ。',translation:'I’m so nervous about next month’s recital.'},
    {speaker:'B',ja:'大丈夫[だいじょうぶ]だよ！見[み]に行[い]くから、いつものように==頑張[がんば]ってほしい==な。',translation:'You’ve got this! I’ll come watch, so I want you to give it your usual best.'},
   ],
  },
  examples:{
   heading:'Warm and candid for expressing heartfelt wishes to friends, family, or close peers.',
   lead:'Compare with **V-たい**: `行[い]きたい` = **I** want to go; `行[い]ってほしい` = **I want you/them** to go!',
   sentence:{
    label:'Sentence · Hoping a friend remembers a promise',
    ja:'大切[たいせつ]な約束[やくそく]だから、==忘[わす]れないでほしい==です。',
    translation:'It’s an important promise, so I hope you won’t forget it.',
    note:'忘[わす]れない (V-ない) + でほしい is the natural negative form.',
   },
   dialogue:{
    label:'Dialogue · Asking a close friend for help moving',
    turns:[
     {speaker:'A',ja:'ねえ、週末[しゅうまつ]の引[ひ]っ越[こ]し、もし暇[ひま]だったら==手伝[てつだ]ってほしい==んだけど。',translation:'Hey, if you’re free this weekend, I’d really love your help with my move.'},
     {speaker:'B',ja:'いいよ！何時[なんじ]に行[い]けばいい？',translation:'Sure thing! What time should I come over?'},
    ],
    note:'Among close friends, 〜てほしいんだけど feels honest and friendly.',
   },
   reading:{
    label:'Short reading · Sharing hopes for visitors to one’s hometown',
    ja:'私[わたし]のふるさとには、美[うつく]しい海[うみ]と古[ふる]いお寺[てら]があります。日本[にほん]へ来[く]る人[ひと]には、大[おお]きい都会[とかい]だけでなく、ぜひこういう静[しず]かな町[まち]にも==来[き]てほしい==です。そして、地元[じもと]のおいしい魚[さかな]を==食[た]べてほしい==と思[おも]っています。',
    translation:'My hometown has a beautiful ocean and old temples. For visitors coming to Japan, I want them not only to see the big cities, but also to visit quiet towns like this. And I hope they’ll try our delicious local fish.',
    note:'来[き]てほしい and 食[た]べてほしい express warm, open wishes for visitors.',
   },
   comparison:{
    heading:'Comparison · V-てほしい vs V-たい vs V-ていただけませんか',
    columns:[
     {label:'Bに V-てほしい',tone:'mint'},
     {label:'V-たい',tone:'sky'},
     {label:'V-ていただけませんか',tone:'sand'},
    ],
    rows:[
     {aspect:'Who does V?',cells:['**Someone else (B)**','**Yourself**','**Someone else (superior / guest)**']},
     {aspect:'Safe for bosses?',cells:['**No!** (too direct)','Self-focused only','**Very polite & ideal!**']},
     {aspect:'Example',ja:true,cells:['君[きみ]に==手伝[てつだ]ってほしい==。','私[わたし]が==手伝[てつだ]いたい==。','==手伝[てつだ]っていただけませんか==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Negative wishes use V-ないでほしい, not V-てほしくない',
     wrong:'この箱[はこ]はまだ開[あ]けてほしくないです。',
     right:'この箱[はこ]はまだ==開[あ]けないでほしい==です。',
     reason:'To hope someone refrains from doing something, **V-ないでほしい** (`開[あ]けないでほしい`) is far more natural and less harsh.',
    },
    {
     kind:'boundary',
     badge:'Never aim 〜てほしい directly at a boss or teacher!',
     wrong:'先生[せんせい]、この作文[さくぶん]をチェックしてほしいです。',
     right:'先生[せんせい]、この作文[さくぶん]を==チェックしていただけませんか==。',
     reason:'Directly stating your wish with 〜てほしい sounds pushy toward teachers or bosses; use **〜ていただけませんか**.',
    },
   ],
  },
  writing:{
   heading:'Write a warm wish for a friend, family member, or visitor using 〜てほしい / 〜ないでほしい!',
   prompt:'Write 1–2 sentences using (Person)に V-てほしい / V-ないでほしい.',
   starter:'（person）に（V-て / V-ないで）==ほしい==です。',
   aids:[
    {ja:'来[き]てほしい',meaning:'want (them) to come'},
    {ja:'読[よ]んでほしい',meaning:'want (them) to read'},
    {ja:'無理[むり]をしないでほしい',meaning:'hope (they) don’t overdo it'},
    {ja:'忘[わす]れないでほしい',meaning:'hope (they) don’t forget'},
    {ja:'元気[げんき]でいてほしい',meaning:'want (them) to stay well'},
   ],
   placeholder:'Write your wish for someone else here…',
   rubric:[
    'Marks the desired actor with に and uses V-てほしい or V-ないでほしい.',
    'Keeps it peer/general-appropriate rather than addressing a superior.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Positive',value:'Person + ==に== + V-==てほしい==',isJa:true},
    {key:'Negative',value:'Person + ==に== + V-==ないでほしい==',isJa:true},
    {key:'Past',value:'〜て==ほしかった== (wished they had…)',isJa:true},
    {key:'To bosses',value:'Switch to ==〜ていただけませんか==',isJa:true},
   ],
   exceptionTitle:'Natural negative: V-ないでほしい!',
   exceptionBody:'Use **V-ないでほしい** (“hope you won’t…”) instead of `V-てほしくない`. To superiors, always use **〜ていただけませんか**.',
   reminder:{ja:'ずっと==元気[げんき]でいてほしい==です。',translation:'I want you to always stay healthy.'},
   relatedTitle:'Wishes & requests family',
   related:[
    {ja:'〜がほしい',meaning:'want a thing (noun)'},
    {ja:'〜たい',meaning:'want to do yourself'},
    {ja:'〜ていただけませんか',meaning:'polite request (humble)'},
   ],
  },
  practiceLead:'Mark the actor with に, use V-ないでほしい for negative wishes, and switch to 〜ていただけませんか when asking superiors.',
 },

 G076:{
  id:'G076',
  strandLabel:'Feelings & Perception · Wanting a Thing (がほしい)',
  meaning:{
   heading:'State that you want an object, person, or abstract thing.',
   lead:'While **V-たい** expresses wanting to do an **action**, use ==Nがほしい== when you want a **thing or noun** (like a new dictionary, free time, or a study buddy)! Because **ほしい is an い-adjective**, the wanted noun takes ==が== (not を) and its negative is ==ほしくない==!',
   beforeAfter:{
    beforeLabel:'Wanting an action (V-たい)',
    beforeText:'新[あたら]しい辞書[じしょ]を買[か]いたいです。',
    beforeIsJapanese:true,
    beforeSub:'I want to buy a new dictionary. (focus on buying)',
    afterLabel:'Wanting the item itself (Nがほしい)',
    afterJa:'新[あたら]しい辞書[じしょ]==がほしい==です。',
    afterSub:'I want a new dictionary. (focus on the item)',
   },
   breakdownTitle:'Sentence breakdown · Noun + が + ほしい (い-adjective)',
   tokens:[
    {ja:'新[あたら]しい辞書[じしょ]',role:'Wanted item / noun (N)',literal:'new dictionary'},
    {ja:'==が==',role:'い-adj object particle (not を!)',literal:'(object)',focus:true},
    {ja:'==ほしい==です',role:'Wanted / want to have (い-adj)',literal:'want',focus:true},
   ],
   contextSignals:['Nがほしいです','Nがほしくないです (negative)','Nがほしかったです (wanted)','Nをほしがっている (3rd person!)'],
  },
  formation:{
   heading:'Mark the desired noun with が, then close with ほしい.',
   lead:'Complete い-adjective endings for **ほしい**: affirmative `==ほしいです==`, negative `==ほしくないです==` (never `ほしいじゃない`!), past `==ほしかったです==`, and for a **third person** switch to the verb ==Nをほしがっている== (`弟[おとうと]は自転車[じてんしゃ]==をほしがっています==`)!',
   chainTitle:'Noun + が + ほしい (self) / Noun + を + ほしがっている (others)',
   chainKind:'formula',
   steps:[
    {form:'Concrete / abstract noun',label:'辞書[じしょ] · 時間[じかん] · 友達[ともだち]'},
    {form:'＋ ==が== (い-adj!)',label:'Never を!'},
    {form:'==ほしい / ほしくない / ほしかった==',label:'Want / don’t want / wanted',focus:true},
   ],
   tables:[
    {
     heading:'Forms of 〜がほしい & switching to third person',
     headers:['Form','Pattern','Example sentence','Meaning'],
     rows:[
      {
       cells:['Affirmative (I)','N==がほしい==です','もっと自分[じぶん]の==時間[じかん]がほしい==です。','I want more time to myself.'],
       jaCols:[1,2],
       badge:{text:'Use が!',tone:'mint'},
      },
      {
       cells:['Negative (I)','N==がほしくない==です','今[いま]は特[とく]に何[なに]も==ほしくない==です。','Right now I don’t particularly want anything.'],
       jaCols:[1,2],
      },
      {
       cells:['Asking a friend','何[なに]==がほしい==ですか','誕生日[たんじょうび]に何[なに]==がほしい==ですか。','What do you want for your birthday?'],
       jaCols:[1,2],
      },
      {
       cells:['Third person!','N==をほしがっている==','弟[おとうと]は新[あたら]しい自転車[じてんしゃ]==をほしがっています==。','My little brother has been wanting a new bicycle.'],
       jaCols:[1,2],
       badge:{text:'3rd person: を!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Two golden rules:** **(1)** Never use `Nがほしい` directly for a third person (`弟[おとうと]は自転車[じてんしゃ]がほしいです` × → use **自転車[じてんしゃ]をほしがっています** ✓). **(2)** Avoid asking superiors or guests `何[なに]がほしいですか` directly (it can sound childish).',
   qa:[
    {speaker:'A',ja:'今[いま]、一番[いちばん]==ほしい==ものは何[なに]ですか。',translation:'What’s the #1 thing you want right now?'},
    {speaker:'B',ja:'軽[かる]くて持[も]ち運[はこ]びやすいパソコン==がほしい==です。',translation:'I want a lightweight laptop that’s easy to carry around.'},
   ],
  },
  examples:{
   heading:'Works equally well for physical goods and abstract wishes like free time, rest, or friends.',
   lead:'Notice in the dialogue how **ほしい** also modifies nouns directly like any い-adjective (`ほしいもの` = “things I want”).',
   sentence:{
    label:'Sentence · Wanting a study tool',
    ja:'漢字[かんじ]を調[しら]べるために、いい電子辞書[でんしじしょ]==がほしい==です。',
    translation:'I want a good electronic dictionary for looking up kanji.',
    note:'電子辞書[でんしじしょ] (noun) + が + ほしいです.',
   },
   dialogue:{
    label:'Dialogue · Picking a birthday gift for a friend',
    turns:[
     {speaker:'A',ja:'もうすぐ誕生日[たんじょうび]だね。何[なに]か==ほしい==ものある？',translation:'Your birthday’s coming up! Is there anything you want?'},
     {speaker:'B',ja:'うーん、最近[さいきん]寒[さむ]いから、暖[あたた]かいマフラー==がほしい==な。',translation:'Hmm, it’s been chilly lately, so I’d love a warm scarf.'},
    ],
    note:'Asking 何[なに]かほしいものある？ is warm and natural with friends and family.',
   },
   reading:{
    label:'Short reading · Different wish lists in one family',
    ja:'もうすぐ年末[ねんまつ]のセールが始[はじ]まります。私[わたし]は通勤用[つうきんよう]の軽[かる]いバッグ==がほしい==です。弟[おとうと]は新[あたら]しいスポーツシューズ==をほしがっています==。母[はは]は「物[もの]よりもゆっくり休[やす]む時間[じかん]==がほしい==」と言[い]っています。',
    translation:'The year-end sales start soon. I want a lightweight bag for commuting. My younger brother wants new athletic shoes. Mom says, “More than things, I want time to rest in peace.”',
    note:'Spot all three side by side: self (`バッグがほしい`), 3rd person (`シューズをほしがっている`), and direct quote (`時間[じかん]がほしいと言[い]っている`).',
   },
   comparison:{
    heading:'Comparison · Nがほしい vs V-たい vs Nをほしがっている',
    columns:[
     {label:'Nがほしい',tone:'mint'},
     {label:'V-たい',tone:'sky'},
     {label:'Nをほしがっている',tone:'sand'},
    ],
    rows:[
     {aspect:'Target',cells:['**Noun / Thing** (yourself)','**Action / Verb** (yourself)','**Noun / Thing** (third person)']},
     {aspect:'Particle',cells:['**が** (`時間[じかん]がほしい`)','**を / が** (`旅行[りょこう]に行[い]きたい`)','**を** (`自転車[じてんしゃ]をほしがっている`)']},
     {aspect:'Negative',ja:true,cells:['==ほしくない==です','==行[い]きたくない==です','==ほしがっていない==']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'ほしい is an い-adj: use が and negative ほしくない!',
     wrong:'今[いま]は車[くるま]をほしいじゃないです。',
     right:'今[いま]は車[くるま]==がほしくない==です。',
     reason:'ほしい is an い-adjective, so it takes **が** (not を) and conjugates negatively as **ほしくない** (never `ほしいじゃない`).',
    },
    {
     kind:'boundary',
     badge:'Switch to Nをほしがっている for a third person',
     wrong:'妹[いもうと]は新[あたら]しいスマートフォンがほしいです。',
     right:'妹[いもうと]は新[あたら]しいスマートフォン==をほしがっています==。',
     reason:'Report a third person’s wish with **Nをほしがっています** (or a quote `ほしいと言[い]っています`).',
    },
   ],
  },
  writing:{
   heading:'Write about one item or abstract thing you want right now using 〜がほしい!',
   prompt:'Write 1–2 sentences using Nがほしいです (optionally add one sentence about someone else with Nをほしがっています).',
   starter:'今[いま]、（concrete / abstract noun）==がほしい==です。',
   aids:[
    {ja:'時間[じかん]がほしい',meaning:'want time'},
    {ja:'パソコンがほしい',meaning:'want a computer'},
    {ja:'友達[ともだち]がほしい',meaning:'want friends'},
    {ja:'〜をほしがっています',meaning:'(they) want…'},
    {ja:'ほしくないです',meaning:'don’t want'},
   ],
   placeholder:'Write what you want with 〜がほしい here…',
   rubric:[
    'Uses が before ほしい and い-adjective endings (ほしくない / ほしかった).',
    'Switches to Nをほしがっている if mentioning a third person.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Affirmative',value:'N + ==がほしい==です',isJa:true},
    {key:'Negative',value:'N + ==がほしくない==です',isJa:true},
    {key:'Past',value:'N + ==がほしかった==です',isJa:true},
    {key:'3rd person',value:'N + ==をほしがっています==',isJa:true},
   ],
   exceptionTitle:'い-adjective (takes が, never を)!',
   exceptionBody:'Never write `本[ほん]をほしい` or `ほしいじゃない`—use **本[ほん]がほしい** and **ほしくない**!',
   reminder:{ja:'ゆっくり休[やす]む==時間[じかん]がほしい==です。',translation:'I want time to relax and rest.'},
   relatedTitle:'Desire family',
   related:[
    {ja:'〜てほしい',meaning:'want someone else to do'},
    {ja:'〜たい',meaning:'want to do (V)'},
    {ja:'〜がっている',meaning:'visibly feeling (3rd person)'},
   ],
  },
  practiceLead:'Use が and い-adjective conjugation with ほしい (ほしくない), and switch to Nをほしがっている for third persons.',
 },

 G077:{
  id:'G077',
  strandLabel:'Feelings & Perception · Sensory Impressions & Hunches (がする)',
  meaning:{
   heading:'Report sounds, voices, smells, tastes, sensations, or hunches caught naturally.',
   lead:'Walk past a bakery and catch the buttery smell of fresh bread, or hear a strange thump outside? Use ==Nがする== (**がします**)! This pattern is strictly for **sensory impressions and gut feelings that arrive on their own**—not intentional actions!',
   beforeAfter:{
    beforeLabel:'Deliberate action (をする)',
    beforeText:'私[わたし]は料理[りょうり]の匂[にお]いをかぎます。',
    beforeIsJapanese:true,
    beforeSub:'I (intentionally) sniff the food.',
    afterLabel:'Involuntary sensory impression (がする)',
    afterJa:'台所[だいどころ]からおいしそうな==匂[にお]いがします==。',
    afterSub:'A delicious-smelling aroma is wafting from the kitchen.',
   },
   breakdownTitle:'Sentence breakdown · sensory / hunch noun + がする',
   tokens:[
    {ja:'台所[だいどころ]から',role:'Source direction',literal:'from the kitchen'},
    {ja:'おいしそうな匂[にお]い',role:'Sensory noun (smell)',literal:'delicious-looking aroma'},
    {ja:'==がします==',role:'Spontaneous perception (MUST be が!)',literal:'is smelled / sensed',focus:true},
   ],
   contextSignals:['音[おと]がする (a sound is heard)','声[こえ]がする (a voice is heard)','匂[にお]いがする (there is a smell)','味[あじ]がする / 気[き]がする'],
  },
  formation:{
   heading:'Pair a sensory or hunch noun with particle が and する.',
   lead:'Memorize the **5 core partners of **==〜がする==: **音[おと]** (sound/noise), **声[こえ]** (voice), **匂[にお]い** (smell/scent), **味[あじ]** (taste/flavor), and **気[き]** (hunch: `雨[あめ]が降[ふ]りそうな==気[き]がする==` = “I have a feeling it’s going to rain”)! Plus physical feelings like **寒気[さむけ]がする** (chills) and **めまいがする** (dizziness).',
   chainTitle:'(音 / 声 / 匂い / 味 / 気) + が + する',
   chainKind:'formula',
   steps:[
    {form:'Modifier (adj / clause)',label:'いい · 変[へん]な · 甘[あま]い · 降[ふ]るような'},
    {form:'Sensory / hunch noun',label:'音[おと] · 声[こえ] · 匂[にお]い · 味[あじ] · 気[き]'},
    {form:'==＋ がする / がします==',label:'Perceived spontaneously!',focus:true},
   ],
   tables:[
    {
     heading:'Five must-know partners of 〜がする',
     headers:['Sense','Phrase','Example sentence','Meaning'],
     rows:[
      {
       cells:['Hearing','音[おと] / 声[こえ]==がする==','外[そと]から変[へん]な==音[おと]がします==。','There’s a strange noise coming from outside.'],
       jaCols:[1,2],
      },
      {
       cells:['Smell','匂[にお]い==がする==','焼[や]きたてのパンのいい==匂[にお]いがします==。','There’s a lovely smell of freshly baked bread.'],
       jaCols:[1,2],
       badge:{text:'Very common',tone:'mint'},
      },
      {
       cells:['Taste','味[あじ]==がする==','このスープは少[すこ]ししょうゆの==味[あじ]がします==。','This soup has a slight taste of soy sauce.'],
       jaCols:[1,2],
      },
      {
       cells:['Hunch / Feeling','〜==気[き]がする==','今日[きょう]はいいことがありそうな==気[き]がします==。','I have a feeling something good will happen today.'],
       jaCols:[1,2],
       badge:{text:'Hunch!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Two key limits:** **(1)** Always use **がする**, never `をする` (`匂[にお]いをする` ×)! **(2)** **Not for ordinary sight**—when describing scenery or things visible to your eyes, use **見[み]える**, not 〜がする.',
   qa:[
    {speaker:'A',ja:'あれ、なんだか焦[こ]げた==匂[にお]いがしません==か。',translation:'Wait, doesn’t something smell burnt?'},
    {speaker:'B',ja:'あ！本当[ほんとう]だ！トースターを見[み]て来[き]ます！',translation:'Oh! You’re right! I’ll go check the toaster!'},
   ],
  },
  examples:{
   heading:'Brings atmosphere, food descriptions, illness symptoms, and gut feelings to life.',
   lead:'Master **〜気[き]がします** (“I have a feeling that…”): it is one of the gentlest, most natural ways to voice a personal hunch in Japanese!',
   sentence:{
    label:'Sentence · Catching a cooking aroma',
    ja:'隣[となり]の部屋[へや]からカレーのいい==匂[にお]いがします==。',
    translation:'A delicious smell of curry is coming from the next room.',
    note:'いい匂[にお]い + がします; から marks where the scent comes from.',
   },
   dialogue:{
    label:'Dialogue · Sharing a hunch before a test',
    turns:[
     {speaker:'A',ja:'今度[こんど]のテスト、難[むずか]しそうだね。',translation:'The upcoming test looks tough.'},
     {speaker:'B',ja:'うん、でも昨日[きのう]復習[ふくしゅう]した文法[ぶんぽう]が出[で]る==気[き]がする==よ。',translation:'Yeah, though I have a feeling the grammar we reviewed yesterday will be on it.'},
    ],
    note:'Plain V + 気[き]がする (“have a hunch that…”).',
   },
   reading:{
    label:'Short reading · A spring morning walk in the park',
    ja:'日曜[にちよう]の朝[あさ]、公園[こうえん]を散歩[さんぽ]しました。木[き]の上[うえ]から鳥[とり]の元気[げんき]な==声[こえ]がして==、どこからか花[はな]の甘[あま]い==匂[にお]いがしました==。もうすぐ本当[ほんとう]に春[はる]が来[く]る==気[き]がして==、うれしくなりました。',
    translation:'On Sunday morning I took a stroll in the park. Cheerful bird voices floated down from the trees, and a sweet floral scent drifted from somewhere. Feeling that spring was truly right around the corner made me smile.',
    note:'Weaves hearing (声[こえ]がして), smell (匂[にお]いがしました), and intuition (気[き]がして) into one scene.',
   },
   comparison:{
    heading:'Comparison · Nがする (sensory impression) vs Nをする (intentional action / wearing)',
    columns:[
     {label:'N + がする',tone:'mint'},
     {label:'N + をする',tone:'sky'},
    ],
    rows:[
     {aspect:'Nature',cells:['**Involuntary** sensory impression or hunch','**Deliberate action** or **wearing accessories**']},
     {aspect:'Typical nouns',cells:['`音[おと]`, `声[こえ]`, `匂[にお]い`, `味[あじ]`, `気[き]`, `めまい`','`勉強[べんきょう]`, `ネクタイ`, `メガネ`, `仕事[しごと]`']},
     {aspect:'Example',ja:true,cells:['いい==匂[にお]いがする==。','青[あお]いネクタイ==をする==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Always use particle が, never を!',
     wrong:'キッチンからおいしそうな匂[にお]いをします。',
     right:'キッチンからおいしそうな==匂[にお]いがします==。',
     reason:'Spontaneous sensory impressions must take **が** (`匂[にお]いがします`, `音[おと]がします`), never `をします`.',
    },
    {
     kind:'boundary',
     badge:'Visual scenery uses 見える, not がする',
     wrong:'窓[まど]からきれいな景色[けしき]がします。',
     right:'窓[まど]からきれいな景色[けしき]が==見[み]えます==。',
     reason:'〜がする covers sounds, voices, smells, tastes, bodily sensations, and hunches—sight uses **見[み]えます**.',
    },
   ],
  },
  writing:{
   heading:'Describe a sensory impression (sound, smell, taste) or a hunch you had today using 〜がします!',
   prompt:'Write 1–2 sentences using 音[おと]がする / 声[こえ]がする / 匂[にお]いがする / 味[あじ]がする / 気[き]がする.',
   starter:'（sourceから / description）（音[おと] / 匂[にお]い / 味[あじ] / 気[き]）==がします==。',
   aids:[
    {ja:'いい匂[にお]いがします',meaning:'smells good'},
    {ja:'変[へん]な音[おと]がします',meaning:'there is a strange sound'},
    {ja:'甘[あま]い味[あじ]がします',meaning:'tastes sweet'},
    {ja:'〜気[き]がします',meaning:'have a feeling that…'},
    {ja:'寒気[さむけ]がします',meaning:'feel chills'},
   ],
   placeholder:'Write your sensory impression or hunch here…',
   rubric:[
    'Uses particle が (never を) with a sensory or hunch noun + する.',
    'Does not apply 〜がする to ordinary visual sight (which uses 見[み]える).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Sound / Voice',value:'音[おと]==がする== · 声[こえ]==がする==',isJa:true},
    {key:'Smell / Taste',value:'匂[にお]い==がする== · 味[あじ]==がする==',isJa:true},
    {key:'Hunch',value:'（plain clause）==気[き]がする==',isJa:true},
    {key:'Body feel',value:'寒気[さむけ]==がする== · めまい==がする==',isJa:true},
   ],
   exceptionTitle:'Always がする & not for sight!',
   exceptionBody:'Never write `匂[にお]いをする`—always **がする**. For sights visible to the eyes, use **見[み]える**.',
   reminder:{ja:'外[そと]から誰[だれ]かの==声[こえ]がします==。',translation:'I can hear someone’s voice from outside.'},
   relatedTitle:'Perception & inference family',
   related:[
    {ja:'見[み]える / 聞[き]こえる',meaning:'be visible / audible'},
    {ja:'〜そうだ (appearance)',meaning:'looks like…'},
    {ja:'〜ようだ',meaning:'seems (sensory clues)'},
   ],
  },
  practiceLead:'Pair 音[おと]・声[こえ]・匂[にお]い・味[あじ]・気[き] with がする (never をする) for involuntary impressions and hunches, and use 見[み]える for sight.',
 },
};
