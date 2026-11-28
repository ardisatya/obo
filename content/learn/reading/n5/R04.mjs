export default {
 id:'N5-R04',
 genre:'short',
 format:'notice',
 unitRange:{from:'U06',to:'U10',label:{id:'Unit 06–10',en:'Units 06–10'}},
 title:{id:'Pengumuman Jam Buka Perpustakaan Kota',en:'City Library Opening Hours Notice'},
 subtitle:{id:'Papan pengumuman jadwal buka hari biasa, akhir pekan, dan hari tutup khusus.',en:'A public notice covering weekday hours, weekend hours, and a special closure day.'},
 estimatedMinutes:2,
 documentHeader:{
  badge:'お知[し]らせ',
  title:'みなみ図書館[としょかん]・開館[かいかん]時間[じかん]のご案内[あんない]',
  date:'6月[ろくがつ]1日[ついたち]',
 },
 blocks:[
  {
   type:'paragraph',
   id:'p1',
   spans:[
    {id:'e1',text:'みなみ図書館[としょかん]は、火曜日[かようび]から金曜日[きんようび]まで午前[ごぜん]九時[くじ]から午後[ごご]七時[しちじ]まで開[あ]いています。'},
    {id:'e2',text:'土曜日[どようび]と日曜日[にちようび]は、午前[ごぜん]九時[くじ]から午後[ごご]五時[ごじ]までです。'},
   ],
   translation:{
    id:'Perpustakaan Minami buka dari hari Selasa sampai Jumat pukul 09.00 hingga 19.00. Pada hari Sabtu dan Minggu buka pukul 09.00 hingga 17.00.',
    en:'Minami Library is open Tuesday through Friday from 9:00 AM to 7:00 PM. On Saturday and Sunday it is open from 9:00 AM to 5:00 PM.',
   },
  },
  {
   type:'paragraph',
   id:'p2',
   spans:[
    {id:'e3',text:'毎週[まいしゅう]月曜日[げつようび]は休[やす]みです。'},
    {id:'e4',text:'また、今月[こんげつ]十五日[じゅうごにち]（木[もく]）は本[ほん]の整理[せいり]のため、一日[いちにち]休[やす]みになります。'},
    {text:'本[ほん]を返[かえ]す人[ひと]は、入口[いりぐち]の横[よこ]にある返却[へんきゃく]ポストを使[つか]ってください。'},
   ],
   translation:{
    id:'Setiap hari Senin tutup. Selain itu, tanggal 15 bulan ini (Kamis) tutup seharian untuk penataan buku. Bagi yang ingin mengembalikan buku, silakan gunakan kotak pengembalian di samping pintu masuk.',
    en:'It is closed every Monday. Also, on the 15th of this month (Thursday), it will be closed all day for book organization. Those returning books may use the return box next to the entrance.',
   },
  },
 ],
 glossary:[
  {term:'開館時間',reading:'かいかんじかん',meaning:{id:'jam buka (fasilitas/perpustakaan)',en:'opening hours (facility/library)'}},
  {term:'整理',reading:'せいり',meaning:{id:'penataan; perapian',en:'organizing; sorting'}},
  {term:'返却ポスト',reading:'へんきゃくポスト',meaning:{id:'kotak pengembalian buku',en:'book return drop box'}},
 ],
 grammarLinks:[
  {objectiveId:'G017',pattern:'〜から〜まで',note:{id:'Menyatakan rentang hari dan jam buka perpustakaan (火曜日から金曜日まで).',en:'States the range of opening days and hours.'}},
  {objectiveId:'G035',pattern:'N + があります',note:{id:'Menyatakan letak benda (入口の横にある返却ポスト).',en:'Indicates the location of the return drop box.'}},
  {objectiveId:'G050',pattern:'N + と + N',note:{id:'Menghubungkan dua hari akhir pekan (土曜日と日曜日).',en:'Pairs Saturday and Sunday together.'}},
 ],
 questions:[
  {
   id:'N5-R04-Q1',
   skill:'detail',
   prompt:'土曜日[どようび]は、何時[なんじ]から何時[なんじ]まで図書館[としょかん]に入[はい]れますか。',
   promptTranslation:{
    id:'Pada hari Sabtu, perpustakaan buka dari pukul berapa sampai pukul berapa?',
    en:'On Saturday, from what time until what time is the library open?',
   },
   options:[
    {id:'a',text:'午前[ごぜん]九時[くじ]から午後[ごご]七時[しちじ]まで'},
    {id:'b',text:'午前[ごぜん]九時[くじ]から午後[ごご]五時[ごじ]まで'},
    {id:'c',text:'午前[ごぜん]十時[じゅうじ]から午後[ごご]五時[ごじ]まで'},
    {id:'d',text:'土曜日[どようび]は休[やす]みです。'},
   ],
   correctOptionId:'b',
   evidenceSpanIds:['e2'],
   explanation:{
    id:'Kalimat kedua paragraf 1 menyatakan hari Sabtu dan Minggu buka dari pukul 09.00 hingga 17.00 (午前九時から午後五時まで).',
    en:'The second sentence states Saturday and Sunday hours are 9:00 AM to 5:00 PM.',
   },
   optionFeedback:{
    a:{id:'Pukul 09.00–19.00 adalah jam buka Selasa sampai Jumat (火曜日から金曜日), bukan Sabtu.',en:'9:00 AM to 7:00 PM is Tuesday through Friday, not Saturday.'},
    b:{id:'Tepat! 「土曜日と日曜日は、午前九時から午後五時までです」.',en:'Correct! Saturday and Sunday are open 9:00 AM to 5:00 PM.'},
    c:{id:'Jam bukanya tetap pukul 09.00, bukan pukul 10.00.',en:'Opening time is 9:00 AM, not 10:00 AM.'},
    d:{id:'Hari tutup rutin adalah Senin (月曜日), bukan Sabtu.',en:'The regular closing day is Monday, not Saturday.'},
   },
  },
  {
   id:'N5-R04-Q2',
   skill:'match',
   prompt:'今月[こんげつ]十五日[じゅうごにち]（木[もく]）について、正[ただ]しいものはどれですか。',
   promptTranslation:{
    id:'Pernyataan manakah yang benar tentang tanggal 15 bulan ini (Kamis)?',
    en:'Which statement is true about the 15th of this month (Thursday)?',
   },
   options:[
    {id:'a',text:'午前中[ごぜんちゅう]だけ開[あ]いています。'},
    {id:'b',text:'午後[ごご]七時[しちじ]まで本[ほん]を借[か]りられます。'},
    {id:'c',text:'一日[いちにち]休[やす]みですが、返却[へんきゃく]ポストで本[ほん]を返[かえ]せます。'},
    {id:'d',text:'月曜日[げつようび]なので休[やす]みです。'},
   ],
   correctOptionId:'c',
   evidenceSpanIds:['e4'],
   explanation:{
    id:'Tanggal 15 (Kamis) tutup seharian karena penataan buku, tetapi pengembalian buku tetap bisa lewat kotak pengembalian di samping pintu masuk.',
    en:'Thursday the 15th is closed all day for organizing books, but books can still be returned via the drop box next to the entrance.',
   },
   optionFeedback:{
    a:{id:'Pengumuman menyebut 「一日休み」 (tutup seharian), bukan buka pagi saja.',en:'The notice states it is closed all day, not open in the morning.'},
    b:{id:'Biasanya hari Kamis memang buka sampai pukul 19.00, tetapi tanggal 15 bulan ini ada pengecualian tutup khusus.',en:'Normally Thursdays are open until 7:00 PM, but the 15th has a special closure.'},
    c:{id:'Tepat! Tutup seharian untuk penataan buku, namun kotak pengembalian di samping pintu tetap dapat digunakan.',en:'Correct! Closed all day for book organization, and the return box remains usable.'},
    d:{id:'Tanggal 15 adalah hari Kamis (木), bukan Senin.',en:'The 15th is a Thursday, not Monday.'},
   },
  },
 ],
};
