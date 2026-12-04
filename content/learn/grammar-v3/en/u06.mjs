export default {
 G033:{
  id:'G033',
  strandLabel:'Particles · Subject Marker',
  meaning:{
   heading:'Spotlight the exact subject or answer you are looking for with が.',
   lead:'While **は** frames a broad topic (“As for X…”), **が** pinpoints **exactly who or what** is the subject—especially with question words (**誰[だれ]が**, **何[なに]が**) and brand-new information.',
   beforeAfter:{
    beforeLabel:'General topic (は)',
    beforeText:'田中[たなか]さんは先生[せんせい]です。',
    beforeIsJapanese:true,
    beforeSub:'As for Mr. Tanaka, he is a teacher.',
    afterLabel:'Pinpointing who (が)',
    afterJa:'田中[たなか]さん==が==先生[せんせい]です。',
    afterSub:'Mr. Tanaka is the one who is the teacher.',
   },
   breakdownTitle:'Sentence breakdown · が spotlights the exact answer',
   tokens:[
    {ja:'誰[だれ]==が==',role:'Subject question word',literal:'who',focus:true},
    {ja:'明日[あした]',role:'Time',literal:'tomorrow'},
    {ja:'来[き]ますか',role:'Predicate',literal:'is coming?'},
   ],
  },
  formation:{
   heading:'Pair が with subject question words and their direct answers.',
   lead:'Most reliable N5 rule: whenever **誰[だれ]** (who), **何[なに]** (what), or **どれ / どの + N** acts as the subject, **always use が**—and mirror **が** in the answer too.',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'Subject (Question word / New info)',label:'誰[だれ] / 何[なに] / Person'},
    {form:'==が==',label:'Subject particle',focus:true},
    {form:'Predicate',label:'Action / description'},
   ],
   workedParts:['誰[だれ]','==が==','ピアノを弾[ひ]きますか。'],
   workedTranslation:'Who plays the piano?',
   tables:[
    {
     heading:'Four key situations that call for が',
     headers:['Situation','Example sentence','Meaning'],
     rows:[
      {cells:['Question-word subject','==誰[だれ]が==来[き]ますか。','Who is coming?'],jaCols:[1],badge:{text:'Must use が',tone:'mint'}},
      {cells:['Direct answer to it','==アリさんが==来[き]ます。','Ari is the one coming.'],jaCols:[1]},
      {cells:['Sudden / new observation','あ、==雨[あめ]が==降[ふ]っています。','Oh, it’s raining!'],jaCols:[1]},
      {cells:['Existence / liking','ここ==に猫[ねこ]が==います。','There is a cat here.'],jaCols:[1]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'==誰[だれ]が==日本語[にほんご]の先生[せんせい]ですか。',translation:'Who is the Japanese teacher?'},
    {speaker:'B',ja:'==山田[やまだ]先生[せんせい]が==日本語[にほんご]の先生[せんせい]です。',translation:'Mr. Yamada is the Japanese teacher.'},
   ],
  },
  examples:{
   heading:'が pulls the spotlight to the word right in front of it.',
   lead:'Think of a camera focus: **は** puts the main news in the second half of the sentence, while **が** puts the main news right on the noun before **が**.',
   sentence:{
    label:'Sentence · Reporting something new',
    ja:'あ、==バスが==来[き]ましたよ。',
    translation:'Oh, the bus is here!',
    note:'Reporting an event you just noticed naturally takes が.',
   },
   dialogue:{
    label:'Dialogue · Identifying the winner',
    turns:[
     {speaker:'A',ja:'どのケーキ==が==一番[いちばん]人気[にんき]ですか。',translation:'Which cake is the most popular?'},
     {speaker:'B',ja:'このイチゴのケーキ==が==一番[いちばん]人気[にんき]です。',translation:'This strawberry cake is the most popular.'},
    ],
    note:'Questions with どの + が are answered with が to pinpoint the chosen item.',
   },
   reading:{
    label:'Short reading · New classmates',
    ja:'今日[きょう]、新[あたら]しい学生[がくせい]==が==二人[ふたり]来[き]ました。一人[ひとり]はタイ人[じん]で、もう一人[ひとり]はインドネシア人[じん]です。二人[ふたり]とも日本語[にほんご]==が==上手[じょうず]です。',
    translation:'Today two new students arrived. One is Thai and the other is Indonesian. Both are good at Japanese.',
    note:'Brand-new characters entering a story are introduced with が (新[あたら]しい学生[がくせい]が).',
   },
   comparison:{
    heading:'は (focus after) vs が (focus before)',
    leftLabel:'N + は',
    rightLabel:'N + が',
    rows:[
     {aspect:'Spotlight',left:'Explains **what/how** the topic is',right:'Identifies **who/which one** does it'},
     {aspect:'With question words',left:'**Never allowed** (no 誰[だれ]は)',right:'**Required が** (誰[だれ]==が== / 何[なに]==が==)'},
     {aspect:'Example',left:'田中[たなか]さん==は==来[き]ます。',right:'田中[たなか]さん==が==来[き]ます。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Question words take が',
     wrong:'誰[だれ]は行[い]きますか。',
     right:'誰[だれ]==が==行[い]きますか。',
     reason:'Subject question words like 誰[だれ], 何[なに], and どれ never take は—always use **が**.',
    },
    {
     kind:'boundary',
     badge:'Mirror が in the answer',
     wrong:'私[わたし]は行[い]きます。',
     right:'私[わたし]==が==行[い]きます。',
     reason:'When answering “Who is going?”, use **が** so the spotlight lands squarely on “I am the one going”.',
    },
   ],
  },
  writing:{
   heading:'Try writing a short Q&A using が.',
   prompt:'Write 1 subject question using 誰[だれ]が or どれが and 1 direct answer that also spotlights the subject with が.',
   aids:[
    {ja:'誰[だれ]が',meaning:'who'},
    {ja:'どれが',meaning:'which one'},
    {ja:'来[き]ますか',meaning:'is coming?'},
    {ja:'一番[いちばん]',meaning:'most / #1'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'The subject question word takes が (not は).',
    'The reply highlights the answer with が.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Question words',value:'誰[だれ]==が== / 何[なに]==が== / どれ==が==',isJa:true},
    {key:'Direct answer',value:'Subject + ==が== + Predicate',isJa:true},
    {key:'New event',value:'バス==が==来[き]ました (just happened)',isJa:true},
    {key:'Focus',value:'Spotlights the noun right before が'},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Never attach **は** after a subject question word (**誰[だれ]が**, never 誰[だれ]は).',
   reminder:{ja:'誰[だれ]==が==明日[あした]来[き]ますか。',translation:'Who is coming tomorrow?'},
   relatedTitle:'Other core が patterns',
   related:[
    {ja:'N が います / あります',meaning:'existence'},
    {ja:'N が 好[す]きです',meaning:'likes'},
    {ja:'N は',meaning:'topic / contrast'},
   ],
  },
  practiceLead:'Watch for subject question words, direct answers to them, and newly observed events—they all require が.',
 },

 G034:{
  id:'G034',
  strandLabel:'Existence · Living Beings',
  meaning:{
   heading:'State that a person or animal exists (or that you have family/pets) with います.',
   lead:'Japanese splits “to exist / there is” into two verbs. For **living beings that move on their own** (people and animals), always use **N がいます**—which also covers “I have siblings / a pet”.',
   beforeAfter:{
    beforeLabel:'Just naming family members',
    beforeText:'姉[あね]と弟[おとうと]',
    beforeIsJapanese:true,
    beforeSub:'Older sister and younger brother.',
    afterLabel:'State existence with がいます',
    afterJa:'私[わたし]は姉[あね]と弟[おとうと]==がいます==。',
    afterSub:'I have an older sister and a younger brother.',
   },
   breakdownTitle:'Sentence breakdown · living being + が + います',
   tokens:[
    {ja:'あそこに',role:'Location (optional)',literal:'over there'},
    {ja:'犬[いぬ]',role:'Living being',literal:'dog'},
    {ja:'==がいます==',role:'Exists (living)',literal:'there is',focus:true},
   ],
  },
  formation:{
   heading:'Pair people and animals with がいます (negative: いません).',
   lead:'Use **います** for humans, pets, birds, fish, and insects. To say someone is **not there** or you **don’t have** siblings, switch to **いません**.',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'Person / Animal',label:'Living being'},
    {form:'==が==',label:'Subject particle',focus:true},
    {form:'==います / いません==',label:'Exists / does not',focus:true},
   ],
   workedParts:['公園[こうえん]に子[こ]ども','==が==','==います==。'],
   workedTranslation:'There are children in the park.',
   tables:[
    {
     heading:'Affirmative, negative, and question frames with います',
     headers:['Form','Example sentence','Meaning'],
     rows:[
      {cells:['Affirmative','猫[ねこ]==がいます==。','There is a cat. / I have a cat.'],jaCols:[1]},
      {cells:['Negative','兄弟[きょうだい]は==いません==。','I have no siblings.'],jaCols:[1]},
      {cells:['Asking who','誰[だれ]==がいます==か。','Who is there?'],jaCols:[1],badge:{text:'Question',tone:'sand'}},
      {cells:['Nobody','誰[だれ]も==いません==。','There is nobody there.'],jaCols:[1]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'ご兄弟[きょうだい]は==います==か。',translation:'Do you have any siblings?'},
    {speaker:'B',ja:'はい、妹[いもうと]が一人[ひとり]==います==。',translation:'Yes, I have one younger sister.'},
   ],
  },
  examples:{
   heading:'Used for talking about family, coworkers, and pets.',
   lead:'When saying “I have a younger sister”, avoid the literal verb “hold/own” (持[も]っています)—Japanese always expresses having family or pets with **がいます**.',
   sentence:{
    label:'Sentence · Talking about family',
    ja:'私[わたし]には兄[あに]が一人[ひとり]==います==。',
    translation:'I have one older brother.',
    note:'The counter (一人[ひとり]) sits right before います with no extra particle.',
   },
   dialogue:{
    label:'Dialogue · Looking for someone',
    turns:[
     {speaker:'A',ja:'すみません、田中[たなか]さんは==います==か。',translation:'Excuse me, is Mr. Tanaka here?'},
     {speaker:'B',ja:'いいえ、今[いま]は==いません==。会議室[かいぎしつ]に==います==。',translation:'No, he isn’t here right now. He is in the meeting room.'},
    ],
    note:'Once the person is the topic (田中[たなか]さんは), follow straight with いますか.',
   },
   reading:{
    label:'Short reading · At grandma’s house',
    ja:'祖母[そぼ]の家[いえ]に白[しろ]い猫[ねこ]==が==二匹[にひき]==います==。とてもかわいいです。庭[にわ]には鳥[とり]もよく来[き]ます。',
    translation:'There are two white cats at my grandmother’s house. They are very cute. Birds often visit the yard too.',
    note:'All animals (cats, dogs, fish, birds) take います.',
   },
   comparison:{
    heading:'います (living beings) vs あります (objects & plants)',
    leftLabel:'N がいます',
    rightLabel:'N があります',
    rows:[
     {aspect:'Used for',left:'**People & animals** (self-moving)',right:'**Objects, plants, places, events**'},
     {aspect:'Example',left:'部屋[へや]に犬[いぬ]==がいます==。',right:'部屋[へや]に花[はな]==があります==。',ja:true},
     {aspect:'Negative',left:'==いません==',right:'==ありません==',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'People/animals never take あります',
     wrong:'妹[いもうと]が一人[ひとり]あります。',
     right:'妹[いもうと]が一人[ひとり]==います==。',
     reason:'Humans and animals always use **います**, never あります.',
    },
    {
     kind:'boundary',
     badge:'Plants take あります',
     wrong:'庭[にわ]に桜[さくら]の木[き]がいます。',
     right:'庭[にわ]に桜[さくら]の木[き]==があります==。',
     reason:'Even though plants are biologically alive, they do not move on their own—so Japanese uses **あります** for trees and flowers.',
    },
   ],
  },
  writing:{
   heading:'Try writing about your family or pets.',
   prompt:'Write 2 sentences using います / いません about your family members or who is around you right now.',
   aids:[
    {ja:'兄[あに]・姉[あね]',meaning:'older brother / sister'},
    {ja:'弟[おとうと]・妹[いもうと]',meaning:'younger brother / sister'},
    {ja:'犬[いぬ]・猫[ねこ]',meaning:'dog / cat'},
    {ja:'がいます',meaning:'there is / have'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Uses います / いません specifically for people or animals.',
    'Does not use あります for family members or pets.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Affirmative',value:'Person/Animal + ==がいます==',isJa:true},
    {key:'Negative',value:'Person/Animal + は==いません==',isJa:true},
    {key:'Family',value:'兄[あに]が一人[ひとり]==います== (have 1 brother)',isJa:true},
    {key:'Question',value:'誰[だれ]==がいます==か',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'**います** is for **people & animals only**. Trees, flowers, and inanimate objects always take **あります**.',
   reminder:{ja:'私[わたし]は妹[いもうと]が一人[ひとり]==います==。',translation:'I have one younger sister.'},
   relatedTitle:'Related existence patterns',
   related:[
    {ja:'N があります',meaning:'exists (objects / plants)'},
    {ja:'Place に N がいます',meaning:'there is N at Place'},
    {ja:'〜人[にん]',meaning:'counter for people'},
   ],
  },
  practiceLead:'Pick います for people and animals (いません for negative) and keep it distinct from あります.',
 },

 G035:{
  id:'G035',
  strandLabel:'Existence · Objects & Events',
  meaning:{
   heading:'State that objects, plants, places, or events exist with あります.',
   lead:'The partner to います is **N があります**—covering all **inanimate objects**, **plants**, **buildings**, and even abstract things like **time**, **money**, and **scheduled events**.',
   beforeAfter:{
    beforeLabel:'Just naming an item',
    beforeText:'日本語[にほんご]の辞書[じしょ]',
    beforeIsJapanese:true,
    beforeSub:'A Japanese dictionary.',
    afterLabel:'State existence / possession',
    afterJa:'日本語[にほんご]の辞書[じしょ]==があります==。',
    afterSub:'There is a Japanese dictionary. / I have a Japanese dictionary.',
   },
   breakdownTitle:'Sentence breakdown · thing / event + が + あります',
   tokens:[
    {ja:'明日[あした]、',role:'Time',literal:'tomorrow'},
    {ja:'テスト',role:'Event / thing',literal:'a test'},
    {ja:'==があります==',role:'Exists (non-living)',literal:'there is',focus:true},
   ],
  },
  formation:{
   heading:'Use N があります for affirmative and N はありません for negative.',
   lead:'When saying something **isn’t there** or you **don’t have** it, が normally shifts to **は** (**時間[じかん]はありません** = “I don’t have time”).',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'Object / Place / Event',label:'Non-living noun'},
    {form:'==が== (neg: は)',label:'Particle',focus:true},
    {form:'==あります / ありません==',label:'Exists / does not',focus:true},
   ],
   workedParts:['駅[えき]の前[まえ]に銀行[ぎんこう]','==が==','==あります==。'],
   workedTranslation:'There is a bank in front of the station.',
   tables:[
    {
     heading:'Everything N があります covers',
     headers:['Category','Example sentence','Meaning'],
     rows:[
      {cells:['Everyday items','ここにペン==があります==。','There is a pen here.'],jaCols:[1]},
      {cells:['Plants','公園[こうえん]に大[おお]きい木[き]==があります==。','There is a big tree in the park.'],jaCols:[1]},
      {cells:['Time / money','今日[きょう]は時間[じかん]==があります==。','I have time today.'],jaCols:[1],badge:{text:'Abstract',tone:'mint'}},
      {cells:['Scheduled events','来週[らいしゅう]、パーティー==があります==。','There is a party next week.'],jaCols:[1]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'すみません、細[こま]かいお金[かね]は==あります==か。',translation:'Excuse me, do you have small change?'},
    {speaker:'B',ja:'はい、==あります==よ。',translation:'Yes, I do.'},
   ],
  },
  examples:{
   heading:'Not just physical items—it also expresses schedules, time, and facilities.',
   lead:'With **あります**, you can check if a store has an item, whether a café has Wi-Fi, or if there is a test next week.',
   sentence:{
    label:'Sentence · Upcoming event',
    ja:'金曜日[きんようび]に日本語[にほんご]のテスト==があります==。',
    translation:'There is a Japanese test on Friday.',
    note:'Events like テスト (test), 会議[かいぎ] (meeting), and パーティー (party) all take あります.',
   },
   dialogue:{
    label:'Dialogue · Checking amenities at a café',
    turns:[
     {speaker:'A',ja:'すみません、Wi-Fiは==あります==か。',translation:'Excuse me, do you have Wi-Fi?'},
     {speaker:'B',ja:'はい、==あります==。パスワードはこちらです。',translation:'Yes, we do. The password is right here.'},
    ],
    note:'Super useful for asking about amenities in cafés, hotels, and shops.',
   },
   reading:{
    label:'Short reading · On my desk',
    ja:'私[わたし]の机[つくえ]の上[うえ]にパソコンとノート==があります==。辞書[じしょ]も==あります==。でも、テレビは==ありません==。',
    translation:'On my desk there is a laptop and a notebook. There is a dictionary too. However, there is no TV.',
    note:'Notice the particle switch to は in the negative sentence (テレビはありません).',
   },
   comparison:{
    heading:'あります vs います',
    leftLabel:'N があります',
    rightLabel:'N がいます',
    rows:[
     {aspect:'Covers',left:'**Objects, plants, buildings, events, time**',right:'**People and animals**'},
     {aspect:'Example',left:'冷蔵庫[れいぞうこ]に牛乳[ぎゅうにゅう]==があります==。',right:'庭[にわ]に犬[いぬ]==がいます==。',ja:true},
     {aspect:'Question',left:'何[なに]==があります==か。',right:'誰[だれ]==がいます==か。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Do not use です for “there is”',
     wrong:'ここに本[ほん]です。',
     right:'ここに本[ほん]==があります==。',
     reason:'To state that something exists somewhere (“There is a book here”), use **あります**, not です.',
    },
    {
     kind:'boundary',
     badge:'Events at a venue take で + あります',
     wrong:'公園[こうえん]にコンサートがあります。',
     right:'公園[こうえん]==で==コンサートがあります。',
     reason:'When an **event is held** at a venue, mark the venue with **で** (not に).',
    },
   ],
  },
  writing:{
   heading:'Try writing about items or upcoming events with あります.',
   prompt:'Write 2 sentences using あります / ありません: one about things near you and one about your schedule or free time this week.',
   aids:[
    {ja:'時間[じかん]',meaning:'time'},
    {ja:'テスト',meaning:'test'},
    {ja:'があります',meaning:'there is / have'},
    {ja:'はありません',meaning:'there is not'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Uses あります / ありません for objects, plants, time, or events.',
    'Does not use います for non-living things.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Affirmative',value:'Thing / Event + ==があります==',isJa:true},
    {key:'Negative',value:'Thing / Event + は==ありません==',isJa:true},
    {key:'Nothing',value:'何[なに]も==ありません==',isJa:true},
    {key:'Scope',value:'Objects, plants, places, time, events'},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'**あります** covers objects, plants, time, and events—never people or animals (**います**).',
   reminder:{ja:'明日[あした]、日本語[にほんご]のテスト==があります==。',translation:'There is a Japanese test tomorrow.'},
   relatedTitle:'Related existence patterns',
   related:[
    {ja:'N がいます',meaning:'exists (people / animals)'},
    {ja:'Place に N があります',meaning:'there is N at Place'},
    {ja:'Place で Event があります',meaning:'event is held at Place'},
   ],
  },
  practiceLead:'Verify that あります is used for objects, plants, time, and events, with ありません for negatives.',
 },

 G036:{
  id:'G036',
  strandLabel:'Existence · Location of People',
  meaning:{
   heading:'Say where a person or animal is: Place に + Person がいます.',
   lead:'To say **“In place X there is person/animal Y”**, name the **location first with に**, then the living being with **がいます**.',
   beforeAfter:{
    beforeLabel:'No location specified',
    beforeText:'先生[せんせい]がいます。',
    beforeIsJapanese:true,
    beforeSub:'There is a teacher. (Where?)',
    afterLabel:'Pinpoint the place with に',
    afterJa:'教室[きょうしつ]==に==先生[せんせい]==がいます==。',
    afterSub:'There is a teacher in the classroom.',
   },
   breakdownTitle:'Sentence breakdown · location of existence always takes に (never で)',
   tokens:[
    {ja:'教室[きょうしつ]==に==',role:'Location',literal:'in the classroom',focus:true},
    {ja:'先生[せんせい]==が==',role:'Person there',literal:'a teacher',focus:true},
    {ja:'==います==',role:'Exists (living)',literal:'is',focus:true},
   ],
  },
  formation:{
   heading:'Compare two word orders: “In X there is Y” vs “Y is in X”.',
   lead:'Both keep **に** right after the place—only the topic shifts. Use **Place に Person がいます** to report who is there, and **Person は Place にいます** to say where a specific person is.',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'Place + ==に==',label:'Where they are',focus:true},
    {form:'Person / Animal + ==が==',label:'Who is there',focus:true},
    {form:'==います==',label:'Exists'},
   ],
   workedParts:['庭[にわ]==に==','犬[いぬ]==が==','==います==。'],
   workedTranslation:'There is a dog in the yard.',
   tables:[
    {
     heading:'Two perspectives on where someone is',
     headers:['Focus','Pattern','Example'],
     rows:[
      {cells:['“Who is at place X?”','Place ==に== Person ==がいます==','公園[こうえん]==に==子[こ]ども==がいます==。'],jaCols:[1,2],badge:{text:'This pattern',tone:'mint'}},
      {cells:['“Where is person Y?”','Person ==は== Place ==にいます==','田中[たなか]さん==は==事務所[じむしょ]==にいます==。'],jaCols:[1,2]},
      {cells:['With position words','Noun の Position ==に== Animal ==がいます==','いすの下[した]==に==猫[ねこ]==がいます==。'],jaCols:[1,2]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'部屋[へや]==に==誰[だれ]==がいます==か。',translation:'Who is in the room?'},
    {speaker:'B',ja:'弟[おとうと]==がいます==。',translation:'My younger brother is.'},
   ],
  },
  examples:{
   heading:'Pairs naturally with position words like 中[なか], 上[うえ], 下[した], and 隣[となり].',
   lead:'Attach **N の + position + に** to describe exactly where a person or pet is sitting or standing.',
   sentence:{
    label:'Sentence · Pet location',
    ja:'テーブルの下[した]==に==猫[ねこ]==がいます==。',
    translation:'There is a cat under the table.',
    note:'テーブルの下[した] (“under the table”) forms one location phrase, then takes に.',
   },
   dialogue:{
    label:'Dialogue · Checking a meeting room',
    turns:[
     {speaker:'A',ja:'会議室[かいぎしつ]==に==誰[だれ]か==います==か。',translation:'Is anyone in the meeting room?'},
     {speaker:'B',ja:'いいえ、誰[だれ]も==いません==よ。',translation:'No, nobody is in there.'},
    ],
    note:'誰[だれ]か (“someone”) and 誰[だれ]もいません (“nobody”) pair constantly with Place に.',
   },
   reading:{
    label:'Short reading · Describing a park photo',
    ja:'これは公園[こうえん]の写真[しゃしん]です。ベンチの上[うえ]==に==猫[ねこ]==が==一匹[いっぴき]==います==。木[き]の下[した]==に==学生[がくせい]==が==三人[さんにん]==います==。',
    translation:'This is a photo of the park. On top of the bench there is one cat. Under the tree there are three students.',
    note:'Place に + Living being が + Count + います is the cleanest way to describe a scene.',
   },
   comparison:{
    heading:'Place に Person がいます vs Person は Place にいます',
    leftLabel:'Place に Person がいます',
    rightLabel:'Person は Place にいます',
    rows:[
     {aspect:'Answers',left:'“Who is at that place?”',right:'“Where is that person right now?”'},
     {aspect:'Example',left:'教室[きょうしつ]==に==先生[せんせい]==がいます==。',right:'先生[せんせい]==は==教室[きょうしつ]==にいます==。',ja:true},
     {aspect:'Meaning',left:'There is a teacher in the classroom.',right:'The teacher is in the classroom.'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Use に, not で, with います',
     wrong:'部屋[へや]で猫[ねこ]がいます。',
     right:'部屋[へや]==に==猫[ねこ]==がいます==。',
     reason:'います states existence (not an activity), so the location must take **に**, never で.',
    },
    {
     kind:'boundary',
     badge:'Keep の before position words',
     wrong:'いす下[した]に猫[ねこ]がいます。',
     right:'いす==の==下[した]==に==猫[ねこ]がいます。',
     reason:'Link the noun and position word (上[うえ], 下[した], 中[なか], 前[まえ]) with **の**: いすの下[した]に.',
    },
   ],
  },
  writing:{
   heading:'Try describing where a person or pet is.',
   prompt:'Write 2 sentences using Place に + Person/Animal がいます (try including a position word like 中[なか], 前[まえ], or 下[した]).',
   aids:[
    {ja:'部屋[へや]に',meaning:'in the room'},
    {ja:'〜の下[した]に',meaning:'under …'},
    {ja:'友達[ともだち]がいます',meaning:'there is a friend'},
    {ja:'猫[ねこ]がいます',meaning:'there is a cat'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Marks the location of existence with に (not で).',
    'Marks the living subject with が followed by います.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'At X there is Y',value:'Place ==に== Person/Animal ==がいます==',isJa:true},
    {key:'Y is at X',value:'Person/Animal ==は== Place ==にいます==',isJa:true},
    {key:'Position words',value:'N の 上[うえ]/下[した]/中[なか]/隣[となり] ==に==',isJa:true},
    {key:'Nobody there',value:'Place に 誰[だれ]も==いません==',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Always use **に** (never で) for location with います, and link position words with **の** (**いすの下[した]に**).',
   reminder:{ja:'教室[きょうしつ]==に==先生[せんせい]==がいます==。',translation:'There is a teacher in the classroom.'},
   relatedTitle:'Related location patterns',
   related:[
    {ja:'Place に Object があります',meaning:'location of objects'},
    {ja:'上[うえ]・下[した]・前[まえ]・後[うし]ろ',meaning:'spatial positions'},
    {ja:'Place で V',meaning:'location of an action'},
   ],
  },
  practiceLead:'Check that location of existence always uses に (not で) and living beings pair with がいます.',
 },

 G037:{
  id:'G037',
  strandLabel:'Existence · Location of Objects',
  meaning:{
   heading:'Describe where objects or landmarks are: Place に + Thing があります.',
   lead:'The exact same frame as G036, dedicated to **objects, plants, and places**: **Place に + Thing があります** (“In/On/At place X there is thing Y”).',
   beforeAfter:{
    beforeLabel:'No location given',
    beforeText:'本[ほん]があります。',
    beforeIsJapanese:true,
    beforeSub:'There is a book. (Where?)',
    afterLabel:'Add the exact spot with に',
    afterJa:'机[つくえ]の上[うえ]==に==本[ほん]==があります==。',
    afterSub:'There is a book on the desk.',
   },
   breakdownTitle:'Sentence breakdown · position phrase (の + position + に) + object',
   tokens:[
    {ja:'机[つくえ]の上[うえ]==に==',role:'Exact location',literal:'on the desk',focus:true},
    {ja:'本[ほん]==が==',role:'Object there',literal:'a book',focus:true},
    {ja:'==あります==',role:'Exists (object)',literal:'there is',focus:true},
   ],
  },
  formation:{
   heading:'Combine spatial words with の + に for crisp directions.',
   lead:'Master the core position words: **上[うえ]** (on/above), **下[した]** (under), **中[なか]** (inside), **前[まえ]** (in front), **後[うし]ろ** (behind), **隣[となり]** (next to), **近[ちか]く** (near). Connect every one with **N の + position + に**.',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'Place / N の Position + ==に==',label:'Where',focus:true},
    {form:'Object + ==が==',label:'What is there',focus:true},
    {form:'==あります==',label:'Exists'},
   ],
   workedParts:['かばんの中[なか]==に==','財布[さいふ]==が==','==あります==。'],
   workedTranslation:'There is a wallet inside the bag.',
   tables:[
    {
     heading:'High-frequency N5 spatial position words',
     headers:['Position','Example sentence','Meaning'],
     rows:[
      {cells:['上[うえ] / 下[した]','机[つくえ]の上[うえ]==に==写真[しゃしん]==があります==。','There is a photo on the desk.'],jaCols:[0,1]},
      {cells:['中[なか] / 外[そと]','箱[はこ]の中[なか]==に==りんご==があります==。','There are apples in the box.'],jaCols:[0,1]},
      {cells:['前[まえ] / 後[うし]ろ','駅[えき]の前[まえ]==に==コンビニ==があります==。','There is a convenience store in front of the station.'],jaCols:[0,1]},
      {cells:['隣[となり] / 間[あいだ]','銀行[ぎんこう]の隣[となり]==に==郵便局[ゆうびんきょく]==があります==。','There is a post office next to the bank.'],jaCols:[0,1],badge:{text:'Directions',tone:'mint'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'冷蔵庫[れいぞうこ]の中[なか]==に==何[なに]==があります==か。',translation:'What is inside the fridge?'},
    {speaker:'B',ja:'卵[たまご]と牛乳[ぎゅうにゅう]==があります==。',translation:'There are eggs and milk.'},
   ],
  },
  examples:{
   heading:'Essential for describing rooms and giving street directions.',
   lead:'Just like G036, if someone asks “Where is the ATM?”, flip the focus to **ATM は コンビニの中[なか]にあります**.',
   sentence:{
    label:'Sentence · Giving landmark directions',
    ja:'病院[びょういん]と銀行[ぎんこう]の間[あいだ]==に==本屋[ほんや]==があります==。',
    translation:'There is a bookstore between the hospital and the bank.',
    note:'For “between A and B”, use **A と B の間[あいだ]に**.',
   },
   dialogue:{
    label:'Dialogue · Finding something at home',
    turns:[
     {speaker:'A',ja:'すみません、はさみはどこ==にあります==か。',translation:'Excuse me, where are the scissors?'},
     {speaker:'B',ja:'棚[たな]の上[うえ]の箱[はこ]の中[なか]==にあります==よ。',translation:'They are in the box on top of the shelf.'},
    ],
    note:'You can chain position phrases with の (棚[たな]の上[うえ]の箱[はこ]の中[なか]) to pinpoint anything.',
   },
   reading:{
    label:'Short reading · Around my apartment',
    ja:'私[わたし]のアパートの近[ちか]く==に==大[おお]きいスーパー==があります==。スーパーの隣[となり]==に==パン屋[や]==があります==。毎朝[まいあさ]、そこでパンを買[か]います。',
    translation:'Near my apartment there is a big supermarket. Next to the supermarket there is a bakery. Every morning I buy bread there.',
    note:'Watch the particle shift: stating where the shop sits uses **に + あります**, while buying bread there switches to **で + 買[か]います**!',
   },
   comparison:{
    heading:'Place に Thing があります vs Thing は Place にあります',
    leftLabel:'Place に Thing があります',
    rightLabel:'Thing は Place にあります',
    rows:[
     {aspect:'Focus',left:'Describes **what exists** at that location',right:'Tells **where** a specific thing is located'},
     {aspect:'Example',left:'駅[えき]の前[まえ]==に==ATM==があります==。',right:'ATM==は==駅[えき]の前[まえ]==にあります==。',ja:true},
     {aspect:'Meaning',left:'There is an ATM in front of the station.',right:'The ATM is in front of the station.'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Use に, not で',
     wrong:'机[つくえ]の上[うえ]で本[ほん]があります。',
     right:'机[つくえ]の上[うえ]==に==本[ほん]==があります==。',
     reason:'Where an object sits is always marked with **に**, never で.',
    },
    {
     kind:'boundary',
     badge:'Do not use います for objects',
     wrong:'かばんの中[なか]に鍵[かぎ]がいます。',
     right:'かばんの中[なか]==に==鍵[かぎ]==があります==。',
     reason:'A key (鍵[かぎ]) is an inanimate object—it must take **あります**.',
    },
   ],
  },
  writing:{
   heading:'Try describing your desk or neighborhood.',
   prompt:'Write 2 sentences using Place に + Thing があります with position words (上[うえ], 中[なか], 前[まえ], or 隣[となり]).',
   aids:[
    {ja:'机[つくえ]の上[うえ]に',meaning:'on the desk'},
    {ja:'かばんの中[なか]に',meaning:'in the bag'},
    {ja:'駅[えき]の前[まえ]に',meaning:'in front of the station'},
    {ja:'があります',meaning:'there is (object)'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Uses の + position word + に (not で) for object location.',
    'Uses が + あります for inanimate objects.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'At X there is Y',value:'Place ==に== Thing ==があります==',isJa:true},
    {key:'Y is at X',value:'Thing ==は== Place ==にあります==',isJa:true},
    {key:'Between',value:'A と B の間[あいだ]==に==',isJa:true},
    {key:'Position words',value:'上[うえ]・下[した]・中[なか]・前[まえ]・後[うし]ろ・隣[となり]',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Always use **に** (not で) with あります for object location, and connect position nouns with **の** (**駅[えき]の前[まえ]に**).',
   reminder:{ja:'机[つくえ]の上[うえ]==に==本[ほん]==があります==。',translation:'There is a book on the desk.'},
   relatedTitle:'Related location patterns',
   related:[
    {ja:'Place に Person がいます',meaning:'location of living beings'},
    {ja:'A や B など',meaning:'listing example items'},
    {ja:'ここ・そこ・あそこ',meaning:'here / there / over there'},
   ],
  },
  practiceLead:'Check the position phrase (の + position + に) and make sure objects pair with があります, not で or います.',
 },

 G038:{
  id:'G038',
  strandLabel:'Particles · Open Lists',
  meaning:{
   heading:'Give a few examples from a longer list using や and など.',
   lead:'When you only want to name **two or three examples** rather than every single item (“books, pens, and so on”), link the nouns with **や**, and optionally close with **など**.',
   beforeAfter:{
    beforeLabel:'Complete, closed list (と)',
    beforeText:'かばんの中[なか]に本[ほん]とペンがあります。',
    beforeIsJapanese:true,
    beforeSub:'There is a book and a pen in my bag. (Only those two)',
    afterLabel:'Open example list (や…など)',
    afterJa:'かばんの中[なか]に本[ほん]==や==ペン==など==があります。',
    afterSub:'There are things like a book, a pen, etc. in my bag. (And more)',
   },
   breakdownTitle:'Sentence breakdown · や hints “and other things too”',
   tokens:[
    {ja:'本[ほん]==や==',role:'First example',literal:'books, and…',focus:true},
    {ja:'ペン',role:'Second example',literal:'pens'},
    {ja:'==など==',role:'“Etc.” (optional)',literal:'and so on',focus:true},
    {ja:'があります',role:'Predicate',literal:'there are'},
   ],
  },
  formation:{
   heading:'Link nouns with や, and optionally add など right at the end.',
   lead:'**や** connects **nouns only** (never verbs or adjectives). **など** is optional, though it pairs naturally with や right before the sentence particle.',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'N₁',label:'Example 1'},
    {form:'==や==',label:'Open-list linker',focus:true},
    {form:'N₂ (+ ==など==)',label:'Example 2 (+ etc.)',focus:true},
   ],
   workedParts:['りんご','==や==','みかん==など==を買[か]いました。'],
   workedTranslation:'I bought apples, tangerines, and so on.',
   tables:[
    {
     heading:'Open example list (や) vs exhaustive list (と)',
     headers:['List type','Pattern','Example sentence','Implication'],
     rows:[
      {cells:['Open examples','N₁ ==や== N₂ (==など==)','パン==や==卵[たまご]==など==を食[た]べます。','Other foods besides bread & eggs too'],jaCols:[1,2],badge:{text:'Open',tone:'mint'}},
      {cells:['Complete list','N₁ ==と== N₂','パン==と==卵[たまご]を食[た]べます。','Just bread and eggs—nothing else'],jaCols:[1,2],badge:{text:'Closed',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'週末[しゅうまつ]、スーパーで何[なに]を買[か]いましたか。',translation:'What did you buy at the supermarket on the weekend?'},
    {speaker:'B',ja:'野菜[やさい]==や==果物[くだもの]==など==を買[か]いました。',translation:'I bought vegetables, fruit, and things like that.'},
   ],
  },
  examples:{
   heading:'Keeps everyday descriptions relaxed and natural.',
   lead:'Native speakers reach for **や (など)** constantly because it feels much more natural than enumerating every item in a room or shopping bag.',
   sentence:{
    label:'Sentence · Room furnishings',
    ja:'部屋[へや]にベッド==や==机[つくえ]==など==があります。',
    translation:'In my room there is a bed, a desk, and so on.',
    note:'Sentence particles like が, を, or は attach **after** など (などがあります / などを買[か]います).',
   },
   dialogue:{
    label:'Dialogue · Travel wishlist',
    turns:[
     {speaker:'A',ja:'日本[にほん]でどこへ行[い]きたいですか。',translation:'Where do you want to go in Japan?'},
     {speaker:'B',ja:'京都[きょうと]==や==大阪[おおさか]へ行[い]きたいです。',translation:'I want to visit places like Kyoto and Osaka.'},
    ],
    note:'Even without など, using や already implies those are just a couple of examples.',
   },
   reading:{
    label:'Short reading · Souvenirs from Japan',
    ja:'デパートで家族[かぞく]にお土産[みやげ]を買[か]いました。抹茶[まっちゃ]のお菓子[かし]==や==きれいなお茶碗[ちゃわん]==など==を買[か]いました。家族[かぞく]はとても喜[よろこ]びました。',
    translation:'I bought souvenirs for my family at the department store. I bought matcha sweets, pretty tea bowls, and so on. My family was delighted.',
    note:'Pairing や…など summarizes a shopping trip smoothly without listing every single item.',
   },
   comparison:{
    heading:'N₁ や N₂ (など) vs N₁ と N₂',
    leftLabel:'N₁ や N₂（など）',
    rightLabel:'N₁ と N₂',
    rows:[
     {aspect:'Completeness',left:'**Sample items** (there are more)',right:'**Exhaustive list** (only these items)'},
     {aspect:'Pairs with など?',left:'**Yes**, natural match with など',right:'**No**, do not add など after と'},
     {aspect:'Example',left:'本[ほん]==や==雑誌[ざっし]==など==',right:'本[ほん]==と==雑誌[ざっし]',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Do not mix と with など',
     wrong:'本[ほん]とペンなどがあります。',
     right:'本[ほん]==や==ペン==など==があります。',
     reason:'と signals a complete list while など signals “and so on”—they clash. Pair など with **や**.',
    },
    {
     kind:'boundary',
     badge:'や is for nouns only',
     wrong:'読[よ]むや書[か]くをします。',
     right:'読[よ]んだり書[か]いたりします。',
     reason:'や cannot connect verbs—to list sample actions, use **〜たり〜たりします**.',
    },
   ],
  },
  writing:{
   heading:'Try listing a few sample items around you.',
   prompt:'Write 2 sentences using N₁ や N₂ (など) about things in your bag or foods you like.',
   aids:[
    {ja:'〜や〜など',meaning:'…, …, and so on'},
    {ja:'かばんの中[なか]に',meaning:'in the bag'},
    {ja:'があります',meaning:'there are'},
    {ja:'を買[か]いました',meaning:'bought'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Links nouns with や (never mixes と with など).',
    'Places sentence particles (が / を) after など.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pattern',value:'N₁ ==や== N₂（==など==）+ particle',isJa:true},
    {key:'Nuance',value:'Partial examples (“… and so on”)'},
    {key:'Scope',value:'Connects **nouns only**'},
    {key:'Contrast',value:'Complete list → use ==と== (no など)',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Never pair **と** with **など** (use **や…など**), and never use **や** to link verbs.',
   reminder:{ja:'かばんの中[なか]に本[ほん]==や==ペン==など==があります。',translation:'There are things like books and pens in my bag.'},
   relatedTitle:'Other listing patterns',
   related:[
    {ja:'N₁ と N₂',meaning:'complete list (and)'},
    {ja:'N₁ か N₂',meaning:'choices (or)'},
    {ja:'V たり V たりします',meaning:'sample activities'},
   ],
  },
  practiceLead:'Decide whether the list is an open sample (や…など) or exhaustive (と), and link nouns only.',
 },

 G039:{
  id:'G039',
  strandLabel:'Numbers & Counters · Counting People',
  meaning:{
   heading:'Count and ask how many people with 人[にん] and 何人[なんにん].',
   lead:'Count people using **〜人[にん]** (and ask with **何人[なんにん]**). Most numbers are completely regular—just lock in the special readings for **1 person** and **2 people**: **一人[ひとり]** and **二人[ふたり]**!',
   beforeAfter:{
    beforeLabel:'Mentioning family with no number',
    beforeText:'家族[かぞく]がいます。',
    beforeIsJapanese:true,
    beforeSub:'I have a family. (How many people?)',
    afterLabel:'State the number with 人[にん]',
    afterJa:'家族[かぞく]は==四人[よにん]==です。',
    afterSub:'There are four people in my family.',
   },
   breakdownTitle:'Key readings · 1, 2, and 4 people are special',
   tokens:[
    {ja:'==一人[ひとり]==',role:'1 person (special)',literal:'one person',focus:true},
    {ja:'==二人[ふたり]==',role:'2 people (special)',literal:'two people',focus:true},
    {ja:'==三人[さんにん]==',role:'3 people (regular にん)',literal:'three people'},
    {ja:'==四人[よにん]==',role:'4 people (not よんにん)',literal:'four people',focus:true},
   ],
  },
  formation:{
   heading:'Memorize 1 (ひとり), 2 (ふたり), and 4 (よにん); the rest are number + にん.',
   lead:'In sentences with います, place the counter **right before the verb** with no extra particle: **Person が + Number人[にん] + います**.',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'Person + が',label:'Who is counted'},
    {form:'==Number + 人[にん]==',label:'Count (no particle)',focus:true},
    {form:'います',label:'There are / have'},
   ],
   workedParts:['教室[きょうしつ]に学生[がくせい]が','==五人[ごにん]==','います。'],
   workedTranslation:'There are five students in the classroom.',
   tables:[
    {
     heading:'People counter readings (1–10 & question)',
     headers:['Count','Kanji & Reading','Note'],
     rows:[
      {cells:['1 & 2 people','==一人[ひとり]==・==二人[ふたり]==','Native Japanese readings (must memorize!)'],jaCols:[1],badge:{text:'Special',tone:'sand'}},
      {cells:['3 & 4 people','三人[さんにん]・==四人[よにん]==','4 is よにん (drops the ん)'],jaCols:[1],badge:{text:'Watch out',tone:'sand'}},
      {cells:['5–10 people','五人[ごにん]・六人[ろくにん]・七人[ななにん]・八人[はちにん]・九人[きゅうにん]・十人[じゅうにん]','7 can also be しちにん'],jaCols:[1]},
      {cells:['How many?','==何人[なんにん]==','何人[なんにん]いますか / 何人[なんにん]家族[かぞく]ですか'],jaCols:[1],badge:{text:'Question',tone:'mint'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'ご家族[かぞく]は==何人[なんにん]==ですか。',translation:'How many people are in your family?'},
    {speaker:'B',ja:'==四人[よにん]==です。両親[りょうしん]と妹[いもうと]と私[わたし]です。',translation:'Four. My parents, my younger sister, and me.'},
   ],
  },
  examples:{
   heading:'Immediately useful for family intros and restaurant seating.',
   lead:'Walk into any Japanese restaurant and staff will ask **何名様[なんめいさま]ですか** (the polite version of **何人[なんにん]ですか**). Just reply **二人[ふたり]です** or **三人[さんにん]です**!',
   sentence:{
    label:'Sentence · Class size',
    ja:'私[わたし]のクラスに学生[がくせい]が==十人[じゅうにん]==います。',
    translation:'There are ten students in my class.',
    note:'The counter (十人[じゅうにん]) goes after the particle が, right before います.',
   },
   dialogue:{
    label:'Dialogue · Entering a restaurant',
    turns:[
     {speaker:'A',ja:'いらっしゃいませ。==何人[なんにん]==ですか。',translation:'Welcome! How many in your party?'},
     {speaker:'B',ja:'==二人[ふたり]==です。',translation:'Two people.'},
    ],
    note:'Never say “ににん”—two people is always **ふたり**.',
   },
   reading:{
    label:'Short reading · My family',
    ja:'私[わたし]の家族[かぞく]は==五人[ごにん]==です。父[ちち]と母[はは]と兄[あに]が==一人[ひとり]==と妹[いもうと]が==一人[ひとり]==います。みんな元気[げんき]です。',
    translation:'There are five people in my family. I have my father, mother, one older brother, and one younger sister. Everyone is doing well.',
    note:'Notice both natural ways to count: 家族[かぞく]は五人[ごにん]です and 兄[あに]が一人[ひとり]います.',
   },
   comparison:{
    heading:'Counter placement in Japanese sentences',
    leftLabel:'Adverbial (before verb · most common)',
    rightLabel:'Modifier (counter + の + noun)',
    rows:[
     {aspect:'Pattern',left:'Person + が + **Number人[にん]** + います',right:'**Number人[にん]** + の + Person'},
     {aspect:'Example',left:'学生[がくせい]が==三人[さんにん]==います。',right:'==三人[さんにん]の==学生[がくせい]が来[き]ました。',ja:true},
     {aspect:'Tip',left:'Default in everyday speech',right:'Useful when emphasizing the group'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'1 & 2 people readings',
     wrong:'いちにん / ににん',
     right:'==ひとり== / ==ふたり==',
     reason:'1 person is always **ひとり** and 2 people is always **ふたり**—never use にん.',
    },
    {
     kind:'error',
     badge:'4 people = よにん',
     wrong:'よんにん / しにん',
     right:'==よにん==',
     reason:'4 people is **よにん** (no ん), not よんにん—and avoid しにん.',
    },
   ],
  },
  writing:{
   heading:'Try introducing the size of your family or class.',
   prompt:'Write 2 sentences stating how many people are in your family or how many siblings you have using 人[にん].',
   aids:[
    {ja:'家族[かぞく]は〜人[にん]です',meaning:'my family has … people'},
    {ja:'一人[ひとり]・二人[ふたり]',meaning:'1 person / 2 people'},
    {ja:'四人[よにん]',meaning:'4 people'},
    {ja:'います',meaning:'there are / have'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Uses the special readings 一人[ひとり], 二人[ふたり], and 四人[よにん] accurately.',
    'Places the counter directly before the verb with no extra particle.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'1 & 2 people',value:'==一人[ひとり]== · ==二人[ふたり]== (special!)',isJa:true},
    {key:'4 people',value:'==四人[よにん]== (not よんにん)',isJa:true},
    {key:'Question',value:'==何人[なんにん]==いますか / ==何人[なんにん]==ですか',isJa:true},
    {key:'Word order',value:'Person が + ==〜人[にん]== + います',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Double-check the three tricky readings: **1 = ひとり**, **2 = ふたり**, **4 = よにん**—and place no particle after the counter.',
   reminder:{ja:'私[わたし]の家族[かぞく]は==四人[よにん]==です。',translation:'There are four people in my family.'},
   relatedTitle:'Other N5 counters',
   related:[
    {ja:'〜つ (一[ひと]つ・二[ふた]つ)',meaning:'general objects'},
    {ja:'〜枚[まい]',meaning:'flat items'},
    {ja:'〜本[ほん]・〜個[こ]',meaning:'long / small items'},
   ],
  },
  practiceLead:'Watch the special readings ひとり, ふたり, and よにん, and place the counter directly before the verb.',
 },
};
