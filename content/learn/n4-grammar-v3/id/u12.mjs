export default {
 G078:{
  id:'G078',
  strandLabel:'Informasi & Struktur Kalimat · Kesan Tampilan (そうだ)',
  meaning:{
   heading:'Mengungkapkan kesan spontan dari apa yang langsung tampak di depan mata.',
   lead:'Melihat kue cokelat yang mengkilap sebelum mencicipinya, atau langit gelap penuh awan mendung? Ucapkan kesan spontanmu dengan ==〜そうだ== (**〜そうです**) bentuk **tampilan**! Kuncinya jangan sampai tertukar dengan 〜そうだ kabar (G079): untuk kesan tampilan, selalu potong akhiran dan ambil **akar katanya** (`おいし==そう==`, `降[ふ]り==そう==`)!',
   beforeAfter:{
    beforeLabel:'Fakta yang sudah dicoba / terjadi',
    beforeText:'このケーキはおいしいです。',
    beforeIsJapanese:true,
    beforeSub:'Kue ini enak. (sudah mencicipi)',
    afterLabel:'Kesan spontan dari tampilan mata (そうだ tampilan)',
    afterJa:'このケーキはとても==おいしそうです==。',
    afterSub:'Kue ini kelihatannya enak sekali! (baru melihat)',
   },
   breakdownTitle:'Bedah peran kalimat · akar kata (V-stem / い−い / な) + そうだ',
   tokens:[
    {ja:'このケーキは',role:'Objek yang dilihat',literal:'kue ini'},
    {ja:'とてもおいし',role:'Akar sifat い (buang い!)',literal:'lezat'},
    {ja:'==そうです==',role:'Kesan tampilan spontan',literal:'kelihatannya…',focus:true},
   ],
   contextSignals:['おいしそう (kelihatan enak)','雨[あめ]が降[ふ]りそう (tampak mau hujan)','よさそう / なさそう (khusus!)','〜そうなN (modifikasi nomina)'],
  },
  formation:{
   heading:'Tempelkan そうだ pada akar kata kerja ます, sifat い tanpa い, atau sifat な.',
   lead:'Hafalkan **3 aturan emas**: **(1) Verba** pakai **akar ます** (`降[ふ]り==そう==`, `落[お]ち==そう==` = “tampak sebentar lagi akan…”). **(2) Kata sifat い** buang い (`高[たか]==そう==`), dengan **2 pengecualian wajib**: **いい → **==よさそう== dan **ない → **==なさそう==! **(3) Kata sifat な** langsung akarnya (`元気[げんき]==そう==`). Seluruh gabungan ini bekerja seperti **kata sifat な** (`おいし==そうな==ケーキ`, `元気[げんき]==そうに==笑[わら]う`)!',
   chainTitle:'Akar murni (V-stem / い−い / な) + そうだ',
   chainKind:'transform',
   steps:[
    {form:'降[ふ]ります · おいしい · 元気[げんき]な',label:'Bentuk asal'},
    {form:'Buang ます / い / な',label:'降[ふ]り · おいし · 元気[げんき]'},
    {form:'==＋ そうです / そうな / そうに==',label:'降[ふ]りそうです · おいしそうなケーキ',focus:true},
   ],
   tables:[
    {
     heading:'Tabel sambungan 〜そうだ (Tampilan) & pengecualian wajib',
     headers:['Kelas kata','Aturan','Contoh','Arti'],
     rows:[
      {
       cells:['Verba (V)','V ます-stem + ==そう==','今[いま]にも雨[あめ]が==降[ふ]りそうです==。','Langitnya tampak sebentar lagi mau hujan.'],
       jaCols:[1,2],
       badge:{text:'Akan segera!',tone:'mint'},
      },
      {
       cells:['Kata sifat い','Buang い + ==そう==','そのかばん、重[おも]==そうですね==。','Tas itu kelihatannya berat ya.'],
       jaCols:[1,2],
      },
      {
       cells:['Pengecualian wajib!','いい / ない','この靴[くつ]は歩[ある]き==よさそう==。 / 時間[じかん]が==なさそう==。','Tampak enak dipakai jalan / tampak tak ada waktu.'],
       jaCols:[1,2],
       badge:{text:'よさそう · なさそう',tone:'sand'},
      },
      {
       cells:['Kata sifat な','Akar + ==そう==','田中[たなか]さんは今日[きょう]とても==暇[ひま]そうです==。','Tanaka-san hari ini kelihatannya santai banget.'],
       jaCols:[1,2],
      },
     ],
    },
   ],
   constraintNote:'**Batas mutlak:** **〜そうだ tampilan TIDAK BISA menempel pada nomina** (`雨[あめ]そうだ` ×) maupun sifat warna/fisik yang sudah terlihat pasti (`赤[あか]いそうだ` ×)! Untuk menduga nomina dari tanda sekitar, gunakan **〜ようだ / 〜みたいだ**.',
   qa:[
    {speaker:'A',ja:'外[そと]の空[そら]、ずいぶん暗[くら]くなってきましたね。',translation:'Langit di luar makin gelap sekali ya.'},
    {speaker:'B',ja:'本当[ほんとう]ですね。すぐ雨[あめ]が==降[ふ]りそうです==から、傘[かさ]を持[も]って行[い]きましょう。',translation:'Bener ya. Kelihatannya sebentar lagi mau hujan, yuk bawa payung.'},
   ],
  },
  examples:{
   heading:'Super sering dipakai di percakapan sehari-hari untuk makanan, cuaca, ekspresi orang, dan barang di depan mata.',
   lead:'Perhatikan bedanya satu huruf dengan G079: **降[ふ]りそう** (tampilan awan mendung = tampak mau hujan) vs **降[ふ]るそう** (kabar ramalan cuaca = katanya akan hujan)!',
   sentence:{
    label:'Kalimat · Kesan melihat makanan',
    ja:'わあ、そのケーキ、とても==おいしそうですね==！',
    translation:'Wah, kue itu kelihatannya enak sekali ya!',
    note:'おいしい → buang い → おいしそう (diucapkan sebelum mencicipi!).',
   },
   dialogue:{
    label:'Percakapan · Menawarkan bantuan melihat rekan membawa barang',
    turns:[
     {speaker:'A',ja:'その荷物[にもつ]、とても==重[おも]そうですね==。半分[はんぶん]持[も]ちましょうか。',translation:'Barang bawaan itu kelihatannya berat sekali ya. Mau saya bawakan separuh?'},
     {speaker:'B',ja:'ありがとうございます！助[たす]かります。',translation:'Terima kasih banyak! Terbantu sekali.'},
    ],
    note:'重[おも]そうですね sangat sopan dan penuh empati saat melihat orang lain kerepotan.',
   },
   reading:{
    label:'Bacaan singkat · Memilih restoran saat makan siang',
    ja:'駅[えき]の近[ちか]くを歩[ある]いていたら、新[あたら]しいパン屋[や]さんを見[み]つけました。窓[まど]から==おいしそうな==パンがたくさん見[み]えて、お店[みせ]の中[なか]も==にぎやかそうでした==。ちょっと並[なら]びそうですが、今日[きょう]のお昼[ひる]はそこに決[き]めました。',
    translation:'Saat berjalan dekat stasiun, saya menemukan toko roti baru. Dari jendela terlihat banyak roti yang tampak lezat, dan bagian dalam tokonya juga kelihatan ramai meriah. Meski kelihatannya bakal sedikit antre, makan siang hari ini saya putuskan di sana.',
    note:'おいしそうな (memodifikasi nomina), にぎやかそうでした (lampau tampilan), 並[なら]びそう (V-stem + そう).',
   },
   comparison:{
    heading:'Perbandingan · 〜そうだ (Tampilan) vs 〜そうだ (Kabar / Hearsay)',
    columns:[
     {label:'〜そうだ (Tampilan · G078)',tone:'mint'},
     {label:'〜そうだ (Kabar · G079)',tone:'sky'},
    ],
    rows:[
     {aspect:'Dasar informasi',cells:['**Mata / kesan langsung** sendiri','**Dengar / baca** dari orang lain atau berita']},
     {aspect:'Sambungan depan',cells:['**Akar kata** (`降[ふ]りそう`, `おいしそう`)','**Bentuk biasa utuh** (`降[ふ]るそう`, `おいしいそう`)']},
     {aspect:'Nomina langsung?',cells:['**Tidak bisa!**','**Bisa (+ だ)** (`雨[あめ]だそうだ`)']},
     {aspect:'Contoh',ja:true,cells:['雨[あめ]が==降[ふ]りそうです==。','天気予報[てんきよほう]によると==降[ふ]るそうです==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Pengecualian wajib: いい→よさそう, ない→なさそう!',
     wrong:'この本[ほん]はとてもいそうです。問題[もんだい]もなそうです。',
     right:'この本[ほん]はとても==よさそうです==。問題[もんだい]も==なさそうです==。',
     reason:'Jangan lupa sisipan **さ** khusus pada dua kata ini: **いい → よさそう** dan **ない → なさそう** (bukan `いそう` / `なそう`).',
    },
    {
     kind:'boundary',
     badge:'Jangan pakai bentuk kamus / い utuh untuk kesan visual!',
     wrong:'あ、雲[くも]が黒[くろ]い！今[いま]にも雨[あめ]が降[ふ]るそうです。',
     right:'あ、雲[くも]が黒[くろ]い！今[いま]にも雨[あめ]が==降[ふ]りそうです==。',
     reason:'`降[ふ]るそうです` berarti “katanya akan hujan” (kabar)! Karena kamu menyimpulkan dari awan hitam di depan mata, wajib akar ます: **降[ふ]りそうです**.',
    },
   ],
  },
  writing:{
   heading:'Lukiskan satu kesan spontan dari makanan, cuaca, atau orang di sekitarmu memakai 〜そうです!',
   prompt:'Tulis 1–2 kalimat memakai V-stem / い−い / な + そうです (atau 〜そうなN).',
   starter:'（objek / cuaca）は（V-stem / akar sifat）==そうです==。',
   aids:[
    {ja:'おいしそうです',meaning:'kelihatannya enak'},
    {ja:'降[ふ]りそうです',meaning:'tampak mau turun (hujan)'},
    {ja:'よさそうです',meaning:'kelihatannya bagus'},
    {ja:'なさそうです',meaning:'tampaknya tidak ada'},
    {ja:'大変[たいへん]そうです',meaning:'kelihatannya berat'},
   ],
   placeholder:'Tulis kesan tampilan spontanmu di sini…',
   rubric:[
    'Menggunakan akar kata (buang ます / い / な) dan bentuk khusus よさそう / なさそう bila dipakai.',
    'Menyampaikan kesan pengamatan langsung, bukan kabar dari orang lain.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Verba',value:'V ます-stem + ==そうだ== (降[ふ]りそうだ)',isJa:true},
    {key:'Sifat い / な',value:'Buang い/な + ==そうだ== (おいしそう)',isJa:true},
    {key:'Khusus!',value:'いい→==よさそう== · ない→==なさそう==',isJa:true},
    {key:'Modifikasi N',value:'〜==そうな== + N · 〜==そうに== + V',isJa:true},
   ],
   exceptionTitle:'Tidak bisa langsung ke Nomina!',
   exceptionBody:'Jangan tulis `雨[あめ]そうだ`! Juga bedakan tajam: **おいしそう** (kelihatannya enak) vs **おいしいそう** (katanya enak).',
   reminder:{ja:'あ、カバンからボタンが==取[と]れそうです==よ。',translation:'Eh, kancing tasmu kelihatannya hampir lepas lho.'},
   relatedTitle:'Keluarga dugaan & kabar',
   related:[
    {ja:'〜そうだ (kabar)',meaning:'katanya… (bentuk biasa utuh)'},
    {ja:'〜ようだ',meaning:'tampaknya (petunjuk langsung)'},
    {ja:'〜みたいだ',meaning:'kayaknya (lisan)'},
   ],
  },
  practiceLead:'Ambil akar kata sebelum そうだ (ingat よさそう dan なさそう!), jangan tempelkan ke nomina, dan bedakan dari 〜そうだ kabar.',
 },

 G079:{
  id:'G079',
  strandLabel:'Informasi & Struktur Kalimat · Kabar / Berita (そうだ)',
  meaning:{
   heading:'Meneruskan informasi atau berita yang didengar atau dibaca dari sumber lain.',
   lead:'Kamu baru membaca berita, mengecek prakiraan cuaca, atau mendengar cerita dari teman lalu meneruskannya ke orang lain? Gunakan ==Bentuk biasa utuh + そうだ== (**そうです**)! Pasangan serasinya adalah **〜によると** (“menurut …”): `天気予報[てんきよほう]によると、午後[ごご]は雨[あめ]が==降[ふ]るそうです==`.',
   beforeAfter:{
    beforeLabel:'Kesan mata sendiri (akar + そうだ)',
    beforeText:'空[そら]が暗[くら]いです。雨[あめ]が降[ふ]りそうです。',
    beforeIsJapanese:true,
    beforeSub:'Langit gelap. Kelihatannya mau hujan.',
    afterLabel:'Meneruskan kabar dari sumber (bentuk biasa utuh + そうだ)',
    afterJa:'天気予報[てんきよほう]によると、午後[ごご]は雨[あめ]が==降[ふ]るそうです==。',
    afterSub:'Menurut prakiraan cuaca, katanya siang nanti akan turun hujan.',
   },
   breakdownTitle:'Bedah peran kalimat · sumber (によると) + klausa biasa utuh + そうです',
   tokens:[
    {ja:'天気予報[てんきよほう]によると',role:'Sumber kabar',literal:'menurut prakiraan cuaca'},
    {ja:'午後[ごご]は雨[あめ]が降[ふ]る',role:'Isi kabar (bentuk biasa utuh!)',literal:'siang hujan turun'},
    {ja:'==そうです==',role:'Penanda kabar (hearsay)',literal:'katanya / kabarnya',focus:true},
   ],
   contextSignals:['〜によると、〜そうです','〜の話[はなし]では〜そうです','N / な-adj + だそうだ (WAJIB だ!)','ニュースで聞[き]いたんですが〜そう'],
  },
  formation:{
   heading:'Tempelkan そうだ pada bentuk biasa lengkap, termasuk だ pada nomina dan sifat な.',
   lead:'Ingat kebalikan besarnya dengan 〜かもしれない / 〜らしい: di depan ==そうだ kabar==, **nomina dan kata sifat な non-lampau positif WAJIB memakai **==だ== (`休[やす]み==だそうです==`, `静[しず]か==だそうです==`, `雨[あめ]==だそうです==`)! Bentuk lampau dan negatif juga masuk utuh di klausa depan (`行[い]ったそうです`, `安[やす]くなかったそうです`).',
   chainTitle:'Klausa bentuk biasa utuh (termasuk だ!) + そうだ / そうです',
   chainKind:'formula',
   steps:[
    {form:'V biasa / Sifat い utuh',label:'降[ふ]る · 降[ふ]った · おいしい'},
    {form:'Sifat な / N + ==だ== (WAJIB!)',label:'静[しず]かだ · 休[やす]みだ · 雨[あめ]だ'},
    {form:'==＋ そうだ / そうです==',label:'降[ふ]るそうです · 休[やす]みだそうです',focus:true},
   ],
   tables:[
    {
     heading:'Matriks lengkap 〜そうだ (Kabar) lintas kelas kata',
     headers:['Kelas kata','Bentuk biasa + そうです','Contoh kalimat','Arti'],
     rows:[
      {
       cells:['Verba (V)','V普通形[ふつうけい] + ==そうです==','田中[たなか]さんは来月[らいげつ]結婚[けっこん]==するそうです==。','Katanya Tanaka-san akan menikah bulan depan.'],
       jaCols:[1,2],
      },
      {
       cells:['Kata sifat い','〜い (UTUH!) + ==そうです==','あそこのラーメンはとても==おいしいそうです==。','Katanya ramen di sana enak sekali.'],
       jaCols:[1,2],
       badge:{text:'い tetap utuh!',tone:'mint'},
      },
      {
       cells:['Kata sifat な','Akar + ==だそうです==','新[あたら]しい先生[せんせい]はとても==親切[しんせつ]だそうです==。','Katanya guru barunya sangat ramah.'],
       jaCols:[1,2],
       badge:{text:'Wajib だ!',tone:'sand'},
      },
      {
       cells:['Nomina (N)','N + ==だそうです==','明日[あした]、その美術館[びじゅつかん]は==休[やす]みだそうです==。','Katanya besok museum itu tutup.'],
       jaCols:[1,2],
       badge:{text:'Wajib だ!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Ciri unik 〜そうだ kabar:** Bagian belakangnya **tidak bisa dikonjugasikan menjadi negatif atau lampau** (`そうじゃない` ×, `そうでした` ×)! Jika kabar yang kamu dengar adalah kejadian masa lalu atau negatif, letakkan perubahan itu di **klausa depan** (`来[こ]なかったそうです` = “katanya tadi tidak datang”).',
   qa:[
    {speaker:'A',ja:'週末[しゅうまつ]の天気[てんき]、どうなりそうですか。',translation:'Cuaca akhir pekan kelihatannya bakal gimana ya?'},
    {speaker:'B',ja:'ニュースによると、土曜日[どようび]はいい天気[てんき]==だそうです==よ。',translation:'Menurut berita, katanya hari Sabtu cuacanya cerah lho.'},
   ],
  },
  examples:{
   heading:'Sangat jelas untuk meneruskan ramalan cuaca, berita, ulasan teman, atau info kantor secara akurat.',
   lead:'Bandingkan dengan **〜らしい** (G082): **〜そうだ kabar** terdengar lebih langsung meneruskan info dari sumber tertentu (`Aさんによると〜そうです`), sedangkan 〜らしい lebih bernada dugaan dari desas-desus atau info tidak langsung.',
   sentence:{
    label:'Kalimat · Meneruskan prakiraan cuaca',
    ja:'天気予報[てんきよほう]によると、午後[ごご]は雨[あめ]が==降[ふ]るそうです==。',
    translation:'Menurut prakiraan cuaca, katanya siang nanti akan turun hujan.',
    note:'降[ふ]る (bentuk kamus utuh) + そうです = kabar dari sumber luar.',
   },
   dialogue:{
    label:'Percakapan · Berbagi info kafe baru dari teman',
    turns:[
     {speaker:'A',ja:'駅[えき]の前[まえ]にできたカフェ、もう行[い]きましたか。',translation:'Kafe baru di depan stasiun, kamu sudah pernah ke sana?'},
     {speaker:'B',ja:'まだなんですけど、友達[ともだち]の話[はなし]では、チーズケーキがすごく==おいしいそうです==よ。',translation:'Belum sih, tapi kata temanku, katanya cheesecake-nya enak banget lho.'},
    ],
    note:'おいしいそうです (い tetap utuh!) = “katanya enak” (kabar dari teman, belum melihat/mencoba sendiri).',
   },
   reading:{
    label:'Bacaan singkat · Kabar tentang teman lama',
    ja:'昨日[きのう]、大学[だいがく]の友達[ともだち]からメールが来[き]ました。来月[らいげつ]から大阪[おおさか]の会社[かいしゃ]で==働[はたら]くそうです==。仕事[しごと]はとても==忙[いそが]しいそうです==が、職場[しょくば]の雰囲気[ふんいき]はいい==そうです==。近[ちか]くに引[ひ]っ越[こ]してくるので、会[あ]うのが楽[たの]しみです。',
    translation:'Kemarin masuk email dari teman kuliah. Katanya mulai bulan depan ia akan bekerja di perusahaan di Osaka. Katanya pekerjaannya sangat sibuk, tetapi suasana tempat kerjanya bagus. Karena ia pindah ke dekat sini, saya tak sabar bertemu.',
    note:'働[はたら]くそうです, 忙[いそが]しいそうです, いいそうです semua mempertahankan bentuk biasa utuh sebelum そうです.',
   },
   comparison:{
    heading:'Perbandingan · 〜そうだ (Kabar) vs 〜らしい (Info / Rumor) vs 〜ようだ (Petunjuk sendiri)',
    columns:[
     {label:'〜そうだ (Kabar)',tone:'mint'},
     {label:'〜らしい (Objektif / Info)',tone:'sky'},
     {label:'〜ようだ (Indra sendiri)',tone:'sand'},
    ],
    rows:[
     {aspect:'Nomina (+)',cells:['N + **だそうだ** (wajib だ!)','N + **らしい** (tanpa だ)','N + **のようだ** (wajib の)']},
     {aspect:'Pasangan によると?',cells:['**Sangat cocok!**','**Cocok**','**Tidak cocok!**']},
     {aspect:'Contoh',ja:true,cells:['明日[あした]は休[やす]み==だそうです==。','明日[あした]は休[やす]み==らしいです==。','外[そと]は雨[あめ]==のようです==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Pertahankan だ untuk nomina & sifat な sebelum そうだ kabar!',
     wrong:'友達[ともだち]によると、明日[あした]のパーティーは中止[ちゅうし]そうです。',
     right:'友達[ともだち]によると、明日[あした]のパーティーは==中止[ちゅうし]だそうです==。',
     reason:'Nomina dan kata sifat な non-lampau positif wajib memakai **だ** sebelum そうだ kabar (**中止[ちゅうし]だそうです**).',
    },
    {
     kind:'boundary',
     badge:'Jangan hilangkan い pada kata sifat い saat menyampaikan kabar!',
     wrong:'ガイドブックによると、あの温泉[おんせん]はとても広[ひろ]そうです。',
     right:'ガイドブックによると、あの温泉[おんせん]はとても==広[ひろ]いそうです==。',
     reason:'Karena informasinya berasal dari buku panduan (`ガイドブックによると`), pertahankan い utuh: **広[ひろ]いそうです** (“katanya luas”).',
    },
   ],
  },
  writing:{
   heading:'Teruskan satu kabar menarik yang baru kamu dengar atau baca (cuaca, berita, toko baru, atau kabar teman) memakai 〜そうです!',
   prompt:'Tulis 1–2 kalimat memakai 〜によると / 〜の話[はなし]では + bentuk biasa utuh + そうです.',
   starter:'（sumber）によると、（klausa biasa utuh）==そうです==。',
   aids:[
    {ja:'天気予報[てんきよほう]によると',meaning:'menurut prakiraan cuaca'},
    {ja:'ニュースによると',meaning:'menurut berita'},
    {ja:'おいしいそうです',meaning:'katanya enak'},
    {ja:'休[やす]みだそうです',meaning:'katanya tutup / libur'},
    {ja:'行[い]くそうです',meaning:'katanya akan pergi'},
   ],
   placeholder:'Tulis kabar dari sumber lain dengan 〜そうです di sini…',
   rubric:[
    'Mempertahankan bentuk biasa utuh termasuk い pada sifat い dan だ pada nomina/sifat な non-lampau positif.',
    'Menyampaikan informasi dari sumber luar (bukan kesan mata sendiri).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'V / Sifat い',value:'Bentuk biasa utuh + ==そうです==',isJa:true},
    {key:'Sifat な / N (+)',value:'Akar / N + ==だそうです== (WAJIB だ!)',isJa:true},
    {key:'Lampau / (−)',value:'Taruh di depan (`降[ふ]ったそうです`)',isJa:true},
    {key:'Penanda sumber',value:'〜によると / 〜の話[はなし]では',isJa:true},
   ],
   exceptionTitle:'Selalu pertahankan だ & い!',
   exceptionBody:'Jangan buang **だ** (`雨[あめ]だそうです`) atau **い** (`おいしいそうです`). Kalau dibuang (`おいしそう`), artinya berubah jadi kesan tampilan!',
   reminder:{ja:'ニュースによると、明日[あした]は雪[ゆき]==だそうです==。',translation:'Menurut berita, katanya besok akan turun salju.'},
   relatedTitle:'Keluarga kabar & dugaan',
   related:[
    {ja:'〜そうだ (tampilan)',meaning:'kelihatannya (akar kata)'},
    {ja:'〜らしい',meaning:'kabarnya / rupanya'},
    {ja:'〜によると',meaning:'menurut (sumber)'},
   ],
  },
  practiceLead:'Pertahankan bentuk biasa utuh (termasuk い dan だ pada nomina/sifat な) sebelum そうだ kabar, dan bedakan tajam dari 〜そうだ tampilan.',
 },

 G080:{
  id:'G080',
  strandLabel:'Informasi & Struktur Kalimat · Dugaan Petunjuk Langsung (ようだ)',
  meaning:{
   heading:'Menarik dugaan dari petunjuk langsung atau membuat perumpamaan yang halus.',
   lead:'Kamu melihat pintu toko gelap dan papan bertuliskan tutup, mendengar suara hujan di atap, atau mencium aroma masakan dari dapur—lalu menyimpulkan: **“Tampaknya hari ini tutup”** (`今日[きょう]は休[やす]み==のようです==`)! Itulah ==〜ようだ== (**〜ようです**)—lebih tenang dan formal daripada 〜みたいだ (G081).',
   beforeAfter:{
    beforeLabel:'Pernyataan fakta pasti',
    beforeText:'外[そと]は雨[あめ]が降[ふ]っています。',
    beforeIsJapanese:true,
    beforeSub:'Di luar sedang turun hujan.',
    afterLabel:'Dugaan dari petunjuk indra sendiri (ようだ)',
    afterJa:'みんな傘[かさ]をさしています。外[そと]は雨[あめ]が==降[ふ]っているようです==。',
    afterSub:'Semua orang membuka payung. Tampaknya di luar sedang turun hujan.',
   },
   breakdownTitle:'Bedah peran kalimat · petunjuk langsung → klausa + の/な + ようです',
   tokens:[
    {ja:'みんな傘[かさ]をさしています。',role:'Petunjuk visual langsung',literal:'semua buka payung.'},
    {ja:'外[そと]は雨[あめ]が降[ふ]っている',role:'Isi dugaan (bentuk biasa)',literal:'di luar sedang hujan'},
    {ja:'==ようです==',role:'Kesimpulan indrawi sopan',literal:'tampaknya…',focus:true},
   ],
   contextSignals:['〜のようです (nomina!)','〜なようです (kata sifat な!)','どうやら〜ようだ (rupanya…)','まるでNのようだ (bagaikan N)'],
  },
  formation:{
   heading:'Sambungkan bentuk biasa, sifat な＋な, atau nomina＋の ke ようだ.',
   lead:'Karena **よう** pada dasarnya bersifat seperti **nomina**, aturan sambungnya persis memodifikasi nomina: **V / sifat い biasa + **==ようだ==, **sifat な + **==なようだ== (`静[しず]か==なようです==`), dan **nomina + **==のようだ== (`休[やす]み==のようです==`, `雨[あめ]==のようです==`)! Jangan pernah tulis `だようだ` atau bentuk sopan `ますようです`!',
   chainTitle:'(V・い biasa / な＋な / N＋の) + ようだ / ようです',
   chainKind:'formula',
   steps:[
    {form:'V / Sifat い (biasa)',label:'降[ふ]っている · 故障[こしょう]した · 寒[さむ]い'},
    {form:'な-adj＋==な== / N＋==の==',label:'静[しず]かな · 休[やす]みの · 風邪[かぜ]の'},
    {form:'==＋ ようだ / ようです==',label:'休[やす]みのようです · 静[しず]かなようです',focus:true},
   ],
   tables:[
    {
     heading:'Dua fungsi utama 〜ようだ (Dugaan Indrawi & Perumpamaan)',
     headers:['Fungsi','Contoh kalimat','Arti'],
     rows:[
      {
       cells:['Dugaan dari petunjuk (V)','電気[でんき]が消[き]えています。もう==帰[かえ]ったようです==。','Lampunya mati. Tampaknya mereka sudah pulang.'],
       jaCols:[1],
       badge:{text:'Petunjuk langsung',tone:'mint'},
      },
      {
       cells:['Dugaan nomina (N＋の)','シャッターが閉[し]まっているので、今日[きょう]は==休[やす]みのようです==。','Rolling door-nya tertutup, jadi tampaknya hari ini tutup.'],
       jaCols:[1],
       badge:{text:'Wajib の!',tone:'sand'},
      },
      {
       cells:['Perumpamaan (“bagaikan”)','今日[きょう]は暖[あたた]かくて、まるで==春[はる]のようです==。','Hari ini hangat sekali, sungguh bagaikan musim semi.'],
       jaCols:[1],
       badge:{text:'まるで〜のようだ',tone:'sky'},
      },
     ],
    },
   ],
   constraintNote:'**Batas sumber bukti:** **〜ようだ** berakar pada **petunjuk yang kamu alami/amati sendiri** (mata, telinga, tubuh)—jadi **JANGAN memasangkannya dengan sumber berita/kabar seperti `天気予報[てんきよほう]によると`**! Untuk laporan sumber luar, pakai **〜そうだ (kabar)** atau **〜らしい**.',
   qa:[
    {speaker:'A',ja:'さっきからコピー機[き]が動[うご]かないんですが……。',translation:'Dari tadi mesin fotokopinya nggak mau jalan nih…'},
    {speaker:'B',ja:'本当[ほんとう]ですね。中[なか]で紙[かみ]が==詰[つ]まっているようです==ね。ちょっと見[み]てみましょう。',translation:'Bener ya. Tampaknya kertasnya macet di dalam. Mari kita cek sebentar.'},
   ],
  },
  examples:{
   heading:'Sangat sopan dan terukur untuk laporan kerja, penjelasan gejala tubuh, dan tulisan deskriptif.',
   lead:'Perhatikan juga fungsi keduanya: bersama **まるで** (“sungguh seperti”), **Nのようだ** menciptakan perumpamaan yang sangat indah dan alami (`まるで夢[ゆめ]のようです`).',
   sentence:{
    label:'Kalimat · Menyimpulkan dari pengamatan toko',
    ja:'看板[かんばん]の電気[でんき]が消[き]えているので、今日[きょう]は==休[やす]みのようです==。',
    translation:'Karena lampu papan namanya mati, tampaknya hari ini toko tutup.',
    note:'休[やす]み (nomina) + の + ようです; bukti diamati langsung dengan mata sendiri.',
   },
   dialogue:{
    label:'Percakapan · Menjelaskan gejala diri ke dokter',
    turns:[
     {speaker:'A',ja:'どうされましたか。',translation:'Ada keluhan apa?'},
     {speaker:'B',ja:'昨日[きのう]の夜[よる]から少[すこ]し熱[ねつ]があって、風邪[かぜ]を==ひいたようです==。',translation:'Sejak semalam saya agak demam, tampaknya saya terkena flu.'},
    ],
    note:'Sangat alami untuk melaporkan kondisi tubuh sendiri yang kita rasakan langsung (〜らしい tidak dipakai untuk gejala diri sendiri!).',
   },
   reading:{
    label:'Bacaan singkat · Berjalan di taman bunga sakura',
    ja:'今日[きょう]は四月[しがつ]に入[はい]って初[はじ]めての晴[は]れの日[ひ]でした。公園[こうえん]の桜[さくら]は満開[まんかい]で、風[かぜ]が吹[ふ]くと花[はな]びらがまるで==雪[ゆき]のように==舞[ま]っていました。みんなとても==楽[たの]しんでいるようでした==。',
    translation:'Hari ini adalah hari cerah pertama sejak masuk bulan April. Sakura di taman mekar penuh, dan saat angin bertiup kelopaknya menari-nari bagaikan salju. Semua orang tampak sangat menikmatinya.',
    note:'雪[ゆき]のように (perumpamaan memodifikasi verba) dan 楽[たの]しんでいるようでした (dugaan pengamatan).',
   },
   comparison:{
    heading:'Perbandingan · 〜ようだ vs 〜みたいだ vs 〜らしい',
    columns:[
     {label:'〜ようだ (Formal / Indra)',tone:'mint'},
     {label:'〜みたいだ (Lisan / Indra)',tone:'sky'},
     {label:'〜らしい (Info luar)',tone:'sand'},
    ],
    rows:[
     {aspect:'Nomina (+)',cells:['N + **のようだ**','N + **みたいだ** (tanpa の!)','N + **らしい** (tanpa だ!)']},
     {aspect:'Kata sifat な (+)',cells:['Akar + **なようだ**','Akar + **みたいだ** (tanpa な!)','Akar + **らしい** (tanpa だ!)']},
     {aspect:'Register',cells:['Sopan · Laporan · Tulisan','Lisan sehari-hari · Akrab','Objektif · Netral']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Nomina wajib の, sifat な wajib な sebelum ようだ!',
     wrong:'誰[だれ]もいませんね。今日[きょう]は休[やす]みだようです。',
     right:'誰[だれ]もいませんね。今日[きょう]は==休[やす]みのようです==。',
     reason:'Jangan memakai だ sebelum ようだ: nomina wajib **の** (`休[やす]みのようです`) dan kata sifat な wajib **な** (`静[しず]かなようです`).',
    },
    {
     kind:'boundary',
     badge:'Jangan pakai bentuk sopan ます sebelum ようです!',
     wrong:'あのお店[みせ]はもう閉[し]まっていますようです。',
     right:'あのお店[みせ]はもう==閉[し]まっているようです==。',
     reason:'Klausa sebelum ようです selalu **bentuk biasa** (`閉[し]まっている`), kesopanan hanya diletakkan di akhir pada `ようです`.',
    },
   ],
  },
  writing:{
   heading:'Tulis satu dugaan berdasarkan petunjuk yang kamu lihat/dengar, atau satu perumpamaan memakai 〜ようです!',
   prompt:'Tulis 1–2 kalimat memakai V普通形[ふつうけい] / Nの / な-adjな + ようです (atau まるでNのようです).',
   starter:'（petunjuk yang terlihat）ので、（dugaan Nの / V biasa）==ようです==。',
   aids:[
    {ja:'休[やす]みのようです',meaning:'tampaknya tutup / libur'},
    {ja:'雨[あめ]が降[ふ]っているようです',meaning:'tampaknya sedang hujan'},
    {ja:'風邪[かぜ]をひいたようです',meaning:'tampaknya kena flu'},
    {ja:'まるで夢[ゆめ]のようです',meaning:'bagaikan mimpi'},
    {ja:'静[しず]かなようです',meaning:'tampaknya tenang'},
   ],
   placeholder:'Tulis dugaan atau perumpamaan 〜ようです di sini…',
   rubric:[
    'Menggunakan の setelah nomina, な setelah sifat な, dan bentuk biasa (bukan ます) untuk verba.',
    'Menyandarkan dugaan pada petunjuk langsung atau membuat perumpamaan yang jelas.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'V / Sifat い',value:'Bentuk biasa + ==ようだ / ようです==',isJa:true},
    {key:'Sifat な',value:'Akar + ==なようだ== (静[しず]かなよう)',isJa:true},
    {key:'Nomina',value:'N + ==のようだ== (休[やす]みのよう)',isJa:true},
    {key:'Perumpamaan',value:'まるで N==のようだ / のように==',isJa:true},
   ],
   exceptionTitle:'Nomina = の, Sifat な = な!',
   exceptionBody:'Jangan tulis `だようだ` atau `ますようです`. Simpan kesopanan hanya di ujung (`ようです`), dan hindari memasangkannya dengan `〜によると`.',
   reminder:{ja:'外[そと]は少[すこ]し==寒[さむ]いようです==。',translation:'Di luar tampaknya agak dingin.'},
   relatedTitle:'Keluarga dugaan & perumpamaan',
   related:[
    {ja:'〜みたいだ',meaning:'kayaknya (versi lisan)'},
    {ja:'〜らしい',meaning:'rupanya (info luar)'},
    {ja:'〜そうだ (tampilan)',meaning:'kelihatannya (spontan)'},
   ],
  },
  practiceLead:'Gunakan の untuk nomina, な untuk kata sifat な, dan bentuk biasa untuk verba sebelum ようです, berdasarkan petunjuk yang diamati sendiri.',
 },

 G081:{
  id:'G081',
  strandLabel:'Informasi & Struktur Kalimat · Dugaan Percakapan (みたいだ)',
  meaning:{
   heading:'Menyampaikan dugaan sehari-hari dari petunjuk sekitar atau perumpamaan akrab.',
   lead:'Bayangkan versi percakapan santai dan super praktis dari 〜ようだ (G080): itulah ==〜みたいだ== (**〜みたいです**)! Kabar baik buat kamu: sambungannya **jauh lebih simpel** karena **nomina dan kata sifat な langsung menempel polos** tanpa だ, tanpa の, dan tanpa な (`雨[あめ]==みたい==`, `静[しず]か==みたい==`)!',
   beforeAfter:{
    beforeLabel:'Gaya tulisan / formal (〜ようです)',
    beforeText:'外[そと]は雨[あめ]のようです。',
    beforeIsJapanese:true,
    beforeSub:'Tampaknya di luar hujan. (sedikit formal)',
    afterLabel:'Gaya percakapan sehari-hari (〜みたいです)',
    afterJa:'外[そと]は==雨[あめ]みたいです==よ。',
    afterSub:'Di luar kayaknya hujan deh.',
   },
   breakdownTitle:'Bedah peran kalimat · (V・い biasa / N・な langsung polos!) + みたいだ',
   tokens:[
    {ja:'外[そと]は',role:'Topik',literal:'di luar'},
    {ja:'雨[あめ]',role:'Nomina polos (TANPA の/だ!)',literal:'hujan'},
    {ja:'==みたいです==よ',role:'Dugaan lisan alami',literal:'kayaknya… lho',focus:true},
   ],
   contextSignals:['Nみたいだ (tanpa の/だ!)','な-adjみたいだ (tanpa な/だ!)','V普通形[ふつうけい]＋みたいだ','〜みたいなN (seperti N)'],
  },
  formation:{
   heading:'Tempelkan みたいだ pada bentuk biasa kata kerja, sifat い, atau nomina dan sifat な polos.',
   lead:'Ini ciri pembeda terpenting yang wajib hafal di luar kepala: ==雨[あめ]みたいだ== (bukan `雨[あめ]のみたいだ` ×, bukan `雨[あめ]だみたいだ` ×) dan ==静[しず]かみたいだ== (bukan `静[しず]かなみたいだ` ×)! Untuk bentuk **lampau atau negatif**, kembalikan `だった` / `じゃない` di depan (`休[やす]みだった==みたい==`, `暇[ひま]じゃない==みたい==`).',
   chainTitle:'(V・い biasa / N・な polos!) + みたいだ / みたいです',
   chainKind:'formula',
   steps:[
    {form:'V / Sifat い (biasa)',label:'壊[こわ]れた · 降[ふ]っている · 高[たか]い'},
    {form:'Nomina / Sifat な (POLOS!)',label:'雨[あめ] · 休[やす]み · 静[しず]か · 便利[べんり]'},
    {form:'==＋ みたいだ / みたいです==',label:'雨[あめ]みたいです · 壊[こわ]れたみたい',focus:true},
   ],
   tables:[
    {
     heading:'Tabel sambungan super ringkas 〜みたいだ',
     headers:['Kelas kata','Non-lampau (+)','Lampau / Negatif','Contoh'],
     rows:[
      {
       cells:['Verba (V)','V普通形[ふつうけい] + ==みたい==','V-た / V-ない + ==みたい==','電車[でんしゃ]が==遅[おく]れているみたい==ですよ。'],
       jaCols:[1,2,3],
      },
      {
       cells:['Kata sifat い','〜い + ==みたい==','〜かった / 〜くない + ==みたい==','今日[きょう]は昨日[きのう]より==寒[さむ]いみたい==だね。'],
       jaCols:[1,2,3],
      },
      {
       cells:['Kata sifat な','Akar POLOS + ==みたい==','〜だった / 〜じゃない + ==みたい==','田中[たなか]さんは今[いま]==暇[ひま]みたい==だよ。'],
       jaCols:[1,2,3],
       badge:{text:'Tanpa な / だ!',tone:'sand'},
      },
      {
       cells:['Nomina (N)','N POLOS + ==みたい==','〜だった / 〜じゃない + ==みたい==','あの店[みせ]、今日[きょう]は==休[やす]みみたい==です。'],
       jaCols:[1,2,3],
       badge:{text:'Tanpa の / だ!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Batas register penting:** **〜みたいだ** sangat alami dalam obrolan harian, pesan singkat, maupun pembicaraan santai dengan rekan kerja, tetapi **hindari memakainya di laporan resmi, pengumuman tertulis, atau esai formal**—di situasi formal, selalu beralih ke **〜ようだ / 〜ようです**.',
   qa:[
    {speaker:'A',ja:'あれ、山田[やまだ]さん、まだ来[き]てないの？',translation:'Eh, Yamada-san belum datang juga?'},
    {speaker:'B',ja:'うん、さっき連絡[れんらく]があって、道[みち]が==混[こ]んでいるみたい==だよ。',translation:'Iya, barusan ngabarin, kayaknya jalanannya lagi macet.'},
   ],
  },
  examples:{
   heading:'Ungkapan dugaan & perumpamaan paling sering terdengar di percakapan Jepang sehari-hari.',
   lead:'Seperti ようだ, **みたいだ** juga berubah seperti kata sifat な untuk memodifikasi kata lain: **〜みたいなN** (“N seperti…”) dan **〜みたいにV** (“melakukan V seperti…”).',
   sentence:{
    label:'Kalimat · Dugaan kasual melihat langit / jalan',
    ja:'外[そと]が暗[くら]くなってきたね。そろそろ==雨[あめ]みたい==だよ。',
    translation:'Di luar makin gelap nih. Kayaknya sebentar lagi hujan deh.',
    note:'雨[あめ] (nomina polos tanpa の/だ) + みたいだよ.',
   },
   dialogue:{
    label:'Percakapan · Memuji hasil foto teman (perumpamaan)',
    turns:[
     {speaker:'A',ja:'ねえ、昨日[きのう]海[うみ]で撮[と]った写真[しゃしん]を見[み]て！',translation:'Hei, lihat foto yang kuambil di pantai kemarin deh!'},
     {speaker:'B',ja:'うわあ、きれい！まるで==絵[え]みたい==だね！プロ==みたい==に撮[と]れてるよ！',translation:'Wah, indahnya! Beneran kayak lukisan ya! Hasil jepretannya kayak fotografer pro lho!'},
    ],
    note:'絵[え]みたい (perumpamaan nomina) dan プロみたいに (memodifikasi verba 撮[と]れてる).',
   },
   reading:{
    label:'Bacaan singkat · Kucing baru di halaman rumah',
    ja:'今朝[けさ]、庭[にわ]に白[しろ]い猫[ねこ]が座[すわ]っていました。とても人[ひと]に慣[な]れている==みたいで==、私[わたし]が近[ちか]づいても逃[に]げませんでした。首輪[くびわ]をしているので、近所[きんじょ]のペット==みたいです==。まるでお人形[にんぎょう]==みたいに==かわいかったです。',
    translation:'Pagi tadi seekor kucing putih duduk di halaman. Kayaknya sangat jinak dengan manusia, pas saya dekati pun tidak kabur. Karena memakai kalung, kayaknya itu peliharaan tetangga. Sungguh lucu kayak boneka.',
    note:'慣[な]れているみたいで (dugaan V), ペットみたいです (dugaan N polos), お人形[にんぎょう]みたいに (perumpamaan).',
   },
   comparison:{
    heading:'Perbandingan · 〜みたいだ vs 〜ようだ (beda tipis di sambungan!)',
    columns:[
     {label:'〜みたいだ (Lisan)',tone:'mint'},
     {label:'〜ようだ (Formal / Tulisan)',tone:'sky'},
    ],
    rows:[
     {aspect:'Nomina (+)',cells:['`雨[あめ]==みたいだ==` (langsung polos!)','`雨[あめ]==のようだ==` (wajib の!)']},
     {aspect:'Kata sifat な (+)',cells:['`元気[げんき]==みたいだ==` (langsung polos!)','`元気[げんき]==なようだ==` (wajib な!)']},
     {aspect:'Modifikasi N / V',cells:['`春[はる]==みたいな==日[ひ]` · `プロ==みたいに==`','`春[はる]==のような==日[ひ]` · `プロ==のように==`']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan sisipkan の, な, atau だ sebelum みたいだ!',
     wrong:'あのお店[みせ]、今日[きょう]は休[やす]みのみたいです。とても静[しず]かなみたいです。',
     right:'あのお店[みせ]、今日[きょう]は==休[やす]みみたいです==。とても==静[しず]かみたいです==。',
     reason:'Nomina dan kata sifat な non-lampau positif langsung menempel polos ke **みたいだ** tanpa の, な, ataupun だ.',
    },
    {
     kind:'boundary',
     badge:'Pertahankan だった untuk dugaan masa lalu!',
     wrong:'昨日[きのう]は雨[あめ]みたいでした（ketika maksudnya “kemarin kayaknya hujan”）。',
     right:'昨日[きのう]は==雨[あめ]だったみたいです==。',
     reason:'Untuk menduga fakta yang sudah terjadi kemarin, letakkan lampau **だった** di depan (`雨[あめ]だったみたいです`).',
    },
   ],
  },
  writing:{
   heading:'Tulis satu dugaan santai atau perumpamaan keren dari keseharianmu memakai 〜みたいです / 〜みたいな!',
   prompt:'Tulis 1–2 kalimat memakai Nみたいだ / V普通形[ふつうけい]みたいだ / NみたいなN.',
   starter:'（petunjuk / topik）は（N polos / V biasa）==みたいです==。',
   aids:[
    {ja:'雨[あめ]みたいです',meaning:'kayaknya hujan'},
    {ja:'休[やす]みみたいです',meaning:'kayaknya tutup / libur'},
    {ja:'忙[いそが]しいみたいです',meaning:'kayaknya sibuk'},
    {ja:'まるで絵[え]みたいです',meaning:'beneran kayak lukisan'},
    {ja:'〜みたいなN',meaning:'N yang seperti…'},
   ],
   placeholder:'Tulis dugaan atau perumpamaan 〜みたいだ di sini…',
   rubric:[
    'Menempelkan nomina dan kata sifat な non-lampau positif secara polos (tanpa の, な, atau だ).',
    'Dipakai dalam nada percakapan sehari-hari yang alami.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'V / Sifat い',value:'Bentuk biasa + ==みたいだ / みたいです==',isJa:true},
    {key:'Sifat な / N (+)',value:'POLOS tanpa だ/の/な + ==みたいだ==',isJa:true},
    {key:'Lampau depan',value:'N / な + ==だったみたい==',isJa:true},
    {key:'Modifikasi',value:'〜==みたいな==N · 〜==みたいに==V',isJa:true},
   ],
   exceptionTitle:'Tanpa の, tanpa な, tanpa だ!',
   exceptionBody:'Selalu tulis **休[やす]みみたい** dan **静[しず]かみたい** (jangan `休[やす]みのみたい`!). Untuk laporan resmi, ganti ke **〜ようだ**.',
   reminder:{ja:'外[そと]はもう==暗[くら]いみたい==だよ。',translation:'Di luar kayaknya sudah gelap lho.'},
   relatedTitle:'Keluarga dugaan & perumpamaan',
   related:[
    {ja:'〜ようだ',meaning:'tampaknya (lebih formal)'},
    {ja:'〜らしい',meaning:'rupanya / kabarnya'},
    {ja:'〜そうだ (tampilan)',meaning:'kelihatannya'},
   ],
  },
  practiceLead:'Tempelkan nomina dan kata sifat な non-lampau positif secara polos (tanpa だ/の/な) sebelum みたいだ, dan simpan 〜ようだ untuk tulisan resmi.',
 },

 G082:{
  id:'G082',
  strandLabel:'Informasi & Struktur Kalimat · Info Luar & Sifat Khas (らしい)',
  meaning:{
   heading:'Menyampaikan dugaan objektif dari informasi luar atau sifat khas sesuatu.',
   lead:'==〜らしい== punya **DUA wajah penting** di JLPT N4! **Pertama (Dugaan objektif):** menyimpulkan dari kabar, berita, atau bukti tidak langsung dengan nada lebih netral dan berjarak (`明日[あした]は休[やす]み==らしい==` = “Kabarnya besok libur”). **Kedua (`N＋らしい`):** memuji sifat yang cocok banget dengan jati dirinya (`春[はる]==らしい==天気[てんき]` = “Cuaca khas musim semi”)!',
   beforeAfter:{
    beforeLabel:'Kabar langsung persis dari sumber (そうだ kabar)',
    beforeText:'ニュースによると、明日[あした]は雨[あめ]だそうです。',
    beforeIsJapanese:true,
    beforeSub:'Menurut berita, katanya besok hujan.',
    afterLabel:'Dugaan objektif dari kabar / info luar (らしい)',
    afterJa:'明日[あした]は午後[ごご]から雨[あめ]==らしいです==よ。',
    afterSub:'Rupanya / kabarnya besok mulai siang akan hujan lho.',
   },
   breakdownTitle:'Bedah peran kalimat · (V・い biasa / N・な tanpa だ) + らしい',
   tokens:[
    {ja:'明日[あした]は午後[ごご]から',role:'Waktu',literal:'besok mulai siang'},
    {ja:'雨[あめ]',role:'Nomina (TANPA だ!)',literal:'hujan'},
    {ja:'==らしいです==よ',role:'Dugaan objektif dari info luar',literal:'kabarnya / rupanya',focus:true},
   ],
   contextSignals:['〜らしいです (kabarnya / rupanya)','N＋らしい (khas N!)','春[はる]らしい / 男[おとこ]らしい / 彼[かれ]らしい','N / な-adj tanpa だ!'],
  },
  formation:{
   heading:'Tempelkan らしい pada bentuk biasa kata kerja, sifat い, atau nomina dan sifat な polos.',
   lead:'Sama seperti みたいだ, di depan ==らしい== **buang だ** pada nomina dan kata sifat な non-lampau positif (`休[やす]み==らしい==`, `本当[ほんとう]==らしい==`, bukan `休[やす]みだらしい` ×)! Untuk bentuk lampau/negatif, pertahankan di depan (`休[やす]みだった==らしい==`, `来[こ]なかった==らしい==`). Karena らしい berakhiran **い**, ia berkonjugasi seperti **kata sifat い** (`春[はる]==らしくない==` = “tidak seperti musim semi biasanya”).',
   chainTitle:'(V・い biasa / N・な polos tanpa だ!) + らしい',
   chainKind:'formula',
   steps:[
    {form:'V / Sifat い (biasa)',label:'行[い]く · 終[お]わった · おいしい'},
    {form:'Nomina / Sifat な (tanpa だ!)',label:'休[やす]み · 本当[ほんとう] · 春[はる] · 彼[かれ]'},
    {form:'==＋ らしい / らしいです==',label:'休[やす]みらしい · 春[はる]らしい天気[てんき]',focus:true},
   ],
   tables:[
    {
     heading:'Dua fungsi utama 〜らしい di JLPT N4',
     headers:['Fungsi','Contoh kalimat','Makna'],
     rows:[
      {
       cells:['1. Dugaan dari info luar','駅[えき]の前[まえ]に新[あたら]しい店[みせ]が==できたらしい==ですよ。','Kabarnya / rupanya di depan stasiun baru buka toko baru lho.'],
       jaCols:[1],
       badge:{text:'Info / Rumor',tone:'mint'},
      },
      {
       cells:['1. Dugaan (N tanpa だ)','あのお店[みせ]、今日[きょう]は==休[やす]みらしい==です。','Rupanya toko itu hari ini libur.'],
       jaCols:[1],
       badge:{text:'Tanpa だ!',tone:'sand'},
      },
      {
       cells:['2. Sifat khas (“khas N”)','暖[あたた]かくて、やっと==春[はる]らしい==天気[てんき]になりましたね。','Hangat sekali, akhirnya jadi cuaca yang benar-benar khas musim semi ya!'],
       jaCols:[1],
       badge:{text:'Khas N!',tone:'sky'},
      },
     ],
    },
   ],
   constraintNote:'**Batas pemakaian penting:** **(1)** Jangan pakai **〜らしい** untuk menebak makanan atau barang yang **langsung ada di depan matamu** (`このケーキおいしらしい` × → pakai **おいしそう** atau **おいしいみたい**)! **(2)** Jangan pakai 〜らしい untuk perasaan atau gejala dirimu sendiri (`私[わたし]は風邪[かぜ]をひいたらしい` terasa aneh seperti membicarakan orang lain → pakai **ようだ / みたいだ**).',
   qa:[
    {speaker:'A',ja:'山田[やまだ]さん、来月[らいげつ]大阪[おおさか]へ転勤[てんきん]するって本当[ほんとう]ですか。',translation:'Benarkah Yamada-san bulan depan pindah tugas ke Osaka?'},
    {speaker:'B',ja:'ええ、どうも==本当[ほんとう]らしい==ですよ。さっき総務[そうむ]の人[ひと]から聞[き]きました。',translation:'Iya, rupanya memang benar lho. Tadi saya dengar dari bagian umum.'},
   ],
  },
  examples:{
   heading:'Kuasai kedua fungsinya: meneruskan rumor/info secara objektif dan memuji ciri khas seseorang atau musim.',
   lead:'Cermati konteksnya: dalam `彼[かれ]らしい優[やさ]しい言葉[ことば]` (“kata-kata lembut yang khas dirinya banget”), **N＋らしい** berarti **sifat khas yang pas**, bukan gosip!',
   sentence:{
    label:'Kalimat · Dugaan dari informasi yang beredar',
    ja:'あの人気[にんき]のパン屋[や]さんは、水曜日[すいようび]が==休[やす]みらしい==です。',
    translation:'Rupanya toko roti populer itu libur setiap hari Rabu.',
    note:'休[やす]み (nomina tanpa だ) + らしいです.',
   },
   dialogue:{
    label:'Percakapan · Memuji sifat khas teman (N＋らしい)',
    turns:[
     {speaker:'A',ja:'ケンさん、また困[こま]っている後輩[こうはい]を手伝[てつだ]っていたよ。',translation:'Ken tadi bantu junior yang kesusahan lagi lho.'},
     {speaker:'B',ja:'あはは、いかにも==ケンさんらしい==ね！本当[ほんとう]に優[やさ]しい人[ひと]だよね。',translation:'Haha, bener-bener khas Ken banget ya! Dia memang orang yang baik hati.'},
    ],
    note:'ケンさんらしい = “khas / persis seperti sifat baik Ken” (bukan dugaan kabar!).',
   },
   reading:{
    label:'Bacaan singkat · Kabar festival musim panas di kota',
    ja:'今年[ことし]の夏祭[なつまつ]りは、三年[さんねん]ぶりに大[おお]きく==開[ひら]かれるらしい==です。夜[よる]には花火[はなび]も==上[あ]がるらしい==ので、今[いま]から楽[たの]しみです。浴衣[ゆかた]を着[き]て出[で]かければ、==夏[なつ]らしい==いい思[おも]い出[で]ができそうです。',
    translation:'Kabarnya festival musim panas tahun ini akan digelar meriah lagi setelah tiga tahun. Rupanya malam harinya juga ada kembang api, jadi dari sekarang sudah tak sabar. Kalau pergi memakai yukata, kelihatannya bakal jadi kenangan indah khas musim panas.',
    note:'Menggabungkan kedua fungsi sekaligus: 開[ひら]かれるらしい / 上[あ]がるらしい (info luar) + 夏[なつ]らしい (khas musim panas)!',
   },
   comparison:{
    heading:'Perbandingan · 〜らしい (Objektif / Info) vs 〜ようだ (Petunjuk sendiri) vs N＋らしい (Khas N)',
    columns:[
     {label:'〜らしい (Dugaan info)',tone:'mint'},
     {label:'〜ようだ (Dugaan indra)',tone:'sky'},
     {label:'N＋らしい (Khas N)',tone:'sand'},
    ],
    rows:[
     {aspect:'Makna inti',cells:['“Rupanya / kabarnya…” (jarak objektif)','“Tampaknya…” (melihat/merasa sendiri)','“Benar-benar khas N!” (positif / tipikal)']},
     {aspect:'Contoh',ja:true,cells:['彼[かれ]は来月[らいげつ]==引[ひ]っ越[こ]すらしい==。','彼[かれ]はもう==帰[かえ]ったようだ==。','今日[きょう]は==秋[あき]らしい==涼[すず]しい風[かぜ]だ。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Buang だ sebelum らしい pada nomina & sifat な!',
     wrong:'あそこのレストランはいつも満席[まんせき]だらしいです。',
     right:'あそこのレストランはいつも==満席[まんせき]らしいです==。',
     reason:'Nomina dan kata sifat な non-lampau positif langsung disambung ke **らしい** tanpa だ (`満席[まんせき]らしいです`, `本当[ほんとう]らしいです`).',
    },
    {
     kind:'boundary',
     badge:'Jangan pakai 〜らしい untuk menebak benda tepat di depan mata',
     wrong:'わあ、このケーキ、甘[あま]いらしいね！（sambil melihat kue di piring）',
     right:'わあ、このケーキ、==甘[あま]そうだね==！',
     reason:'Untuk kesan visual spontan tepat di depan mata, pakai **〜そうだ tampilan** (`甘[あま]そう`), bukan 〜らしい.',
    },
   ],
  },
  writing:{
   heading:'Tulis satu kabar yang kamu dengar (〜らしいです) ATAU satu pujian “khas …” (Nらしい)!',
   prompt:'Tulis 1–2 kalimat memakai V/い/N + らしいです (boleh juga 春[はる]らしい / 彼[かれ]らしい).',
   starter:'（info luar / musim）==らしい==です。',
   aids:[
    {ja:'休[やす]みらしいです',meaning:'rupanya libur / tutup'},
    {ja:'本当[ほんとう]らしいです',meaning:'rupanya benar'},
    {ja:'雨[あめ]が降[ふ]るらしいです',meaning:'kabarnya bakal hujan'},
    {ja:'春[はる]らしい天気[てんき]',meaning:'cuaca khas musim semi'},
    {ja:'〜さんらしい',meaning:'khas … banget'},
   ],
   placeholder:'Tulis kalimat 〜らしい milikmu di sini…',
   rubric:[
    'Menghapus だ sebelum らしい pada nomina & kata sifat な non-lampau positif.',
    'Menggunakannya secara tepat sebagai dugaan info luar atau sifat khas N (bukan kesan visual langsung).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'V / Sifat い',value:'Bentuk biasa + ==らしい==',isJa:true},
    {key:'Sifat な / N (+)',value:'POLOS tanpa だ + ==らしい==',isJa:true},
    {key:'Fungsi 1',value:'Dugaan objektif dari kabar / info luar'},
    {key:'Fungsi 2',value:'N + ==らしい== = “khas N banget!” (春[はる]らしい)',isJa:true},
   ],
   exceptionTitle:'Tanpa だ & kenali 2 maknanya!',
   exceptionBody:'Jangan tulis `休[やす]みだらしい` → **休[やす]みらしい**. Cek konteks: `彼[かれ]らしい` = “khas dia banget”, bukan gosip!',
   reminder:{ja:'暖[あたた]かくて、==春[はる]らしい==一日[いちにち]ですね。',translation:'Hangat sekali, hari yang benar-benar khas musim semi ya.'},
   relatedTitle:'Keluarga kabar & dugaan',
   related:[
    {ja:'〜そうだ (kabar)',meaning:'katanya (sumber jelas)'},
    {ja:'〜ようだ / みたいだ',meaning:'tampaknya (petunjuk sendiri)'},
    {ja:'〜かもしれない',meaning:'mungkin (belum pasti)'},
   ],
  },
  practiceLead:'Hapus だ pada nomina/sifat な sebelum らしい, dan bedakan dua fungsinya: dugaan objektif dari informasi luar vs sifat khas N.',
 },

 G083:{
  id:'G083',
  strandLabel:'Informasi & Struktur Kalimat · Kemungkinan (かもしれない)',
  meaning:{
   heading:'Menyatakan kemungkinan terbuka yang belum pasti.',
   lead:'Awan mulai mendung tapi belum tentu hujan, atau teman belum datang mungkin macet? Pakailah ==〜かもしれない== (**〜かもしれません**)! Pola ini membiarkan **dua kemungkinan tetap terbuka** (“bisa jadi ya, bisa jadi tidak”), dan di obrolan santai sering dipendekkan menjadi ==〜かも== (`今日[きょう]は雨[あめ]==かも==`)!',
   beforeAfter:{
    beforeLabel:'Pernyataan pasti',
    beforeText:'午後[ごご]から雨[あめ]が降[ふ]ります。',
    beforeIsJapanese:true,
    beforeSub:'Mulai siang akan turun hujan.',
    afterLabel:'Kemungkinan terbuka yang belum pasti (かもしれない)',
    afterJa:'午後[ごご]から雨[あめ]が==降[ふ]るかもしれません==。',
    afterSub:'Mulai siang mungkin akan turun hujan.',
   },
   breakdownTitle:'Bedah peran kalimat · klausa biasa (tanpa だ) + かもしれません',
   tokens:[
    {ja:'午後[ごご]から雨[あめ]が降[ふ]る',role:'Kemungkinan (bentuk biasa)',literal:'mulai siang hujan turun'},
    {ja:'==かもしれません==',role:'“Mungkin / barangkali”',literal:'tidak bisa dipastikan tidak',focus:true},
   ],
   contextSignals:['もしかしたら〜かもしれない','〜かもしれません','〜かも (santai lisan)','N / な-adj tanpa だ!'],
  },
  formation:{
   heading:'Tempelkan かもしれない pada bentuk biasa, tanpa だ untuk nomina dan sifat な.',
   lead:'Aturannya sangat bersih: **buang だ** pada nomina & kata sifat な non-lampau positif (`雨[あめ]==かもしれない==`, `暇[ひま]==かもしれない==`, bukan `雨[あめ]だかもしれない` ×). Pertahankan **だった / じゃない** untuk lampau & negatif (`雨[あめ]だった==かもしれない==`). Ingat pula: kesopanan hanya di akhir pada ==かもしれません==—jangan pernah `遅[おく]れますかもしれません`!',
   chainTitle:'(V・い biasa / N・な polos!) + かもしれない / かもしれません',
   chainKind:'formula',
   steps:[
    {form:'V / Sifat い (biasa)',label:'遅[おく]れる · 降[ふ]った · 寒[さむ]い'},
    {form:'Nomina / Sifat な (tanpa だ!)',label:'雨[あめ] · 休[やす]み · 暇[ひま] · 大変[たいへん]'},
    {form:'==＋ かもしれない / かもしれません==',label:'雨[あめ]かもしれません · 降[ふ]ったかも',focus:true},
   ],
   tables:[
    {
     heading:'Matriks sambungan 〜かもしれない (sekarang, negatif, lampau)',
     headers:['Jenis','Contoh kalimat','Arti'],
     rows:[
      {
       cells:['Verba (masa depan / sekarang)','電車[でんしゃ]が==遅[おく]れるかもしれません==。','Keretanya mungkin akan terlambat.'],
       jaCols:[1],
      },
      {
       cells:['Dugaan masa lalu (V-た!)','昨日[きのう]の夜[よる]、雪[ゆき]が==降[ふ]ったかもしれません==。','Semalam mungkin sudah turun salju.'],
       jaCols:[1],
       badge:{text:'Lampau di depan!',tone:'mint'},
      },
      {
       cells:['Nomina / Sifat な (+)','明日[あした]は==雨[あめ]かもしれません==。','Besok mungkin hujan.'],
       jaCols:[1],
       badge:{text:'Tanpa だ!',tone:'sand'},
      },
      {
       cells:['Singkatan akrab (かも)','あ、傘[かさ]を電車[でんしゃ]に==忘[わす]れたかも==！','Aduh, kayaknya aku kelupaan payung di kereta deh!'],
       jaCols:[1],
       badge:{text:'Lisan santai',tone:'sky'},
      },
     ],
    },
   ],
   constraintNote:'**Jebakan klasik masa lalu:** Untuk menduga hal yang **mungkin SUDAH terjadi di masa lalu**, ubah **klausa depan** ke lampau (`忘[わす]れた==かもしれません==`, `休[やす]みだった==かもしれません==`)—**JANGAN** mengubah akhiran menjadi `かもしれませんでした`!',
   qa:[
    {speaker:'A',ja:'あれ、山田[やまだ]さんはもう帰[かえ]りましたか。',translation:'Lho, Yamada-san sudah pulang?'},
    {speaker:'B',ja:'かばんがないので、もう==帰[かえ]ったかもしれません==ね。',translation:'Tasnya sudah tidak ada, jadi mungkin sudah pulang ya.'},
   ],
  },
  examples:{
   heading:'Ungkapan rendah hati paling berguna untuk jaga-jaga, tebakan terbuka, dan melunakkan pendapat.',
   lead:'Pasangkan dengan kata keterangan **もしかしたら** (“jangan-jangan / barangkali”) di awal kalimat agar nuansa dugaannya makin alami!',
   sentence:{
    label:'Kalimat · Berjaga-jaga soal cuaca',
    ja:'夕方[ゆうがた]から==雨[あめ]かもしれません==から、傘[かさ]を持[も]って行[い]きます。',
    translation:'Karena mulai sore mungkin hujan, saya akan membawa payung.',
    note:'雨[あめ] (nomina tanpa だ) + かもしれません.',
   },
   dialogue:{
    label:'Percakapan · Rekan kerja mencari barang yang hilang',
    turns:[
     {speaker:'A',ja:'会議室[かいぎしつ]にファイルがなかったんだけど、見[み]なかった？',translation:'Filenya nggak ada di ruang rapat nih, kamu lihat nggak?'},
     {speaker:'B',ja:'うーん、もしかしたら受付[うけつけ]の机[つくえ]の上[うえ]に==あるかも==。見[み]てくるね！',translation:'Hmm, jangan-jangan ada di atas meja resepsionis kali. Biar kucek ya!'},
    ],
    note:'もしかしたら〜かも adalah pasangan emas bahasa percakapan sehari-hari.',
   },
   reading:{
    label:'Bacaan singkat · Rencana akhir pekan yang fleksibel',
    ja:'今度[こんど]の日曜日[にちようび]は友達[ともだち]と山[やま]へハイキングに行[い]く予定[よてい]です。ただ、天気予報[てんきよほう]によると、午後[ごご]は==雨[あめ]かもしれません==。山[やま]の上[うえ]は==寒[さむ]いかもしれません==から、雨具[あまぐ]と上着[うわぎ]を用意[ようい]しておきます。',
    translation:'Hari Minggu ini saya berencana pergi mendaki bersama teman. Hanya saja, menurut prakiraan cuaca, siang hari mungkin hujan. Di puncak gunung mungkin dingin juga, jadi saya akan menyiapkan jas hujan dan jaket.',
    note:'雨[あめ]かもしれません (nomina polos) dan 寒[さむ]いかもしれません (kata sifat い).',
   },
   comparison:{
    heading:'Perbandingan · Tingkat Keyakinan Dugaan JLPT N4',
    columns:[
     {label:'〜かもしれない',tone:'mint'},
     {label:'〜でしょう / と思[おも]う',tone:'sky'},
     {label:'きっと〜 / 〜はずだ',tone:'sand'},
    ],
    rows:[
     {aspect:'Tingkat yakin',cells:['**Terbuka / rendah–sedang** (“mungkin saja”)','**Sedang–tinggi** (“sepertinya / saya rasa”)','**Sangat yakin** (“pasti / seharusnya”)']},
     {aspect:'Kata pasangan',cells:['`もしかしたら`','`たぶん`','`きっと` · `ぜったい`']},
     {aspect:'Contoh',ja:true,cells:['雨[あめ]==かもしれない==。','たぶん雨[あめ]==でしょう==。','==きっと==晴[は]れる==でしょう==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Hapus だ sebelum かもしれない (dan jangan pakai ます!)',
     wrong:'明日[あした]は休[やす]みだかもしれません。少[すこ]し遅[おく]れますかもしれません。',
     right:'明日[あした]は==休[やす]みかもしれません==。少[すこ]し==遅[おく]れるかもしれません==。',
     reason:'Nomina/sifat な non-lampau positif membuang **だ** (`休[やす]みかもしれません`), dan verba wajib **bentuk biasa** (`遅[おく]れるかもしれません`).',
    },
    {
     kind:'boundary',
     badge:'Lampau diletakkan di klausa DEPAN, bukan di かもしれません',
     wrong:'鍵[かぎ]を家[いえ]に忘[わす]れるかもしれませんでした。',
     right:'鍵[かぎ]を家[いえ]に==忘[わす]れたかもしれません==。',
     reason:'Untuk menduga kejadian yang mungkin sudah lewat, ubah verba depan menjadi **V-た** (`忘[わす]れたかもしれません`).',
    },
   ],
  },
  writing:{
   heading:'Tulis satu kemungkinan yang perlu diantisipasi hari ini atau minggu ini memakai 〜かもしれません!',
   prompt:'Tulis 1–2 kalimat memakai V普通形[ふつうけい] / い / N polos + かもしれません (boleh pakai もしかしたら).',
   starter:'もしかしたら、（kemungkinan V biasa / N polos）==かもしれません==。',
   aids:[
    {ja:'もしかしたら',meaning:'barangkali / jangan-jangan'},
    {ja:'雨[あめ]かもしれません',meaning:'mungkin hujan'},
    {ja:'遅[おく]れるかもしれません',meaning:'mungkin terlambat'},
    {ja:'忘[わす]れたかもしれません',meaning:'mungkin tadi lupa'},
    {ja:'大変[たいへん]かもしれません',meaning:'mungkin berat'},
   ],
   placeholder:'Tulis kemungkinan terbuka dengan 〜かもしれません di sini…',
   rubric:[
    'Menghapus だ untuk nomina/sifat な non-lampau positif dan memakai bentuk biasa untuk verba.',
    'Meletakkan bentuk lampau di klausa depan (bukan di かもしれません) bila menduga masa lalu.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'V / Sifat い',value:'Bentuk biasa + ==かもしれない / かもしれません==',isJa:true},
    {key:'Sifat な / N (+)',value:'POLOS tanpa だ + ==かもしれません==',isJa:true},
    {key:'Dugaan lampau',value:'V-た / 〜だった + ==かもしれません==',isJa:true},
    {key:'Akrab',value:'〜==かも== (もしかしたら〜かも)',isJa:true},
   ],
   exceptionTitle:'Tanpa だ, tanpa ます, lampau di depan!',
   exceptionBody:'Jangan tulis `雨[あめ]だかもしれません`, `来[き]ますかもしれません`, atau `かもしれませんでした`. Semuanya ditaruh di **klausa depan**!',
   reminder:{ja:'道[みち]が混[こ]んでいるので、少[すこ]し==遅[おく]れるかもしれません==。',translation:'Karena jalanan macet, saya mungkin akan sedikit terlambat.'},
   relatedTitle:'Keluarga kemungkinan & dugaan',
   related:[
    {ja:'きっと〜',meaning:'pasti… (keyakinan tinggi)'},
    {ja:'〜はずだ',meaning:'seharusnya… (logika)'},
    {ja:'〜ようだ / みたいだ',meaning:'tampaknya (ada petunjuk)'},
   ],
  },
  practiceLead:'Gunakan bentuk biasa (tanpa だ untuk nomina/sifat な non-lampau positif) sebelum かもしれません, dan taruh lampau di klausa depan untuk dugaan masa lalu.',
 },

 G084:{
  id:'G084',
  strandLabel:'Informasi & Struktur Kalimat · Dugaan Penuh Keyakinan (きっと〜)',
  meaning:{
   heading:'Menegaskan keyakinan pribadi yang kuat bahwa suatu prediksi akan terwujud.',
   lead:'Temanmu sudah belajar mati-matian dan kamu ingin menyemangati: **“Kamu pasti lulus kok!”** (`==きっと==合格[ごうかく]すると思[おも]いますよ！`) Kata keterangan ==きっと== memancarkan **keyakinan personal yang hangat dan kuat**—sehingga sangat serasi dipasangkan dengan penutup prediksi seperti **〜でしょう**, **〜と思[おも]います**, atau **〜はずです**!',
   beforeAfter:{
    beforeLabel:'Prediksi biasa (sedang)',
    beforeText:'明日[あした]は晴[は]れると思[おも]います。',
    beforeIsJapanese:true,
    beforeSub:'Saya rasa besok akan cerah.',
    afterLabel:'Menegaskan keyakinan kuat (きっと〜)',
    afterJa:'==きっと==明日[あした]は晴[は]れると思[おも]います。',
    afterSub:'Saya yakin besok pasti akan cerah!',
   },
   breakdownTitle:'Bedah peran kalimat · adverbia きっと + klausa prediksi + penutup yakin',
   tokens:[
    {ja:'==きっと==',role:'Adverbia keyakinan kuat',literal:'pasti / yakin sekali',focus:true},
    {ja:'合格[ごうかく]する',role:'Isi prediksi (biasa)',literal:'akan lulus'},
    {ja:'と思[おも]います',role:'Penutup prediksi serasi',literal:'saya yakin demikian'},
   ],
   contextSignals:['きっと〜と思[おも]います','きっと〜でしょう','きっと〜はずです','きっと大丈夫[だいじょうぶ]です'],
  },
  formation:{
   heading:'Letakkan きっと di depan predikat prediksi, lalu tutup dengan ungkapan yakin.',
   lead:'Karena ==きっと== adalah **kata keterangan (adverbia)**, ia **tidak pernah berubah bentuk** dan **tidak boleh ditempeli です** (`きっとです` ×)! Posisikan di depan klausa dugaan, lalu pilih penutup yang serasi: **〜と思[おも]います**, **〜でしょう**, **〜はずです**, atau pernyataan penyemangat **きっと大丈夫[だいじょうぶ]です**!',
   chainTitle:'きっと + Klausa prediksi + (と思います / でしょう / はずです)',
   chainKind:'formula',
   steps:[
    {form:'==きっと==',label:'“pasti / yakin sekali” (adverbia)',focus:true},
    {form:'Klausa prediksi',label:'合格[ごうかく]する · 喜[よろこ]ぶ · おいしい'},
    {form:'Penutup yakin',label:'と思[おも]います · でしょう · はずです'},
   ],
   tables:[
    {
     heading:'Pasangan serasi きっと〜 yang paling alami',
     headers:['Pasangan','Contoh kalimat','Nuansa'],
     rows:[
      {
       cells:['==きっと==〜と思[おも]います','これを見[み]たら、母[はは]は==きっと==喜[よろこ]ぶと思[おも]います。','Keyakinan hangat tentang reaksi orang lain'],
       jaCols:[1],
       badge:{text:'Paling sering',tone:'mint'},
      },
      {
       cells:['==きっと==〜でしょう','たくさん練習[れんしゅう]したから、==きっと==うまくいくでしょう。','Prediksi sopan dan optimistis'],
       jaCols:[1],
      },
      {
       cells:['==きっと==〜はずです','人気[にんき]の店[みせ]なので、==きっと==おいしいはずです。','Keyakinan tinggi berdasar alasan logis'],
       jaCols:[1],
       badge:{text:'Dengan alasan',tone:'sky'},
      },
      {
       cells:['==きっと==大丈夫[だいじょうぶ]です','心配[しんぱい]しないでください。==きっと==大丈夫[だいじょうぶ]ですよ。','Kalimat penyemangat favorit sehari-hari!'],
       jaCols:[1],
       badge:{text:'Penyemangat',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Dua pantangan wajib tahu:** **(1) Jangan pasangkan きっと dengan 〜かもしれない**—keduanya saling bertabrakan (`きっと` = yakin banget vs `かもしれない` = ragu terbuka)! **(2) Jangan pakai きっと untuk fakta yang sudah kamu saksikan sendiri** (`昨日[きのう]きっと雨[あめ]が降[ふ]りました` saat kamu sendiri basah kehujanan adalah salah!).',
   qa:[
    {speaker:'A',ja:'明日[あした]の面接[めんせつ]、緊張[きんちょう]して眠[ねむ]れそうにありません。',translation:'Wawancara besok bikin tegang sampai kayaknya nggak bisa tidur nih.'},
    {speaker:'B',ja:'今[いま]までしっかり準備[じゅんび]してきたんだから、==きっと==うまくいきますよ！',translation:'Kamu kan sudah siapin dengan matang sejauh ini, pasti berjalan lancar kok!'},
   ],
  },
  examples:{
   heading:'Sangat hangat untuk menyemangati teman, menguatkan prediksi optimis, dan menyimpulkan hal yang belum dilihat.',
   lead:'Perhatikan bedanya dengan **必[かなら]ず** (“pasti 100% tanpa kecuali” — untuk aturan, janji, atau hukum alam): **きっと** khusus untuk **dugaan dan harapan yakin dari hati pembicara**!',
   sentence:{
    label:'Kalimat · Menyemangati teman sebelum ujian',
    ja:'毎日[まいにち]頑張[がんば]ったから、==きっと==合格[ごうかく]すると思[おも]いますよ。',
    translation:'Karena sudah berjuang tiap hari, saya yakin kamu pasti lulus kok!',
    note:'きっと berpasangan alami dengan と思[おも]います.',
   },
   dialogue:{
    label:'Percakapan · Memilih kado ulang tahun',
    turns:[
     {speaker:'A',ja:'このカップ、佐藤[さとう]さん気[き]に入[い]ってくれるかな。',translation:'Cangkir ini kira-kira bakal disukai Sato-san nggak ya?'},
     {speaker:'B',ja:'佐藤[さとう]さんは青[あお]が好[す]きだから、==きっと==喜[よろこ]ぶよ！',translation:'Karena Sato-san suka warna biru, dia pasti senang kok!'},
    ],
    note:'Dalam percakapan akrab, きっと＋V辞書形[じしょけい]＋よ terdengar hangat dan penuh keyakinan.',
   },
   reading:{
    label:'Bacaan singkat · Pesan semangat untuk teman yang pindah kota',
    ja:'来月[らいげつ]から新[あたら]しい町[まち]での生活[せいかつ]が始[はじ]まりますね。最初[さいしょ]は慣[な]れないことも多[おお]いでしょうが、あなただから==きっと==すぐ友達[ともだち]ができると思[おも]います。困[こま]ったことがあっても、==きっと==大丈夫[だいじょうぶ]です。応援[おうえん]しています！',
    translation:'Mulai bulan depan kehidupan di kota baru dimulai ya. Awalnya pasti banyak hal yang belum biasa, tapi karena itu dirimu, saya yakin kamu pasti cepat dapat teman. Kalaupun ada kesulitan, pasti baik-baik saja. Saya mendukungmu!',
    note:'きっと menyatukan keyakinan dan dukungan emosional hangat dalam surat/pesan.',
   },
   comparison:{
    heading:'Perbandingan · きっと vs 必[かなら]ず vs たぶん',
    columns:[
     {label:'きっと (Yakin / Dugaan)',tone:'mint'},
     {label:'必[かなら]ず (Pasti 100% / Janji)',tone:'sky'},
     {label:'たぶん (Mungkin besar)',tone:'sand'},
    ],
    rows:[
     {aspect:'Fungsi utama',cells:['**Dugaan yakin & harapan** pribadi','**Janji, aturan wajib, hukum pasti**','**Perkiraan sedang–tinggi** (~70%)']},
     {aspect:'Boleh untuk perintah/janji?',cells:['**Tidak cocok** (`きっと守[まも]って` ×)','**Sangat tepat!** (`必[かなら]ず守[まも]って`)','Tidak']},
     {aspect:'Contoh',ja:true,cells:['==きっと==晴[は]れるでしょう。','明日[あした]==必[かなら]ず==連絡[れんらく]します。','==たぶん==間[ま]に合[あ]うと思[おも]う。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan pasangkan きっと dengan 〜かもしれない!',
     wrong:'彼[かれ]はきっと今日[きょう]の会議[かいぎ]に来[く]るかもしれません。',
     right:'彼[かれ]は==きっと==今日[きょう]の会議[かいぎ]に==来[く]ると思[おも]います==。',
     reason:'**きっと** (yakin sekali) bertentangan dengan **かもしれない** (ragu terbuka). Pasangkan きっと dengan `と思[おも]います`, `でしょう`, atau `はずです`.',
    },
    {
     kind:'boundary',
     badge:'Jangan tempel です langsung pada きっと!',
     wrong:'明日[あした]のテストはきっとです。',
     right:'明日[あした]のテストは==きっと大丈夫[だいじょうぶ]です==。',
     reason:'きっと adalah adverbia, bukan nomina atau kata sifat—tidak boleh berdiri sendiri dengan です (`きっとです` ×).',
    },
   ],
  },
  writing:{
   heading:'Tulis satu kalimat penyemangat atau prediksi penuh keyakinan untuk temanmu memakai きっと〜!',
   prompt:'Tulis 1–2 kalimat memakai きっと + 〜と思[おも]います / 〜でしょう / 大丈夫[だいじょうぶ]です.',
   starter:'（alasan）から、==きっと==（prediksi）と思[おも]いますよ。',
   aids:[
    {ja:'きっと大丈夫[だいじょうぶ]です',meaning:'pasti baik-baik saja'},
    {ja:'きっと合格[ごうかく]すると思[おも]います',meaning:'yakin pasti lulus'},
    {ja:'きっと喜[よろこ]ぶでしょう',meaning:'pasti akan senang'},
    {ja:'きっとうまくいきます',meaning:'pasti berjalan lancar'},
    {ja:'きっと晴[は]れるはずです',meaning:'pasti bakal cerah'},
   ],
   placeholder:'Tulis kalimat keyakinan / penyemangat きっと〜 di sini…',
   rubric:[
    'Meletakkan きっと sebagai adverbia di depan predikat (bukan きっとです).',
    'Memasangkannya dengan penutup yakin (と思[おも]います / でしょう / はずです), bukan かもしれない.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Jenis kata',value:'Adverbia (tidak berkonjugasi · bukan きっとです!)'},
    {key:'Pasangan',value:'==きっと== 〜と思[おも]います / でしょう / はずです',isJa:true},
    {key:'Pantangan',value:'× ==きっと== 〜かもしれない (bentrok makna!)',isJa:true},
    {key:'Beda 必ず',value:'きっと = dugaan yakin · 必[かなら]ず = janji/aturan'},
   ],
   exceptionTitle:'Cek pasangan belakangnya!',
   exceptionBody:'Selalu pasangkan **きっと** dengan penutup yang yakin (`と思[おも]います`, `でしょう`, `はずです`)—jangan pernah dengan `かもしれない`!',
   reminder:{ja:'心配[しんぱい]しないで。==きっと==うまくいきますよ！',translation:'Jangan khawatir. Pasti berjalan lancar kok!'},
   relatedTitle:'Keluarga dugaan & kepastian',
   related:[
    {ja:'〜かもしれない',meaning:'mungkin (terbuka / ragu)'},
    {ja:'〜はずだ',meaning:'seharusnya (logika)'},
    {ja:'必[かなら]ず',meaning:'pasti / wajib (janji & aturan)'},
   ],
  },
  practiceLead:'Posisikan きっと sebagai adverbia di depan klausa prediksi yang serasi (と思[おも]います / でしょう / はずです), dan jangan pasangkan dengan かもしれない.',
 },
};
