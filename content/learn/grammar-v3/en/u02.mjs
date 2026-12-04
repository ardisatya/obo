export default {
 G007:{
  id:'G007',
  strandLabel:'Sentence Patterns · Demonstratives',
  meaning:{
   heading:'Point to an object on its own without naming it first.',
   lead:'When the object is right in front of you and you just want to say **“this”**, **“that”**, or **“that over there”**, use **これ・それ・あれ**. Your choice depends on how close it is to you and your listener.',
   beforeAfter:{
    beforeLabel:'Naming the item alone',
    beforeText:'日本語[にほんご]の辞書[じしょ]です。',
    beforeIsJapanese:true,
    beforeSub:'A Japanese dictionary. (Not pointing to it yet)',
    afterLabel:'Point directly with これ',
    afterJa:'==これ==は日本語[にほんご]の辞書[じしょ]です。',
    afterSub:'This is a Japanese dictionary.',
   },
   breakdownTitle:'Three distances · stands alone with no noun',
   tokens:[
    {ja:'==これ==',role:'Near you',literal:'this',focus:true},
    {ja:'==それ==',role:'Near the listener',literal:'that'},
    {ja:'==あれ==',role:'Far from both',literal:'that over there'},
   ],
  },
  formation:{
   heading:'Attach your sentence particle directly after it.',
   lead:'Because **これ・それ・あれ** already act as standalone nouns, attach **は**, **を**, or **が** straight onto them—never place another noun right after them.',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'==これ / それ / あれ==',label:'Standalone demonstrative',focus:true},
    {form:'は',label:'Topic particle'},
    {form:'N + です',label:'Description'},
   ],
   workedParts:['==これ==','は','私[わたし]の傘[かさ]です。'],
   workedTranslation:'This is my umbrella.',
   tables:[
    {
     heading:'Choosing これ・それ・あれ by distance',
     headers:['Position','Word','Example','Meaning'],
     rows:[
      {cells:['Near you','==これ==','==これ==はノートです。','This is a notebook.'],jaCols:[1,2]},
      {cells:['Near listener','==それ==','==それ==は何[なん]ですか。','What is that?'],jaCols:[1,2]},
      {cells:['Far from both','==あれ==','==あれ==は銀行[ぎんこう]ですか。','Is that over there a bank?'],jaCols:[1,2]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'==それ==は何[なん]ですか。',translation:'What is that (near you)?'},
    {speaker:'B',ja:'==これ==はお土産[みやげ]のお菓子[かし]です。',translation:'These are souvenir snacks.'},
   ],
  },
  examples:{
   heading:'Handy for introducing objects or asking what something is.',
   lead:'When A asks about something in B’s hand using **それ**, B replies with **これ** because the item is close to B.',
   sentence:{
    label:'Sentence · Offering a gift',
    ja:'==これ==は京都[きょうと]のお土産[みやげ]です。どうぞ。',
    translation:'This is a souvenir from Kyoto. Here you go.',
    note:'Very natural when handing an item directly to someone.',
   },
   dialogue:{
    label:'Dialogue · Shared distance',
    turns:[
     {speaker:'A',ja:'すみません、==あれ==は何[なん]ですか。',translation:'Excuse me, what is that over there?'},
     {speaker:'B',ja:'==あれ==は東京[とうきょう]タワーです。',translation:'That over there is Tokyo Tower.'},
    ],
    note:'Since it is far from both speakers, both A and B use あれ.',
   },
   reading:{
    label:'Short reading · At a pastry shop',
    ja:'==これ==は抹茶[まっちゃ]のケーキです。==それ==はイチゴのケーキです。あ、==あれ==もおいしそうですね。',
    translation:'This is a matcha cake. That is a strawberry cake. Oh, that one over there looks delicious too.',
    note:'これ・それ・あれ let you point across several items quickly and naturally.',
   },
   comparison:{
    heading:'これ・それ・あれ vs この・その・あの',
    leftLabel:'これ・それ・あれ',
    rightLabel:'この・その・あの + N',
    rows:[
     {aspect:'Usage',left:'**Stands alone** (followed by は / を)',right:'**Must** be followed by a noun'},
     {aspect:'Example',left:'==これ==は本[ほん]です。',right:'==この本[ほん]==は安[やす]いです。',ja:true},
     {aspect:'Best for',left:'Identifying or asking what something is',right:'Pointing to a named object'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Do not attach a noun',
     wrong:'これ本[ほん]は私[わたし]のです。',
     right:'==この本[ほん]==は私[わたし]のです。',
     reason:'これ cannot sit directly before a noun. When naming the item, switch to この本[ほん].',
    },
    {
     kind:'boundary',
     badge:'Not for people',
     wrong:'あれは田中[たなか]さんです。',
     right:'==あの人[ひと]==は田中[たなか]さんです。',
     reason:'Referring to a person as これ・それ・あれ sounds rude—use あの人[ひと] or あの方[かた] instead.',
    },
   ],
  },
  writing:{
   heading:'Try pointing to objects around you.',
   prompt:'Write 2 short sentences using これ, それ, or あれ to introduce something near you and ask about something farther away.',
   aids:[
    {ja:'これは',meaning:'this'},
    {ja:'それは',meaning:'that'},
    {ja:'あれは',meaning:'that over there'},
    {ja:'何[なん]ですか',meaning:'what is it?'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'これ・それ・あれ are followed directly by particles (like は), never by a noun.',
    'Not used to refer to people.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Near you',value:'==これ== (this)',isJa:true},
    {key:'Near listener',value:'==それ== (that)',isJa:true},
    {key:'Far from both',value:'==あれ== (that over there)',isJa:true},
    {key:'Question',value:'==どれ== (which one)',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'**これ・それ・あれ** are for **things only** and **stand alone**—never use them for people or right before a noun.',
   reminder:{ja:'==これ==は私[わたし]の辞書[じしょ]です。',translation:'This is my dictionary.'},
   relatedTitle:'Other こ・そ・あ sets',
   related:[
    {ja:'この・その・あの + N',meaning:'with a noun'},
    {ja:'ここ・そこ・あそこ',meaning:'places'},
    {ja:'あの人[ひと]・あの方[かた]',meaning:'people'},
   ],
  },
  practiceLead:'Match the demonstrative to distance from speaker and listener, and keep これ・それ・あれ standalone.',
 },

 G008:{
  id:'G008',
  strandLabel:'Sentence Patterns · Demonstratives',
  meaning:{
   heading:'Point to a specific thing while naming it.',
   lead:'When you want to say **“this book”**, **“that bag”**, or **“that building over there”**, put この・その・あの right before the noun. Which one you pick depends on how close the item is to you and your listener.',
   beforeAfter:{
    beforeLabel:'Standalone (without a noun)',
    beforeText:'これは面白[おもしろ]いです。',
    beforeIsJapanese:true,
    beforeSub:'This is interesting. (The noun is not named)',
    afterLabel:'Naming the item (この + N)',
    afterJa:'==この本[ほん]==は面白[おもしろ]いです。',
    afterSub:'This book is interesting. (Makes it clear which item)',
   },
   breakdownTitle:'Three distances · pick by position',
   tokens:[
    {ja:'この本[ほん]',role:'Near you',literal:'this book',focus:true},
    {ja:'その本[ほん]',role:'Near the listener',literal:'that book'},
    {ja:'あの本[ほん]',role:'Far from both',literal:'that book over there'},
   ],
  },
  formation:{
   heading:'Place it directly in front of the noun.',
   lead:'**Never insert の** between この and the noun. Once この + N forms a single phrase, attach your sentence particle (は, を, が) right after it.',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'この / その / あの',label:'Demonstrative',focus:true},
    {form:'N',label:'Noun'},
    {form:'は + predicate',label:'Rest of sentence'},
   ],
   workedParts:['この','かばん','は新[あたら]しいです。'],
   workedTranslation:'This bag is new.',
   tables:[
    {
     heading:'こ・そ・あ・ど + noun matrix',
     headers:['Position','Form','Example','Meaning'],
     rows:[
      {cells:['Near you','==この== + N','==この==傘[かさ]','this umbrella'],jaCols:[1,2]},
      {cells:['Near listener','==その== + N','==その==辞書[じしょ]','that dictionary'],jaCols:[1,2]},
      {cells:['Far from both','==あの== + N','==あの==店[みせ]','that shop over there'],jaCols:[1,2]},
      {cells:['Asking which','==どの== + N','==どの==本[ほん]','which book?'],jaCols:[1,2],badge:{text:'Question',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'==その==かばんは誰[だれ]のですか。',translation:'Whose bag is that?'},
    {speaker:'B',ja:'==この==かばんは私[わたし]のです。',translation:'This bag is mine.'},
   ],
  },
  examples:{
   heading:'How it sounds in everyday conversation.',
   lead:'Notice how この・その・あの always stay attached to a noun—and flip perspective as soon as the other person speaks.',
   sentence:{
    label:'Sentence · Pointing far away',
    ja:'==あの==ビルは図書館[としょかん]です。',
    translation:'That building over there is the library.',
    note:'Use あの because the building is far from both speakers.',
   },
   dialogue:{
    label:'Dialogue · Perspective flips',
    turns:[
     {speaker:'A',ja:'すみません、==その==ペンを貸[か]してください。',translation:'Excuse me, could you lend me that pen?'},
     {speaker:'B',ja:'==この==ペンですか。どうぞ。',translation:'This pen? Here you go.'},
    ],
    note:'It is the same pen, but A calls it その (near B), and B calls it この (in their own hand).',
   },
   reading:{
    label:'Short reading · Comparing two shops',
    ja:'==この==店[みせ]のコーヒーは安[やす]いです。でも、==あの==店[みせ]のケーキはおいしいです。',
    translation:'The coffee at this shop is cheap. However, the cake at that shop over there is delicious.',
    note:'The whole phrase この店[みせ] can connect with の to describe another noun.',
   },
   comparison:{
    heading:'この + N vs これ at a glance',
    leftLabel:'この・その・あの + N',
    rightLabel:'これ・それ・あれ',
    rows:[
     {aspect:'Rule',left:'**Must** be followed by a noun',right:'**Stands alone** with no noun'},
     {aspect:'Example',left:'==この本[ほん]==は高[たか]いです。',right:'==これ==は高[たか]いです。',ja:true},
     {aspect:'Meaning',left:'This book is expensive.',right:'This is expensive.'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Cannot stand alone',
     wrong:'このは私[わたし]の本[ほん]です。',
     right:'==これ==は私[わたし]の本[ほん]です。',
     reason:'この cannot sit directly before は. Use これ on its own, or add a noun to make この本[ほん]は.',
    },
    {
     kind:'boundary',
     badge:'No extra の',
     wrong:'このの本[ほん]は安[やす]いです。',
     right:'==この本[ほん]==は安[やす]いです。',
     reason:'この already ends in の—attach it directly to the noun without adding another の.',
    },
   ],
  },
  writing:{
   heading:'Now try writing your own sentence.',
   prompt:'Point out one object near you and one farther away in 1–2 short sentences.',
   aids:[
    {ja:'この本[ほん]',meaning:'this book'},
    {ja:'あのかばん',meaning:'that bag over there'},
    {ja:'新[あたら]しい',meaning:'new'},
    {ja:'高[たか]い',meaning:'expensive'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Each この/その/あの is followed directly by a noun.',
    'There is no extra の between この/その/あの and the noun.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Near you',value:'==この== + N',isJa:true},
    {key:'Near listener',value:'==その== + N',isJa:true},
    {key:'Far from both',value:'==あの== + N',isJa:true},
    {key:'Question',value:'==どの== + N',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'この・その・あの **must attach directly to a noun** with no extra の (**この本[ほん]**, never このの本[ほん]).',
   reminder:{ja:'==この本[ほん]==は面白[おもしろ]いです。',translation:'This book is interesting.'},
   relatedTitle:'Other こ・そ・あ sets',
   related:[
    {ja:'これ・それ・あれ',meaning:'things (standalone)'},
    {ja:'ここ・そこ・あそこ',meaning:'places'},
    {ja:'こちら・そちら',meaning:'direction / polite'},
   ],
  },
  practiceLead:'Check where the item is located and whether a noun follows the demonstrative.',
 },

 G009:{
  id:'G009',
  strandLabel:'Sentence Patterns · Questions',
  meaning:{
   heading:'Ask “which one” out of three or more choices.',
   lead:'**どれ** is the question twin of これ・それ・あれ. Use it when **three or more items** are in front of you and you want to ask which one it is—without repeating the noun.',
   beforeAfter:{
    beforeLabel:'General “what” question',
    beforeText:'あなたのかばんは何[なん]ですか。',
    beforeIsJapanese:true,
    beforeSub:'What is your bag? (Awkward when several bags are visible)',
    afterLabel:'Pick from several items with どれ',
    afterJa:'あなたのかばんは==どれ==ですか。',
    afterSub:'Which one is your bag?',
   },
   breakdownTitle:'Sentence breakdown · topic first, then どれですか',
   tokens:[
    {ja:'あなたのかばんは',role:'Item you are looking for',literal:'your bag'},
    {ja:'==どれ==',role:'Question word (3+ items)',literal:'which one',focus:true},
    {ja:'ですか',role:'Polite question ending',literal:'?'},
   ],
  },
  formation:{
   heading:'Use N は どれですか, or どれが + predicate.',
   lead:'Put **どれ** after は when the item is the topic (**N は どれですか**). When どれ comes first as the subject, pair it with **が** (**どれが**), never は.',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'N は',label:'Item being identified'},
    {form:'==どれ==',label:'Which one (standalone)',focus:true},
    {form:'ですか。',label:'Polite question'},
   ],
   workedParts:['田中[たなか]さんの傘[かさ]は','==どれ==','ですか。'],
   workedTranslation:'Which one is Tanaka’s umbrella?',
   tables:[
    {
     heading:'Common sentence frames with どれ',
     headers:['Frame','Example','Meaning'],
     rows:[
      {cells:['N は ==どれ==ですか','あなたの靴[くつ]は==どれ==ですか。','Which ones are your shoes?'],jaCols:[0,1]},
      {cells:['==どれ==が + predicate','==どれ==が一番[いちばん]おいしいですか。','Which one is the most delicious?'],jaCols:[0,1],badge:{text:'Use が',tone:'mint'}},
      {cells:['==どれ==を + V','==どれ==を買[か]いますか。','Which one will you buy?'],jaCols:[0,1]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'アリさんの自転車[じてんしゃ]は==どれ==ですか。',translation:'Which one is Ari’s bicycle?'},
    {speaker:'B',ja:'あの青[あお]いの（自転車[じてんしゃ]）です。',translation:'That blue one over there.'},
   ],
  },
  examples:{
   heading:'Ideal when picking from a shelf, rack, or display case.',
   lead:'Picture a row of umbrellas at the entrance or a tray of pastries—**どれ** points straight to choosing one out of the group.',
   sentence:{
    label:'Sentence · Finding an item',
    ja:'すみません、佐藤[さとう]さんの傘[かさ]は==どれ==ですか。',
    translation:'Excuse me, which one is Sato’s umbrella?',
    note:'Very natural when several umbrellas are standing together.',
   },
   dialogue:{
    label:'Dialogue · Choosing at a bakery',
    turns:[
     {speaker:'A',ja:'ケーキがたくさんありますね。==どれ==がおすすめですか。',translation:'There are so many cakes. Which one do you recommend?'},
     {speaker:'B',ja:'==これ==です。チーズケーキがとても人気[にんき]ですよ。',translation:'This one. The cheesecake is very popular.'},
    ],
    note:'Questions with どれ naturally pair with これ・それ・あれ or a distinguishing description in the answer.',
   },
   reading:{
    label:'Short reading · Picking snacks',
    ja:'机[つくえ]の上[うえ]にお菓子[かし]が五[いつ]つあります。==どれ==が日本[にほん]のお菓子[かし]ですか。右[みぎ]の緑[みどり]の箱[はこ]が日本[にほん]のお菓子[かし]です。',
    translation:'There are five snacks on the desk. Which one is the Japanese snack? The green box on the right is the Japanese snack.',
    note:'Because there are five choices (three or more), どれ is the right question word.',
   },
   comparison:{
    heading:'どれ (3+ choices) vs どちら (2 choices)',
    leftLabel:'どれ',
    rightLabel:'どちら / どっち',
    rows:[
     {aspect:'Number of choices',left:'**3 or more** options',right:'**Exactly 2** options (A or B)'},
     {aspect:'Example',left:'==どれ==が好[す]きですか。',right:'コーヒーと紅茶[こうちゃ]、==どちら==が好[す]きですか。',ja:true},
     {aspect:'Followed by a noun?',left:'**No** (stands alone)',right:'No (use どの + N instead)'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Never say どれは',
     wrong:'どれはあなたの本[ほん]ですか。',
     right:'==どれが==あなたの本[ほん]ですか。',
     reason:'A question word at the start of a sentence takes **が**, never は—or flip it to あなたの本[ほん]はどれですか.',
    },
    {
     kind:'boundary',
     badge:'Do not attach a noun',
     wrong:'どれ本[ほん]が面白[おもしろ]いですか。',
     right:'==どの本[ほん]==が面白[おもしろ]いですか。',
     reason:'When you want to name the item directly after it, switch from どれ to **どの** + N.',
    },
   ],
  },
  writing:{
   heading:'Try asking “which one” yourself.',
   prompt:'Write 2 questions using どれ: one with N は どれですか and one with どれが…ですか.',
   aids:[
    {ja:'どれですか',meaning:'which one is it?'},
    {ja:'どれが',meaning:'which one (subject)'},
    {ja:'かばん',meaning:'bag'},
    {ja:'おすすめ',meaning:'recommendation'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'どれ stands alone with no noun directly after it.',
    'When どれ is the subject at the start, it takes が (not は).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Role',value:'“Which one” (3+ choices)'},
    {key:'Pattern 1',value:'N は ==どれ==ですか',isJa:true},
    {key:'Pattern 2',value:'==どれ==が 〜ですか',isJa:true},
    {key:'Answer with',value:'これ / それ / あれ',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Use **どれが** (never どれは), keep it standalone without a noun, and use **どちら** for **2 choices**.',
   reminder:{ja:'あなたのかばんは==どれ==ですか。',translation:'Which one is your bag?'},
   relatedTitle:'Related question words',
   related:[
    {ja:'どの + N',meaning:'which N'},
    {ja:'どちら',meaning:'which of the two'},
    {ja:'誰[だれ]・どこ',meaning:'who / where'},
   ],
  },
  practiceLead:'Check that there are 3+ choices and that どれ stands alone with the right particle (は vs が).',
 },

 G010:{
  id:'G010',
  strandLabel:'Sentence Patterns · Questions',
  meaning:{
   heading:'Ask “which [noun]” while naming the category.',
   lead:'**どの** is the question partner of この・その・あの. Use **どの + N** whenever you want to ask specifically: **“which book?”**, **“which person?”**, or **“which train?”**.',
   beforeAfter:{
    beforeLabel:'Without naming the noun first (どれ)',
    beforeText:'どれがあなたの本[ほん]ですか。',
    beforeIsJapanese:true,
    beforeSub:'Which one is your book? (Noun comes later)',
    afterLabel:'Name the noun directly (どの + N)',
    afterJa:'==どの本[ほん]==が面白[おもしろ]いですか。',
    afterSub:'Which book is interesting?',
   },
   breakdownTitle:'Sentence breakdown · どの + N acts as one unit',
   tokens:[
    {ja:'==どの本[ほん]==',role:'Question phrase (3+ items)',literal:'which book',focus:true},
    {ja:'が',role:'Subject marker',literal:'(subject)'},
    {ja:'面白[おもしろ]いですか',role:'Question predicate',literal:'is interesting?'},
   ],
  },
  formation:{
   heading:'Place どの straight before the noun with no extra の.',
   lead:'Just like この・その・あの, **どの must be followed by a noun**. Because どの + N is a question phrase, use **が** (not は) when it is the subject.',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'==どの==',label:'Question word',focus:true},
    {form:'N',label:'Noun / person'},
    {form:'が / を + predicateか',label:'Question'},
   ],
   workedParts:['==どの==','カメラ','が安[やす]いですか。'],
   workedTranslation:'Which camera is cheap?',
   tables:[
    {
     heading:'どの + N paired with everyday particles',
     headers:['Particle','Example question','Meaning'],
     rows:[
      {cells:['が (subject)','==どの==人[ひと]が田中[たなか]さんですか。','Which person is Mr. Tanaka?'],jaCols:[1]},
      {cells:['を (object)','==どの==本[ほん]を買[か]いますか。','Which book are you buying?'],jaCols:[1]},
      {cells:['に (board)','==どの==バスに乗[の]りますか。','Which bus do we get on?'],jaCols:[1]},
      {cells:['で (location)','==どの==店[みせ]で買[か]いましたか。','Which shop did you buy it at?'],jaCols:[1]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'==どの==人[ひと]が新[あたら]しい先生[せんせい]ですか。',translation:'Which person is the new teacher?'},
    {speaker:'B',ja:'あのめがねの人[ひと]です。',translation:'That person wearing glasses over there.'},
   ],
  },
  examples:{
   heading:'Works for both objects and pointing out people politely.',
   lead:'Unlike どれ (things only), **どの + 人[ひと] / 方[かた]** is completely natural and polite when asking which person someone is.',
   sentence:{
    label:'Sentence · Asking about someone in a photo',
    ja:'==どの==人[ひと]がリナさんのお兄[にい]さんですか。',
    translation:'Which person is Rina’s older brother?',
    note:'どの人[ひと] sounds far more polite and natural than using どれ for a person.',
   },
   dialogue:{
    label:'Dialogue · At the train station',
    turns:[
     {speaker:'A',ja:'すみません、新宿[しんじゅく]へ行[い]く電車[でんしゃ]は==どの==電車[でんしゃ]ですか。',translation:'Excuse me, which train goes to Shinjuku?'},
     {speaker:'B',ja:'3番線[さんばんせん]の==あの==電車[でんしゃ]ですよ。',translation:'That train over there on platform 3.'},
    ],
    note:'A どの + N question pairs smoothly with この・その・あの + N in the reply.',
   },
   reading:{
    label:'Short reading · Choosing a room',
    ja:'部屋[へや]が三[みっ]つあります。==どの==部屋[へや]が一番[いちばん]広[ひろ]いですか。二階[にかい]の==あの==部屋[へや]が一番[いちばん]広[ひろ]いです。',
    translation:'There are three rooms. Which room is the most spacious? That room over there on the second floor is the biggest.',
    note:'Notice how どの部屋[へや] (“which room?”) mirrors あの部屋[へや] (“that room over there”).',
   },
   comparison:{
    heading:'どの + N vs どれ',
    leftLabel:'どの + N',
    rightLabel:'どれ',
    rows:[
     {aspect:'Needs a noun?',left:'**Yes**, always followed by a noun',right:'**No**, stands alone'},
     {aspect:'Used for people?',left:'**Yes** (どの人[ひと] / どの方[かた])',right:'**Never** for people'},
     {aspect:'Example',left:'==どの==靴[くつ]が好[す]きですか。',right:'==どれ==が好[す]きですか。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Do not use は after どの + N',
     wrong:'どの本[ほん]は安[やす]いですか。',
     right:'==どの本[ほん]が==安[やす]いですか。',
     reason:'Question phrases take **が** when acting as the subject, never は.',
    },
    {
     kind:'error',
     badge:'Cannot stand alone',
     wrong:'どのがあなたの傘[かさ]ですか。',
     right:'==どれ==があなたの傘[かさ]ですか。',
     reason:'どの must modify a noun—when no noun follows, use **どれ** instead.',
    },
   ],
  },
  writing:{
   heading:'Try asking a specific “which noun” question.',
   prompt:'Write 2 questions using どの + noun (for example, asking about a book, a shop, or a person in a photo).',
   aids:[
    {ja:'どの本[ほん]',meaning:'which book'},
    {ja:'どの人[ひと]',meaning:'which person'},
    {ja:'どの店[みせ]',meaning:'which shop'},
    {ja:'好[す]きですか',meaning:'do you like?'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'どの is placed straight before a noun with no extra の.',
    'Uses が (not は) when どの + N is the subject.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Form',value:'==どの== + N (3+ choices)',isJa:true},
    {key:'As subject',value:'==どの== + N + ==が== 〜か',isJa:true},
    {key:'For people',value:'==どの==人[ひと] / ==どの==方[かた]',isJa:true},
    {key:'Answer with',value:'この / その / あの + N',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'**どの** cannot stand alone (use **どれ**), never takes an extra **の**, and pairs with **が** (not は) as subject.',
   reminder:{ja:'==どの本[ほん]==が面白[おもしろ]いですか。',translation:'Which book is interesting?'},
   relatedTitle:'Related patterns',
   related:[
    {ja:'どれ',meaning:'which one (standalone)'},
    {ja:'この・その・あの',meaning:'this / that + N'},
    {ja:'どんな + N',meaning:'what kind of N'},
   ],
  },
  practiceLead:'Ensure どの is followed directly by a noun and uses the right particle (especially が for question subjects).',
 },

 G011:{
  id:'G011',
  strandLabel:'Sentence Patterns · Questions',
  meaning:{
   heading:'Offer two choices side by side: “Is it A, or is it B?”.',
   lead:'When you want someone to pick between two options—like “1 or 7?” or “coffee or tea?”—simply place two short questions back to back: **A ですか、B ですか**.',
   beforeAfter:{
    beforeLabel:'Single yes/no question',
    beforeText:'これは「１」ですか。',
    beforeIsJapanese:true,
    beforeSub:'Is this a “1”? (Checks only one option)',
    afterLabel:'Ask both choices together',
    afterJa:'これは「１」==ですか==、「７」==ですか==。',
    afterSub:'Is this a “1” or a “7”?',
   },
   breakdownTitle:'Sentence breakdown · two questions in a row, no word for “or”',
   tokens:[
    {ja:'これは',role:'Topic',literal:'this'},
    {ja:'「１」==ですか==、',role:'First option',literal:'is it “1”?,'},
    {ja:'「７」==ですか==。',role:'Second option',literal:'is it “7”?',focus:true},
   ],
  },
  formation:{
   heading:'Pair A ですか、B ですか — and answer directly with your choice.',
   lead:'The #1 beginner catch: **do not answer with はい or いいえ!** Simply name the option you choose (e.g., 「７」です).',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'Option A + ==ですか==、',label:'First choice',focus:true},
    {form:'Option B + ==ですか==。',label:'Second choice',focus:true},
   ],
   workedParts:['コーヒー==ですか==、','紅茶[こうちゃ]==ですか==。'],
   workedTranslation:'Is it coffee or black tea?',
   tables:[
    {
     heading:'Choice questions with nouns, adjectives, and verbs',
     headers:['Type','Example question','Natural reply'],
     rows:[
      {cells:['Nouns','これは本[ほん]==ですか==、雑誌[ざっし]==ですか==。','雑誌[ざっし]です。'],jaCols:[1,2]},
      {cells:['Adjectives','明日[あした]は暇[ひま]==ですか==、忙[いそが]しい==ですか==。','暇[ひま]です。'],jaCols:[1,2]},
      {cells:['Verbs','行[い]きます==か==、行[い]きません==か==。','行[い]きます。'],jaCols:[1,2],badge:{text:'Verb',tone:'mint'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'お飲[の]み物[もの]はコーヒー==ですか==、お茶[ちゃ]==ですか==。',translation:'Would you like coffee or tea?'},
    {speaker:'B',ja:'お茶[ちゃ]をお願[ねが]いします。',translation:'Tea, please.'},
   ],
  },
  examples:{
   heading:'Short, polite, and everywhere in cafés and daily life.',
   lead:'You will hear this pattern constantly when ordering drinks, checking handwriting, or confirming a day of the week.',
   sentence:{
    label:'Sentence · Checking a character',
    ja:'それは「あ」==ですか==、「お」==ですか==。',
    translation:'Is that “a” or “o”?',
    note:'No separate word for “or” is needed—the pause after the first ですか carries that meaning.',
   },
   dialogue:{
    label:'Dialogue · Confirming a schedule',
    turns:[
     {speaker:'A',ja:'会議[かいぎ]は火曜日[かようび]==ですか==、水曜日[すいようび]==ですか==。',translation:'Is the meeting on Tuesday or Wednesday?'},
     {speaker:'B',ja:'水曜日[すいようび]です。午後[ごご]二時[にじ]からです。',translation:'Wednesday. It starts at 2 p.m.'},
    ],
    note:'B answers directly with 水曜日[すいようび]です—no はい or いいえ.',
   },
   reading:{
    label:'Short reading · Ordering at a café',
    ja:'店員[てんいん]：「ホット==ですか==、アイス==ですか==。」\n客[きゃく]：「アイスをお願[ねが]いします。」\n店員[てんいん]：「サイズは大[だい]==ですか==、小[しょう]==ですか==。」',
    translation:'Staff: “Hot or iced?”\nCustomer: “Iced, please.”\nStaff: “Large or small?”',
    note:'At Japanese cafés, staff use A ですか、B ですか back-to-back to speed through orders politely.',
   },
   comparison:{
    heading:'Yes/No question vs Choice question',
    leftLabel:'Single question (〜ですか)',
    rightLabel:'Two choices (〜ですか、〜ですか)',
    rows:[
     {aspect:'How to reply',left:'Start with **はい** / **いいえ**',right:'**Name the choice directly** (no はい/いいえ)'},
     {aspect:'Example',left:'コーヒーですか。',right:'コーヒー==ですか==、お茶[ちゃ]==ですか==。',ja:true},
     {aspect:'Reply',left:'はい、そうです。',right:'お茶[ちゃ]です。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Do not start with はい',
     wrong:'はい、お茶[ちゃ]です。',
     right:'==お茶[ちゃ]です==。',
     reason:'Answering “Coffee or tea?” with “Yes” sounds odd. Just state the choice you want.',
    },
    {
     kind:'boundary',
     badge:'Missing first ですか',
     wrong:'コーヒー、お茶[ちゃ]ですか。',
     right:'コーヒー==ですか==、お茶[ちゃ]==ですか==。',
     reason:'Both options need their own question ending (ですか … ですか) so the listener hears it as an either/or choice.',
    },
   ],
  },
  writing:{
   heading:'Try writing a two-choice question.',
   prompt:'Write 1 choice question (about drinks, days, or items) using A ですか、B ですか and 1 direct reply.',
   aids:[
    {ja:'コーヒー',meaning:'coffee'},
    {ja:'お茶[ちゃ]',meaning:'tea'},
    {ja:'土曜日[どようび]',meaning:'Saturday'},
    {ja:'日曜日[にちようび]',meaning:'Sunday'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Both options include ですか (or ますか).',
    'The reply states one option directly without はい or いいえ.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Noun pattern',value:'A ==ですか==、B ==ですか==。',isJa:true},
    {key:'Verb pattern',value:'V₁ ます==か==、V₂ ます==か==。',isJa:true},
    {key:'How to answer',value:'Name the option directly (A です)'},
    {key:'Avoid',value:'Never answer with はい / いいえ'},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Include **ですか** on both options, and **skip はい / いいえ** in the reply—just state your chosen option.',
   reminder:{ja:'ホット==ですか==、アイス==ですか==。',translation:'Hot or iced?'},
   relatedTitle:'Related choice patterns',
   related:[
    {ja:'A と B、どちらが〜',meaning:'which of the two is more…'},
    {ja:'〜か',meaning:'single question'},
    {ja:'どれ',meaning:'which one (3+ choices)'},
   ],
  },
  practiceLead:'Make sure both choices end in ですか / ますか and select answers that state the choice directly without はい/いいえ.',
 },

 G012:{
  id:'G012',
  strandLabel:'Sentence Patterns · Place Demonstratives',
  meaning:{
   heading:'Point to and ask about places: here, there, over there, where.',
   lead:'When referring to **places**, switch from これ・それ・あれ to the location set: **ここ** (here), **そこ** (there near you), **あそこ** (over there), and **どこ** (where).',
   beforeAfter:{
    beforeLabel:'Not asking the location yet',
    beforeText:'トイレを探[さが]しています。',
    beforeIsJapanese:true,
    beforeSub:'I am looking for the restroom.',
    afterLabel:'Ask directly with どこ',
    afterJa:'すみません、トイレは==どこ==ですか。',
    afterSub:'Excuse me, where is the restroom?',
   },
   breakdownTitle:'Four place words · based on distance',
   tokens:[
    {ja:'==ここ==',role:'Where you are',literal:'here',focus:true},
    {ja:'==そこ==',role:'Near your listener',literal:'there'},
    {ja:'==あそこ==',role:'Far from both',literal:'over there'},
    {ja:'==どこ==',role:'Asking location',literal:'where?'},
   ],
  },
  formation:{
   heading:'Flip place and location depending on what you want to focus on.',
   lead:'Use **ここ／そこ／あそこ は Place です** to introduce a room, and **Place は ここ／そこ／あそこ／どこ です(か)** to say or ask where something is.',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'Place / Item + は',label:'What you are locating'},
    {form:'==ここ / そこ / あそこ / どこ==',label:'Location',focus:true},
    {form:'です(か)。',label:'Polite ending'},
   ],
   workedParts:['駅[えき]は','==あそこ==','です。'],
   workedTranslation:'The station is over there.',
   tables:[
    {
     heading:'Standard polite vs extra-polite direction/place forms',
     headers:['Distance','Standard polite','Extra polite','Meaning'],
     rows:[
      {cells:['Near you','==ここ==','こちら','here / this way'],jaCols:[1,2]},
      {cells:['Near listener','==そこ==','そちら','there / that way'],jaCols:[1,2]},
      {cells:['Far from both','==あそこ==','あちら','over there / that way'],jaCols:[1,2]},
      {cells:['Question','==どこ==','どちら','where? / which way?'],jaCols:[1,2],badge:{text:'Polite',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'食堂[しょくどう]は==どこ==ですか。',translation:'Where is the cafeteria?'},
    {speaker:'B',ja:'==あそこ==です。階段[かいだん]の隣[となり]です。',translation:'Over there. Right next to the stairs.'},
   ],
  },
  examples:{
   heading:'Essential for navigating buildings and asking for directions.',
   lead:'As a bonus, **どこ** (and the politer **どちら**) is also used to ask what country, school, or company someone belongs to.',
   sentence:{
    label:'Sentence · Introducing a room',
    ja:'==ここ==は日本語[にほんご]の教室[きょうしつ]です。',
    translation:'This is the Japanese classroom.',
    note:'Use ここ as the topic when you are standing right inside that room.',
   },
   dialogue:{
    label:'Dialogue · Finding your way indoors',
    turns:[
     {speaker:'A',ja:'すみません、エレベーターは==どこ==ですか。',translation:'Excuse me, where is the elevator?'},
     {speaker:'B',ja:'==あそこ==ですよ。受付[うけつけ]の前[まえ]です。',translation:'Right over there, in front of the reception desk.'},
    ],
    note:'In customer service or formal settings, swap どこ → どちら and あそこ → あちら.',
   },
   reading:{
    label:'Short reading · Office tour',
    ja:'==ここ==は会議室[かいぎしつ]です。==そこ==はコピー室[しつ]です。そして、==あそこ==が私[わたし]たちのオフィスです。',
    translation:'Here is the meeting room. There is the copy room. And over there is our office.',
    note:'ここ → そこ → あそこ maps neatly onto distance from where the speaker is standing.',
   },
   comparison:{
    heading:'ここ・そこ・あそこ (places) vs これ・それ・あれ (objects)',
    leftLabel:'ここ・そこ・あそこ・どこ',
    rightLabel:'これ・それ・あれ・どれ',
    rows:[
     {aspect:'Refers to',left:'**Places / locations**',right:'**Objects / things**'},
     {aspect:'Example',left:'トイレは==どこ==ですか。',right:'かばんは==どれ==ですか。',ja:true},
     {aspect:'Common slip',left:'Do not use これ for rooms',right:'Do not use ここ for items'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Wrong demonstrative set',
     wrong:'これは図書館[としょかん]です。',
     right:'==ここ==は図書館[としょかん]です。',
     reason:'When pointing to the place you are in, use **ここ**—これ is for physical objects.',
    },
    {
     kind:'boundary',
     badge:'No に before です',
     wrong:'トイレはどこにですか。',
     right:'トイレは==どこ==ですか。',
     reason:'In the frame N は どこですか, never insert に before です.',
    },
   ],
  },
  writing:{
   heading:'Try asking and answering about a place.',
   prompt:'Write 1 question asking where something is using どこ, and 1 answer using ここ, そこ, or あそこ.',
   aids:[
    {ja:'ここは',meaning:'here'},
    {ja:'あそこです',meaning:'it is over there'},
    {ja:'どこですか',meaning:'where is it?'},
    {ja:'トイレ・駅[えき]',meaning:'restroom / station'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Uses ここ・そこ・あそこ・どこ (not これ・それ・あれ) for locations.',
    'Does not insert に before です in N は どこですか.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Here',value:'==ここ== (polite: こちら)',isJa:true},
    {key:'There',value:'==そこ== (polite: そちら)',isJa:true},
    {key:'Over there',value:'==あそこ== (polite: あちら)',isJa:true},
    {key:'Where',value:'==どこ== (polite: どちら)',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Never put **に** before です (**トイレはどこですか**, not どこにですか), and do not mix up ここ (place) with これ (object).',
   reminder:{ja:'すみません、トイレは==どこ==ですか。',translation:'Excuse me, where is the restroom?'},
   relatedTitle:'Other こ・そ・あ sets',
   related:[
    {ja:'こちら・どちら',meaning:'extra-polite equivalents'},
    {ja:'これ・それ・あれ',meaning:'objects'},
    {ja:'N に あります',meaning:'exists at location N'},
   ],
  },
  practiceLead:'Pick the place demonstrative matching distance and keep N は どこですか free of an extra に.',
 },
};
