export default {
 G085:{
  id:'G085',
  strandLabel:'Waktu, Aspek & Perubahan · Pengalaman Lampau (たことがある)',
  meaning:{
   heading:'Menyatakan pengalaman hidup yang pernah atau belum pernah dialami.',
   lead:'Mau cerita bahwa kamu **pernah** mendaki Gunung Fuji atau **belum pernah** makan natto? Pakailah ==V-たことがある== (**たことがあります**)! Kuncinya: pola ini bukan sekadar bercerita soal kemarin (`昨日[きのう]食[た]べました`), melainkan menyoroti **apakah pengalaman itu ada dalam riwayat hidupmu atau tidak**.',
   beforeAfter:{
    beforeLabel:'Kejadian lampau biasa (waktu tertentu)',
    beforeText:'去年[きょねん]、富士山[ふじさん]に登[のぼ]りました。',
    beforeIsJapanese:true,
    beforeSub:'Tahun lalu saya mendaki Gunung Fuji.',
    afterLabel:'Menyoroti pengalaman hidup (たことがある)',
    afterJa:'富士山[ふじさん]に==登[のぼ]ったことがあります==。',
    afterSub:'Saya pernah mendaki Gunung Fuji.',
   },
   breakdownTitle:'Bedah peran kalimat · V-た (termasuk だ) + ことがある',
   tokens:[
    {ja:'富士山[ふじさん]に登[のぼ]った',role:'Pengalaman (V-た)',literal:'mendaki Gunung Fuji'},
    {ja:'==ことがあります==',role:'Ada dalam riwayat hidup',literal:'pernah mengalami hal itu',focus:true},
   ],
   contextSignals:['〜たことがありますか (pernahkah?)','一度[いちど]も〜たことがありません (tak pernah sekali pun)','何度[なんど]も〜たことがある','V-た＋ことがある'],
  },
  formation:{
   heading:'Ubah kata kerja ke bentuk lampau biasa, lalu tambahkan ことがある.',
   lead:'Perhatikan bentuk negatifnya (“belum pernah”): **pertahankan V-た di depan**, lalu ubah bagian paling belakang menjadi ==ありません== (`北海道[ほっかいどう]へ==行[い]ったことがありません==` — jangan pernah `行[い]かなかったことがある`!). Untuk “sama sekali belum pernah”, pasangkan **一度[いちど]も** (“satu kali pun”) + **〜たことがありません**.',
   chainTitle:'V kamus → V-た / V-だ → + ことがあります / ありません',
   chainKind:'transform',
   steps:[
    {form:'登[のぼ]る · 読[よ]む · 乗[の]る',label:'Bentuk kamus'},
    {form:'登[のぼ]った · 読[よ]んだ · 乗[の]った',label:'Bentuk V-た / V-だ'},
    {form:'==登[のぼ]ったことがあります / ありません==',label:'Pernah / Belum pernah',focus:true},
   ],
   tables:[
    {
     heading:'Tiga bentuk praktis 〜たことがある',
     headers:['Maksud','Pola','Contoh kalimat','Arti'],
     rows:[
      {
       cells:['Pernah','V-た==ことがあります==','日本[にほん]の小説[しょうせつ]を==読[よ]んだことがあります==。','Saya pernah membaca novel Jepang.'],
       jaCols:[1,2],
       badge:{text:'Pengalaman',tone:'mint'},
      },
      {
       cells:['Bertanya pengalaman','V-た==ことがありますか==','着物[きもの]を==着[き]たことがありますか==。','Apakah kamu pernah memakai kimono?'],
       jaCols:[1,2],
      },
      {
       cells:['Belum pernah (sama sekali)','一度[いちど]も V-た==ことがありません==','一度[いちど]もスキーを==したことがありません==。','Saya sama sekali belum pernah bermain ski.'],
       jaCols:[1,2],
       badge:{text:'Tetap V-た!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Batas pemakaian penting:** Jangan memakai **〜たことがある** untuk kejadian **baru kemarin atau rutinitas harian** (`昨日[きのう]ラーメンを食[た]べたことがあります` terdengar janggal → cukup `昨日[きのう]ラーメンを食[た]べました`). Pakai 〜たことがある untuk pengalaman hidup yang layak disebut!',
   qa:[
    {speaker:'A',ja:'納豆[なっとう]を==食[た]べたことがありますか==。',translation:'Apakah kamu pernah makan natto?'},
    {speaker:'B',ja:'はい、一度[いちど]だけ==食[た]べたことがあります==。思[おも]ったよりおいしかったですよ。',translation:'Ya, pernah sekali saja. Lebih enak dari yang kukira lho.'},
   ],
  },
  examples:{
   heading:'Sangat hidup untuk perkenalan diri, obrolan wisata, kuliner, dan wawancara kerja.',
   lead:'Perhatikan bedanya satu bentuk verba dengan G086: **V-た＋ことがある** = “pernah mengalami”, sedangkan **V辞書形[じしょけい]＋ことがある** = “kadang-kadang terjadi”!',
   sentence:{
    label:'Kalimat · Berbagi pengalaman membaca',
    ja:'英語[えいご]で長[なが]い小説[しょうせつ]を==読[よ]んだことがあります==。',
    translation:'Saya pernah membaca novel panjang dalam bahasa Inggris.',
    note:'読[よ]む → 読[よ]んだ (akhiran だ) + ことがあります.',
   },
   dialogue:{
    label:'Percakapan · Obrolan soal pengalaman wisata ke Jepang',
    turns:[
     {speaker:'A',ja:'アリさんは京都[きょうと]へ==行[い]ったことがありますか==。',translation:'Ali, apakah kamu pernah pergi ke Kyoto?'},
     {speaker:'B',ja:'いいえ、まだ一度[いちど]も==行[い]ったことがありません==。秋[あき]にぜひ行[い]ってみたいです。',translation:'Belum, sama sekali belum pernah. Musim gugur nanti saya ingin sekali coba ke sana.'},
    ],
    note:'まだ一度[いちど]も〜たことがありません (“masih belum pernah sekali pun”) adalah jawaban negatif paling natural.',
   },
   reading:{
    label:'Bacaan singkat · Kenangan pertunjukan musik sekolah',
    ja:'私[わたし]は中学生[ちゅうがくせい]のとき、大[おお]きいホールでピアノを==弾[ひ]いたことがあります==。あんなにたくさんの人[ひと]の前[まえ]に==立[た]ったことがなかった==ので、とても緊張[きんちょう]しました。今[いま]でも大切[たいせつ]な思[おも]い出[で]です。',
    translation:'Waktu SMP, saya pernah bermain piano di aula besar. Karena sebelumnya belum pernah berdiri di depan orang sebanyak itu, saya gugup sekali. Sampai sekarang itu tetap jadi kenangan berharga.',
    note:'弾[ひ]いたことがあります (pernah) dan 立[た]ったことがなかった (sebelum momen itu belum pernah).',
   },
   comparison:{
    heading:'Perbandingan · V-たことがある (Pernah) vs V辞書形[じしょけい]ことがある (Kadang)',
    columns:[
     {label:'V-た＋ことがある',tone:'mint'},
     {label:'V kamus / V-ない＋ことがある',tone:'sky'},
    ],
    rows:[
     {aspect:'Arti',cells:['**Pernah** mengalami (riwayat hidup)','**Kadang-kadang** terjadi / dilakukan']},
     {aspect:'Bentuk negatif',cells:['`V-た==ことがない==` (“belum pernah”)','`V-==ないことがある==` (“kadang tidak…”)' ]},
     {aspect:'Contoh',ja:true,cells:['遅刻[ちこく]==したことがあります==。','たまに遅刻[ちこく]==することがあります==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'“Belum pernah” tetap memakai V-た + ことがありません!',
     wrong:'私[わたし]は北海道[ほっかいどう]へ行[い]かなかったことがあります。',
     right:'私[わたし]は北海道[ほっかいどう]へ==行[い]ったことがありません==。',
     reason:'Negasi untuk “belum pernah” diletakkan pada **ありません**, sementara verba depan tetap **V-た** (`行[い]ったことがありません`).',
    },
    {
     kind:'boundary',
     badge:'Jangan pakai たことがある untuk kejadian baru kemarin',
     wrong:'昨日[きのう]、駅前[えきまえ]のスーパーでりんごを買[か]ったことがあります。',
     right:'昨日[きのう]、駅前[えきまえ]のスーパーでりんごを==買[か]いました==。',
     reason:'Kejadian spesifik kemarin cukup pakai bentuk lampau biasa (`買[か]いました`), bukan pola pengalaman hidup `〜たことがある`.',
    },
   ],
  },
  writing:{
   heading:'Ceritakan satu pengalaman menarik yang pernah (atau belum pernah) kamu alami memakai 〜たことがある!',
   prompt:'Tulis 1–2 kalimat memakai V-たことがあります atau 一度[いちど]も V-たことがありません.',
   starter:'私[わたし]は（pengalaman V-た）==ことがあります / ことがありません==。',
   aids:[
    {ja:'一度[いちど]だけ',meaning:'hanya sekali'},
    {ja:'何度[なんど]も',meaning:'berkali-kali'},
    {ja:'まだ一度[いちど]も',meaning:'masih belum pernah sekali pun'},
    {ja:'行[い]ったことがあります',meaning:'pernah pergi'},
    {ja:'食[た]べたことがありません',meaning:'belum pernah makan'},
   ],
   placeholder:'Tulis pengalaman hidupmu dengan 〜たことがある di sini…',
   rubric:[
    'Menggunakan bentuk V-た / V-だ langsung sebelum ことがある.',
    'Meletakkan negasi di ありません (tetap V-た di depan) untuk makna “belum pernah”.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pernah',value:'V-た / V-だ + ==ことがあります==',isJa:true},
    {key:'Belum pernah',value:'V-た / V-だ + ==ことがありません==',isJa:true},
    {key:'Penekanan',value:'一度[いちど]も 〜た==ことがありません==',isJa:true},
    {key:'Beda G086',value:'V-た = pernah · V kamus = kadang-kadang'},
   ],
   exceptionTitle:'Pertahankan V-た saat bilang “belum pernah”!',
   exceptionBody:'Jangan ubah verba depan ke bentuk ない (`行[い]かなかったことがある` berarti “kadang tidak pergi”!). Untuk belum pernah: **行[い]ったことがありません**.',
   reminder:{ja:'富士山[ふじさん]に==登[のぼ]ったことがあります==。',translation:'Saya pernah mendaki Gunung Fuji.'},
   relatedTitle:'Keluarga pengalaman & frekuensi',
   related:[
    {ja:'Vる＋ことがある',meaning:'kadang-kadang terjadi'},
    {ja:'〜てみる',meaning:'mencoba melakukan'},
    {ja:'〜たばかり',meaning:'baru saja (terasa baru)'},
   ],
  },
  practiceLead:'Gunakan bentuk V-た/V-だ sebelum ことがある, dan pertahankan V-た sambil menegasikan ありません untuk menyatakan “belum pernah”.',
 },

 G086:{
  id:'G086',
  strandLabel:'Waktu, Aspek & Perubahan · Kadang Terjadi (ことがある)',
  meaning:{
   heading:'Menyatakan suatu kejadian atau kebiasaan sesekali terjadi atau tidak dilakukan.',
   lead:'Mau cerita bahwa kamu **kadang-kadang** telat bangun, atau **ada kalanya** kamu tidak sarapan kalau sedang sibuk? Ganti bentuk `V-た` dari G085 menjadi **bentuk kamus (`V辞書形[じしょけい]`) atau `V-ない`** → ==Vる / Vない＋ことがある==! Kata keterangan seperti **たまに** atau **ときどき** (“kadang-kadang”) sangat akrab dengannya.',
   beforeAfter:{
    beforeLabel:'Kebiasaan rutin / selalu dilakukan',
    beforeText:'週末[しゅうまつ]は家[いえ]で映画[えいが]を見[み]ます。',
    beforeIsJapanese:true,
    beforeSub:'Akhir pekan saya menonton film di rumah (rutin).',
    afterLabel:'Kadang-kadang terjadi pada sebagian kesempatan (Vる＋ことがある)',
    afterJa:'週末[しゅうまつ]は家[いえ]で映画[えいが]を==見[み]ることがあります==。',
    afterSub:'Di akhir pekan ada kalanya saya menonton film di rumah.',
   },
   breakdownTitle:'Bedah peran kalimat · (V kamus / V-ない) + ことがあります',
   tokens:[
    {ja:'忙[いそが]しいとき、',role:'Kondisi pemicu',literal:'saat sibuk'},
    {ja:'朝[あさ]ごはんを食[た]べない',role:'Tidak dilakukan (V-ない)',literal:'tidak sarapan'},
    {ja:'==ことがあります==',role:'“Ada kalanya / kadang”',literal:'hal itu ada kalanya terjadi',focus:true},
   ],
   contextSignals:['たまに〜ことがあります','ときどき〜ことがあります','V-ない＋ことがあります (kadang tidak…)','V辞書形[じしょけい]＋ことがあります'],
  },
  formation:{
   heading:'Sambungkan kata kerja kamus atau bentuk ない ke ことがある.',
   lead:'Perhatikan posisi negatifnya yang super rapi: untuk mengatakan **“kadang TIDAK ikut”**, taruh bentuk negatif **V-ない di depan こと** lalu tetap akhiri dengan ==あります== (`参加[さんか]==しないことがあります==`)! Jangan pernah mengubah `あります` jadi `ありません` atau memakai bentuk sopan `ますことがある`!',
   chainTitle:'(V辞書形 / V-ない) + ことがあります',
   chainKind:'formula',
   steps:[
    {form:'V辞書形[じしょけい] (kadang terjadi)',label:'行[い]く · 忘[わす]れる · 遅[おく]れる'},
    {form:'V-ない (kadang tidak dilakukan)',label:'食[た]べない · 参加[さんか]しない · 眠[ねむ]れない'},
    {form:'==＋ ことがあります==',label:'忘[わす]れることがあります · 食[た]べないことがあります',focus:true},
   ],
   tables:[
    {
     heading:'Positif vs Negatif di dalam pola 〜ことがある',
     headers:['Maksud','Pola','Contoh kalimat','Arti'],
     rows:[
      {
       cells:['Kadang terjadi','V辞書形[じしょけい] + ==ことがあります==','冬[ふゆ]はこの町[まち]でも雪[ゆき]が==降[ふ]ることがあります==。','Di musim dingin, kota ini pun kadang turun salju.'],
       jaCols:[1,2],
       badge:{text:'V kamus',tone:'mint'},
      },
      {
       cells:['Kadang TIDAK dilakukan','V-ない + ==ことがあります==','仕事[しごと]が忙[いそが]しくて、昼[ひる]ごはんを==食[た]べないことがあります==。','Saking sibuk kerja, kadang saya tidak makan siang.'],
       jaCols:[1,2],
       badge:{text:'V-ない + あります!',tone:'sand'},
      },
      {
       cells:['Jebakan! Beda dengan V-た','V-た + ことがあります','去年[きょねん]この町[まち]で雪[ゆき]が==降[ふ]ったことがあります==。','Pernah turun salju (pengalaman, G085!).'],
       jaCols:[1,2],
       badge:{text:'Beda V-た!',tone:'sky'},
      },
     ],
    },
   ],
   constraintNote:'**Aturan penting:** **Jangan** memakai bentuk sopan di depan こと (`行[い]きますことがあります` × → **行[い]くことがあります** ✓). Selalu pertahankan bentuk biasa di depan こと, dan letakkan kesopanan hanya pada **あります** di ujung kalimat!',
   qa:[
    {speaker:'A',ja:'毎日[まいにち]自炊[じすい]しているんですか。',translation:'Apakah kamu masak sendiri setiap hari?'},
    {speaker:'B',ja:'たいてい作[つく]りますが、疲[つか]れた日[ひ]は外[そと]で==食[た]べることがあります==。',translation:'Biasanya masak, tapi di hari yang lelah kadang saya makan di luar.'},
   ],
  },
  examples:{
   heading:'Sangat alami untuk menjelaskan kebiasaan tidak mutlak, fenomena cuaca, dan kendala kerja sesekali.',
   lead:'Perhatikan bahwa **V-ない＋ことがあります** sangat berguna untuk menjelaskan pengecualian secara sopan dan realistis (“ada kalanya saya tidak bisa ikut”).',
   sentence:{
    label:'Kalimat · Pengecualian jadwal kegiatan',
    ja:'仕事[しごと]が遅[おそ]くなると、練習[れんしゅう]に==参加[さんか]しないことがあります==。',
    translation:'Kalau pekerjaan selesai larut, ada kalanya saya tidak ikut latihan.',
    note:'参加[さんか]しない (V-ない) + ことがあります = “kadang tidak ikut”.',
   },
   dialogue:{
    label:'Percakapan · Mengingatkan kemungkinan telat kereta',
    turns:[
     {speaker:'A',ja:'この路線[ろせん]は朝[あさ]いつも時間[じかん]どおりに来[き]ますか。',translation:'Jalur kereta ini pagi-pagi selalu datang tepat waktu nggak?'},
     {speaker:'B',ja:'ふつうは大丈夫[だいじょうぶ]ですが、雨[あめ]の日[ひ]は五分[ごふん]くらい==遅[おく]れることがあります==よ。',translation:'Biasanya aman, tapi di hari hujan kadang telat sekitar lima menit lho.'},
    ],
    note:'遅[おく]れることがあります menjelaskan kemungkinan sesekali secara tenang dan informatif.',
   },
   reading:{
    label:'Bacaan singkat · Pola tidur saat minggu sibuk',
    ja:'私[わたし]はふだん夜[よる]十一時[じゅういちじ]ごろ寝[ね]ますが、締[し]め切[き]りの前[まえ]は夜中[よなか]までパソコンに向[む]かって==いることがあります==。そんな日[ひ]は、次[つぎ]の朝[あさ]コーヒーを飲[の]んでもなかなか==起[お]きられないことがあります==。',
    translation:'Biasanya saya tidur sekitar jam sebelas malam, tapi menjelang tenggat waktu kadang saya masih di depan laptop sampai tengah malam. Di hari seperti itu, besok paginya meski minum kopi pun kadang saya susah bangun.',
    note:'Memakai ていることがあります dan bentuk potensial negatif 起[お]きられないことがあります.',
   },
   comparison:{
    heading:'Perbandingan · V-ないことがあります vs V-たことがありません',
    columns:[
     {label:'V-ない＋ことがあります',tone:'mint'},
     {label:'V-た＋ことがありません',tone:'sky'},
    ],
    rows:[
     {aspect:'Arti',cells:['**Kadang-kadang tidak** melakukan','**Belum pernah** melakukan sama sekali']},
     {aspect:'Letak bentuk negatif',cells:['Di **verba depan** (`食[た]べない`) + `あります`','Di **verba belakang** (`ありません`) dengan `V-た`']},
     {aspect:'Contoh',ja:true,cells:['朝[あさ]ごはんを==食[た]べないことがあります==。','フランス料理[りょうり]を==食[た]べたことがありません==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'“Kadang tidak…” memakai V-ない + あります, bukan ありません!',
     wrong:'忙[いそが]しいときは、会議[かいぎ]に出[で]たことがありません。',
     right:'忙[いそが]しいときは、会議[かいぎ]に==出[で]ないことがあります==。',
     reason:'`出[で]たことがありません` berarti “belum pernah menghadiri rapat sekali pun”! Untuk “kadang tidak hadir”, pakai **出[で]ないことがあります**.',
    },
    {
     kind:'boundary',
     badge:'Jangan pakai bentuk ます di depan こと!',
     wrong:'たまに図書館[としょかん]で勉強[べんきょう]しますことがあります。',
     right:'たまに図書館[としょかん]で==勉強[べんきょう]することがあります==。',
     reason:'Verba sebelum こと wajib **bentuk biasa** (`勉強[べんきょう]する`), lalu taruh `あります` di akhir.',
    },
   ],
  },
  writing:{
   heading:'Ceritakan satu hal yang kadang-kadang terjadi (atau kadang tidak kamu lakukan) dalam keseharianmu!',
   prompt:'Tulis 1–2 kalimat memakai V辞書形[じしょけい]＋ことがあります atau V-ない＋ことがあります.',
   starter:'（kondisi）とき、（V kamus / V-ない）==ことがあります==。',
   aids:[
    {ja:'たまに',meaning:'sesekali'},
    {ja:'ときどき',meaning:'kadang-kadang'},
    {ja:'食[た]べないことがあります',meaning:'kadang tidak makan'},
    {ja:'遅[おく]れることがあります',meaning:'kadang terlambat'},
    {ja:'忘[わす]れることがあります',meaning:'kadang lupa'},
   ],
   placeholder:'Tulis kebiasaan sesekalimu dengan 〜ことがあります di sini…',
   rubric:[
    'Menggunakan bentuk biasa V辞書形[じしょけい] atau V-ない (bukan ます) sebelum ことがあります.',
    'Menyatakan kejadian yang terjadi pada sebagian kesempatan (bukan pengalaman lampau V-た).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Kadang lakukan',value:'==V辞書形[じしょけい]== + ==ことがあります==',isJa:true},
    {key:'Kadang tidak',value:'==V-ない== + ==ことがあります==',isJa:true},
    {key:'Kata penanda',value:'たまに · ときどき',isJa:true},
    {key:'Beda G085',value:'V-た＋ことがある = pernah mengalami'},
   ],
   exceptionTitle:'Cek letak negatifnya!',
   exceptionBody:'**V-ない＋あります** = kadang tidak melakukan. **V-た＋ありません** = belum pernah melakukan. Jangan tertukar!',
   reminder:{ja:'忙[いそが]しい日[ひ]は、昼[ひる]ごはんを==食[た]べないことがあります==。',translation:'Di hari yang sibuk, kadang saya tidak makan siang.'},
   relatedTitle:'Keluarga frekuensi & pengalaman',
   related:[
    {ja:'V-たことがある',meaning:'pernah mengalami'},
    {ja:'〜たり〜たりする',meaning:'melakukan ini dan itu'},
    {ja:'〜ことにしている',meaning:'membiasakan diri'},
   ],
  },
  practiceLead:'Gunakan bentuk biasa V辞書形[じしょけい] atau V-ない sebelum ことがあります, dan bedakan “kadang tidak” (V-ない＋あります) dari “belum pernah” (V-た＋ありません).',
 },

 G087:{
  id:'G087',
  strandLabel:'Perbandingan & Jumlah · Contoh Kegiatan (たり〜たりする)',
  meaning:{
   heading:'Menyebut beberapa kegiatan sebagai contoh dari kebiasaan atau pengalaman.',
   lead:'Ditanya “Akhir pekan kemarin ngapain aja?” Kamu tidak perlu merinci semua kegiatan dari pagi sampai malam secara berurutan! Cukup ambil 2 contoh utama lalu sambungkan dengan ==〜たり〜たりする== (`写真[しゃしん]を==選[えら]んだり==、昔[むかし]の話[はなし]を==したりしました==`)—menyiratkan masih ada kegiatan lain selain dua contoh itu.',
   beforeAfter:{
    beforeLabel:'Urutan kronologis ketat (V-て、V-ます)',
    beforeText:'写真[しゃしん]を選[えら]んで、昔[むかし]の話[はなし]をしました。',
    beforeIsJapanese:true,
    beforeSub:'Saya memilih foto, lalu (sesudah itu) bercerita soal masa lalu.',
    afterLabel:'Daftar contoh kegiatan non-berurutan (たり〜たりする)',
    afterJa:'写真[しゃしん]を==選[えら]んだり==、昔[むかし]の話[はなし]を==したりしました==。',
    afterSub:'Kami melakukan hal seperti memilih foto, bercerita soal masa lalu, dan sebagainya.',
   },
   breakdownTitle:'Bedah peran kalimat · V1-たり + V2-たり + する (penentu waktu)',
   tokens:[
    {ja:'写真[しゃしん]を選[えら]ん==だり==、',role:'Contoh 1 (V-だ + り)',literal:'memilih foto,',focus:true},
    {ja:'昔[むかし]の話[はなし]をし==たり==',role:'Contoh 2 (V-た + り)',literal:'bercerita masa lalu,',focus:true},
    {ja:'==しました==',role:'Penentu waktu & sopan',literal:'dan sebagainya (lampau)',focus:true},
   ],
   contextSignals:['V1-たり、V2-たりします (kebiasaan)','V1-たり、V2-たりしました (lampau)','V1-たり、V2-たりしたい (ingin…)','V-だり (読[よ]んだり・飲[の]んだり)'],
  },
  formation:{
   heading:'Ubah tiap kata kerja ke bentuk lampau ditambah り, lalu tutup dengan する.',
   lead:'Aturannya satu langkah super bersih: ambil **bentuk V-た / V-だ** lalu tempel **り** (`撮[と]った → 撮[と]っ==たり==`, `選[えら]んだ → 選[えら]ん==だり==`, `した → し==たり==`), dan **tutup kalimat dengan する**! Ingat: meskipun setiap たり berasal dari V-た, **waktu kalimat sepenuhnya ditentukan oleh する di ujung** (`します` = kebiasaan, `しました` = lampau, `したい` = keinginan)!',
   chainTitle:'V-た / V-だ → + り → … + する / します / しました',
   chainKind:'transform',
   steps:[
    {form:'撮[と]る · 選[えら]ぶ · する',label:'Bentuk kamus'},
    {form:'撮[と]った · 選[えら]んだ · した',label:'Bentuk V-た / V-だ'},
    {form:'==撮[と]ったり、選[えら]んだりします==',label:'＋ り ＋ する (penutup wajib!)',focus:true},
   ],
   tables:[
    {
     heading:'Contoh たり〜たりする lintas waktu & bentuk',
     headers:['Waktu / Maksud','Penutup する','Contoh kalimat','Arti'],
     rows:[
      {
       cells:['Kebiasaan rutin','==します==','休[やす]みの日[ひ]は本[ほん]を==読[よ]んだり==、散歩[さんぽ]==したりします==。','Di hari libur saya baca buku, jalan-jalan, dan sebagainya.'],
       jaCols:[1,2],
       badge:{text:'Kebiasaan!',tone:'mint'},
      },
      {
       cells:['Pengalaman lampau','==しました==','旅行[りょこう]では温泉[おんせん]に==入[はい]ったり==、おいしいものを==食[た]べたりしました==。','Saat liburan kami berendam onsen, makan enak, dll.'],
       jaCols:[1,2],
      },
      {
       cells:['Keinginan / Rencana','==したいです==','次[つぎ]の連休[れんきゅう]は映画[えいが]を==見[み]たり==、部屋[へや]を==片付[かたづ]けたりしたい==です。','Libur panjang nanti saya ingin nonton film, beres-beres, dll.'],
       jaCols:[1,2],
       badge:{text:'Bebas konjugasi!',tone:'sky'},
      },
     ],
    },
   ],
   constraintNote:'**Aturan bacaan penting:** **〜たり〜たりする** hanya memberi **sampel contoh kegiatan**—tidak menyatakan urutan kronologis (mana yang duluan), tidak menyatakan seluruh daftar selesai hanya 2 itu, dan **WAJIB ditutup する** setelah たり terakhir!',
   qa:[
    {speaker:'A',ja:'日曜日[にちようび]はいつも何[なに]をしていますか。',translation:'Hari Minggu kamu biasanya ngapain saja?'},
    {speaker:'B',ja:'掃除[そうじ]を==したり==、スーパーへ買[か]い物[もの]に==行[い]ったりします==。',translation:'Saya beberes rumah, pergi belanja ke supermarket, dan semacamnya.'},
   ],
  },
  examples:{
   heading:'Sangat luwes untuk menceritakan liburan, rutinitas akhir pekan, dan contoh aktivitas tanpa harus kaku berurutan.',
   lead:'Perhatikan: untuk verba yang bentuk た-nya berbunyi **だ** (`飲[の]んだ`, `読[よ]んだ`, `泳[およ]いだ`, `選[えら]んだ`), bentuk たり-nya pun otomatis memakai **だり** (`飲[の]んだり`, `選[えら]んだり`)!',
   sentence:{
    label:'Kalimat · Berbagi kenangan bersama teman',
    ja:'みんなで写真[しゃしん]を==選[えら]んだり==、昔[むかし]の話[はなし]を==したりしました==。',
    translation:'Kami semua melakukan hal seperti memilih foto dan mengobrol soal masa lalu.',
    note:'選[えら]ぶ → 選[えら]んだ → 選[えら]んだり (だり!), ditutup しました untuk masa lalu.',
   },
   dialogue:{
    label:'Percakapan · Menceritakan aktivitas liburan di Okinawa',
    turns:[
     {speaker:'A',ja:'沖縄[おきなわ]旅行[りょこう]、どうでしたか。',translation:'Wisata ke Okinawa kemarin bagaimana?'},
     {speaker:'B',ja:'最高[さいこう]でした！きれいな海[うみ]で==泳[およ]いだり==、おいしい沖縄[おきなわ]そばを==食[た]べたりしました==。',translation:'Seru banget! Kami berenang di laut yang indah, makan soba Okinawa enak, dan macam-macam lagi.'},
    ],
    note:'泳[およ]ぐ → 泳[およ]いだ → 泳[およ]いだり (tetap bunyi だり!).',
   },
   reading:{
    label:'Bacaan singkat · Cara menikmati hari hujan di rumah',
    ja:'雨[あめ]の日[ひ]の週末[しゅうまつ]は、外[そと]へ出[で]かけないで家[いえ]でゆっくり過[す]ごします。好[す]きな音楽[おんがく]を==聞[き]いたり==、新[あたら]しいレシピでお菓子[かし]を==作[つく]ったりします==。たまには何[なに]もしないで==ごろごろしたりする==のもいいものです。',
    translation:'Akhir pekan yang hujan saya habiskan santai di rumah tanpa keluar. Saya mendengarkan musik favorit, membuat kue dengan resep baru, dan semacamnya. Sesekali bermalas-malasan tanpa melakukan apa pun juga enak lho.',
    note:'Semua たり ditutup します / する karena menggambarkan kebiasaan berulang, bukan masa lalu!',
   },
   comparison:{
    heading:'Perbandingan · 〜たり〜たりする vs V1-て、V2-ます',
    columns:[
     {label:'V1-たり、V2-たりする',tone:'mint'},
     {label:'V1-て、V2-ます',tone:'sky'},
    ],
    rows:[
     {aspect:'Urutan waktu',cells:['**Tidak mementingkan urutan** (sampel acak)','**Berurutan kronologis** (V1 dulu → lalu V2)']},
     {aspect:'Kelengkapan daftar',cells:['**Hanya contoh** (mungkin ada kegiatan ke-3, ke-4)','Cenderung menyebut rangkaian langkah utuh']},
     {aspect:'Contoh',ja:true,cells:['歌[うた]っ==たり==踊[おど]っ==たりしました==。','手[て]を==洗[あら]って==、ごはんを==食[た]べました==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Bentuk dari V-た/V-だ, bukan V kamus atau V-て!',
     wrong:'公園[こうえん]で写真[しゃしん]を撮[と]ってり、ベンチで本[ほん]を読[よ]むたりしました。',
     right:'公園[こうえん]で写真[しゃしん]を==撮[と]ったり==、ベンチで本[ほん]を==読[よ]んだりしました==。',
     reason:'Selalu ambil **bentuk V-た / V-だ** lalu tambah **り** (`撮[と]った → 撮[と]ったり`, `読[よ]んだ → 読[よ]んだり`), tidak pernah `ってり` atau `むたり`.',
    },
    {
     kind:'boundary',
     badge:'Jangan lupa penutup する setelah たり terakhir!',
     wrong:'休[やす]みの日[ひ]は映画[えいが]を見[み]たり、買[か]い物[もの]に行[い]ったりです。',
     right:'休[やす]みの日[ひ]は映画[えいが]を==見[み]たり==、買[か]い物[もの]に==行[い]ったりします==。',
     reason:'Setelah たり terakhir wajib ditutup kata kerja **する / します / しました** (bukan langsung です).',
    },
   ],
  },
  writing:{
   heading:'Ceritakan 2 contoh kegiatan favoritmu di akhir pekan atau liburan terakhir memakai 〜たり〜たりする!',
   prompt:'Tulis 1–2 kalimat memakai V1-たり、V2-たりします (kebiasaan) atau しました (lampau).',
   starter:'（waktu）は、（V1-た）==り==、（V2-た）==りします / しました==。',
   aids:[
    {ja:'本[ほん]を読[よ]んだり',meaning:'membaca buku'},
    {ja:'音楽[おんがく]を聞[き]いたり',meaning:'mendengarkan musik'},
    {ja:'買[か]い物[もの]をしたり',meaning:'berbelanja'},
    {ja:'友達[ともだち]と会[あ]ったり',meaning:'bertemu teman'},
    {ja:'〜たりします / しました',meaning:'dan sebagainya'},
   ],
   placeholder:'Tulis contoh kegiatanmu dengan 〜たり〜たりする di sini…',
   rubric:[
    'Membentuk tiap たり dari V-た / V-だ (bukan bentuk kamus atau て).',
    'Menutup kalimat dengan する / します / しました sesuai waktu kalimat.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola',value:'V1-==たり==、V2-==たり== + ==する==',isJa:true},
    {key:'Bentuk だり',value:'読[よ]ん==だり== · 飲[の]ん==だり== · 泳[およ]い==だり==',isJa:true},
    {key:'Waktu kalimat',value:'Ditentukan penutup ==する== (`します` / `しました`)',isJa:true},
    {key:'Makna',value:'Contoh kegiatan (tidak berurutan / tidak lengkap)'},
   ],
   exceptionTitle:'Selalu V-た/だ + り, tutup dengan する!',
   exceptionBody:'Meski memakai pangkal た, **〜たり〜たりします** bisa berarti kebiasaan sekarang—tense ditentukan oleh **する** di akhir!',
   reminder:{ja:'週末[しゅうまつ]は掃除[そうじ]を==したり==、映画[えいが]を==見[み]たりします==。',translation:'Di akhir pekan saya bersih-bersih, menonton film, dan sebagainya.'},
   relatedTitle:'Keluarga daftar & aktivitas',
   related:[
    {ja:'V1-て、V2',meaning:'urutan langkah kronologis'},
    {ja:'〜し、〜し',meaning:'menyebut beberapa alasan/sifat'},
    {ja:'〜ことがある',meaning:'kadang-kadang terjadi'},
   ],
  },
  practiceLead:'Bentuk たり/だり dari bentuk V-た/V-だ, tutup wajib dengan する sesuai waktu kalimat, dan ingat maknanya hanya menyebut contoh kegiatan.',
 },

 G088:{
  id:'G088',
  strandLabel:'Waktu, Aspek & Perubahan · Masih Terasa Baru (たばかり)',
  meaning:{
   heading:'Menyatakan suatu kejadian menurut perasaan penutur masih terasa baru saja lewat.',
   lead:'Baru pindah rumah minggu lalu, baru menikah bulan lalu, atau baru mulai kerja di perusahaan tiga bulan lalu—tapi di hatimu semua masih terasa **“baru saja!”**? Pakailah ==V-たばかりだ== (**たばかりです**)! Bedanya dengan 〜たところ (G089): **たばかり bergantung pada rasa baru di hati pembicara**, jadi sah dipakai untuk kemarin, minggu lalu, bahkan setahun lalu!',
   beforeAfter:{
    beforeLabel:'Keterangan lampau netral',
    beforeText:'先週[せんしゅう]、この町[まち]に引[ひ]っ越[こ]しました。',
    beforeIsJapanese:true,
    beforeSub:'Minggu lalu saya pindah ke kota ini.',
    afterLabel:'Menekankan masih terasa sangat baru (たばかり)',
    afterJa:'先週[せんしゅう]、この町[まち]に==引[ひ]っ越[こ]したばかりです==。',
    afterSub:'Saya baru saja pindah ke kota ini minggu lalu (masih serba baru!).',
   },
   breakdownTitle:'Bedah peran kalimat · V-た + ばかりです',
   tokens:[
    {ja:'先週[せんしゅう]、',role:'Waktu nyata kejadian',literal:'minggu lalu'},
    {ja:'この町[まち]に引[ひ]っ越[こ]した',role:'Sudah selesai (V-た)',literal:'pindah ke kota ini'},
    {ja:'==ばかりです==',role:'Masih terasa baru (subjektif)',literal:'baru saja!',focus:true},
   ],
   contextSignals:['先週[せんしゅう]〜たばかりです','さっき〜たばかりです','〜たばかりのN (N yang baru saja…)','〜たばかりなので (karena baru saja…)'],
  },
  formation:{
   heading:'Ubah kata kerja ke bentuk lampau biasa, lalu tambahkan ばかりだ.',
   lead:'Perhatikan: **ばかり** berfungsi mirip **nomina / kata sifat な**! Jadi kalau mau menyambungkannya ke nomina gunakan ==の== (`買[か]った==ばかりの==靴[くつ]` = “sepatu yang baru saja dibeli”), dan sebelum **ので / なのに** gunakan ==な== (`始[はじ]めた==ばかりなので==` = “karena baru saja mulai”)!',
   chainTitle:'V kamus → V-た / V-だ → + ばかりです / ばかりのN',
   chainKind:'transform',
   steps:[
    {form:'引[ひ]っ越[こ]す · 買[か]う · 始[はじ]める',label:'Bentuk kamus'},
    {form:'引[ひ]っ越[こ]した · 買[か]った · 始[はじ]めた',label:'Bentuk V-た'},
    {form:'==引[ひ]っ越[こ]したばかりです==',label:'Baru saja pindah (masih terasa baru)',focus:true},
   ],
   tables:[
    {
     heading:'Pemakaian 〜たばかり di akhir dan tengah kalimat',
     headers:['Posisi','Pola','Contoh kalimat','Arti'],
     rows:[
      {
       cells:['Akhir kalimat','V-た==ばかりです==','先月[せんげつ]、日本[にほん]へ==来[き]たばかりです==。','Saya baru saja datang ke Jepang bulan lalu.'],
       jaCols:[1,2],
       badge:{text:'Rasa baru!',tone:'mint'},
      },
      {
       cells:['Memodifikasi nomina','V-た==ばかりの== + N','==買[か]ったばかりの==傘[かさ]をなくしてしまいました。','Saya malah menghilangkan payung yang baru saja kubeli.'],
       jaCols:[1,2],
       badge:{text:'ばかりのN',tone:'sky'},
      },
      {
       cells:['Sebelum ので / のに','V-た==ばかりなので==','日本語[にほんご]は==始[はじ]めたばかりなので==、まだ難[むずか]しいです。','Karena baru saja mulai belajar bahasa Jepang, masih sulit.'],
       jaCols:[1,2],
       badge:{text:'ばかりなので',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Jebakan kembar 〜ばかり:** Awas jangan tertukar dengan **V-てばかりいる** (G105)! **V-**==た==**ばかり** = “baru saja terjadi” (`食[た]べ==た==ばかり` = baru saja makan), sedangkan **V-**==て==**ばかりいる** = “melulu / terus-terusan melakukan” (`食[た]べ==て==ばかりいる` = kerjanya makan melulu)!',
   qa:[
    {speaker:'A',ja:'この辺[あた]りの道[みち]、もう覚[おぼ]えましたか。',translation:'Jalanan sekitar sini sudah hafal?'},
    {speaker:'B',ja:'いいえ、先週[せんしゅう]==引[ひ]っ越[こ]してきたばかり==なので、まだよく分[わ]からないんです。',translation:'Belum, soalnya baru saja pindah minggu lalu jadi masih belum terlalu tahu.'},
   ],
  },
  examples:{
   heading:'Sangat luwes untuk perkenalan pendatang baru, barang baru dibeli, dan menjelaskan alasan belum terbiasa.',
   lead:'Bandingkan langsung dengan G089: `去年[きょねん]結婚[けっこん]したばかりです` **benar & alami** (karena masih terasa pengantin baru), tetapi `去年[きょねん]結婚[けっこん]したところです` **salah**!',
   sentence:{
    label:'Kalimat · Pendatang baru di kantor',
    ja:'私[わたし]は先月[せんげつ]この会社[かいしゃ]に==入[はい]ったばかりです==。',
    translation:'Saya baru saja masuk perusahaan ini bulan lalu.',
    note:'入[はい]る → 入[はい]った + ばかりです; satu bulan lalu tetap terasa baru untuk masa kerja.',
   },
   dialogue:{
    label:'Percakapan · Menolak camilan dengan sopan',
    turns:[
     {speaker:'A',ja:'ケーキ、もう一[ひと]ついかがですか。',translation:'Mau tambah sepotong kue lagi?'},
     {speaker:'B',ja:'ありがとうございます。でも、さっき昼[ひる]ごはんを==食[た]べたばかり==なので、おなかがいっぱいです。',translation:'Terima kasih. Tapi karena tadi baru saja makan siang, perut saya masih kenyang.'},
    ],
    note:'食[た]べたばかりなので memberi alasan sopan yang sangat alami.',
   },
   reading:{
    label:'Bacaan singkat · Ponsel baru yang bikin deg-degan',
    ja:'先週[せんしゅう]、新[あたら]しいスマートフォンを買[か]いました。==買[か]ったばかりの==スマホを落[お]としてしまって、とても驚[おどろ]きました。幸[さいわ]い画面[がめん]は割[わ]れていませんでしたが、これから気[き]をつけようと思[おも]います。',
    translation:'Minggu lalu saya membeli smartphone baru. Saya sempat menjatuhkan ponsel yang baru saja dibeli itu dan kaget sekali. Untungnya layarnya tidak retak, tapi mulai sekarang saya mau lebih berhati-hati.',
    note:'買[か]ったばかりのスマホ menggunakan の untuk memodifikasi nomina (tidak bisa dengan ところ!).',
   },
   comparison:{
    heading:'Perbandingan · 〜たばかり (Subjektif baru) vs 〜たところ (Tepat detik ini)',
    columns:[
     {label:'V-たばかり',tone:'mint'},
     {label:'V-たところ',tone:'sky'},
    ],
    rows:[
     {aspect:'Rentang waktu',cells:['**Fleksibel / subjektif** (menit, minggu, bahkan bulan lalu!)','**Sangat sempit / objektif** (baru detik–menit yang lalu!)']},
     {aspect:'Boleh modifikasi nomina?',cells:['**Ya!** (`買[か]った==ばかりの==車[くるま]`)','**Tidak bisa**']},
     {aspect:'Contoh',ja:true,cells:['去年[きょねん]==結婚[けっこん]したばかり==です。','たった今[いま]==着[つ]いたところ==です。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Gunakan V-た, jangan V-て (itu beda makna!)',
     wrong:'さっき家[いえ]に帰[かえ]ってばかりです。',
     right:'さっき家[いえ]に==帰[かえ]ったばかりです==。',
     reason:'Untuk “baru saja pulang”, wajib **V-た** (`帰[かえ]ったばかりです`). Bentuk V-て＋ばかりいる berarti “kerjanya melakukan itu melulu”.',
    },
    {
     kind:'boundary',
     badge:'Modifikasi nomina memakai ばかりの, bukan ばかりな!',
     wrong:'昨日[きのう]作[つく]ったばかりなケーキです。',
     right:'昨日[きのう]==作[つく]ったばかりの==ケーキです。',
     reason:'Saat menerangkan nomina di belakangnya, selalu pakai **V-た＋ばかりの＋N** (`作[つく]ったばかりのケーキ`).',
    },
   ],
  },
  writing:{
   heading:'Ceritakan satu hal yang menurutmu masih terasa “baru saja” (hobi, tempat tinggal, barang, atau makan) memakai 〜たばかり!',
   prompt:'Tulis 1–2 kalimat memakai V-たばかりです atau V-たばかりのN.',
   starter:'（waktu / さっき）、（V-た）==ばかりです==。',
   aids:[
    {ja:'始[はじ]めたばかりです',meaning:'baru saja mulai'},
    {ja:'買[か]ったばかりの',meaning:'yang baru saja dibeli'},
    {ja:'食[た]べたばかりです',meaning:'baru saja makan'},
    {ja:'引[ひ]っ越[こ]したばかりです',meaning:'baru saja pindah'},
    {ja:'終[お]わったばかりです',meaning:'baru saja selesai'},
   ],
   placeholder:'Tulis kejadian yang masih terasa baru di sini…',
   rubric:[
    'Menggunakan bentuk lampau biasa V-た (bukan V-て) sebelum ばかりです.',
    'Memakai ばかりの bila menerangkan nomina dan ばかりなので sebelum ので.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Akhir kalimat',value:'V-た / V-だ + ==ばかりです==',isJa:true},
    {key:'Terangkan N',value:'V-た + ==ばかりの== + N',isJa:true},
    {key:'Sebelum ので',value:'V-た + ==ばかりなので==',isJa:true},
    {key:'Rentang',value:'Subjektif (menit, minggu, bahkan bulan lalu!)'},
   ],
   exceptionTitle:'Beda V-たばかり vs V-てばかり!',
   exceptionBody:'**V-たばかり** = baru saja terjadi. **V-てばかりいる** = melulu / terus-terusan melakukan. Cek satu huruf `た` vs `て`!',
   reminder:{ja:'先月[せんげつ]、日本語[にほんご]を==始[はじ]めたばかりです==。',translation:'Bulan lalu saya baru saja mulai belajar bahasa Jepang.'},
   relatedTitle:'Keluarga waktu & aspek',
   related:[
    {ja:'〜たところ',meaning:'baru saja selesai detik ini'},
    {ja:'〜てばかりいる',meaning:'melulu melakukan (keluhan)'},
    {ja:'〜たことがある',meaning:'pernah mengalami'},
   ],
  },
  practiceLead:'Gunakan bentuk V-た sebelum ばかりです (dan ばかりのN untuk nomina), serta pahami sifat subjektifnya dibandingkan 〜たところ.',
 },

 G089:{
  id:'G089',
  strandLabel:'Waktu, Aspek & Perubahan · Baru Saja Selesai (たところ)',
  meaning:{
   heading:'Melaporkan suatu tindakan atau tugas baru saja selesai tepat sesaat lalu.',
   lead:'Ini tahap ke-3 sekaligus penutup dari **kamera waktu ところ** (bersama G061 `Vる＋ところ` & G062 `Vている＋ところ`)! Begitu kamu baru menekan tombol kirim email, baru turun dari kereta, atau baru menyelesaikan seleksi foto **barusan banget**, laporkan dengan ==V-たところだ== (**たところです**)!',
   beforeAfter:{
    beforeLabel:'Sedang dikerjakan (ているところです)',
    beforeText:'今[いま]、写真[しゃしん]を選[えら]んでいるところです。',
    beforeIsJapanese:true,
    beforeSub:'Sekarang saya sedang memilih foto.',
    afterLabel:'Baru saja beres tepat barusan (たところです)',
    afterJa:'たった今[いま]、写真[しゃしん]を==選[えら]んだところです==。',
    afterSub:'Barusan banget saya baru saja selesai memilih fotonya.',
   },
   breakdownTitle:'Bedah peran kalimat · V-た / V-だ + ところです',
   tokens:[
    {ja:'たった今[いま]、',role:'Sinyal detik baru berlalu',literal:'baru saja barusan'},
    {ja:'写真[しゃしん]を選[えら]んだ',role:'Baru tuntas (V-だ)',literal:'selesai memilih foto'},
    {ja:'==ところです==',role:'Tahap tepat usai selesai',literal:'tepat baru selesai!',focus:true},
   ],
   contextSignals:['たった今[いま]〜たところです','今[いま]ちょうど〜たところです','〜たところなので','V-た＋ところでした (tadi pas usai)'],
  },
  formation:{
   heading:'Ubah kata kerja ke bentuk lampau biasa, lalu tambahkan ところだ.',
   lead:'Kuncinya: bentuk lampau polos mencakup juga akhiran **だ** (`選[えら]んだ`, `読[よ]んだ`, `飲[の]んだ`), lalu langsung tempel ==ところです== (`今[いま]メールを==読[よ]んだところです==`). Jangan pernah memakai bentuk sopan `ましたところ`!',
   chainTitle:'V kamus → V-た / V-だ → + ところです',
   chainKind:'transform',
   steps:[
    {form:'着[つ]く · 終[お]わる · 選[えら]ぶ',label:'Bentuk kamus'},
    {form:'着[つ]いた · 終[お]わった · 選[えら]んだ',label:'Bentuk V-た / V-だ'},
    {form:'==着[つ]いたところです · 選[えら]んだところです==',label:'Tepat baru saja selesai!',focus:true},
   ],
   tables:[
    {
     heading:'Rekap lengkap 3 tahap kamera waktu 〜ところだ',
     headers:['Tahap','Pola','Contoh (laporan tugas)','Status'],
     rows:[
      {
       cells:['1. Mau mulai (G061)','V辞書形[じしょけい] + ところです','これから資料[しりょう]を==送[おく]るところです==。','Belum dikirim (mau klik kirim)'],
       jaCols:[1,2],
      },
      {
       cells:['2. Sedang jalan (G062)','V-ている + ところです','今[いま]、資料[しりょう]を==送[おく]っているところです==。','Sedang proses mengunggah'],
       jaCols:[1,2],
      },
      {
       cells:['3. Baru selesai (G089)','==V-た + ところです==','たった今[いま]、資料[しりょう]を==送[おく]ったところです==。','**Baru saja terkirim detik ini!**'],
       jaCols:[1,2],
       badge:{text:'Fokus G089',tone:'mint'},
      },
     ],
    },
   ],
   constraintNote:'**Batas waktu objektif:** Berbeda dari **〜たばかり**, pola **〜たところ** **TIDAK BISA** dipakai untuk kejadian minggu lalu atau bulan lalu (`先月[せんげつ]日本[にほん]へ来[き]たところです` ×)! Pakai 〜たところ khusus ketika aksi baru benar-benar tuntas **detik atau menit barusan**.',
   qa:[
    {speaker:'A',ja:'すみません、山田[やまだ]さんはもう帰[かえ]りましたか。',translation:'Permisi, apakah Yamada-san sudah pulang?'},
    {speaker:'B',ja:'ええ、たった今[いま]==出[で]たところです==よ。走[はし]ればまだエレベーターの前[まえ]にいるかもしれません。',translation:'Iya, baru saja keluar barusan kok. Kalau lari, mungkin masih di depan lift.'},
   ],
  },
  examples:{
   heading:'Sangat jitu untuk laporan status kerja real-time, kabar ketibaan, dan timing pas menit itu.',
   lead:'Kata keterangan **たった今[いま]** (“baru saja barusan ini”) adalah pasangan khas **〜たところです**.',
   sentence:{
    label:'Kalimat · Laporan pekerjaan baru selesai',
    ja:'たった今[いま]、発表[はっぴょう]に使[つか]う写真[しゃしん]を==選[えら]んだところです==。',
    translation:'Barusan ini saya baru saja selesai memilih foto untuk presentasi.',
    note:'選[えら]ぶ → 選[えら]んだ + ところです; melaporkan penyelesaian saat itu juga.',
   },
   dialogue:{
    label:'Percakapan · Kabar ketibaan di stasiun lewat telepon',
    turns:[
     {speaker:'A',ja:'もしもし、今[いま]どのへん？',translation:'Halo, kamu sekarang di mana?'},
     {speaker:'B',ja:'ちょうど今[いま]、駅[えき]に==着[つ]いたところ==だよ。これから改札[かいさつ]を出[で]るね！',translation:'Pas sekarang aku baru banget sampai di stasiun nih. Sebentar lagi keluar gerbang tiket ya!'},
    ],
    note:'着[つ]いたところだよ melaporkan kedatangan tepat pada detik itu.',
   },
   reading:{
    label:'Bacaan singkat · Timing pas di dapur restoran',
    ja:'人気[にんき]のパン屋[や]さんに行[い]ったら、ちょうどクロワッサンが==焼[や]き上[あ]がったところでした==。店員[てんいん]さんが「たった今[いま]オーブンから==出[だ]したところです==よ」と笑顔[えがお]で教[おし]えてくれました。温[あたた]かくて最高[さいこう]においしかったです。',
    translation:'Saat saya pergi ke toko roti populer, pas sekali croissant-nya baru saja matang. Pegawainya memberi tahu sambil tersenyum, “Barusan banget baru keluar dari oven lho.” Masih hangat dan enak luar biasa.',
    note:'焼[や]き上[あ]がったところでした (momen pas barusan matang di cerita lampau) dan 出[だ]したところです (laporan langsung).',
   },
   comparison:{
    heading:'Perbandingan · V-たところ vs V-たばかり (jangan tertukar!)',
    columns:[
     {label:'V-たところ',tone:'mint'},
     {label:'V-たばかり',tone:'sky'},
    ],
    rows:[
     {aspect:'Batas waktu',cells:['**Objektif detik/menit barusan** (`たった今[いま]`)','**Subjektif terasa baru** (bisa minggu/bulan lalu)']},
     {aspect:'Dengan 先週[せんしゅう] / 去年[きょねん]?',cells:['**Tidak boleh!**','**Boleh & sangat alami!**']},
     {aspect:'Contoh',ja:true,cells:['たった今[いま]家[いえ]に==着[つ]いたところです==。','先週[せんしゅう]この町[まち]に==来[き]たばかりです==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan pakai たところ untuk kejadian minggu / bulan lalu!',
     wrong:'三[さん]か月[げつ]前[まえ]にこの会社[かいしゃ]に入[はい]ったところです。',
     right:'三[さん]か月[げつ]前[まえ]にこの会社[かいしゃ]に==入[はい]ったばかりです==。',
     reason:'Tiga bulan lalu bukan lagi “detik ini baru selesai”—pakailah **〜たばかりです** untuk rasa baru yang subjektif.',
    },
    {
     kind:'boundary',
     badge:'Jangan pakai ました sebelum ところです!',
     wrong:'今[いま]、レポートを書[か]き終[お]わりましたところです。',
     right:'今[いま]、レポートを==書[か]き終[お]わったところです==。',
     reason:'Selalu pakai **bentuk lampau biasa V-た** (`書[か]き終[お]わった`) sebelum ところ, dan taruh `です` di paling akhir.',
    },
   ],
  },
  writing:{
   heading:'Tulis satu laporan singkat tentang tugas atau aktivitas yang baru saja kamu selesaikan barusan memakai 〜たところです!',
   prompt:'Tulis 1–2 kalimat memakai たった今[いま] / ちょうど今[いま] + V-たところです.',
   starter:'たった今[いま]、（V-た / V-だ）==ところです==。',
   aids:[
    {ja:'たった今[いま]',meaning:'baru saja barusan'},
    {ja:'着[つ]いたところです',meaning:'baru saja tiba'},
    {ja:'終[お]わったところです',meaning:'baru saja selesai'},
    {ja:'送[おく]ったところです',meaning:'baru saja mengirim'},
    {ja:'選[えら]んだところです',meaning:'baru saja memilih'},
   ],
   placeholder:'Tulis laporan baru selesai dengan 〜たところです di sini…',
   rubric:[
    'Menggunakan bentuk lampau biasa V-た / V-だ (bukan ました) sebelum ところです.',
    'Menyatakan tindakan yang baru benar-benar tuntas sesaat sebelum waktu berbicara.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Baru selesai',value:'V-た / V-だ + ==ところです==',isJa:true},
    {key:'Lampau momen',value:'V-た / V-だ + ==ところでした==',isJa:true},
    {key:'Kata penanda',value:'たった今[いま] · ちょうど今[いま]',isJa:true},
    {key:'Beda ばかり',value:'==ところ== = detik ini · ばかり = rasa baru (bisa lama)'},
   ],
   exceptionTitle:'Hanya untuk detik/menit barusan!',
   exceptionBody:'Kalau kejadiannya sudah kemarin, minggu lalu, atau bulan lalu tetapi masih terasa baru, wajib ganti ke **〜たばかりです**.',
   reminder:{ja:'たった今[いま]、メールを==送[おく]ったところです==。',translation:'Barusan banget saya baru saja mengirim emailnya.'},
   relatedTitle:'Keluarga kamera waktu ところ',
   related:[
    {ja:'V辞書形[じしょけい]＋ところ',meaning:'tepat akan mulai'},
    {ja:'V-ているところ',meaning:'sedang di tengah-tengah'},
    {ja:'V-たばかり',meaning:'masih terasa baru'},
   ],
  },
  practiceLead:'Gunakan bentuk lampau biasa V-た/V-だ sebelum ところです untuk aksi yang baru saja tuntas pada saat berbicara, dan bedakan dari 〜たばかり.',
 },

 G090:{
  id:'G090',
  strandLabel:'Perasaan & Persepsi · Lega & Bersyukur (てよかった)',
  meaning:{
   heading:'Menyatakan rasa lega atau syukur atas kejadian nyata yang sudah terjadi.',
   lead:'Tiba-tiba turun hujan deras, dan kamu sudah sedia payung di tas! Atau sempat takut telat, tapi ternyata berhasil tiba tepat waktu! Luapkan rasa **lega dan syukur atas kenyataan itu** dengan ==V-てよかった== (positif) dan ==V-なくてよかった== (negatif: lega karena hal buruk TIDAK terjadi)!',
   beforeAfter:{
    beforeLabel:'Penyesalan karena TIDAK dilakukan (ばよかった)',
    beforeText:'雨[あめ]が降[ふ]ってきました。傘[かさ]を持[も]って来[く]ればよかったです。',
    beforeIsJapanese:true,
    beforeSub:'Hujan turun. Seharusnya tadi saya bawa payung (menyesal!).',
    afterLabel:'Rasa lega karena SUDAH dilakukan (てよかった)',
    afterJa:'雨[あめ]が降[ふ]ってきました。傘[かさ]を==持[も]って来[き]てよかった==です！',
    afterSub:'Hujan turun. Untung banget tadi saya bawa payung! (lega!)',
   },
   breakdownTitle:'Bedah peran kalimat · (V-て / V-なくて) + よかったです',
   tokens:[
    {ja:'雨[あめ]が降[ふ]ってきました。',role:'Kenyataan yang terjadi',literal:'hujan mulai turun.'},
    {ja:'傘[かさ]を持[も]って来[き]==て==',role:'Tindakan nyata (V-て)',literal:'membawa payung'},
    {ja:'==よかった==です',role:'Rasa lega / bersyukur',literal:'sungguh untung / baiklah!',focus:true},
   ],
   contextSignals:['〜てよかったです (untung sudah…)','〜なくてよかったです (untung tidak…)','本当[ほんとう]に〜てよかった','会[あ]えてよかった (senang bisa bertemu)'],
  },
  formation:{
   heading:'Gunakan bentuk て＋よかった untuk positif, dan bentuk なくて＋よかった untuk negatif.',
   lead:'Aturan bentuk negatifnya wajib kamu garis bawahi: ubah V-ない menjadi **V-なくて** (`遅[おく]れない → 遅[おく]れ==なくて==よかった`, `降[ふ]らない → 降[ふ]ら==なくて==よかった`)—**JANGAN pernah menulis `V-ないでよかった`**! Untuk kata sifat/nomina juga bisa: `安[やす]==くて==よかった` (“untung murah”), `晴[は]れ==で==よかった` (“untung cerah”).',
   chainTitle:'V-て (+) / V-なくて (−) + よかった（です）',
   chainKind:'transform',
   steps:[
    {form:'持[も]って来[く]る / 遅[おく]れない',label:'Kejadian nyata'},
    {form:'持[も]って来[き]て / 遅[おく]れなくて',label:'Bentuk て / なくて'},
    {form:'==持[も]って来[き]てよかった / 遅[おく]れなくてよかった==',label:'Untung bawa / Untung tak telat!',focus:true},
   ],
   tables:[
    {
     heading:'Positif vs Negatif 〜てよかった di situasi nyata',
     headers:['Maksud','Pola','Contoh kalimat','Arti'],
     rows:[
      {
       cells:['Lega sudah melakukan','V-==てよかった==','早[はや]めに駅[えき]へ==行[い]ってよかった==です。','Untung tadi saya pergi ke stasiun lebih awal.'],
       jaCols:[1,2],
       badge:{text:'Lega (+)',tone:'mint'},
      },
      {
       cells:['Lega hal buruk tak terjadi','V-==なくてよかった==','電車[でんしゃ]に==遅[おく]れなくてよかった==です！','Untung banget tidak ketinggalan kereta!'],
       jaCols:[1,2],
       badge:{text:'なくてよかった!',tone:'sand'},
      },
      {
       cells:['Senang bisa bertemu/ikut','V可能形[かのうけい]-==てよかった==','今日[きょう]、あなたに==会[あ]えてよかった==です。','Saya senang sekali bisa bertemu denganmu hari ini.'],
       jaCols:[1,2],
       badge:{text:'Hangat',tone:'sky'},
      },
     ],
    },
   ],
   constraintNote:'**Jebakan klasik JLPT N4:** Pastikan selalu memisahkan dua kembar ini! **〜**==て==**よかった** = **SUDAH terjadi → LEGA** (`買[か]ってよかった` = untung kubeli!). **〜**==ば==**よかった** = **TIDAK terjadi → MENYESAL** (`買[か]えばよかった` = nyesel nggak kubeli!).',
   qa:[
    {speaker:'A',ja:'昨日[きのう]のテスト、どうでしたか。',translation:'Ujian kemarin bagaimana hasilnya?'},
    {speaker:'B',ja:'思[おも]ったより難[むずか]しかったですが、前[まえ]の日[ひ]によく==復習[ふくしゅう]しておいてよかった==です。',translation:'Lebih susah dari yang kukira, tapi untung sehari sebelumnya sudah kuulang dengan baik.'},
   ],
  },
  examples:{
   heading:'Ungkapan positif penuh kehangatan—dari rasa lega lolos masalah hingga terima kasih saat berpisah.',
   lead:'Ungkapan **「〜さんに出会[であ]えてよかったです」** (“Saya bersyukur bisa bertemu dengan Anda”) adalah kalimat manis yang sangat berkesan dalam bahasa Jepang.',
   sentence:{
    label:'Kalimat · Lega tidak ketinggalan jadwal',
    ja:'道[みち]が混[こ]んでいましたが、約束[やくそく]の時間[じかん]に==遅[おく]れなくてよかった==です。',
    translation:'Meski jalanan macet, untung saya tidak terlambat dari waktu janji.',
    note:'遅[おく]れない → 遅[おく]れなくて + よかったです (bentuk negatif yang tepat!).',
   },
   dialogue:{
    label:'Percakapan · Pulang dari acara komunitas',
    turns:[
     {speaker:'A',ja:'今日[きょう]の交流会[こうりゅうかい]、楽[たの]しかったですね！',translation:'Acara keakraban hari ini seru banget ya!'},
     {speaker:'B',ja:'本当[ほんとう]ですね！最初[さいしょ]は少[すこ]し迷[まよ]いましたが、思[おも]い切[き]って==参加[さんか]してよかった==です。',translation:'Betul banget! Awalnya sempat ragu, tapi untung saya memberanikan diri ikut.'},
    ],
    note:'参加[さんか]してよかったです meluapkan kepuasan atas keputusan nyata yang diambil.',
   },
   reading:{
    label:'Bacaan singkat · Beruntung menyiapkan cadangan',
    ja:'今日[きょう]は大切[たいせつ]な発表[はっぴょう]の日[ひ]でした。会場[かいじょう]のパソコンが急[きゅう]に動[うご]かなくなってあせりましたが、予備[よび]の資料[しりょう]を==印刷[いんさつ]して持[も]って行[い]ってよかった==です。おかげで発表[はっぴょう]が==中止[ちゅうし]にならなくてよかった==とほっとしました。',
    translation:'Hari ini hari presentasi penting. Saya sempat panik karena komputer di aula mendadak tidak menyala, tapi untung saya sudah mencetak dan membawa dokumen cadangan. Berkat itu saya lega sekali presentasinya tidak sampai batal.',
    note:'Menggabungkan 持[も]って行[い]ってよかった (positif) dan 中止[ちゅうし]にならなくてよかった (negatif lega).',
   },
   comparison:{
    heading:'Perbandingan · V-てよかった (Lega) vs V-ばよかった (Menyesal)',
    columns:[
     {label:'V-て / V-なくてよかった',tone:'mint'},
     {label:'V-ば / V-なければよかった',tone:'sky'},
    ],
    rows:[
     {aspect:'Fakta kejadian',cells:['**Benar-benar terjadi** sesuai kalimat','**TIDAK terjadi** (berangan-angan sebaliknya)']},
     {aspect:'Perasaan',cells:['**Lega / bersyukur / senang**','**Menyesal**']},
     {aspect:'Contoh',ja:true,cells:['日本[にほん]へ==来[き]てよかった==！','もっと早[はや]く==来[く]ればよかった==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Negatifnya V-なくてよかった, bukan V-ないでよかった!',
     wrong:'雨[あめ]が降[ふ]らないでよかったです。',
     right:'雨[あめ]が==降[ふ]らなくてよかった==です。',
     reason:'Untuk menyatakan rasa lega karena sesuatu tidak terjadi, wajib memakai **V-なくてよかった** (`降[ふ]らなくてよかった`), bukan `ないでよかった`.',
    },
    {
     kind:'boundary',
     badge:'Tertukar 〜てよかった (lega) vs 〜ばよかった (sesal)',
     wrong:'テストに落[お]ちてしまった。もっと勉強[べんきょう]してよかった。',
     right:'テストに落[お]ちてしまった。もっと==勉強[べんきょう]すればよかった==。',
     reason:'Karena gagal tes dan **menyesal** tidak belajar lebih giat, wajib pakai **勉強[べんきょう]すればよかった** (bukan `してよかった`).',
    },
   ],
  },
  writing:{
   heading:'Ceritakan satu hal nyata yang membuatmu merasa lega atau bersyukur baru-baru ini memakai 〜てよかった / 〜なくてよかった!',
   prompt:'Tulis 1–2 kalimat memakai V-てよかったです atau V-なくてよかったです.',
   starter:'（alasan / situasi）、（V-て / V-なくて）==よかった==です。',
   aids:[
    {ja:'持[も]って来[き]てよかった',meaning:'untung bawa'},
    {ja:'参加[さんか]してよかった',meaning:'senang / untung ikut'},
    {ja:'遅[おく]れなくてよかった',meaning:'untung tidak telat'},
    {ja:'降[ふ]らなくてよかった',meaning:'untung tidak hujan'},
    {ja:'会[あ]えてよかった',meaning:'senang bisa bertemu'},
   ],
   placeholder:'Tulis rasa lega atau syukurmu di sini…',
   rubric:[
    'Menggunakan V-てよかった (positif) atau V-なくてよかった (negatif, bukan ないでよかった).',
    'Merujuk pada kenyataan yang benar-benar terjadi dan melegakan (bukan penyesalan ばよかった).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Lega (+)',value:'V-==てよかった==です',isJa:true},
    {key:'Lega (−)',value:'V-==なくてよかった==です (bukan ないで!)',isJa:true},
    {key:'Sifat / N',value:'い→==くて== · な/N + ==でよかった==',isJa:true},
    {key:'Lawan sesal',value:'V-==ばよかった== (penyesalan)',isJa:true},
   ],
   exceptionTitle:'Negatif selalu 〜なくてよかった!',
   exceptionBody:'Jangan tulis `遅[おく]れないでよかった`—wajib **遅[おく]れなくてよかった**! Dan pastikan faktanya memang terjadi (lega), bukan penyesalan (`ばよかった`).',
   reminder:{ja:'傘[かさ]を==持[も]って来[き]てよかった==です！',translation:'Untung banget saya bawa payung!'},
   relatedTitle:'Keluarga perasaan & evaluasi',
   related:[
    {ja:'〜ばよかった',meaning:'seandainya dulu… (sesal)'},
    {ja:'〜といい',meaning:'semoga… (harapan)'},
    {ja:'〜おかげで',meaning:'berkat… (syukur)'},
   ],
  },
  practiceLead:'Gunakan V-てよかった dan V-なくてよかった (bukan ないでよかった) untuk rasa lega atas kenyataan, dan bedakan tegas dari penyesalan 〜ばよかった.',
 },

 G091:{
  id:'G091',
  strandLabel:'Waktu, Aspek & Perubahan · Keadaan Tetap Sama (まま)',
  meaning:{
   heading:'Menyatakan suatu keadaan tetap tidak berubah selama tindakan lain berlangsung.',
   lead:'Ketiduran **dengan lampu tetap menyala**, berangkat kerja **tanpa sempat sarapan**, atau masuk kamar **masih memakai sepatu**? Ungkapkan keadaan yang dibiarkan tetap begitu saja dengan ==〜まま==! Pola ini sering menyoroti keadaan yang **agak tak biasa atau lupa diubah** saat aksi berikutnya terjadi.',
   visual:{
    mode:'clause-bridge',
    leftLabel:'Klausa 1 · Keadaan yang tetap bertahan (V-た / V-ない / Nの)',
    leftJa:'電気[でんき]をつけ==た==',
    leftSub:'Lampu dalam keadaan menyala',
    bridgeJa:'==まま==',
    bridgeLabel:'“tetap begitu”',
    rightLabel:'Klausa 2 · Aksi lain berlangsung',
    rightJa:'寝[ね]てしまいました。',
    rightSub:'Saya malah ketiduran.',
   },
   breakdownTitle:'Bedah peran kalimat · (V-た / V-ない / Nの) + まま + aksi lain',
   tokens:[
    {ja:'電気[でんき]をつけた',role:'Keadaan hasil (V-た)',literal:'lampu sudah dinyalakan'},
    {ja:'==まま==',role:'Dibiarkan tetap begitu',literal:'dalam keadaan tetap…',focus:true},
    {ja:'寝[ね]てしまいました',role:'Tindakan yang terjadi',literal:'malah tertidur'},
   ],
   contextSignals:['V-たまま (dibiarkan tetap…)','V-ないまま (masih belum…)','靴[くつ]のまま (tetap pakai sepatu)','そのままで (biarkan begitu saja)'],
  },
  formation:{
   heading:'Sambungkan kata kerja bentuk た atau ない, kata sifat, atau nomina＋の ke まま.',
   lead:'Hafalkan **4 sambungan bersih **==〜まま==: **(1) V-た＋**==まま== untuk keadaan hasil tindakan (`窓[まど]を==開[あ]けたまま==`, `メガネを==かけたまま==` — jangan V kamus!); **(2) V-ない＋**==まま== untuk langkah yang belum dilakukan (`返事[へんじ]を==しないまま==`); **(3) Sifat い / な＋**==な== (`==古[ふる]いまま==`, `==静[しず]かなまま==`); **(4) Nomina＋**==の== (`==靴[くつ]のまま==`, `==そのまま==`).',
   chainTitle:'(V-た / V-ない / い / な＋な / N＋の) + まま',
   chainKind:'formula',
   steps:[
    {form:'V-た (hasil) / V-ない (belum)',label:'つけた · 開[あ]けた · 食[た]べない'},
    {form:'い / な＋==な== / N＋==の==',label:'新[あたら]しい · きれいな · 靴[くつ]の'},
    {form:'==＋ まま==',label:'つけたままで · 靴[くつ]のまま',focus:true},
   ],
   tables:[
    {
     heading:'Sambungan lengkap 〜まま lintas kelas kata',
     headers:['Kelas kata','Pola','Contoh kalimat','Arti'],
     rows:[
      {
       cells:['Verba hasil (+)','==V-た＋まま==','エアコンを==つけたまま==出[で]かけてしまいました。','Saya malah pergi dengan AC tetap menyala.'],
       jaCols:[1,2],
       badge:{text:'Wajib V-た!',tone:'mint'},
      },
      {
       cells:['Verba belum (−)','==V-ない＋まま==','朝[あさ]ごはんを==食[た]べないまま==会社[かいしゃ]へ来[き]ました。','Saya datang ke kantor masih dalam keadaan belum sarapan.'],
       jaCols:[1,2],
       badge:{text:'Belum dilakukan',tone:'sky'},
      },
      {
       cells:['Nomina (N＋の)','==N＋のまま==','どうぞ、==靴[くつ]のまま==お上[あ]がりください。','Silakan masuk tetap memakai sepatu (tidak perlu lepas).'],
       jaCols:[1,2],
       badge:{text:'Wajib の!',tone:'sand'},
      },
      {
       cells:['Sifat い / な','い / な＋==なまま==','この町[まち]は十年前[じゅうねんまえ]と==同[おな]じまま==で==静[しず]かなまま==です。','Kota ini tetap sama seperti 10 tahun lalu dan tetap tenang.'],
       jaCols:[1,2],
      },
     ],
    },
   ],
   constraintNote:'**Aturan penting:** Verba positif sebelum まま **TIDAK memakai bentuk kamus** (`窓[まど]を開[あ]けるまま` ×) dan **TIDAK memakai bentuk ている** (`窓[まど]を開[あ]けているまま` ×)—wajib memakai **bentuk V-た** (`窓[まど]を==開[あ]けたまま==`)!',
   qa:[
    {speaker:'A',ja:'すみません、このいす、片付[かたづ]けましょうか。',translation:'Permisi, kursi ini mau saya bereskan?'},
    {speaker:'B',ja:'あ、午後[ごご]も使[つか]うので、==そのまま==にしておいてください。',translation:'Oh, siang nanti mau dipakai lagi, jadi biarkan begitu saja ya.'},
   ],
  },
  examples:{
   heading:'Sangat berguna untuk lupa mematikan alat, cara makan/pakai barang, dan hal yang tetap awet tak berubah.',
   lead:'Kenali juga ungkapan sehari-hari super praktis **そのまま** (“tetap seperti itu / biarkan saja begitu”): di kasir Jepang sering terdengar `そのままお待[ま]ちください` (“Mohon tunggu sebentar di situ”).',
   sentence:{
    label:'Kalimat · Lupa mematikan lampu',
    ja:'昨夜[さくや]、電気[でんき]を==つけたまま==寝[ね]てしまいました。',
    translation:'Semalam saya malah ketiduran dengan lampu tetap menyala.',
    note:'つける → つけた + まま (keadaan lampu menyala dibiarkan tak berubah).',
   },
   dialogue:{
    label:'Percakapan · Masuk studio atau ruang pameran',
    turns:[
     {speaker:'A',ja:'すみません、ここで靴[くつ]を脱[ぬ]いだほうがいいですか。',translation:'Permisi, di sini sebaiknya lepas sepatu?'},
     {speaker:'B',ja:'いいえ、==靴[くつ]のまま==入[はい]ってもかまいませんよ。',translation:'Tidak, masuk tetap memakai sepatu pun tidak masalah kok.'},
    ],
    note:'靴[くつ]のまま (nomina + の + まま) sangat sering terdengar saat berkunjung di Jepang.',
   },
   reading:{
    label:'Bacaan singkat · Kembali ke desa masa kecil',
    ja:'十年[じゅうねん]ぶりにふるさとの村[むら]へ帰[かえ]りました。駅[えき]の小[ちい]さな建物[たてもの]も、川[かわ]のきれいな景色[けしき]も、==昔[むかし]のまま==でした。本屋[ほんや]さんだけは閉[し]まっていましたが、他[ほか]の店[みせ]はほとんど==変[か]わらないまま==残[のこ]っていて安心[あんしん]しました。',
    translation:'Setelah sepuluh tahun, saya pulang ke desa kampung halaman. Bangunan kecil stasiun maupun pemandangan indah sungai tetap seperti dulu. Hanya toko bukunya yang tutup, tetapi toko-toko lain hampir semuanya bertahan tidak berubah, membuat saya merasa lega.',
    note:'昔[むかし]のまま (N＋のまま) dan 変[か]わらないまま (V-ない＋まま).',
   },
   comparison:{
    heading:'Perbandingan · V-たまま vs V-ないで vs V-ながら',
    columns:[
     {label:'V-た / V-ないまま',tone:'mint'},
     {label:'V-ないで',tone:'sky'},
     {label:'V-stem＋ながら',tone:'sand'},
    ],
    rows:[
     {aspect:'Fokus',cells:['**Keadaan tetap bertahan** (sering tak biasa / lupa)','Melakukan B **tanpa** melakukan A','**Dua aksi aktif** bersamaan']},
     {aspect:'Contoh',ja:true,cells:['テレビを==つけたまま==寝[ね]た。','辞書[じしょ]を==使[つか]わないで==読[よ]んだ。','音楽[おんがく]を==聞[き]きながら==歩[ある]く。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Verba positif sebelum まま wajib V-た, bukan V kamus!',
     wrong:'かばんに鍵[かぎ]を入[い]れるまま、かばんを忘[わす]れました。',
     right:'かばんに鍵[かぎ]を==入[い]れたまま==、かばんを忘[わす]れました。',
     reason:'Untuk menyatakan keadaan hasil yang tetap bertahan, wajib gunakan **V-た** (`入[い]れたまま`), tidak pernah bentuk kamus `入[い]れるまま`.',
    },
    {
     kind:'boundary',
     badge:'Nomina wajib memakai の sebelum まま!',
     wrong:'この果物[くだもの]は皮[かわ]まま食[た]べられますよ。',
     right:'この果物[くだもの]は==皮[かわ]のまま==食[た]べられますよ。',
     reason:'Nomina sebelum まま wajib disambung dengan **の** (`皮[かわ]のまま` = “beserta kulitnya begitu saja”).',
    },
   ],
  },
  writing:{
   heading:'Ceritakan satu pengalaman lupa mematikan sesuatu atau hal yang tetap tidak berubah memakai 〜まま!',
   prompt:'Tulis 1–2 kalimat memakai V-たまま, V-ないまま, atau Nのまま.',
   starter:'（V-た / V-ない / Nの）==まま==、（kejadian yang berlangsung）。',
   aids:[
    {ja:'電気[でんき]をつけたまま',meaning:'dengan lampu tetap menyala'},
    {ja:'窓[まど]を開[あ]けたまま',meaning:'dengan jendela tetap terbuka'},
    {ja:'食[た]べないまま',meaning:'masih belum makan'},
    {ja:'靴[くつ]のまま',meaning:'tetap memakai sepatu'},
    {ja:'昔[むかし]のまま',meaning:'tetap seperti dulu'},
   ],
   placeholder:'Tulis keadaan tetap sama dengan 〜まま di sini…',
   rubric:[
    'Menggunakan V-た (bukan kamus), V-ない, atau N＋の sebelum まま.',
    'Menggambarkan keadaan yang tetap bertahan selama kejadian lain berlangsung.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Verba (+)',value:'==V-た== + ==まま== (つけたまま · 開[あ]けたまま)',isJa:true},
    {key:'Verba (−)',value:'==V-ない== + ==まま== (食[た]べないまま)',isJa:true},
    {key:'Nomina',value:'N + ==のまま== (靴[くつ]のまま · 昔[むかし]のまま)',isJa:true},
    {key:'Frasa wajib',value:'==そのまま== (biarkan begitu saja)',isJa:true},
   ],
   exceptionTitle:'Selalu V-た, bukan V kamus!',
   exceptionBody:'Jangan tulis `開[あ]けるまま` atau `開[あ]けているまま`—untuk keadaan hasil positif, bentuk bakunya selalu **開[あ]けたまま**.',
   reminder:{ja:'窓[まど]を==開[あ]けたまま==出[で]かけてしまいました。',translation:'Saya malah pergi dengan jendela tetap terbuka.'},
   relatedTitle:'Keluarga keadaan & aspek',
   related:[
    {ja:'〜てある',meaning:'sengaja disiapkan dan masih begitu'},
    {ja:'〜ないで',meaning:'tanpa melakukan'},
    {ja:'〜ながら',meaning:'sambil (2 aksi aktif)'},
   ],
  },
  practiceLead:'Pakai V-た (untuk hasil yang tetap bertahan), V-ない (belum dilakukan), atau N＋の sebelum まま, dan hindari bentuk kamus untuk verba positif.',
 },
};
