export default {
 id:'N5-R01',
 genre:'short',
 format:'memo',
 unitRange:{from:'U01',to:'U05',label:{id:'Unit 01–05',en:'Units 01–05'}},
 title:{id:'Memo Perubahan Jadwal Belajar',en:'Study Group Schedule Memo'},
 subtitle:{id:'Memo meja tentang perubahan jam dan tempat belajar sore ini.',en:'A desk memo about a change in time and place for today’s study group.'},
 estimatedMinutes:2,
 documentHeader:{
  badge:'メモ',
  to:'リナさんへ',
  from:'山田[やまだ]',
  date:'5月[ごがつ]12日[じゅうににち]（火[か]）',
 },
 blocks:[
  {
   type:'paragraph',
   id:'p1',
   spans:[
    {text:'今日[きょう]の日本語[にほんご]の勉強会[べんきょうかい]の連絡[れんらく]です。'},
    {id:'e1',text:'三時[さんじ]から図書館[としょかん]の二階[にかい]で勉強[べんきょう]する予定[よてい]でしたが、二階[にかい]は今日[きょう]使[つか]えません。'},
   ],
   translation:{
    id:'Ini pemberitahuan tentang belajar kelompok bahasa Jepang hari ini. Tadinya kita berencana belajar di lantai 2 perpustakaan mulai pukul 3, tetapi lantai 2 hari ini tidak bisa dipakai.',
    en:'This is a note about today’s Japanese study group. We planned to study on the second floor of the library from 3:00, but the second floor cannot be used today.',
   },
  },
  {
   type:'paragraph',
   id:'p2',
   spans:[
    {id:'e2',text:'ですから、三時半[さんじはん]から五時[ごじ]まで、駅[えき]の前[まえ]のカフェで勉強[べんきょう]します。'},
    {id:'e3',text:'私[わたし]は三時[さんじ]十五分[じゅうごふん]ごろカフェへ行[い]きます。'},
    {id:'e4',text:'ノートと教科書[きょうかしょ]を持[も]ってきてください。辞書[じしょ]はいりません。'},
   ],
   translation:{
    id:'Karena itu, dari pukul 3.30 sampai pukul 5.00 kita akan belajar di kafe di depan stasiun. Saya akan pergi ke kafe sekitar pukul 3.15. Tolong bawa buku catatan dan buku pelajaran. Kamus tidak perlu.',
    en:'Therefore, we will study from 3:30 to 5:00 at the cafe in front of the station. I will go to the cafe around 3:15. Please bring your notebook and textbook. You do not need a dictionary.',
   },
  },
 ],
 glossary:[
  {term:'勉強会',reading:'べんきょうかい',meaning:{id:'belajar kelompok; kelompok studi',en:'study group'}},
  {term:'予定',reading:'よてい',meaning:{id:'rencana; jadwal',en:'plan; schedule'}},
  {term:'教科書',reading:'きょうかしょ',meaning:{id:'buku pelajaran',en:'textbook'}},
  {term:'いりません',reading:'いりません',meaning:{id:'tidak perlu; tidak membutuhkan',en:'do not need; not required'}},
 ],
 grammarLinks:[
  {objectiveId:'G017',pattern:'〜から〜まで',note:{id:'Menyatakan rentang waktu mulai hingga selesai (三時半から五時まで).',en:'Marks a start-to-end time span (from 3:30 to 5:00).'}},
  {objectiveId:'G022',pattern:'N + で + V',note:{id:'Menunjukkan lokasi terjadinya aktivitas belajar (カフェで勉強します).',en:'Marks the location where an action takes place (study at the cafe).'}},
  {objectiveId:'G026',pattern:'N + へ + 行く・来る・帰る',note:{id:'Menunjukkan arah tujuan perpindahan (カフェへ行きます).',en:'Marks the destination of movement (go to the cafe).'}},
 ],
 questions:[
  {
   id:'N5-R01-Q1',
   skill:'detail',
   prompt:'今日[きょう]の勉強会[べんきょうかい]は、いつ・どこでしますか。',
   promptTranslation:{
    id:'Kapan dan di mana belajar kelompok hari ini diadakan?',
    en:'When and where is today’s study group?',
   },
   options:[
    {id:'a',text:'三時[さんじ]から図書館[としょかん]の二階[にかい]です。'},
    {id:'b',text:'三時半[さんじはん]から駅[えき]の前[まえ]のカフェです。'},
    {id:'c',text:'三時[さんじ]十五分[じゅうごふん]から駅[えき]の前[まえ]のカフェです。'},
    {id:'d',text:'三時半[さんじはん]から図書館[としょかん]の一階[いっかい]です。'},
   ],
   correctOptionId:'b',
   evidenceSpanIds:['e1','e2'],
   explanation:{
    id:'Lantai 2 perpustakaan tidak bisa dipakai hari ini, sehingga belajar kelompok dipindahkan ke kafe di depan stasiun dari pukul 3.30 sampai 5.00.',
    en:'The second floor of the library cannot be used today, so the study group moved to the cafe in front of the station from 3:30 to 5:00.',
   },
   optionFeedback:{
    a:{id:'Itu rencana awal sebelum diubah. Memo menyebutkan lantai 2 perpustakaan hari ini tidak bisa dipakai.',en:'That was the original plan before the change. The memo says the second floor cannot be used today.'},
    b:{id:'Tepat! Kalimat 「三時半から五時まで、駅前のカフェで勉強します」 menyatakan waktu dan tempat yang baru.',en:'Correct! The sentence states the updated time (3:30–5:00) and venue (cafe in front of the station).'},
    c:{id:'Pukul 3.15 adalah jam Yamada berangkat duluan ke kafe, bukan jam mulai belajar kelompok.',en:'3:15 is when Yamada goes to the cafe early, not when the study group begins.'},
    d:{id:'Memo tidak menyebut lantai 1 perpustakaan; tempatnya pindah ke kafe di depan stasiun.',en:'The memo does not mention the first floor of the library; it moved to the cafe in front of the station.'},
   },
  },
  {
   id:'N5-R01-Q2',
   skill:'detail',
   prompt:'リナさんは何[なに]を持[も]っていきますか。',
   promptTranslation:{
    id:'Apa yang harus dibawa oleh Rina?',
    en:'What should Rina bring?',
   },
   options:[
    {id:'a',text:'ノートと辞書[じしょ]'},
    {id:'b',text:'教科書[きょうかしょ]と辞書[じしょ]'},
    {id:'c',text:'ノートと教科書[きょうかしょ]'},
    {id:'d',text:'ノートと教科書[きょうかしょ]と辞書[じしょ]'},
   ],
   correctOptionId:'c',
   evidenceSpanIds:['e4'],
   explanation:{
    id:'Yamada meminta Rina membawa buku catatan (ノート) dan buku pelajaran (教科書), sedangkan kamus (辞書) tidak diperlukan (いりません).',
    en:'Yamada asks Rina to bring a notebook and textbook, and explicitly says a dictionary is not needed.',
   },
   optionFeedback:{
    a:{id:'Perhatikan kalimat terakhir: 「辞書はいりません」 berarti kamus tidak perlu dibawa.',en:'Check the last sentence: a dictionary is not needed.'},
    b:{id:'Kamus tidak diperlukan, sedangkan buku catatan (ノート) justru diminta.',en:'A dictionary is not needed, while a notebook is requested.'},
    c:{id:'Tepat! 「ノートと教科書を持ってきてください」 cocok persis dengan pilihan ini.',en:'Correct! The memo asks Rina to bring her notebook and textbook.'},
    d:{id:'Jebakan khas JLPT: ketiga benda disebut di teks, tetapi 「辞書はいりません」 mengecualikan kamus.',en:'Classic JLPT trap: all three items appear in the text, but the final sentence excludes the dictionary.'},
   },
  },
 ],
};
