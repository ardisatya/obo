export default {
 id:'N4-R10',
 genre:'short',
 format:'notice',
 unitRange:{from:'U11',to:'U20',label:{id:'Unit 11–20',en:'Units 11–20'}},
 title:{id:'Pengumuman: Pembaruan Layanan Perpustakaan Digital',en:'Notice: Digital Library Service Update'},
 subtitle:{id:'Pengumuman perubahan aturan pinjam e-book dengan kontras aturan lama vs baru dan jadwal perawatan.',en:'An official notice contrasting old vs. new e-book borrowing rules and maintenance prep.'},
 estimatedMinutes:4,
 documentHeader:{
  badge:'お知[し]らせ',
  title:'みどり市立[しりつ]電子[でんし]図書館[としょかん]・サービス変更[へんこう]のご案内[あんない]',
  date:'11月[じゅういちがつ]20日[はつか]・みどり市立[しりつ]図書館[としょかん]',
 },
 blocks:[
  {
   type:'paragraph',
   id:'p1',
   spans:[
    {text:'いつも電子[でんし]図書館[としょかん]をご利用[りよう]いただき、ありがとうございます。'},
    {id:'e1',text:'来月[らいげつ]一日[ついたち]から、一度[いちど]に借[か]りられる本[ほん]の数[かず]がこれまでの三冊[さんさつ]から五冊[ごさつ]に増[ふ]え、貸出[かしだし]期間[きかん]も一週間[いっしゅうかん]から二週間[にしゅうかん]に延[の]びることになりました。'},
    {id:'e2',text:'ただし、予約[よやく]できる数[かず]はこれまでと変[か]わらず三冊[さんさつ]までです。'},
   ],
   translation:{
    id:'Terima kasih telah selalu menggunakan perpustakaan digital kami. Mulai tanggal 1 bulan depan, jumlah buku yang dapat dipinjam sekaligus bertambah dari sebelumnya 3 buku menjadi 5 buku, dan masa pinjam juga diperpanjang dari 1 minggu menjadi 2 minggu. Namun, jumlah buku yang dapat dipesan (reservasi) tidak berubah dari sebelumnya, tetap maksimal 3 buku.',
    en:'Thank you for using our digital library. Starting on the 1st of next month, the number of books you can borrow at once will increase from 3 to 5, and the lending period will extend from 1 week to 2 weeks. However, the reservation limit remains unchanged at 3 books.',
   },
  },
  {
   type:'paragraph',
   id:'p2',
   spans:[
    {id:'e3',text:'新[あたら]しいシステムの準備[じゅんび]のため、今月[こんげつ]三十日[さんじゅうにち]の夜[よる]十時[じゅうじ]から翌日[よくじつ]の朝[あさ]六時[ろくじ]まで、本[ほん]を借[か]りたり返[かえ]したりすることができなくなります。'},
    {id:'e4',text:'その間[あいだ]に読[よ]みたい本[ほん]がある方[かた]は、三十日[さんじゅうにち]の夜[よる]十時[じゅうじ]より前[まえ]に端末[たんまつ]へダウンロードしておいてください。'},
    {id:'e5',text:'なお、すでにダウンロード済[ず]みの本[ほん]は、作業中[さぎょうちゅう]でも問題[もんだい]なく読[よ]めるはずです。'},
   ],
   translation:{
    id:'Untuk persiapan sistem baru, mulai tanggal 30 bulan ini pukul 22.00 hingga pukul 06.00 pagi keesokan harinya, peminjaman dan pengembalian buku tidak dapat dilakukan. Bagi pengguna yang memiliki buku yang ingin dibaca selama waktu tersebut, silakan mengunduhnya terlebih dahulu ke perangkat sebelum pukul 22.00 tanggal 30. Sebagai catatan, buku yang sudah selesai diunduh seharusnya tetap dapat dibaca tanpa masalah selama pengerjaan berlangsung.',
    en:'Due to new system preparations, borrowing and returning books will be unavailable from 10:00 p.m. on the 30th of this month until 6:00 a.m. the next morning. If you have books you wish to read during that window, please download them to your device before 10:00 p.m. on the 30th. Already downloaded books should remain readable without issue during maintenance.',
   },
  },
 ],
 glossary:[
  {term:'貸出期間',reading:'かしだしきかん',meaning:{id:'masa peminjaman buku',en:'lending/borrowing period'}},
  {term:'翌日',reading:'よくじつ',meaning:{id:'hari berikutnya; keesokan harinya',en:'the following day'}},
  {term:'端末',reading:'たんまつ',meaning:{id:'perangkat (ponsel/tablet/e-reader)',en:'device (phone/tablet/reader)'}},
  {term:'ダウンロード済み',reading:'ダウンロードずみ',meaning:{id:'sudah selesai diunduh',en:'already downloaded'}},
 ],
 grammarLinks:[
  {objectiveId:'G012',pattern:'〜ことになる',note:{id:'Menyatakan kebijakan baru yang telah ditetapkan (五冊に増え…延びることになりました).',en:'Announces an officially decided policy change.'}},
  {objectiveId:'G001',pattern:'〜ようになる',note:{id:'Perubahan kondisi tidak dapat meminjam sementara (できなくなります).',en:'Describes temporary unavailability during maintenance.'}},
  {objectiveId:'G099',pattern:'〜ておく',note:{id:'Instruksi persiapan lebih dulu sebelum perawatan sistem (ダウンロードしておいてください).',en:'Advises downloading books ahead of maintenance.'}},
  {objectiveId:'G134',pattern:'〜はずだ',note:{id:'Perkiraan teknis bahwa buku terunduh tetap bisa dibaca (問題なく読めるはずです).',en:'States the expected behavior for already-downloaded books.'}},
 ],
 questions:[
  {
   id:'N4-R10-Q1',
   skill:'detail',
   prompt:'来月[らいげつ]一日[ついたち]から変[か]わることはどれですか。',
   options:[
    {id:'a',text:'予約[よやく]できる本[ほん]の数[かず]が三冊[さんさつ]から五冊[ごさつ]に増[ふ]える。'},
    {id:'b',text:'一度[いちど]に借[か]りられる本[ほん]の数[かず]が増[ふ]え、借[か]りられる期間[きかん]も長[なが]くなる。'},
    {id:'c',text:'毎晩[まいばん]夜[よる]十時[じゅうじ]から朝[あさ]六時[ろくじ]まで利用[りよう]できなくなる。'},
    {id:'d',text:'電子[でんし]図書館[としょかん]で本[ほん]を借[か]りるのにお金[かね]がかかるようになる。'},
   ],
   correctOptionId:'b',
   evidenceSpanIds:['e1','e2'],
   explanation:{
    id:'Paragraf 1 menjelaskan dua hal yang berubah mulai tanggal 1 bulan depan: batas pinjam naik dari 3 → 5 buku dan masa pinjam diperpanjang dari 1 → 2 minggu, sedangkan batas reservasi tetap 3 buku.',
    en:'Paragraph 1 states two changes from the 1st of next month: borrowing limit rises from 3 to 5 books and lending extends from 1 to 2 weeks, while reservations stay at 3.',
   },
   optionFeedback:{
    a:{id:'Jebakan tertukar! Yang naik ke 5 buku adalah batas PINJAM; batas RESERVASI (予約) tetap 3 buku.',en:'Swapped detail! Borrowing rises to 5 books; RESERVATIONS remain at 3.'},
    b:{id:'Tepat! Parafrase akurat dari 「三冊から五冊に増え、貸出期間も一週間から二週間に延びる」.',en:'Correct! Accurately paraphrases both the higher book limit and longer lending period.'},
    c:{id:'Gangguan pukul 22.00–06.00 hanya terjadi sekali pada malam tanggal 30 bulan ini, bukan setiap malam.',en:'The 10 p.m.–6 a.m. downtime is one night only (the 30th), not every night.'},
    d:{id:'Tidak ada informasi mengenai perubahan biaya layanan.',en:'No fee change is mentioned.'},
   },
  },
  {
   id:'N4-R10-Q2',
   skill:'inference',
   prompt:'今月[こんげつ]三十日[さんじゅうにち]の夜[よる]十一時[じゅういちじ]ごろに電子[でんし]図書館[としょかん]の本[ほん]を読[よ]みたい人[ひと]は、どうすればいいですか。',
   options:[
    {id:'a',text:'夜[よる]十時[じゅうじ]より前[まえ]に端末[たんまつ]へダウンロードしておく。'},
    {id:'b',text:'夜[よる]十一時[じゅういちじ]にサイトへ入[はい]って新[あたら]しい本[ほん]を借[か]りる。'},
    {id:'c',text:'作業中[さぎょうちゅう]は一切[いっさい]読[よ]めないので、朝[あさ]六時[ろくじ]まで待[ま]つしかない。'},
    {id:'d',text:'図書館[としょかん]の窓口[まどぐち]へ行[い]って紙[かみ]のカードを作[つく]る。'},
   ],
   correctOptionId:'a',
   evidenceSpanIds:['e3','e4','e5'],
   explanation:{
    id:'Pukul 23.00 tanggal 30 masuk jendela perawatan (22.00–06.00). Buku tidak bisa dipinjam saat itu, tetapi buku yang sudah diunduh sebelum pukul 22.00 tetap bisa dibaca tanpa masalah.',
    en:'11:00 p.m. on the 30th falls during maintenance (10 p.m.–6 a.m.). You cannot borrow then, but books downloaded before 10:00 p.m. remain readable.',
   },
   optionFeedback:{
    a:{id:'Tepat! Mengunduh lebih dulu sebelum pukul 22.00 membuat buku tetap bisa dibaca saat perawatan berlangsung.',en:'Correct! Downloading before 10 p.m. lets you read during maintenance.'},
    b:{id:'Pada pukul 23.00 sistem sedang perawatan sehingga tidak bisa meminjam atau mengembalikan buku.',en:'At 11 p.m. the system is down for maintenance, so borrowing is disabled.'},
    c:{id:'Salah! Kalimat terakhir memastikan buku yang sudah diunduh tetap dapat dibaca selama perawatan.',en:'False! The last sentence confirms already-downloaded books remain readable.'},
    d:{id:'Tidak ada instruksi datang ke loket atau membuat kartu kertas.',en:'Going to a counter or making a paper card is never mentioned.'},
   },
  },
 ],
};
