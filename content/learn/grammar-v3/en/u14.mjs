export default {
 G089:{
  id:'G089',
  strandLabel:'Spatial Positions · On, Under, Inside',
  meaning:{
   heading:'Pinpoint “on, under, and inside” with N の 上[うえ]・下[した]・中[なか].',
   lead:'In Japanese, position words like **上[うえ]** (on/above), **下[した]** (under), and **中[なか]** (inside) are **nouns**. That reverses English word order: name the **reference object first**, add **の**, then add the position (**机[つくえ]の上[うえ]** = “on the desk”).',
   beforeAfter:{
    beforeLabel:'English word order',
    beforeText:'==On== the desk',
    beforeIsJapanese:false,
    beforeSub:'Position word first, reference object second.',
    afterLabel:'Japanese order (N の + Position + に)',
    afterJa:'==机[つくえ]の上[うえ]に==本[ほん]があります。',
    afterSub:'There is a book on the desk.',
   },
   breakdownTitle:'Phrase breakdown · Object + の + Position + に',
   tokens:[
    {ja:'机[つくえ]==の==',role:'Reference object',literal:'the desk’s'},
    {ja:'==上[うえ]== / ==下[した]== / ==中[なか]==',role:'Position noun',literal:'top / underside / inside',focus:true},
    {ja:'==に==',role:'Location particle',literal:'at / on / in',focus:true},
   ],
  },
  formation:{
   heading:'Build N + の + 上[うえ]/下[した]/中[なか] + に (or で when an action happens there).',
   lead:'Once formed, **N の 上[うえ] / 下[した] / 中[なか]** works just like any place noun: use **に** for existence (あります/います), and **で** for an activity (部屋[へや]の中[なか]==で==勉強[べんきょう]します).',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'Reference noun (N)',label:'机[つくえ] / いす / かばん'},
    {form:'==の== + ==上[うえ]・下[した]・中[なか]==',label:'Spatial position',focus:true},
    {form:'に + あります / います',label:'Existence'},
   ],
   workedParts:['かばん','==の中[なか]==','に財布[さいふ]があります。'],
   workedTranslation:'There is a wallet inside the bag.',
   tables:[
    {
     heading:'Core spatial triad: 上[うえ], 下[した], 中[なか]',
     headers:['Position','Sample phrase','Full sentence & meaning'],
     rows:[
      {cells:['On / above','机[つくえ]==の上[うえ]==','机[つくえ]==の上[うえ]に==パソコンがあります。（There is a laptop on the desk.）'],jaCols:[1,2]},
      {cells:['Under','ベッド==の下[した]==','ベッド==の下[した]に==猫[ねこ]がいます。（There is a cat under the bed.）'],jaCols:[1,2]},
      {cells:['Inside','箱[はこ]==の中[なか]==','箱[はこ]==の中[なか]に==手紙[てがみ]があります。（There is a letter in the box.）'],jaCols:[1,2]},
      {cells:['Outside (opp. of 中[なか])','部屋[へや]==の外[そと]==','部屋[へや]==の外[そと]に==自転車[じてんしゃ]があります。（There is a bike outside the room.）'],jaCols:[1,2],badge:{text:'Bonus',tone:'mint'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'かぎはどこにありますか。',translation:'Where are the keys?'},
    {speaker:'B',ja:'かばん==の中[なか]に==ありますよ。',translation:'They’re inside the bag.'},
   ],
  },
  examples:{
   heading:'Your toolkit for finding misplaced items around the house.',
   lead:'You can even stack positions with の, like **棚[たな]の上[うえ]の箱[はこ]の中[なか]** (“inside the box on top of the shelf”).',
   sentence:{
    label:'Sentence · Everyday household location',
    ja:'テーブル==の下[した]に==スリッパがあります。',
    translation:'There are slippers under the table.',
    note:'The location particle に sits at the very end of the position phrase.',
   },
   dialogue:{
    label:'Dialogue · Looking for a passport',
    turns:[
     {speaker:'A',ja:'あれ、パスポートはどこに置[お]きましたか。',translation:'Wait, where did we put the passport?'},
     {speaker:'B',ja:'机[つくえ]の引[ひ]き出[だ]し==の中[なか]に==ありますよ。',translation:'It’s inside the desk drawer.'},
    ],
    note:'引[ひ]き出[だ]しの中[なか]に = inside the drawer.',
   },
   reading:{
    label:'Short reading · Around the living room',
    ja:'テーブル==の上[うえ]に==花[はな]とカップがあります。いす==の下[した]に==白[しろ]い猫[ねこ]が寝[ね]ています。冷蔵庫[れいぞうこ]==の中[なか]に==冷[つめ]たいジュースがあります。',
    translation:'On the table there are flowers and a cup. Under the chair a white cat is sleeping. Inside the fridge there is cold juice.',
    note:'上[うえ], 下[した], and 中[なか] paint a clear, instant mental map of any room.',
   },
   comparison:{
    heading:'N の中[なか]に (existence) vs N の中[なか]で (activity)',
    leftLabel:'N の中[なか]に',
    rightLabel:'N の中[なか]で',
    rows:[
     {aspect:'Verb',left:'Existence (**あります / います**)',right:'Active action (**食[た]べる / 遊[あそ]ぶ / 話[はな]す**)'},
     {aspect:'Example',left:'部屋[へや]==の中[なか]に==犬[いぬ]がいます。',right:'部屋[へや]==の中[なか]で==遊[あそ]びます。',ja:true},
     {aspect:'Meaning',left:'There is a dog inside the room.',right:'Play inside the room.'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Reversed noun order',
     wrong:'上[うえ]の机[つくえ]に本[ほん]があります。',
     right:'==机[つくえ]の上[うえ]に==本[ほん]があります。',
     reason:'Put the reference object (机[つくえ]) before **の**, and the position word (上[うえ]) after **の**.',
    },
    {
     kind:'error',
     badge:'Dropping の',
     wrong:'かばん中[なか]に財布[さいふ]があります。',
     right:'かばん==の中[なか]に==財布[さいふ]があります。',
     reason:'Both words are nouns, so link them with **の** (**かばんの中[なか]に**).',
    },
   ],
  },
  writing:{
   heading:'Try describing where two items are in your room.',
   prompt:'Write 2 sentences using N の 上[うえ]・下[した]・中[なか] about things on your desk or inside your bag.',
   aids:[
    {ja:'机[つくえ]の上[うえ]に',meaning:'on the desk'},
    {ja:'いすの下[した]に',meaning:'under the chair'},
    {ja:'かばんの中[なか]に',meaning:'inside the bag'},
    {ja:'があります / がいます',meaning:'there is (object / living)'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Follows Reference Noun + の + Position + に in the right order.',
    'Includes の between the object and its position word.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'On / above',value:'N + ==の上[うえ]に==',isJa:true},
    {key:'Under',value:'N + ==の下[した]に==',isJa:true},
    {key:'Inside',value:'N + ==の中[なか]に==',isJa:true},
    {key:'Order',value:'Reference object first → ==の== → Position',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Always place the **object first + の + position word** (**机[つくえ]の上[うえ]に**, never 上[うえ]の机[つくえ]に).',
   reminder:{ja:'机[つくえ]==の上[うえ]に==本[ほん]があります。',translation:'There is a book on the desk.'},
   relatedTitle:'Other position words',
   related:[
    {ja:'N の前[まえ]・後[うし]ろ',meaning:'in front of / behind'},
    {ja:'N の右[みぎ]・左[ひだり]',meaning:'to the right / left of'},
    {ja:'N の隣[となり]・近[ちか]く',meaning:'next to / near'},
   ],
  },
  practiceLead:'Keep the order Object + の + 上[うえ]/下[した]/中[なか], and match に (existence) vs で (activity).',
 },

 G090:{
  id:'G090',
  strandLabel:'Spatial Positions · Front & Behind',
  meaning:{
   heading:'Describe “in front of” and “behind” with N の 前[まえ]・後[うし]ろ.',
   lead:'To say **“in front of the station”** or **“behind the school”**, use the same noun frame: **Landmark + の + 前[まえ]** (front) or **後[うし]ろ** (behind). Note the special reading: 後[うし]ろ is read **うしろ**!',
   beforeAfter:{
    beforeLabel:'General location only',
    beforeText:'駅[えき]で会[あ]いましょう。',
    beforeIsJapanese:true,
    beforeSub:'Let’s meet at the station. (Which exact spot?)',
    afterLabel:'Pinpoint the spot with の前[まえ]',
    afterJa:'==駅[えき]の前[まえ]で==会[あ]いましょう。',
    afterSub:'Let’s meet in front of the station.',
   },
   breakdownTitle:'Phrase breakdown · N の前[まえ] (in front) vs N の後[うし]ろ (behind)',
   tokens:[
    {ja:'駅[えき]==の前[まえ]==',role:'In front of landmark',literal:'front of the station',focus:true},
    {ja:'ビル==の後[うし]ろ==',role:'Behind landmark',literal:'back of the building',focus:true},
   ],
  },
  formation:{
   heading:'Link with の—and separate 後[うし]ろ (space) from 後[あと] (time)!',
   lead:'Same kanji, completely different reading and meaning: for **space (“behind”)** read it **うしろ** (後[うし]ろ); for **time (“after”)** read it **あと** (後[あと]で).',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'Building / Person (N)',label:'駅[えき] / 学校[がっこう] / 私[わたし]'},
    {form:'==の== + ==前[まえ]・後[うし]ろ==',label:'Front / behind',focus:true},
    {form:'に / で',label:'Existence / action'},
   ],
   workedParts:['学校[がっこう]','==の後[うし]ろ==','に公園[こうえん]があります。'],
   workedTranslation:'There is a park behind the school.',
   tables:[
    {
     heading:'Using N の前[まえ] and N の後[うし]ろ',
     headers:['Position','Example sentence','Meaning'],
     rows:[
      {cells:['In front of a building','駅[えき]==の前[まえ]に==コンビニがあります。','There is a convenience store in front of the station.'],jaCols:[1]},
      {cells:['Behind a building','郵便局[ゆうびんきょく]==の後[うし]ろに==駐車場[ちゅうしゃじょう]があります。','There is a parking lot behind the post office.'],jaCols:[1]},
      {cells:['People in a photo','田中[たなか]さん==の後[うし]ろに==妹[いもうと]がいます。','My younger sister is behind Tanaka.'],jaCols:[1],badge:{text:'Photo',tone:'mint'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'バス停[てい]はどこにありますか。',translation:'Where is the bus stop?'},
    {speaker:'B',ja:'デパート==の前[まえ]に==あります。',translation:'It’s in front of the department store.'},
   ],
  },
  examples:{
   heading:'Essential for setting meeting spots and describing photos.',
   lead:'In Japan, the most classic meeting points are **駅[えき]の前[まえ]** (“in front of the station”) and **改札[かいさつ]の前[まえ]** (“in front of the ticket gate”).',
   sentence:{
    label:'Sentence · Setting a meeting point',
    ja:'三時[さんじ]に本屋[ほんや]==の前[まえ]で==待[ま]っています。',
    translation:'I’ll be waiting in front of the bookstore at three.',
    note:'Because 待[ま]っています (“waiting”) is an activity, use で after 前[まえ].',
   },
   dialogue:{
    label:'Dialogue · Finding bike parking',
    turns:[
     {speaker:'A',ja:'すみません、自転車[じてんしゃ]はどこに止[と]めますか。',translation:'Excuse me, where do I park my bicycle?'},
     {speaker:'B',ja:'ビル==の後[うし]ろに==置[お]き場[ば]がありますよ。',translation:'There’s a parking area behind the building.'},
    ],
    note:'ビル (building) + の後[うし]ろに = behind the building.',
   },
   reading:{
    label:'Short reading · Class graduation photo',
    ja:'これはクラスの写真[しゃしん]です。先生[せんせい]==の後[うし]ろに==私[わたし]が立[た]っています。私[わたし]==の前[まえ]に==キムさんが座[すわ]っています。',
    translation:'This is our class photo. I am standing behind the teacher. Kim is sitting in front of me.',
    note:'前[まえ] and 後[うし]ろ work smoothly for people in rows as well as buildings.',
   },
   comparison:{
    heading:'Two readings of the same kanji: 後[うし]ろ (space) vs 後[あと] (time)',
    leftLabel:'後[うし]ろ (Location)',
    rightLabel:'後[あと] (Time)',
    rows:[
     {aspect:'Meaning',left:'**Behind** (spatial position)',right:'**After / later** (time sequence)'},
     {aspect:'Example',left:'家[いえ]==の後[うし]ろに==庭[にわ]があります。',right:'仕事[しごと]==の後[あと]で==飲[の]みます。',ja:true},
     {aspect:'Translation',left:'There is a yard behind the house.',right:'I go for drinks after work.'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Wrong reading of 後 for location',
     wrong:'駅[えき]の後[あと]に銀行[ぎんこう]があります。',
     right:'駅[えき]==の後[うし]ろに==銀行[ぎんこう]があります。',
     reason:'For spatial “behind”, always write and read **後[うし]ろ** (うしろ), never あと.',
    },
    {
     kind:'boundary',
     badge:'Missing ろ in 後ろ',
     wrong:'いすの後[うし]に猫[ねこ]がいます。',
     right:'いす==の後[うし]ろに==猫[ねこ]がいます。',
     reason:'Always write the trailing okurigana **ろ** after the kanji → **後[うし]ろ**.',
    },
   ],
  },
  writing:{
   heading:'Try describing what is in front of or behind a landmark.',
   prompt:'Write 2 sentences using N の前[まえ] and N の後[うし]ろ about places around your home or school.',
   aids:[
    {ja:'駅[えき]の前[まえ]に',meaning:'in front of the station'},
    {ja:'学校[がっこう]の後[うし]ろに',meaning:'behind the school'},
    {ja:'コンビニ',meaning:'convenience store'},
    {ja:'があります',meaning:'there is'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Uses の前[まえ] and の後[うし]ろ with the right reading and trailing ろ.',
    'Chooses に for existence and で for active actions.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'In front of',value:'N + ==の前[まえ]に==',isJa:true},
    {key:'Behind',value:'N + ==の後[うし]ろに==',isJa:true},
    {key:'With action',value:'駅[えき]==の前[まえ]で==会[あ]います (uses で)',isJa:true},
    {key:'Contrast',value:'後[うし]ろ (behind) vs 後[あと] (after)',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Always include **ろ** (**後[うし]ろ**, read うしろ) for spatial “behind”, keeping it distinct from **後[あと]** (time).',
   reminder:{ja:'駅[えき]==の前[まえ]に==コンビニがあります。',translation:'There is a convenience store in front of the station.'},
   relatedTitle:'Other position words',
   related:[
    {ja:'N の上[うえ]・下[した]・中[なか]',meaning:'on / under / inside'},
    {ja:'N の右[みぎ]・左[ひだり]',meaning:'right / left'},
    {ja:'N の隣[となり]・近[ちか]く',meaning:'next to / near'},
   ],
  },
  practiceLead:'Use N の前[まえ] and N の後[うし]ろ (read うしろ) accurately, and match に vs で to the verb.',
 },

 G091:{
  id:'G091',
  strandLabel:'Spatial Positions · Right & Left',
  meaning:{
   heading:'Describe left and right positions with 右[みぎ] and 左[ひだり].',
   lead:'To place an object or building on the right (**右[みぎ]**) or left (**左[ひだり]**) side of a reference point, use **N の右[みぎ]** and **N の左[ひだり]**. Add **側[がわ]** (右側[みぎがわ] = “right side”) when referring to sides of a road or hallway.',
   beforeAfter:{
    beforeLabel:'Side not specified',
    beforeText:'銀行[ぎんこう]があります。',
    beforeIsJapanese:true,
    beforeSub:'There is a bank. (Which side?)',
    afterLabel:'Specify with の右[みぎ] / の左[ひだり]',
    afterJa:'スーパー==の右[みぎ]に==銀行[ぎんこう]があります。',
    afterSub:'There is a bank to the right of the supermarket.',
   },
   breakdownTitle:'Phrase breakdown · N の右[みぎ] (right) & N の左[ひだり] (left)',
   tokens:[
    {ja:'本屋[ほんや]==の右[みぎ]==',role:'Right side',literal:'right of the bookstore',focus:true},
    {ja:'本屋[ほんや]==の左[ひだり]==',role:'Left side',literal:'left of the bookstore',focus:true},
   ],
  },
  formation:{
   heading:'Add の右[みぎ] or の左[ひだり] after the reference noun.',
   lead:'Beyond static locations (**N の右[みぎ]にあります**), **右[みぎ]** and **左[ひだり]** power street directions too (**右[みぎ]へ曲[ま]がってください** = “Please turn right”).',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'Reference (N)',label:'銀行[ぎんこう] / 机[つくえ] / 私[わたし]'},
    {form:'==の== + ==右[みぎ]・左[ひだり]==',label:'Right / left',focus:true},
    {form:'に + あります / います',label:'Existence'},
   ],
   workedParts:['ポスト','==の左[ひだり]==','に花屋[はなや]があります。'],
   workedTranslation:'There is a flower shop to the left of the mailbox.',
   tables:[
    {
     heading:'Locations and directions using 右[みぎ] & 左[ひだり]',
     headers:['Role','Example sentence','Meaning'],
     rows:[
      {cells:['Object layout','テレビ==の左[ひだり]に==本棚[ほんだな]があります。','There is a bookshelf to the left of the TV.'],jaCols:[1]},
      {cells:['People','先生[せんせい]==の右[みぎ]に==アリさんがいます。','Ari is to the right of the teacher.'],jaCols:[1]},
      {cells:['Turning','あそこを==右[みぎ]へ==曲[ま]がってください。','Please turn right over there.'],jaCols:[1],badge:{text:'Directions',tone:'mint'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'すみません、ATMはどこにありますか。',translation:'Excuse me, where is the ATM?'},
    {speaker:'B',ja:'エレベーター==の左[ひだり]に==ありますよ。',translation:'It’s to the left of the elevator.'},
   ],
  },
  examples:{
   heading:'Super clear for giving directions or pointing people out in a photo.',
   lead:'Quick kanji hook for **右[みぎ]** vs **左[ひだり]**: 右[みぎ] holds a mouth (口[くち]) — “eat with your right hand”; 左[ひだり] holds a tool/craft symbol (工[こう]) — “left hand holds the craft”.',
   sentence:{
    label:'Sentence · Navigating a building',
    ja:'入口[いりぐち]==の右[みぎ]に==受付[うけつけ]があります。',
    translation:'The reception desk is to the right of the entrance.',
    note:'Heard constantly in offices, hotels, and clinics.',
   },
   dialogue:{
    label:'Dialogue · Street directions',
    turns:[
     {speaker:'A',ja:'すみません、郵便局[ゆうびんきょく]はどこですか。',translation:'Excuse me, where is the post office?'},
     {speaker:'B',ja:'この道[みち]をまっすぐ行[い]くと、==左側[ひだりがわ]に==ありますよ。',translation:'If you go straight down this street, it’s on the left side.'},
    ],
    note:'右側[みぎがわ] (“right side”) and 左側[ひだりがわ] (“left side”) sound super natural for street directions.',
   },
   reading:{
    label:'Short reading · My room layout',
    ja:'ドアを開[あ]けると、==右[みぎ]に==ベッドがあります。ベッド==の左[ひだり]に==勉強机[べんきょうづくえ]があります。机[つくえ]==の右[みぎ]に==小[ちい]さいゴミ箱[ばこ]を置[お]いています。',
    translation:'When you open the door, the bed is on the right. To the left of the bed is a study desk. To the right of the desk I keep a small trash can.',
    note:'With 右[みぎ] and 左[ひだり], you can map out an entire room cleanly in words.',
   },
   comparison:{
    heading:'N の右[みぎ]・左[ひだり] vs N の隣[となり]',
    leftLabel:'N の右[みぎ] / の左[ひだり]',
    rightLabel:'N の隣[となり]',
    rows:[
     {aspect:'Precision',left:'Specifies **exact right or left side**',right:'Simply means **right next to** (either side)'},
     {aspect:'Example',left:'銀行[ぎんこう]==の右[みぎ]に==カフェがあります。',right:'銀行[ぎんこう]==の隣[となり]に==カフェがあります。',ja:true},
     {aspect:'Best when',left:'Side matters (maps, photos, layouts)',right:'You only need to say “adjacent”'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Confusing 右 and 左 kanji',
     wrong:'左[みぎ]へ曲[ま]がります。',
     right:'==右[みぎ]==へ曲[ま]がります。',
     reason:'**右[みぎ]** (with 口[くち]) is right; **左[ひだり]** (with 工[こう]) is left. Double-check the bottom radical!',
    },
    {
     kind:'boundary',
     badge:'Dropping の after reference noun',
     wrong:'銀行[ぎんこう]右[みぎ]に店[みせ]があります。',
     right:'銀行[ぎんこう]==の右[みぎ]に==店[みせ]があります。',
     reason:'Always insert **の** between the landmark and 右[みぎ] / 左[ひだり].',
    },
   ],
  },
  writing:{
   heading:'Try describing what is to your right and left right now.',
   prompt:'Write 2 sentences using N の右[みぎ] and N の左[ひだり] about items in your room or buildings in your town.',
   aids:[
    {ja:'〜の右[みぎ]に',meaning:'to the right of …'},
    {ja:'〜の左[ひだり]に',meaning:'to the left of …'},
    {ja:'右側[みぎがわ]・左側[ひだりがわ]',meaning:'right side / left side'},
    {ja:'があります',meaning:'there is'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Distinguishes 右[みぎ] (right) and 左[ひだり] (left) cleanly.',
    'Includes の right before 右[みぎ] / 左[ひだり] after a reference noun.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Right of',value:'N + ==の右[みぎ]に==',isJa:true},
    {key:'Left of',value:'N + ==の左[ひだり]に==',isJa:true},
    {key:'Street side',value:'==右側[みぎがわ]== / ==左側[ひだりがわ]==',isJa:true},
    {key:'Turning',value:'==右[みぎ]へ== / ==左[ひだり]へ==曲[ま]がる',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Keep **右[みぎ]** (口[くち] = right) and **左[ひだり]** (工[こう] = left) straight, and always connect reference nouns with **の**.',
   reminder:{ja:'スーパー==の右[みぎ]に==銀行[ぎんこう]があります。',translation:'There is a bank to the right of the supermarket.'},
   relatedTitle:'Other position words',
   related:[
    {ja:'N の隣[となり]',meaning:'right next to'},
    {ja:'N の前[まえ]・後[うし]ろ',meaning:'in front of / behind'},
    {ja:'A と B の間[あいだ]',meaning:'between A and B'},
   ],
  },
  practiceLead:'Double-check 右[みぎ] (right) vs 左[ひだり] (left) and keep の right after any reference noun.',
 },

 G092:{
  id:'G092',
  strandLabel:'Spatial Positions · Next To & Near',
  meaning:{
   heading:'Separate “right next to” (隣[となり]) from “near / around” (近[ちか]く).',
   lead:'These two often get lumped together, yet their distance is distinct: **N の隣[となり]** means **immediately adjacent** (side by side with nothing in between), while **N の近[ちか]く** means **nearby / in the vicinity**.',
   beforeAfter:{
    beforeLabel:'In the neighborhood (近[ちか]く)',
    beforeText:'駅[えき]==の近[ちか]くに==カフェがあります。',
    beforeIsJapanese:true,
    beforeSub:'There is a café near the station. (Within a short walk)',
    afterLabel:'Right next door (隣[となり])',
    afterJa:'銀行[ぎんこう]==の隣[となり]に==カフェがあります。',
    afterSub:'There is a café right next to the bank.',
   },
   breakdownTitle:'Distance split · right next door (隣[となり]) vs nearby area (近[ちか]く)',
   tokens:[
    {ja:'銀行[ぎんこう]==の隣[となり]==',role:'Directly adjacent',literal:'next to the bank',focus:true},
    {ja:'駅[えき]==の近[ちか]く==',role:'Nearby vicinity',literal:'near the station',focus:true},
   ],
  },
  formation:{
   heading:'Both link via の: N の隣[となり]に and N の近[ちか]くに.',
   lead:'Native-speaker nuance: **隣[となり]** is mainly used for **two things of the same category** (person next to person, building next to building, room next to room). For mismatched items (like a bag beside a desk), Japanese prefers **横[よこ]** or **そば**!',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'Landmark (N)',label:'駅[えき] / 銀行[ぎんこう] / 私[わたし]'},
    {form:'==の== + ==隣[となり]・近[ちか]く==',label:'Next to / near',focus:true},
    {form:'に / で',label:'Existence / action'},
   ],
   workedParts:['私[わたし]の家[いえ]','==の近[ちか]く==','に大[おお]きい公園[こうえん]があります。'],
   workedTranslation:'There is a big park near my house.',
   tables:[
    {
     heading:'Choosing 隣[となり] vs 近[ちか]く by distance',
     headers:['Word','Range','Example sentence'],
     rows:[
      {cells:['==の隣[となり]==','Immediately adjacent (same type)','郵便局[ゆうびんきょく]==の隣[となり]に==病院[びょういん]があります。'],jaCols:[0,2],badge:{text:'Next door',tone:'mint'}},
      {cells:['==の隣[となり]== (people)','Sitting / living next door','私[わたし]==の隣[となり]に==アリさんが座[すわ]っています。'],jaCols:[0,2]},
      {cells:['==の近[ちか]く==','In the nearby area','学校[がっこう]==の近[ちか]くに==住[す]んでいます。'],jaCols:[0,2],badge:{text:'Nearby',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'この辺[へん]にコンビニはありますか。',translation:'Is there a convenience store around here?'},
    {speaker:'B',ja:'はい、駅[えき]==の近[ちか]くに==あります。本屋[ほんや]==の隣[となり]==ですよ。',translation:'Yes, near the station. Right next to the bookstore!'},
   ],
  },
  examples:{
   heading:'The favorite duo for describing neighborhoods and giving directions.',
   lead:'Speakers frequently zoom in by giving the general area with **近[ちか]く** first, then locking down the exact door with **隣[となり]**!',
   sentence:{
    label:'Sentence · Talking about where you live',
    ja:'私[わたし]は駅[えき]==の近[ちか]くに==住[す]んでいます。',
    translation:'I live near the station.',
    note:'住[す]んでいます (“live”) pairs with に → 駅[えき]の近[ちか]くに住[す]んでいます.',
   },
   dialogue:{
    label:'Dialogue · Finding a room indoors',
    turns:[
     {speaker:'A',ja:'すみません、会議室[かいぎしつ]はどこですか。',translation:'Excuse me, where is the meeting room?'},
     {speaker:'B',ja:'受付[うけつけ]==の隣[となり]==です。すぐ分[わ]かりますよ。',translation:'Right next to reception. You’ll spot it right away.'},
    ],
    note:'Two adjacent spaces on the same floor fit 隣[となり] perfectly.',
   },
   reading:{
    label:'Short reading · My neighborhood',
    ja:'私[わたし]のアパートは大学[だいがく]==の近[ちか]くに==あります。アパート==の隣[となり]に==小[ちい]さいパン屋[や]があります。毎朝[まいあさ]、いいにおいがします。',
    translation:'My apartment is near the university. Right next to the apartment is a small bakery. Every morning it smells wonderful.',
    note:'Notice the zoom: university is in the nearby area (近[ちか]く), bakery is right next door (隣[となり]).',
   },
   comparison:{
    heading:'N の隣[となり] vs N の近[ちか]く',
    leftLabel:'N の隣[となり]',
    rightLabel:'N の近[ちか]く',
    rows:[
     {aspect:'Distance',left:'**Immediately side by side** (nothing in between)',right:'**Nearby / in the general vicinity**'},
     {aspect:'Example',left:'銀行[ぎんこう]==の隣[となり]に==花屋[はなや]があります。',right:'駅[えき]==の近[ちか]くに==花屋[はなや]があります。',ja:true},
     {aspect:'Nuance',left:'Best for **same-category** neighbors',right:'Works for any landmark or area'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Use noun 近く, not adjective 近い',
     wrong:'駅[えき]の近[ちか]いに店[みせ]があります。',
     right:'駅[えき]==の近[ちか]くに==店[みせ]があります。',
     reason:'近[ちか]い is an adjective (“close”). After の to name a location (“near the station”), you must use the noun form **近[ちか]く**!',
    },
    {
     kind:'boundary',
     badge:'Keep の before 隣 / 近く',
     wrong:'銀行[ぎんこう]隣[となり]にカフェがあります。',
     right:'銀行[ぎんこう]==の隣[となり]に==カフェがあります。',
     reason:'Always include **の** between the landmark and 隣[となり] / 近[ちか]く.',
    },
   ],
  },
  writing:{
   heading:'Try describing what is near and next to your home.',
   prompt:'Write 2 sentences: one using N の近[ちか]く and one using N の隣[となり] about places or seats around you.',
   aids:[
    {ja:'〜の近[ちか]くに',meaning:'near …'},
    {ja:'〜の隣[となり]に',meaning:'next to …'},
    {ja:'スーパー・公園[こうえん]',meaning:'supermarket / park'},
    {ja:'があります / 住[す]んでいます',meaning:'there is / live'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Uses の近[ちか]く (never の近[ちか]い) for “near”.',
    'Uses の隣[となり] for directly adjacent buildings, rooms, or people.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Right next to',value:'N + ==の隣[となり]に==',isJa:true},
    {key:'Near / around',value:'N + ==の近[ちか]くに== (never 近[ちか]い!)',isJa:true},
    {key:'Live near',value:'駅[えき]==の近[ちか]くに==住[す]んでいます',isJa:true},
    {key:'Different types',value:'Use N の==横[よこ]== / ==そば==',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'After **の**, always use the noun **近[ちか]く** (never 近[ちか]い!), and reserve **隣[となり]** for immediately adjacent neighbors.',
   reminder:{ja:'銀行[ぎんこう]==の隣[となり]に==カフェがあります。',translation:'There is a café right next to the bank.'},
   relatedTitle:'Other position words',
   related:[
    {ja:'N の右[みぎ]・左[ひだり]',meaning:'to the right / left'},
    {ja:'A と B の間[あいだ]',meaning:'between A and B'},
    {ja:'N の前[まえ]・後[うし]ろ',meaning:'in front of / behind'},
   ],
  },
  practiceLead:'Distinguish 隣[となり] (right next door) from 近[ちか]く (nearby), and never write 近[ちか]い after の.',
 },

 G093:{
  id:'G093',
  strandLabel:'Existence · Asking Location',
  meaning:{
   heading:'Ask where an object or place is with N はどこにありますか.',
   lead:'Whenever you are looking for an item, room, or building—like **“Where are the keys?”** or **“Where is the post office?”**—ask **N はどこにありますか** (and switch to **どこにいますか** for people or animals).',
   beforeAfter:{
    beforeLabel:'Short version (N はどこですか)',
    beforeText:'郵便局[ゆうびんきょく]はどこですか。',
    beforeIsJapanese:true,
    beforeSub:'Where is the post office? (Brief & common)',
    afterLabel:'Full version with ありますか',
    afterJa:'郵便局[ゆうびんきょく]は==どこにありますか==。',
    afterSub:'Where is the post office located?',
   },
   breakdownTitle:'Sentence breakdown · item/place topic (は) + どこにありますか',
   tokens:[
    {ja:'郵便局[ゆうびんきょく]は',role:'Place/item sought',literal:'the post office'},
    {ja:'==どこに==',role:'Asking location',literal:'where',focus:true},
    {ja:'==ありますか==',role:'Exists (object/place)',literal:'is it?',focus:true},
   ],
  },
  formation:{
   heading:'Use あります for objects/places and います for people/animals.',
   lead:'Keep the particle rule crisp: with **です**, omit に (**どこですか**). With **あります / います**, you must include **に** (**どこにありますか** / **どこにいますか**).',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'Object / Place + は',label:'What you are looking for'},
    {form:'==どこに==',label:'Where',focus:true},
    {form:'==ありますか==。',label:'Is it? (object/place)',focus:true},
   ],
   workedParts:['すみません、本屋[ほんや]は','==どこに==','==ありますか==。'],
   workedTranslation:'Excuse me, where is the bookstore?',
   tables:[
    {
     heading:'Three ways to ask “where is …?” in N5',
     headers:['Pattern','Used for','Example'],
     rows:[
      {cells:['N は==どこにありますか==','Objects, shops, buildings, rooms','はさみは==どこにありますか==。'],jaCols:[0,2],badge:{text:'Things/Places',tone:'mint'}},
      {cells:['N は==どこにいますか==','People and animals','田中[たなか]さんは==どこにいますか==。'],jaCols:[0,2],badge:{text:'People/Pets',tone:'sand'}},
      {cells:['N は==どこですか==','Quick default (things, places, or people)','トイレは==どこですか==。'],jaCols:[0,2]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'すみません、切符[きっぷ]売[う]り場[ば]は==どこにありますか==。',translation:'Excuse me, where is the ticket counter?'},
    {speaker:'B',ja:'あそこの階段[かいだん]の下[した]にありますよ。',translation:'It’s under those stairs over there.'},
   ],
  },
  examples:{
   heading:'Essential when hunting for items at home or aisles in a store.',
   lead:'In any Japanese supermarket, just ask a clerk **すみません、牛乳[ぎゅうにゅう]はどこにありますか** (“Excuse me, where is the milk?”) and they will guide you straight there.',
   sentence:{
    label:'Sentence · Finding an item at a store',
    ja:'すみません、パンは==どこにありますか==。',
    translation:'Excuse me, where is the bread?',
    note:'Polite, direct, and immediately understood by shop staff.',
   },
   dialogue:{
    label:'Dialogue · Looking for glasses at home',
    turns:[
     {speaker:'A',ja:'あれ、私[わたし]のメガネは==どこにありますか==。',translation:'Wait, where are my glasses?'},
     {speaker:'B',ja:'テレビの上[うえ]にありますよ。',translation:'They’re on top of the TV!'},
    ],
    note:'どこにありますか questions pair naturally with Location + にあります replies.',
   },
   reading:{
    label:'Short reading · First day on campus',
    ja:'学生[がくせい]：「すみません、図書館[としょかん]は==どこにありますか==。」\n職員[しょくいん]：「このビルを出[で]て、右[みぎ]にあります。食堂[しょくどう]の隣[となり]ですよ。」',
    translation:'Student: “Excuse me, where is the library?”\nStaff: “Go out this building and it’s on the right, next to the cafeteria.”',
    note:'どこにありますか sounds especially polite and clear when asking staff or strangers.',
   },
   comparison:{
    heading:'どこにありますか vs どこですか',
    leftLabel:'N はどこにありますか',
    rightLabel:'N はどこですか',
    rows:[
     {aspect:'Particle に',left:'**Requires に** (どこ==に==ありますか)',right:'**No に** (never どこにですか)'},
     {aspect:'For people?',left:'Switch to **どこにいますか** for people',right:'Works for places, things, and people'},
     {aspect:'Feel',left:'Focuses on physical placement (“located where”)',right:'Shorter and faster'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Dropping に before ありますか',
     wrong:'銀行[ぎんこう]はどこありますか。',
     right:'銀行[ぎんこう]は==どこにありますか==。',
     reason:'With あります / います, always include **に** right after どこ (**どこにありますか**).',
    },
    {
     kind:'error',
     badge:'Do not use ありますか for people',
     wrong:'山田[やまだ]さんはどこにありますか。',
     right:'山田[やまだ]さんは==どこにいますか==。',
     reason:'When asking where a person or animal is, always use **いますか**, never ありますか.',
    },
   ],
  },
  writing:{
   heading:'Try asking where two items or places are.',
   prompt:'Write 2 questions using N はどこにありますか (like asking for an item in a shop or a facility at a station).',
   aids:[
    {ja:'すみません、',meaning:'excuse me,'},
    {ja:'どこにありますか',meaning:'where is it? (thing/place)'},
    {ja:'ATM・トイレ',meaning:'ATM / restroom'},
    {ja:'駅[えき]・本屋[ほんや]',meaning:'station / bookstore'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Includes the particle に before ありますか (どこにありますか).',
    'Uses ありますか strictly for objects/places (not people or animals).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Object / Place',value:'N は ==どこにありますか==',isJa:true},
    {key:'Person / Animal',value:'N は ==どこにいますか==',isJa:true},
    {key:'Short form',value:'N は ==どこですか== (no に!)',isJa:true},
    {key:'Answer with',value:'Location + ==にあります==',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Never omit **に** before ありますか (**どこにありますか**), and switch to **いますか** for people or pets.',
   reminder:{ja:'すみません、郵便局[ゆうびんきょく]は==どこにありますか==。',translation:'Excuse me, where is the post office?'},
   relatedTitle:'Matching answer frames',
   related:[
    {ja:'N は Location にあります',meaning:'N is located at …'},
    {ja:'N は Location にいます',meaning:'person N is at …'},
    {ja:'N の上[うえ]・下[した]・隣[となり]',meaning:'position words'},
   ],
  },
  practiceLead:'Include に before ありますか, and match ありますか (objects/places) vs いますか (people/animals).',
 },

 G094:{
  id:'G094',
  strandLabel:'Existence · Stating Object Location',
  meaning:{
   heading:'Tell where a specific object or place is with N は Location にあります.',
   lead:'When the object or building is already the topic (for example, answering “Where is the ATM?”), mark it with **は** up front and state its location with **Location + にあります**.',
   beforeAfter:{
    beforeLabel:'Introducing what exists at place X',
    beforeText:'駅[えき]の前[まえ]にATMがあります。',
    beforeIsJapanese:true,
    beforeSub:'There is an ATM in front of the station.',
    afterLabel:'Stating where a known thing is (N は Location にあります)',
    afterJa:'ATM==は==駅[えき]の前[まえ]==にあります==。',
    afterSub:'The ATM is in front of the station.',
   },
   breakdownTitle:'Sentence breakdown · known thing (は) + location (に) + あります',
   tokens:[
    {ja:'ATM==は==',role:'Topic thing/place',literal:'the ATM'},
    {ja:'駅[えき]の前[まえ]==に==',role:'Exact spot',literal:'in front of the station',focus:true},
    {ja:'==あります==',role:'Exists (object/place)',literal:'is located',focus:true},
   ],
  },
  formation:{
   heading:'Place the known thing + は first, followed by Location + にあります.',
   lead:'This is the exact mirror answer to **N はどこにありますか**—and if the listener just named the item, you can even drop N は (**二階[にかい]にあります** = “It’s on the second floor”).',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'Object / Place + ==は==',label:'What you are locating'},
    {form:'Location + ==に==',label:'Where it is',focus:true},
    {form:'==あります==。',label:'Is located',focus:true},
   ],
   workedParts:['私[わたし]の辞書[じしょ]==は==','机[つくえ]の上[うえ]==に==','==あります==。'],
   workedTranslation:'My dictionary is on the desk.',
   tables:[
    {
     heading:'Everyday examples of N は Location にあります',
     headers:['Topic','Full sentence','Meaning'],
     rows:[
      {cells:['Personal item','パスポート==は==かばんの中[なか]==にあります==。','My passport is in my bag.'],jaCols:[1]},
      {cells:['Room','会議室[かいぎしつ]==は==三階[さんがい]==にあります==。','The meeting room is on the third floor.'],jaCols:[1]},
      {cells:['Landmark','金閣寺[きんかくじ]==は==京都[きょうと]==にあります==。','Kinkakuji is in Kyoto.'],jaCols:[1],badge:{text:'Geography',tone:'mint'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'すみません、公衆電話[こうしゅうでんわ]はどこにありますか。',translation:'Excuse me, where is a payphone?'},
    {speaker:'B',ja:'入口[いりぐち]の隣[となり]==にあります==よ。',translation:'It’s right next to the entrance.'},
   ],
  },
  examples:{
   heading:'Scales from household keys all the way to cities and mountains.',
   lead:'Notice how clean and versatile this pattern is—from **鍵[かぎ]はここにあります** (“The keys are here”) to **東京[とうきょう]タワーは港区[みなとく]にあります** (“Tokyo Tower is in Minato Ward”).',
   sentence:{
    label:'Sentence · Geographic location',
    ja:'富士山[ふじさん]==は==山梨県[やまなしけん]と静岡県[しずおかけん]==にあります==。',
    translation:'Mount Fuji is located in Yamanashi and Shizuoka Prefectures.',
    note:'To say “is located in a city or region”, always use N は Place にあります.',
   },
   dialogue:{
    label:'Dialogue · Inside a department store',
    turns:[
     {speaker:'A',ja:'すみません、文房具[ぶんぼうぐ]売[う]り場[ば]はどこですか。',translation:'Excuse me, where is the stationery department?'},
     {speaker:'B',ja:'文房具[ぶんぼうぐ]売[う]り場[ば]==は==五階[ごかい]==にあります==。',translation:'The stationery section is on the fifth floor.'},
    ],
    note:'Clear, polite, and standard when giving floor or department locations.',
   },
   reading:{
    label:'Short reading · Guest house guide',
    ja:'タオル==は==洗面所[せんめんじょ]の棚[たな]==にあります==。コップ==は==キッチン==にあります==。Wi-Fiのパスワード==は==テーブルの上[うえ]の紙[かみ]==にあります==。',
    translation:'Towels are on the bathroom shelf. Cups are in the kitchen. The Wi-Fi password is on the sheet of paper on the table.',
    note:'When walking someone through where each essential item is kept, N は Location にあります is the clearest frame.',
   },
   comparison:{
    heading:'N は Location にあります vs Location に N があります',
    leftLabel:'N は Location にあります',
    rightLabel:'Location に N があります',
    rows:[
     {aspect:'Is N already known?',left:'**Yes, specific/known** (“my keys”, “the restroom”)',right:'**Newly introduced** (“there is a café”)'},
     {aspect:'Example',left:'本[ほん]==は==机[つくえ]の上[うえ]==にあります==。',right:'机[つくえ]の上[うえ]==に==本[ほん]==があります==。',ja:true},
     {aspect:'Meaning',left:'The book is on the desk.',right:'There is a book on the desk.'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Use に, not で',
     wrong:'図書館[としょかん]は駅[えき]の近[ちか]くであります。',
     right:'図書館[としょかん]は駅[えき]の近[ちか]く==にあります==。',
     reason:'Where an object or building sits always takes **にあります**, never であります.',
    },
    {
     kind:'boundary',
     badge:'Keep に even after ここ / あそこ',
     wrong:'傘[かさ]はここあります。',
     right:'傘[かさ]はここ==にあります==。',
     reason:'Even though ここ already means “here”, you still need **に** right before あります (**ここにあります**).',
    },
   ],
  },
  writing:{
   heading:'Try stating where two items or landmarks are located.',
   prompt:'Write 2 sentences using N は Location にあります (about personal items at home or landmarks in your city).',
   aids:[
    {ja:'〜は〜にあります',meaning:'… is located at …'},
    {ja:'机[つくえ]の上[うえ]に',meaning:'on the desk'},
    {ja:'駅[えき]の近[ちか]くに',meaning:'near the station'},
    {ja:'二階[にかい]に',meaning:'on the second floor'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Marks the item/place being located with は.',
    'Includes に right before あります (not で or omitted).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pattern',value:'Object / Place ==は== Location ==にあります==',isJa:true},
    {key:'Negative',value:'Object ==は== Location ==にはありません==',isJa:true},
    {key:'With ここ/あそこ',value:'ここ==にあります== (needs に!)',isJa:true},
    {key:'Geography',value:'Place ==は== City/Country ==にあります==',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Always keep **に** before あります—including after **ここ・そこ・あそこ** (**ここにあります**, never ここあります).',
   reminder:{ja:'会議室[かいぎしつ]==は==三階[さんがい]==にあります==。',translation:'The meeting room is on the third floor.'},
   relatedTitle:'Related location frames',
   related:[
    {ja:'N は Location にいます',meaning:'where people/animals are'},
    {ja:'Location に N があります',meaning:'there is N at Location'},
    {ja:'N はどこにありますか',meaning:'asking where N is'},
   ],
  },
  practiceLead:'Put the item or place as the topic (は), then give its location cleanly with Location + にあります.',
 },

 G095:{
  id:'G095',
  strandLabel:'Existence · Stating Where People & Pets Are',
  meaning:{
   heading:'Say where a person or animal is with N は Location にいます.',
   lead:'The living-being partner to G094: put the **person or animal as the topic with は**, then tell where they are with **Location + にいます** (“Mr. Tanaka is in the meeting room”).',
   beforeAfter:{
    beforeLabel:'Reporting who is in room X',
    beforeText:'会議室[かいぎしつ]に田中[たなか]さんがいます。',
    beforeIsJapanese:true,
    beforeSub:'There is Mr. Tanaka in the meeting room.',
    afterLabel:'Stating where a specific person is (N は Location にいます)',
    afterJa:'田中[たなか]さん==は==会議室[かいぎしつ]==にいます==。',
    afterSub:'Mr. Tanaka is in the meeting room.',
   },
   breakdownTitle:'Sentence breakdown · person/animal (は) + location (に) + います',
   tokens:[
    {ja:'田中[たなか]さん==は==',role:'Person sought',literal:'Mr. Tanaka'},
    {ja:'会議室[かいぎしつ]==に==',role:'Current location',literal:'in the meeting room',focus:true},
    {ja:'==います==',role:'Exists (living)',literal:'is',focus:true},
   ],
  },
  formation:{
   heading:'Person / Animal + は + Location + にいます (negative: いません).',
   lead:'You will use this constantly at work, at school, and at home whenever checking where family members, coworkers, or pets are.',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'Person / Animal + ==は==',label:'Who you are locating'},
    {form:'Location + ==に==',label:'Where they are',focus:true},
    {form:'==います / いません==。',label:'Is / is not there',focus:true},
   ],
   workedParts:['猫[ねこ]==は==','いすの下[した]==に==','==います==。'],
   workedTranslation:'The cat is under the chair.',
   tables:[
    {
     heading:'Everyday N は Location にいます sentences',
     headers:['Context','Example sentence','Meaning'],
     rows:[
      {cells:['At work','山田[やまだ]さん==は==今[いま]、オフィス==にいます==。','Yamada is in the office right now.'],jaCols:[1]},
      {cells:['At home','母[はは]==は==キッチン==にいます==。','Mom is in the kitchen.'],jaCols:[1]},
      {cells:['Abroad','兄[あに]==は==今[いま]、日本[にほん]==にいます==。','My older brother is in Japan right now.'],jaCols:[1],badge:{text:'Currently in',tone:'mint'}},
      {cells:['Not here','佐藤[さとう]さん==は==今日[きょう]、ここ==にはいません==。','Sato is not here today.'],jaCols:[1]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'すみません、ミラーさんはどこ==にいます==か。',translation:'Excuse me, where is Mr. Miller?'},
    {speaker:'B',ja:'ミラーさん==は==食堂[しょくどう]==にいます==よ。',translation:'Mr. Miller is in the cafeteria.'},
   ],
  },
  examples:{
   heading:'The everyday office and household phrase for locating someone.',
   lead:'When someone calls or stops by asking for a coworker who is in another room, simply reply **X さんは Room にいます**.',
   sentence:{
    label:'Sentence · Locating a friend on campus',
    ja:'アリさん==は==図書館[としょかん]==にいます==よ。',
    translation:'Ari is in the library.',
    note:'Simply stating where someone is takes にいます (never でいます).',
   },
   dialogue:{
    label:'Dialogue · Looking for a pet at home',
    turns:[
     {speaker:'A',ja:'あれ、ポチはどこ==にいます==か。',translation:'Hey, where’s Pochi?'},
     {speaker:'B',ja:'庭[にわ]==にいます==よ。木[き]の下[した]==にいます==。',translation:'He’s out in the yard, under the tree.'},
    ],
    note:'Pets always take います, just like people.',
   },
   reading:{
    label:'Short reading · Where everyone is right now',
    ja:'今[いま]、父[ちち]==は==会社[かいしゃ]==にいます==。母[はは]==は==スーパー==にいます==。妹[いもうと]==は==自分[じぶん]の部屋[へや]==にいます==。犬[いぬ]のモモ==は==玄関[げんかん]の前[まえ]==にいます==。',
    translation:'Right now Dad is at work. Mom is at the supermarket. My younger sister is in her room. Our dog Momo is in front of the entryway.',
    note:'Every family member and pet lines up smoothly with N は Location にいます.',
   },
   comparison:{
    heading:'N は Location にいます vs N は Location にあります',
    leftLabel:'N は Location にいます',
    rightLabel:'N は Location にあります',
    rows:[
     {aspect:'Subject',left:'**People & animals**',right:'**Objects, plants, buildings**'},
     {aspect:'Example',left:'妹[いもうと]==は==部屋[へや]==にいます==。',right:'机[つくえ]==は==部屋[へや]==にあります==。',ja:true},
     {aspect:'Negative',left:'==いません==',right:'==ありません==',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'People never take あります',
     wrong:'先生[せんせい]は教室[きょうしつ]にあります。',
     right:'先生[せんせい]は教室[きょうしつ]==にいます==。',
     reason:'For people and animals, always use **います**, never あります.',
    },
    {
     kind:'error',
     badge:'Existence takes に, not で',
     wrong:'母[はは]はうちでいます。',
     right:'母[はは]はうち==にいます==。',
     reason:'います simply states where someone is located—it always takes **にいます**, never でいます.',
    },
   ],
  },
  writing:{
   heading:'Try stating where your family or friends are right now.',
   prompt:'Write 2 sentences using N は Location にいます / にいません about people or pets around you.',
   aids:[
    {ja:'〜は〜にいます',meaning:'… is at … (person/pet)'},
    {ja:'今[いま]',meaning:'right now'},
    {ja:'部屋[へや]に・会社[かいしゃ]に',meaning:'in the room / at work'},
    {ja:'いません',meaning:'is not there'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Uses います / いません strictly for people or animals.',
    'Marks the location with に (never で).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Affirmative',value:'Person / Pet ==は== Location ==にいます==',isJa:true},
    {key:'Negative',value:'Person / Pet ==は== Location ==にいません==',isJa:true},
    {key:'Question',value:'Person ==は== どこ==にいますか==',isJa:true},
    {key:'Contrast',value:'Objects / Places → use ==にあります==',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Always use **にいます** (never でいます or にあります) when stating where a person or animal is.',
   reminder:{ja:'田中[たなか]さん==は==会議室[かいぎしつ]==にいます==。',translation:'Mr. Tanaka is in the meeting room.'},
   relatedTitle:'Related location patterns',
   related:[
    {ja:'N は Location にあります',meaning:'where objects/places are'},
    {ja:'Location に Person がいます',meaning:'there is a person at Location'},
    {ja:'N はどこにいますか',meaning:'where is person N?'},
   ],
  },
  practiceLead:'Pair people and animals with にいます (never でいます or にあります) after topic N は.',
 },
};
