export default {
 id:'N4-R01',
 genre:'short',
 format:'email',
 unitRange:{from:'U01',to:'U10',label:{id:'Unit 01–10',en:'Units 01–10'}},
 title:{id:'Email Perubahan Waktu Rapat Proyek',en:'Project Meeting Reschedule Email'},
 subtitle:{id:'Email singkat rekan kerja mengenai penundaan rapat dan berkas yang diperlukan.',en:'A colleague’s short email about delaying a meeting and required documents.'},
 estimatedMinutes:2,
 documentHeader:{
  badge:'メール',
  from:'高橋[たかはし] 健太[けんた]',
  to:'営業部[えいぎょうぶ]のみなさん',
  subject:'本日[ほんじつ]の会議[かいぎ]の時間[じかん]変更[へんこう]について',
 },
 blocks:[
  {
   type:'paragraph',
   id:'p1',
   spans:[
    {text:'お疲[つか]れ様[さま]です。高橋[たかはし]です。'},
    {id:'e1',text:'本日[ほんじつ]十三時[じゅうさんじ]から予定[よてい]していた会議[かいぎ]ですが、部長[ぶちょう]の乗[の]っている電車[でんしゃ]が事故[じこ]で遅[おく]れているので、開始[かいし]時間[じかん]を十四時[じゅうよじ]に変更[へんこう]します。'},
   ],
   translation:{
    id:'Terima kasih atas kerja kerasnya. Saya Takahashi. Mengenai rapat yang dijadwalkan hari ini pukul 13.00, karena kereta yang dinaiki kepala departemen terlambat akibat kecelakaan, waktu mulainya diubah menjadi pukul 14.00.',
    en:'Thank you for your hard work. This is Takahashi. Regarding the meeting scheduled for 13:00 today, because the train the department manager is riding is delayed due to an accident, we are changing the start time to 14:00.',
   },
  },
  {
   type:'paragraph',
   id:'p2',
   spans:[
    {id:'e2',text:'会議室[かいぎしつ]は変[か]わらず、三階[さんがい]の小会議室[しょうかいぎしつ]です。'},
    {id:'e3',text:'なお、資料[しりょう]のコピーがまだの人[ひと]は、十四時[じゅうよじ]までに自分[じぶん]で準備[じゅんび]しておいてください。'},
    {id:'e4',text:'もし十四時[じゅうよじ]から出[で]られない場合[ばあい]は、このメールに返信[へんしん]してください。よろしくお願[ねが]いします。'},
   ],
   translation:{
    id:'Ruang rapatnya tidak berubah, tetap di ruang rapat kecil lantai 3. Selain itu, bagi yang belum memfotokopi materi, harap siapkan sendiri paling lambat pukul 14.00. Jika tidak bisa hadir mulai pukul 14.00, tolong balas email ini. Terima kasih.',
    en:'The meeting room remains unchanged: the small conference room on the 3rd floor. Also, if you have not yet copied the handouts, please prepare them yourself by 14:00. If you cannot attend from 14:00, please reply to this email. Thank you.',
   },
  },
 ],
 glossary:[
  {term:'変更',reading:'へんこう',meaning:{id:'perubahan',en:'change; modification'}},
  {term:'資料',reading:'しりょう',meaning:{id:'dokumen; materi rapat',en:'documents; handouts'}},
  {term:'準備しておく',reading:'じゅんびしておく',meaning:{id:'menyiapkan terlebih dahulu',en:'to prepare in advance'}},
  {term:'返信する',reading:'へんしんする',meaning:{id:'membalas (email/pesan)',en:'to reply'}},
 ],
 grammarLinks:[
  {objectiveId:'G063',pattern:'〜ので',note:{id:'Menjelaskan alasan objektif dan sopan penundaan rapat (遅れているので).',en:'Gives a polite, objective reason for delaying the meeting.'}},
  {objectiveId:'G060',pattern:'〜までに',note:{id:'Menyatakan tenggat waktu paling lambat persiapan dokumen (十四時までに).',en:'Sets the deadline by which materials must be ready (by 14:00).'}},
  {objectiveId:'G014',pattern:'可能形 (Potential form)',note:{id:'Bentuk potensial negatif pada syarat kehadiran (出られない場合 = jika tidak bisa hadir).',en:'Negative potential form expressing inability to attend.'}},
 ],
 questions:[
  {
   id:'N4-R01-Q1',
   skill:'detail',
   prompt:'会議[かいぎ]の時間[じかん]が変[か]わったのはどうしてですか。',
   options:[
    {id:'a',text:'三階[さんがい]の会議室[かいぎしつ]が使[つか]えないからです。'},
    {id:'b',text:'資料[しりょう]のコピーがまだ終[お]わっていないからです。'},
    {id:'c',text:'部長[ぶちょう]の電車[でんしゃ]が事故[じこ]で遅[おく]れているからです。'},
    {id:'d',text:'高橋[たかはし]さんが十三時[じゅうさんじ]から出[で]られないからです。'},
   ],
   correctOptionId:'c',
   evidenceSpanIds:['e1'],
   explanation:{
    id:'Alasan perubahan waktu dijelaskan jelas dengan pola 〜ので: kereta yang dinaiki kepala departemen (部長) terlambat karena kecelakaan.',
    en:'The reason is stated clearly with 〜ので: the department manager’s train is delayed due to an accident.',
   },
   optionFeedback:{
    a:{id:'Ruang rapat lantai 3 tidak berubah dan tetap dipakai (会議室は変わらず).',en:'The 3rd-floor conference room is unchanged and still in use.'},
    b:{id:'Fotokopi materi hanya pengingat tambahan bagi peserta yang belum siap, bukan penyebab rapat diundur.',en:'Copying handouts is just a reminder for attendees, not the cause of the delay.'},
    c:{id:'Tepat! Kalimat 「部長の乗っている電車が事故で遅れているので」 menyatakan alasannya secara langsung.',en:'Correct! The email states directly that the manager’s train is delayed by an accident.'},
    d:{id:'Bukan Takahashi yang berhalangan; yang terlambat adalah kereta kepala departemen.',en:'It is not Takahashi who cannot make 13:00; the manager’s train is delayed.'},
   },
  },
  {
   id:'N4-R01-Q2',
   skill:'match',
   prompt:'このメールを読[よ]んだ人[ひと]について、正[ただ]しいものはどれですか。',
   options:[
    {id:'a',text:'全員[ぜんいん]、このメールに返信[へんしん]しなければなりません。'},
    {id:'b',text:'資料[しりょう]がない人[ひと]は十四時[じゅうよじ]までに自分[じぶん]でコピーします。'},
    {id:'c',text:'高橋[たかはし]さんが全員[ぜんいん]の資料[しりょう]を用意[ようい]してくれます。'},
    {id:'d',text:'会議室[かいぎしつ]は別[べつ]の部屋[へや]に変[か]わりました。'},
   ],
   correctOptionId:'b',
   evidenceSpanIds:['e2','e3','e4'],
   explanation:{
    id:'Bagi peserta yang belum memfotokopi materi, mereka harus menyiapkannya sendiri sebelum pukul 14.00. Hanya yang tidak bisa hadir saja yang perlu membalas email.',
    en:'Attendees who do not have copies yet must prepare them themselves by 14:00. Only those who cannot attend need to reply.',
   },
   optionFeedback:{
    a:{id:'Jebakan syarat 「もし〜場合は」: hanya orang yang TIDAK bisa hadir pukul 14.00 yang diminta membalas, bukan semua orang.',en:'Conditional trap: only people who CANNOT attend at 14:00 are asked to reply, not everyone.'},
    b:{id:'Tepat! Sesuai dengan 「資料のコピーがまだの人は、十四時までに自分で準備しておいてください」.',en:'Correct! This matches the instruction to prepare your own copy by 14:00.'},
    c:{id:'Email meminta peserta menyiapkan sendiri (自分で準備して), bukan disiapkan oleh Takahashi.',en:'The email asks attendees to prepare copies themselves, not that Takahashi will do it.'},
    d:{id:'Ruang rapat tidak berubah (会議室は変わらず、三階の小会議室です).',en:'The meeting room did not change; it is still the 3rd-floor small room.'},
   },
  },
 ],
};
