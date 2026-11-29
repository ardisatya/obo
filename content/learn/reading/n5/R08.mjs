export default {
 id:'N5-R08',
 genre:'medium',
 format:'article',
 unitRange:{from:'U11',to:'U15',label:{id:'Unit 11–15',en:'Units 11–15'}},
 title:{id:'Berita Koran: Pasar Pagi di Taman Aozora',en:'News Article: Morning Market at Aozora Park'},
 subtitle:{id:'Artikel koran lokal tentang pasar pagi akhir pekan dan perbandingan antusiasme warga.',en:'A local newspaper article reporting on a weekend morning market and growing visitor turnout.'},
 estimatedMinutes:4,
 documentHeader:{
  badge:'新聞[しんぶん]記事[きじ]',
  title:'あおぞら公園[こうえん]で「日曜[にちよう]朝市[あさいち]」が人気[にんき]',
  date:'5月[ごがつ]18日[じゅうはちにち]（月[げつ]）・地域[ちいき]ニュース',
 },
 blocks:[
  {
   type:'paragraph',
   id:'p1',
   spans:[
    {id:'e1',text:'今月[こんげつ]から、駅[えき]の北[きた]にあるあおぞら公園[こうえん]で、毎週[まいしゅう]日曜日[にちようび]の朝[あさ]七時[しちじ]から十時[じゅうじ]まで朝市[あさいち]が開[ひら]かれています。'},
    {id:'u1',text:'このイベント'},
    {id:'e2',text:'では、近[ちか]くの農家[のうか]が新[あたら]しい野菜[やさい]や果物[くだもの]を売[う]っていて、焼[や]きたてのパンやコーヒーも買[か]えます。'},
   ],
   translation:{
    id:'Sejak bulan ini, di Taman Aozora yang terletak di utara stasiun, diadakan pasar pagi setiap hari Minggu pukul 07.00 hingga 10.00. Di acara ini, petani sekitar menjual sayur dan buah segar, serta pengunjung juga bisa membeli roti yang baru dipanggang dan kopi.',
    en:'Starting this month, a morning market is being held every Sunday from 7:00 to 10:00 a.m. at Aozora Park north of the station. At this event, local farmers sell fresh vegetables and fruit, and freshly baked bread and coffee are also available.',
   },
  },
  {
   type:'paragraph',
   id:'p2',
   spans:[
    {id:'e3',text:'去年[きょねん]も同[おな]じ場所[ばしょ]で二回[にかい]だけ開[ひら]きましたが、今年[ことし]は去年[きょねん]より店[みせ]の数[かず]が多[おお]くなって、来[く]る人[ひと]もずっと増[ふ]えました。'},
    {id:'e4',text:'昨日[きのう]は天気[てんき]がよくて、家族[かぞく]と朝[あさ]ごはんを食[た]べながら花[はな]を見[み]ている人[ひと]がたくさんいました。'},
   ],
   translation:{
    id:'Tahun lalu acara ini juga sempat diadakan dua kali saja di tempat yang sama, tetapi tahun ini jumlah kiosnya lebih banyak daripada tahun lalu dan pengunjung yang datang juga jauh bertambah. Kemarin cuacanya cerah, dan ada banyak orang yang menikmati bunga sambil makan sarapan bersama keluarga.',
    en:'It was also held just twice in the same spot last year, but this year there are more stalls than last year and far more visitors. Yesterday the weather was clear, and many people were viewing flowers while eating breakfast with their families.',
   },
  },
  {
   type:'paragraph',
   id:'p3',
   spans:[
    {id:'e5',text:'市[し]の担当者[たんとうしゃ]は「朝[あさ]早[はや]く起[お]きて公園[こうえん]へ来[き]たい人[ひと]が増[ふ]えている。秋[あき]まで毎週[まいしゅう]続[つづ]けたい」と話[はな]しています。'},
    {id:'e6',text:'なお、強[つよ]い雨[あめ]の日[ひ]は休[やす]みになります。'},
   ],
   translation:{
    id:'Petugas kota mengatakan, "Orang yang ingin bangun pagi dan datang ke taman semakin bertambah. Kami ingin melanjutkannya setiap minggu sampai musim gugur." Sebagai catatan, pada hari hujan deras pasar pagi diliburkan.',
    en:'A city official said, "More people want to wake up early and visit the park. We want to keep holding it every week until autumn." Note that it is canceled on days with heavy rain.',
   },
  },
 ],
 glossary:[
  {term:'朝市',reading:'あさいち',meaning:{id:'pasar pagi',en:'morning market'}},
  {term:'農家',reading:'のうか',meaning:{id:'petani; keluarga petani',en:'farmer; farming family'}},
  {term:'増える',reading:'ふえる',meaning:{id:'bertambah; meningkat',en:'to increase'}},
  {term:'担当者',reading:'たんとうしゃ',meaning:{id:'petugas penanggung jawab',en:'person in charge; official'}},
 ],
 grammarLinks:[
  {objectiveId:'G097',pattern:'Vています（習慣）',note:{id:'Kegiatan rutin yang sedang berjalan tiap minggu (開かれています / 売っています).',en:'Describes an ongoing regular event held every week.'}},
  {objectiveId:'G080',pattern:'Vながら',note:{id:'Dua aktivitas bersamaan di taman (朝ごはんを食べながら花を見ています).',en:'Two simultaneous actions (viewing flowers while eating breakfast).'}},
  {objectiveId:'G115',pattern:'A + は + B + より〜',note:{id:'Perbandingan tahun ini vs tahun lalu (今年は去年より店の数が多い).',en:'Comparison between this year and last year.'}},
  {objectiveId:'G103',pattern:'Vたいです',note:{id:'Keinginan warga & penyelenggara (公園へ来たい / 続けたい).',en:'Expresses desire (want to visit / want to continue).'}},
 ],
 questions:[
  {
   id:'N5-R08-Q1',
   skill:'reference',
   prompt:'下線部[かせんぶ]「このイベント」は何[なん]のことですか。',
   promptTranslation:{id:'Apa yang dimaksud dengan bagian bergaris bawah "このイベント"?',en:'What does the underlined phrase "このイベント" refer to?'},
   underlineSpanIds:['u1'],
   options:[
    {id:'a',text:'毎日[まいにち]駅[えき]の前[まえ]で開[ひら]くパン祭[まつ]り'},
    {id:'b',text:'毎週[まいしゅう]日曜日[にちようび]の朝[あさ]にあおぞら公園[こうえん]で開[ひら]く朝市[あさいち]'},
    {id:'c',text:'秋[あき]に一度[いちど]だけ開[ひら]く花[はな]の見学会[けんがくかい]'},
    {id:'d',text:'去年[きょねん]の夏[なつ]に農家[のうか]の家[いえ]で開[ひら]いた料理[りょうり]教室[きょうしつ]'},
   ],
   correctOptionId:'b',
   evidenceSpanIds:['e1','u1'],
   explanation:{
    id:'Kalimat tepat sebelum 「このイベント」 menjelaskan pasar pagi yang diadakan setiap hari Minggu pagi pukul 7–10 di Taman Aozora.',
    en:'The sentence immediately preceding "このイベント" introduces the Sunday morning market held from 7 to 10 a.m. at Aozora Park.',
   },
   optionFeedback:{
    a:{id:'Salah frekuensi dan lokasi: pasar diadakan tiap Minggu pagi di Taman Aozora, bukan tiap hari di depan stasiun.',en:'Wrong frequency and place: it is held Sunday mornings at Aozora Park, not daily in front of the station.'},
    b:{id:'Tepat! 「このイベント」 merujuk langsung ke 「日曜朝市」 yang baru diperkenalkan di kalimat pertama.',en:'Correct! "このイベント" directly refers back to the Sunday morning market in sentence 1.'},
    c:{id:'Pasar direncanakan terus berlangsung setiap minggu sampai musim gugur, bukan hanya sekali di musim gugur.',en:'It is scheduled weekly until autumn, not just once in autumn.'},
    d:{id:'Tidak ada kelas memasak di rumah petani; para petani datang menjual hasil panen di taman.',en:'No cooking class at a farm is mentioned; farmers sell produce at the park.'},
   },
  },
  {
   id:'N5-R08-Q2',
   skill:'detail',
   prompt:'今年[ことし]の朝市[あさいち]は、去年[きょねん]と比[くら]べてどう変[か]わりましたか。',
   promptTranslation:{id:'Bagaimana perubahan pasar pagi tahun ini dibandingkan tahun lalu?',en:'How has this year’s morning market changed compared to last year?'},
   options:[
    {id:'a',text:'店[みせ]の数[かず]も来[く]る人[ひと]も減[へ]った。'},
    {id:'b',text:'場所[ばしょ]が駅[えき]の南[みなみ]に変[か]わった。'},
    {id:'c',text:'店[みせ]の数[かず]が多[おお]くなり、来[く]る人[ひと]も増[ふ]えた。'},
    {id:'d',text:'今年[ことし]は二回[にかい]だけ開[ひら]くことになった。'},
   ],
   correctOptionId:'c',
   evidenceSpanIds:['e3'],
   explanation:{
    id:'Paragraf 2 menyebutkan bahwa tahun ini jumlah kios lebih banyak daripada tahun lalu (去年より店の数が多くなって) dan jumlah pengunjung jauh meningkat (来る人もずっと増えました).',
    en:'Paragraph 2 states there are more stalls than last year and far more visitors.',
   },
   optionFeedback:{
    a:{id:'Kebalikannya! Jumlah kios dan pengunjung justru bertambah, bukan berkurang.',en:'The opposite! Both stalls and visitors increased.'},
    b:{id:'Lokasinya tetap di tempat yang sama (同じ場所で), di utara stasiun.',en:'The venue stayed in the same place, north of the station.'},
    c:{id:'Tepat! Sesuai langsung dengan perbandingan di paragraf kedua.',en:'Correct! Directly matches the comparison in paragraph 2.'},
    d:{id:'Yang diadakan dua kali saja adalah TAHUN LALU; tahun ini diadakan setiap hari Minggu.',en:'Holding it only twice was LAST year; this year it runs every Sunday.'},
   },
  },
  {
   id:'N5-R08-Q3',
   skill:'match',
   prompt:'この記事[きじ]の内容[ないよう]と合[あ]っているものはどれですか。',
   promptTranslation:{id:'Manakah pernyataan yang sesuai dengan isi berita ini?',en:'Which statement matches the contents of this article?'},
   options:[
    {id:'a',text:'雨[あめ]が強[つよ]く降[ふ]っても、毎週[まいしゅう]必[かなら]ず開[ひら]く。'},
    {id:'b',text:'朝市[あさいち]では野菜[やさい]だけで、飲[の]み物[もの]は売[う]っていない。'},
    {id:'c',text:'朝市[あさいち]は日曜日[にちようび]の午後[ごご]まで開[ひら]いている。'},
    {id:'d',text:'天気[てんき]がよければ、秋[あき]まで毎週[まいしゅう]日曜日[にちようび]の朝[あさ]に続[つづ]ける予定[よてい]だ。'},
   ],
   correctOptionId:'d',
   evidenceSpanIds:['e1','e5','e6'],
   explanation:{
    id:'Menggabungkan paragraf 1 dan 3: pasar berlangsung setiap Minggu pukul 7–10 pagi dan direncanakan berlanjut sampai musim gugur, kecuali saat hujan deras.',
    en:'Combining paragraphs 1 and 3: the market runs Sunday mornings 7–10 a.m. and is planned to continue until autumn unless there is heavy rain.',
   },
   optionFeedback:{
    a:{id:'Salah. Pada hari hujan deras, pasar libur (強い雨の日は休みになります).',en:'False. On heavy-rain days it is canceled.'},
    b:{id:'Salah. Selain sayur dan buah, tersedia roti segar dan kopi (パンやコーヒーも買えます).',en:'False. Fresh bread and coffee are sold alongside produce.'},
    c:{id:'Salah. Pasar hanya buka pukul 07.00–10.00 pagi, bukan sampai sore.',en:'False. It only runs 7:00–10:00 a.m., not into the afternoon.'},
    d:{id:'Tepat! Selaras dengan jadwal Minggu pagi, rencana hingga musim gugur, dan pengecualian hujan deras.',en:'Correct! Matches the Sunday morning schedule, autumn plan, and heavy-rain exception.'},
   },
  },
 ],
};
