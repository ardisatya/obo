export default {
 id:'N5-R10',
 genre:'short',
 format:'chat',
 unitRange:{from:'U16',to:'U20',label:{id:'Unit 16–20',en:'Units 16–20'}},
 title:{id:'Pesan Grup: Perubahan Rencana Pesta Perpisahan',en:'Group Message: Farewell Party Plan Change'},
 subtitle:{id:'Pesan singkat ragam biasa tentang pemindahan lokasi dan revisi rencana akhir pekan.',en:'A casual group message updating the venue and deadline for a class farewell party.'},
 estimatedMinutes:3,
 documentHeader:{
  badge:'メッセージ',
  title:'日本語[にほんご]クラス・グループ',
  from:'ハルカ',
  date:'木曜日[もくようび] 19:20',
 },
 blocks:[
  {
   type:'paragraph',
   id:'p1',
   spans:[
    {text:'みんな、おつかれさま！今週[こんしゅう]の日曜日[にちようび]のトムさんのお別[わか]れ会[かい]のことだけど、少[すこ]し予定[よてい]が変[か]わったよ。'},
    {id:'e1',text:'はじめは公園[こうえん]でピクニックをするつもりだったけど、日曜日[にちようび]は夕方[ゆうがた]から雨[あめ]が降[ふ]りそうだし、風[かぜ]も強[つよ]くなるらしいんだ。'},
   ],
   translation:{
    id:'Hai semuanya, terima kasih untuk hari ini! Soal pesta perpisahan Tom hari Minggu ini, ada sedikit perubahan rencana ya. Awalnya kita berniat piknik di taman, tapi kabarnya hari Minggu mulai sore mau turun hujan dan anginnya juga bakal kencang.',
    en:'Hi everyone! About Tom’s farewell party this Sunday, the plan changed a bit. At first we intended to have a picnic in the park, but it looks like it will rain from late afternoon on Sunday and get windy too.',
   },
  },
  {
   type:'paragraph',
   id:'p2',
   spans:[
    {id:'e2',text:'だから、場所[ばしょ]を駅[えき]の前[まえ]の「みどりカフェ」にすることにしたよ。時間[じかん]は前[まえ]と同[おな]じ午後[ごご]二時[にじ]からだよ。'},
    {id:'e3',text:'店[みせ]の人[ひと]に人数[にんずう]を言[い]わないといけないから、来[こ]られるかどうか、金曜日[きんようび]の夜[よる]までにこのグループに返事[へんじ]してね。'},
    {text:'飲[の]み物[もの]は店[みせ]で注文[ちゅうもん]するから、何[なに]も持[も]ってこなくていいよ。'},
   ],
   translation:{
    id:'Jadi, saya memutuskan memindahkan tempatnya ke "Midori Cafe" di depan stasiun. Waktunya tetap sama seperti sebelumnya, mulai pukul 14.00. Karena harus memberi tahu jumlah orang ke staf kafe, tolong balas di grup ini paling lambat Jumat malam apakah bisa datang atau tidak ya. Minuman akan kita pesan di kafe, jadi tidak perlu membawa apa pun.',
    en:'So I decided to move the venue to Midori Cafe in front of the station. The time is the same as before, starting at 2:00 p.m. Since I have to tell the cafe how many people are coming, please reply in this group by Friday night whether you can make it. We will order drinks at the cafe, so you do not need to bring anything.',
   },
  },
 ],
 glossary:[
  {term:'お別れ会',reading:'おわかれかい',meaning:{id:'pesta perpisahan',en:'farewell party'}},
  {term:'人数',reading:'にんずう',meaning:{id:'jumlah orang',en:'number of people; headcount'}},
  {term:'返事',reading:'へんじ',meaning:{id:'balasan; jawaban',en:'reply; response'}},
  {term:'注文',reading:'ちゅうもん',meaning:{id:'memesan makanan/minuman',en:'order (food/drinks)'}},
 ],
 grammarLinks:[
  {objectiveId:'G106',pattern:'N + にする（選択）',note:{id:'Menentukan pilihan tempat baru (みどりカフェにすることにした).',en:'States the chosen venue (decided on Midori Cafe).'}},
  {objectiveId:'G107',pattern:'〜から（理由）',note:{id:'Menyatakan alasan pemindahan dan alasan batas waktu balasan.',en:'Explains the reason for moving venues and needing an RSVP.'}},
  {objectiveId:'G126',pattern:'〜ないといけません',note:{id:'Kewajiban melaporkan jumlah peserta ke kafe (人数を言わないといけない).',en:'Obligation to report the headcount to the cafe.'}},
  {objectiveId:'G131',pattern:'〜何も・誰も＋否定',note:{id:'Menyatakan tidak perlu membawa apa pun (何も持ってこなくていいよ).',en:'Negation meaning you do not need to bring anything.'}},
 ],
 questions:[
  {
   id:'N5-R10-Q1',
   skill:'inference',
   prompt:'どうして公園[こうえん]ではなく、カフェでお別[わか]れ会[かい]をすることにしましたか。',
   promptTranslation:{id:'Mengapa diputuskan mengadakan pesta perpisahan di kafe, bukan di taman?',en:'Why was it decided to hold the farewell party at a cafe instead of the park?'},
   options:[
    {id:'a',text:'公園[こうえん]が駅[えき]から遠[とお]くて行[い]きにくいから'},
    {id:'b',text:'日曜日[にちようび]の天気[てんき]が悪[わる]くなりそうだから'},
    {id:'c',text:'カフェのほうが飲[の]み物[もの]が安[やす]くておいしいから'},
    {id:'d',text:'トムさんがカフェで会[あ]いたいと言[い]ったから'},
   ],
   correctOptionId:'b',
   evidenceSpanIds:['e1','e2'],
   explanation:{
    id:'Paragraf 1 menjelaskan bahwa hari Minggu sore diperkirakan hujan dan angin kencang (雨が降りそうだし、風も強くなるらしい), sehingga dipindahkan ke Midori Cafe.',
    en:'Paragraph 1 explains that rain and strong wind are expected Sunday afternoon, so the venue was changed to Midori Cafe.',
   },
   optionFeedback:{
    a:{id:'Jarak taman dari stasiun tidak disebut sebagai alasan pemindahan.',en:'The park’s distance from the station is not mentioned.'},
    b:{id:'Tepat! Perkiraan hujan dan angin kencang pada hari Minggu diparafrasekan sebagai cuaca memburuk (天気が悪くなりそう).',en:'Correct! Forecast rain and strong winds paraphrase to bad weather.'},
    c:{id:'Harga minuman di kafe tidak dibandingkan dalam pesan ini.',en:'Drink prices are never compared in the message.'},
    d:{id:'Tidak disebutkan bahwa Tom yang meminta pindah ke kafe.',en:'Tom never asked to switch to a cafe.'},
   },
  },
  {
   id:'N5-R10-Q2',
   skill:'detail',
   prompt:'このメッセージを読[よ]んだ人[ひと]は、まず何[なに]をしなければなりませんか。',
   promptTranslation:{id:'Apa yang harus dilakukan pertama kali oleh orang yang membaca pesan ini?',en:'What must people who read this message do first?'},
   options:[
    {id:'a',text:'自分[じぶん]でカフェに電話[でんわ]して予約[よやく]する。'},
    {id:'b',text:'日曜日[にちようび]の午後[ごご]二時[にじ]に公園[こうえん]へ集[あつ]まる。'},
    {id:'c',text:'金曜日[きんようび]の夜[よる]までに、行[い]けるかどうかグループで返事[へんじ]する。'},
    {id:'d',text:'飲[の]み物[もの]とおかしを買[か]って持[も]っていく。'},
   ],
   correctOptionId:'c',
   evidenceSpanIds:['e3'],
   explanation:{
    id:'Haruka meminta setiap anggota membalas di grup paling lambat Jumat malam apakah bisa datang atau tidak agar ia bisa mengabarkan jumlah orang ke kafe.',
    en:'Haruka asks everyone to reply in the group by Friday night whether they can attend so she can inform the cafe of the headcount.',
   },
   optionFeedback:{
    a:{id:'Haruka yang akan menghubungi staf kafe; anggota cukup membalas di grup.',en:'Haruka will inform the cafe; members only need to reply in the group.'},
    b:{id:'Jebakan jadwal lama! Tempatnya sudah dipindahkan dari taman ke Midori Cafe.',en:'Old-plan trap! The location moved from the park to Midori Cafe.'},
    c:{id:'Tepat! Sesuai permintaan langsung di paragraf 2.',en:'Correct! Directly matches the request in paragraph 2.'},
    d:{id:'Salah. Pesan menegaskan tidak perlu membawa apa pun karena minuman dipesan di kafe (何も持ってこなくていいよ).',en:'False. The message says not to bring anything since drinks will be ordered at the cafe.'},
   },
  },
 ],
};
