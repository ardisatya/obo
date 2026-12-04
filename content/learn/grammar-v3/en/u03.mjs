export default {
 G013:{
  id:'G013',
  strandLabel:'Time & Numbers · Telling Time',
  meaning:{
   heading:'Tell the exact hour and minute with the right readings.',
   lead:'To state the time, pair **number + 時[じ]** (hour) with **number + 分[ふん]** (minute, read ふん or ぷん). For “half past”, simply add **半[はん]** right after the hour.',
   beforeAfter:{
    beforeLabel:'Raw clock time',
    beforeText:'7 : 30',
    beforeIsJapanese:false,
    beforeSub:'7:30',
    afterLabel:'Read in Japanese',
    afterJa:'今[いま]、==七時[しちじ]半[はん]==です。',
    afterSub:'It is 7:30 right now.',
   },
   breakdownTitle:'Time order · AM/PM always comes first',
   tokens:[
    {ja:'午前[ごぜん] / 午後[ごご]',role:'Morning / Afternoon',literal:'AM / PM'},
    {ja:'==七時[しちじ]==',role:'Hour (watch reading)',literal:'7 o’clock',focus:true},
    {ja:'==三十分[さんじゅっぷん]==',role:'Minutes (or 半[はん])',literal:'30 minutes',focus:true},
   ],
  },
  formation:{
   heading:'Memorize the hours and minutes whose readings shift.',
   lead:'Most numbers take 時[じ] or 分[ふん] directly, but **three hours** (4, 7, 9) have special readings and **minutes ending in 1, 3, 4, 6, 8, 0** change to **ぷん**.',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'午前[ごぜん] / 午後[ごご]',label:'Optional (AM / PM)'},
    {form:'Number + ==時[じ]==',label:'Hour',focus:true},
    {form:'Number + ==分[ふん]== / 半[はん]',label:'Minutes / half past',focus:true},
   ],
   workedParts:['午後[ごご]','==四時[よじ]==','==十五分[じゅうごふん]==です。'],
   workedTranslation:'It is 4:15 p.m.',
   tables:[
    {
     heading:'Hours with special readings (4, 7, 9)',
     headers:['Hour','Correct reading','Avoid'],
     rows:[
      {cells:['4時[じ]','==四時[よじ]==','よんじ / しじ'],jaCols:[0,1,2],badge:{text:'Special',tone:'sand'}},
      {cells:['7時[じ]','==七時[しちじ]==','ななじ (less standard in tests)'],jaCols:[0,1]},
      {cells:['9時[じ]','==九時[くじ]==','きゅうじ'],jaCols:[0,1,2],badge:{text:'Special',tone:'sand'}},
     ],
    },
    {
     heading:'Minute readings: ふん vs ぷん',
     headers:['Group','Examples','Reading rule'],
     rows:[
      {cells:['2, 5, 7, 9 → ==ふん==','二分[にふん]・五分[ごふん]・九分[きゅうふん]','Stays ふん'],jaCols:[0,1]},
      {cells:['1, 3, 4, 6, 8, 10 → ==ぷん==','一分[いっぷん]・三分[さんぷん]・十分[じゅっぷん]','Shifts to ぷん (often with っ)'],jaCols:[0,1],badge:{text:'Shifts',tone:'mint'}},
      {cells:['30 min → ==半[はん]==','八時[はちじ]==半[はん]==','Most natural for :30'],jaCols:[0,1]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'すみません、今[いま]==何時[なんじ]==ですか。',translation:'Excuse me, what time is it now?'},
    {speaker:'B',ja:'午後[ごご]==四時[よじ]十分[じゅっぷん]==です。',translation:'It is 4:10 p.m.'},
   ],
  },
  examples:{
   heading:'Used every day when checking the clock and schedules.',
   lead:'Notice that **午前[ごぜん]** (a.m.) and **午後[ごご]** (p.m.) always sit **before** the hour—the reverse of English (“8 a.m.”).',
   sentence:{
    label:'Sentence · Current time',
    ja:'今[いま]、東京[とうきょう]は午前[ごぜん]==九時[くじ]十五分[じゅうごふん]==です。',
    translation:'Right now it is 9:15 a.m. in Tokyo.',
    note:'九時[くじ] is read くじ (never きゅうじ), and 15分[ふん] is じゅうごふん.',
   },
   dialogue:{
    label:'Dialogue · Time zones',
    turns:[
     {speaker:'A',ja:'今[いま]、ジャカルタは==何時[なんじ]==ですか。',translation:'What time is it in Jakarta right now?'},
     {speaker:'B',ja:'午前[ごぜん]==十時[じゅうじ]半[はん]==です。日本[にほん]より二時間[にじかん]遅[おそ]いです。',translation:'It is 10:30 a.m. Two hours behind Japan.'},
    ],
    note:'十時[じゅうじ]半[はん] is shorter and more natural than 十時[じゅうじ]三十分[さんじゅっぷん].',
   },
   reading:{
    label:'Short reading · Bus timetable',
    ja:'バスは午前[ごぜん]==八時[はちじ]五分[ごふん]==に出[で]ます。次[つぎ]のバスは==八時[はちじ]二十分[にじゅっぷん]==です。',
    translation:'The bus leaves at 8:05 a.m. The next bus is at 8:20.',
    note:'Compare 5分[ふん] (ごふん) with 20分[ぷん] (にじゅっぷん).',
   },
   comparison:{
    heading:'〜時[じ] (clock time) vs 〜時間[じかん] (duration)',
    leftLabel:'〜時[じ]',
    rightLabel:'〜時間[じかん]',
    rows:[
     {aspect:'Meaning',left:'**O’clock** (point on the clock)',right:'**Hours** (length of time)'},
     {aspect:'Example',left:'==三時[さんじ]==に会[あ]います。',right:'==三時間[さんじかん]==勉強[べんきょう]します。',ja:true},
     {aspect:'Translation',left:'We meet at 3 o’clock.',right:'I study for three hours.'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'4時 & 9時 readings',
     wrong:'よんじ / きゅうじ',
     right:'==よじ== / ==くじ==',
     reason:'4 o’clock is always **よじ** and 9 o’clock is always **くじ**.',
    },
    {
     kind:'boundary',
     badge:'午前 / 午後 goes first',
     wrong:'八時[はちじ]午前[ごぜん]です。',
     right:'==午前[ごぜん]八時[はちじ]==です。',
     reason:'午前[ごぜん] (a.m.) and 午後[ごご] (p.m.) must come **before** the hour.',
    },
   ],
  },
  writing:{
   heading:'Try stating the current time and your schedule.',
   prompt:'Write 2 sentences stating what time it is now (using 午前[ごぜん]/午後[ごご]) and what time you usually wake up or go to bed.',
   aids:[
    {ja:'今[いま]',meaning:'now'},
    {ja:'午前[ごぜん]・午後[ごご]',meaning:'a.m. / p.m.'},
    {ja:'〜時[じ]半[はん]',meaning:'half past …'},
    {ja:'〜分[ふん]',meaning:'… minutes'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    '午前[ごぜん]/午後[ごご] is placed before the hour, not after it.',
    'Special readings for 4時[じ] (よじ), 7時[じ] (しちじ), 9時[じ] (くじ), and ふん/ぷん are accurate.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Order',value:'午前[ごぜん]/午後[ごご] + ==〜時[じ]== + ==〜分[ふん]==',isJa:true},
    {key:'Special hours',value:'4時[じ]=よじ · 7時[じ]=しちじ · 9時[じ]=くじ'},
    {key:'ぷん minutes',value:'1, 3, 4, 6, 8, 10 (いっぷん, じゅっぷん)'},
    {key:'Ask the time',value:'今[いま]、==何時[なんじ]==ですか。',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Do not confuse **〜時[じ]** (o’clock) with **〜時間[じかん]** (duration of hours), and place **午前[ごぜん]/午後[ごご]** before the hour.',
   reminder:{ja:'今[いま]、午後[ごご]==四時[よじ]半[はん]==です。',translation:'It is 4:30 p.m. right now.'},
   relatedTitle:'Related time expressions',
   related:[
    {ja:'〜時間[じかん]',meaning:'duration (hours)'},
    {ja:'〜時[じ]に',meaning:'at … o’clock'},
    {ja:'〜時[じ]ごろ',meaning:'around … o’clock'},
   ],
  },
  practiceLead:'Watch the special readings (4時[じ]/7時[じ]/9時[じ]), distinguish ふん vs ぷん, and place 午前[ごぜん]/午後[ごご] before the hour.',
 },

 G014:{
  id:'G014',
  strandLabel:'Particles · Point in Time',
  meaning:{
   heading:'Pinpoint when an action happens with に.',
   lead:'The particle **に** works like **“at / on / in”** for specific points in time—hours, dates, months, and days. The shortcut: **numbered calendar/clock times take に**, while relative words like “today” or “tomorrow” **do not**.',
   beforeAfter:{
    beforeLabel:'Action without a specific time',
    beforeText:'毎朝[まいあさ]、起[お]きます。',
    beforeIsJapanese:true,
    beforeSub:'Every morning I wake up. (At what time?)',
    afterLabel:'Pinpoint the time with に',
    afterJa:'毎朝[まいあさ]、六時[ろくじ]==に==起[お]きます。',
    afterSub:'Every morning I wake up at six o’clock.',
   },
   breakdownTitle:'Sentence breakdown · に attaches right after the specific time',
   tokens:[
    {ja:'毎朝[まいあさ]、',role:'Relative time (no に)',literal:'every morning'},
    {ja:'六時[ろくじ]==に==',role:'Specific time point',literal:'at 6 o’clock',focus:true},
    {ja:'起[お]きます',role:'Action',literal:'wake up'},
   ],
  },
  formation:{
   heading:'Use に with fixed points in time, drop に with relative words.',
   lead:'Easy test: if you can point to a **number** on a clock or calendar (7 o’clock, July 10th), add **に**. If the word shifts depending on today (今日[きょう], 明日[あした], 毎日[まいにち]), **leave に out**.',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'Specific time (hour / date)',label:'When it happens'},
    {form:'==に==',label:'Time-point particle',focus:true},
    {form:'Action (V)',label:'What you do'},
   ],
   workedParts:['七月[しちがつ]十日[とおか]','==に==','日本[にほん]へ来[き]ました。'],
   workedTranslation:'I came to Japan on July 10th.',
   tables:[
    {
     heading:'When to include に vs leave it out',
     headers:['Time category','Use に?','Example sentence'],
     rows:[
      {cells:['Hours, dates, months, years','**Required に**','七時[しちじ]==に==起[お]きます。'],jaCols:[2],badge:{text:'Fixed time',tone:'mint'}},
      {cells:['Days of the week (月曜日[げつようび])','**Optional** (very common)','日曜日[にちようび]==に==映画[えいが]を見[み]ます。'],jaCols:[2]},
      {cells:['今日[きょう]・明日[あした]・昨日[きのう]・毎日[まいにち]','**No に**','明日[あした]、学校[がっこう]へ行[い]きます。'],jaCols:[0,2],badge:{text:'Relative time',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'何時[なんじ]==に==寝[ね]ますか。',translation:'What time do you go to bed?'},
    {speaker:'B',ja:'十一時[じゅういちじ]半[はん]==に==寝[ね]ます。',translation:'I go to bed at 11:30.'},
   ],
  },
  examples:{
   heading:'The backbone of daily routines and appointments.',
   lead:'You can combine a relative time word (no に) and a specific clock time (with に) in the same sentence: 明日[あした]、九時[くじ]==に==.',
   sentence:{
    label:'Sentence · Setting a meeting time',
    ja:'明日[あした]、午後[ごご]三時[さんじ]==に==駅[えき]で会[あ]いましょう。',
    translation:'Let’s meet at the station tomorrow at 3 p.m.',
    note:'明日[あした] takes no に, while 午後[ごご]三時[さんじ] requires に.',
   },
   dialogue:{
    label:'Dialogue · Morning routine',
    turns:[
     {speaker:'A',ja:'毎朝[まいあさ]、何時[なんじ]==に==家[いえ]を出[で]ますか。',translation:'What time do you leave home every morning?'},
     {speaker:'B',ja:'八時[はちじ]==に==出[で]ます。',translation:'I leave at eight.'},
    ],
    note:'Because 何時[なんじ] asks for an exact clock time, it takes に (何時[なんじ]に).',
   },
   reading:{
    label:'Short reading · Weekday vs weekend',
    ja:'私[わたし]は平日[へいじつ]、六時[ろくじ]==に==起[お]きます。でも、日曜日[にちようび]は九時[くじ]==に==起[お]きます。来週[らいしゅう]、友達[ともだち]と京都[きょうと]へ行[い]きます。',
    translation:'On weekdays I get up at six. On Sundays, however, I get up at nine. Next week I am going to Kyoto with a friend.',
    note:'Notice 六時[ろくじ]に and 九時[くじ]に take に, whereas 来週[らいしゅう] (“next week”) stands without に.',
   },
   comparison:{
    heading:'Time with に vs Time without に',
    leftLabel:'Takes に',
    rightLabel:'No に (relative words)',
    rows:[
     {aspect:'Type',left:'**Numbered** clock/calendar times & weekdays',right:'**Relative** to today or recurring words'},
     {aspect:'Examples',left:'八時[はちじ]==に== · 三月[さんがつ]==に==',right:'今日[きょう] · 明日[あした] · 毎日[まいにち] · 来週[らいしゅう]',ja:true},
     {aspect:'Question word',left:'何時[なんじ]==に== · 何曜日[なんようび]==に==',right:'いつ (never いつに)',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'No に after 今日 / 明日',
     wrong:'明日[あした]に映画[えいが]を見[み]ます。',
     right:'==明日[あした]==、映画[えいが]を見[み]ます。',
     reason:'Relative words like 明日[あした], 今日[きょう], 昨日[きのう], and 毎日[まいにち] never take に.',
    },
    {
     kind:'boundary',
     badge:'No に after いつ',
     wrong:'いつに日本[にほん]へ来[き]ましたか。',
     right:'==いつ==日本[にほん]へ来[き]ましたか。',
     reason:'いつ (“when”) never takes に—unlike 何時[なんじ]==に== which asks for a specific clock time.',
    },
   ],
  },
  writing:{
   heading:'Try describing your daily schedule.',
   prompt:'Write 2 sentences about when you wake up or study, combining one relative word (like 毎朝[まいあさ] or 明日[あした]) with a clock time using に.',
   aids:[
    {ja:'毎朝[まいあさ]',meaning:'every morning'},
    {ja:'〜時[じ]に',meaning:'at … o’clock'},
    {ja:'起[お]きます',meaning:'wake up'},
    {ja:'勉強[べんきょう]します',meaning:'study'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Specific hours or dates include the particle に.',
    'Relative time words (今日[きょう], 明日[あした], 毎朝[まいあさ], いつ) have no に.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Requires に',value:'Hours, dates, months, years (六時[ろくじ]==に==)',isJa:true},
    {key:'Optional',value:'Days of week (日曜日[にちようび]==に==)',isJa:true},
    {key:'No に',value:'今日[きょう]・明日[あした]・毎日[まいにち]・今[いま]・いつ',isJa:true},
    {key:'Ask clock time',value:'何時[なんじ]==に== 〜ますか',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Never attach **に** to relative time words (**今日[きょう], 明日[あした], 毎日[まいにち], いつ**) or durations (**三時間[さんじかん]**).',
   reminder:{ja:'毎朝[まいあさ]、六時[ろくじ]==に==起[お]きます。',translation:'Every morning I wake up at six.'},
   relatedTitle:'Other time particles',
   related:[
    {ja:'〜から',meaning:'starting from …'},
    {ja:'〜まで',meaning:'until …'},
    {ja:'〜ごろ',meaning:'around … o’clock'},
   ],
  },
  practiceLead:'Check whether the time expression is specific (needs に) or relative (今日[きょう]・明日[あした]・毎日[まいにち]・いつ → no に).',
 },

 G015:{
  id:'G015',
  strandLabel:'Particles · Time Boundaries',
  meaning:{
   heading:'Mark when an event or schedule starts with から.',
   lead:'Placed right after a time word, **から** means **“from / starting at …”**. Use it for store opening times, class start times, or the day something begins.',
   beforeAfter:{
    beforeLabel:'Plain time statement',
    beforeText:'授業[じゅぎょう]は九時[くじ]です。',
    beforeIsJapanese:true,
    beforeSub:'Class is 9 o’clock. (Start or end isn’t explicit)',
    afterLabel:'Mark the starting point with から',
    afterJa:'授業[じゅぎょう]は九時[くじ]==から==です。',
    afterSub:'Class starts from nine o’clock.',
   },
   breakdownTitle:'Sentence breakdown · から attaches directly to the start time',
   tokens:[
    {ja:'授業[じゅぎょう]は',role:'Event / topic',literal:'class'},
    {ja:'九時[くじ]==から==',role:'Starting point',literal:'from 9 o’clock',focus:true},
    {ja:'です',role:'Polite ending',literal:'is'},
   ],
  },
  formation:{
   heading:'Attach から straight after the starting time.',
   lead:'Do not put に before から. Follow **Time + から** either with **です** or with a verb such as 始[はじ]まります (starts) or 働[はたら]きます (work).',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'Start time',label:'Hour / day / month'},
    {form:'==から==',label:'From / starting at',focus:true},
    {form:'です / V ます',label:'Predicate'},
   ],
   workedParts:['会議[かいぎ]は二時[にじ]','==から==','始[はじ]まります。'],
   workedTranslation:'The meeting starts from two o’clock.',
   tables:[
    {
     heading:'Starting times with から',
     headers:['Time type','Example','Meaning'],
     rows:[
      {cells:['Hour','銀行[ぎんこう]は九時[くじ]==から==です。','The bank opens from 9 o’clock.'],jaCols:[1]},
      {cells:['Day','休[やす]みは土曜日[どようび]==から==です。','The holiday starts from Saturday.'],jaCols:[1]},
      {cells:['Month','新学期[しんがっき]は四月[しがつ]==から==です。','The new term starts from April.'],jaCols:[1]},
      {cells:['Relative','今日[きょう]==から==日本語[にほんご]を勉強[べんきょう]します。','Starting today, I’ll study Japanese.'],jaCols:[1],badge:{text:'Allowed!',tone:'mint'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'映画[えいが]は何時[なんじ]==から==ですか。',translation:'What time does the movie start?'},
    {speaker:'B',ja:'七時[しちじ]半[はん]==から==です。',translation:'From 7:30.'},
   ],
  },
  examples:{
   heading:'Handy for opening hours, start times, and fresh habits.',
   lead:'Unlike に, **から** works smoothly with relative time words too—like **今日[きょう]から** (“starting today”) or **来週[らいしゅう]から** (“starting next week”).',
   sentence:{
    label:'Sentence · Opening hours',
    ja:'このカフェは朝[あさ]七時[しちじ]==から==開[あ]いています。',
    translation:'This café is open from 7 a.m.',
    note:'から clearly marks when service begins.',
   },
   dialogue:{
    label:'Dialogue · Confirming a start day',
    turns:[
     {speaker:'A',ja:'テストは来週[らいしゅう]の月曜日[げつようび]==から==ですか。',translation:'Do exams start next Monday?'},
     {speaker:'B',ja:'はい、月曜日[げつようび]==から==です。',translation:'Yes, starting Monday.'},
    ],
    note:'何時[なんじ]から (“from what time?”) and いつから (“from when?”) are super quick ways to check start times.',
   },
   reading:{
    label:'Short reading · New routine',
    ja:'今日[きょう]==から==毎日[まいにち]三十分[さんじゅっぷん]走[はし]ります。仕事[しごと]は九時[くじ]==から==ですから、朝[あさ]七時[しちじ]に公園[こうえん]へ行[い]きます。',
    translation:'Starting today, I will run 30 minutes every day. Since work starts at nine, I will go to the park at seven in the morning.',
    note:'Notice both 今日[きょう]から (“starting today”) and 九時[くじ]から (“from 9 o’clock”) work cleanly.',
   },
   comparison:{
    heading:'〜に (at) vs 〜から (starting from)',
    leftLabel:'Time + に',
    rightLabel:'Time + から',
    rows:[
     {aspect:'Focus',left:'Pinpoints an **exact moment**',right:'Marks the **start** of something that continues'},
     {aspect:'With 今日[きょう] / 明日[あした]',left:'**Not allowed** (never 今日[きょう]に)',right:'**Allowed** (今日[きょう]==から== / 明日[あした]==から==)'},
     {aspect:'Example',left:'九時[くじ]==に==来[き]ます。',right:'九時[くじ]==から==働[はたら]きます。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Do not double にから',
     wrong:'九時[くじ]にから仕事[しごと]です。',
     right:'九時[くじ]==から==仕事[しごと]です。',
     reason:'から attaches straight to the time word—never add に before it.',
    },
    {
     kind:'boundary',
     badge:'から (from) vs から (because)',
     wrong:'九時[くじ]ですから始[はじ]まります。',
     right:'九時[くじ]==から==始[はじ]まります。',
     reason:'Right after a time noun, から means “from”; placing it after です changes the meaning to “because”.',
    },
   ],
  },
  writing:{
   heading:'Try writing about when something starts.',
   prompt:'Write 2 sentences with から: one about when class or work starts, and one about a habit you are starting today or tomorrow.',
   aids:[
    {ja:'九時[くじ]から',meaning:'from 9 o’clock'},
    {ja:'今日[きょう]から',meaning:'starting today'},
    {ja:'始[はじ]まります',meaning:'begins'},
    {ja:'働[はたら]きます',meaning:'work'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'から attaches directly after the time word with no に.',
    'Relative time words like 今日[きょう]から or 明日[あした]から work naturally.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pattern',value:'Time + ==から== + です / V',isJa:true},
    {key:'Meaning',value:'“From / starting at …”'},
    {key:'Question',value:'何時[なんじ]==から== / いつ==から==',isJa:true},
    {key:'Relative time',value:'今日[きょう]==から== / 来週[らいしゅう]==から== (OK)',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Never insert **に** before から (**九時[くじ]から**, never 九時[くじ]にから).',
   reminder:{ja:'授業[じゅぎょう]は九時[くじ]==から==です。',translation:'Class starts from nine o’clock.'},
   relatedTitle:'Related boundary particles',
   related:[
    {ja:'〜まで',meaning:'until …'},
    {ja:'〜から〜まで',meaning:'from … to …'},
    {ja:'〜に',meaning:'at (exact time)'},
   ],
  },
  practiceLead:'Attach から straight to the starting time without に, and distinguish “starting from” from a single point in time.',
 },

 G016:{
  id:'G016',
  strandLabel:'Particles · Time Boundaries',
  meaning:{
   heading:'Mark how long an action continues with まで (“until”).',
   lead:'The particle **まで** means **“until / up to …”**. Use it whenever an action or state keeps going continuously right up to a closing time or end date.',
   beforeAfter:{
    beforeLabel:'No end time mentioned',
    beforeText:'毎日[まいにち]、勉強[べんきょう]します。',
    beforeIsJapanese:true,
    beforeSub:'Every day I study. (Until when?)',
    afterLabel:'Add the end point with まで',
    afterJa:'毎日[まいにち]、十時[じゅうじ]==まで==勉強[べんきょう]します。',
    afterSub:'Every day I study until ten o’clock.',
   },
   breakdownTitle:'Sentence breakdown · action runs continuously up to まで',
   tokens:[
    {ja:'毎日[まいにち]、',role:'Frequency',literal:'every day'},
    {ja:'十時[じゅうじ]==まで==',role:'End boundary',literal:'until 10 o’clock',focus:true},
    {ja:'勉強[べんきょう]します',role:'Continuous action',literal:'study'},
   ],
  },
  formation:{
   heading:'Attach まで straight after the ending time.',
   lead:'Just like から, **まで never takes に before it**, and it works smoothly with hours, days, and relative words like **明日[あした]まで** (“until tomorrow”).',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'Ending time',label:'Hour / day / month'},
    {form:'==まで==',label:'Until / up to',focus:true},
    {form:'です / V ます',label:'Predicate'},
   ],
   workedParts:['図書館[としょかん]は八時[はちじ]','==まで==','です。'],
   workedTranslation:'The library is open until eight o’clock.',
   tables:[
    {
     heading:'End boundaries using まで',
     headers:['Time type','Example','Meaning'],
     rows:[
      {cells:['Closing time','スーパーは十一時[じゅういちじ]==まで==です。','The supermarket is open until 11.'],jaCols:[1]},
      {cells:['Ongoing state','五時[ごじ]==まで==会社[かいしゃ]にいます。','I will be at the office until 5.'],jaCols:[1]},
      {cells:['End date','セールは日曜日[にちようび]==まで==です。','The sale runs until Sunday.'],jaCols:[1]},
      {cells:['Asking “until when”','何時[なんじ]==まで==働[はたら]きますか。','Until what time do you work?'],jaCols:[1],badge:{text:'Question',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'郵便局[ゆうびんきょく]は何時[なんじ]==まで==ですか。',translation:'Until what time is the post office open?'},
    {speaker:'B',ja:'午後[ごご]五時[ごじ]==まで==です。',translation:'Until 5 p.m.'},
   ],
  },
  examples:{
   heading:'Ideal for closing hours and continuous activities.',
   lead:'Picture an unbroken line running up to the endpoint **まで**—waiting, staying, studying, or business hours.',
   sentence:{
    label:'Sentence · Business hours',
    ja:'銀行[ぎんこう]は午後[ごご]三時[さんじ]==まで==です。',
    translation:'The bank is open until 3 p.m.',
    note:'Clean and concise: Time + までです needs no extra verb for “is open”.',
   },
   dialogue:{
    label:'Dialogue · Waiting for someone',
    turns:[
     {speaker:'A',ja:'ここで何時[なんじ]==まで==待[ま]ちますか。',translation:'Until what time shall we wait here?'},
     {speaker:'B',ja:'六時[ろくじ]==まで==待[ま]ちましょう。',translation:'Let’s wait until six.'},
    ],
    note:'Waiting (待[ま]ちます) continues uninterrupted until six, making まで the exact fit.',
   },
   reading:{
    label:'Short reading · Summer break',
    ja:'夏休[なつやす]みは八月[はちがつ]三十一日[さんじゅういちにち]==まで==です。それ==まで==に宿題[しゅくだい]をぜんぶ終[お]わらせたいです。',
    translation:'Summer vacation lasts until August 31st. I want to finish all my homework by then.',
    note:'Notice the contrast: まで (continues until) vs までに (deadline: by / before).',
   },
   comparison:{
    heading:'〜まで (“until”) vs 〜までに (“by” deadline)',
    leftLabel:'〜まで',
    rightLabel:'〜までに',
    rows:[
     {aspect:'Meaning',left:'Action **continues** right up to that time',right:'Action is completed **at or before** that deadline'},
     {aspect:'Example',left:'五時[ごじ]==まで==オフィスにいます。',right:'五時[ごじ]==までに==レポートを出[だ]します。',ja:true},
     {aspect:'Translation',left:'I stay in the office until 5.',right:'I submit the report by 5.'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Deadlines need までに',
     wrong:'金曜日[きんようび]までレポートを出[だ]します。',
     right:'金曜日[きんようび]==までに==出[だ]します。',
     reason:'Submitting a report is a one-time deadline action—use **までに**. Reserve **まで** for continuous actions like staying, working, or waiting.',
    },
    {
     kind:'error',
     badge:'Do not double にまで',
     wrong:'五時[ごじ]にまで働[はたら]きます。',
     right:'五時[ごじ]==まで==働[はたら]きます。',
     reason:'まで attaches directly to the time expression without に in front.',
    },
   ],
  },
  writing:{
   heading:'Try stating when an activity runs until.',
   prompt:'Write 2 sentences with まで about a place’s closing time or until what hour you work or study.',
   aids:[
    {ja:'〜時[じ]まで',meaning:'until … o’clock'},
    {ja:'図書館[としょかん]',meaning:'library'},
    {ja:'勉強[べんきょう]します',meaning:'study'},
    {ja:'待[ま]ちます',meaning:'wait'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'まで attaches directly to the end time without に.',
    'Used for continuous states or opening hours (not one-off deadlines).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pattern',value:'Time + ==まで== + です / V',isJa:true},
    {key:'Meaning',value:'“Until / up to …” (continuous)'},
    {key:'Question',value:'何時[なんじ]==まで== / いつ==まで==',isJa:true},
    {key:'Deadline',value:'Use ==までに== for “by a deadline”',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Use **まで** for continuous states (waiting, staying, open hours) and **までに** for one-time deadlines (submitting, returning).',
   reminder:{ja:'毎日[まいにち]、十時[じゅうじ]==まで==勉強[べんきょう]します。',translation:'Every day I study until ten o’clock.'},
   relatedTitle:'Related boundary particles',
   related:[
    {ja:'〜から',meaning:'starting from …'},
    {ja:'〜から〜まで',meaning:'from … to …'},
    {ja:'〜までに',meaning:'by (deadline)'},
   ],
  },
  practiceLead:'Attach まで directly without に, and verify that the sentence describes a continuous span rather than a deadline.',
 },

 G017:{
  id:'G017',
  strandLabel:'Particles · Time Span',
  meaning:{
   heading:'State a full time range: “from … to …”.',
   lead:'Combine **から** (start) and **まで** (end) into **A から B まで** to describe work hours, shop schedules, or vacation dates in one smooth phrase.',
   beforeAfter:{
    beforeLabel:'Split into two sentences',
    beforeText:'仕事[しごと]は九時[くじ]からです。五時[ごじ]までです。',
    beforeIsJapanese:true,
    beforeSub:'Work starts at nine. It goes until five.',
    afterLabel:'Combine into one span',
    afterJa:'仕事[しごと]は九時[くじ]==から==五時[ごじ]==まで==です。',
    afterSub:'Work is from nine to five.',
   },
   breakdownTitle:'Sentence breakdown · start and end linked directly',
   tokens:[
    {ja:'仕事[しごと]は',role:'Schedule topic',literal:'work'},
    {ja:'九時[くじ]==から==',role:'Start point',literal:'from 9',focus:true},
    {ja:'五時[ごじ]==まで==',role:'End point',literal:'to 5',focus:true},
    {ja:'です',role:'Polite ending',literal:'is'},
   ],
  },
  formation:{
   heading:'Place A から B まで back to back with nothing in between.',
   lead:'Keep both ends in the same time unit (hour to hour, day to day, month to month). Close directly with **です** or a verb.',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'Time A + ==から==',label:'Start of span',focus:true},
    {form:'Time B + ==まで==',label:'End of span',focus:true},
    {form:'です / V ます',label:'Predicate'},
   ],
   workedParts:['月曜日[げつようび]==から==','金曜日[きんようび]==まで==','働[はたら]きます。'],
   workedTranslation:'I work from Monday to Friday.',
   tables:[
    {
     heading:'Time spans across hours, days, and months',
     headers:['Scale','Example sentence','Meaning'],
     rows:[
      {cells:['Hours','昼休[ひるやす]みは十二時[じゅうにじ]==から==一時[いちじ]==まで==です。','Lunch break is from 12 to 1.'],jaCols:[1]},
      {cells:['Days','月曜日[げつようび]==から==金曜日[きんようび]==まで==学校[がっこう]へ行[い]きます。','I go to school from Monday to Friday.'],jaCols:[1]},
      {cells:['Months','冬休[ふゆやす]みは十二月[じゅうにがつ]==から==一月[いちがつ]==まで==です。','Winter break is from December to January.'],jaCols:[1]},
      {cells:['Question','銀行[ぎんこう]は何時[なんじ]==から==何時[なんじ]==まで==ですか。','What hours is the bank open?'],jaCols:[1],badge:{text:'Question',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'デパートは何時[なんじ]==から==何時[なんじ]==まで==ですか。',translation:'What are the department store’s hours?'},
    {speaker:'B',ja:'十時[じゅうじ]==から==八時[はちじ]==まで==です。',translation:'From ten to eight.'},
   ],
  },
  examples:{
   heading:'The go-to frame for opening hours and weekly schedules.',
   lead:'Memorize the golden question **何時[なんじ]から何時[なんじ]までですか**—it works for every shop, museum, clinic, and office in Japan.',
   sentence:{
    label:'Sentence · Work hours',
    ja:'私[わたし]は朝[あさ]九時[くじ]==から==夕方[ゆうがた]六時[ろくじ]==まで==働[はたら]きます。',
    translation:'I work from 9 in the morning until 6 in the evening.',
    note:'Adding 朝[あさ] / 夕方[ゆうがた] or 午前[ごぜん] / 午後[ごご] makes the range unmistakable.',
   },
   dialogue:{
    label:'Dialogue · Checking clinic days',
    turns:[
     {speaker:'A',ja:'病院[びょういん]は何曜日[なんようび]==から==何曜日[なんようび]==まで==ですか。',translation:'Which days is the hospital open?'},
     {speaker:'B',ja:'月曜日[げつようび]==から==土曜日[どようび]==まで==です。日曜日[にちようび]は休[やす]みです。',translation:'From Monday to Saturday. It is closed on Sunday.'},
    ],
    note:'Match the question word to the unit: 何時[なんじ] (hours), 何曜日[なんようび] (days), 何月[なんがつ] (months).',
   },
   reading:{
    label:'Short reading · Café sign',
    ja:'このカフェは午前[ごぜん]八時[はちじ]==から==午後[ごご]九時[くじ]==まで==です。ランチは十一時[じゅういちじ]半[はん]==から==二時[にじ]==まで==です。火曜日[かようび]は休[やす]みです。',
    translation:'This café is open from 8 a.m. to 9 p.m. Lunch is served from 11:30 to 2. Closed on Tuesdays.',
    note:'Store signs across Japan almost always use this exact 〜から〜まで pattern.',
   },
   comparison:{
    heading:'Full span (から…まで) vs one-sided boundary',
    leftLabel:'A から B まで (full span)',
    rightLabel:'A から / B まで (one side)',
    rows:[
     {aspect:'Role',left:'Gives the **complete range** start to finish',right:'Mentions only the **start** or only the **end**'},
     {aspect:'Example',left:'九時[くじ]==から==五時[ごじ]==まで==です。',right:'九時[くじ]==から==です。 / 五時[ごじ]==まで==です。',ja:true},
     {aspect:'Order',left:'**Always から first, then まで**',right:'Stands alone as needed'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Reversed order',
     wrong:'五時[ごじ]まで九時[くじ]から働[はたら]きます。',
     right:'九時[くじ]==から==五時[ごじ]==まで==働[はたら]きます。',
     reason:'Japanese always states the starting point (**から**) first, followed by the ending point (**まで**).',
    },
    {
     kind:'boundary',
     badge:'Do not insert と between them',
     wrong:'九時[くじ]からと五時[ごじ]までです。',
     right:'九時[くじ]==から==五時[ごじ]==まで==です。',
     reason:'Connect A から B まで directly with no と or extra particle in the middle.',
    },
   ],
  },
  writing:{
   heading:'Try writing your own work or study schedule.',
   prompt:'Write 2 sentences using 〜から〜まで to state your daily hours and which days of the week you work or study.',
   aids:[
    {ja:'〜時[じ]から〜時[じ]まで',meaning:'from … to … o’clock'},
    {ja:'月曜日[げつようび]から金曜日[きんようび]まで',meaning:'Monday to Friday'},
    {ja:'働[はたら]きます',meaning:'work'},
    {ja:'勉強[べんきょう]します',meaning:'study'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Follows the exact order A から then B まで with no extra particles between them.',
    'Both endpoints use matching time units.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pattern',value:'A ==から== B ==まで== + です / V',isJa:true},
    {key:'Ask hours',value:'何時[なんじ]==から==何時[なんじ]==まで==ですか',isJa:true},
    {key:'Ask days',value:'何曜日[なんようび]==から==何曜日[なんようび]==まで==',isJa:true},
    {key:'Order',value:'Always start (から) → end (まで)'},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Never reverse the order into まで…から, and never drop **と** or **に** in between.',
   reminder:{ja:'仕事[しごと]は九時[くじ]==から==五時[ごじ]==まで==です。',translation:'Work is from nine to five.'},
   relatedTitle:'Related span patterns',
   related:[
    {ja:'場所[ばしょ]から場所[ばしょ]まで',meaning:'distance from A to B'},
    {ja:'〜から',meaning:'starting from …'},
    {ja:'〜まで',meaning:'until …'},
   ],
  },
  practiceLead:'Keep the order から followed by まで with no extra particle in between and matching time units.',
 },

 G018:{
  id:'G018',
  strandLabel:'Time & Numbers · Approximation',
  meaning:{
   heading:'Separate “around” for clock times (ごろ) from amounts/durations (ぐらい).',
   lead:'English uses “around / about” for both, but Japanese splits them cleanly: use **ごろ** for **points in time** (hours, dates, months), and **ぐらい** for **durations or quantities**.',
   beforeAfter:{
    beforeLabel:'Exact clock time',
    beforeText:'七時[しちじ]に起[お]きます。',
    beforeIsJapanese:true,
    beforeSub:'I wake up at 7 o’clock sharp.',
    afterLabel:'Approximate point in time (ごろ)',
    afterJa:'七時[しちじ]==ごろ==起[お]きます。',
    afterSub:'I wake up around 7 o’clock.',
   },
   breakdownTitle:'Quick split · point on a clock vs amount or length',
   tokens:[
    {ja:'七時[しちじ]==ごろ==',role:'Point in time (o’clock)',literal:'around 7:00',focus:true},
    {ja:'二時間[にじかん]==ぐらい==',role:'Duration (length)',literal:'about 2 hours',focus:true},
    {ja:'三千円[さんぜんえん]==ぐらい==',role:'Quantity / price',literal:'about 3,000 yen'},
   ],
  },
  formation:{
   heading:'Ask yourself: “when?” (ごろ) or “how long / how many?” (ぐらい).',
   lead:'After **〜ごろ**, you can drop **に** (leaving it out sounds more natural). **〜ぐらい** (or **くらい**) attaches directly to any duration, count, or price.',
   chainTitle:'Pattern comparison & aligned example',
   chainKind:'compare',
   steps:[
    {form:'Point in time + ==ごろ==',label:'When (hour/date)',focus:true},
    {form:'Duration / Quantity + ==ぐらい==',label:'How long / how much',focus:true},
   ],
   workedParts:['八時[はちじ]==ごろ==出[で]て、','三十分[さんじゅっぷん]==ぐらい==歩[ある]きます。'],
   workedTranslation:'I leave around eight and walk for about thirty minutes.',
   tables:[
    {
     heading:'When to pick ごろ vs ぐらい',
     headers:['What you approximate','Use','Example','Meaning'],
     rows:[
      {cells:['Clock time / month / year','==ごろ==','七時[しちじ]==ごろ== / 四月[しがつ]==ごろ==','around 7 / around April'],jaCols:[1,2],badge:{text:'Point',tone:'mint'}},
      {cells:['Length of time','==ぐらい==','二時間[にじかん]==ぐらい== / 三日[みっか]==ぐらい==','about 2 hours / about 3 days'],jaCols:[1,2],badge:{text:'Duration',tone:'sand'}},
      {cells:['Count / price / people','==ぐらい==','十人[じゅうにん]==ぐらい== / 千円[せんえん]==ぐらい==','about 10 people / about 1,000 yen'],jaCols:[1,2]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'うちから駅[えき]までどの==ぐらい==かかりますか。',translation:'About how long does it take from your house to the station?'},
    {speaker:'B',ja:'歩[ある]いて十五分[じゅうごふん]==ぐらい==です。',translation:'About 15 minutes on foot.'},
   ],
  },
  examples:{
   heading:'Both often appear together in the same sentence.',
   lead:'In one breath, **ごろ** tells your listener roughly when you start, and **ぐらい** tells them roughly how long it lasts.',
   sentence:{
    label:'Sentence · Point in time + duration',
    ja:'毎晩[まいばん]、八時[はちじ]==ごろ==から二時間[にじかん]==ぐらい==勉強[べんきょう]します。',
    translation:'Every night I study from around eight for about two hours.',
    note:'Notice 八時[はちじ]ごろ (clock point) paired cleanly with 二時間[にじかん]ぐらい (duration).',
   },
   dialogue:{
    label:'Dialogue · Estimating arrival',
    turns:[
     {speaker:'A',ja:'何時[なんじ]==ごろ==着[つ]きますか。',translation:'Around what time will you arrive?'},
     {speaker:'B',ja:'三時[さんじ]==ごろ==着[つ]きます。バスで四十分[よんじゅっぷん]==ぐらい==かかります。',translation:'I’ll arrive around three. The bus takes about 40 minutes.'},
    ],
    note:'何時[なんじ]ごろ asks “around what time?”, whereas どのぐらい asks “about how long / how much?”.',
   },
   reading:{
    label:'Short reading · Weekend shopping',
    ja:'昨日[きのう]、午後[ごご]二時[にじ]==ごろ==スーパーへ行[い]きました。一時間[いちじかん]==ぐらい==買[か]い物[もの]をしました。全部[ぜんぶ]で三千円[さんぜんえん]==ぐらい==でした。',
    translation:'Yesterday I went to the supermarket around 2 p.m. I shopped for about an hour. In total it was around 3,000 yen.',
    note:'One point in time (二時[にじ]ごろ) alongside two quantities/durations (一時間[いちじかん]ぐらい, 三千円[さんぜんえん]ぐらい).',
   },
   comparison:{
    heading:'ごろ vs ぐらい (くらい)',
    leftLabel:'〜ごろ',
    rightLabel:'〜ぐらい (くらい)',
    rows:[
     {aspect:'Used for',left:'**Points in time** (hours, dates, months, years)',right:'**Durations & quantities** (hours long, people, yen)'},
     {aspect:'Question word',left:'何時[なんじ]==ごろ== (around what time)',right:'どの==ぐらい== (about how long/much)',ja:true},
     {aspect:'Example',left:'十時[じゅうじ]==ごろ==寝[ね]ます。',right:'七時間[しちじかん]==ぐらい==寝[ね]ます。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Wrong on durations',
     wrong:'二時間[にじかん]ごろ勉強[べんきょう]します。',
     right:'二時間[にじかん]==ぐらい==勉強[べんきょう]します。',
     reason:'二時間[にじかん] is a duration (two hours long), not a clock point—it must take **ぐらい**.',
    },
    {
     kind:'error',
     badge:'Wrong on clock times',
     wrong:'七時[しちじ]ぐらい起[お]きます。',
     right:'七時[しちじ]==ごろ==起[お]きます。',
     reason:'七時[しちじ] is a point on the clock (7 o’clock)—use **ごろ** for natural standard Japanese.',
    },
   ],
  },
  writing:{
   heading:'Try combining ごろ and ぐらい in a short routine.',
   prompt:'Write 1–2 sentences mentioning roughly what time you do an activity (ごろ) and roughly how long it takes (ぐらい).',
   aids:[
    {ja:'〜時[じ]ごろ',meaning:'around … o’clock'},
    {ja:'〜時間[じかん]ぐらい',meaning:'about … hours'},
    {ja:'〜分[ふん]ぐらい',meaning:'about … minutes'},
    {ja:'寝[ね]ます',meaning:'go to sleep'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Clock/calendar points use ごろ.',
    'Durations and quantities (〜時間[じかん], 〜分[ふん], 〜円[えん]) use ぐらい.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Point in time',value:'七時[しちじ]==ごろ== (around 7:00)',isJa:true},
    {key:'Duration',value:'二時間[にじかん]==ぐらい== (about 2 hours)',isJa:true},
    {key:'Amount / price',value:'千円[せんえん]==ぐらい== (about 1,000 yen)',isJa:true},
    {key:'Ask “how long”',value:'どの==ぐらい==',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'**ごろ = point on a clock/calendar** (七時[しちじ]ごろ); **ぐらい = duration or quantity** (七時間[しちじかん]ぐらい). Keep them separate!',
   reminder:{ja:'八時[はちじ]==ごろ==から二時間[にじかん]==ぐらい==勉強[べんきょう]します。',translation:'I study from around eight for about two hours.'},
   relatedTitle:'Related expressions',
   related:[
    {ja:'〜くらい',meaning:'variant of ぐらい'},
    {ja:'どのぐらい',meaning:'about how long/much'},
    {ja:'〜時[じ]に',meaning:'at … o’clock sharp'},
   ],
  },
  practiceLead:'Check carefully whether the number is a point in time (ごろ) or a duration/quantity (ぐらい).',
 },
};
