export default {
 id:'N4-R04',
 genre:'short',
 format:'notice',
 unitRange:{from:'U11',to:'U15',label:{id:'Unit 11–15',en:'Units 11–15'}},
 title:{id:'Aturan Penggunaan Ruang Belajar Bersama',en:'Shared Study Room Rules Notice'},
 subtitle:{id:'Papan aturan reservasi kursi, area tenang, minuman, dan merapikan meja.',en:'A facility sign covering seat reservations, quiet zones, drinks, and cleaning up.'},
 estimatedMinutes:2,
 documentHeader:{
  badge:'ご利用[りよう]案内[あんない]',
  title:'学習[がくしゅう]スペース利用[りよう]ルール',
 },
 blocks:[
  {
   type:'paragraph',
   id:'p1',
   spans:[
    {id:'e1',text:'この部屋[へや]は、事前[じぜん]に受付[うけつけ]で席[せき]のカードを受[う]け取[と]ってから使[つか]ってください。予約[よやく]は不要[ふよう]ですが、一度[いちど]に利用[りよう]できるのは三時間[さんじかん]までです。'},
   ],
   translation:{
    id:'Silakan gunakan ruangan ini setelah mengambil kartu kursi terlebih dahulu di resepsionis. Reservasi tidak diperlukan, tetapi waktu pemakaian sekali masuk maksimal 3 jam.',
    en:'Please use this room after picking up a seat card at the reception desk first. Reservations are not required, but each session is limited to 3 hours.',
   },
  },
  {
   type:'paragraph',
   id:'p2',
   spans:[
    {id:'e2',text:'静[しず]かに勉強[べんきょう]する場所[ばしょ]なので、電話[でんわ]やオンライン会議[かいぎ]はご遠慮[えんりょ]ください。'},
    {id:'e3',text:'ふたが付[つ]いている飲[の]み物[もの]は持[も]ち込[こ]んでもかまいませんが、食事[しょくじ]はできません。'},
    {id:'e4',text:'帰[かえ]るときは、机[つくえ]の上[うえ]をきれいにして、席[せき]のカードを受付[うけつけ]へ返[かえ]しておいてください。'},
   ],
   translation:{
    id:'Karena ini tempat belajar yang tenang, harap tidak menelepon atau rapat online. Minuman bertutup boleh dibawa masuk, tetapi tidak diperbolehkan makan. Saat pulang, harap bersihkan meja dan kembalikan kartu kursi ke resepsionis.',
    en:'Since this is a quiet study space, please refrain from phone calls or online meetings. Drinks with lids are permitted, but eating is not allowed. When leaving, please tidy the desk and return your seat card to reception.',
   },
  },
 ],
 glossary:[
  {term:'受付',reading:'うけつけ',meaning:{id:'meja resepsionis / pendaftaran',en:'reception desk'}},
  {term:'ご遠慮ください',reading:'ごえんりょください',meaning:{id:'mohon tidak melakukan (larangan sopan)',en:'please refrain from'}},
  {term:'持ち込む',reading:'もちこむ',meaning:{id:'membawa masuk',en:'to bring in'}},
 ],
 grammarLinks:[
  {objectiveId:'G055',pattern:'〜てもかまわない',note:{id:'Menyatakan izin secara sopan (持ち込んでもかまいません = boleh dibawa masuk).',en:'Politely grants permission (you may bring in).'}},
  {objectiveId:'G099',pattern:'〜ておく',note:{id:'Menyelesaikan tindakan yang diperlukan sebelum pergi (返しておいてください).',en:'Completing a required closing action (make sure to return it).'}},
  {objectiveId:'G063',pattern:'〜ので',note:{id:'Menjelaskan alasan larangan menelepon (静かに勉強する場所なので).',en:'Explains the reason for the no-calls rule.'}},
 ],
 questions:[
  {
   id:'N4-R04-Q1',
   skill:'detail',
   prompt:'この学習[がくしゅう]スペースでしてもよいことはどれですか。',
   options:[
    {id:'a',text:'ふたが付[つ]いた水筒[すいとう]でお茶[ちゃ]を飲[の]むこと'},
    {id:'b',text:'イヤホンを使[つか]ってオンライン会議[かいぎ]に出[で]ること'},
    {id:'c',text:'静[しず]かにパンを食[た]べること'},
    {id:'d',text:'受付[うけつけ]を通[とお]らずに空[あ]いている席[せき]に座[すわ]ること'},
   ],
   correctOptionId:'a',
   evidenceSpanIds:['e1','e2','e3'],
   explanation:{
    id:'Papan aturan menyatakan minuman bertutup boleh dibawa masuk (ふたが付いている飲み物は持ち込んでもかまいません), sedangkan makan, rapat online, dan duduk tanpa kartu kursi dilarang.',
    en:'The notice permits drinks with lids, while eating, online meetings, and sitting without a reception card are prohibited.',
   },
   optionFeedback:{
    a:{id:'Tepat! 「ふたが付いている飲み物は持ち込んでもかまいません」 mengizinkan minuman bertutup.',en:'Correct! Drinks with lids are explicitly allowed.'},
    b:{id:'Rapat online dilarang (電話やオンライン会議はご遠慮ください).',en:'Online meetings are prohibited.'},
    c:{id:'Makan tidak diperbolehkan sama sekali (食事はできません).',en:'Eating is not allowed.'},
    d:{id:'Pengguna wajib mengambil kartu kursi dulu di resepsionis (事前に受付で席のカードを受け取ってから).',en:'Users must pick up a seat card from reception first.'},
   },
  },
  {
   id:'N4-R04-Q2',
   skill:'match',
   prompt:'この案内[あんない]の内容[ないよう]と合[あ]っているものはどれですか。',
   options:[
    {id:'a',text:'前[まえ]の日[ひ]までに予約[よやく]しなければならない。'},
    {id:'b',text:'四時間[よじかん]続[つづ]けて利用[りよう]することができる。'},
    {id:'c',text:'帰[かえ]るときに席[せき]のカードを受付[うけつけ]へ返[かえ]す。'},
    {id:'d',text:'机[つくえ]の上[うえ]はスタッフがかたづけてくれる。'},
   ],
   correctOptionId:'c',
   evidenceSpanIds:['e1','e4'],
   explanation:{
    id:'Saat pulang, pengguna harus merapikan meja dan mengembalikan kartu kursi ke resepsionis (席のカードを受付へ返しておいてください).',
    en:'When leaving, users must tidy their desk and return the seat card to reception.',
   },
   optionFeedback:{
    a:{id:'Reservasi tidak diperlukan (予約は不要です).',en:'No reservation is required.'},
    b:{id:'Batas pemakaian sekali masuk adalah 3 jam (三時間まで), bukan 4 jam.',en:'The maximum per session is 3 hours, not 4.'},
    c:{id:'Tepat! Sesuai langsung dengan kalimat terakhir papan aturan.',en:'Correct! Matches the final instruction directly.'},
    d:{id:'Pengguna sendiri yang diminta membersihkan meja sebelum pulang (机の上をきれいにして).',en:'Users are asked to tidy the desk themselves before leaving.'},
   },
  },
 ],
};
