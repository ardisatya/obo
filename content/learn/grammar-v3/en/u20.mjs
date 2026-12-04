export default {
 G127:{
  id:'G127',
  strandLabel:'Casual Conversation · Plain-Form Questions',
  meaning:{
   heading:'Ask casual questions with friends using rising intonation (no か and no だ).',
   lead:'When chatting with close friends or family, **～ますか / ～ですか** feels stiff and distant. Switch to **plain form** and simply **raise your voice at the end**—and remember the two golden tweaks: **drop か**, and **drop だ** on nouns and な-adjectives!',
   beforeAfter:{
    beforeLabel:'Polite question (～ますか)',
    beforeText:'明日[あした]、学校[がっこう]へ行[い]きますか。',
    beforeIsJapanese:true,
    beforeSub:'Are you going to school tomorrow? (Polite)',
    afterLabel:'Casual question (plain form + rising tone)',
    afterJa:'明日[あした]、学校[がっこう]==行[い]く？==',
    afterSub:'Heading to school tomorrow? (Casual)',
   },
   breakdownTitle:'Rule breakdown · plain form + ？ (no か, and drop だ on nouns / な-adj)',
   tokens:[
    {ja:'食[た]べる==？==',role:'Verb (plain form)',literal:'gonna eat?',focus:true},
    {ja:'おいしい==？==',role:'い-adjective',literal:'is it good?',focus:true},
    {ja:'暇[ひま]==？== / 雨[あめ]==？==',role:'な-adj / Noun (drop だ!)',literal:'free? / raining?',focus:true},
   ],
  },
  formation:{
   heading:'Use rising intonation on plain forms—and always drop だ (never 暇[ひま]だ？)!',
   lead:'Why skip **か** in casual questions? Because plain form + **か** (**行[い]くか？**) often sounds rough, blunt, or overly masculine! For a softer, warmer question among friends, you can add **の？** at the end (**明日[あした]行[い]くの？** = “Are you going tomorrow?”).',
   chainTitle:'Polite → Casual question with friends',
   chainKind:'transform',
   steps:[
    {form:'V ますか',label:'行[い]きますか → ==行[い]く？=='},
    {form:'い-adj ですか',label:'暑[あつ]いですか → ==暑[あつ]い？=='},
    {form:'N / な-adj ですか',label:'学生[がくせい]ですか → ==学生[がくせい]？== (no だ!)',focus:true},
   ],
   tables:[
    {
     heading:'Converting all four question types into casual speech',
     headers:['Word type','Polite','Casual (rising tone ↗)'],
     rows:[
      {cells:['Verb','コーヒー飲[の]みますか。','コーヒー==飲[の]む？=='],jaCols:[1,2]},
      {cells:['Past verb','もう食[た]べましたか。','もう==食[た]べた？=='],jaCols:[1,2]},
      {cells:['い-adjective','その本[ほん]、面白[おもしろ]いですか。','その本[ほん]、==面白[おもしろ]い？=='],jaCols:[1,2]},
      {cells:['な-adj / Noun','明日[あした]、暇[ひま]ですか。','明日[あした]、==暇[ひま]？== (no だ!)'],jaCols:[1,2],badge:{text:'Drop だ!',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'今日[きょう]、一緒[いっしょ]にランチ==食[た]べる？==',translation:'Want to grab lunch together today?'},
    {speaker:'B',ja:'うん、==食[た]べる！==何[なに]にする？',translation:'Yeah, let’s eat! What should we get?'},
   ],
  },
  examples:{
   heading:'Instantly unlocks everyday anime, dramas, and texting with Japanese friends.',
   lead:'In casual questions, particles like **は, を, へ** naturally drop too (**もうご飯[はん]食[た]べた？** = “Eaten yet?”), and yes/no becomes **うん** (“yeah”) and **ううん** (“nah”).',
   sentence:{
    label:'Sentence · Chatting with a close friend',
    ja:'今週末[こんしゅうまつ]、どこかへ==行[い]く？==',
    translation:'Going anywhere this weekend?',
    note:'Simply switch 行[い]きますか to 行[い]く with rising intonation.',
   },
   dialogue:{
    label:'Dialogue · Making casual weekend plans',
    turns:[
     {speaker:'A',ja:'ねえ、明日[あした]って==暇[ひま]？==映画[えいが]==見[み]に行[い]かない？==',translation:'Hey, are you free tomorrow? Wanna go see a movie?'},
     {speaker:'B',ja:'うん、==暇[ひま]だよ！==何時[なんじ]に会[あ]う？',translation:'Yeah, I’m free! What time should we meet?'},
    ],
    note:'Notice: drop だ when ASKING (**暇[ひま]？**), while casual ANSWERS can keep だよ (**暇[ひま]だよ**)!',
   },
   reading:{
    label:'Short reading · Text messages between friends',
    ja:'リナ：「もう駅[えき]に==着[つ]いた？==」\nアリ：「うん、さっき==着[つ]いたよ！==今[いま]、北口[きたぐち]にいる。」\nリナ：「わかった、すぐ行[い]くね！コーヒー==買[か]っていく？==」',
    translation:'Rina: “Made it to the station yet?”\nAri: “Yeah, just got here! I’m at the north exit.”\nRina: “Got it, heading right over! Want me to grab coffee on the way?”',
    note:'Everyday texts between friends rely almost entirely on plain-form questions without か.',
   },
   comparison:{
    heading:'Casual questions (friends) vs Polite questions (teachers / strangers)',
    leftLabel:'Casual (Plain form ↗)',
    rightLabel:'Polite (～ますか / ～ですか)',
    rows:[
     {aspect:'Question cue',left:'**Rising intonation (？)**, no か',right:'Final **か** (polite ending)'},
     {aspect:'Nouns / な-adj',left:'**Drop だ** (学生[がくせい]？ / 暇[ひま]？)',right:'Keep **ですか** (学生[がくせい]ですか)'},
     {aspect:'Used with',left:'Close friends, family, peers',right:'Teachers, bosses, staff, new acquaintances'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Drop だ on noun / な-adj questions',
     wrong:'明日[あした]は雨[あめ]だ？',
     right:'明日[あした]は==雨[あめ]？==',
     reason:'In casual questions, drop **だ** on nouns and な-adjectives and just raise your tone (**雨[あめ]？**, **元気[げんき]？**).',
    },
    {
     kind:'boundary',
     badge:'Avoid か on plain questions to friends',
     wrong:'明日[あした]、行[い]くか？',
     right:'明日[あした]、==行[い]く？==',
     reason:'Plain form + か sounds rough or brusque; with friends use rising tone (**行[い]く？**) or softer **行[い]くの？**.',
    },
   ],
  },
  writing:{
   heading:'Try turning two polite questions into casual questions for a friend.',
   prompt:'Write 2 casual plain-form questions (one verb/い-adj and one noun/な-adj without だ).',
   aids:[
    {ja:'もう食[た]べた？',meaning:'eaten yet?'},
    {ja:'明日[あした]、暇[ひま]？',meaning:'free tomorrow?'},
    {ja:'おいしい？',meaning:'is it good?'},
    {ja:'うん / ううん',meaning:'yeah / nah'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Uses plain form with question mark (no か).',
    'Drops だ on noun or な-adjective questions.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Verb / い-adj',value:'Plain form + ==？== (行[い]==く？== · 暑[あつ]==い？==)',isJa:true},
    {key:'Noun / な-adj',value:'No だ + ==？== (雨[あめ]==？== · 暇[ひま]==？==)',isJa:true},
    {key:'Softer',value:'Plain form + ==の？== (行[い]く==の？==)',isJa:true},
    {key:'Casual yes/no',value:'==うん== (yeah) / ==ううん== (no)',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'In casual questions, **drop だ** on nouns/な-adj (**暇[ひま]？**), **skip か**, and stay with **です/ます** for strangers or elders.',
   reminder:{ja:'明日[あした]、一緒[いっしょ]に==行[い]く？==',translation:'Coming along tomorrow?'},
   relatedTitle:'Other register tools',
   related:[
    {ja:'普通形[ふつうけい]',meaning:'plain forms (verbs, adj, nouns)'},
    {ja:'〜でしょう',meaning:'warm confirmation (“… right?”)'},
    {ja:'〜ませんか',meaning:'polite invitation'},
   ],
  },
  practiceLead:'Convert questions to plain form without か, drop だ on nouns/な-adjectives, and match speech register to your listener.',
 },

 G128:{
  id:'G128',
  strandLabel:'Negative Degree · Not Very / Not Often (あまり〜ない)',
  meaning:{
   heading:'Say “not very …” or “not often” gently with あまり + Negative.',
   lead:'Flatly saying “no” in Japanese can sound blunt. Adding **あまり** before a **negative** predicate softens it into **“not very …”** or **“not very often”**—like **あまり辛[から]くないです** (“not too spicy”)!',
   beforeAfter:{
    beforeLabel:'Plain negative (direct)',
    beforeText:'テレビを見[み]ません。',
    beforeIsJapanese:true,
    beforeSub:'I don’t watch TV.',
    afterLabel:'Softened with あまり〜ない',
    afterJa:'==あまり==テレビを==見[み]ません==。',
    afterSub:'I don’t watch TV very often.',
   },
   breakdownTitle:'Required pair · あまり always locks onto a NEGATIVE ending',
   tokens:[
    {ja:'この映画[えいが]は',role:'Topic',literal:'this movie'},
    {ja:'==あまり==',role:'“Not very”',literal:'not very / not much',focus:true},
    {ja:'==面白[おもしろ]くなかったです==',role:'Required NEGATIVE',literal:'wasn’t interesting',focus:true},
   ],
  },
  formation:{
   heading:'Pair あまり with a negative predicate.',
   lead:'Rule #1 for N5 exams: **あまり** (often spoken **あんまり**) **MUST pair with a negative ending**! Never pair it with an affirmative like あまり好[す]きです or あまり行[い]きます!',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'==あまり==',label:'Not very / not often',focus:true},
    {form:'Verb / Adjective (NEGATIVE)',label:'〜ません / 〜くない / 〜じゃない',focus:true},
   ],
   workedParts:['日本[にほん]の冬[ふゆ]は==あまり==','==寒[さむ]くないです==。'],
   workedTranslation:'Winter here isn’t very cold.',
   tables:[
    {
     heading:'あまり + negative across verbs, い-adjectives, and な-adjectives',
     headers:['Predicate type','Example sentence','Meaning'],
     rows:[
      {cells:['Verb','コーヒーは==あまり飲[の]みません==。','I don’t drink coffee very often.'],jaCols:[1]},
      {cells:['い-adjective','この店[みせ]は==あまり高[たか]くないです==。','This shop isn’t very expensive.'],jaCols:[1],badge:{text:'Gentle',tone:'mint'}},
      {cells:['な-adjective','スポーツは==あまり好[す]きじゃありません==。','I don’t like sports very much.'],jaCols:[1]},
      {cells:['Past negative','昨日[きのう]は==あまり寝[ね]ませんでした==。','I didn’t sleep very much yesterday.'],jaCols:[1],badge:{text:'Past',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'よく料理[りょうり]をしますか。',translation:'Do you cook often?'},
    {speaker:'B',ja:'いいえ、==あまりしません==。ときどき作[つく]るだけです。',translation:'No, not very often—just now and then.'},
   ],
  },
  examples:{
   heading:'Your go-to softener for honest, polite opinions in Japanese.',
   lead:'In Japanese conversation, instead of bluntly saying “It tastes bad!” (**まずいです**), speakers much prefer softening with **あまり好[す]きじゃありません** (“I’m not super fond of it”)—tactful yet completely clear!',
   sentence:{
    label:'Sentence · Frequency of habits',
    ja:'最近[さいきん]、忙[いそが]しいですから、==あまり==映画[えいが]を==見[み]ていません==。',
    translation:'I’ve been busy lately, so I haven’t been watching many movies.',
    note:'あまり pairs seamlessly with negative ていません forms too.',
   },
   dialogue:{
    label:'Dialogue · Checking on a tired friend',
    turns:[
     {speaker:'A',ja:'今日[きょう]、元気[げんき]がないですね。大丈夫[だいじょうぶ]ですか。',translation:'You seem a bit low-energy today. Everything okay?'},
     {speaker:'B',ja:'すみません、昨日[きのう]の夜[よる]、==あまり==よく==寝[ね]られませんでした==。',translation:'Sorry, I couldn’t sleep very well last night.'},
    ],
    note:'あまり + past negative is super natural for describing “didn’t get much …”.',
   },
   reading:{
    label:'Short reading · My drink habits',
    ja:'私[わたし]はお茶[ちゃ]が好[す]きですが、甘[あま]いジュースは==あまり飲[の]みません==。コーヒーも夜[よる]は==あまり飲[の]まない==ようにしています。体[からだ]にいいですから、水[みず]をたくさん飲[の]みます。',
    translation:'I like tea, though I don’t drink sweet juice very often. I also try not to drink much coffee at night. Since it’s good for my health, I drink plenty of water.',
    note:'Notice the direct object naturally takes は (ジュースは) with あまり〜ません.',
   },
   comparison:{
    heading:'あまり〜ない (“not very”) vs 全然[ぜんぜん]〜ない (“not at all”)',
    leftLabel:'あまり + Negative',
    rightLabel:'全然[ぜんぜん] + Negative',
    rows:[
     {aspect:'Scale (0%–100%)',left:'Roughly **10%–30%** (“not much / rarely”)',right:'**Strict 0%** (“not at all”)'},
     {aspect:'Tone',left:'**Soft & diplomatic**',right:'**Emphatic & absolute**'},
     {aspect:'Example',left:'==あまり==分[わ]かり==ません==。',right:'==全然[ぜんぜん]==分[わ]かり==ません==。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'あまり MUST end in a negative!',
     wrong:'昨日[きのう]はあまり疲[つか]れました。',
     right:'昨日[きのう]は==あまり疲[つか]れませんでした==。',
     reason:'When meaning “not very / not much”, **あまり** never pairs with an affirmative—always close with a **negative**!',
    },
    {
     kind:'error',
     badge:'Negative い-adj takes くない, not じゃありません',
     wrong:'あまり辛[から]いじゃありません。',
     right:'==あまり辛[から]くないです==。',
     reason:'Remember い-adjective negation: 辛[から]い → **辛[から]くないです** (never 辛[から]いじゃありません).',
    },
   ],
  },
  writing:{
   heading:'Try writing two things you don’t do often or aren’t too fond of.',
   prompt:'Write 2 sentences using あまり + negative (one with a verb and one with an adjective).',
   aids:[
    {ja:'あまり〜ません',meaning:'don’t … very often'},
    {ja:'あまり〜くないです',meaning:'not very … (い-adj)'},
    {ja:'あまり好[す]きじゃありません',meaning:'don’t like very much'},
    {ja:'最近[さいきん]、',meaning:'lately,'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Pairs あまり with a matching negative ending.',
    'Conjugates verb, い-adjective, and な-adjective negatives accurately.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'With verb',value:'==あまり== + V ません / ない',isJa:true},
    {key:'With い-adj',value:'==あまり== + い-adj くないです',isJa:true},
    {key:'With な-adj',value:'==あまり== + な-adj じゃありません',isJa:true},
    {key:'Meaning',value:'“Not very / not often” (gentle)'},
   ],
   exceptionTitle:'Required match',
   exceptionBody:'**あまり** always requires a **negative predicate** at the end—never pair it with an affirmative verb or adjective!',
   reminder:{ja:'このカレーは==あまり辛[から]くないです==。',translation:'This curry is not very spicy.'},
   relatedTitle:'Negative degree partners',
   related:[
    {ja:'全然[ぜんぜん]〜ない',meaning:'not at all (0%)'},
    {ja:'何[なに]も〜ない',meaning:'nothing at all'},
    {ja:'ときどき / よく',meaning:'sometimes / often (affirmative)'},
   ],
  },
  practiceLead:'Always close あまり sentences with a matching negative ending (ません / くない / じゃありません).',
 },

 G129:{
  id:'G129',
  strandLabel:'Negative Degree · Not At All (全然[ぜんぜん]〜ない)',
  meaning:{
   heading:'Emphasize a total 0% negative (“not at all …”) with 全然[ぜんぜん] + Negative.',
   lead:'While **あまり〜ない** leaves a little wiggle room (“not very”), **全然[ぜんぜん] + Negative** shuts the door to **zero percent** (“don’t understand at all”, “not expensive at all”, “no problem at all”)!',
   beforeAfter:{
    beforeLabel:'Soft negative (あまり〜ない)',
    beforeText:'英語[えいご]はあまり分[わ]かりません。',
    beforeIsJapanese:true,
    beforeSub:'I don’t understand English very well. (A little bit)',
    afterLabel:'Total 0% negative (全然[ぜんぜん]〜ない)',
    afterJa:'英語[えいご]は==全然[ぜんぜん]==分[わ]かり==ません==。',
    afterSub:'I don’t understand English at all.',
   },
   breakdownTitle:'Sentence breakdown · 全然[ぜんぜん] + required NEGATIVE (absolute 0%)',
   tokens:[
    {ja:'時間[じかん]が',role:'Subject',literal:'time'},
    {ja:'==全然[ぜんぜん]==',role:'“At all”',literal:'not at all',focus:true},
    {ja:'==ありません==',role:'Required negative',literal:'there is none',focus:true},
   ],
  },
  formation:{
   heading:'Pair 全然[ぜんぜん] with a negative predicate.',
   lead:'Just like あまり, in standard Japanese and JLPT N5, **全然[ぜんぜん]** **MUST pair with a negative ending**! (Even though casual youth slang sometimes says 全然[ぜんぜん]大丈夫[だいじょうぶ], stick strictly to negative predicates in polite speech and exams!)',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'==全然[ぜんぜん]==',label:'Not at all (0%)',focus:true},
    {form:'Negative predicate',label:'〜ません / 〜くない / 〜じゃない',focus:true},
   ],
   workedParts:['今日[きょう]は==全然[ぜんぜん]==','==寒[さむ]くないです==。'],
   workedTranslation:'It’s not cold at all today.',
   tables:[
    {
     heading:'Using 全然[ぜんぜん] + negative across word types',
     headers:['Predicate type','Example sentence','Meaning'],
     rows:[
      {cells:['Verb','漢字[かんじ]が==全然[ぜんぜん]読[よ]めません==。','I cannot read the kanji at all.'],jaCols:[1]},
      {cells:['い-adjective','この問題[もんだい]は==全然[ぜんぜん]難[むずか]しくないです==。','This problem isn’t difficult at all.'],jaCols:[1],badge:{text:'Confident',tone:'mint'}},
      {cells:['な-adjective','あの辺[へん]は==全然[ぜんぜん]静[しず]かじゃありません==。','That neighborhood isn’t quiet at all.'],jaCols:[1]},
      {cells:['Past negative','テストの前[まえ]に==全然[ぜんぜん]勉強[べんきょう]しませんでした==。','I didn’t study at all before the test.'],jaCols:[1],badge:{text:'Past',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'お待[ま]たせしてすみません！',translation:'I’m so sorry to keep you waiting!'},
    {speaker:'B',ja:'いいえ、==全然[ぜんぜん]待[ま]っていません==よ。今[いま]着[つ]いたばかりです。',translation:'Not at all, I haven’t been waiting! I just got here myself.'},
   ],
  },
  examples:{
   heading:'Clear and reassuring—great for putting people at ease or stating a true zero.',
   lead:'Notice how warm **全然[ぜんぜん] + negative** feels when reassuring someone: **全然[ぜんぜん]痛[いた]くないですよ** (“It doesn’t hurt at all!”) or **全然[ぜんぜん]問題[もんだい]ありません** (“No problem at all!”).',
   sentence:{
    label:'Sentence · Surprising weather',
    ja:'十二月[じゅうにがつ]なのに、今年[ことし]は==全然[ぜんぜん]==雪[ゆき]が==降[ふ]りません==。',
    translation:'Even though it’s December, it hasn’t snowed at all this year.',
    note:'Emphasizes that zero snow has fallen.',
   },
   dialogue:{
    label:'Dialogue · Trying a new dish',
    turns:[
     {speaker:'A',ja:'そのタイ料理[りょうり]、辛[から]いですか。',translation:'Is that Thai dish spicy?'},
     {speaker:'B',ja:'ううん、==全然[ぜんぜん]辛[から]くない==よ！とてもおいしい。',translation:'Nope, not spicy at all! Super tasty.'},
    ],
    note:'全然[ぜんぜん] + 辛[から]くない immediately reassures a spice-shy friend.',
   },
   reading:{
    label:'Short reading · A super busy week',
    ja:'今週[こんしゅう]は毎日[まいにち]仕事[しごと]がたくさんあって、休[やす]む時間[じかん]が==全然[ぜんぜん]ありませんでした==。テレビも==全然[ぜんぜん]見[み]ませんでした==。明日[あした]はゆっくり休[やす]みたいです。',
    translation:'I had tons of work every day this week, so I had no time to rest at all. I didn’t watch any TV at all either. Tomorrow I want to take it easy.',
    note:'Both sentences close with past negatives: ありませんでした and 見[み]ませんでした.',
   },
   comparison:{
    heading:'Adverb scale from 100% down to 0% in N5',
    leftLabel:'Affirmative side',
    rightLabel:'Negative side (requires 〜ない)',
    rows:[
     {aspect:'100% / 0%',left:'**いつも** (always) · **とても** (very)',right:'**全然[ぜんぜん]〜ない** (0% · not at all)'},
     {aspect:'High / Low',left:'**よく** (often) · **ときどき** (sometimes)',right:'**あまり〜ない** (rarely / not very)'},
     {aspect:'Example',left:'よく映画[えいが]を見[み]ます。',right:'==全然[ぜんぜん]==映画[えいが]を見[み]==ません==。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'In standard N5, 全然 must end in a negative',
     wrong:'この映画[えいが]は全然[ぜんぜん]面白[おもしろ]いです。',
     right:'この映画[えいが]は==全然[ぜんぜん]面白[おもしろ]くないです==。',
     reason:'In standard Japanese and JLPT N5, **全然[ぜんぜん]** always pairs with a **negative predicate** (“not at all …”).',
    },
    {
     kind:'boundary',
     badge:'Don’t mix 全然 (0%) with “a little”',
     wrong:'全然[ぜんぜん]食[た]べません。少[すこ]しだけ。',
     right:'==あまり==食[た]べ==ません==。少[すこ]しだけ。',
     reason:'If you still eat “a little”, you can’t use 全然[ぜんぜん] (0%)—use **あまり〜ません** instead!',
    },
   ],
  },
  writing:{
   heading:'Try writing two emphatic “not at all” sentences with 全然[ぜんぜん]〜ない.',
   prompt:'Write 2 sentences using 全然[ぜんぜん] + negative (one with a verb and one with an adjective).',
   aids:[
    {ja:'全然[ぜんぜん]分[わ]かりません',meaning:'don’t understand at all'},
    {ja:'全然[ぜんぜん]高[たか]くないです',meaning:'not expensive at all'},
    {ja:'全然[ぜんぜん]ありません',meaning:'none at all'},
    {ja:'全然[ぜんぜん]〜ませんでした',meaning:'didn’t … at all (past)'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Pairs 全然[ぜんぜん] cleanly with a negative ending.',
    'Expresses a consistent 0% meaning (never contradicting with “a little”).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Verb',value:'==全然[ぜんぜん]== + V ません / ない',isJa:true},
    {key:'い-adj',value:'==全然[ぜんぜん]== + い-adj くないです',isJa:true},
    {key:'な-adj',value:'==全然[ぜんぜん]== + な-adj じゃありません',isJa:true},
    {key:'Meaning',value:'“Not at all …” (strict 0%)'},
   ],
   exceptionTitle:'Standard JLPT rule',
   exceptionBody:'Always pair **全然[ぜんぜん]** with a **negative predicate** in polite Japanese and N5 exams—and keep it strictly 0%!',
   reminder:{ja:'この問題[もんだい]は==全然[ぜんぜん]難[むずか]しくないです==。',translation:'This problem isn’t difficult at all.'},
   relatedTitle:'Negative degree partners',
   related:[
    {ja:'あまり〜ない',meaning:'not very / not often'},
    {ja:'何[なに]も〜ない',meaning:'nothing at all'},
    {ja:'だれも〜ない',meaning:'no one at all'},
   ],
  },
  practiceLead:'Pair 全然[ぜんぜん] consistently with negative endings to express an absolute 0% denial.',
 },

 G130:{
  id:'G130',
  strandLabel:'Indefinite Pronouns · Something & Someone',
  meaning:{
   heading:'Say “something, someone, somewhere, someday” by adding か to question words.',
   lead:'One of Japanese’s neatest shortcuts: tack **か** onto the question words you already know to turn them into indefinite pronouns! **何[なに] → 何[なに]か** (something), **だれ → だれか** (someone), **どこ → どこか** (somewhere), **いつ → いつか** (someday)!',
   beforeAfter:{
    beforeLabel:'Ordinary question word',
    beforeText:'何[なに]を食[た]べますか。',
    beforeIsJapanese:true,
    beforeSub:'What will you eat?',
    afterLabel:'Add か → “something” (何[なに]か)',
    afterJa:'==何[なに]か==食[た]べますか。',
    afterSub:'Would you like to eat something?',
   },
   breakdownTitle:'The four-word set · Question Word + か',
   tokens:[
    {ja:'==何[なに]か==',role:'Indefinite thing',literal:'something',focus:true},
    {ja:'==だれか==',role:'Indefinite person',literal:'someone',focus:true},
    {ja:'==どこか==',role:'Indefinite place',literal:'somewhere',focus:true},
    {ja:'==いつか==',role:'Indefinite time',literal:'someday / sometime',focus:true},
   ],
  },
  formation:{
   heading:'Question Word + か — and drop を and が right after them!',
   lead:'Super clean particle rule: right after **何[なに]か, だれか, どこか**, omit **を** and **が** (**何[なに]か飲[の]みませんか** = “Want to drink something?”; **だれかいますか** = “Is anyone there?”). Directional/location particles like **に, へ, で** stay (**どこかへ行[い]きたいです**)!',
   chainTitle:'Question word → Indefinite pronoun (+ か)',
   chainKind:'transform',
   steps:[
    {form:'何[なに]・だれ',label:'What? / Who?'},
    {form:'どこ・いつ',label:'Where? / When?'},
    {form:'==何[なに]か・だれか・どこか・いつか==',label:'Something / someone / somewhere / someday',focus:true},
   ],
   tables:[
    {
     heading:'All four indefinite words in everyday sentences',
     headers:['Word','Example sentence','Meaning'],
     rows:[
      {cells:['==何[なに]か==','==何[なに]か==冷[つめ]たいものを飲[の]みたいです。','I want to drink something cold.'],jaCols:[0,1],badge:{text:'No を',tone:'mint'}},
      {cells:['==だれか==','部屋[へや]に==だれか==いますか。','Is someone in the room?'],jaCols:[0,1]},
      {cells:['==どこか==','週末[しゅうまつ]、==どこか==へ行[い]きましたか。','Did you go anywhere over the weekend?'],jaCols:[0,1]},
      {cells:['==いつか==','==いつか==日本[にほん]に住[す]みたいです。','Someday I want to live in Japan.'],jaCols:[0,1],badge:{text:'Dream',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'おなかがすきましたね。==何[なに]か==食[た]べましょうか。',translation:'Getting hungry, huh? Shall we get something to eat?'},
    {speaker:'B',ja:'いいですね！駅[えき]の近[ちか]くで==どこか==いい店[みせ]を探[さが]しましょう。',translation:'Sounds great! Let’s find somewhere good near the station.'},
   ],
  },
  examples:{
   heading:'Effortlessly natural for offering refreshments, checking a room, or suggesting plans.',
   lead:'Handy combo to know: **何[なに]か + Adjective + もの** (“something …”): **何[なに]か甘[あま]いもの** (“something sweet”), **何[なに]か温[あたた]かいもの** (“something warm”)!',
   sentence:{
    label:'Sentence · Calling out at a doorway',
    ja:'すみません、==だれか==いますか。',
    translation:'Excuse me, is anyone here?',
    note:'だれか goes directly before いますか with no が.',
   },
   dialogue:{
    label:'Dialogue · Chatting about summer plans',
    turns:[
     {speaker:'A',ja:'夏休[なつやす]みに==どこか==行[い]きますか。',translation:'Are you going anywhere over summer break?'},
     {speaker:'B',ja:'はい、海[うみ]か山[やま]、==どこか==涼[すず]しい所[ところ]へ行[い]きたいです。',translation:'Yes—the beach or mountains, I want to go somewhere cool.'},
    ],
    note:'どこか + adjective + 所[ところ] (“somewhere …”) is super natural when brainstorming trips.',
   },
   reading:{
    label:'Short reading · Welcoming a guest at home',
    ja:'いらっしゃいませ！==何[なに]か==お飲[の]み物[もの]を入[い]れましょうか。おなかがすいていたら、==何[なに]か==軽[かる]いものを作[つく]りますよ。あ、==だれか==もうすぐ来[く]るかもしれません。',
    translation:'Welcome! Shall I make you something to drink? If you’re hungry, I’ll whip up something light. Oh, someone else might be stopping by soon too.',
    note:'何[なに]か and だれか keep hospitality warm, open, and unpushy.',
   },
   comparison:{
    heading:'Question Word + か (“something / someone”) vs Question Word + も + Negative (“nothing / no one”)',
    leftLabel:'Question Word + か (Affirmative / Question)',
    rightLabel:'Question Word + も + Negative',
    rows:[
     {aspect:'Meaning',left:'**Something / someone / somewhere**',right:'**Nothing / no one / nowhere**'},
     {aspect:'Ending',left:'**Affirmative or question**',right:'**Always NEGATIVE**'},
     {aspect:'Example',left:'==何[なに]か==食[た]べましたか。',right:'いいえ、==何[なに]も==食[た]べませんでした。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Drop を / が after 何か and だれか',
     wrong:'何[なに]かを飲[の]みたいですか。',
     right:'==何[なに]か==飲[の]みたいですか。',
     reason:'In natural Japanese, omit **を** and **が** right after **何[なに]か / だれか** (**何[なに]か飲[の]みたい**).',
    },
    {
     kind:'boundary',
     badge:'To reply “nothing”, swap か → も',
     wrong:'いいえ、何[なに]か食[た]べませんでした。',
     right:'いいえ、==何[なに]も==食[た]べませんでした。',
     reason:'To answer “I didn’t eat anything”, switch **何[なに]か** to **何[なに]も**!',
    },
   ],
  },
  writing:{
   heading:'Try writing two sentences using 何[なに]か, だれか, どこか, or いつか.',
   prompt:'Write 2 sentences using Question Word + か (like offering something or sharing a dream trip).',
   aids:[
    {ja:'何[なに]か〜ませんか',meaning:'would you like to … something?'},
    {ja:'だれかいますか',meaning:'is someone there?'},
    {ja:'どこかへ行[い]きたい',meaning:'want to go somewhere'},
    {ja:'いつか',meaning:'someday'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Uses 何[なに]か / だれか / どこか / いつか accurately in affirmative or question sentences.',
    'Omits を and が cleanly after 何[なに]か and だれか.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Something',value:'==何[なに]か== (何[なに]か飲[の]みますか)',isJa:true},
    {key:'Someone',value:'==だれか== (だれかいますか)',isJa:true},
    {key:'Somewhere',value:'==どこか== (どこかへ行[い]きますか)',isJa:true},
    {key:'Someday',value:'==いつか== (いつか日本[にほん]へ行[い]きたい)',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Drop **を / が** after **何[なに]か / だれか**, and swap **か → も** (**何[なに]も / だれも**) when answering in the negative!',
   reminder:{ja:'おなかがすきましたね。==何[なに]か==食[た]べませんか。',translation:'Getting hungry, huh? Want to eat something?'},
   relatedTitle:'Indefinite pronoun partners',
   related:[
    {ja:'何[なに]も / だれも + Negative',meaning:'nothing / no one'},
    {ja:'どこへも + Negative',meaning:'nowhere'},
    {ja:'V たいです',meaning:'want to do V'},
   ],
  },
  practiceLead:'Attach か to question words (何[なに]か, だれか, どこか, いつか) for affirmative/question indefinites without を/が.',
 },

 G131:{
  id:'G131',
  strandLabel:'Total Negatives · Nothing & No One',
  meaning:{
   heading:'Say “nothing, no one, nowhere” with Question Word + も + Negative.',
   lead:'The negative twin of G130! Swap **か** to **も** and close with a **negative verb**: **何[なに]も〜ない** (nothing), **だれも〜ない** (no one), **どこへも / どこにも〜ない** (nowhere)!',
   beforeAfter:{
    beforeLabel:'Asking with Question Word + か',
    beforeText:'週末[しゅうまつ]、何[なに]かしましたか。',
    beforeIsJapanese:true,
    beforeSub:'Did you do anything over the weekend?',
    afterLabel:'Replying “nothing” (何[なに]も + Negative)',
    afterJa:'いいえ、==何[なに]も==し==ませんでした==。',
    afterSub:'No, I didn’t do anything.',
   },
   breakdownTitle:'Rule breakdown · Question Word + (に/へ) + も + NEGATIVE',
   tokens:[
    {ja:'==何[なに]も==',role:'“Nothing” (replaces を/が)',literal:'nothing',focus:true},
    {ja:'==だれも==',role:'“No one” (replaces が/を)',literal:'no one',focus:true},
    {ja:'==どこへも / どこにも==',role:'“Nowhere” (に/へ before も!)',literal:'nowhere',focus:true},
   ],
  },
  formation:{
   heading:'Question word + も always pairs with a negative predicate.',
   lead:'Watch the particle order on **どこ** (a classic JLPT N5 test point!): **どこ + に + も** (**どこにもありません** = “nowhere to be found”) and **どこ + へ + も** (**どこへも行[い]きませんでした** = “didn’t go anywhere”)—**に / へ** always come **before も**!',
   chainTitle:'Question word + (に/へ) + も + Negative',
   chainKind:'formula',
   steps:[
    {form:'==何[なに]も== / ==だれも== / ==どこ(へ/に)も==',label:'Total negative pronoun',focus:true},
    {form:'Negative predicate (required!)',label:'〜ません / 〜ませんでした / 〜ない',focus:true},
   ],
   workedParts:['日曜日[にちようび]は==どこへも==','==行[い]きませんでした==。'],
   workedTranslation:'I didn’t go anywhere on Sunday.',
   tables:[
    {
     heading:'Three core Question Word + も + Negative frames',
     headers:['Word','Example sentence','Meaning'],
     rows:[
      {cells:['==何[なに]も==','冷蔵庫[れいぞうこ]の中[なか]に==何[なに]もありません==。','There is nothing inside the fridge.'],jaCols:[0,1],badge:{text:'No が/を',tone:'mint'}},
      {cells:['==だれも==','教室[きょうしつ]には==だれもいません==でした。','There was no one in the classroom.'],jaCols:[0,1]},
      {cells:['==どこへも==','疲[つか]れましたから、==どこへも行[い]きたくないです==。','I’m tired, so I don’t want to go anywhere.'],jaCols:[0,1],badge:{text:'へ before も!',tone:'sand'}},
      {cells:['==どこにも==','かぎは==どこにもありません==でした。','The keys weren’t anywhere.'],jaCols:[0,1]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'昨日[きのう]、どこかへ行[い]きましたか。',translation:'Did you go anywhere yesterday?'},
    {speaker:'B',ja:'いいえ、==どこへも行[い]きませんでした==。ずっとうちにいました。',translation:'No, I didn’t go anywhere. I stayed home all day.'},
   ],
  },
  examples:{
   heading:'Natural for lazy days at home, empty rooms, and missing items.',
   lead:'Quick reading check: **何[なに]も** is always read **なにも** in standard Japanese (not なんも), and **だれも** is read **だれも**!',
   sentence:{
    label:'Sentence · An empty office',
    ja:'もう七時[しちじ]ですから、オフィスには==だれもいません==。',
    translation:'It’s already seven o’clock, so nobody is in the office.',
    note:'だれも replaces が straight before いません.',
   },
   dialogue:{
    label:'Dialogue · Skipping breakfast',
    turns:[
     {speaker:'A',ja:'今朝[けさ]、朝[あさ]ごはんを食[た]べましたか。',translation:'Did you eat breakfast this morning?'},
     {speaker:'B',ja:'いいえ、時間[じかん]がありませんでしたから、==何[なに]も食[た]べませんでした==。',translation:'No, I didn’t have time, so I didn’t eat anything.'},
    ],
    note:'何[なに]も replaces を straight before 食[た]べませんでした.',
   },
   reading:{
    label:'Short reading · A quiet rainy Sunday',
    ja:'昨日[きのう]は雨[あめ]でしたから、==どこへも行[い]きませんでした==。友達[ともだち]も来[き]ませんでしたから、==だれとも話[はな]しませんでした==。一日中[いちにちじゅう]、==何[なに]もしません==でした。でも、ゆっくり休[やす]めました。',
    translation:'It rained yesterday, so I didn’t go anywhere. No friends came over either, so I didn’t talk with anyone. All day long I did nothing. Still, I got a great rest.',
    note:'Notice だれとも (だれ + と + も = “with no one”)—と sits right BEFORE も too!',
   },
   comparison:{
    heading:'Particle order with も: Drop (が/を) vs Keep BEFORE も (に/へ/と/で)',
    leftLabel:'が・を → Dropped!',
    rightLabel:'に・へ・と → Placed BEFORE も!',
    rows:[
     {aspect:'Rule',left:'Plain **何[なに]も / だれも**',right:'**どこにも / どこへも / だれとも**'},
     {aspect:'Correct',left:'==何[なに]も==買[か]いませんでした。',right:'==どこへも==行[い]きませんでした。',ja:true},
     {aspect:'Wrong',left:'何[なに]をも買[か]いません (×)',right:'どこもへ行[い]きません (×)',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Never keep を or が with 何も / だれも',
     wrong:'何[なに]をも食[た]べませんでした。',
     right:'==何[なに]も==食[た]べませんでした。',
     reason:'も replaces **を** and **が** completely—write **何[なに]も** and **だれも** directly!',
    },
    {
     kind:'error',
     badge:'Place へ / に BEFORE も',
     wrong:'どこもへ行[い]きませんでした。',
     right:'==どこへも==行[い]きませんでした。',
     reason:'Direction/location particles (**へ, に, と**) always sit **before も** (**どこへも**, **どこにも**, **だれとも**).',
    },
   ],
  },
  writing:{
   heading:'Try writing two total-negative sentences with 何[なに]も, だれも, or どこへも.',
   prompt:'Write 2 sentences using Question Word + も + negative about a quiet day off or an empty place.',
   aids:[
    {ja:'何[なに]もしませんでした',meaning:'didn’t do anything'},
    {ja:'だれもいません',meaning:'nobody is here'},
    {ja:'どこへも行[い]きませんでした',meaning:'didn’t go anywhere'},
    {ja:'どこにもありません',meaning:'not anywhere'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Closes every sentence with a matching negative ending.',
    'Drops を/が on 何[なに]も/だれも and keeps へ/に/と right before も.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Nothing',value:'==何[なに]も== + Negative (no を/が!)',isJa:true},
    {key:'No one',value:'==だれも== + Negative (no が/を!)',isJa:true},
    {key:'Nowhere',value:'==どこへも== / ==どこにも== + Negative',isJa:true},
    {key:'With no one',value:'==だれとも== + Negative (と before も!)',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'**何[なに]も / だれも** replace を & が directly, while **へ / に / と** must sit **before も** (**どこへも**, never どこもへ), always ending in a **negative**!',
   reminder:{ja:'昨日[きのう]は==どこへも行[い]きませんでした==。',translation:'I didn’t go anywhere yesterday.'},
   relatedTitle:'Indefinite pronoun partners',
   related:[
    {ja:'何[なに]か / だれか / どこか',meaning:'something / someone / somewhere'},
    {ja:'全然[ぜんぜん]〜ない',meaning:'not at all'},
    {ja:'あまり〜ない',meaning:'not very / not often'},
   ],
  },
  practiceLead:'Match 何[なに]も / だれも / どこへも with negative predicates, dropping を/が and placing へ/に/と before も.',
 },

 G132:{
  id:'G132',
  strandLabel:'N5→N4 Bridge · Understanding Names (という)',
  meaning:{
   heading:'Understand and introduce unfamiliar names (“a place/dish called …”) with A という B.',
   lead:'Congratulations—you’ve reached the final JLPT N5 lesson! Around Japan you’ll constantly hear **“X という Y”** (“a Y called X”)—like **「たこ焼[や]き」という料理[りょうり]** (“a dish called takoyaki”). Speakers use it whenever naming something **the listener might not know yet**!',
   beforeAfter:{
    beforeLabel:'Bare name alone (if listener hasn’t heard of it)',
    beforeText:'「わらび餅[もち]」を食[た]べました。',
    beforeIsJapanese:true,
    beforeSub:'I ate “warabimochi”. (What’s that?)',
    afterLabel:'Add its category with A という B',
    afterJa:'「わらび餅[もち]」==という==お菓子[かし]を食[た]べました。',
    afterSub:'I ate a sweet called “warabimochi”.',
   },
   breakdownTitle:'Phrase breakdown · Name (A) + という (“called”) + Category (B)',
   tokens:[
    {ja:'「アリ」',role:'Specific name (A)',literal:'“Ari”'},
    {ja:'==という==',role:'“Called / named”',literal:'called',focus:true},
    {ja:'人[ひと]',role:'General category (B)',literal:'person',focus:true},
   ],
  },
  formation:{
   heading:'Place という between the name and its category.',
   lead:'**という** comes from **と + 言[い]う** (“to say/call”), though as a naming connector it is almost always written in **hiragana という**. Travel superpower: point at anything unfamiliar and ask **これは何[なん]という花[はな]ですか** (“What kind of flower is this called?”)!',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'Name (A)',label:'さくら / お好[この]み焼[や]き / 奈良[なら]'},
    {form:'==という==',label:'“Called / named”',focus:true},
    {form:'Category (B)',label:'店[みせ] / 料理[りょうり] / 町[まち]',focus:true},
   ],
   workedParts:['「さくら」','==という==','カフェで会[あ]いましょう。'],
   workedTranslation:'Let’s meet at a café called “Sakura”.',
   tables:[
    {
     heading:'Where you will spot A という B all across Japan',
     headers:['Context','Example sentence','Meaning'],
     rows:[
      {cells:['Shop / café','「みどり」==という==パン屋[や]へ行[い]きました。','I went to a bakery called “Midori”.'],jaCols:[1]},
      {cells:['New person','田中[たなか]==という==人[ひと]から電話[でんわ]がありました。','There was a phone call from someone named Tanaka.'],jaCols:[1],badge:{text:'Office',tone:'mint'}},
      {cells:['Asking a name','これは==何[なん]という==料理[りょうり]ですか。','What is this dish called?'],jaCols:[1],badge:{text:'Ask names!',tone:'sand'}},
      {cells:['Pets / movies','「モモ」==という==猫[ねこ]を飼[か]っています。','I have a cat named “Momo”.'],jaCols:[1]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'すみません、この花[はな]は==何[なん]という==花[はな]ですか。',translation:'Excuse me, what is this flower called?'},
    {speaker:'B',ja:'それは「あじさい」==という==花[はな]ですよ。',translation:'That’s a flower called “ajisai” (hydrangea)!'},
   ],
  },
  examples:{
   heading:'Receptive bridge to N4: unlocks reading passages, signs, and real-world conversations.',
   lead:'As your bridge lesson into N4, your core superpower here is **instant comprehension**: whenever you read or hear **A という B**, your brain immediately decodes “a B called A”!',
   sentence:{
    label:'Sentence · Introducing a local dish',
    ja:'大阪[おおさか]で「たこ焼[や]き」==という==料理[りょうり]を食[た]べました。',
    translation:'In Osaka I ate a dish called “takoyaki”.',
    note:'Classic frame: Name + という + Category.',
   },
   dialogue:{
    label:'Dialogue · Checking a station name',
    turns:[
     {speaker:'A',ja:'次[つぎ]の駅[えき]は==何[なん]という==駅[えき]ですか。',translation:'What is the next station called?'},
     {speaker:'B',ja:'「渋谷[しぶや]」==という==駅[えき]です。とてもにぎやかですよ。',translation:'It’s a station called “Shibuya”. Super lively!'},
    ],
    note:'何[なん]という + Category is indispensable when exploring Japan.',
   },
   reading:{
    label:'Short reading · A day trip in Japan',
    ja:'今日[きょう]、友達[ともだち]と「鎌倉[かまくら]」==という==町[まち]へ行[い]きました。海[うみ]の近[ちか]くで、「しらす丼[どん]」==という==おいしいご飯[はん]を食[た]べました。帰[かえ]りに「小町通[こまちどお]り」==という==道[みち]でお土産[みやげ]を買[か]いました。',
    translation:'Today I went with a friend to a town called “Kamakura”. Near the ocean, we ate a delicious bowl called “shirasu-don”. On the way back we bought souvenirs on a street called “Komachi-dori”.',
    note:'See how という weaves unfamiliar place and food names effortlessly into a travel story!',
   },
   comparison:{
    heading:'A という B (introducing a name) vs A の B (belonging / type)',
    leftLabel:'A という B',
    rightLabel:'A の B',
    rows:[
     {aspect:'Role',left:'Explains that **A is the name of B**',right:'Shows **possession, origin, or kind** of B'},
     {aspect:'Example',left:'「さくら」==という==店[みせ]',right:'日本[にほん]==の==店[みせ]',ja:true},
     {aspect:'Meaning',left:'A shop called “Sakura”',right:'A shop in/from Japan'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Keep Name first, Category second',
     wrong:'店[みせ]という「さくら」です。',
     right:'「さくら」==という==店[みせ]です。',
     reason:'Put the **specific name** before **という**, and the **general category** (店[みせ], 人[ひと], 料理[りょうり]) after it!',
    },
    {
     kind:'error',
     badge:'Read 何 as なん before という',
     wrong:'これは何[なに]という花[はな]ですか。',
     right:'これは==何[なん]という==花[はな]ですか。',
     reason:'Right before と, 何[なん] is always read **なん** → **何[なん]という** (“what is it called?”).',
    },
   ],
  },
  writing:{
   heading:'Try introducing two local foods or places with A という B!',
   prompt:'Write 2 sentences using Name + という + Category (about a hometown dish, city, or favorite café).',
   aids:[
    {ja:'〜という料理[りょうり]',meaning:'a dish called …'},
    {ja:'〜という町[まち]',meaning:'a town called …'},
    {ja:'〜という店[みせ]',meaning:'a shop/café called …'},
    {ja:'何[なん]という〜ですか',meaning:'what is this … called?'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Places the NAME before という and the CATEGORY after という.',
    'Uses 何[なん]という + Category if asking for a name.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pattern',value:'Name (A) + ==という== + Category (B)',isJa:true},
    {key:'Meaning',value:'“A B called A / named A”'},
    {key:'Ask name',value:'==何[なん]という== + Category ですか',isJa:true},
    {key:'Milestone',value:'Bridge from N5 → N4 (everywhere in reading!)'},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Always put **Name first → という → Category**, and read **何[なん]という** with **なん** (never なに)!',
   reminder:{ja:'大阪[おおさか]で「たこ焼[や]き」==という==料理[りょうり]を食[た]べました。',translation:'In Osaka I ate a dish called “takoyaki”.'},
   relatedTitle:'Stepping stones to JLPT N4',
   related:[
    {ja:'V る / V た + N',meaning:'noun-modifying clauses'},
    {ja:'普通形[ふつうけい] + と言[い]う',meaning:'quoting speech (N4 next step)'},
    {ja:'何[なに]か / どこか',meaning:'indefinite pronouns'},
   ],
  },
  practiceLead:'Recognize Name + という + Category to decode unfamiliar names smoothly and ask with 何[なん]という〜ですか.',
 },
};
