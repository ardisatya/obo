export default {
 id:'N4-R07',
 genre:'short',
 format:'email',
 unitRange:{from:'U16',to:'U20',label:{id:'Unit 16–20',en:'Units 16–20'}},
 title:{id:'Email Bisnis: Perubahan Jadwal Kunjungan Pabrik',en:'Business Email: Factory Visit Schedule Change'},
 subtitle:{id:'Email formal dengan ragam hormat, rendah hati, dan pelacakan pelaku/penerima implisit.',en:'A formal business email featuring keigo, humble requests, and implicit subject tracking.'},
 estimatedMinutes:4,
 documentHeader:{
  badge:'メール',
  to:'さくら食品[しょくひん] 営業部[えいぎょうぶ] 佐藤[さとう]様[さま]',
  from:'あおば大学[だいがく] 国際[こくさい]センター 田中[たなか]',
  date:'10月[じゅうがつ]12日[じゅうににち]（月[げつ]）',
  subject:'来週[らいしゅう]の工場[こうじょう]見学[けんがく]の時間[じかん]について',
 },
 blocks:[
  {
   type:'paragraph',
   id:'p1',
   spans:[
    {text:'いつも大変[たいへん]お世話[せわ]になっております。あおば大学[だいがく]の田中[たなか]でございます。'},
    {id:'e1',text:'来週[らいしゅう]の水曜日[すいようび]に学生[がくせい]十五名[じゅうごめい]で貴社[きしゃ]の工場[こうじょう]へ伺[うかが]う予定[よてい]でしたが、大学[だいがく]のバスが出発[しゅっぱつ]する時間[じかん]が三十分[さんじゅっぷん]遅[おく]れることになりました。'},
   ],
   translation:{
    id:'Terima kasih banyak atas dukungan Anda selama ini. Saya Tanaka dari Pusat Internasional Universitas Aoba. Rabu minggu depan kami dijadwalkan berkunjung ke pabrik perusahaan Anda bersama 15 mahasiswa, tetapi jadwal keberangkatan bus universitas ditetapkan mundur 30 menit.',
    en:'Thank you very much for your continued support. This is Tanaka from Aoba University International Center. We were scheduled to visit your factory next Wednesday with 15 students, but the university bus departure has been pushed back by 30 minutes.',
   },
  },
  {
   type:'paragraph',
   id:'p2',
   spans:[
    {id:'e2',text:'急[きゅう]な変更[へんこう]で大変[たいへん]申[もう]し訳[わけ]ありませんが、到着[とうちゃく]を午前[ごぜん]十時[じゅうじ]から十時半[じゅうじはん]に変[か]えさせていただいてもよろしいでしょうか。'},
    {id:'e3',text:'見学[けんがく]の案内[あんない]資料[しりょう]は、事前[じぜん]に学生[がくせい]へ配[くば]っておきたいので、もしよろしければ明日[あした]までにメールでお送[おく]りいただけませんか。'},
    {id:'e4',text:'お忙[いそが]しいところ恐縮[きょうしゅく]ですが、ご返事[へんじ]をお待[ま]ちしております。'},
   ],
   translation:{
    id:'Mohon maaf sekali atas perubahan mendadak ini, tetapi bolehkah kami menggeser waktu kedatangan dari pukul 10.00 menjadi 10.30 pagi? Karena kami ingin membagikan bahan panduan kunjungan kepada mahasiswa sebelumnya, jika berkenan bisakah Anda mengirimkannya lewat email paling lambat besok? Mohon maaf merepotkan di tengah kesibukan Anda, kami menunggu balasan Anda.',
    en:'We sincerely apologize for the sudden change, but may we shift our arrival from 10:00 to 10:30 a.m.? Since we would like to distribute the tour handout to the students in advance, could you please email it to us by tomorrow if convenient? We apologize for the trouble while you are busy and look forward to your reply.',
   },
  },
 ],
 glossary:[
  {term:'貴社',reading:'きしゃ',meaning:{id:'perusahaan Anda (ragam tulis formal)',en:'your company (formal written)'}},
  {term:'伺う',reading:'うかがう',meaning:{id:'berkunjung (rendah hati untuk 行く)',en:'to visit (humble for 行く)'}},
  {term:'事前',reading:'じぜん',meaning:{id:'sebelumnya; jauh-jauh hari',en:'in advance; beforehand'}},
  {term:'恐縮',reading:'きょうしゅく',meaning:{id:'sungkan; mohon maaf merepotkan (formal)',en:'much obliged; sorry to trouble you'}},
 ],
 grammarLinks:[
  {objectiveId:'G125',pattern:'〜させていただく',note:{id:'Meminta izin perubahan jadwal secara rendah hati formal (変えさせていただいてもよろしいでしょうか).',en:'Humbly requests permission to change the arrival time.'}},
  {objectiveId:'G139',pattern:'〜ていただけませんか',note:{id:'Meminta lawan bicara mengirim dokumen dengan sopan (お送りいただけませんか).',en:'Politely asks the recipient to send the handout.'}},
  {objectiveId:'G132',pattern:'Special humble verbs',note:{id:'伺う (berkunjung) dan でございます (adalah) menandai tindakan pihak pengirim.',en:'Humble verbs identify the sender’s own actions.'}},
  {objectiveId:'G099',pattern:'〜ておく',note:{id:'Persiapan lebih dulu: membagikan materi sebelum kunjungan (配っておきたい).',en:'Advance preparation before the visit.'}},
 ],
 questions:[
  {
   id:'N4-R07-Q1',
   skill:'inference',
   prompt:'このメールで田中[たなか]さんが佐藤[さとう]さんにお願[ねが]いしていることは何[なん]ですか。',
   options:[
    {id:'a',text:'佐藤[さとう]さんに大学[だいがく]のバスを予約[よやく]してもらうこと'},
    {id:'b',text:'佐藤[さとう]さんに大学[だいがく]へ来[き]て案内[あんない]してもらうこと'},
    {id:'c',text:'到着[とうちゃく]時間[じかん]を三十分[さんじゅっぷん]遅[おく]らせることと、明日[あした]までに資料[しりょう]を送[おく]ってもらうこと'},
    {id:'d',text:'来週[らいしゅう]の水曜日[すいようび]の見学[けんがく]を来月[らいげつ]に延[の]ばしてもらうこと'},
   ],
   correctOptionId:'c',
   evidenceSpanIds:['e2','e3'],
   explanation:{
    id:'Tanaka mengajukan dua permintaan sopan kepada Sato: (1) mengizinkan kedatangan digeser 30 menit dari 10.00 ke 10.30 (変えさせていただいてもよろしいでしょうか), dan (2) mengirim bahan panduan lewat email paling lambat besok (明日までにメールでお送りいただけませんか).',
    en:'Tanaka makes two polite requests: (1) allowing arrival to move 30 minutes later from 10:00 to 10:30, and (2) emailing the tour handout by tomorrow.',
   },
   optionFeedback:{
    a:{id:'Bus adalah bus universitas yang jadwalnya mundur; Sato tidak diminta memesan bus.',en:'The bus is the university’s own bus; Sato is not asked to book one.'},
    b:{id:'Terbalik pelaku! 伺う adalah bentuk rendah hati pihak Tanaka yang akan berkunjung ke pabrik Sato.',en:'Reversed actor! Humble 伺う means Tanaka’s group is visiting Sato’s factory.'},
    c:{id:'Tepat! Gabungan dua permintaan di paragraf 2 (pergeseran 30 menit + kirim materi sebelum besok).',en:'Correct! Combines both requests in paragraph 2.'},
    d:{id:'Kunjungan tetap Rabu minggu depan, hanya bergeser 30 menit (bukan ditunda ke bulan depan).',en:'The visit remains next Wednesday, shifted by just 30 minutes.'},
   },
  },
  {
   id:'N4-R07-Q2',
   skill:'detail',
   prompt:'このメールの内容[ないよう]と合[あ]っているものはどれですか。',
   options:[
    {id:'a',text:'見学[けんがく]の資料[しりょう]は、田中[たなか]さんが佐藤[さとう]さんへメールで送[おく]る予定[よてい]だ。'},
    {id:'b',text:'当日[とうじつ]、田中[たなか]さんたちは午前[ごぜん]十時半[じゅうじはん]に工場[こうじょう]へ着[つ]くことを希望[きぼう]している。'},
    {id:'c',text:'学生[がくせい]十五名[じゅうごめい]は、すでに工場[こうじょう]の案内[あんない]資料[しりょう]を受[う]け取[と]っている。'},
    {id:'d',text:'工場[こうじょう]側[がわ]の都合[つごう]で、出発[しゅっぱつ]時間[じかん]が三十分[さんじゅっぷん]早[はや]くなった。'},
   ],
   correctOptionId:'b',
   evidenceSpanIds:['e1','e2'],
   explanation:{
    id:'Karena bus universitas mundur 30 menit, Tanaka berharap menggeser kedatangan dari pukul 10.00 menjadi 10.30 pagi.',
    en:'Because the university bus leaves 30 minutes later, Tanaka asks to shift arrival from 10:00 to 10:30 a.m.',
   },
   optionFeedback:{
    a:{id:'Terbalik arah keigo! お送りいただけませんか meminta SATO yang mengirim materi ke Tanaka, bukan sebaliknya.',en:'Reversed keigo direction! お送りいただけませんか asks SATO to send the handout to Tanaka.'},
    b:{id:'Tepat! Sesuai langsung dengan 「午前十時から十時半に変えさせていただいてもよろしいでしょうか」.',en:'Correct! Directly matches shifting arrival from 10:00 to 10:30.'},
    c:{id:'Belum diterima; Tanaka baru akan membagikannya setelah Sato mengirimkannya besok (配っておきたい).',en:'Not yet received; Tanaka wants to distribute it after Sato sends it tomorrow.'},
    d:{id:'Salah dua hal: penyebabnya jadwal bus universitas, dan waktunya MUNDUR (遅れる), bukan maju.',en:'Wrong on both points: it is the university bus schedule, and it is LATER, not earlier.'},
   },
  },
 ],
};
