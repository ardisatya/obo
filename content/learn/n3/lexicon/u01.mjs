export const vocab = {
  V0001: [
    [['暮[く]らしに慣[な]れる', 'terbiasa dengan kehidupan sehari-hari', 'get used to daily life'], ['豊[ゆた]かな暮[く]らし', 'kehidupan yang berkecukupan', 'a rich/comfortable life']],
    [
      ['Kehidupan baru', 'New life', '東京[とうきょう]での暮[く]らしにも、半年[はんとし]たってようやく慣[な]れてきました。', 'Setelah setengah tahun, saya akhirnya mulai terbiasa dengan kehidupan di Tokyo.', 'After half a year, I have finally gotten used to living in Tokyo.'],
      ['Keseharian', 'Everyday living', '祖母[そぼ]は田舎[いなか]で静[しず]かな暮[く]らしを送[おく]っています。', 'Nenek saya menjalani kehidupan yang tenang di pedesaan.', 'My grandmother leads a quiet life in the countryside.'],
    ],
    ['海外[かいがい]での（　）は、最初[さいしょ]は大変[たいへん]でしたが今[いま]は楽[たの]しいです。'],
    { nuance: [['生活[せいかつ]', 'せいかつ', '暮らし bernuansa lebih hangat/personal (suasana rumah & keseharian); 生活 lebih netral dan mencakup aspek ekonomi/rutinitas.', '暮らし feels warmer and more home-centered; 生活 is broader and covers routines and livelihood.']] },
  ],
  V0002: [
    [['地域[ちいき]の住民[じゅうみん]', 'warga daerah setempat', 'local residents'], ['住民[じゅうみん]票[ひょう]を取[と]る', 'mengurus kartu domisili', 'obtain a certificate of residence']],
    [
      ['Komunitas lokal', 'Local community', '駅[えき]の再開発[さいかいはつ]について、周辺[しゅうへん]の住民[じゅうみん]向[む]けの説明会[せつめいかい]が開[ひら]かれました。', 'Sosialisasi mengenai revitalisasi stasiun diadakan bagi warga sekitar.', 'An information session about the station redevelopment was held for nearby residents.'],
      ['Administrasi', 'City hall'],
    ].slice(0, 1).concat([
      ['Administrasi', 'City hall', '引[ひ]っ越[こ]し後[ご]は、市役所[しやくしょ]で住民[じゅうみん]登録[とうろく]をする必要[ひつよう]があります。', 'Setelah pindah rumah, kita perlu mendaftarkan status kependudukan di balai kota.', 'After moving, you need to register as a resident at city hall.'],
    ]),
    ['このマンションの（　）は、だれでも屋上[おくじょう]の庭[にわ]を使[つか]えます。'],
    { nuance: [['市民[しみん]', 'しみん', '住民 merujuk pada penduduk yang tinggal di area/gedung tertentu; 市民 khusus warga kota berstatus administratif.', '住民 refers to residents of any area or building; 市民 specifically means citizens of a city.']] },
  ],
  V0003: [
    [['自宅[じたく]で勤務[きんむ]する', 'bekerja dari rumah sendiri', 'work from home'], ['自宅[じたく]の住所[じゅうしょ]', 'alamat rumah sendiri', 'home address']],
    [
      ['Kerja jarak jauh', 'Remote work', '週[しゅう]に二日[ふつか]は出社[しゅっしゃ]せず、自宅[じたく]でリモートワークをしています。', 'Dua hari seminggu saya tidak ke kantor dan bekerja jarak jauh dari rumah.', 'Two days a week I work remotely from my own home instead of commuting.'],
      ['Pengiriman', 'Delivery', '荷物[にもつ]は会社[かいしゃ]ではなく自宅[じたく]に届[とど]けてもらいました。', 'Saya meminta paket dikirim ke rumah saya sendiri, bukan ke kantor.', 'I had the package delivered to my home rather than to the office.'],
    ],
    ['書類[しょるい]の左[ひだり]上[うえ]に、ご自身[じしん]の（　）の郵便[ゆうびん]番号[ばんごう]を書[か]いてください。'],
    { reg: 'formal', trap: ['先生[せんせい]の自宅[じたく]', '先生[せんせい]のご自宅[じたく]', '自宅 dipakai untuk rumah sendiri; untuk rumah orang lain tambahkan ご (ご自宅) agar sopan.', '自宅 refers to one’s own home; add ご (ご自宅) when referring politely to someone else’s home.'] },
  ],
  V0004: [
    [['近所[きんじょ]のスーパー', 'supermarket dekat rumah', 'neighborhood supermarket'], ['ご近所[きんじょ]付[つ]き合[あ]い', 'hubungan bertetangga', 'neighborly relations']],
    [
      ['Lingkungan rumah', 'Neighborhood', '近所[きんじょ]においしいパン屋[や]ができたので、日曜[にちよう]の朝[あさ]によく通[かよ]っています。', 'Karena baru buka toko roti enak di dekat rumah, saya sering ke sana Minggu pagi.', 'A delicious bakery opened in my neighborhood, so I often go there on Sunday mornings.'],
      ['Etika pindahan', 'Moving etiquette', '引[ひ]っ越[こ]した日[ひ]に、近所[きんじょ]の人[ひと]へタオルを持[も]って挨拶[あいさつ]に行[い]きました。', 'Pada hari pindahan, saya menyapa tetangga sekitar sambil membawa handuk kecil.', 'On moving day, I went to greet my neighbors with small gift towels.'],
    ],
    ['歩[ある]いて三分[さんぷん]の（　）にコンビニがあって、とても便利[べんり]です。'],
    { nuance: [['隣[となり]', 'となり', '隣 hanya berarti persis di sebelah; 近所 mencakup radius lingkungan sekitar rumah.', '隣 means right next door; 近所 covers the broader surrounding neighborhood.']] },
  ],
  V0005: [
    [['家賃[やちん]を払[はら]う', 'membayar uang sewa rumah', 'pay rent'], ['家賃[やちん]が高[たか]い', 'biaya sewanya mahal', 'the rent is high']],
    [
      ['Sewa apartemen', 'Apartment rent', '駅[えき]から歩[ある]いて五分[ごふん]の部屋[へや]は、家賃[やちん]が月[つき]八万円[はちまんえん]もします。', 'Kamar yang berjarak lima menit jalan kaki dari stasiun uang sewanya mencapai 80.000 yen per bulan.', 'An apartment five minutes on foot from the station costs as much as 80,000 yen a month in rent.'],
      ['Anggaran bulanan', 'Monthly budget', '家賃[やちん]は毎月[まいつき]二十五日[にじゅうごにち]に口座[こうざ]から自動[じどう]で引[ひ]き落[お]とされます。', 'Uang sewa otomatis terdebit dari rekening setiap tanggal 25.', 'Rent is automatically deducted from my bank account on the 25th of every month.'],
    ],
    ['給料[きゅうりょう]の三分[さんぶん]の一[いち]以[い]内[ない]に（　）を抑[おさ]えたいです。'],
    { trap: ['ホテルの家賃[やちん]', 'ホテルの宿泊費[しゅくはくひ]／マンションの家賃[やちん]', '家賃 khusus untuk sewa bulanan rumah/apartemen, bukan tarif hotel.', '家賃 is strictly for monthly housing rent, not hotel room rates.'] },
  ],
  V0006: [
    [['不動産[ふどうさん]屋[や]に相談[そうだん]する', 'berkonsultasi dengan agen properti', 'consult a real estate agency'], ['不動産[ふどうさん]を契約[けいやく]する', 'menandatangani kontrak properti', 'sign a property contract']],
    [
      ['Mencari apartemen', 'Apartment hunting', '週末[しゅうまつ]に不動産[ふどうさん]屋[や]へ行[い]って、南向[みなみむ]きの部屋[へや]を三軒[さんげん]紹介[しょうかい]してもらいました。', 'Akhir pekan saya pergi ke agen properti dan diperlihatkan tiga kamar menghadap selatan.', 'I went to a real estate agency over the weekend and was shown three south-facing apartments.'],
      ['Aset', 'Assets', '祖父[そふ]が遺[のこ]した不動産[ふどうさん]の管理[かんり]を父[ちち]が引[ひ]き継[つ]ぎました。', 'Ayah saya meneruskan pengelolaan properti yang diwariskan kakek.', 'My father took over managing the real estate left by my grandfather.'],
    ],
    ['希望[きぼう]の条件[じょうけん]をメモして、（　）の担当者[たんとうしゃ]に見[み]せました。'],
  ],
  V0007: [
    [['家具[かぐ]をそろえる', 'melengkapi perabotan', 'furnish with furniture'], ['家具[かぐ]付[つ]きの部屋[へや]', 'kamar berperabot lengkap', 'furnished apartment']],
    [
      ['Pindahan', 'Moving in', '部屋[へや]が広[ひろ]く見[み]えるように、低[ひく]めの家具[かぐ]を選[えら]びました。', 'Supaya kamar terlihat luas, saya memilih perabotan yang agak rendah.', 'I chose low-profile furniture so the room would look more spacious.'],
      ['Berbelanja', 'Shopping', 'リサイクルショップで状態[じょうたい]のいい木製[もくせい]の家具[かぐ]を安[やす]く買[か]いました。', 'Saya membeli perabotan kayu kondisi bagus dengan harga murah di toko barang bekas.', 'I bought well-kept wooden furniture cheaply at a thrift shop.'],
    ],
    ['ベッドや机[つくえ]などの大[おお]きな（　）は、引[ひ]っ越[こ]し業者[ぎょうしゃ]に運[はこ]んでもらいました。'],
    { nuance: [['家電[かでん]', 'かでん', '家具 adalah mebel (meja, lemari, sofa); 家電 adalah peralatan elektronik (kulkas, mesin cuci, AC).', '家具 means furniture (tables, beds); 家電 means home electrical appliances (fridge, washer).']] },
  ],
  V0008: [
    [['最新[さいしん]の家電[かでん]', 'peralatan elektronik terbaru', 'the latest home appliances'], ['家電[かでん]量販店[りょうはんてん]', 'toko elektronik besar', 'electronics superstore']],
    [
      ['Belanja elektronik', 'Appliance shopping', '一人暮[ひとりぐ]らし向[む]けに、冷蔵庫[れいぞうこ]と洗濯機[せんたくき]の家電[かでん]セットを購入[こうにゅう]しました。', 'Untuk tinggal sendiri, saya membeli paket elektronik kulkas dan mesin cuci.', 'I bought a starter appliance bundle of a fridge and washing machine for living alone.'],
      ['Hemat listrik', 'Energy saving', '古[ふる]い家電[かでん]を買[か]い替[か]えたら、電気代[でんきだい]がぐっと下[さ]がりました。', 'Begitu mengganti peralatan elektronik lama, tagihan listrik langsung turun drastis.', 'Once I replaced my old appliances, my electricity bill dropped sharply.'],
    ],
    ['電子[でんし]レンジや掃除機[そうじき]などの（　）は、ポイントが貯[た]まる店[みせ]で買[か]いました。'],
  ],
  V0009: [
    [['ゴミ出[だ]しのルール', 'aturan membuang sampah', 'garbage disposal rules'], ['ゴミ出[だ]しを忘[わす]れる', 'lupa mengeluarkan sampah', 'forget to take out the trash']],
    [
      ['Rutinitas pagi', 'Morning routine', '燃[も]えるゴミのゴミ出[だ]しは、毎週[まいしゅう]火曜[かよう]と金曜[きんよう]の朝[あさ]八時[はちじ]までです。', 'Jadwal membuang sampah yang dapat dibakar adalah Selasa dan Jumat sebelum pukul 8 pagi.', 'Burnable garbage must be put out by 8 a.m. every Tuesday and Friday.'],
      ['Pekerjaan rumah', 'Chores', '出勤[しゅっきん]するついでに、夫[おっと]がゴミ出[だ]しをしてくれます。', 'Sekalian berangkat kerja, suami saya membantu membuang sampah.', 'My husband takes out the trash on his way to work.'],
    ],
    ['寝坊[ねぼう]してしまい、今朝[けさ]の（　）に間[ま]に合[あ]いませんでした。'],
  ],
  V0010: [
    [['手続[てつづ]きを済[す]ませる', 'menyelesaikan prosedur administrasi', 'complete a procedure'], ['転出[てんしゅつ]の手続[てつづ]き', 'prosedur pindah domisili keluar', 'moving-out registration procedure']],
    [
      ['Kantor layanan', 'Service desk', '銀行[ぎんこう]の住所[じゅうしょ]変更[へんこう]は、スマホから簡単[かんたん]に手続[てつづ]きができます。', 'Perubahan alamat di bank kini prosedurnya bisa dilakukan dengan mudah lewat ponsel.', 'You can easily complete a bank address-change procedure from your smartphone.'],
      ['Imigrasi', 'Paperwork', 'ビザの更新[こうしん]手続[てつづ]きには、必要[ひつよう]書類[しょるい]を早[はや]めに集[あつ]めておくべきです。', 'Untuk prosedur perpanjangan visa, dokumen yang dibutuhkan sebaiknya dikumpulkan lebih awal.', 'For the visa renewal procedure, you should gather the required documents early.'],
    ],
    ['電気[でんき]とガスを止[と]める（　）は、引[ひ]っ越[こ]しの一週間[いっしゅうかん]前[まえ]に電話[でんわ]しました。'],
  ],
  V0011: [
    [['市役所[しやくしょ]の窓口[まどぐち]', 'loket kantor balai kota', 'city hall counter'], ['市役所[しやくしょ]に届[とど]け出[で]る', 'melapor ke balai kota', 'file a notice at city hall']],
    [
      ['Administrasi warga', 'Civic paperwork', '午前中[ごぜんちゅう]に市役所[しやくしょ]へ行[い]って、健康[けんこう]保険証[ほけんしょう]の更新[こうしん]をしてきました。', 'Pagi tadi saya pergi ke balai kota untuk memperbarui kartu asuransi kesehatan.', 'I went to city hall this morning to renew my health insurance card.'],
      ['Antrean loket', 'Waiting at the counter', '月曜日[げつようび]の市役所[しやくしょ]は込[こ]むので、火曜日[かようび]の午後[ごご]に行[い]くことにしました。', 'Karena balai kota ramai pada hari Senin, saya memutuskan pergi Selasa siang.', 'City hall gets crowded on Mondays, so I decided to go on Tuesday afternoon.'],
    ],
    ['住民[じゅうみん]票[ひょう]が必要[ひつよう]になったので、昼休[ひるやす]みに（　）へ行[い]きます。'],
  ],
  V0012: [
    [['宅配便[たくはいびん]で送[おく]る', 'mengirim lewat kurir paket', 'send by courier'], ['宅配便[たくはいびん]を受[う]け取[と]る', 'menerima paket kurir', 'receive a delivery parcel']],
    [
      ['Kiriman dari kampung', 'Parcel from home', '実家[じっか]の母[はは]が、地元[じもと]のみかんを宅配便[たくはいびん]で送[おく]ってくれました。', 'Ibu di kampung mengirim jeruk khas daerah lewat jasa kurir.', 'My mother back home sent local mandarin oranges by courier.'],
      ['Jadwal pengiriman', 'Delivery slot', '夕方[ゆうがた]の六時[ろくじ]から八時[はちじ]の間[あいだ]に宅配便[たくはいびん]が届[とど]く予定[よてい]です。', 'Paket kurir dijadwalkan tiba antara pukul enam sampai delapan malam.', 'A courier package is scheduled to arrive between 6 and 8 p.m.'],
    ],
    ['不在[ふざい]だったので、（　）の荷物[にもつ]は宅配[たくはい]ボックスに入[はい]っていました。'],
  ],
  V0013: [
    [['問題集[もんだいしゅう]を解[と]く', 'mengerjakan buku latihan soal', 'work through a workbook'], ['文法[ぶんぽう]の問題集[もんだいしゅう]', 'buku soal tata bahasa', 'grammar workbook']],
    [
      ['Belajar JLPT', 'JLPT study', '試験[しけん]まであと一か月[いっかげつ]なので、N3の問題集[もんだいしゅう]を毎日[まいにち]十[じゅう]ページずつ解[と]いています。', 'Karena ujian tinggal sebulan lagi, saya mengerjakan sepuluh halaman buku soal N3 setiap hari.', 'With one month left until the exam, I do ten pages of my N3 workbook every day.'],
      ['Toko buku', 'Bookstore', '解説[かいせつ]が丁寧[ていねい]な問題集[もんだいしゅう]を本屋[ほんや]で選[えら]びました。', 'Saya memilih buku latihan soal dengan pembahasan yang rinci di toko buku.', 'I picked out a workbook with detailed explanations at the bookstore.'],
    ],
    ['間違[まちが]えた箇所[かしょ]に付箋[ふせん]を貼[は]って、その（　）を二周[にしゅう]しました。'],
  ],
  V0014: [
    [['居酒屋[いざかや]で飲[の]む', 'minum-minum di izakaya', 'have drinks at an izakaya'], ['駅[えき]前[まえ]の居酒屋[いざかや]', 'izakaya di depan stasiun', 'izakaya in front of the station']],
    [
      ['Sepulang kerja', 'After work', '金曜[きんよう]の夜[よる]は同僚[どうりょう]と駅[えき]前[まえ]の居酒屋[いざかや]で焼[や]き鳥[とり]を食[た]べました。', 'Jumat malam saya makan yakitori bersama rekan kerja di izakaya depan stasiun.', 'On Friday night I ate yakitori with coworkers at an izakaya by the station.'],
      ['Pesta penyambutan', 'Welcome party', '新入[しんにゅう]社員[しゃいん]の歓迎会[かんげいかい]のために、個室[こしつ]のある居酒屋[いざかや]を予約[よやく]しました。', 'Saya memesan izakaya yang punya ruang privat untuk acara penyambutan karyawan baru.', 'I reserved an izakaya with a private room for the new-hire welcome party.'],
    ],
    ['仕事[しごと]が早[はや]く終[お]わったので、近所[きんじょ]の（　）に立[た]ち寄[よ]って晩[ばん]ごはんを済[す]ませました。'],
  ],
  V0015: [
    [['昔[むかし]ながらの商店街[しょうてんがい]', 'jalan belanja lokal bernuansa lama', 'traditional shopping street'], ['商店街[しょうてんがい]を歩[ある]く', 'berjalan menyusuri jalan pertokoan', 'stroll through the shopping street']],
    [
      ['Belanja sore', 'Evening shopping', '夕暮[ゆうぐ]れ時[どき]の商店街[しょうてんがい]は、惣菜屋[そうざいや]の前[まえ]が買い物客[かいものきゃく]でにぎわいます。', 'Menjelang sore, jalan pertokoan lokal ramai oleh pembeli di depan toko lauk matang.', 'At dusk, the local shopping street bustles with shoppers in front of the deli shops.'],
      ['Dukungan lokal', 'Local charm', 'この商店街[しょうてんがい]の八百屋[やおや]さんは、いつ行[い]っても元気[げんき]に声[こえ]をかけてくれます。', 'Penjual sayur di jalan pertokoan ini selalu menyapa dengan ramah setiap kali saya datang.', 'The greengrocer on this shopping street always greets me warmly whenever I visit.'],
    ],
    ['屋根[やね]がついている（　）なので、雨[あめ]の日[ひ]でも傘[かさ]なしで買[か]い物[もの]できます。'],
  ],
  V0016: [
    [['生活費[せいかつひ]を抑[おさ]える', 'menekan biaya hidup', 'keep living expenses down'], ['生活費[せいかつひ]がかかる', 'memakan biaya hidup', 'living expenses add up']],
    [
      ['Menghemat', 'Budgeting', '自炊[じすい]を増[ふ]やしたおかげで、毎月[まいつき]の生活費[せいかつひ]を二万円[にまんえん]ほど節約[せつやく]できました。', 'Berkat lebih sering memasak sendiri, saya bisa menghemat biaya hidup sekitar 20.000 yen per bulan.', 'By cooking at home more often, I managed to cut my monthly living expenses by about 20,000 yen.'],
      ['Mahasiswa perantau', 'Student life', '奨学金[しょうがくきん]とアルバイト代[だい]で、なんとか生活費[せいかつひ]をまかなっています。', 'Dengan beasiswa dan gaji paruh waktu, saya berhasil menutup biaya hidup.', 'Between my scholarship and part-time job, I manage to cover my living expenses.'],
    ],
    ['物価[ぶっか]が上[あ]がってから、以前[いぜん]より（　）の管理[かんり]を細[こま]かくするようになりました。'],
  ],
  V0017: [
    [['水道[すいどう]を止[と]める', 'menutup keran/memutus saluran air', 'turn off the water'], ['水道[すいどう]代[だい]を払[はら]う', 'membayar tagihan air', 'pay the water bill']],
    [
      ['Kualitas air', 'Tap water', '日本[にほん]では、基本的[きほんてき]に水道[すいどう]の水[みず]をそのまま飲[の]むことができます。', 'Di Jepang, pada dasarnya air dari keran PDAM bisa diminum langsung.', 'In Japan, tap water from the municipal supply is generally safe to drink directly.'],
      ['Perbaikan rumah', 'Home repair', '台所[だいどころ]の水道[すいどう]から水[みず]が漏[も]れているので、管理人[かんりにん]に連絡[れんらく]しました。', 'Karena saluran air di dapur bocor, saya menghubungi pengurus gedung.', 'Water is leaking from the kitchen faucet, so I contacted the building manager.'],
    ],
    ['冬[ふゆ]の寒[さむ]い夜[よる]は、（　）管[かん]が凍[こお]らないように気[き]をつけてください。'],
  ],
  V0018: [
    [['光熱費[こうねつひ]を節約[せつやく]する', 'menghemat biaya listrik, gas, dan air', 'save on utility bills'], ['冬[ふゆ]の光熱費[こうねつひ]', 'tagihan utilitas musim dingin', 'winter utility costs']],
    [
      ['Musim panas', 'Summer bills', '真夏[まなつ]はエアコンをつけっぱなしにするので、光熱費[こうねつひ]が高[たか]くなりがちです。', 'Di puncak musim panas AC menyala terus, sehingga biaya listrik dan utilitas cenderung naik.', 'In midsummer the air conditioner runs nonstop, so utility bills tend to climb.'],
      ['Berbagi biaya', 'Splitting bills', 'ルームメイトと家賃[やちん]や光熱費[こうねつひ]を半分[はんぶん]ずつ払[はら]っています。', 'Saya membagi dua biaya sewa dan tagihan listrik-gas-air bersama teman sekamar.', 'My roommate and I split the rent and utility bills evenly.'],
    ],
    ['電気[でんき]やガス代[だい]を含[ふく]めた（　）が、先月[せんげつ]より三千円[さんぜんえん]増[ふ]えました。'],
  ],
  V0019: [
    [['大家[おおや]さんに相談[そうだん]する', 'berkonsultasi dengan pemilik kos', 'talk to the landlord'], ['親切[しんせつ]な大家[おおや]さん', 'pemilik rumah sewa yang ramah', 'a kind landlord']],
    [
      ['Apartemen', 'Apartment life', 'エアコンが故障[こしょう]したので、大家[おおや]さんに修理[しゅうり]をお願いしました。', 'Karena AC rusak, saya meminta bantuan pemilik apartemen untuk memperbaikinya.', 'The air conditioner broke down, so I asked the landlord to have it repaired.'],
      ['Interaksi hangat', 'Warm gesture', '一階[いっかい]に住[す]む大家[おおや]さんが、時々[ときどき]庭[にわ]で採[と]れた野菜[やさい]をお裾分[すそわ]けしてくれます。', 'Pemilik kos yang tinggal di lantai satu kadang berbagi sayuran hasil kebunnya.', 'The landlord living on the first floor sometimes shares vegetables grown in her garden.'],
    ],
    ['ペットを飼[か]いたいときは、まず（　）さんの許可[きょか]をもらわなければなりません。'],
    { reg: 'neutral', trap: ['大家[おおや]（呼びかけ）', '大家[おおや]さん', 'Saat menyebut atau menyapa pemilik sewa secara langsung, lazim menambahkan さん (大家さん).', 'When speaking about or to your landlord, it is customary to add さん (大家さん).'] },
  ],
  V0020: [
    [['管理人[かんりにん]に届[とど]ける', 'menyerahkan/melapor ke pengurus gedung', 'turn in to the caretaker'], ['管理人[かんりにん]室[しつ]', 'ruang pengurus gedung', 'building manager’s office']],
    [
      ['Barang tertinggal', 'Lost & found', '廊下[ろうか]に鍵[かぎ]が落[お]ちていたので、一階[いっかい]の管理人[かんりにん]に預[あず]けました。', 'Karena ada kunci jatuh di lorong, saya menitipkannya ke pengurus gedung di lantai satu.', 'I found a key dropped in the hallway, so I left it with the caretaker on the first floor.'],
      ['Kebersihan gedung', 'Building upkeep', '毎朝[まいあさ]、管理人[かんりにん]さんがエントランスをきれいに掃除[そうじ]してくれます。', 'Setiap pagi pengurus gedung membersihkan lobi masuk hingga bersih.', 'Every morning, the building manager cleans the entrance lobby thoroughly.'],
    ],
    ['電球[でんきゅう]が切[き]れていたので、（　）に交換[こうかん]をお願いしました。'],
  ],
  V0021: [
    [['敷金[しききん]を預[あず]ける', 'menitipkan uang deposit sewa', 'pay a security deposit'], ['敷金[しききん]が戻[もど]る', 'uang deposit kembali', 'get the security deposit back']],
    [
      ['Kontrak sewa', 'Lease signing', '退去[たいきょ]するとき部屋[へや]がきれいな状態[じょうたい]なら、敷金[しききん]の一部[いちぶ]が返[かえ]ってきます。', 'Jika saat keluar kondisi kamar bersih, sebagian uang deposit akan dikembalikan.', 'If you leave the room in clean condition when moving out, part of your security deposit is refunded.'],
      ['Mencari apartemen', 'Apartment search', '初期[しょき]費用[ひよう]を抑[おさ]えるため、敷金[しききん]ゼロの物件[ぶっけん]を探[さが]しました。', 'Untuk menekan biaya awal, saya mencari apartemen tanpa uang deposit.', 'To keep upfront costs low, I looked for a zero-deposit apartment.'],
    ],
    ['契約[けいやく]時[じ]に家賃[やちん]一か月[いっかげつ]分[ぶん]の（　）を預[あず]け、退去[たいきょ]時[じ]に精算[せいさん]しました。'],
    { nuance: [['礼金[れいきん]', 'れいきん', '敷金 adalah uang jaminan (bisa kembali setelah dipotong biaya bersih-bersih); 礼金 adalah uang terima kasih yang tidak dikembalikan.', '敷金 is a refundable security deposit; 礼金 is non-refundable key money paid to the landlord.']] },
  ],
  V0022: [
    [['礼金[れいきん]なし物件[ぶっけん]', 'apartemen tanpa uang terima kasih', 'no-key-money property'], ['敷金[しききん]・礼金[れいきん]', 'deposit dan uang terima kasih', 'deposit and key money']],
    [
      ['Biaya awal sewa', 'Move-in costs', '敷金[しききん]と違[ちが]って、礼金[れいきん]は退去[たいきょ]しても返[かえ]ってきません。', 'Berbeda dengan uang jaminan, uang terima kasih sewa (reikin) tidak kembali saat kita keluar.', 'Unlike a security deposit, key money is not returned when you move out.'],
      ['Negosiasi sewa', 'Lease terms', '最近[さいきん]は礼金[れいきん]不要[ふよう]のアパートも増[ふ]えてきました。', 'Belakangan ini apartemen tanpa biaya reikin juga semakin banyak.', 'Recently, more and more apartments no longer require key money.'],
    ],
    ['大家[おおや]さんへのお礼[れい]として契約[けいやく]時[じ]に払[はら]う（　）は、返金[へんきん]されません。'],
  ],
  V0023: [
    [['日用品[にちようひん]を買[か]い足[た]す', 'membeli tambahan barang harian', 'restock daily necessities'], ['日用品[にちようひん]売[う]り場[ば]', 'bagian kebutuhan sehari-hari', 'daily goods section']],
    [
      ['Belanja bulanan', 'Restocking', 'ドラッグストアの特売日[とくばいび]に、洗剤[せんざい]やティッシュなどの日用品[にちようひん]をまとめ買いします。', 'Pada hari promo toko obat, saya memborong kebutuhan harian seperti deterjen dan tisu.', 'On sale days at the drugstore, I stock up on daily necessities like detergent and tissues.'],
      ['Persiapan pindah', 'Moving prep', '新居[しんきょ]に届[とど]いたらすぐ使[つか]えるように、日用品[にちようひん]はひと箱[はこ]にまとめました。', 'Agar langsung bisa dipakai setibanya di rumah baru, barang kebutuhan harian saya satukan dalam satu dus.', 'I packed daily necessities into one box so I could use them right away in the new place.'],
    ],
    ['歯[は]ブラシやシャンプーなどの（　）が切[き]れたので、帰[かえ]りに買[か]って帰[かえ]ります。'],
  ],
  V0024: [
    [['調味料[ちょうみりょう]をそろえる', 'melengkapi bumbu dapur', 'stock up on seasonings'], ['基本[きほん]の調味料[ちょうみりょう]', 'bumbu dasar', 'basic seasonings']],
    [
      ['Memasak di rumah', 'Home cooking', '和食[わしょく]を作[つく]るために、醤油[しょうゆ]・みりん・味噌[みそ]などの調味料[ちょうみりょう]を買[か]いました。', 'Untuk memasak masakan Jepang, saya membeli bumbu seperti kecap asin, mirin, dan miso.', 'To cook Japanese food, I bought seasonings such as soy sauce, mirin, and miso.'],
      ['Dapur', 'In the kitchen', '賞味[しょうみ]期限[きげん]が切[き]れた調味料[ちょうみりょう]を冷蔵庫[れいぞうこ]から片付[かたづ]けました。', 'Saya membereskan bumbu masak yang sudah kedaluwarsa dari kulkas.', 'I cleared out the expired condiments from the refrigerator.'],
    ],
    ['塩[しお]やこしょう、砂糖[さとう]などの（　）はコンロのそばに並[なら]べてあります。'],
  ],
  V0025: [
    [['居心地[いごこち]がいい', 'suasana tempatnya nyaman', 'cozy and comfortable'], ['居心地[いごこち]が悪[わる]い', 'merasa canggung/tidak betah', 'feel uncomfortable / awkward']],
    [
      ['Kafe favorit', 'Favorite cafe', '窓[まど]から光[ひかり]が入[はい]るこのカフェは居心地[いごこち]がよくて、つい長居[ながい]してしまいます。', 'Kafe yang diterangi cahaya jendela ini sangat nyaman sampai saya sering betah berlama-lama.', 'This sunlit cafe is so cozy that I always end up staying longer than planned.'],
      ['Suasana ruangan', 'Social atmosphere', '知[し]らない人[ひと]ばかりのパーティーは、少[すこ]し居心地[いごこち]が悪[わる]かったです。', 'Pesta yang isinya orang-orang asing terasa agak canggung dan kurang nyaman.', 'The party full of strangers felt a bit uncomfortable.'],
    ],
    ['観葉[かんよう]植物[しょくぶつ]を置[お]いたら、部屋[へや]の（　）がぐっと良[よ]くなりました。'],
    { nuance: [['快適[かいてき]', 'かいてき', '居心地 fokus pada rasa betah secara emosional/suasana saat berada di suatu tempat; 快適 lebih ke kenyamanan fisik/fasilitas.', '居心地 is the emotional coziness of being in a place; 快適 refers to physical comfort or convenience.']] },
  ],
  V0026: [
    [['一人暮[ひとりぐ]らしを始[はじ]める', 'mulai tinggal sendiri', 'start living alone'], ['一人暮[ひとりぐ]らしに慣[な]れる', 'terbiasa tinggal sendiri', 'get used to living alone']],
    [
      ['Masuk kuliah', 'Starting university', '大学[だいがく]入学[にゅうがく]をきっかけに、生[う]まれて初[はじ]めて一人暮[ひとりぐ]らしを始[はじ]めました。', 'Berawal dari masuk universitas, untuk pertama kalinya saya mulai tinggal sendiri.', 'Starting university prompted me to live on my own for the very first time.'],
      ['Kemandirian', 'Independence', '一人暮[ひとりぐ]らしをすると、家事[かじ]の大変[たいへん]さがよく分[わ]かります。', 'Saat tinggal sendiri, kita jadi benar-benar paham betapa melelahkannya pekerjaan rumah tangga.', 'Living alone really makes you appreciate how much work household chores take.'],
    ],
    ['就職[しゅうしょく]で東京[とうきょう]へ出[で]てきてから、（　）ももう三年目[さんねんめ]になります。'],
  ],
  V0027: [
    [['引[ひ]っ越[こ]しの準備[じゅんび]', 'persiapan pindahan rumah', 'moving preparations'], ['引[ひ]っ越[こ]し業者[ぎょうしゃ]', 'jasa angkut pindahan', 'moving company']],
    [
      ['Musim pindahan', 'Moving season', '三月[さんがつ]は引[ひ]っ越[こ]しシーズンなので、早[はや]めに業者[ぎょうしゃ]を予約[よやく]しました。', 'Karena bulan Maret adalah musim pindahan, saya memesan jasa pindahan jauh-jauh hari.', 'March is peak moving season, so I booked the movers well in advance.'],
      ['Pengepakan', 'Packing up', '引[ひ]っ越[こ]しの前日[ぜんじつ]まで、段[だん]ボール箱[ばこ]に本[ほん]を詰[つ]める作業[さぎょう]が続[つづ]きました。', 'Sampai sehari sebelum pindah, pekerjaan mengemas buku ke dalam kardus terus berlanjut.', 'Packing books into cardboard boxes went on right up until the day before the move.'],
    ],
    ['来月[らいげつ]の（　）に向[む]けて、要[い]らない服[ふく]を整理[せいり]しています。'],
  ],
  V0028: [
    [['ゴミを分別[ぶんべつ]する', 'memilah sampah', 'sort the garbage'], ['分別[ぶんべつ]のルール', 'aturan pemilahan sampah', 'sorting rules']],
    [
      ['Daur ulang', 'Recycling', 'ペットボトルはラベルとキャップを外[はず]してから分別[ぶんべつ]します。', 'Botol plastik dipilah setelah melepas label dan tutupnya terlebih dahulu.', 'Sort plastic bottles after removing their labels and caps.'],
      ['Aturan daerah', 'Local rules', '自治体[じちたい]によってゴミの分別[ぶんべつ]方法[ほうほう]が異[こと]なるので注意[ちゅうい]が必要[ひつよう]です。', 'Perlu diperhatikan bahwa cara pemilahan sampah berbeda-beda di setiap kota.', 'Be careful, as garbage sorting rules vary from municipality to municipality.'],
    ],
    ['燃[も]えるゴミとプラスチックをきちんと（　）して出[だ]してください。'],
    { trap: ['分別[ふんべつ] vs 分別[ぶんべつ]', 'ゴミの分別[ぶんべつ]／分別[ふんべつ]のある大人[おとな]', 'Dibaca ぶんべつ untuk memilah sampah/barang; jika dibaca ふんべつ artinya kebijaksanaan/akal sehat.', 'Read ぶんべつ for sorting trash; read ふんべつ, the same kanji means discretion or good sense.'] },
  ],
  V0029: [
    [['配達[はいたつ]を依頼[いらい]する', 'meminta pengantaran', 'request delivery'], ['再[さい]配達[はいたつ]を頼[たの]む', 'meminta pengiriman ulang', 'schedule redelivery']],
    [
      ['Kurir online', 'Online delivery', 'ネットで買[か]った本[ほん]は、翌日[よくじつ]の午前中[ごぜんちゅう]に配達[はいたつ]されました。', 'Buku yang saya beli secara daring sudah diantar keesokan paginya.', 'The book I ordered online was delivered the very next morning.'],
      ['Pesan antar', 'Food delivery', '雨[あめ]が強[つよ]い日[ひ]は、夕食[ゆうしょく]の配達[はいたつ]サービスを利用[りよう]することがあります。', 'Saat hujan deras, saya terkadang memakai layanan pesan-antar makan malam.', 'On heavy rain days, I sometimes use a dinner delivery service.'],
    ],
    ['時間[じかん]指定[してい]で（　）してもらったので、仕事[しごと]から帰[かえ]ってすぐ受[う]け取[と]れました。'],
  ],
  V0030: [
    [['救助[きゅうじょ]を求[もと]める', 'meminta pertolongan penyelamatan', 'call for rescue'], ['救助[きゅうじょ]隊[たい]が駆[か]けつける', 'tim penyelamat bergegas datang', 'a rescue team rushes to the scene']],
    [
      ['Penanganan bencana', 'Disaster response', '地震[じしん]のあと、消防[しょうぼう]の救助[きゅうじょ]活動[かつどう]が夜通[よどお]し続[つづ]けられました。', 'Setelah gempa bumi, operasi penyelamatan pemadam kebakaran berlanjut sepanjang malam.', 'After the earthquake, firefighting rescue operations continued through the night.'],
      ['Gunung & alam', 'Mountain safety', '山[やま]で道[みち]に迷[まよ]った登山客[とざんきゃく]が、ヘリコプターで無事[ぶじ]に救助[きゅうじょ]されました。', 'Pendaki yang tersesat di gunung berhasil diselamatkan dengan helikopter.', 'The hiker who got lost in the mountains was safely rescued by helicopter.'],
    ],
    ['川[かわ]で溺[おぼ]れかけた人[ひと]を、近[ちか]くにいた人[ひと]たちが協力[きょうりょく]して（　）しました。'],
  ],
  V0031: [
    [['共働[ともばたら]きの家庭[かてい]', 'keluarga dengan suami-istri bekerja', 'dual-income household'], ['共働[ともばたら]きを続[つづ]ける', 'tetap sama-sama bekerja', 'continue as a dual-income couple']],
    [
      ['Pembagian tugas rumah', 'Splitting chores', 'うちは共働[ともばたら]きなので、料理[りょうり]と洗濯[せんたく]を夫婦[ふうふ]で分担[ぶんたん]しています。', 'Karena kami suami-istri sama-sama bekerja, kami membagi tugas memasak dan mencuci.', 'Since we are a dual-income couple, my spouse and I split cooking and laundry.'],
      ['Tren sosial', 'Social trend', '近年[きんねん]、共働[ともばたら]き世帯[せたい]の割合[わりあい]が年々[ねんねん]増[ふ]えています。', 'Dalam beberapa tahun terakhir, proporsi rumah tangga berpenghasilan ganda terus meningkat tiap tahun.', 'In recent years, the share of dual-income households has risen year after year.'],
    ],
    ['両親[りょうしん]が（　）だったので、小学生[しょうがくせい]のころから自分[じぶん]で朝[あさ]ごはんを作[つく]っていました。'],
  ],
  V0032: [
    [['冷凍[れいとう]食品[しょくひん]', 'makanan beku', 'frozen food'], ['冷凍[れいとう]保存[ほぞん]する', 'menyimpan dalam keadaan beku', 'store in the freezer']],
    [
      ['Stok makanan', 'Meal prep', '忙[いそが]しい日[ひ]のために、炊[た]いたご飯[はん]を一食分[いっしょくぶん]ずつ小分[こわ]けにして冷凍[れいとう]しています。', 'Untuk hari-hari sibuk, saya membagi nasi matang per porsi lalu membekukannya.', 'For busy days, I portion out cooked rice into single servings and freeze it.'],
      ['Supermarket', 'Supermarket', '最近[さいきん]の冷凍[れいとう]餃[ぎょう]子[ざ]は、焼[や]くだけでお店[みせ]の味[あじ]になります。', 'Gyoza beku zaman sekarang tinggal dipanggang sudah seenak buatan restoran.', 'Modern frozen gyoza taste restaurant-quality just by pan-frying them.'],
    ],
    ['特売[とくばい]で買[か]った鶏肉[とりにく]は、使[つか]う分[ぶん]以外[いがい]をすぐ（　）しました。'],
    { nuance: [['冷蔵[れいぞう]', 'れいぞう', '冷凍 berarti dibekukan di freezer (di bawah 0°C); 冷蔵 berarti didinginkan di kulkas biasa tanpa membeku.', '冷凍 means freezing below 0°C; 冷蔵 means refrigerating without freezing.']] },
  ],
  V0033: [
    [['家計[かけい]をやりくりする', 'mengatur keuangan rumah tangga agar cukup', 'manage the household budget'], ['時間[じかん]をやりくりする', 'menyiasati pembagian waktu', 'juggle one’s schedule']],
    [
      ['Keuangan bulanan', 'Making ends meet', '限[かぎ]られたお小遣[こづか]いの中[なか]で、食費[しょくひ]と交際費[こうさいひ]を上手[じょうず]にやりくりしています。', 'Dengan uang saku terbatas, saya mengatur biaya makan dan pergaulan dengan cermat.', 'Within a tight allowance, I carefully juggle my food and social expenses.'],
      ['Jadwal padat', 'Tight schedule', '仕事[しごと]と育児[いくじ]の間[あいだ]で時間[じかん]をやりくりして、毎朝[まいあさ]三十分[さんじゅっぷん]勉強[べんきょう]しています。', 'Di sela kerja dan mengurus anak, saya menyiasati waktu untuk belajar 30 menit tiap pagi.', 'Juggling work and childcare, I carve out thirty minutes every morning to study.'],
    ],
    ['今月[こんげつ]は急[きゅう]な出費[しゅっぴ]が続[つづ]いたけれど、なんとか最後まで（　）できました。'],
  ],
  V0034: [
    [['週末[しゅうまつ]に買[か]い出[だ]しに行[い]く', 'pergi belanja stok di akhir pekan', 'go grocery shopping on the weekend'], ['食料品[しょくりょうひん]の買[か]い出[だ]し', 'belanja persediaan bahan makanan', 'stocking up on groceries']],
    [
      ['Belanja mingguan', 'Weekly groceries', '冷蔵庫[れいぞうこ]が空[から]になったので、夕方[ゆうがた]スーパーへ一週間分[いっしゅうかんぶん]の買[か]い出[だ]しに行[い]きました。', 'Karena kulkas kosong, sore tadi saya pergi belanja stok bahan makanan untuk seminggu.', 'The fridge was empty, so I went to the supermarket this evening to stock up for the week.'],
      ['Persiapan acara', 'Event prep', 'バーベキューの買[か]い出[だ]しは、車[くるま]を出[だ]せるメンバーにお願[ねが]いしました。', 'Belanja perlengkapan barbeku kami serahkan kepada anggota yang membawa mobil.', 'We asked the members with a car to handle the supply run for the barbecue.'],
    ],
    ['パーティーの飲[の]み物[もの]と氷[こおり]が足[た]りなくなったので、コンビニへ（　）に行[い]ってきます。'],
  ],
  V0035: [
    [['困難[こんなん]を乗[の]り越[こ]える', 'mengatasi kesulitan', 'overcome hardships'], ['実現[じつげん]が困難[こんなん]だ', 'sulit untuk diwujudkan', 'difficult to achieve']],
    [
      ['Tantangan hidup', 'Life challenge', '言葉[ことば]の壁[かべ]という困難[こんなん]を乗[の]り越[こ]えて、現地[げんち]で就職[しゅうしょく]を果[は]たしました。', 'Setelah melewati kesulitan kendala bahasa, ia berhasil diterima bekerja di sana.', 'Overcoming the hurdle of the language barrier, she landed a job locally.'],
      ['Situasi cuaca', 'Weather delay', '大雪[おおゆき]の影響[えいきょう]で、本日中[ほんじつちゅう]の配達[はいたつ]は困難[こんなん]な状況[じょうきょう]です。', 'Akibat salju lebat, pengiriman hari ini berada dalam kondisi sulit dilakukan.', 'Due to heavy snow, same-day delivery is difficult at the moment.'],
    ],
    ['予算[よさん]が足[た]りないため、今月[こんげつ]中[じゅう]に計画[けいかく]を完了[かんりょう]するのは（　）です。'],
    { reg: 'formal', nuance: [['難[むずか]しい', 'むずかしい', '困難 lebih formal/tertulis daripada 難しい, sering dipakai di berita, laporan, atau pengumuman resmi.', '困難 is more formal and written than 難しい, common in news, reports, and official notices.']] },
  ],
  V0036: [
    [['一人[ひとり]で暮[く]らす', 'tinggal seorang diri', 'live alone'], ['仲[なか]よく暮[く]らす', 'hidup rukun bersama', 'live together happily']],
    [
      ['Gaya hidup', 'Lifestyle', '海[うみ]の近[ちか]くの静[しず]かな町[まち]で暮[く]らすのが、昔[むかし]からの夢[ゆめ]です。', 'Tinggal di kota kecil yang tenang dekat laut adalah impian saya sejak dulu.', 'Living in a quiet town near the sea has been my longtime dream.'],
      ['Keluarga', 'Family'],
    ].slice(0, 1).concat([
      ['Keluarga', 'Family', '結婚[けっこん]してから三年間[さんねんかん]、大阪[おおさか]で暮[く]らしていました。', 'Selama tiga tahun setelah menikah, kami tinggal di Osaka.', 'For three years after getting married, we lived in Osaka.'],
    ]),
    ['定年[ていねん]退職[たいしょく]したら、畑[はたけ]のある田舎[いなか]でのんびり（　）たいです。'],
    { nuance: [['住[す]む', 'すむ', '住む menekankan lokasi/alamat tempat tinggal; 暮らす menekankan cara dan suasana menjalani hidup sehari-hari.', '住む highlights the physical address/place; 暮らす highlights how one lives day to day.']] },
  ],
  V0037: [
    [['荷物[にもつ]が届[とど]く', 'paket sampai', 'a package arrives'], ['棚[たな]の上[うえ]に手[て]が届[とど]く', 'tangan sampai ke rak atas', 'reach the top shelf']],
    [
      ['Paket tiba', 'Delivery arrival', '先週[せんしゅう]注文[ちゅうもん]した参考書[さんこうしょ]が、今朝[けさ]ようやく届[とど]きました。', 'Buku referensi yang saya pesan minggu lalu akhirnya tiba pagi ini.', 'The reference book I ordered last week finally arrived this morning.'],
      ['Jangkauan', 'Physical reach', '背[せ]が低[ひく]いので、キッチンで一番[いちばん]上[うえ]の棚[たな]に手[て]が届[とど]きません。', 'Karena tubuh saya pendek, tangan saya tidak sampai ke rak paling atas di dapur.', 'I’m short, so I can’t reach the very top shelf in the kitchen.'],
    ],
    ['海外[かいがい]にいる友達[ともだち]から、すてきな絵[え]はがきが（　）ました。', '届[とど]き'],
  ],
  V0038: [
    [['テーブルを拭[ふ]く', 'mengelap meja', 'wipe the table'], ['汗[あせ]を拭[ふ]く', 'menyeka keringat', 'wipe away sweat']],
    [
      ['Bersih-bersih', 'Cleaning', '食事[しょくじ]の前[まえ]に、濡[ぬ]れたふきんでテーブルをきれいに拭[ふ]きました。', 'Sebelum makan, saya mengelap meja hingga bersih dengan lap basah.', 'Before eating, I wiped the table clean with a damp cloth.'],
      ['Hujan', 'Rainy day', '玄関[げんかん]に入[はい]ったら、タオルで濡[ぬ]れた髪[かみ]をすぐ拭[ふ]いてください。', 'Begitu masuk pintu rumah, segera lap rambut yang basah dengan handuk.', 'As soon as you step inside, please dry your wet hair with a towel.'],
    ],
    ['窓[まど]ガラスが曇[くも]っているので、新聞紙[しんぶんし]で（　）とピカピカになります。'],
    { nuance: [['磨[みが]く', 'みがく', '拭く berarti menyeka/mengelap permukaan (debu, air, keringat); 磨く berarti menggosok hingga mengilap (gigi, sepatu).', '拭く means wiping away water or dust; 磨く means polishing or brushing (teeth, shoes).']] },
  ],
  V0039: [
    [['玄関[げんかん]を掃[は]く', 'menyapu teras masuk', 'sweep the entryway'], ['落[お]ち葉[ば]を掃[は]く', 'menyapu daun gugur', 'sweep up fallen leaves']],
    [
      ['Kerja bakti', 'Sweeping up', '秋[あき]になると、毎朝[まいあさ]ほうきで庭[にわ]の落[お]ち葉[ば]を掃[は]いています。', 'Begitu musim gugur tiba, setiap pagi saya menyapu daun gugur di halaman dengan sapu.', 'When autumn comes, I sweep the fallen leaves in the yard with a broom every morning.'],
      ['Kebersihan', 'Tidying up', 'お店[みせ]を開[あ]ける前[まえ]に、入口[いりぐち]のゴミをきれいに掃[は]いておきます。', 'Sebelum membuka toko, saya menyapu bersih sampah di depan pintu masuk.', 'Before opening the shop, I sweep the entrance clean.'],
    ],
    ['廊下[ろうか]の隅[すみ]にほこりがたまっていたので、ほうきで（　）ました。', '掃[は]き'],
    { trap: ['靴[くつ]を掃[は]く', '靴[くつ]を履[は]く／床[ゆか]を掃[は]く', 'Hati-hati homofon はく: 掃く artinya menyapu, sedangkan 履く artinya memakai (sepatu/celana).', 'Watch the homophone はく: 掃く means to sweep, while 履く means to put on shoes or pants.'] },
  ],
  V0040: [
    [['コンビニに寄[よ]る', 'mampir ke minimarket', 'stop by a convenience store'], ['帰[かえ]り道[みち]に寄[よ]る', 'singgah di perjalanan pulang', 'drop by on the way home']],
    [
      ['Pulang kerja', 'On the way home', '牛乳[ぎゅうにゅう]が切[き]れていたので、会社[かいしゃ]の帰[かえ]りにスーパーへ寄[よ]りました。', 'Karena susu habis, saya mampir ke supermarket sepulang kerja.', 'We were out of milk, so I stopped by the supermarket on my way home from work.'],
      ['Menepi', 'Moving closer', '電車[でんしゃ]が混[こ]んできたので、ドアの前[まえ]から少[すこ]し中[なか]へ寄[よ]ってください。', 'Karena kereta makin penuh, silakan bergeser sedikit ke dalam dari depan pintu.', 'The train is getting crowded, so please move a bit further inside from the door.'],
    ],
    ['図書館[としょかん]に本[ほん]を返[かえ]すついでに、郵便局[ゆうびんきょく]にも（　）つもりです。'],
    { nuance: [['立[た]ち寄[よ]る', 'たちよる', '寄る lebih santai dan umum dipakai sehari-hari; 立ち寄る sedikit lebih formal dan khusus berarti singgah sebentar di tengah perjalanan.', '寄る is everyday and versatile; 立ち寄る is slightly more formal and specifically means dropping in briefly en route.']] },
  ],
  V0041: [
    [['部屋[へや]が散[ち]らかる', 'kamar menjadi berantakan', 'the room gets messy'], ['机[つくえ]の上[うえ]が散[ち]らかっている', 'atas meja dalam keadaan berantakan', 'the desk is cluttered']],
    [
      ['Kamar berantakan', 'Messy room', '忙[いそが]しくて一週間[いっしゅうかん]掃除[そうじ]しなかったら、部屋[へや]がすっかり散[ち]らかってしまいました。', 'Karena sibuk dan seminggu tidak bersih-bersih, kamar jadi benar-benar berantakan.', 'I was too busy to clean for a week, and my room ended up completely messy.'],
      ['Meja kerja', 'Work desk', '書類[しょるい]で散[ち]らかった机[つくえ]を片付[かたづ]けてから帰[かえ]ります。', 'Saya akan pulang setelah merapikan meja yang berantakan oleh dokumen.', 'I’ll head home after tidying up my cluttered desk.'],
    ],
    ['急[きゅう]な来客[らいきゃく]なのに、リビングが（　）ていて焦[あせ]りました。', '散[ち]らかっ'],
  ],
  V0042: [
    [['おもちゃを散[ち]らかす', 'memberantakkan mainan', 'scatter toys around'], ['部屋[へや]を散[ち]らかす', 'membuat kamar berantakan', 'make a mess of the room']],
    [
      ['Anak-anak', 'At home', 'せっかく片付[かたづ]けたのに、子[こ]どもがすぐおもちゃを散[ち]らかしてしまいます。', 'Padahal baru saja dirapikan, anak-anak langsung memberantakkan mainan lagi.', 'I just tidied up, and the kids immediately scattered their toys everywhere again.'],
      ['Kebiasaan', 'Habits', '脱[ぬ]いだ服[ふく]を床[ゆか]に散[ち]らかさないで、かごに入[い]れてください。', 'Jangan biarkan baju yang dilepas berserakan di lantai, masukkan ke keranjang.', 'Please don’t leave clothes strewn on the floor—put them in the hamper.'],
    ],
    ['工作[こうさく]のあと、紙[かみ]くずを床[ゆか]に（　）まま寝[ね]てしまいました。', '散[ち]らかした'],
  ],
  V0043: [
    [['日[ひ]が暮[く]れる', 'hari menjadi gelap / matahari terbenam', 'the sun sets / grows dark'], ['年[とし]が暮[く]れる', 'tahun berakhir', 'the year draws to a close']],
    [
      ['Musim dingin', 'Winter evenings', '冬[ふゆ]は五時[ごじ]前[まえ]にはもう日[ひ]が暮[く]れて、外[そと]が真[ま]っ暗[くら]になります。', 'Di musim dingin, sebelum pukul lima hari sudah gelap dan di luar gelap gulita.', 'In winter it gets dark before five o’clock, and it turns pitch black outside.'],
      ['Akhir tahun', 'Year-end', '忙[いそが]しく働[はたら]いているうちに、あっという間[ま]に今年[ことし]も暮[く]れてしまいました。', 'Selagi sibuk bekerja, tahun ini pun berakhir dalam sekejap.', 'While I was busy working, this year drew to a close in the blink of an eye.'],
    ],
    ['もうすぐ（　）から、暗[くら]くなる前[まえ]に山[やま]を下[お]りましょう。'],
    { trap: ['プレゼントを暮[く]れる', 'プレゼントをくれる／日[ひ]が暮[く]れる', 'Jangan tertukar dengan くれる (memberi)! 暮れる (dengan kanji 暮) berarti hari gelap atau tahun berakhir.', 'Don’t confuse it with くれる (to give)! 暮れる means for the day to grow dark or a year to end.'] },
  ],
  V0044: [
    [['一人[ひとり]で心細[こころぼそ]い', 'merasa cemas/kesepian sendirian', 'feel lonely and anxious alone'], ['心細[こころぼそ]く感[かん]じる', 'merasa tak berdaya/khawatir', 'feel uneasy / vulnerable']],
    [
      ['Merantau', 'Living far away', '海外[かいがい]で一人[ひとり]熱[ねつ]を出[だ]したときは、本当[ほんとう]に心細[こころぼそ]かったです。', 'Saat demam sendirian di luar negeri, saya merasa sangat cemas dan kesepian.', 'When I came down with a fever alone abroad, I felt truly helpless and lonely.'],
      ['Keuangan', 'Low balance', '財布[さいふ]の中[なか]に千円[せんえん]しか残[のこ]っていなくて、少[すこ]し心細[こころぼそ]いです。', 'Hanya tersisa seribu yen di dompet sehingga hati terasa agak waswas.', 'With only a thousand yen left in my wallet, I feel a bit uneasy.'],
    ],
    ['知[し]り合[あ]いが一人[ひとり]もいない町[まち]に引[ひ]っ越[こ]した初日[しょにち]は、とても（　）気持[きも]ちでした。'],
  ],
  V0045: [
    [['音[おと]がうるさい', 'suaranya berisik', 'the noise is loud'], ['口[くち]うるさい', 'cerewet / suka mengomel', 'nagging / fussy']],
    [
      ['Tetangga', 'Apartment noise', '隣[となり]の部屋[へや]のテレビの音[おと]がうるさくて、夜[よる]なかなか眠[ねむ]れませんでした。', 'Suara TV dari kamar sebelah begitu berisik sampai saya susah tidur semalam.', 'The TV in the next apartment was so loud that I couldn’t fall asleep last night.'],
      ['Selera makan', 'Fussy taste', '父[ちち]はコーヒーの味[あじ]にうるさく、毎日[まいにち]豆[まめ]から挽[ひ]いています。', 'Ayah saya sangat pemilih soal rasa kopi dan menggiling bijinya sendiri tiap hari.', 'My father is very particular about coffee and grinds the beans himself every day.'],
    ],
    ['駅[えき]の前[まえ]は工事[こうじ]の音[おと]が（　）ので、窓[まど]を閉[し]めました。'],
    { nuance: [['騒[さわ]がしい', 'さわがしい', 'うるさい bernuansa mengganggu secara langsung (bisa juga berarti cerewet/perfeksionis); 騒がしい berarti ramai/gaduh secara objektif.', 'うるさい expresses personal annoyance (or being fussy); 騒がしい describes a lively or rowdy noise objectively.']] },
  ],
  V0046: [
    [['細[こま]かいお金[かね]', 'uang receh / pecahan kecil', 'small change'], ['細[こま]かいところまで気[き]がつく', 'peka sampai detail terkecil', 'notice the smallest details']],
    [
      ['Pembayaran', 'Paying cash', 'すみません、今[いま]細[こま]かいお金[かね]がないので一万円札[いちまんえんさつ]でもいいですか。', 'Maaf, saya sedang tidak ada uang receh, bolehkah membayar dengan lembar 10.000 yen?', 'Excuse me, I don’t have small change right now—is a 10,000-yen bill okay?'],
      ['Kerja teliti', 'Attention to detail', '佐藤[さとう]さんは細[こま]かいミスも見逃[みのが]さないので、校正[こうせい]を任[まか]せると安心[あんしん]です。', 'Pak Sato tidak melewatkan kesalahan kecil sekalipun, jadi tenang jika menyerahkan penyuntingan kepadanya.', 'Mr. Sato never misses even tiny mistakes, so it’s reassuring to entrust proofreading to him.'],
    ],
    ['引[ひ]っ越[こ]しの日程[にってい]など、（　）打[う]ち合[あ]わせは来週[らいしゅう]しましょう。'],
    { nuance: [['小[ちい]さい', 'ちいさい', '小さい berarti berukuran kecil secara umum; 細かい menekankan butiran/bagian sangat kecil atau tingkat ketelitian/detail.', '小さい is small in general size; 細かい emphasizes fine particles, small denominations, or intricate detail.']] },
  ],
  V0047: [
    [['快適[かいてき]な住環境[じゅうかんきょう]', 'lingkungan hunian yang nyaman', 'a comfortable living environment'], ['快適[かいてき]に過[す]ごす', 'melewati waktu dengan nyaman', 'spend time comfortably']],
    [
      ['Cuaca & ruangan', 'Indoor comfort', 'エアコンと加湿器[かしつき]のおかげで、冬[ふゆ]でも部屋[へや]の中[なか]は快適[かいてき]です。', 'Berkat AC dan pelembap udara, di dalam kamar tetap nyaman bahkan saat musim dingin.', 'Thanks to the heater and humidifier, the room stays comfortable even in winter.'],
      ['Transportasi', 'Transit'],
    ].slice(0, 1).concat([
      ['Transportasi', 'Transit', '新幹線[しんかんせん]の座席[ざせき]は足元[あしもと]が広[ひろ]くて、長[なが]い移動[いどう]も快適[かいてき]でした。', 'Kursi Shinkansen ruang kakinya lega sehingga perjalanan jauh pun terasa nyaman.', 'The Shinkansen seats have plenty of legroom, making even a long trip comfortable.'],
    ]),
    ['新[あたら]しいマットレスに替[か]えてから、毎晩[まいばん]とても（　）に眠[ねむ]れます。'],
  ],
  V0048: [
    [['親切[しんせつ]に教[おし]えてくれる', 'mengajari/memberi tahu dengan ramah', 'kindly show / explain'], ['ご親切[しんせつ]にありがとうございます', 'terima kasih atas kebaikan Anda', 'thank you for your kindness']],
    [
      ['Bantuan di jalan', 'Helpful stranger', '道[みち]に迷[まよ]っていたら、近所[きんじょ]のおばあさんが駅[えき]まで親切[しんせつ]に案内[あんない]してくれました。', 'Saat saya tersesat, seorang nenek setempat dengan ramah mengantar saya sampai stasiun.', 'When I was lost, a neighborhood grandmother kindly walked me to the station.'],
      ['Ucapan terima kasih', 'Gratitude', 'わざわざ傘[かさ]を貸[か]してくださり、ご親切[しんせつ]に感謝[かんしゃ]いたします。', 'Terima kasih banyak atas kebaikan Anda yang sampai meminjamkan payung.', 'I truly appreciate your kindness in lending me an umbrella.'],
    ],
    ['市役所[しやくしょ]の窓口[まどぐち]の方[かた]が、書類[しょるい]の書[か]き方[かた]をとても（　）に説明[せつめい]してくれました。'],
    { nuance: [['優[やさ]しい', 'やさしい', '親切 terlihat dari tindakan konkret membantu orang lain; 優しい menggambarkan sifat hati yang lembut dan penuh perhatian.', '親切 shows in helpful actions toward others; 優しい describes a gentle, warm-hearted personality.']] },
  ],
  V0049: [
    [['清潔[せいけつ]に保[たも]つ', 'menjaga tetap bersih dan higienis', 'keep clean and sanitary'], ['清潔[せいけつ]感[かん]のある服装[ふくそう]', 'pakaian yang terkesan rapi dan bersih', 'a neat, clean-looking outfit']],
    [
      ['Dapur', 'Kitchen hygiene', '料理[りょうり]をする台所[だいどころ]は、いつも清潔[せいけつ]に保[たも]つようにしています。', 'Saya selalu berusaha menjaga dapur tempat memasak tetap bersih dan higienis.', 'I make sure to always keep the kitchen clean and sanitary.'],
      ['Penampilan', 'Appearance', '面接[めんせつ]では、高価[こうか]な服[ふく]よりも清潔[せいけつ]な身[み]だしなみが大切[たいせつ]です。', 'Saat wawancara, penampilan yang bersih dan rapi lebih penting daripada baju mahal.', 'At an interview, a clean, tidy appearance matters more than expensive clothes.'],
    ],
    ['この病院[びょういん]の待合室[まちあいしつ]は隅[すみ]々[ずみ]まで（　）で、安心[あんしん]感[かん]があります。'],
    { nuance: [['きれい', 'きれい', 'きれい bisa berarti indah maupun bersih; 清潔 khusus berarti higienis, bebas kotoran/kuman.', 'きれい can mean both pretty and clean; 清潔 specifically means hygienic and spotless.']] },
  ],
  V0050: [
    [['単純[たんじゅん]な作業[さぎょう]', 'pekerjaan yang simpel/berulang', 'a simple, repetitive task'], ['単純[たんじゅん]に考[かんが]える', 'berpikir secara sederhana', 'think simply']],
    [
      ['Pekerjaan', 'Work task', 'データ入力[にゅうりょく]のような単純[たんじゅん]な作業[さぎょう]は、自動化[じどうか]すれば時間[じかん]を節約[せつやく]できます。', 'Pekerjaan sederhana seperti input data bisa menghemat waktu jika diotomatisasi.', 'Simple tasks like data entry can save time if automated.'],
      ['Kesalahan', 'Mistake', '見直[みなお]してみると、計算[けいさん]ミスという単純[たんじゅん]な原因[げんいん]でした。', 'Setelah dicek ulang, ternyata penyebabnya sederhana saja: salah hitung.', 'When I double-checked, it turned out to be a simple calculation error.'],
    ],
    ['このアプリの操作[そうさ]はとても（　）なので、説明[せつめい]書[しょ]なしで使[つか]えます。'],
    { nuance: [['簡単[かんたん]', 'かんたん', '簡単 fokus pada mudah dilakukan; 単純 fokus pada struktur yang tidak rumit (kadang bernuansa terlalu polos/monoton).', '簡単 focuses on being easy to do; 単純 focuses on having a simple structure (sometimes implying simplistic or monotonous).']] },
  ],
  V0051: [
    [['だんだん暖[あたた]かくなる', 'lama-kelamaan menjadi hangat', 'gradually get warmer'], ['だんだん慣[な]れる', 'perlahan terbiasa', 'gradually get used to']],
    [
      ['Musim semi', 'Change of season', '三月[さんがつ]に入[はい]って、朝晩[あさばん]もだんだん暖[あたた]かくなってきました。', 'Memasuki bulan Maret, pagi dan malam lama-kelamaan mulai terasa hangat.', 'Since March began, mornings and evenings have gradually been getting warmer.'],
      ['Belajar bahasa', 'Language learning', '毎日[まいにち]声[こえ]に出[だ]して読[よ]んでいたら、だんだん速[はや]く読[よ]めるようになりました。', 'Karena membaca lantang tiap hari, lama-kelamaan saya bisa membaca lebih cepat.', 'After reading aloud every day, I gradually became able to read faster.'],
    ],
    ['夕方[ゆうがた]になると、外[そと]の風[かぜ]が（　）涼[すず]しくなってきます。'],
    { nuance: [['ますます', 'ますます', 'だんだん menyatakan perubahan bertahap dari satu keadaan ke keadaan lain; ますます berarti “semakin kuat/intens” dari sifat yang sudah ada.', 'だんだん shows gradual progression; ますます means an existing tendency is growing even stronger.']] },
  ],
  V0052: [
    [['ようやく完成[かんせい]する', 'akhirnya selesai (setelah lama)', 'finally reach completion'], ['ようやく落[お]ち着[つ]く', 'akhirnya tenang/stabil', 'finally settle down']],
    [
      ['Pindahan selesai', 'Settling in', '三日間[みっかかん]かかって、ようやくすべての段[だん]ボールを開[あ]け終[お]わりました。', 'Memakan waktu tiga hari, akhirnya saya selesai membongkar semua kardus pindahan.', 'After three days, I finally finished unpacking all the moving boxes.'],
      ['Kelulusan', 'Milestone', '何度[なんど]も挑戦[ちょうせん]して、ようやく運転[うんてん]免許[めんきょ]を取[と]ることができました。', 'Setelah mencoba berkali-kali, akhirnya saya berhasil mendapatkan SIM.', 'After trying many times, I finally managed to get my driver’s license.'],
    ],
    ['一時間[いちじかん]以上[いじょう]待[ま]って、（　）予約[よやく]の順番[じゅんばん]が回[まわ]ってきました。'],
    { nuance: [['やっと', 'やっと', 'ようやく dan やっと bermakna sama (“akhirnya setelah usaha/penantian lama”), namun ようやく sedikit lebih sopan/tertulis.', 'ようやく and やっと both mean “finally after a long wait/effort,” with ようやく sounding slightly more refined or written.']] },
  ],
  V0053: [
    [['ちょうどいいサイズ', 'ukuran yang pas sekali', 'just the right size'], ['ちょうど五時[ごじ]', 'tepat pukul lima', 'five o’clock sharp']],
    [
      ['Belanja pakaian', 'Trying on clothes', 'このコート、肩幅[かたはば]も袖[そで]の長[なが]さも私[わたし]にちょうどいいです。', 'Mantel ini lebar bahu maupun panjang lengannya pas sekali untuk saya.', 'Both the shoulder width and sleeve length of this coat fit me just right.'],
      ['Kebetulan tepat', 'Right on time', '駅[えき]に着[つ]いたとき、ちょうど乗[の]りたかった電車[でんしゃ]がホームに入[はい]ってきました。', 'Saat tiba di stasiun, pas sekali kereta yang ingin saya naiki masuk ke peron.', 'Right as I reached the station, the exact train I wanted pulled into the platform.'],
    ],
    ['今[いま]（　）電話[でんわ]しようと思[おも]っていたところだったので、びっくりしました。'],
  ],
  V0054: [
    [['さっそく試[ため]す', 'langsung mencobanya', 'try it right away'], ['さっそく取[と]り掛[か]かる', 'segera mulai mengerjakan', 'get started at once']],
    [
      ['Mencoba barang baru', 'Trying something new', '新[あたら]しい炊飯器[すいはんき]が届[とど]いたので、さっそく今夜[こんや]ご飯[はん]を炊[た]いてみます。', 'Karena penanak nasi baru sudah sampai, malam ini saya akan langsung mencoba menanak nasi.', 'My new rice cooker arrived, so I’ll try cooking rice with it right away tonight.'],
      ['Respons cepat', 'Prompt action', '先生[せんせい]に勧[すす]められた辞書[じしょ]アプリを、さっそくスマホに入[い]れました。', 'Saya langsung memasang aplikasi kamus yang direkomendasikan guru di ponsel.', 'I immediately installed the dictionary app that my teacher recommended.'],
    ],
    ['お土産[みやげ]のお菓子[かし]をいただいたので、休憩[きゅうけい]時間[じかん]に（　）開[あ]けてみました。'],
    { nuance: [['すぐに', 'すぐに', 'さっそく bernuansa antusias segera mewujudkan sesuatu yang baru diterima/disarankan; すぐに netral soal kecepatan waktu.', 'さっそく conveys eagerness to act on something right away; すぐに simply states immediacy in time.']] },
  ],
  V0055: [
    [['めったに降[ふ]らない', 'jarang sekali turun (salju/hujan)', 'rarely falls'], ['めったに見[み]られない', 'jarang sekali bisa dilihat', 'rarely seen']],
    [
      ['Kebiasaan makan', 'Eating habits', '普段[ふだん]は自炊[じすい]しているので、外食[がいしょく]はめったにしません。', 'Karena biasanya memasak sendiri, saya jarang sekali makan di luar.', 'I usually cook at home, so I rarely eat out.'],
      ['Cuaca langka', 'Rare weather', 'この地域[ちいき]では、冬[ふゆ]でも雪[ゆき]が積[つ]もることはめったにありません。', 'Di daerah ini, bahkan saat musim dingin salju jarang sekali menumpuk.', 'In this region, snow rarely piles up even in winter.'],
    ],
    ['兄[あに]は健康[けんこう]そのもので、風邪[かぜ]を引[ひ]くことは（　）ありません。'],
    { trap: ['めったに映画[えいが]を見[み]ます', 'めったに映画[えいが]を見[み]ません', 'めったに WAJIB diikuti bentuk negatif (〜ない / 〜ません).', 'めったに MUST be paired with a negative verb form (〜ない / 〜ません).'] },
  ],
  V0056: [
    [['すっかり忘[わす]れる', 'benar-benar lupa total', 'completely forget'], ['すっかり慣[な]れる', 'sudah sepenuhnya terbiasa', 'get completely used to']],
    [
      ['Perubahan cuaca', 'Seasonal shift', '十月[じゅうがつ]に入[はい]り、朝晩[あさばん]はすっかり秋[あき]らしくなりました。', 'Memasuki Oktober, pagi dan malam sudah sepenuhnya terasa seperti musim gugur.', 'Now that it’s October, mornings and evenings have completely turned autumnal.'],
      ['Kelupaan', 'Forgetting'],
    ].slice(0, 1).concat([
      ['Kelupaan', 'Forgetting', '忙[いそが]しくて、今日[きょう]がゴミ出[だ]しの日[ひ]だということをすっかり忘[わす]れていました。', 'Karena sibuk, saya benar-benar lupa bahwa hari ini jadwal membuang sampah.', 'I was so busy that I completely forgot today was garbage day.'],
    ]),
    ['薬[くすり]を飲[の]んでぐっすり寝[ね]たら、今朝[けさ]は熱[ねつ]も（　）下[さ]がりました。'],
  ],
  V0057: [
    [['こっそり出[で]かける', 'pergi diam-diam', 'slip out secretly'], ['こっそり教[おし]える', 'memberi tahu secara diam-diam', 'tell someone on the quiet']],
    [
      ['Kejutan ulang tahun', 'Birthday surprise', '母[はは]に気づかれないように、こっそり誕生日[たんじょうび]のケーキを冷蔵庫[れいぞうこ]に隠[かく]しました。', 'Agar tidak ketahuan ibu, saya diam-diam menyembunyikan kue ulang tahun di kulkas.', 'So Mom wouldn’t notice, I secretly hid the birthday cake in the fridge.'],
      ['Saat malam', 'Late at night', '寝[ね]ている子[こ]どもを起[お]こさないよう、こっそり部屋[へや]を出[で]ました。', 'Agar tidak membangunkan anak yang sedang tidur, saya keluar kamar pelan-pelan.', 'I quietly slipped out of the room so I wouldn’t wake the sleeping child.'],
    ],
    ['ダイエット中[ちゅう]なのに、夜中[よなか]に（　）プリンを食[た]べてしまいました。'],
  ],
  V0058: [
    [['駅[えき]の周[まわ]りをうろうろする', 'mondar-mandir di sekitar stasiun', 'wander around the station'], ['部屋[へや]の中[なか]をうろうろする', 'berjalan bolak-balik di kamar', 'pace around the room']],
    [
      ['Mencari tempat', 'Looking for a spot', '出口[でぐち]が分[わ]からず、地下街[ちかがい]を十分[じゅっぷん]ほどうろうろしてしまいました。', 'Karena tidak tahu pintu keluarnya, saya mondar-mandir sekitar sepuluh menit di mal bawah tanah.', 'Not knowing which exit to take, I wandered around the underground mall for ten minutes.'],
      ['Gelisah', 'Restlessness', '発表[はっぴょう]の前[まえ]は緊張[きんちょう]して、楽屋[がくや]をうろうろ歩[ある]き回[まわ]っていました。', 'Sebelum tampil, saya gugup sampai mondar-mandir di ruang tunggu.', 'I was so nervous before the presentation that I kept pacing around the waiting room.'],
    ],
    ['怪[あや]しい人[ひと]がマンションの前[まえ]を（　）していたので、管理人[かんりにん]に伝[つた]えました。'],
    { nuance: [['ぶらぶら', 'ぶらぶら', 'ぶらぶら bernuansa santai menikmati jalan-jalan; うろうろ bernuansa bingung arah, gelisah, atau mencurigakan.', 'ぶらぶら is leisurely strolling; うろうろ suggests being lost, restless, or loitering suspiciously.']] },
  ],
  V0059: [
    [['予定[よてい]がぎっしり詰[つ]まる', 'jadwal terisi penuh sesak', 'schedule is jam-packed'], ['本[ほん]がぎっしり並[なら]ぶ', 'buku berjejer sangat padat', 'books are packed tightly']],
    [
      ['Rak buku', 'Bookshelf', '父[ちち]の書斎[しょさい]の棚[たな]には、歴史[れきし]の本[ほん]がぎっしり並[なら]んでいます。', 'Di rak ruang kerja ayah, buku-buku sejarah berjejer rapat penuh sesak.', 'The shelves in my father’s study are tightly packed with history books.'],
      ['Agenda mingguan', 'Packed schedule', '今週[こんしゅう]は会議[かいぎ]と締切[しめきり]で手帳[てちょう]がぎっしり埋[う]まっています。', 'Minggu ini buku agenda saya terisi penuh oleh rapat dan tenggat waktu.', 'My planner is jam-packed with meetings and deadlines this week.'],
    ],
    ['お土産[みやげ]のあんパンには、甘[あま]いあんこが（　）詰[つ]まっていました。'],
  ],
  V0060: [
    [['サイズがぴったり合[あ]う', 'ukurannya pas benar', 'fit like a glove'], ['時間[じかん]ぴったりに着[つ]く', 'tiba tepat pada waktunya', 'arrive right on the dot']],
    [
      ['Perabotan', 'Fitting furniture', '測[はか]ってから買[か]った本棚[ほんだな]が、壁[かべ]のすき間[ま]にぴったり収[おさ]まりました。', 'Rak buku yang saya beli setelah diukur pas sekali masuk ke celah dinding.', 'The bookshelf I measured before buying fit snugly into the gap against the wall.'],
      ['Cocok', 'Perfect match', 'この静[しず]かな音楽[おんがく]は、雨[あめ]の日[ひ]の読書[どくしょ]にぴったりです。', 'Musik tenang ini cocok sekali untuk menemani membaca di hari hujan.', 'This calm music is a perfect match for reading on a rainy day.'],
    ],
    ['九時[くじ]（　）に会議[かいぎ]が始[はじ]まるので、五分[ごふん]前[まえ]には席[せき]に着[つ]きましょう。'],
  ],
};

export const kanji = {
  K001: ['引[ひ]っ越[こ]したら、すぐ銀行[ぎんこう]の住所[じゅうしょ]を変更[へんこう]してください。', 'Setelah pindah rumah, segera ubah alamat Anda di bank.', 'Once you move, please update your address with the bank right away.'],
  K002: ['大学[だいがく]に入[はい]ってから、駅[えき]の近[ちか]くで一人暮[ひとりぐ]らしを始[はじ]めました。', 'Sejak masuk universitas, saya mulai tinggal sendiri di dekat stasiun.', 'After entering university, I started living alone near the station.'],
  K003: ['言葉[ことば]が通[つう]じず困難[こんなん]もありましたが、周囲[しゅうい]に助[たす]けられました。', 'Meski ada kesulitan karena kendala bahasa, saya banyak dibantu orang sekitar.', 'There were difficulties with the language barrier, but those around me helped me out.'],
  K004: ['授業[じゅぎょう]のあと、その日[ひ]習[なら]った文法[ぶんぽう]をノートで復習[ふくしゅう]します。', 'Setelah kelas, saya mengulang tata bahasa yang dipelajari hari itu di buku catatan.', 'After class, I review the grammar learned that day in my notebook.'],
  K005: ['台風[たいふう]が近[ちか]づいているため、今日[きょう]は自宅[じたく]で作業[さぎょう]します。', 'Karena topan mendekat, hari ini saya bekerja dari rumah sendiri.', 'Since a typhoon is approaching, I will work from home today.'],
  K006: ['金曜日[きんようび]の夜[よる]は、同僚[どうりょう]と駅[えき]前[まえ]の居酒屋[いざかや]へ寄[よ]りました。', 'Jumat malam saya mampir ke izakaya depan stasiun bersama rekan kerja.', 'On Friday night I stopped by an izakaya near the station with coworkers.'],
  K007: ['来年[らいねん]の秋[あき]から一年間[いちねんかん]、京都[きょうと]の大学[だいがく]へ留学[りゅうがく]する予定[よてい]です。', 'Mulai musim gugur tahun depan, saya berencana kuliah ke luar negeri selama setahun di universitas di Kyoto.', 'Starting next autumn, I plan to study abroad for a year at a university in Kyoto.'],
  K008: ['工事[こうじ]を始[はじ]める前[まえ]に、近隣[きんりん]の住民[じゅうみん]へ案内[あんない]を配[くば]りました。', 'Sebelum konstruksi dimulai, pemberitahuan dibagikan kepada warga sekitar.', 'Before construction began, notices were distributed to neighboring residents.'],
  K009: ['客[きゃく]が来[く]る前[まえ]に、リビングの机[つくえ]の上[うえ]をきれいに片付[かたづ]けました。', 'Sebelum tamu datang, saya merapikan atas meja ruang tamu hingga bersih.', 'Before the guests arrived, I tidied up the living room table.'],
  K010: ['建物[たてもの]に入[はい]ったら、まず一階[いっかい]の受付[うけつけ]で名前[なまえ]を伝[つた]えてください。', 'Setelah masuk gedung, sebutkan nama Anda terlebih dahulu di meja resepsionis lantai satu.', 'Once inside the building, please give your name at the first-floor reception desk.'],
  K011: ['忘[わす]れ物[もの]の傘[かさ]を、駅[えき]の窓口[まどぐち]まで届[とど]けました。', 'Saya menyerahkan payung yang tertinggal ke loket stasiun.', 'I turned in the forgotten umbrella at the station office.'],
  K012: ['申請[しんせい]書[しょ]は窓口[まどぐち]だけでなく、郵送[ゆうそう]でも提出[ていしゅつ]できます。', 'Formulir permohonan bisa diserahkan melalui pos, tidak hanya di loket.', 'The application form can be submitted by mail as well as at the counter.'],
  K013: ['バスが一時間[いちじかん]に一本[いっぽん]しかなく、夜[よる]の移動[いどう]は少[すこ]し不便[ふべん]です。', 'Karena bus hanya ada satu setiap jam, bepergian di malam hari agak kurang praktis.', 'With only one bus per hour, getting around at night is somewhat inconvenient.'],
  K014: ['近所[きんじょ]に公園[こうえん]があるので、毎朝[まいあさ]犬[いぬ]と散歩[さんぽ]しています。', 'Karena ada taman di dekat rumah, tiap pagi saya jalan-jalan bersama anjing saya.', 'There is a park in the neighborhood, so I walk my dog there every morning.'],
  K015: ['ネット注文[ちゅうもん]した水[みず]の箱[はこ]は、玄関[げんかん]前[まえ]まで配達[はいたつ]してもらいました。', 'Dus air mineral yang saya pesan daring diantarkan sampai ke depan pintu.', 'I had the case of water I ordered online delivered right to my front door.'],
};
