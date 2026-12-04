export default {
 G021:{
  id:'G021',
  strandLabel:'Interaksi & Kesopanan · Memberi Bantuan (てあげる)',
  meaning:{
   heading:'Menyatakan kamu atau seseorang melakukan suatu kebaikan untuk orang lain.',
   lead:'Saat kamu membawakan tas teman, membacakan buku untuk adik, atau memperbaiki sepeda teman, arah kebaikannya mengalir **keluar dari kamu ke orang lain**—dan itulah fungsi ==〜てあげる== (**〜てあげます**)! Namun ingat etiket emas bahasa Jepang: **jangan ucapkan 〜てあげます langsung ke atasan, guru, atau orang asing**, karena bisa terdengar sombong seolah memamerkan jasa.',
   visual:{
    mode:'perspective',
    actorRole:'Subjek pemberi (は / が)',
    actorJa:'私[わたし]は',
    actorSub:'Saya / pihak pemberi',
    actionJa:'重[おも]い荷物[にもつ]を運[はこ]んで==あげました==',
    actionLabel:'Arah kebaikan keluar menuju orang lain',
    targetRole:'Penerima manfaat (に)',
    targetJa:'アユに',
    targetSub:'Teman / adik / pihak lain',
   },
   breakdownTitle:'Bedah peran kalimat · pemberi は + penerima に + V-てあげる',
   tokens:[
    {ja:'私[わたし]は',role:'Subjek pemberi',literal:'saya'},
    {ja:'アユに',role:'Penerima manfaat (wajib に)',literal:'kepada Ayu'},
    {ja:'重[おも]い荷物[にもつ]を運[はこ]んで==あげました==',role:'Bantuan (V-て + あげる)',literal:'membawakan barang berat',focus:true},
   ],
   contextSignals:['私[わたし]は〜に','弟[おとうと]に / 妹[いもうと]に / 友達[ともだち]に','〜てあげたよ (akrab)','Ke atasan: ganti 〜ましょうか'],
  },
  formation:{
   heading:'Ubah kata kerja utama ke bentuk て, lalu tempelkan あげる.',
   lead:'**あげる** berkonjugasi seperti verba Grup 2 (**あげます・あげました・あげない・あげた**). Untuk hewan peliharaan, tanaman, atau anak yang jauh lebih kecil, bentuk santai **やる** (`〜てやる`) juga kadang dipakai, tetapi **〜てあげる** adalah bentuk standar yang aman di N4.',
   chainTitle:'Alur pembentukan · V-て + あげる',
   chainKind:'transform',
   steps:[
    {form:'運[はこ]ぶ',label:'Bentuk kamus'},
    {form:'運[はこ]んで',label:'Bentuk て'},
    {form:'==運[はこ]んであげる==',label:'Membawakan (untuk orang lain)',focus:true},
   ],
   tables:[
    {
     heading:'Pemakaian 〜てあげる & alternatif sopan ke atasan',
     headers:['Situasi','Pola','Contoh kalimat','Catatan'],
     rows:[
      {
       cells:['Ke adik / anak','V-て + ==あげました==','弟[おとうと]に漢字[かんじ]を==教[おし]えてあげました==。','Alami & hangat'],
       jaCols:[2],
       badge:{text:'Aman',tone:'mint'},
      },
      {
       cells:['Antar pihak ketiga','B は C に V-て + ==あげた==','兄[あに]が祖母[そぼ]の荷物[にもつ]を==持[も]ってあげました==。','Melaporkan kebaikan orang lain'],
       jaCols:[2],
      },
      {
       cells:['Menawarkan ke atasan / guru','Ganti ==〜ましょうか==','お荷物[にもつ]を==お持[も]ちしましょうか==。','Jangan pakai 〜てあげます!'],
       jaCols:[2],
       badge:{text:'Etiket Keigo',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Aturan penting:** (1) **〜てあげる** tidak pernah boleh dipakai bila penerimanya adalah **私[わたし]** (saya) atau keluarga saya sendiri—itu tugas **〜てくれる**. (2) Saat menawarkan bantuan langsung ke atasan/guru/orang baru dikenal, hindari `手伝[てつだ]ってあげますか` dan ganti dengan **手伝[てつだ]いましょうか** (“Boleh saya bantu?”).',
   qa:[
    {speaker:'A',ja:'昨日[きのう]の午後[ごご]、何[なに]をしていたの？',translation:'Kemarin siang kamu ngapain?'},
    {speaker:'B',ja:'妹[いもうと]の宿題[しゅくだい]を==手伝[てつだ]ってあげた==よ。',translation:'Aku bantuin PR adik perempuanku.'},
   ],
  },
  examples:{
   heading:'Dipakai saat menceritakan bantuan yang kamu atau pihak lain berikan kepada sesama/adik.',
   lead:'Perhatikan penerima manfaatnya: adik, teman akrab, anak kecil, atau pelaporan bantuan antara dua pihak ketiga.',
   sentence:{
    label:'Kalimat · Membantu teman akrab',
    ja:'私[わたし]はアユに重[おも]い荷物[にもつ]を==運[はこ]んであげました==。',
    translation:'Saya membawakan barang berat untuk Ayu.',
    note:'Arah manfaat keluar dari 私[わたし] ke アユ, sehingga memakai てあげました.',
   },
   dialogue:{
    label:'Percakapan · Sesama teman saat hujan',
    turns:[
     {speaker:'A',ja:'わあ、傘[かさ]を忘[わす]れちゃった！',translation:'Wah, aku kelupaan bawa payung!'},
     {speaker:'B',ja:'駅[えき]まで一緒[いっしょ]に==入[い]れてあげる==よ。',translation:'Yuk kuajak sepayung sampai stasiun.'},
    ],
    note:'Ke teman dekat, 〜てあげるよ terdengar hangat dan penuh perhatian.',
   },
   reading:{
    label:'Bacaan singkat · Ulang tahun adik perempuan',
    ja:'日曜日[にちようび]は妹[いもうと]の誕生日[たんじょうび]でした。私[わたし]は妹[いもうと]が大好[だいす]きなチョコレートケーキを==作[つく]ってあげました==。父[ちち]は記念[きねん]の写真[しゃしん]をたくさん==撮[と]ってあげました==。妹[いもうと]がとても喜[よろこ]んでくれてうれしかったです。',
    translation:'Hari Minggu kemarin ulang tahun adik perempuan saya. Saya membuatkan kue cokelat kesukaannya. Ayah memotretkan banyak foto kenangan untuknya. Saya senang sekali karena adik tampak sangat gembira.',
    note:'作[つく]ってあげました (saya → adik) dan 撮[と]ってあげました (ayah → adik) keduanya mengarah kepada adik.',
   },
   comparison:{
    heading:'Perbandingan · 〜てあげる vs 〜てくれる vs 〜ましょうか',
    columns:[
     {label:'〜てあげる',tone:'mint'},
     {label:'〜てくれる',tone:'sky'},
     {label:'〜ましょうか',tone:'sand'},
    ],
    rows:[
     {aspect:'Arah bantuan',cells:['**Saya → Orang lain**','**Orang lain → Saya**','**Saya menawarkan** ke lawan bicara']},
     {aspect:'Aman untuk atasan?',cells:['**Tidak!** (terkesan merendahkan)','Ganti ke **〜てくださる**','**Ya, sangat sopan**']},
     {aspect:'Contoh',ja:true,cells:['弟[おとうと]に==教[おし]えてあげた==。','友達[ともだち]が==教[おし]えてくれた==。','私[わたし]が==持[も]ちましょうか==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Salah arah: penerima adalah saya sendiri',
     wrong:'友達[ともだち]が私[わたし]に駅[えき]まで送[おく]ってあげました。',
     right:'友達[ともだち]が私[わたし]を駅[えき]まで==送[おく]ってくれました==。',
     reason:'Ketika bantuan mengalir **ke saya**, tidak boleh memakai あげる—wajib memakai **〜てくれる**.',
    },
    {
     kind:'boundary',
     badge:'Kurang sopan menawarkan bantuan ke guru/atasan',
     wrong:'先生[せんせい]、そのかばんを持[も]ってあげます。',
     right:'先生[せんせい]、そのかばんを==お持[も]ちしましょうか==。',
     reason:'Mengucapkan てあげます langsung ke atasan/guru terdengar seperti “Saya bermurah hati membantu Bapak”. Tawarkan dengan **〜ましょうか** atau **お〜しましょうか**.',
    },
   ],
  },
  writing:{
   heading:'Ceritakan satu bantuan yang pernah kamu berikan kepada adik, teman, atau keluarga.',
   prompt:'Tulis 1–2 kalimat memakai （私[わたし]は）Orang に + V-てあげました (atau てあげた).',
   starter:'私[わたし]は（teman / adik）に（objek）を（V-て）==あげました==。',
   aids:[
    {ja:'弟[おとうと]に / 妹[いもうと]に',meaning:'untuk adik'},
    {ja:'友達[ともだち]に',meaning:'untuk teman'},
    {ja:'教[おし]えてあげる',meaning:'mengajari'},
    {ja:'作[つく]ってあげる',meaning:'membuatkan'},
    {ja:'貸[か]してあげる',meaning:'meminjamkan'},
   ],
   placeholder:'Tulis bantuan yang kamu berikan di sini…',
   rubric:[
    'Penerima bantuan bukan 私[わたし] sendiri, melainkan adik/teman/orang lain (ditandai に).',
    'Menggunakan bentuk て sebelum あげました dan tidak ditujukan langsung kepada atasan/guru.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola inti',value:'Aは Bに V-て + ==あげる==',isJa:true},
    {key:'Sopan lampau',value:'V-て + ==あげました==',isJa:true},
    {key:'Arah',value:'Saya / luar → Orang lain (bukan saya)'},
    {key:'Register',value:'Ke teman akrab / adik / laporan'},
   ],
   exceptionTitle:'Hati-hati ke atasan!',
   exceptionBody:'Jangan ucapkan **〜てあげます** langsung kepada atasan, guru, atau orang yang lebih tua—ganti dengan tawaran halus **〜ましょうか**.',
   reminder:{ja:'妹[いもうと]に自転車[じてんしゃ]を==直[なお]してあげました==。',translation:'Saya memperbaiki sepeda untuk adik perempuan saya.'},
   relatedTitle:'Keluarga pola memberi–menerima',
   related:[
    {ja:'〜てくれる',meaning:'orang lain bantu saya'},
    {ja:'〜てもらう',meaning:'saya dibantu orang lain'},
    {ja:'〜ましょうか',meaning:'tawaran bantu sopan'},
   ],
  },
  practiceLead:'Pastikan arah manfaat 〜てあげる mengalir keluar ke orang lain (bukan ke saya) dan gunakan 〜ましょうか saat menawarkan bantuan ke atasan/guru.',
 },

 G022:{
  id:'G022',
  strandLabel:'Interaksi & Kesopanan · Bantuan untuk Saya (てくれる)',
  meaning:{
   heading:'Menyoroti kebaikan orang lain yang melakukan sesuatu untukmu atau keluargamu.',
   lead:'Di bahasa Jepang, melaporkan bantuan dengan kalimat polos (**ミカが本[ほん]を貸[か]しました**) terdengar datar. Dengan menambahkan ==〜てくれる==, kamu menempatkan **pemberi bantuan sebagai subjek** sekaligus menyiratkan rasa hangat: “Mika dengan baik hati meminjamkannya **untuk saya**.”',
   visual:{
    mode:'perspective',
    actorRole:'Subjek pemberi (が / は)',
    actorJa:'ミカが',
    actorSub:'Orang lain (inisiatif baik)',
    actionJa:'参考書[さんこうしょ]を貸[か]して==くれた==',
    actionLabel:'Arah kebaikan masuk ke sisi saya',
    targetRole:'Penerima (sering dihilangkan)',
    targetJa:'（私[わたし]に）',
    targetSub:'Saya / keluarga dekat',
   },
   breakdownTitle:'Bedah peran kalimat · siapa berbuat baik untuk siapa',
   tokens:[
    {ja:'ミカが',role:'Subjek pemberi',literal:'Mika (yang berinisiatif)'},
    {ja:'（私[わたし]に）参考書[さんこうしょ]を貸[か]して',role:'Tindakan baik (V-て)',literal:'meminjamkan buku referensi'},
    {ja:'==くれました==',role:'Arah masuk + rasa syukur',literal:'berbaik hati untuk saya',focus:true},
   ],
   contextSignals:['友達[ともだち]が / 母[はは]が / 店員[てんいん]が','私[わたし]に sering hilang','Nuansa syukur / terharu'],
  },
  formation:{
   heading:'Ubah kata kerja utama ke bentuk て, lalu tempelkan くれる.',
   lead:'Karena **くれる** sendiri sudah berarti “mengarah ke saya / pihak saya”, frasa **私[わたし]に** hampir selalu dihilangkan dalam percakapan alami—kecuali saat penerimanya adalah anggota keluarga seperti **妹[いもうと]に** (“untuk adik saya”).',
   chainTitle:'Alur pembentukan · V-て + くれる',
   chainKind:'transform',
   steps:[
    {form:'貸[か]す',label:'Bentuk kamus'},
    {form:'貸[か]して',label:'Bentuk て'},
    {form:'==貸[か]してくれる==',label:'Berbaik hati meminjamkan',focus:true},
   ],
   tables:[
    {
     heading:'Variasi bentuk & tingkat kesopanan 〜てくれる',
     headers:['Bentuk / Situasi','Pola','Contoh kalimat','Arti & Nuansa'],
     rows:[
      {
       cells:['Sopan lampau','V-て + ==くれました==','荷物[にもつ]を==運[はこ]んでくれました==。','(Dia) membawakan barang untuk saya.'],
       jaCols:[2],
       badge:{text:'Paling sering',tone:'mint'},
      },
      {
       cells:['Akrab lampau','V-て + ==くれた==','机[つくえ]を==組[く]み立[た]ててくれた==よ。','(Dia) merakitkan meja untukku lho.'],
       jaCols:[2],
      },
      {
       cells:['Negatif lampau','V-て + ==くれなかった==','答[こた]えを==教[おし]えてくれなかった==。','(Dia) tidak mau kasih tahu jawabannya.'],
       jaCols:[2],
      },
      {
       cells:['Dari atasan / guru','V-て + ==くださいました==','部長[ぶちょう]が書類[しょるい]を==直[なお]してくださいました==。','Pak Manajer berkenan memperbaiki dokumen saya.'],
       jaCols:[2],
       badge:{text:'Keigo · Hormat',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Aturan penting:** **〜てくれる** hanya untuk bantuan dari **orang lain → saya / pihak saya**. Jika kamu yang membantu orang lain, jangan pakai くれる. Untuk bantuan atasan atau guru di situasi formal, naikkan ke **〜てくださる**.',
   qa:[
    {speaker:'A',ja:'新[あたら]しい机[つくえ]はもう使[つか]える？',translation:'Meja barumu sudah bisa dipakai?'},
    {speaker:'B',ja:'うん、アユが昨日[きのう]==組[く]み立[た]ててくれた==よ。',translation:'Iya, kemarin Ayu merakitkannya untukku.'},
   ],
  },
  examples:{
   heading:'Dipakai setiap kali ingin mengapresiasi bantuan teman, keluarga, atau orang sekitar.',
   lead:'Perhatikan bagaimana **私[わたし]に** tidak muncul di ketiga contoh berikut, tetapi pendengar langsung tahu penerimanya adalah pembicara hanya dari akhiran ==くれる==.',
   sentence:{
    label:'Kalimat · Bantuan saat pindahan',
    ja:'ケンが私[わたし]の重[おも]いスーツケースを三階[さんがい]まで==運[はこ]んでくれました==。',
    translation:'Ken membawakan koper berat saya sampai ke lantai tiga.',
    note:'私[わたし]の sudah memperjelas siapa penerimanya, sehingga 私[わたし]に tidak perlu diulang.',
   },
   dialogue:{
    label:'Percakapan · Sesama teman (akrab)',
    turns:[
     {speaker:'A',ja:'この写真[しゃしん]、すごくきれいに撮[と]れているね！',translation:'Foto ini hasilnya bagus banget ya!'},
     {speaker:'B',ja:'ありがとう。近[ちか]くにいた親切[しんせつ]な人[ひと]が==撮[と]ってくれた==んだ。',translation:'Makasih. Orang ramah di dekat situ yang motretin buatku.'},
    ],
    note:'Menyoroti kebaikan orang tak dikenal tersebut dengan menempatkannya sebagai subjek (人[ひと]が).',
   },
   reading:{
    label:'Bacaan singkat · Catatan harian setelah pindahan',
    ja:'今日[きょう]は引[ひ]っ越[こ]しの日[ひ]だった。朝[あさ]から友達[ともだち]が部屋[へや]の片付[かたづ]けを==手伝[てつだ]ってくれた==。隣[となり]の山本[やまもと]さんも冷[つめ]たい麦茶[むぎちゃ]を==持[も]って来[き]てくれて==、とてもうれしかった。今度[こんど]お礼[れい]にお菓子[かし]を渡[わた]そうと思[おも]う。',
    translation:'Hari ini hari pindahan. Sejak pagi teman-teman membantu membereskan kamar. Pak Yamamoto tetangga sebelah juga membawakan teh jelai dingin untukku sehingga aku senang sekali. Lain kali aku mau kasih camilan sebagai ucapan terima kasih.',
    note:'手伝[てつだ]ってくれた dan 持[も]って来[き]てくれて merangkai dua kebaikan dari orang berbeda yang menumbuhkan rasa senang.',
   },
   comparison:{
    heading:'Peta Pilih Cepat · 3 Arah Kebaikan JLPT N4',
    columns:[
     {label:'〜てくれる',tone:'mint'},
     {label:'〜てもらう',tone:'sky'},
     {label:'〜てあげる',tone:'sand'},
    ],
    rows:[
     {aspect:'Arah kebaikan',cells:['**Orang lain → Saya**','**Orang lain → Saya**','**Saya → Orang lain**']},
     {aspect:'Subjek (は / が)',cells:['**Pemberi** (ミカが…)','**Penerima / Saya** (私[わたし]はミカに…)','**Pemberi / Saya** (私[わたし]は弟[おとうと]に…)']},
     {aspect:'Fokus rasa',cells:['Menyoroti **inisiatif & kebaikan hati** pemberi','Fokus pada **saya yang menerima / meminta**','Saya **memberi bantuan** (hati-hati ke atasan!)']},
     {aspect:'Bentuk Hormat',ja:true,cells:['==〜てくださる==','==〜ていただく==','〜てさしあげる']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Arah kebaikan terbalik',
     wrong:'私[わたし]が友達[ともだち]に日本語[にほんご]を教[おし]えてくれました。',
     right:'私[わたし]が友達[ともだち]に日本語[にほんご]を==教[おし]えてあげました==。',
     reason:'くれる selalu mengarah **masuk ke pihak saya**—tidak pernah bisa dipakai saat 私[わたし] menjadi pemberi bantuan.',
    },
    {
     kind:'boundary',
     badge:'Kurang hormat ke atasan (pakai くださる)',
     wrong:'部長[ぶちょう]がレポートをチェックしてくれました。',
     right:'部長[ぶちょう]がレポートを==チェックしてくださいました==。',
     reason:'Secara grammar tidak salah, tetapi untuk atasan atau guru di situasi resmi, **〜てくださる** jauh lebih pantas. Untuk kejadian menyebalkan, pakai pasif 〜られる.',
    },
   ],
  },
  writing:{
   heading:'Ceritakan satu kebaikan kecil yang baru kamu terima minggu ini.',
   prompt:'Ingat satu bantuan dari teman, keluarga, atau orang di sekitarmu. Tulis 1–2 kalimat dengan menempatkan orang tersebut sebagai subjek + 〜てくれました (atau 〜てくれた).',
   starter:'（Orang）が（objek）を（V-て）==くれました==。',
   aids:[
    {ja:'友達[ともだち]が',meaning:'teman'},
    {ja:'母[はは]が',meaning:'ibu'},
    {ja:'手伝[てつだ]う',meaning:'membantu'},
    {ja:'貸[か]す',meaning:'meminjamkan'},
    {ja:'教[おし]えてくれる',meaning:'mengajari'},
   ],
   placeholder:'Tulis kalimat ucapan terima kasih / ceritamu di sini…',
   rubric:[
    'Subjek (が / は) adalah orang lain (pemberi bantuan), bukan 私[わたし].',
    'Menggunakan V-て + くれました / くれた (atau くださいました bila pemberinya atasan/guru).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola inti',value:'Bが（私[わたし]に）V-て + ==くれる==',isJa:true},
    {key:'Sopan lampau',value:'V-て + ==くれました==',isJa:true},
    {key:'Keigo (atasan)',value:'V-て + ==くださいます==',isJa:true},
    {key:'Register',value:'Lisan & Tulisan (Setara)'},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Arah **〜てくれる** selalu **Luar → Saya/Keluarga**. Jangan dipakai kalau kamu pemberinya, jangan untuk hal menyebalkan, dan naikkan ke **〜てくださる** untuk atasan/guru.',
   reminder:{ja:'友達[ともだち]が駅[えき]まで==送[おく]ってくれました==。',translation:'Teman mengantarkan saya sampai stasiun.'},
   relatedTitle:'Keluarga pola memberi–menerima',
   related:[
    {ja:'〜てもらう',meaning:'saya dibantu'},
    {ja:'〜てあげる',meaning:'saya membantu'},
    {ja:'〜てくださる',meaning:'hormat'},
    {ja:'〜られる',meaning:'dampak buruk / pasif'},
   ],
  },
  practiceLead:'Periksa siapa subjeknya dan ke mana arah bantuannya mengalir: 〜てくれる menempatkan pemberi bantuan sebagai subjek dan selalu mengarah ke pihak pembicara.',
 },

 G023:{
  id:'G023',
  strandLabel:'Interaksi & Kesopanan · Menerima Bantuan (てもらう)',
  meaning:{
   heading:'Melaporkan bantuan yang kamu terima dari sudut pandang penerima.',
   lead:'Peristiwa yang sama persis dengan 〜てくれる, tapi **kameranya dipindah ke dirimu sendiri**! Dengan ==〜てもらう== (**〜てもらいます**), **kamu (私[わたし]は) menjadi subjek kalimat**, dan orang yang membantumu ditandai partikel **に** (atau から). Sangat cocok saat kamu memang meminta tolong atau sedang bercerita dengan fokus pada dirimu.',
   visual:{
    mode:'perspective',
    actorRole:'Pemberi bantuan (に / から)',
    actorJa:'同僚[どうりょう]に',
    actorSub:'Orang yang membantu',
    actionJa:'重[おも]い机[つくえ]を運[はこ]んで==もらいました==',
    actionLabel:'Bantuan diterima oleh subjek',
    targetRole:'Subjek penerima (は / が)',
    targetJa:'私[わたし]は',
    targetSub:'Saya (sudut pandang utama)',
   },
   breakdownTitle:'Bedah peran kalimat · penerima は + pemberi に + V-てもらう',
   tokens:[
    {ja:'私[わたし]は',role:'Subjek penerima (opsional)',literal:'saya'},
    {ja:'同僚[どうりょう]に',role:'Pemberi bantuan (wajib に)',literal:'oleh rekan kerja'},
    {ja:'重[おも]い机[つくえ]を運[はこ]んで==もらいました==',role:'Menerima bantuan (V-て + もらう)',literal:'dibantu membawakan meja',focus:true},
   ],
   contextSignals:['（私[わたし]は）〜にV-てもらう','友達[ともだち]に教[おし]えてもらった','医者[いしゃ]に見[み]てもらう','Ke atasan: 〜ていただく'],
  },
  formation:{
   heading:'Ubah kata kerja utama ke bentuk て, lalu tempelkan もらう.',
   lead:'Hati-hati konjugasinya: berbeda dengan あげる dan くれる (Grup 2), **もらう adalah verba Grup 1**! Jadi negatifnya **もらわない** (bukan もらない), lampau biasanya **もらった**, dan bentuk hormat ke atasan/guru adalah ==〜ていただく== (**〜ていただきました**).',
   chainTitle:'Alur pembentukan · V-て + もらう',
   chainKind:'transform',
   steps:[
    {form:'運[はこ]ぶ',label:'Bentuk kamus'},
    {form:'運[はこ]んで',label:'Bentuk て'},
    {form:'==運[はこ]んでもらう==',label:'Dibantu membawakan',focus:true},
   ],
   tables:[
    {
     heading:'Konjugasi & tingkatan kesopanan 〜てもらう',
     headers:['Bentuk / Situasi','Pola','Contoh kalimat','Arti'],
     rows:[
      {
       cells:['Sopan lampau','V-て + ==もらいました==','友達[ともだち]に写真[しゃしん]を==撮[と]ってもらいました==。','Saya dibantu teman mengambil foto.'],
       jaCols:[2],
       badge:{text:'Paling sering',tone:'mint'},
      },
      {
       cells:['Akrab lampau','V-て + ==もらった==','兄[あに]にパソコンを==直[なお]してもらった==。','Aku dibantu kakak memperbaiki laptop.'],
       jaCols:[2],
      },
      {
       cells:['Negatif (Grup 1!)','V-て + ==もらわない==','誰[だれ]にも==手伝[てつだ]ってもらわなかった==。','Saya tidak dibantu siapa pun.'],
       jaCols:[2],
       badge:{text:'わ bukan ら',tone:'sand'},
      },
      {
       cells:['Dari atasan / guru (Keigo)','V-て + ==いただきました==','先生[せんせい]に作文[さくぶん]を==直[なお]していただきました==。','Saya mendapat bimbingan guru memperbaiki karangan.'],
       jaCols:[2],
       badge:{text:'Hormat',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Aturan penting:** **〜てもらう** khusus untuk tindakan yang **menguntungkan / kamu syukuri**. Jangan dipakai untuk kejadian yang merugikan atau menyebalkan (mis. kecopetan atau kehujanan → pakai bentuk pasif **〜られる**).',
   qa:[
    {speaker:'A',ja:'その自転車[じてんしゃ]、もう直[なお]りましたか。',translation:'Sepedanya sudah beres diperbaiki?'},
    {speaker:'B',ja:'はい、近[ちか]くの店[みせ]の人[ひと]に==直[なお]してもらいました==。',translation:'Iya, sudah saya minta perbaiki ke orang bengkel dekat sini.'},
   ],
  },
  examples:{
   heading:'Sangat alami ketika menceritakan rangkaian pengalamanmu sendiri yang melibatkan bantuan orang lain.',
   lead:'Perhatikan bahwa saat ada dua kalimat berturut-turut dengan subjek **私[わたし]は**, memakai **〜てもらう** membuat subjeknya konsisten tanpa lompat-lompat.',
   sentence:{
    label:'Kalimat · Bantuan di kantor',
    ja:'私[わたし]は同僚[どうりょう]に重[おも]い机[つくえ]を==運[はこ]んでもらいました==。',
    translation:'Saya dibantu rekan kerja mengangkat meja yang berat.',
    note:'同僚[どうりょう]に (dengan に) menandai orang yang membantu; 私[わたし]は adalah subjek penerima.',
   },
   dialogue:{
    label:'Percakapan · Setelah konsultasi dokter',
    turns:[
     {speaker:'A',ja:'のどの調子[ちょうし]、大丈夫[だいじょうぶ]ですか。',translation:'Kondisi tenggorokannya sudah oke?'},
     {speaker:'B',ja:'今朝[けさ]、病院[びょういん]で医者[いしゃ]に==見[み]てもらいました==。薬[くすり]も出[で]ました。',translation:'Tadi pagi saya sudah diperiksa dokter di rumah sakit. Dapat obat juga.'},
    ],
    note:'医者[いしゃ]に見[み]てもらう (“memeriksakan diri ke dokter”) adalah kolokasi yang sangat lazim.',
   },
   reading:{
    label:'Bacaan singkat · Menyiapkan presentasi pertama',
    ja:'来週[らいしゅう]、会社[かいしゃ]で初[はじ]めて日本語[にほんご]の発表[はっぴょう]をします。昨日[きのう]は先輩[せんぱい]にスライドを==チェックしてもらいました==。分[わ]かりにくい表現[ひょうげん]も直[なお]してもらって、発表[はっぴょう]の練習[れんしゅう]にも==付[つ]き合[あ]ってもらいました==。',
    translation:'Minggu depan saya akan presentasi bahasa Jepang pertama kali di kantor. Kemarin saya meminta senior mengecek slide saya. Ungkapan yang kurang jelas juga dibantu diperbaiki, dan saya juga ditemani berlatih presentasi.',
    note:'Seluruh cerita tetap berpusat pada “saya” dengan memakai チェックしてもらいました dan 付[つ]き合[あ]ってもらいました.',
   },
   comparison:{
    heading:'Perbandingan · 〜てもらう vs 〜てくれる vs Pasif (〜られる)',
    columns:[
     {label:'〜てもらう',tone:'mint'},
     {label:'〜てくれる',tone:'sky'},
     {label:'Pasif (〜られる)',tone:'sand'},
    ],
    rows:[
     {aspect:'Subjek kalimat',cells:['**Penerima (私[わたし]は)**','**Pemberi (友達[ともだち]が)**','**Penerima / korban (私[わたし]は)**']},
     {aspect:'Nuansa rasa',cells:['**Syukur / dibantu** (sering karena diminta)','**Menyoroti kebaikan hati** si pemberi','**Netral atau dirugikan / kesal**']},
     {aspect:'Contoh',ja:true,cells:['母[はは]に==起[お]こしてもらった==。','母[はは]が==起[お]こしてくれた==。','弟[おとうと]に==起[お]こされた==。(terganggu)']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Tandai pemberi bantuan dengan に, bukan が',
     wrong:'私[わたし]は友達[ともだち]が駅[えき]まで送[おく]ってもらいました。',
     right:'私[わたし]は友達[ともだち]に駅[えき]まで==送[おく]ってもらいました==。',
     reason:'Dengan もらう, subjeknya sudah 私[わたし]は. Orang yang membantu wajib ditandai **に** (atau から), bukan が.',
    },
    {
     kind:'boundary',
     badge:'Jangan pakai もらう untuk hal yang merugikan',
     wrong:'電車[でんしゃ]で知[し]らない人[ひと]に足[あし]を踏[ふ]んでもらいました。',
     right:'電車[でんしゃ]で知[し]らない人[ひと]に足[あし]を==踏[ふ]まれました==。',
     reason:'Kaki terinjak jelas merugikan, bukan bantuan yang disyukuri—wajib memakai bentuk pasif **踏[ふ]まれました**.',
    },
   ],
  },
  writing:{
   heading:'Ceritakan satu momen saat kamu meminta atau menerima bantuan seseorang.',
   prompt:'Tulis 1–2 kalimat dengan menempatkan dirimu sebagai subjek + Orang に + V-てもらいました.',
   starter:'（私[わたし]は）（Orang）に（objek）を（V-て）==もらいました==。',
   aids:[
    {ja:'先輩[せんぱい]に',meaning:'dari/oleh senior'},
    {ja:'同僚[どうりょう]に',meaning:'dari/oleh rekan kerja'},
    {ja:'直[なお]してもらう',meaning:'dibantu memperbaiki'},
    {ja:'撮[と]ってもらう',meaning:'dibantu memotret'},
    {ja:'チェックしてもらう',meaning:'dibantu mengecek'},
   ],
   placeholder:'Tulis bantuan yang kamu terima di sini…',
   rubric:[
    'Menandai orang yang membantu dengan に (bukan が).',
    'Mengonjugasikan もらう sebagai verba Grup 1 (もらいました / もらった / もらわない) untuk hal yang bermanfaat.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola inti',value:'Aは B==に== V-て + ==もらう==',isJa:true},
    {key:'Sopan lampau',value:'V-て + ==もらいました==',isJa:true},
    {key:'Keigo (atasan)',value:'V-て + ==いただきました==',isJa:true},
    {key:'Golongan',value:'Verba Grup 1 (もらわない・もらった)'},
   ],
   exceptionTitle:'Pemberi ditandai に!',
   exceptionBody:'Jangan tertukar: **友達[ともだち]が〜てくれた** vs **（私[わたし]は）友達[ともだち]に〜てもらった**. Untuk hal merugikan, pakai pasif 〜られる.',
   reminder:{ja:'友達[ともだち]に日本語[にほんご]を==教[おし]えてもらいました==。',translation:'Saya dibantu teman belajar bahasa Jepang.'},
   relatedTitle:'Keluarga pola memberi–menerima',
   related:[
    {ja:'〜てくれる',meaning:'subjek pemberi bantuan'},
    {ja:'〜てもらえる',meaning:'minta tolong halus'},
    {ja:'〜ていただく',meaning:'versi hormat'},
   ],
  },
  practiceLead:'Tandai pemberi bantuan dengan に, konjugasikan もらう sebagai verba Grup 1, dan bedakan sudut pandang penerima (もらう) dari pemberi (くれる).',
 },

 G024:{
  id:'G024',
  strandLabel:'Interaksi & Kesopanan · Meminta Bantuan Halus (てもらえる)',
  meaning:{
   heading:'Meminta tolong secara ramah tanpa terdengar memerintah.',
   lead:'Ingin meminta tolong teman atau rekan kerja tanpa terdengar memerintah seperti 〜てください? Ubah もらう ke bentuk potensialnya menjadi ==〜てもらえる==! Saat dijadikan kalimat tanya (**〜てもらえますか** / **〜てもらえませんか**), rasanya lembut: **“Apakah saya bisa dibantu…?”**',
   visual:{
    mode:'perspective',
    actorRole:'Lawan bicara (diminta tolong)',
    actorJa:'（あなたが）',
    actorSub:'Teman / rekan kerja',
    actionJa:'この箱[はこ]を持[も]って==もらえますか==',
    actionLabel:'Meminta kesediaan bantuan dengan halus',
    targetRole:'Pembicara (memohon)',
    targetJa:'（私[わたし]に）',
    targetSub:'Tidak memaksa / ramah',
   },
   breakdownTitle:'Bedah peran kalimat · V-て + もらえますか',
   tokens:[
    {ja:'すみません、少[すこ]しの間[あいだ]',role:'Pembuka sopan',literal:'permisi, sebentar saja'},
    {ja:'この箱[はこ]を持[も]って',role:'Bantuan yang diminta (V-て)',literal:'memegang kotak ini'},
    {ja:'==もらえますか==',role:'Potensial tanya (halus)',literal:'bisakah tolong…?',focus:true},
   ],
   contextSignals:['すみません、〜てもらえますか','ちょっと〜てもらえる？','〜てもらえませんか (lebih sopan)','Ke atasan: 〜ていただけますか'],
  },
  formation:{
   heading:'Sambungkan bentuk て ke もらえる, lalu jadikan kalimat tanya.',
   lead:'Perhatikan skala kehalusannya dari santai hingga sangat hormat: **〜てもらえる？** (teman akrab) → **〜てもらえますか** (sopan standar) → **〜てもらえませんか** (lebih halus karena negatif tanya) → **〜ていただけますか / いただけませんか** (ke atasan/tamu)!',
   chainTitle:'V-て → + もらえる → Skala permintaan halus',
   chainKind:'transform',
   steps:[
    {form:'持[も]つ → 持[も]って',label:'Bentuk て'},
    {form:'持[も]って==もらえる==',label:'Bisa menerima bantuan'},
    {form:'==もらえますか / もらえませんか==',label:'Bisakah tolong…?',focus:true},
   ],
   tables:[
    {
     heading:'Tangga kesopanan meminta bantuan',
     headers:['Tingkat','Pola','Contoh','Lawan bicara'],
     rows:[
      {
       cells:['Santai','V-て + ==もらえる？==','ちょっと窓[まど]を==開[あ]けてもらえる？==','Teman akrab, keluarga'],
       jaCols:[2],
      },
      {
       cells:['Sopan ramah','V-て + ==もらえますか==','この箱[はこ]を==持[も]ってもらえますか==。','Rekan kerja, kenalan'],
       jaCols:[2],
       badge:{text:'Standar N4',tone:'mint'},
      },
      {
       cells:['Sopan halus','V-て + ==もらえませんか==','もう一度[いちど]==説明[せつめい]してもらえませんか==。','Rekan, senior, staf'],
       jaCols:[2],
       badge:{text:'Lebih lembut',tone:'sky'},
      },
      {
       cells:['Hormat (Keigo)','V-て + ==いただけますか==','ご確認[かくにん]==いただけますか==。','Atasan, guru, klien'],
       jaCols:[2],
       badge:{text:'Atasan / Guru',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Aturan penting:** Jangan tertukar antara **〜てもらえますか** (**permintaan tolong sekarang**: “Bisakah tolong…?”) dan **〜てもらいました** (**laporan masa lalu**: “Saya sudah dibantu…”).',
   qa:[
    {speaker:'A',ja:'すみません、もう少[すこ]しゆっくり==話[はな]してもらえますか==。',translation:'Permisi, bisakah tolong berbicara sedikit lebih pelan?'},
    {speaker:'B',ja:'あ、すみません！わかりました、ゆっくり話[はな]しますね。',translation:'Oh, maaf! Baik, saya bicara lebih pelan ya.'},
   ],
  },
  examples:{
   heading:'Jauh lebih hangat daripada 〜てください saat meminta bantuan ke orang lain.',
   lead:'Menambahkan pembuka seperti **すみません** (“permisi”) atau **ちょっと** (“sebentar”) membuat permintaanmu terdengar sangat natural seperti penutur asli.',
   sentence:{
    label:'Kalimat · Minta tolong ringan',
    ja:'すみません、少[すこ]しの間[あいだ]この箱[はこ]を==持[も]ってもらえますか==。',
    translation:'Permisi, bisakah tolong pegang kotak ini sebentar?',
    note:'持[も]って + もらえますか terasa sopan dan menghargai kesediaan lawan bicara.',
   },
   dialogue:{
    label:'Percakapan · Sesama teman akrab',
    turns:[
     {speaker:'A',ja:'ねえ、明日[あした]のノート、写真[しゃしん]に撮[と]って==送[おく]ってもらえる？==',translation:'Eh, catatan besok bisa tolong difotoin terus kirim ke aku nggak?'},
     {speaker:'B',ja:'うん、いいよ！授業[じゅぎょう]が終[お]わったらすぐ送[おく]るね。',translation:'Iya, boleh! Begitu kelas selesai langsung kukirim ya.'},
    ],
    note:'Di percakapan santai, cukup pakai 〜てもらえる？ dengan intonasi naik tanpa か.',
   },
   reading:{
    label:'Bacaan singkat · Meminta bantuan di tempat kerja',
    ja:'新[あたら]しいパソコンの設定[せってい]がうまくいかなくて困[こま]っていました。隣[となり]の席[せき]の山田[やまだ]さんに「すみません、ちょっと==見[み]てもらえませんか==」と頼[たの]んだら、すぐに来[き]て手伝[てつだ]ってくれました。おかげで十分[じゅっぷん]で解決[かいけつ]しました。',
    translation:'Saya kesulitan karena pengaturan laptop baru tidak berjalan lancar. Ketika saya meminta tolong kepada Yamada di meja sebelah “Permisi, bisakah tolong lihat sebentar?”, ia langsung datang membantu. Berkat itu masalah selesai dalam sepuluh menit.',
    note:'見[み]てもらえませんか (negatif tanya) terdengar lebih sopan dan rendah hati saat meminta waktu rekan kerja.',
   },
   comparison:{
    heading:'Perbandingan · 〜てもらえますか vs 〜てください vs 〜ていただけますか',
    columns:[
     {label:'〜てもらえますか',tone:'mint'},
     {label:'〜てください',tone:'sky'},
     {label:'〜ていただけますか',tone:'sand'},
    ],
    rows:[
     {aspect:'Rasa kalimat',cells:['**Ramah & bertanya kesediaan**','**Langsung / instruksi** (cocok utk arahan)','**Sangat hormat** (Keigo bisnis)']},
     {aspect:'Cocok untuk',cells:['Rekan kerja, teman, kenalan','Instruksi formulir, tawaran (“Silakan duduk”)','Atasan, guru, klien, tamu']},
     {aspect:'Contoh',ja:true,cells:['窓[まど]を==開[あ]けてもらえますか==。','ここに名前[なまえ]を==書[か]いてください==。','資料[しりょう]を==送[おく]っていただけますか==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Harus bentuk て sebelum もらえる',
     wrong:'すみません、ドアを開[あ]けるもらえますか。',
     right:'すみません、ドアを==開[あ]けてもらえますか==。',
     reason:'もらえる selalu menempel pada **bentuk て** (開[あ]けて), bukan bentuk kamus 開[あ]ける.',
    },
    {
     kind:'boundary',
     badge:'Terlalu santai ke atasan / klien',
     wrong:'社長[しゃちょう]、この書類[しょるい]を見[み]てもらえる？',
     right:'社長[しゃちょう]、この書類[しょるい]を==見[み]ていただけますか==。',
     reason:'〜てもらえる？ hanya untuk teman dekat atau keluarga. Untuk atasan/klien, gunakan **〜ていただけますか** atau **〜ていただけませんか**.',
    },
   ],
  },
  writing:{
   heading:'Tulis satu permintaan tolong yang ramah untuk teman atau rekan kerjamu.',
   prompt:'Tulis 1–2 kalimat memakai すみません + V-てもらえますか / もらえませんか (atau santai 〜てもらえる？).',
   starter:'すみません、（objek）を（V-て）==もらえますか==。',
   aids:[
    {ja:'すみません',meaning:'permisi'},
    {ja:'ちょっと',meaning:'sebentar'},
    {ja:'教[おし]えてもらえますか',meaning:'bisa tolong ajari?'},
    {ja:'見[み]てもらえませんか',meaning:'bisa tolong lihatkan?'},
    {ja:'送[おく]ってもらえる？',meaning:'bisa tolong kirim? (akrab)'},
   ],
   placeholder:'Tulis permintaan tolong halusmu di sini…',
   rubric:[
    'Mengubah kata kerja utama ke bentuk て sebelum もらえますか / もらえませんか.',
    'Memilih kadar kesopanan sesuai lawan bicara (teman, rekan kerja, atau atasan).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Santai',value:'V-て + ==もらえる？==',isJa:true},
    {key:'Sopan',value:'V-て + ==もらえますか==',isJa:true},
    {key:'Lebih halus',value:'V-て + ==もらえませんか==',isJa:true},
    {key:'Ke atasan',value:'V-て + ==いただけますか==',isJa:true},
   ],
   exceptionTitle:'Minta tolong vs laporan',
   exceptionBody:'**もらえますか** (potensial) = meminta bantuan sekarang; **もらいました** (lampau) = melaporkan bantuan yang sudah diterima.',
   reminder:{ja:'すみません、写真[しゃしん]を==撮[と]ってもらえますか==。',translation:'Permisi, bisakah tolong ambilkan foto?'},
   relatedTitle:'Keluarga pola permintaan',
   related:[
    {ja:'〜てもらう',meaning:'menerima bantuan'},
    {ja:'〜ていただけますか',meaning:'permintaan hormat'},
    {ja:'〜てください',meaning:'instruksi / silakan'},
   ],
  },
  practiceLead:'Sambungkan もらえる pada bentuk て, bedakan permintaan (もらえますか) dari laporan lampau (もらいました), dan sesuaikan kesopanan dengan lawan bicara.',
 },

 G025:{
  id:'G025',
  strandLabel:'Perasaan & Persepsi · Ingin Dibantu (てもらいたい)',
  meaning:{
   heading:'Menyatakan keinginan agar seseorang mau melakukan sesuatu untukmu.',
   lead:'Laptop mulai rewel dan kamu ingin kakakmu mengeceknya (`兄[あに]に見[み]てもらいたい`), atau kamu berharap guru mengoreksi karanganmu? Gabungkan **V-て + もらう** dengan akhiran keinginan **〜たい** menjadi ==〜てもらいたい==! Fokusnya adalah **harapanmu untuk menerima bantuan** dari orang tertentu.',
   visual:{
    mode:'perspective',
    actorRole:'Orang yang diharapkan (に)',
    actorJa:'兄[あに]に',
    actorSub:'Calon pemberi bantuan',
    actionJa:'パソコンを見[み]て==もらいたいです==',
    actionLabel:'Keinginan menerima bantuan darinya',
    targetRole:'Pembicara (は — tersirat)',
    targetJa:'（私[わたし]は）',
    targetSub:'Berharap dibantu',
   },
   breakdownTitle:'Bedah peran kalimat · pelaku に + V-てもらいたい',
   tokens:[
    {ja:'パソコンの調子[ちょうし]が悪[わる]いので',role:'Alasan',literal:'karena laptop bermasalah'},
    {ja:'兄[あに]に',role:'Orang yang diharapkan (wajib に)',literal:'kepada kakak'},
    {ja:'見[み]て==もらいたいです==',role:'Ingin dibantu (V-て + もらいたい)',literal:'ingin minta dicekkan',focus:true},
   ],
   contextSignals:['〜にV-てもらいたい','〜てもらいたいんですが (halus)','〜てもらいたくない (tidak ingin dia…)'],
  },
  formation:{
   heading:'Ubah kata kerja ke bentuk て, lalu tambahkan もらいたい.',
   lead:'**もらいたい** berasal dari akar もらいます + たい, sehingga berperilaku persis seperti **kata sifat い** (**もらいたくない** = tidak ingin dibantu/dilakukan, **もらいたかった** = tadinya ingin dibantu). Orang yang diharapkan bertindak selalu ditandai **に**.',
   chainTitle:'V-て → もらいます → もらいたい',
   chainKind:'transform',
   steps:[
    {form:'見[み]る → 見[み]て',label:'Bentuk て'},
    {form:'見[み]てもらいます',label:'Menerima bantuan'},
    {form:'==見[み]てもらいたいです==',label:'Ingin dibantu melihatnya',focus:true},
   ],
   tables:[
    {
     heading:'Tiga variasi umum 〜てもらいたい',
     headers:['Maksud','Pola','Contoh kalimat','Arti'],
     rows:[
      {
       cells:['Harapan bantuan','Orang に + V-て==もらいたいです==','兄[あに]にパソコンを==見[み]てもらいたいです==。','Saya ingin kakak mengecek laptop saya.'],
       jaCols:[2],
       badge:{text:'Standar',tone:'mint'},
      },
      {
       cells:['Meminta langsung (halus)','V-て==もらいたいんですが==','ちょっと相談[そうだん]に==乗[の]ってもらいたいんですが==。','Saya sebenarnya ingin minta saran sebentar…'],
       jaCols:[2],
       badge:{text:'Dilembutkan',tone:'sky'},
      },
      {
       cells:['Ke atasan / guru (Keigo)','V-て==いただきたいです==','先生[せんせい]に一度[いちど]==読[よ]んでいただきたいです==。','Saya ingin Bapak/Ibu Guru berkenan membacanya sekali.'],
       jaCols:[2],
       badge:{text:'Hormat',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Aturan penting:** Mengucapkan **〜てもらいたいです** mentah-mentah langsung di depan guru atau atasan bisa terasa menuntut! Lembutkan dengan **〜てもらいたいんですが…** atau naikkan ke **〜ていただきたいんですが…** / **〜ていただけますか**.',
   qa:[
    {speaker:'A',ja:'スピーチの原稿[げんこう]、もうできあがりましたか。',translation:'Naskah pidatonya sudah selesai?'},
    {speaker:'B',ja:'はい、本番[ほんばん]の前[まえ]に先輩[せんぱい]に==聞[き]いてもらいたい==と思[おも]っています。',translation:'Iya, sebelum tampil saya ingin minta senior mendengarkannya.'},
   ],
  },
  examples:{
   heading:'Mengungkapkan siapa yang kamu harapkan membantu—lebih terasa nuansa “menerima manfaat”.',
   lead:'Bandingkan dengan **〜てほしい**: keduanya sangat dekat artinya, tetapi **〜てもらいたい** sedikit lebih menekankan **posisi pembicara sebagai penerima kebaikan**.',
   sentence:{
    label:'Kalimat · Berharap bantuan anggota keluarga',
    ja:'パソコンの調子[ちょうし]が悪[わる]いので、兄[あに]に==見[み]てもらいたいです==。',
    translation:'Karena kondisi laptop saya bermasalah, saya ingin kakak mengeceknya.',
    note:'Pelaku (兄[あに]) ditandai partikel に, bukan が.',
   },
   dialogue:{
    label:'Percakapan · Meminta masukan rekan kerja',
    turns:[
     {speaker:'A',ja:'あのう、今[いま]お時間[じかん]ありますか。新[あたら]しい企画[きかく]について意見[いけん]を==聞[き]かせてもらいたいんですが==。',translation:'Anu, sekarang ada waktu? Saya ingin minta masukan tentang rencana baru ini…'},
     {speaker:'B',ja:'いいですよ！どんな内容[ないよう]ですか。',translation:'Boleh kok! Isinya tentang apa?'},
    ],
    note:'Akhiran んですが menggantung lembut sehingga lawan bicara nyaman menjawab.',
   },
   reading:{
    label:'Bacaan singkat · Persiapan pameran foto',
    ja:'来月[らいげつ]、サークルで写真展[しゃしんてん]を開[ひら]きます。たくさんのお客[きゃく]さんに私[わたし]たちの作品[さくひん]を==見[み]てもらいたいです==。特[とく]に、いつも応援[おうえん]してくれる家族[かぞく]にもぜひ==来[き]てもらいたい==と思[おも]っています。',
    translation:'Bulan depan klub kami mengadakan pameran foto. Kami ingin banyak pengunjung melihat karya-karya kami. Terutama, saya juga berharap keluarga yang selalu mendukung mau datang berkunjung.',
    note:'見[み]てもらいたい dan 来[き]てもらいたい mengekspresikan harapan hangat agar orang lain berkenan hadir/melihat.',
   },
   comparison:{
    heading:'Perbandingan · 〜てもらいたい vs 〜てほしい',
    columns:[
     {label:'〜てもらいたい',tone:'mint'},
     {label:'〜てほしい',tone:'sky'},
    ],
    rows:[
     {aspect:'Fokus rasa',cells:['Menekankan **manfaat / kebaikan** yang diterima pembicara','**Harapan umum** agar seseorang melakukan sesuatu']},
     {aspect:'Bentuk hormat',cells:['Bisa naik langsung ke **〜ていただきたい**','Tidak punya versi hormat langsung']},
     {aspect:'Contoh',ja:true,cells:['先輩[せんぱい]に==手伝[てつだ]ってもらいたい==。','友達[ともだち]に早[はや]く==元気[げんき]になってほしい==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Tandai orang yang diharapkan dengan に, bukan が',
     wrong:'友達[ともだち]が私[わたし]の作文[さくぶん]を読[よ]んでもらいたいです。',
     right:'友達[ともだち]に私[わたし]の作文[さくぶん]を==読[よ]んでもらいたいです==。',
     reason:'Subjek dari もらいたい adalah **私[わたし]は**. Orang yang diharapkan bertindak wajib ditandai **に**.',
    },
    {
     kind:'boundary',
     badge:'Terlalu menuntut bila langsung ke atasan',
     wrong:'部長[ぶちょう]、明日[あした]までにこれを確認[かくにん]してもらいたいです。',
     right:'部長[ぶちょう]、明日[あした]までにこれを==ご確認[かくにん]いただけますか==。',
     reason:'Untuk atasan, hindari 〜てもらいたいです mentah; pakai **〜ていただけますか** atau **〜ていただきたいんですが**.',
    },
   ],
  },
  writing:{
   heading:'Tulis satu hal yang kamu harapkan dibantu oleh teman, keluarga, atau gurumu.',
   prompt:'Tulis 1–2 kalimat memakai Orang に + V-てもらいたいです (atau 〜てもらいたいんですが).',
   starter:'（alasan）ので、（Orang）に（V-て）==もらいたいです==。',
   aids:[
    {ja:'友達[ともだち]に',meaning:'kepada teman'},
    {ja:'家族[かぞく]に',meaning:'kepada keluarga'},
    {ja:'見[み]てもらいたい',meaning:'ingin dicekkan / dilihatkan'},
    {ja:'手伝[てつだ]ってもらいたい',meaning:'ingin dibantu'},
    {ja:'来[き]てもらいたい',meaning:'ingin (dia) datang'},
   ],
   placeholder:'Tulis harapan bantuanmu di sini…',
   rubric:[
    'Menandai orang yang diharapkan bertindak dengan に (bukan が).',
    'Menggunakan bentuk て sebelum もらいたい dan melembutkannya bila meminta langsung.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Positif',value:'Orang ==に== V-て + ==もらいたいです==',isJa:true},
    {key:'Halus',value:'V-て + ==もらいたいんですが==',isJa:true},
    {key:'Keigo',value:'V-て + ==いただきたいです==',isJa:true},
    {key:'Jenis kata',value:'Berubah seperti Kata Sifat い'},
   ],
   exceptionTitle:'Lembutkan saat meminta langsung',
   exceptionBody:'Di depan guru atau atasan, ganti 〜てもらいたいです dengan **〜ていただけますか** atau **〜ていただきたいんですが**.',
   reminder:{ja:'たくさんの人[ひと]にこの本[ほん]を==読[よ]んでもらいたいです==。',translation:'Saya ingin banyak orang membaca buku ini.'},
   relatedTitle:'Keluarga pola harapan & bantuan',
   related:[
    {ja:'〜てほしい',meaning:'ingin orang lain melakukan'},
    {ja:'〜てもらう',meaning:'menerima bantuan'},
    {ja:'〜ていただきたい',meaning:'versi hormat'},
   ],
  },
  practiceLead:'Tandai pelaku dengan に (bukan が), sambungkan もらいたい pada bentuk て, dan perhatikan nuansa kesopanan saat meminta langsung.',
 },

 G026:{
  id:'G026',
  strandLabel:'Interaksi & Kesopanan · Berterima Kasih Spesifik (てくれてありがとう)',
  meaning:{
   heading:'Mengucapkan terima kasih sambil menyebut tindakan baik lawan bicara.',
   lead:'Sekadar bilang “ありがとう” memang sudah baik, tetapi menyebut secara spesifik **apa yang ia lakukan untukmu** jauh lebih menyentuh hati! Pakai ==V-てくれてありがとう== (**〜てくれてありがとうございます**): bentuk **くれて** menjadi jembatan sebab yang hangat menuju ucapan syukurmu.',
   visual:{
    mode:'perspective',
    actorRole:'Lawan bicara (yang berbuat baik)',
    actorJa:'（あなたが）',
    actorSub:'Teman / rekan yang membantu',
    actionJa:'手伝[てつだ]って==くれてありがとう==',
    actionLabel:'Mengapresiasi kebaikan secara langsung',
    targetRole:'Pembicara (berterima kasih)',
    targetJa:'（私[わたし]から）',
    targetSub:'Ucapan syukur hangat',
   },
   breakdownTitle:'Bedah peran kalimat · tindakan baik (V-て) + くれて + ありがとう',
   tokens:[
    {ja:'引[ひ]っ越[こ]しを手伝[てつだ]って',role:'Tindakan baik (V-て)',literal:'membantu pindahan'},
    {ja:'==くれて==',role:'Jembatan kebaikan (くれる → くれて)',literal:'karena mau membantu saya',focus:true},
    {ja:'==ありがとう==',role:'Ucapan terima kasih',literal:'terima kasih!',focus:true},
   ],
   contextSignals:['手伝[てつだ]ってくれてありがとう','教[おし]えてくれてありがとう','来[き]てくれてありがとう','Ke atasan: 〜てくださってありがとうございます'],
  },
  formation:{
   heading:'Ubah kata kerja ke bentuk て, tambahkan くれて, lalu tutup dengan ありがとう.',
   lead:'Perhatikan **dua hal krusial**: (1) **くれる wajib diubah ke bentuk て menjadi** ==くれて== sebelum ありがとう; (2) Untuk **guru, atasan, atau klien**, naikkan くれて menjadi ==くださって== (**〜てくださってありがとうございます**)!',
   chainTitle:'V-て → + くれて → + ありがとう',
   chainKind:'transform',
   steps:[
    {form:'手伝[てつだ]う → 手伝[てつだ]って',label:'Tindakan (bentuk て)'},
    {form:'＋ ==くれて==',label:'くれる → くれて (jembatan sebab)'},
    {form:'==ありがとう（ございます）==',label:'Terima kasih telah …',focus:true},
   ],
   tables:[
    {
     heading:'Tiga tingkat kesopanan berterima kasih atas tindakan',
     headers:['Tingkat','Pola','Contoh kalimat','Lawan bicara'],
     rows:[
      {
       cells:['Akrab / santai','V-て + ==くれてありがとう==','誕生日[たんじょうび]を祝[いわ]って==くれてありがとう==！','Teman akrab, keluarga'],
       jaCols:[2],
       badge:{text:'Akrab',tone:'mint'},
      },
      {
       cells:['Sopan standar','V-て + ==くれてありがとうございます==','わざわざ届[とど]けて==くれてありがとうございます==。','Rekan kerja, kenalan'],
       jaCols:[2],
       badge:{text:'Sopan',tone:'sky'},
      },
      {
       cells:['Hormat (Keigo)','V-て + ==くださってありがとうございます==','お忙[いそが]しい中[なか]、教[おし]えて==くださってありがとうございます==。','Guru, atasan, klien'],
       jaCols:[2],
       badge:{text:'Wajib ke atasan',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Aturan penting:** Ucapan terima kasih langsung selalu memakai **くれて** (atau hormat **くださって**)—**TIDAK** memakai `あげてありがとう` maupun `もらってありがとう`! Jika bantuan sudah selesai di waktu lampau (mis. kemarin), tutup dengan **ありがとうございました**.',
   qa:[
    {speaker:'A',ja:'お待[ま]たせしました。調[しら]べてきた資料[しりょう]です。',translation:'Maaf menunggu. Ini bahan yang sudah saya cari.'},
    {speaker:'B',ja:'わあ、早[はや]く調[しら]べて==くれてありがとう==！すごく助[たす]かるよ。',translation:'Wah, makasih ya sudah cepat mencarikannya! Membantu banget.'},
   ],
  },
  examples:{
   heading:'Ungkapan paling hangat dalam persahabatan, pesan chat, hingga email terima kasih.',
   lead:'Tambahkan **いつも** (“selalu”) atau **わざわざ** (“repot-repot”) di depan untuk membuat apresiasimu terasa makin tulus.',
   sentence:{
    label:'Kalimat · Berterima kasih ke teman saat pindahan',
    ja:'休[やす]みの日[ひ]なのに、引[ひ]っ越[こ]しを手伝[てつだ]って==くれてありがとう==。',
    translation:'Padahal hari libur, terima kasih sudah mau membantu pindahanku.',
    note:'手伝[てつだ]って + くれて + ありがとう menyebut kebaikan spesifik secara langsung.',
   },
   dialogue:{
    label:'Percakapan · Rekan kerja saling membantu',
    turns:[
     {speaker:'A',ja:'昨日[きのう]はシフトを代[か]わって==くれて、本当[ほんとう]にありがとうございました==。',translation:'Terima kasih banyak sudah mau menggantikan shift saya kemarin.'},
     {speaker:'B',ja:'いえいえ、お互[たが]い様[さま]ですよ！体調[たいちょう]はもう大丈夫[だいじょうぶ]ですか。',translation:'Sama-sama, kita saling bantu kok! Badannya sudah enakan?'},
    ],
    note:'Untuk kebaikan yang sudah berlalu kemarin, penutup lampau ありがとうございました paling tepat.',
   },
   reading:{
    label:'Bacaan singkat · Pesan terima kasih setelah acara kelas',
    ja:'みんな、今日[きょう]は送別会[そうべつかい]を開[ひら]いて==くれてありがとう==！忙[いそが]しい中[なか]、こんなにすてきなアルバムまで作[つく]って==くれて、本当[ほんとう]にうれしいです==。また、いつも親切[しんせつ]に指導[しどう]して==くださった==先生[せんせい]にも心[こころ]から感謝[かんしゃ]しています。',
    translation:'Semuanya, terima kasih sudah mengadakan pesta perpisahan hari ini! Di tengah kesibukan, kalian bahkan membuatkan album seindah ini untukku—aku benar-benar senang. Dan kepada Sensei yang selalu membimbing dengan ramah, saya berterima kasih dari lubuk hati.',
    note:'Ke teman memakai てくれてありがとう, lalu ke guru otomatis naik ke てくださった!',
   },
   comparison:{
    heading:'Perbandingan · 〜てくれてありがとう vs 〜てくれました',
    columns:[
     {label:'〜てくれてありがとう',tone:'mint'},
     {label:'〜てくれました',tone:'sky'},
    ],
    rows:[
     {aspect:'Fungsi komunikasi',cells:['**Berterima kasih langsung** kepada si pemberi','**Melaporkan / menceritakan** bantuan ke pihak lain']},
     {aspect:'Bentuk くれる',cells:['Wajib bentuk て: **`くれて`** + ありがとう','Bentuk akhir kalimat: **`くれました / くれた`**']},
     {aspect:'Contoh',ja:true,cells:['駅[えき]まで送[おく]って==くれてありがとう==。','友達[ともだち]が駅[えき]まで送[おく]って==くれました==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Harus くれて, bukan くれる',
     wrong:'いつも日本語[にほんご]を教[おし]えてくれるありがとう。',
     right:'いつも日本語[にほんご]を教[おし]えて==くれてありがとう==。',
     reason:'Sebelum ありがとう, くれる wajib diubah ke **bentuk て (くれて)** agar menyambung sebagai alasan terima kasih.',
    },
    {
     kind:'boundary',
     badge:'Gunakan くださって untuk guru / atasan',
     wrong:'先生[せんせい]、推薦状[すいせんじょう]を書[か]いてくれてありがとうございます。',
     right:'先生[せんせい]、推薦状[すいせんじょう]を書[か]いて==くださってありがとうございます==。',
     reason:'Kepada guru, atasan, atau klien dalam situasi formal, selalu naikkan くれて menjadi bentuk hormat **くださって**.',
    },
   ],
  },
  writing:{
   heading:'Tulis satu pesan terima kasih tulus untuk teman, keluarga, atau gurumu.',
   prompt:'Tulis 1–2 kalimat memakai V-て + くれてありがとう(ございます) atau bentuk hormat V-て + くださってありがとうございます.',
   starter:'いつも（kebaikan V-て）==くれてありがとう==！',
   aids:[
    {ja:'手伝[てつだ]ってくれて',meaning:'karena membantu'},
    {ja:'教[おし]えてくれて',meaning:'karena mengajari'},
    {ja:'来[き]てくれて',meaning:'karena datang'},
    {ja:'話[はなし]を聞[き]いてくれて',meaning:'karena mendengarkan'},
    {ja:'くださってありがとうございます',meaning:'terima kasih (hormat)'},
   ],
   placeholder:'Tulis pesan terima kasihmu di sini…',
   rubric:[
    'Mengubah くれる ke bentuk て (くれて) sebelum ありがとう.',
    'Memakai くださってありがとうございます bila ditujukan kepada guru atau atasan.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Akrab',value:'V-て + ==くれてありがとう==',isJa:true},
    {key:'Sopan',value:'V-て + ==くれてありがとうございます==',isJa:true},
    {key:'Ke atasan',value:'V-て + ==くださってありがとうございます==',isJa:true},
    {key:'Lampau',value:'〜==ありがとうございました==',isJa:true},
   ],
   exceptionTitle:'Selalu くれて / くださって!',
   exceptionBody:'Jangan pakai `くれるありがとう` atau `もらってありがとう`. Untuk guru/atasan, wajib naik ke **〜てくださってありがとうございます**.',
   reminder:{ja:'今日[きょう]は来[き]て==くれてありがとう==！',translation:'Terima kasih sudah datang hari ini!'},
   relatedTitle:'Keluarga pola apresiasi & bantuan',
   related:[
    {ja:'〜てくれる',meaning:'melaporkan kebaikan'},
    {ja:'〜てくださる',meaning:'bentuk hormat くれる'},
    {ja:'〜てもらう',meaning:'menerima bantuan'},
   ],
  },
  practiceLead:'Ubah くれる menjadi bentuk て (くれて) sebelum ありがとう, dan naikkan ke くださってありがとうございます untuk guru atau atasan.',
 },
};
