// JLPT N4 Unit 06 — Belanja dan perbandingan (Shopping and Comparisons)
// Single-source bilingual authored module (35 items: V176–V210).
import { bilingualQ } from '../bilingual-unit.mjs';

export default [
  {
    id: 'V176',
    meaning: ['produk; barang dagangan', 'product; merchandise; item for sale'],
    usage: [
      'Merujuk pada barang yang dijual di toko atau situs belanja online secara komersial (新商品 = produk baru, 人気商品 = produk terlaris).',
      'Refers commercially to goods offered for sale in stores or online (新商品 = new product, 人気商品 = popular item).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '新[しん]商品[しょうひん]を発売[はつばい]する', translation: ['meluncurkan produk baru', 'to launch a new product'] },
        { ja: '人気[にんき]商品[しょうひん]', translation: ['produk populer', 'popular item'] },
      ],
      nuance: [
        {
          compareTerm: '品物',
          compareReading: 'しなもの',
          diff: [
            '商品[しょうひん] menekankan status komersial barang yang diperjualbelikan, sedangkan 品物[しなもの] lebih umum untuk benda fisik termasuk hadiah atau barang kiriman.',
            '商品[しょうひん] emphasizes commercial merchandise for sale, whereas 品物[しなもの] is a broader word for physical articles, including gifts or parcels.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '商', meaning: ['dagang', 'commerce'] },
        { character: '品', meaning: ['barang; kualitas', 'goods; article'] },
      ],
    },
    examples: [
      {
        context: ['Di minimarket', 'At a convenience store'],
        ja: '毎週[まいしゅう]火曜日[かようび]にコンビニの新[しん]商品[しょうひん]をチェックするのが楽[たの]しみです。',
        translation: ['Setiap Selasa saya senang mengecek produk baru di minimarket.', 'I look forward to checking out new convenience-store items every Tuesday.'],
      },
      {
        context: ['Belanja daring', 'Online shopping'],
        ja: '注文[ちゅうもん]した商品[しょうひん]が明日[あした]の午前中[ごぜんちゅう]に届[とど]く予定[よてい]です。',
        translation: ['Produk yang saya pesan dijadwalkan tiba besok pagi.', 'The item I ordered is scheduled to arrive tomorrow morning.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 商品[しょうひん].', 'Choose the correct reading for 商品[しょうひん].'],
        '商品[しょうひん]',
        [
          ['しょうひん', 'しょうひん'],
          ['しょひん', 'しょひん'],
          ['しょうぴん', 'しょうぴん'],
          ['しゅうひん', 'しゅうひん'],
        ],
        0,
        [
          ['Benar! 商品 dibaca しょうひん (vokal panjang しょう).', 'Correct! 商品 is read しょうひん (long vowel しょう).'],
          ['しょう memakai vokal panjang, bukan しょ.', 'しょう has a long vowel, not しょ.'],
          ['品 dibaca ひん tanpa rendaku menjadi ぴん.', '品 is read ひん here without changing to ぴん.'],
          ['商 dibaca しょう, bukan しゅう.', '商 is read しょう, not しゅう.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Produk baru yang sedang populer langsung habis terjual. Lengkapi kalimatnya.', 'A popular new product sold out immediately. Complete the sentence.'],
        'このお店[みせ]の新[しん]（　）は発売[はつばい]初日[しょにち]にすぐ売[う]り切[き]れました。',
        [
          ['商品[しょうひん]', '商品[しょうひん]'],
          ['定価[ていか]', '定価[ていか]'],
          ['会計[かいけい]', '会計[かいけい]'],
          ['包装[ほうそう]', '包装[ほうそう]'],
        ],
        0,
        [
          ['Tepat! 新商品 berarti produk baru.', 'Spot on! 新商品 means new product.'],
          ['定価 berarti harga resmi/banderol.', '定価 means list price.'],
          ['会計 berarti kasir/pembayaran.', '会計 means checkout or bill.'],
          ['包装 berarti kemasan/pembungkusan.', '包装 means wrapping or packaging.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V177',
    meaning: ['barang; benda (dagangan/hadiah)', 'article; goods; item'],
    usage: [
      'Menyebut benda fisik atau barang secara sopan—sering terdengar di toko, jasa ekspedisi, atau saat menilai kualitas barang (上等な品物 = barang bermutu tinggi).',
      'A polite, everyday word for physical goods or items—heard in shops, delivery services, or when commenting on quality (よい品物 = fine goods).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '質[しつ]のいい品物[しなもの]', translation: ['barang berkualitas bagus', 'high-quality goods'] },
        { ja: '品物[しなもの]を届[とど]ける', translation: ['mengantarkan barang', 'to deliver an item'] },
      ],
      kanjiLinks: [
        { character: '品', meaning: ['barang', 'article'] },
        { character: '物', meaning: ['benda', 'thing'] },
      ],
    },
    examples: [
      {
        context: ['Mengecek kiriman', 'Checking a delivery'],
        ja: '箱[はこ]の中[なか]の品物[しなもの]が壊[こわ]れていないか、すぐに確認[かくにん]しました。',
        translation: ['Saya langsung memeriksa apakah barang di dalam kotak tidak rusak.', 'I immediately checked whether the item inside the box was undamaged.'],
      },
      {
        context: ['Rekomendasi toko', 'Shop recommendation'],
        ja: 'あの商店街[しょうてんがい]の店[みせ]は、値段[ねだん]は安[やす]いのにとてもいい品物[しなもの]を置[お]いています。',
        translation: ['Toko di jalan perbelanjaan itu menjual barang yang sangat bagus meskipun harganya murah.', 'That shop in the shopping arcade stocks great-quality goods despite its low prices.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 品物[しなもの].', 'Choose the correct reading for 品物[しなもの].'],
        '品物[しなもの]',
        [
          ['しなもの', 'しなもの'],
          ['ひんぶつ', 'ひんぶつ'],
          ['ひんもの', 'ひんもの'],
          ['しなぶつ', 'しなぶつ'],
        ],
        0,
        [
          ['Benar! 品物 memakai bacaan kun-yomi しなもの.', 'Correct! 品物 uses the kun-yomi reading しなもの.'],
          ['Bukan bacaan on-yomi ひんぶつ.', 'It does not use the on-yomi ひんぶつ.'],
          ['品 dibaca しな, bukan ひん.', '品 is read しな, not ひん.'],
          ['物 dibaca もの, bukan ぶつ.', '物 is read もの, not ぶつ.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Kurir mengantarkan paket berisi barang pecah belah. Lengkapi kalimatnya.', 'A courier delivers a parcel with fragile goods. Complete the sentence.'],
        '中[なか]に割[わ]れやすい（　）が入[はい]っているので、丁寧[ていねい]に運[はこ]んでください。',
        [
          ['品物[しなもの]', '品物[しなもの]'],
          ['値段[ねだん]', '値段[ねだん]'],
          ['割引[わりびき]', '割引[わりびき]'],
          ['お釣[つ]り', 'お釣[つ]り'],
        ],
        0,
        [
          ['Benar! 割れやすい品物 berarti barang yang mudah pecah.', 'Correct! 割れやすい品物 means fragile items.'],
          ['値段 adalah harga.', '値段 means price.'],
          ['割引 adalah diskon.', '割引 means discount.'],
          ['お釣り adalah uang kembalian.', 'お釣り means change.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V178',
    meaning: ['bagian penjualan; konter/lantai penjualan', 'sales floor; department; counter'],
    usage: [
      'Menunjukkan area atau konter khusus tempat menjual jenis barang tertentu di department store atau supermarket (靴売り場 = bagian sepatu, 食品売り場 = lantai makanan).',
      'Indicates the dedicated floor, aisle, or counter selling a category of goods in a store (靴売り場 = shoe department, 食品売り場 = food floor).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '食品[しょくひん]売[う]り場[ば]', translation: ['bagian/lantai bahan makanan', 'food department'] },
        { ja: '切符[きっぷ]売[う]り場[ば]', translation: ['loket penjualan tiket', 'ticket counter'] },
      ],
      kanjiLinks: [
        { character: '売', meaning: ['jual', 'sell'] },
        { character: '場', meaning: ['tempat', 'place'] },
      ],
    },
    examples: [
      {
        context: ['Di department store', 'At a department store'],
        ja: 'すみません、紳士[しんし]服[ふく]の売[う]り場[ば]は何階[なんがい]ですか。',
        translation: ['Permisi, bagian pakaian pria ada di lantai berapa?', 'Excuse me, which floor is the menswear department on?'],
      },
      {
        context: ['Di stasiun', 'At the station'],
        ja: '新幹線[しんかんせん]の切符[きっぷ]売[う]り場[ば]は、東口[ひがしぐち]のすぐそばにあります。',
        translation: ['Loket penjualan tiket Shinkansen ada tepat di dekat pintu keluar timur.', 'The Shinkansen ticket counter is right next to the east exit.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa arti dari 売[う]り場[ば]?', 'What does 売[う]り場[ば] mean?'],
        '売[う]り場[ば]',
        [
          ['bagian penjualan / konter / loket', 'sales floor / department / counter'],
          ['gudang stok', 'stockroom'],
          ['barang obral', 'clearance item'],
          ['pintu masuk toko', 'store entrance'],
        ],
        0,
        [
          ['Benar! 売り場 adalah area/konter tempat barang atau tiket dijual.', 'Correct! 売り場 is the counter or department where items or tickets are sold.'],
          ['Gudang stok adalah 倉庫 atau 在庫.', 'Stock is 在庫 and warehouse is 倉庫.'],
          ['Barang obral adalah セール品.', 'Clearance items are セール品.'],
          ['Pintu masuk adalah 入り口.', 'Entrance is 入り口.'],
        ],
      ),
      bilingualQ(
        ['Anda bertanya kepada staf supermarket di mana rak sayuran berada. Lengkapi kalimatnya.', 'You ask a supermarket clerk where the vegetable section is. Complete the sentence.'],
        'すみません、野菜[やさい]の（　）はどちらですか。',
        [
          ['売[う]り場[ば]', '売[う]り場[ば]'],
          ['売[う]り切[き]れ', '売[う]り切[き]れ'],
          ['返品[へんぴん]', '返品[へんぴん]'],
          ['包装[ほうそう]', '包装[ほうそう]'],
        ],
        0,
        [
          ['Tepat! 野菜の売り場 berarti bagian/area penjualan sayuran.', 'Right! 野菜の売り場 means the vegetable section.'],
          ['売り切れ berarti habis terjual.', '売り切れ means sold out.'],
          ['返品 berarti pengembalian barang.', '返品 means returning goods.'],
          ['包装 berarti pembungkusan.', '包装 means wrapping.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V179',
    meaning: ['harga (sehari-hari)', 'price (everyday)'],
    usage: [
      'Kata paling umum sehari-hari untuk harga barang di toko atau pasar (値段が高い = harganya mahal, 値段を下げる = menurunkan harga).',
      'The most common everyday word for the price of goods (値段が高い = expensive, 値段を下げる = lower the price).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '値段[ねだん]が上[あ]がる', translation: ['harganya naik', 'the price goes up'] },
        { ja: '手頃[てごろ]な値段[ねだん]', translation: ['harga yang terjangkau', 'a reasonable price'] },
      ],
      nuance: [
        {
          compareTerm: '価格',
          compareReading: 'かかく',
          diff: [
            '値段[ねだん] dipakai dalam percakapan harian saat berbelanja, sedangkan 価格[かかく] lebih formal (berita ekonomi, label resmi, perbandingan pasar).',
            '値段[ねだん] is used in everyday shopping talk, whereas 価格[かかく] is more formal (news, catalogs, market pricing).',
          ],
        },
        {
          compareTerm: '料金',
          compareReading: 'りょうきん',
          diff: [
            '値段[ねだん] untuk harga barang fisik, sedangkan 料金[りょうきん] untuk tarif layanan/jasa (listrik, telepon, parkir, tiket masuk).',
            '値段[ねだん] applies to physical goods, while 料金[りょうきん] is a fee or charge for services (utilities, admission, shipping).',
          ],
        },
      ],
      kanjiLinks: [
        { character: '値', meaning: ['nilai; harga', 'price; value'] },
        { character: '段', meaning: ['tingkatan', 'grade; step'] },
      ],
    },
    examples: [
      {
        context: ['Di supermarket', 'At the supermarket'],
        ja: '最近[さいきん]、野菜[やさい]や卵[たまご]の値段[ねだん]がずいぶん高[たか]くなりましたね。',
        translation: ['Belakangan ini, harga sayuran dan telur naik cukup tinggi ya.', 'Lately, the prices of vegetables and eggs have gone up quite a lot.'],
      },
      {
        context: ['Memilih tas', 'Choosing a bag'],
        ja: 'デザインも素敵[すてき]だし、値段[ねだん]も手頃[てごろ]なのでこれに決[き]めました。',
        translation: ['Desainnya bagus dan harganya juga terjangkau, jadi saya pilih yang ini.', 'The design is lovely and the price is reasonable, so I decided on this one.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 値段[ねだん].', 'Choose the correct reading for 値段[ねだん].'],
        '値段[ねだん]',
        [
          ['ねだん', 'ねだん'],
          ['ちだん', 'ちだん'],
          ['ねたん', 'ねたん'],
          ['あたいだん', 'あたいだん'],
        ],
        0,
        [
          ['Benar! 値段 dibaca ねだん.', 'Correct! 値段 is read ねだん.'],
          ['Dalam kata ini 値 dibaca ね, bukan ち.', 'Here 値 is read ね, not ち.'],
          ['段 dibaca だん (bersuara), bukan たん.', '段 is voiced だん, not たん.'],
          ['あたい adalah bacaan kun untuk arti “nilai”, bukan bagian dari 値段.', 'あたい is a kun reading meaning value, not used in 値段.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda tidak menemukan label harga pada sweter yang ingin dibeli. Lengkapi kalimatnya.', 'You cannot find the price tag on a sweater you want to buy. Complete the sentence.'],
        'すみません、このセーターの（　）が書[か]いていないんですが、いくらですか。',
        [
          ['値段[ねだん]', '値段[ねだん]'],
          ['在庫[ざいこ]', '在庫[ざいこ]'],
          ['種類[しゅるい]', '種類[しゅるい]'],
          ['袋[ふくろ]', '袋[ふくろ]'],
        ],
        0,
        [
          ['Tepat! 値段 berarti harga barang.', 'Correct! 値段 means price.'],
          ['在庫 berarti stok barang.', '在庫 means stock.'],
          ['種類 berarti jenis/macam.', '種類 means kind or variety.'],
          ['袋 berarti kantong.', '袋 means bag.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V180',
    meaning: ['harga (formal/ekonomi)', 'price; cost (formal/economic)'],
    usage: [
      'Istilah resmi dan tertulis untuk harga barang di katalog, berita ekonomi, atau pengumuman toko (販売価格 = harga jual, 特別価格 = harga spesial).',
      'Formal, written term for prices in catalogs, economic news, or store signage (販売価格 = retail price, 特別価格 = special price).',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: '特別[とくべつ]価格[かかく]', translation: ['harga spesial', 'special price'] },
        { ja: '価格[かかく]を比較[ひかく]する', translation: ['membandingkan harga', 'to compare prices'] },
      ],
      kanjiLinks: [
        { character: '価', meaning: ['harga; nilai', 'value; price'] },
        { character: '格', meaning: ['taraf; standar', 'status; standard'] },
      ],
    },
    examples: [
      {
        context: ['Berita ekonomi', 'Economic news'],
        ja: 'ガソリン価格[かかく]の上昇[じょうしょう]により、運送費[うんそうひ]も増[ふ]えています。',
        translation: ['Akibat kenaikan harga bensin, biaya pengiriman juga ikut meningkat.', 'Due to rising gasoline prices, shipping costs are increasing as well.'],
      },
      {
        context: ['Promosi toko', 'Store promotion'],
        ja: '今週末[こんしゅうまつ]に限[かぎ]り、こちらのパソコンを特別[とくべつ]価格[かかく]で販売[はんばい]しております。',
        translation: ['Khusus akhir pekan ini, kami menjual komputer ini dengan harga spesial.', 'For this weekend only, we are offering this computer at a special price.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 価格[かかく].', 'Choose the correct reading for 価格[かかく].'],
        '価格[かかく]',
        [
          ['かかく', 'かかく'],
          ['かがく', 'かがく'],
          ['かっきょく', 'かっきょく'],
          ['かごう', 'かごう'],
        ],
        0,
        [
          ['Benar! 価格 dibaca かかく (tanpa tenten pada かく).', 'Correct! 価格 is read かかく (unvoiced かく).'],
          ['かがく adalah 科学 (sains) atau 化学 (kimia)! Hati-hati tertukar.', 'かがく is 科学 (science) or 化学 (chemistry)—watch out!'],
          ['格 dibaca かく, bukan きょく.', '格 is read かく, not きょく.'],
          ['Bukan かごう.', 'Not かごう.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Situs web memungkinkan pelanggan membandingkan harga resmi berbagai toko. Lengkapi kalimatnya.', 'A website lets shoppers compare official prices across stores. Complete the sentence.'],
        'インターネットで各社[かくしゃ]の販売[はんばい]（　）を比[くら]べてから買[か]いました。',
        [
          ['価格[かかく]', '価格[かかく]'],
          ['お釣[つ]り', 'お釣[つ]り'],
          ['色違[いろちが]い', '色違[いろちが]い'],
          ['不良品[ふりょうひん]', '不良品[ふりょうひん]'],
        ],
        0,
        [
          ['Benar! 販売価格 adalah harga jual resmi.', 'Correct! 販売価格 means retail selling price.'],
          ['お釣り berarti uang kembalian.', 'お釣り means change.'],
          ['色違い berarti varian warna lain.', '色違い means different color option.'],
          ['不良品 berarti barang cacat.', '不良品 means defective item.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V181',
    meaning: ['tarif; biaya layanan', 'fee; charge; fare (for services)'],
    usage: [
      'Dipakai untuk tarif jasa, fasilitas, atau utilitas—bukan harga barang fisik (電気料金 = tagihan listrik, 利用料金 = biaya pemakaian, 通話料金 = tarif telepon).',
      'Used for service fees, utility bills, admission, or usage charges—not physical merchandise (電気料金 = electricity bill, 利用料金 = usage fee).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '利用[りよう]料金[りょうきん]', translation: ['biaya pemakaian fasilitas', 'usage fee'] },
        { ja: '追加[ついか]料金[りょうきん]', translation: ['biaya tambahan', 'additional charge'] },
      ],
      trap: {
        wrong: ['りんごの料金[りょうきん]はいくらですか', 'りんごの料金[りょうきん]はいくらですか'],
        right: ['りんごの値段[ねだん]はいくらですか', 'りんごの値段[ねだん]はいくらですか'],
        note: [
          'Untuk barang fisik (buah, baju, buku), gunakan 値段[ねだん], bukan 料金[りょうきん]. 料金[りょうきん] khusus jasa, sewa, parkir, listrik, dan tiket.',
          'For physical goods (fruit, clothes, books), use 値段[ねだん], not 料金[りょうきん]. 料金[りょうきん] is for services, utilities, parking, and fares.',
        ],
      },
      kanjiLinks: [
        { character: '料', meaning: ['biaya; bahan', 'fee; material'] },
        { character: '金', meaning: ['uang', 'money'] },
      ],
    },
    examples: [
      {
        context: ['Sewa tempat parkir', 'Parking lot'],
        ja: 'この駐車場[ちゅうしゃじょう]の料金[りょうきん]は、一時間[いちじかん]三百円[さんびゃくえん]です。',
        translation: ['Tarif tempat parkir ini adalah tiga ratus yen per jam.', 'The fee for this parking lot is 300 yen per hour.'],
      },
      {
        context: ['Pengiriman paket', 'Parcel delivery'],
        ja: '大[おお]きい荷物[にもつ]は、別[べつ]に追加[ついか]料金[りょうきん]がかかります。',
        translation: ['Untuk barang berukuran besar, dikenakan biaya tambahan tersendiri.', 'Large packages incur a separate additional fee.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Kapan kata 料金[りょうきん] paling tepat digunakan?', 'When is 料金[りょうきん] the most accurate word to use?'],
        '料金[りょうきん]',
        [
          ['tarif jasa, listrik, parkir, atau tiket masuk', 'service fees, utilities, parking, or admission'],
          ['harga sepotong roti di toko', 'the price of a loaf of bread'],
          ['uang kembalian dari kasir', 'change received at checkout'],
          ['potongan diskon akhir musim', 'a seasonal markdown'],
        ],
        0,
        [
          ['Benar! 料金 merujuk pada tarif jasa, fasilitas, atau utilitas.', 'Correct! 料金 covers service charges, utilities, and facility fees.'],
          ['Harga roti menggunakan 値段.', 'The price of bread uses 値段.'],
          ['Uang kembalian adalah お釣り.', 'Change is お釣り.'],
          ['Potongan diskon adalah 割引 atau 値引き.', 'Discounts are 割引 or 値引き.'],
        ],
      ),
      bilingualQ(
        ['Pelanggan bertanya apakah ada biaya tambahan untuk layanan pengiriman cepat. Lengkapi kalimatnya.', 'A customer asks whether express shipping costs an extra fee. Complete the sentence.'],
        '速達[そくたつ]で送[おく]る場合[ばあい]、追加[ついか]（　）はかかりますか。',
        [
          ['料金[りょうきん]', '料金[りょうきん]'],
          ['品物[しなもの]', '品物[しなもの]'],
          ['定価[ていか]', '定価[ていか]'],
          ['種類[しゅるい]', '種類[しゅるい]'],
        ],
        0,
        [
          ['Tepat! 追加料金 adalah biaya tambahan.', 'Spot on! 追加料金 means additional fee.'],
          ['品物 berarti barang fisik.', '品物 means goods.'],
          ['定価 berarti harga resmi/banderol.', '定価 means list price.'],
          ['種類 berarti jenis.', '種類 means variety.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V182',
    meaning: ['diskon; potongan persentase', 'discount; percentage off'],
    usage: [
      'Menyatakan potongan harga yang biasanya dihitung berdasarkan persentase atau kupon/status tertentu (学生割引 = diskon pelajar, 2割引 = diskon 20%, 割引券 = kupon diskon).',
      'Indicates a discount typically calculated by percentage or eligibility/coupon (学生割引 = student discount, 2割引 = 20% off, 割引券 = discount coupon).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '学生[がくせい]割引[わりびき]', translation: ['diskon pelajar', 'student discount'] },
        { ja: '割引[わりびき]券[けん]を使[つか]う', translation: ['memakai kupon diskon', 'to use a discount coupon'] },
      ],
      nuance: [
        {
          compareTerm: '値引き',
          compareReading: 'ねびき',
          diff: [
            '割引[わりびき] sering berkaitan dengan persentase (2割引) atau syarat khusus (pelajar/anggota), sedangkan 値引[ねび]き menekankan pemotongan nominal langsung dari harga jual atau hasil tawar-menawar.',
            '割引[わりびき] often ties to percentages (20% off) or eligibility (student/member), while 値引[ねび]き highlights directly marking down the price or negotiating a lower amount.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '割', meaning: ['bagian 10%; bagi', '10% proportion; divide'] },
        { character: '引', meaning: ['tarik; kurang', 'pull; deduct'] },
      ],
    },
    examples: [
      {
        context: ['Di museum', 'At a museum'],
        ja: '学生証[がくせいしょう]を見[み]せると、入場料[にゅうじょうりょう]が二割[にわり]の割引[わりびき]になります。',
        translation: ['Jika menunjukkan kartu pelajar, tiket masuk mendapat diskon dua puluh persen.', 'If you show your student ID, admission is discounted by 20%.'],
      },
      {
        context: ['Saat membayar di kafe', 'Paying at a café'],
        ja: 'アプリに届[とど]いた割引[わりびき]クーポンを使[つか]って、百円[ひゃくえん]安[やす]くなりました。',
        translation: ['Saya memakai kupon diskon dari aplikasi sehingga lebih murah seratus yen.', 'I used a discount coupon from the app and saved 100 yen.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 割引[わりびき].', 'Choose the correct reading for 割引[わりびき].'],
        '割引[わりびき]',
        [
          ['わりびき', 'わりびき'],
          ['わりひき', 'わりひき'],
          ['かついん', 'かついん'],
          ['ねびき', 'ねびき'],
        ],
        0,
        [
          ['Benar! 割引 dibaca わりびき (dengan rendaku びき).', 'Correct! 割引 is read わりびき (with rendaku びき).'],
          ['引 mengalami rendaku menjadi びき, bukan ひき.', '引 voices to びき here, not ひき.'],
          ['Bukan bacaan on-yomi かついん.', 'Not the on-yomi かついん.'],
          ['ねびき adalah 値引き.', 'ねびき is 値引き.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda membawa kupon diskon saat makan di restoran. Lengkapi kalimatnya.', 'You bring a discount coupon when dining at a restaurant. Complete the sentence.'],
        'お会計[かいけい]の時[とき]に、こちらの（　）券[けん]は使[つか]えますか。',
        [
          ['割引[わりびき]', '割引[わりびき]'],
          ['定価[ていか]', '定価[ていか]'],
          ['在庫[ざいこ]', '在庫[ざいこ]'],
          ['包装[ほうそう]', '包装[ほうそう]'],
        ],
        0,
        [
          ['Tepat! 割引券 berarti kupon diskon.', 'Right! 割引券 means discount coupon.'],
          ['定価 adalah harga banderol.', '定価 means list price.'],
          ['在庫 adalah stok.', '在庫 means inventory.'],
          ['包装 adalah kemasan.', '包装 means wrapping.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V183',
    meaning: ['potongan harga; menurunkan harga', 'price reduction; markdown'],
    usage: [
      'Menyatakan pemotongan nominal harga jual—seperti stiker “potongan 100 yen” di supermarket sore hari atau tawar-menawar harga (値引き交渉 = negosiasi potongan harga). Dapat menjadi verba する.',
      'Refers to marking down a price—such as evening markdown stickers at a supermarket or bargaining (値引き交渉 = price negotiation). Works as a する verb.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '値引[ねび]きシール', translation: ['stiker potongan harga', 'markdown sticker'] },
        { ja: '少[すこ]し値引[ねび]きしてもらう', translation: ['mendapat potongan harga sedikit', 'to get a small price reduction'] },
      ],
      kanjiLinks: [
        { character: '値', meaning: ['harga', 'price'] },
        { character: '引', meaning: ['potong; tarik', 'deduct; pull'] },
      ],
    },
    examples: [
      {
        context: ['Supermarket malam hari', 'Evening supermarket'],
        ja: '夜[よる]八時[はちじ]を過[す]ぎると、お惣菜[そうざい]に値引[ねび]きシールが貼[は]られます。',
        translation: ['Setelah lewat jam delapan malam, lauk siap saji ditempeli stiker potongan harga.', 'Past 8 p.m., markdown stickers are placed on the prepared side dishes.'],
      },
      {
        context: ['Beli elektronik', 'Buying electronics'],
        ja: '二台[にだい]まとめて買[か]うので、少[すこ]し値引[ねび]きしてもらえませんか。',
        translation: ['Karena saya membeli dua unit sekaligus, bisakah diberi sedikit potongan harga?', 'Since I am buying two units together, could you knock a little off the price?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa arti dari 値引[ねび]き?', 'What does 値引[ねび]き mean?'],
        '値引[ねび]き',
        [
          ['potongan harga / pengurangan harga jual', 'price reduction / markdown'],
          ['kenaikan harga', 'price increase'],
          ['pengembalian barang', 'product return'],
          ['uang pas', 'exact change'],
        ],
        0,
        [
          ['Benar! 値引き berarti menurunkan/memotong harga.', 'Correct! 値引き means reducing or marking down a price.'],
          ['Kenaikan harga adalah 値上げ.', 'Price increase is 値上げ.'],
          ['Pengembalian barang adalah 返品.', 'Returning goods is 返品.'],
          ['Bukan uang pas.', 'Not exact change.'],
        ],
      ),
      bilingualQ(
        ['Kotak luar barang sedikit penyok sehingga toko memotong harganya 500 yen. Lengkapi kalimatnya.', 'The outer box is slightly dented, so the store marks it down by 500 yen. Complete the sentence.'],
        '箱[はこ]に少[すこ]し傷[きず]があるため、五百円[ごひゃくえん]（　）して販売[はんばい]しています。',
        [
          ['値引[ねび]き', '値引[ねび]き'],
          ['支払[しはら]い', '支払[しはら]い'],
          ['交換[こうかん]', '交換[こうかん]'],
          ['選択[せんたく]', '選択[せんたく]'],
        ],
        0,
        [
          ['Tepat! 五百円値引きして berarti dipotong harganya 500 yen.', 'Spot on! 五百円値引きして means marked down by 500 yen.'],
          ['支払い berarti pembayaran.', '支払い means payment.'],
          ['交換 berarti penukaran.', '交換 means exchange.'],
          ['選択 berarti pilihan.', '選択 means selection.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V184',
    meaning: ['obral; diskon besar-besaran (event)', 'sale; promotional sale event'],
    usage: [
      'Menyebut acara penjualan khusus dengan harga miring pada musim atau waktu tertentu (夏セール = obral musim panas, タイムセール = flash sale).',
      'Refers to a limited-time promotional sales event (夏セール = summer sale, タイムセール = flash/time sale).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '冬[ふゆ]のセール', translation: ['obral musim dingin', 'winter sale'] },
        { ja: 'タイムセール', translation: ['obral kilat / flash sale', 'flash sale'] },
      ],
    },
    examples: [
      {
        context: ['Berbelanja baju', 'Clothes shopping'],
        ja: '欲[ほ]しかったコートが、新年[しんねん]のセールで三割[さんわり]引[び]きになっていました。',
        translation: ['Mantel yang saya inginkan didiskon tiga puluh persen saat obral Tahun Baru.', 'The coat I wanted was 30% off during the New Year sale.'],
      },
      {
        context: ['Di supermarket', 'At the supermarket'],
        ja: '夕方[ゆうがた]五時[ごじ]からのタイムセールは、いつもたくさんのお客[きゃく]さんでにぎわいます。',
        translation: ['Obral kilat mulai pukul lima sore selalu ramai oleh banyak pembeli.', 'The flash sale starting at 5 p.m. is always bustling with shoppers.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa arti dari セール dalam konteks belanja?', 'What does セール mean in a shopping context?'],
        'セール',
        [
          ['acara obral / promo potongan harga', 'a sale / promotional discount event'],
          ['struk pembelian', 'purchase receipt'],
          ['kamar pas', 'fitting room'],
          ['stok habis', 'out of stock'],
        ],
        0,
        [
          ['Benar! セール berasal dari kata Inggris “sale” untuk acara obral.', 'Correct! セール comes from “sale” for a promotional event.'],
          ['Struk adalah レシート.', 'Receipt is レシート.'],
          ['Kamar pas adalah 試着室.', 'Fitting room is 試着室.'],
          ['Stok habis adalah 売り切れ.', 'Sold out is 売り切れ.'],
        ],
      ),
      bilingualQ(
        ['Anda menunggu obral akhir musim untuk membeli sepatu yang agak mahal. Lengkapi kalimatnya.', 'You wait for the end-of-season sale to buy a pricey pair of shoes. Complete the sentence.'],
        '今[いま]は少[すこ]し高[たか]いので、来月[らいげつ]の（　）まで待[ま]ってから買[か]おうと思[おも]います。',
        [
          ['セール', 'セール'],
          ['レシート', 'レシート'],
          ['現金[げんきん]', '現金[げんきん]'],
          ['返品[へんぴん]', '返品[へんぴん]'],
        ],
        0,
        [
          ['Benar! 来月のセール berarti obral bulan depan.', 'Correct! 来月のセール means next month’s sale.'],
          ['レシート berarti struk kasir.', 'レシート means receipt.'],
          ['現金 berarti uang tunai.', '現金 means cash.'],
          ['返品 berarti pengembalian barang.', '返品 means return of goods.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V185',
    meaning: ['harga resmi; harga banderol (sebelum diskon)', 'list price; regular fixed price'],
    usage: [
      'Menyatakan harga standar yang ditetapkan produsen atau penerbit sebelum diskon (定価で買う = membeli dengan harga normal, 定価の半額 = setengah dari harga resmi).',
      'Indicates the standard manufacturer/publisher price before any discounts (定価で買う = buy at full list price, 定価の半額 = half off the list price).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '定価[ていか]で買[か]う', translation: ['membeli dengan harga normal', 'to buy at list price'] },
        { ja: '定価[ていか]の半額[はんがく]', translation: ['setengah dari harga resmi', 'half the list price'] },
      ],
      kanjiLinks: [
        { character: '定', meaning: ['tetap', 'fixed'] },
        { character: '価', meaning: ['harga', 'price'] },
      ],
    },
    examples: [
      {
        context: ['Buku bekas', 'Used books'],
        ja: '古本屋[ふるほんや]なら、定価[ていか]の半額[はんがく]以下[いか]で買[か]えることもあります。',
        translation: ['Di toko buku bekas, terkadang kita bisa membelinya di bawah setengah harga resmi.', 'At a secondhand bookstore, you can sometimes get it for less than half the list price.'],
      },
      {
        context: ['Tiket konser', 'Concert tickets'],
        ja: '公式[こうしき]サイトでは、転売[てんばい]を防[ふせ]ぐため定価[ていか]での再販[さいはん]のみ認[みと]めています。',
        translation: ['Situs resmi hanya mengizinkan penjualan ulang sesuai harga resmi untuk mencegah calo.', 'The official site only allows resales at face value to prevent scalping.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 定価[ていか].', 'Choose the correct reading for 定価[ていか].'],
        '定価[ていか]',
        [
          ['ていか', 'ていか'],
          ['じょうか', 'じょうか'],
          ['ていが', 'ていが'],
          ['さだか', 'さだか'],
        ],
        0,
        [
          ['Benar! 定価 dibaca ていか.', 'Correct! 定価 is read ていか.'],
          ['定 dibaca てい di sini, bukan じょう.', '定 is read てい here, not じょう.'],
          ['価 dibaca か (tanpa tenten).', '価 is unvoiced か.'],
          ['さだか berarti “jelas/pasti”, bukan 定価.', 'さだか means clear or certain, not 定価.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Tas tersebut dibeli dengan harga lebih murah daripada harga banderol normalnya. Lengkapi kalimatnya.', 'The bag was bought for much less than its regular list price. Complete the sentence.'],
        'アウトレットに行[い]ったので、（　）よりずっと安[やす]く買[か]えました。',
        [
          ['定価[ていか]', '定価[ていか]'],
          ['お釣[つ]り', 'お釣[つ]り'],
          ['領収書[りょうしゅうしょ]', '領収書[りょうしゅうしょ]'],
          ['袋[ふくろ]', '袋[ふくろ]'],
        ],
        0,
        [
          ['Tepat! 定価よりずっと安く berarti jauh lebih murah dari harga resmi.', 'Correct! 定価よりずっと安く means much cheaper than list price.'],
          ['お釣り berarti kembalian.', 'お釣り means change.'],
          ['領収書 berarti kuitansi resmi.', '領収書 means formal receipt.'],
          ['袋 berarti kantong.', '袋 means bag.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V186',
    meaning: ['uang tunai', 'cash'],
    usage: [
      'Menyatakan pembayaran dengan uang kertas/koin fisik, bukan kartu kredit atau dompet digital (現金払い = bayar tunai, 現金のみ = hanya tunai).',
      'Refers to physical currency as opposed to cards or mobile payments (現金払い = cash payment, 現金のみ = cash only).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '現金[げんきん]で支払[しはら]う', translation: ['membayar dengan tunai', 'to pay in cash'] },
        { ja: '現金[げんきん]のみ', translation: ['hanya menerima tunai', 'cash only'] },
      ],
      kanjiLinks: [
        { character: '現', meaning: ['nyata; sekarang', 'present; actual'] },
        { character: '金', meaning: ['uang', 'money'] },
      ],
    },
    examples: [
      {
        context: ['Di kedai ramen', 'At a ramen shop'],
        ja: 'このラーメン屋[や]はカードが使[つか]えず、現金[げんきん]のみの支払[しはら]いです。',
        translation: ['Kedai ramen ini tidak menerima kartu, pembayarannya hanya tunai.', 'This ramen shop does not take cards; it is cash only.'],
      },
      {
        context: ['Sebelum bepergian', 'Before a trip'],
        ja: '地方[ちほう]へ旅行[りょこう]する時[とき]は、念[ねん]のため少[すこ]し現金[げんきん]を持[も]って行[い]きます。',
        translation: ['Saat bepergian ke daerah, saya membawa sedikit uang tunai untuk berjaga-jaga.', 'When traveling to rural areas, I bring some cash just in case.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 現金[げんきん].', 'Choose the correct reading for 現金[げんきん].'],
        '現金[げんきん]',
        [
          ['げんきん', 'げんきん'],
          ['けんきん', 'けんきん'],
          ['げんぎん', 'げんぎん'],
          ['いまかね', 'いまかね'],
        ],
        0,
        [
          ['Benar! 現金 dibaca げんきん.', 'Correct! 現金 is read げんきん.'],
          ['現 dibaca げん (bersuara), bukan けん.', '現 is voiced げん, not けん.'],
          ['金 dibaca きん, bukan ぎん.', '金 is read きん, not ぎん.'],
          ['Tidak dibaca いまかね.', 'Not いまかね.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Mesin kartu sedang gangguan sehingga Anda harus membayar dengan uang tunai. Lengkapi kalimatnya.', 'The card reader is down, so you have to pay in cash. Complete the sentence.'],
        'カード端末[たんまつ]が故障[こしょう]しているため、本日[ほんじつ]は（　）でお願[ねが]いします。',
        [
          ['現金[げんきん]', '現金[げんきん]'],
          ['半額[はんがく]', '半額[はんがく]'],
          ['在庫[ざいこ]', '在庫[ざいこ]'],
          ['包装[ほうそう]', '包装[ほうそう]'],
        ],
        0,
        [
          ['Benar! 現金でお願いします berarti mohon bayar secara tunai.', 'Correct! 現金でお願いします means cash please.'],
          ['半額 berarti setengah harga.', '半額 means half price.'],
          ['在庫 berarti stok.', '在庫 means stock.'],
          ['包装 berarti kemasan.', '包装 means wrapping.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V187',
    meaning: ['uang kembalian', 'change (money returned)'],
    usage: [
      'Menyatakan sisa uang yang dikembalikan kasir atau mesin penjual otomatis. Hampir selalu disertai awalan sopan お (お釣りを受け取る = menerima kembalian, お釣りが出ない = tidak ada kembalian).',
      'Refers to the money returned after paying. Almost always takes the polite prefix お (お釣りを受け取る = receive change, お釣りが出ない = gives no change).',
    ],
    guide: {
      pos: 'noun',
      register: 'polite',
      collocations: [
        { ja: 'お釣[つ]りを受[う]け取[と]る', translation: ['menerima uang kembalian', 'to receive one’s change'] },
        { ja: 'お釣[つ]りが出[で]ない', translation: ['tidak mengeluarkan kembalian', 'does not dispense change'] },
      ],
      kanjiLinks: [{ character: '釣', meaning: ['kembalian; memancing', 'change; fish'] }],
    },
    examples: [
      {
        context: ['Di kasir', 'At the register'],
        ja: '千円[せんえん]お預[あず]かりします。二百円[にひゃくえん]のお釣[つ]りです。',
        translation: ['Saya terima seribu yen. Ini kembaliannya dua ratus yen.', 'Out of 1,000 yen—here is 200 yen in change.'],
      },
      {
        context: ['Di dalam bus', 'On a bus'],
        ja: 'このバスはお釣[つ]りが出[で]ないので、先[さき]に両替[りょうがえ]をしておいてください。',
        translation: ['Bus ini tidak memberikan kembalian, jadi silakan tukar uang kecil terlebih dahulu.', 'This bus does not give change, so please break your bills first.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk お釣[つ]り.', 'Choose the correct reading for お釣[つ]り.'],
        'お釣[つ]り',
        [
          ['おつり', 'おつり'],
          ['おちょうり', 'おちょうり'],
          ['おずり', 'おずり'],
          ['おかえり', 'おかえり'],
        ],
        0,
        [
          ['Benar! お釣り dibaca おつり.', 'Correct! お釣り is read おつり.'],
          ['釣 memakai bacaan kun つ di sini.', '釣 uses the kun reading つ here.'],
          ['Tidak berubah menjadi ずり.', 'It does not voice to ずり.'],
          ['おかえり adalah salam “selamat pulang”.', 'おかえり means “welcome home”.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda membayar 850 yen dengan uang 1.000 yen, lalu kasir menyerahkan kembalian 150 yen. Lengkapi kalimatnya.', 'You pay 850 yen with a 1,000-yen bill, and the cashier hands back 150 yen in change. Complete the sentence.'],
        'レジで百五十円[ひゃくごじゅうえん]の（　）とレシートを受[う]け取[と]りました。',
        [
          ['お釣[つ]り', 'お釣[つ]り'],
          ['料金[りょうきん]', '料金[りょうきん]'],
          ['定価[ていか]', '定価[ていか]'],
          ['返品[へんぴん]', '返品[へんぴん]'],
        ],
        0,
        [
          ['Tepat! お釣り berarti uang kembalian.', 'Correct! お釣り means change.'],
          ['料金 berarti tarif layanan.', '料金 means fee.'],
          ['定価 berarti harga resmi.', '定価 means list price.'],
          ['返品 berarti pengembalian barang.', '返品 means return of goods.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V188',
    meaning: ['kuitansi resmi (bukti pembayaran)', 'formal receipt (proof of payment)'],
    usage: [
      'Dokumen bukti pembayaran resmi dengan nama penerima/perusahaan dan stempel toko untuk klaim kantor atau pajak (領収書を発行する = menerbitkan kuitansi).',
      'An official payment receipt bearing the payer’s name and store stamp, used for corporate reimbursement or taxes (領収書を発行する = issue a receipt).',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: '領収書[りょうしゅうしょ]を発行[はっこう]する', translation: ['menerbitkan kuitansi resmi', 'to issue an official receipt'] },
        { ja: '領収書[りょうしゅうしょ]をもらう', translation: ['meminta kuitansi resmi', 'to get a formal receipt'] },
      ],
      nuance: [
        {
          compareTerm: 'レシート',
          compareReading: 'レシート',
          diff: [
            'レシート adalah struk cetak otomatis dari mesin kasir untuk belanja harian, sedangkan 領収書[りょうしゅうしょ] adalah kuitansi resmi bertuliskan nama/perusahaan untuk laporan keuangan atau klaim biaya dinas.',
            'レシート is the standard itemized register slip, whereas 領収書[りょうしゅうしょ] is a formal receipt (often with company name) for accounting or reimbursement.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '領', meaning: ['terima; wilayah', 'receive; territory'] },
        { character: '収', meaning: ['kumpul; terima', 'obtain; collect'] },
        { character: '書', meaning: ['dokumen; tulis', 'document; write'] },
      ],
    },
    examples: [
      {
        context: ['Perjalanan dinas', 'Business trip'],
        ja: '会社[かいしゃ]に経費[けいひ]を申請[しんせい]するので、領収書[りょうしゅうしょ]をお願[ねが]いできますか。',
        translation: ['Karena saya akan mengajukan klaim biaya ke kantor, bolehkah saya minta kuitansi resmi?', 'I need to expense this to my company, so could I have an official receipt?'],
      },
      {
        context: ['Di resepsionis hotel', 'At hotel reception'],
        ja: 'チェックアウトの際[さい]に、宛名[あてな]入[い]りの領収書[りょうしゅうしょ]を受[う]け取[と]りました。',
        translation: ['Saat check-out, saya menerima kuitansi resmi yang mencantumkan nama penerima.', 'At check-out, I received a formal receipt addressed to my name.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 領収書[りょうしゅうしょ].', 'Choose the correct reading for 領収書[りょうしゅうしょ].'],
        '領収書[りょうしゅうしょ]',
        [
          ['りょうしゅうしょ', 'りょうしゅうしょ'],
          ['りょうしゅしょ', 'りょうしゅしょ'],
          ['れいしゅうしょ', 'れいしゅうしょ'],
          ['りょしゅうしょ', 'りょしゅうしょ'],
        ],
        0,
        [
          ['Benar! 領収書 dibaca りょうしゅうしょ (keduanya vokal panjang).', 'Correct! 領収書 is read りょうしゅうしょ (both long vowels).'],
          ['収 dibaca しゅう (panjang), bukan しゅ.', '収 has a long vowel しゅう, not しゅ.'],
          ['領 dibaca りょう, bukan れい.', '領 is read りょう, not れい.'],
          ['領 dibaca りょう (panjang), bukan りょ.', '領 is long りょう, not りょ.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Saat naik taksi untuk tugas kantor, Anda meminta bukti kuitansi resmi untuk klaim perusahaan. Lengkapi kalimatnya.', 'Taking a taxi on company business, you ask for a formal receipt to expense it. Complete the sentence.'],
        'すみません、会社[かいしゃ]に提出[ていしゅつ]するので（　）をいただけますか。',
        [
          ['領収書[りょうしゅうしょ]', '領収書[りょうしゅうしょ]'],
          ['小銭入[こぜにい]れ', '小銭入[こぜにい]れ'],
          ['不良品[ふりょうひん]', '不良品[ふりょうひん]'],
          ['割引[わりびき]', '割引[わりびき]'],
        ],
        0,
        [
          ['Tepat! 領収書 adalah kuitansi resmi untuk klaim kantor.', 'Correct! 領収書 is the formal receipt for expense claims.'],
          ['小銭入れ berarti dompet koin.', '小銭入れ means coin purse.'],
          ['不良品 berarti barang cacat.', '不良品 means defective item.'],
          ['割引 berarti diskon.', '割引 means discount.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V189',
    meaning: ['struk kasir', 'cash-register receipt'],
    usage: [
      'Menyebut struk belanja berisi rincian barang yang otomatis dicetak di mesin kasir (レシートを受け取る = menerima struk, レシートが必要 = perlu struk).',
      'Refers to the itemized receipt printed at a checkout register (レシートを受け取る = take a receipt, レシートが必要 = need a receipt).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: 'レシートを保管[ほかん]する', translation: ['menyimpan struk', 'to keep the receipt'] },
        { ja: 'レシートを見[み]せる', translation: ['menunjukkan struk', 'to show the receipt'] },
      ],
    },
    examples: [
      {
        context: ['Pengembalian barang', 'Returning an item'],
        ja: '交換[こうかん]や返品[へんぴん]の時[とき]に必要[ひつよう]なので、レシートはしばらく取[と]っておきます。',
        translation: ['Karena diperlukan saat penukaran atau pengembalian barang, saya menyimpan struknya dulu.', 'I keep the receipt for a while since it is needed for exchanges or returns.'],
      },
      {
        context: ['Di minimarket', 'At a convenience store'],
        ja: '店員[てんいん]さんに「レシートはご利用[りよう]ですか」と聞[き]かれました。',
        translation: ['Saya ditanya petugas kasir, “Apakah struknya diperlukan?”', 'The cashier asked me, “Would you like your receipt?”'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa perbedaan utama レシート dengan 領収書[りょうしゅうしょ]?', 'What is the main difference between レシート and 領収書[りょうしゅうしょ]?'],
        'レシート',
        [
          ['struk rincian otomatis dari mesin kasir', 'automatic itemized slip from the register'],
          ['kartu anggota toko', 'a store membership card'],
          ['kupon potongan harga', 'a discount coupon'],
          ['katalog harga resmi', 'an official price catalog'],
        ],
        0,
        [
          ['Benar! レシート adalah struk belanja standar dari mesin kasir.', 'Correct! レシート is the standard cash-register receipt.'],
          ['Kartu anggota adalah 会員カード atau ポイントカード.', 'Membership card is 会員カード.'],
          ['Kupon diskon adalah 割引券.', 'Discount coupon is 割引券.'],
          ['Katalog harga bukan レシート.', 'A catalog is not レシート.'],
        ],
      ),
      bilingualQ(
        ['Untuk menukar ukuran baju, toko meminta Anda membawa struk pembelian. Lengkapi kalimatnya.', 'To exchange a shirt size, the store asks you to bring the register receipt. Complete the sentence.'],
        'サイズを交換[こうかん]したい場合[ばあい]は、七日[なのか]以内[いない]に（　）をお持[も]ちください。',
        [
          ['レシート', 'レシート'],
          ['セール', 'セール'],
          ['在庫[ざいこ]', '在庫[ざいこ]'],
          ['大[おお]きさ', '大[おお]きさ'],
        ],
        0,
        [
          ['Benar! レシートをお持[も]ちください berarti silakan bawa struknya.', 'Correct! Bring the receipt (レシート).'],
          ['セール berarti acara obral.', 'セール means sale.'],
          ['在庫 berarti stok.', '在庫 means stock.'],
          ['大きさ berarti ukuran.', '大きさ means size.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V190',
    meaning: ['pembayaran (nomina)', 'payment (noun)'],
    usage: [
      'Bentuk kata benda dari 支払う untuk menyebut proses, metode, atau tenggat pembayaran (支払い方法 = metode pembayaran, カード支払い = pembayaran kartu).',
      'The noun form of 支払う, referring to the act, method, or deadline of payment (支払い方法 = payment method, カード支払い = card payment).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '支払[しはら]い方法[ほうほう]', translation: ['metode pembayaran', 'payment method'] },
        { ja: '支払[しはら]い期限[きげん]', translation: ['batas waktu pembayaran', 'payment due date'] },
      ],
      kanjiLinks: [
        { character: '支', meaning: ['topang; bayar', 'support; pay'] },
        { character: '払', meaning: ['bayar', 'pay'] },
      ],
    },
    examples: [
      {
        context: ['Di kasir', 'At checkout'],
        ja: 'お支払[しはら]い方法[ほうほう]は現金[げんきん]とカードのどちらになさいますか。',
        translation: ['Untuk metode pembayarannya, apakah dengan tunai atau kartu?', 'Will you be paying by cash or by card?'],
      },
      {
        context: ['Tagihan bulanan', 'Monthly bill'],
        ja: 'ガス代[だい]の支払[しはら]い期限[きげん]が今週[こんしゅう]の金曜日[きんようび]までになっています。',
        translation: ['Batas waktu pembayaran tagihan gas adalah sampai hari Jumat minggu ini.', 'The payment deadline for the gas bill is this Friday.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 支払[しはら]い.', 'Choose the correct reading for 支払[しはら]い.'],
        '支払[しはら]い',
        [
          ['しはらい', 'しはらい'],
          ['しばらい', 'しばらい'],
          ['しふつ', 'しふつ'],
          ['しはらう', 'しはらう'],
        ],
        0,
        [
          ['Benar! 支払い dibaca しはらい (bila berdiri sendiri tanpa awalan).', 'Correct! 支払い is read しはらい on its own.'],
          ['ばらい muncul dalam gabungan seperti カード払い, bukan 支払い sendiri.', 'ばらい appears in compounds like カード払い, not standalone 支払い.'],
          ['払 memakai kun-yomi はら.', '払 uses the kun reading はら.'],
          ['しはらう adalah bentuk kata kerjanya (支払う).', 'しはらう is the verb form (支払う).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Sebelum klik “pesan” di aplikasi belanja, Anda memilih metode pembayaran. Lengkapi kalimatnya.', 'Before tapping “order” in a shopping app, you choose a payment method. Complete the sentence.'],
        '注文[ちゅうもん]を確定[かくてい]する前[まえ]に、（　）方法[ほうほう]を選[えら]んでください。',
        [
          ['支払[しはら]い', '支払[しはら]い'],
          ['売[う]り切[き]れ', '売[う]り切[き]れ'],
          ['色違[いろちが]い', '色違[いろちが]い'],
          ['お釣[つ]り', 'お釣[つ]り'],
        ],
        0,
        [
          ['Tepat! 支払い方法 berarti metode pembayaran.', 'Spot on! 支払い方法 means payment method.'],
          ['売り切れ berarti habis terjual.', '売り切れ means sold out.'],
          ['色違い berarti warna berbeda.', '色違い means different color.'],
          ['お釣り berarti uang kembalian.', 'お釣り means change.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V191',
    meaning: ['membayar (resmi/transaksi)', 'to pay (for goods, bills, fees)'],
    usage: [
      'Menyatakan tindakan melunasi tagihan, harga belanjaan, atau biaya dengan nada lebih resmi/lengkap daripada 払う biasa (代金を支払う = membayar harga barang, 家賃を支払う = membayar sewa).',
      'A slightly more formal, complete verb than 払う for settling bills, rent, or purchases (代金を支払う = pay the charge, 家賃を支払う = pay rent).',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'transitive',
      collocations: [
        { ja: '代金[だいきん]を支払[しはら]う', translation: ['membayar biaya barang', 'to pay the bill/price'] },
        { ja: 'カードで支払[しはら]う', translation: ['membayar dengan kartu', 'to pay by card'] },
      ],
      kanjiLinks: [
        { character: '支', meaning: ['topang; bayar', 'support; pay'] },
        { character: '払', meaning: ['bayar', 'pay'] },
      ],
    },
    examples: [
      {
        context: ['Transaksi di toko', 'Store transaction'],
        ja: 'コンビニでスマートフォンを使[つか]って代金[だいきん]を支払[しはら]いました。',
        translation: ['Saya membayar belanjaan di minimarket menggunakan ponsel pintar.', 'I paid for my purchase at the convenience store using my smartphone.'],
      },
      {
        context: ['Sewa apartemen', 'Apartment rent'],
        ja: '毎月[まいつき]二十五日[にじゅうごにち]までに家賃[やちん]を銀行[ぎんこう]から支払[しはら]います。',
        translation: ['Setiap bulan saya membayar uang sewa melalui bank paling lambat tanggal 25.', 'Every month I pay my rent via bank transfer by the 25th.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bentuk て yang benar dari 支払[しはら]う.', 'Choose the correct て-form of 支払[しはら]う.'],
        '支払[しはら]う',
        [
          ['支払[しはら]って', '支払[しはら]って'],
          ['支払[しはら]いて', '支払[しはら]いて'],
          ['支払[しはら]んで', '支払[しはら]んで'],
          ['支払[しはら]て', '支払[しはら]て'],
        ],
        0,
        [
          ['Benar! Verba Gol. 1 berakhiran う berubah menjadi って (支払って).', 'Correct! Group 1 verbs ending in う take って (支払って).'],
          ['いて untuk akhiran く, bukan う.', 'いて is for く endings, not う.'],
          ['んで untuk akhiran む・ぶ・ぬ.', 'んで is for む/ぶ/ぬ endings.'],
          ['Jangan lupa konsonan ganda っ.', 'Don’t drop the double consonant っ.'],
        ],
        { skill: 'form' },
      ),
      bilingualQ(
        ['Anda melunasi tagihan listrik dan air di minimarket. Lengkapi kalimatnya.', 'You pay your electricity and water bills at a convenience store. Complete the sentence.'],
        '近[ちか]くのコンビニで電気[でんき]と水道[すいどう]の料金[りょうきん]を（　）。',
        [
          ['支払[しはら]いました', '支払[しはら]いました'],
          ['比[くら]べました', '比[くら]べました'],
          ['似合[にあ]いました', '似合[にあ]いました'],
          ['売[う]り切[き]れました', '売[う]り切[き]れました'],
        ],
        0,
        [
          ['Tepat! 料金を支払いました berarti membayar tagihan.', 'Spot on! 料金を支払いました means paid the bills.'],
          ['比べました berarti membandingkan.', '比べました means compared.'],
          ['似合いました berarti cocok dipakai.', '似合いました means suited (someone).'],
          ['売り切れました berarti habis terjual.', '売り切れました means sold out.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V192',
    meaning: ['pembayaran di kasir; tagihan; akuntansi', 'checkout; bill; accounting'],
    usage: [
      'Di restoran atau toko, sering dipakai dengan お menjadi お会計 untuk meminta tagihan atau membayar di kasir (お会計をお願いします = minta bon/bayar). Di kantor, berarti bagian akuntansi.',
      'In restaurants and shops, commonly used as お会計 to ask for the check or pay at checkout (お会計をお願いします = check, please). In business, it means accounting.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: 'お会計[かいけい]をお願[ねが]いします', translation: ['permisi, minta tagihannya / bayar', 'check, please'] },
        { ja: '別々[べつべつ]に会計[かいけい]する', translation: ['bayar masing-masing (split bill)', 'to pay separately'] },
      ],
      kanjiLinks: [
        { character: '会', meaning: ['bertemu; gabung', 'meet'] },
        { character: '計', meaning: ['hitung', 'calculate'] },
      ],
    },
    examples: [
      {
        context: ['Di restoran', 'At a restaurant'],
        ja: 'すみません、お会計[かいけい]をお願[ねが]いします。別々[べつべつ]でもいいですか。',
        translation: ['Permisi, kami mau bayar. Boleh bayar masing-masing?', 'Excuse me, check please. Is it okay to pay separately?'],
      },
      {
        context: ['Pekerjaan kantor', 'Office work'],
        ja: '今月[こんげつ]のイベントの会計[かいけい]を担当[たんとう]することになりました。',
        translation: ['Saya ditugaskan mengurus keuangan acara bulan ini.', 'I was put in charge of accounting for this month’s event.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 会計[かいけい].', 'Choose the correct reading for 会計[かいけい].'],
        '会計[かいけい]',
        [
          ['かいけい', 'かいけい'],
          ['あいけい', 'あいけい'],
          ['かいげい', 'かいげい'],
          ['えけい', 'えけい'],
        ],
        0,
        [
          ['Benar! 会計 dibaca かいけい.', 'Correct! 会計 is read かいけい.'],
          ['会 dibaca かい di sini, bukan あい.', '会 is read かい here, not あい.'],
          ['計 dibaca けい tanpa tenten.', '計 is unvoiced けい.'],
          ['Bukan えけい.', 'Not えけい.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Setelah selesai makan bersama teman, Anda memanggil pelayan untuk meminta tagihan. Lengkapi kalimatnya.', 'After finishing a meal with friends, you call the server for the bill. Complete the sentence.'],
        'ごちそうさまでした。すみません、お（　）をお願[ねが]いします。',
        [
          ['会計[かいけい]', '会計[かいけい]'],
          ['包装[ほうそう]', '包装[ほうそう]'],
          ['在庫[ざいこ]', '在庫[ざいこ]'],
          ['返品[へんぴん]', '返品[へんぴん]'],
        ],
        0,
        [
          ['Benar! お会計をお願いします adalah ungkapan sopan meminta bon/tagihan.', 'Correct! お会計をお願いします is the polite way to ask for the check.'],
          ['包装 berarti pembungkusan.', '包装 means wrapping.'],
          ['在庫 berarti stok.', '在庫 means stock.'],
          ['返品 berarti pengembalian barang.', '返品 means returning goods.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V193',
    meaning: ['dompet koin', 'coin purse'],
    usage: [
      'Menyebut dompet kecil khusus untuk menyimpan uang logam (小銭 = uang receh/koin) agar mudah diambil saat naik bus atau membeli di mesin penjual otomatis.',
      'A small pouch specifically for carrying coins (小銭), handy for buses or vending machines.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '小銭入[こぜにい]れから出[だ]す', translation: ['mengeluarkan dari dompet koin', 'to take out of a coin purse'] },
        { ja: '革[かわ]の小銭入[こぜにい]れ', translation: ['dompet koin dari kulit', 'a leather coin purse'] },
      ],
      kanjiLinks: [
        { character: '小', meaning: ['kecil', 'small'] },
        { character: '銭', meaning: ['uang koin', 'coin'] },
        { character: '入', meaning: ['wadah; masuk', 'container; put in'] },
      ],
    },
    examples: [
      {
        context: ['Di mesin minuman', 'At a vending machine'],
        ja: 'ポケットから小銭入[こぜにい]れを出[だ]して、百円玉[ひゃくえんだま]を二枚[にまい]入[い]れました。',
        translation: ['Saya mengeluarkan dompet koin dari saku lalu memasukkan dua keping koin seratus yen.', 'I pulled my coin purse from my pocket and put in two 100-yen coins.'],
      },
      {
        context: ['Membeli oleh-oleh', 'Buying souvenirs'],
        ja: '京都[きょうと]で和柄[わがら]の可愛[かわい]い小銭入[こぜにい]れをお土産[みやげ]に買[か]いました。',
        translation: ['Di Kyoto, saya membeli dompet koin bermotif tradisional Jepang yang lucu sebagai oleh-oleh.', 'In Kyoto, I bought a cute Japanese-patterned coin purse as a souvenir.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 小銭入[こぜにい]れ.', 'Choose the correct reading for 小銭入[こぜにい]れ.'],
        '小銭入[こぜにい]れ',
        [
          ['こぜにいれ', 'こぜにいれ'],
          ['しょうせんいれ', 'しょうせんいれ'],
          ['こせんいれ', 'こせんいれ'],
          ['こぜにゅうれ', 'こぜにゅうれ'],
        ],
        0,
        [
          ['Benar! 小銭入れ dibaca こぜにいれ.', 'Correct! 小銭入れ is read こぜにいれ.'],
          ['小銭 dibaca こぜに, bukan しょうせん.', '小銭 is read こぜに, not しょうせん.'],
          ['銭 mengalami rendaku menjadi ぜに.', '銭 voices to ぜに in 小銭.'],
          ['入れ dibaca いれ.', '入れ is read いれ.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Dompet panjang terasa berat oleh uang logam, jadi Anda memindahkan koin ke wadah terpisah. Lengkapi kalimatnya.', 'Your wallet feels heavy with coins, so you move them into a separate pouch. Complete the sentence.'],
        '財布[さいふ]が重[おも]くなるので、百円玉[ひゃくえんだま]や十円玉[じゅうえんだま]は別[べつ]の（　）に入[い]れています。',
        [
          ['小銭入[こぜにい]れ', '小銭入[こぜにい]れ'],
          ['領収書[りょうしゅうしょ]', '領収書[りょうしゅうしょ]'],
          ['売[う]り場[ば]', '売[う]り場[ば]'],
          ['定価[ていか]', '定価[ていか]'],
        ],
        0,
        [
          ['Benar! 小銭入れ adalah dompet khusus koin.', 'Correct! 小銭入れ is a coin purse.'],
          ['領収書 berarti kuitansi resmi.', '領収書 means formal receipt.'],
          ['売り場 berarti bagian penjualan.', '売り場 means sales department.'],
          ['定価 berarti harga resmi.', '定価 means list price.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V194',
    meaning: ['kantong; tas belanja', 'bag; sack; pouch'],
    usage: [
      'Menyebut kantong plastik, kantong kertas, atau kemasan kantong (レジ袋 = kantong plastik kasir, 紙袋 = kantong kertas, ゴミ袋 = kantong sampah).',
      'Refers to plastic bags, paper bags, or pouches (レジ袋 = plastic shopping bag, 紙袋 = paper bag, ゴミ袋 = trash bag).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: 'レジ袋[ぶくろ]は有料[ゆうりょう]', translation: ['kantong belanja berbayar', 'shopping bags cost extra'] },
        { ja: '紙袋[かみぶくろ]に入[い]れる', translation: ['memasukkan ke kantong kertas', 'to put in a paper bag'] },
      ],
      kanjiLinks: [{ character: '袋', meaning: ['kantong', 'bag; sack'] }],
    },
    examples: [
      {
        context: ['Di kasir supermarket', 'At a supermarket register'],
        ja: 'エコバッグを持[も]っているので、レジの袋[ふくろ]は大丈夫[だいじょうぶ]です。',
        translation: ['Karena saya membawa tas belanja kain, tidak perlu kantong plastik ya.', 'I brought my reusable bag, so I do not need a store bag.'],
      },
      {
        context: ['Membeli hadiah', 'Buying a gift'],
        ja: 'プレゼント用[よう]に、小[ちい]さな紙[かみ]の袋[ふくろ]を一枚[いちまい]つけてもらえますか。',
        translation: ['Untuk kado, bolehkah saya minta satu lembar kantong kertas kecil?', 'Could I have one small paper bag for a gift?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 袋[ふくろ].', 'Choose the correct reading for 袋[ふくろ].'],
        '袋[ふくろ]',
        [
          ['ふくろ', 'ふくろ'],
          ['ぶくろ', 'ぶくろ'],
          ['たい', 'たい'],
          ['はこ', 'はこ'],
        ],
        0,
        [
          ['Benar! Berdiri sendiri 袋 dibaca ふくろ (menjadi ぶくろ dalam gabungan seperti 紙袋).', 'Correct! Standalone 袋 is ふくろ (voicing to ぶくろ in compounds like 紙袋).'],
          ['ぶくろ hanya muncul dalam kata majemuk seperti レジ袋 atau 手袋.', 'ぶくろ only occurs in compounds like レジ袋 or 手袋.'],
          ['たい adalah bacaan on-yomi.', 'たい is the on-yomi.'],
          ['はこ adalah 箱 (kotak).', 'はこ is 箱 (box).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Kasir bertanya apakah Anda membutuhkan kantong belanja plastik. Lengkapi kalimatnya.', 'The cashier asks if you need a shopping bag. Complete the sentence.'],
        'お買[か]い上[あ]げの品[しな]を入[い]れる（　）はご利用[りよう]ですか。',
        [
          ['袋[ふくろ]', '袋[ふくろ]'],
          ['比[ひ]', '比[ひ]'],
          ['在庫[ざいこ]', '在庫[ざいこ]'],
          ['会計[かいけい]', '会計[かいけい]'],
        ],
        0,
        [
          ['Tepat! 品を入れる袋 berarti kantong untuk memasukkan belanjaan.', 'Spot on! 品を入れる袋 means a bag to put the items in.'],
          ['比 berarti rasio/perbandingan.', '比 means ratio.'],
          ['在庫 berarti stok.', '在庫 means stock.'],
          ['会計 berarti pembayaran/kasir.', '会計 means checkout.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V195',
    meaning: ['pembungkusan; kemasan', 'wrapping; packaging'],
    usage: [
      'Menyatakan pembungkusan barang atau hadiah dengan kertas kado/kemasan (ギフト包装 = bungkus kado, 簡易包装 = kemasan sederhana). Dapat menjadi verba する.',
      'Refers to wrapping gifts or packaging merchandise (ギフト包装 = gift wrapping, 簡易包装 = minimal packaging). Functions as a する verb.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: 'プレゼント用[よう]に包装[ほうそう]する', translation: ['membungkus untuk kado', 'to gift-wrap'] },
        { ja: '包装[ほうそう]紙[し]', translation: ['kertas kado / pembungkus', 'wrapping paper'] },
      ],
      kanjiLinks: [
        { character: '包', meaning: ['bungkus', 'wrap'] },
        { character: '装', meaning: ['hias; kemas', 'dress; outfit'] },
      ],
    },
    examples: [
      {
        context: ['Membeli kado', 'Buying a present'],
        ja: '母[はは]の誕生日[たんじょうび]プレゼントなので、きれいに包装[ほうそう]をお願[ねが]いできますか。',
        translation: ['Karena ini kado ulang tahun ibu, bolehkah dibungkus rapi?', 'This is a birthday present for my mother—could you gift-wrap it nicely?'],
      },
      {
        context: ['Ramah lingkungan', 'Eco-friendly shopping'],
        ja: 'ゴミを減[へ]らすため、最近[さいきん]は簡易[かんい]包装[ほうそう]を選[えら]ぶ人[ひと]が増[ふ]えています。',
        translation: ['Untuk mengurangi sampah, belakangan makin banyak orang memilih kemasan sederhana.', 'To reduce waste, more people lately choose minimal packaging.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 包装[ほうそう].', 'Choose the correct reading for 包装[ほうそう].'],
        '包装[ほうそう]',
        [
          ['ほうそう', 'ほうそう'],
          ['ほそう', 'ほそう'],
          ['つつみそう', 'つつみそう'],
          ['ぼうそう', 'ぼうそう'],
        ],
        0,
        [
          ['Benar! 包装 dibaca ほうそう (sama bunyinya dengan 放送 = penyiaran, bedakan dari kanji/konteks).', 'Correct! 包装 is read ほうそう (homophone of 放送 “broadcast”—distinguish by kanji/context).'],
          ['ほそう adalah 舗装 (pengaspalan jalan).', 'ほそう is 舗装 (paving).'],
          ['Memakai on-yomi ほう, bukan kun-yomi つつみ.', 'Uses on-yomi ほう, not kun-yomi つつみ.'],
          ['ぼうそう adalah 暴走 (melaju tak terkendali).', 'ぼうそう is 暴走 (running wild).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda meminta pegawai toko membungkus cangkir teh tersebut sebagai kado. Lengkapi kalimatnya.', 'You ask a clerk to gift-wrap a teacup. Complete the sentence.'],
        '贈[おく]り物[もの]にしたいのですが、ギフト（　）は無料[むりょう]ですか。',
        [
          ['包装[ほうそう]', '包装[ほうそう]'],
          ['返品[へんぴん]', '返品[へんぴん]'],
          ['割引[わりびき]', '割引[わりびき]'],
          ['選択[せんたく]', '選択[せんたく]'],
        ],
        0,
        [
          ['Tepat! ギフト包装 berarti bungkus kado.', 'Correct! ギフト包装 means gift wrapping.'],
          ['返品 berarti pengembalian barang.', '返品 means returning goods.'],
          ['割引 berarti diskon.', '割引 means discount.'],
          ['選択 berarti pilihan.', '選択 means selection.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V196',
    meaning: ['ukuran; besarnya', 'size; dimensions'],
    usage: [
      'Bentuk nomina dari 大きい (dengan akhiran 〜さ) untuk menyatakan ukuran/dimensi benda secara objektif (ちょうどいい大きさ = ukuran yang pas, 大きさを測る = mengukur besarnya).',
      'Noun formed from 大きい + 〜さ to describe physical size objectively (ちょうどいい大きさ = just the right size, 大きさを測る = measure the size).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: 'ちょうどいい大[おお]きさ', translation: ['ukuran yang pas', 'just the right size'] },
        { ja: '大[おお]きさを比[くら]べる', translation: ['membandingkan ukurannya', 'to compare sizes'] },
      ],
      kanjiLinks: [{ character: '大', meaning: ['besar', 'big'] }],
    },
    examples: [
      {
        context: ['Memilih koper', 'Choosing a suitcase'],
        ja: '三泊[さんぱく]四日[よっか]の旅行[りょこう]なら、このくらいの大[おお]きさのスーツケースがちょうどいいですね。',
        translation: ['Untuk perjalanan tiga malam empat hari, koper seukuran ini pas sekali ya.', 'For a three-night, four-day trip, a suitcase of this size is just right.'],
      },
      {
        context: ['Membeli meja', 'Buying a desk'],
        ja: '部屋[へや]に入[はい]るかどうか、買[か]う前[まえ]に机[つくえ]の大[おお]きさを測[はか]っておきました。',
        translation: ['Sebelum membeli, saya mengukur dulu ukuran meja agar tahu muat atau tidak di kamar.', 'Before buying, I measured the size of the desk to see if it fits in the room.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Bagaimana cara membentuk nomina “ukuran” dari kata sifat 大[おお]きい?', 'How is the noun “size” formed from the adjective 大[おお]きい?'],
        '大[おお]きさ',
        [
          ['hilangkan い lalu tambahkan さ → 大[おお]きさ', 'drop い and add さ → 大[おお]きさ'],
          ['tambahkan の → 大[おお]きいの', 'add の → 大[おお]きいの'],
          ['tambahkan く → 大[おお]きく', 'add く → 大[おお]きく'],
          ['tambahkan み → 大[おお]きみ', 'add み → 大[おお]きみ'],
        ],
        0,
        [
          ['Benar! Akhiran 〜さ mengubah kata sifat-い menjadi nomina ukuran/derajat (大きさ, 長さ, 重さ).', 'Correct! Adding 〜さ turns an i-adjective into an objective degree noun (大きさ, 長さ, 重さ).'],
          ['大きいの berarti “yang besar”, bukan konsep “ukuran”.', '大きいの means “the big one”, not “size”.'],
          ['大きく adalah bentuk adverbia (“dengan besar”).', '大きく is the adverbial form.'],
          ['大きさ adalah bentuk baku untuk “ukuran”.', '大きさ is the standard form for “size”.'],
        ],
      ),
      bilingualQ(
        ['Anda menanyakan apakah tas ransel itu punya ukuran yang muat laptop. Lengkapi kalimatnya.', 'You look for a backpack sized to fit a laptop. Complete the sentence.'],
        'ノートパソコンが入[はい]るくらいの（　）のカバンを探[さが]しています。',
        [
          ['大[おお]きさ', '大[おお]きさ'],
          ['値段[ねだん]', '値段[ねだん]'],
          ['半額[はんがく]', '半額[はんがく]'],
          ['会計[かいけい]', '会計[かいけい]'],
        ],
        0,
        [
          ['Tepat! パソコンが入るくらいの大きさ berarti ukuran yang muat laptop.', 'Correct! パソコンが入るくらいの大きさ means a size big enough to fit a laptop.'],
          ['値段 berarti harga.', '値段 means price.'],
          ['半額 berarti setengah harga.', '半額 means half price.'],
          ['会計 berarti tagihan/kasir.', '会計 means checkout.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V197',
    meaning: ['varian warna berbeda (model sama)', 'different color version (same item)'],
    usage: [
      'Sangat sering dipakai saat berbelanja pakaian, sepatu, atau tas untuk menyebut model yang persis sama tetapi berwarna lain (色違いを買う = beli warna lainnya juga, 色違いで見る = melihat warna lain).',
      'Very common when shopping for clothes, shoes, or bags to refer to the exact same design in another color (色違いを買う = buy it in another color too).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '色違[いろちが]いを持[も]っている', translation: ['punya warna lainnya juga', 'to own it in another color'] },
        { ja: '色違[いろちが]いを試着[しちゃく]する', translation: ['mencoba warna yang lain', 'to try on a different color'] },
      ],
      kanjiLinks: [
        { character: '色', meaning: ['warna', 'color'] },
        { character: '違', meaning: ['berbeda', 'differ'] },
      ],
    },
    examples: [
      {
        context: ['Di toko pakaian', 'At a clothing store'],
        ja: 'このシャツはとても着[き]やすかったので、色違[いろちが]いの白[しろ]も買[か]いました。',
        translation: ['Karena kemeja ini sangat nyaman dipakai, saya membeli juga warna lainnya yang putih.', 'This shirt was so comfortable that I bought the white version too.'],
      },
      {
        context: ['Bertanya pada staf', 'Asking a clerk'],
        ja: 'すみません、このスニーカーの色違[いろちが]いはありますか。',
        translation: ['Permisi, apakah sepatu kets ini ada varian warna lainnya?', 'Excuse me, do you have these sneakers in another color?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 色違[いろちが]い.', 'Choose the correct reading for 色違[いろちが]い.'],
        '色違[いろちが]い',
        [
          ['いろちがい', 'いろちがい'],
          ['しきいがい', 'しきいがい'],
          ['いろいがい', 'いろいがい'],
          ['いろじがい', 'いろじがい'],
        ],
        0,
        [
          ['Benar! 色違い dibaca いろちがい.', 'Correct! 色違い is read いろちがい.'],
          ['Memakai bacaan kun いろ + ちがい.', 'Uses kun readings いろ + ちがい.'],
          ['違い dibaca ちがい, bukan いがい.', '違い is read ちがい, not いがい.'],
          ['ち tidak mengalami rendaku di sini.', 'ち does not voice here.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda menyukai model jaket hitam, tetapi ingin melihat versi warna birunya. Lengkapi kalimatnya.', 'You like the cut of a black jacket, but want to see it in blue. Complete the sentence.'],
        '形[かたち]は気に入[きにい]ったんですが、（　）の青[あお]も見[み]せていただけますか。',
        [
          ['色違[いろちが]い', '色違[いろちが]い'],
          ['不良品[ふりょうひん]', '不良品[ふりょうひん]'],
          ['売[う]り切[き]れ', '売[う]り切[き]れ'],
          ['領収書[りょうしゅうしょ]', '領収書[りょうしゅうしょ]'],
        ],
        0,
        [
          ['Tepat! 色違いの青 berarti varian warna birunya.', 'Spot on! 色違いの青 means the blue color variant.'],
          ['不良品 berarti barang cacat.', '不良品 means defective item.'],
          ['売り切れ berarti habis terjual.', '売り切れ means sold out.'],
          ['領収書 berarti kuitansi resmi.', '領収書 means formal receipt.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V198',
    meaning: ['jenis; macam; variasi', 'kind; type; variety'],
    usage: [
      'Menyatakan ragam atau kategori barang, makanan, buku, atau makhluk hidup (種類が多い = banyak macamnya, いろいろな種類 = bermacam-macam jenis).',
      'Indicates varieties or categories of goods, foods, books, or species (種類が多い = wide variety, いろいろな種類 = various kinds).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '種類[しゅるい]が豊富[ほうふ]', translation: ['pilihannya/jenisnya beragam', 'a rich variety'] },
        { ja: '三[さん]種類[しゅるい]から選[えら]ぶ', translation: ['memilih dari tiga jenis', 'to choose from three kinds'] },
      ],
      kanjiLinks: [
        { character: '種', meaning: ['jenis; benih', 'kind; seed'] },
        { character: '類', meaning: ['golongan', 'category; sort'] },
      ],
    },
    examples: [
      {
        context: ['Di toko roti', 'At a bakery'],
        ja: '駅[えき]の近[ちか]くにできたパン屋[や]は、パンの種類[しゅるい]がとても豊富[ほうふ]です。',
        translation: ['Toko roti baru di dekat stasiun punya variasi roti yang sangat beragam.', 'The new bakery near the station has a huge variety of breads.'],
      },
      {
        context: ['Di restoran', 'At a restaurant'],
        ja: 'ランチのスープは、トマトとコーンの二[に]種類[しゅるい]から選[えら]べます。',
        translation: ['Sup makan siangnya bisa dipilih dari dua jenis: tomat atau jagung.', 'For the lunch soup, you can choose from two kinds: tomato or corn.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 種類[しゅるい].', 'Choose the correct reading for 種類[しゅるい].'],
        '種類[しゅるい]',
        [
          ['しゅるい', 'しゅるい'],
          ['しゅうるい', 'しゅうるい'],
          ['たねるい', 'たねるい'],
          ['しゅり', 'しゅり'],
        ],
        0,
        [
          ['Benar! 種類 dibaca しゅるい (vokal pendek しゅ).', 'Correct! 種類 is read しゅるい (short しゅ).'],
          ['種 dibaca しゅ pendek, bukan しゅう.', '種 is short しゅ, not しゅう.'],
          ['Memakai bacaan on-yomi しゅ, bukan たね.', 'Uses on-yomi しゅ, not たね.'],
          ['類 dibaca るい, bukan り.', '類 is read るい, not り.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Kafe ini terkenal karena memiliki lebih dari dua puluh macam teh. Lengkapi kalimatnya.', 'This café is famous for offering over twenty varieties of tea. Complete the sentence.'],
        'このカフェには、二十[にじゅう]（　）以上[いじょう]の紅茶[こうちゃ]がそろっています。',
        [
          ['種類[しゅるい]', '種類[しゅるい]'],
          ['料金[りょうきん]', '料金[りょうきん]'],
          ['半額[はんがく]', '半額[はんがく]'],
          ['包装[ほうそう]', '包装[ほうそう]'],
        ],
        0,
        [
          ['Benar! 二十種類以上 berarti lebih dari dua puluh jenis.', 'Correct! 二十種類以上 means over twenty kinds.'],
          ['料金 berarti tarif.', '料金 means fee.'],
          ['半額 berarti setengah harga.', '半額 means half price.'],
          ['包装 berarti kemasan.', '包装 means wrapping.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V199',
    meaning: ['pilihan; menyeleksi', 'selection; choice; to select'],
    usage: [
      'Menyatakan tindakan memilih dari sejumlah opsi secara sadar atau terstruktur (選択肢 = opsi pilihan, 選択する = memilih/menyeleksi). Lebih formal daripada 選ぶ.',
      'Expresses deliberately selecting from structured options (選択肢 = choices/options, 選択する = select). More formal than 選ぶ.',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: '選択[せんたく]肢[し]から選[えら]ぶ', translation: ['memilih dari opsi yang tersedia', 'to pick from the options'] },
        { ja: '正[ただ]しい選択[せんたく]', translation: ['pilihan yang tepat', 'the right choice'] },
      ],
      trap: {
        wrong: ['洗濯[せんたく]をしてください (maksudnya “silakan pilih”)', '洗濯[せんたく]をしてください (meaning “please choose”)'],
        right: ['選択[せんたく]してください', '選択[せんたく]してください'],
        note: [
          '選択[せんたく] (memilih) dan 洗濯[せんたく] (mencuci baju) memiliki bunyi yang persis sama! Perhatikan kanjinya saat menulis.',
          '選択[せんたく] (selection) and 洗濯[せんたく] (laundry) are exact homophones! Double-check the kanji when writing.',
        ],
      },
      kanjiLinks: [
        { character: '選', meaning: ['pilih', 'choose'] },
        { character: '択', meaning: ['seleksi', 'select'] },
      ],
    },
    examples: [
      {
        context: ['Belanja online', 'Online shopping'],
        ja: '配送[はいそう]の日時[にちじ]を画面[がめん]から選択[せんたく]して、次[つぎ]のボタンを押[お]してください。',
        translation: ['Silakan pilih tanggal dan jam pengiriman dari layar, lalu tekan tombol berikutnya.', 'Select a delivery date and time on the screen, then press the next button.'],
      },
      {
        context: ['Keputusan hidup', 'Life decision'],
        ja: 'あの時[とき]留学[りゅうがく]を決[き]めたのは、私[わたし]にとって最良[さいりょう]の選択[せんたく]でした。',
        translation: ['Memutuskan studi ke luar negeri waktu itu adalah pilihan terbaik bagi saya.', 'Deciding to study abroad back then was the best choice for me.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Kanji mana yang berarti “pilihan / seleksi” (bukan mencuci baju)?', 'Which kanji pair means “selection / choice” (not laundry)?'],
        'せんたく',
        [
          ['選択[せんたく]', '選択[せんたく]'],
          ['洗濯[せんたく]', '洗濯[せんたく]'],
          ['専択[せんたく]', '専択[せんたく]'],
          ['先択[せんたく]', '先択[せんたく]'],
        ],
        0,
        [
          ['Benar! 選択 memakai kanji 選 (memilih) + 択 (seleksi).', 'Correct! 選択 combines 選 (choose) + 択 (select).'],
          ['洗濯 adalah mencuci pakaian (laundry).', '洗濯 means doing laundry.'],
          ['専 berarti “khusus/spesialis”, bukan kombinasi kata baku untuk “memilih”.', '専 means “specialized” and does not form a real compound with 択.'],
          ['先 berarti “duluan/depan”, tidak berpasangan dengan 択.', '先 means “ahead/previous” and is not paired with 択.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Pada mesin tiket otomatis, pengguna diminta memilih bahasa tampilan terlebih dahulu. Lengkapi kalimatnya.', 'On a ticket machine, users are asked to select their display language first. Complete the sentence.'],
        '最初[さいしょ]に、ご希望[きぼう]の言語[げんご]を画面[がめん]で（　）してください。',
        [
          ['選択[せんたく]', '選択[せんたく]'],
          ['返品[へんぴん]', '返品[へんぴん]'],
          ['包装[ほうそう]', '包装[ほうそう]'],
          ['値引[ねび]き', '値引[ねび]き'],
        ],
        0,
        [
          ['Tepat! 言語を選択してください berarti silakan pilih bahasa.', 'Correct! 言語を選択してください means please select a language.'],
          ['返品 berarti pengembalian barang.', '返品 means return of goods.'],
          ['包装 berarti pembungkusan.', '包装 means wrapping.'],
          ['値引き berarti potongan harga.', '値引き means markdown.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V200',
    meaning: ['membandingkan', 'to compare'],
    usage: [
      'Menimbang persamaan atau perbedaan dua hal atau lebih (AとBを比べる = membandingkan A dan B, Aに比べて = dibandingkan dengan A). Sangat sering muncul dalam pola perbandingan N4.',
      'Used to weigh similarities or differences between two or more things (AとBを比べる = compare A and B, Aに比べて = compared to A). Essential for N4 comparisons.',
    ],
    guide: {
      pos: 'verb-2',
      transitivity: 'transitive',
      collocations: [
        { ja: '値段[ねだん]を比[くら]べる', translation: ['membandingkan harga', 'to compare prices'] },
        { ja: '去年[きょねん]と比[くら]べて', translation: ['dibandingkan dengan tahun lalu', 'compared with last year'] },
      ],
      kanjiLinks: [{ character: '比', meaning: ['banding', 'compare'] }],
    },
    examples: [
      {
        context: ['Memilih ponsel', 'Choosing a phone'],
        ja: '三[みっ]つの店[みせ]の値段[ねだん]とサービスを比[くら]べてから、一番[いちばん]いいところを選[えら]びました。',
        translation: ['Setelah membandingkan harga dan layanan tiga toko, saya memilih yang terbaik.', 'After comparing prices and service across three stores, I chose the best one.'],
      },
      {
        context: ['Cuaca tahun ini', 'This year’s weather'],
        ja: '去年[きょねん]と比[くら]べて、今年[ことし]の冬[ふゆ]はずいぶん暖[あたた]かいですね。',
        translation: ['Dibandingkan tahun lalu, musim dingin tahun ini terasa jauh lebih hangat ya.', 'Compared with last year, this winter is much warmer.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 比[くら]べる.', 'Choose the correct reading for 比[くら]べる.'],
        '比[くら]べる',
        [
          ['くらべる', 'くらべる'],
          ['ひべる', 'ひべる'],
          ['ならべる', 'ならべる'],
          ['しらべる', 'しらべる'],
        ],
        0,
        [
          ['Benar! 比べる dibaca くらべる.', 'Correct! 比べる is read くらべる.'],
          ['ひ adalah bacaan on-yomi seperti pada 比較.', 'ひ is the on-yomi used in 比較.'],
          ['ならべる adalah 並べる (menyusun berjajar).', 'ならべる is 並べる (line up).'],
          ['しらべる adalah 調べる (memeriksa/meneliti).', 'しらべる is 調べる (investigate/look up).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda membandingkan bobot dua mantel sebelum memutuskan mana yang dibeli. Lengkapi kalimatnya.', 'You compare the weight of two coats before deciding which to buy. Complete the sentence.'],
        'どちらのコートが軽[かる]いか、両方[りょうほう]を持[も]って（　）みました。',
        [
          ['比[くら]べて', '比[くら]べて'],
          ['支払[しはら]って', '支払[しはら]って'],
          ['似合[にあ]って', '似合[にあ]って'],
          ['合[あ]って', '合[あ]って'],
        ],
        0,
        [
          ['Tepat! 両方を持って比べてみました berarti saya pegang keduanya untuk membandingkan.', 'Spot on! 両方を持って比べてみました means I held both to compare them.'],
          ['支払って berarti membayar.', '支払って means paying.'],
          ['似合って berarti cocok dipakai.', '似合って means suiting someone.'],
          ['合って berarti pas/sesuai.', '合って means fitting/matching.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V201',
    meaning: ['rasio; perbandingan angka', 'ratio; proportion'],
    usage: [
      'Menyatakan perbandingan dua besaran dalam matematika, resep, atau statistik (男女比 = rasio pria-wanita, 前年比 = perbandingan terhadap tahun sebelumnya).',
      'Expresses a numerical proportion in math, recipes, or statistics (男女比 = gender ratio, 前年比 = year-on-year comparison).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '前年[ぜんねん]比[ひ]', translation: ['perbandingan dengan tahun lalu', 'year-on-year comparison'] },
        { ja: '二[に]対[たい]一[いち]の比[ひ]', translation: ['rasio dua banding satu', 'a two-to-one ratio'] },
      ],
      kanjiLinks: [{ character: '比', meaning: ['banding; rasio', 'compare; ratio'] }],
    },
    examples: [
      {
        context: ['Resep masakan', 'Cooking recipe'],
        ja: 'このタレは、醤油[しょうゆ]とみりんを一[いち]対[たい]一[いち]の比[ひ]で混[ま]ぜて作[つく]ります。',
        translation: ['Saus ini dibuat dengan mencampur kecap asin dan mirin dengan rasio satu banding satu.', 'This sauce is made by mixing soy sauce and mirin in a one-to-one ratio.'],
      },
      {
        context: ['Laporan penjualan', 'Sales report'],
        ja: '今月[こんげつ]の売[う]り上[あ]げは、前年[ぜんねん]比[ひ]で十[じゅう]パーセント増[ふ]えました。',
        translation: ['Penjualan bulan ini meningkat sepuluh persen dibandingkan tahun lalu.', 'This month’s sales rose 10% year-on-year.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa arti dari 比[ひ] dalam istilah 前年[ぜんねん]比[ひ] atau 2対1の比[ひ]?', 'What does 比[ひ] mean in 前年[ぜんねん]比[ひ] or 2対1の比[ひ]?'],
        '比[ひ]',
        [
          ['rasio / perbandingan', 'ratio / proportion'],
          ['biaya / tarif', 'fee / expense'],
          ['hari / tanggal', 'day / date'],
          ['api / panas', 'fire / heat'],
        ],
        0,
        [
          ['Benar! 比 menyatakan rasio atau perbandingan angka.', 'Correct! 比 indicates a ratio or numerical comparison.'],
          ['Biaya adalah 費 (sama bunyi ひ, beda kanji).', 'Expense is 費 (homophone ひ, different kanji).'],
          ['Hari adalah 日.', 'Day is 日.'],
          ['Api adalah 火.', 'Fire is 火.'],
        ],
      ),
      bilingualQ(
        ['Untuk membuat nasi hangat yang pulen, perhatikan rasio air dan beras. Lengkapi kalimatnya.', 'To cook fluffy rice, pay attention to the ratio of water to rice. Complete the sentence.'],
        'おいしく炊[た]くには、米[こめ]と水[みず]の（　）を正[ただ]しく量[はか]ることが大切[たいせつ]です。',
        [
          ['比[ひ]', '比[ひ]'],
          ['袋[ふくろ]', '袋[ふくろ]'],
          ['定価[ていか]', '定価[ていか]'],
          ['お釣[つ]り', 'お釣[つ]り'],
        ],
        0,
        [
          ['Tepat! 米と水の比 berarti perbandingan (rasio) beras dan air.', 'Correct! 米と水の比 means the ratio of rice to water.'],
          ['袋 berarti kantong.', '袋 means bag.'],
          ['定価 berarti harga resmi.', '定価 means list price.'],
          ['お釣り berarti kembalian.', 'お釣り means change.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V202',
    meaning: ['setengah harga (diskon 50%)', 'half price (50% off)'],
    usage: [
      'Menyatakan potongan harga tepat 50% dari harga normal (半額セール = obral setengah harga, 半額になる = menjadi setengah harga).',
      'Indicates exactly 50% off the regular price (半額セール = half-price sale, 半額になる = become half price).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '半額[はんがく]になる', translation: ['menjadi setengah harga', 'to become half price'] },
        { ja: '半額[はんがく]セール', translation: ['obral setengah harga', 'half-price sale'] },
      ],
      kanjiLinks: [
        { character: '半', meaning: ['setengah', 'half'] },
        { character: '額', meaning: ['jumlah nominal', 'amount; sum'] },
      ],
    },
    examples: [
      {
        context: ['Di supermarket malam', 'Supermarket at night'],
        ja: '閉店[へいてん]前[まえ]に行[い]ったら、お弁当[べんとう]が全部[ぜんぶ]半額[はんがく]になっていました。',
        translation: ['Saat pergi sebelum tutup toko, semua bento sudah jadi setengah harga.', 'When I went just before closing, all the bento boxes were half price.'],
      },
      {
        context: ['Tiket anak-anak', 'Child fare'],
        ja: '小学生[しょうがくせい]の運賃[うんちん]は、大人[おとな]の半額[はんがく]です。',
        translation: ['Tarif anak SD adalah setengah dari harga dewasa.', 'The fare for elementary-school children is half the adult price.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 半額[はんがく].', 'Choose the correct reading for 半額[はんがく].'],
        '半額[はんがく]',
        [
          ['はんがく', 'はんがく'],
          ['はんかく', 'はんかく'],
          ['はんひたい', 'はんひたい'],
          ['ばんがく', 'ばんがく'],
        ],
        0,
        [
          ['Benar! 半額 dibaca はんがく.', 'Correct! 半額 is read はんがく.'],
          ['額 untuk nominal uang dibaca がく (bersuara), bukan かく.', '額 for monetary amounts is read がく, not かく.'],
          ['ひたい adalah arti “dahi”.', 'ひたい means forehead.'],
          ['半 dibaca はん, bukan ばん.', '半 is read はん, not ばん.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Sepatu seharga 10.000 yen sedang dijual 5.000 yen. Lengkapi kalimatnya.', 'A 10,000-yen pair of shoes is on sale for 5,000 yen. Complete the sentence.'],
        '一万円[いちまんえん]の靴[くつ]が五千円[ごせんえん]、つまり（　）で買[か]えました。',
        [
          ['半額[はんがく]', '半額[はんがく]'],
          ['定価[ていか]', '定価[ていか]'],
          ['現金[げんきん]', '現金[げんきん]'],
          ['在庫[ざいこ]', '在庫[ざいこ]'],
        ],
        0,
        [
          ['Tepat! 五千円 dari 一万円 adalah 半額 (setengah harga).', 'Spot on! 5,000 yen off 10,000 yen is 半額 (half price).'],
          ['定価 berarti harga penuh/resmi.', '定価 means full list price.'],
          ['現金 berarti uang tunai.', '現金 means cash.'],
          ['在庫 berarti stok.', '在庫 means stock.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V203',
    meaning: ['habis terjual', 'sold out'],
    usage: [
      'Bentuk nomina dari 売り切れる yang sering terpampang pada papan toko atau halaman belanja online (売り切れ中 = sedang habis, 売り切れ御免 = mohon maaf bila habis).',
      'The noun form of 売り切れる, frequently displayed on shop signs and online store listings (売り切れ中 = currently sold out).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '売[う]り切[き]れになる', translation: ['menjadi habis terjual', 'to sell out'] },
        { ja: '人気[にんき]のため売[う]り切[き]れ', translation: ['habis karena laris', 'sold out due to popularity'] },
      ],
      kanjiLinks: [
        { character: '売', meaning: ['jual', 'sell'] },
        { character: '切', meaning: ['habis; putus', 'run out; cut'] },
      ],
    },
    examples: [
      {
        context: ['Konser musik', 'Music concert'],
        ja: '人気[にんき]バンドのチケットは、発売[はつばい]から五分[ごふん]で売[う]り切[き]れになりました。',
        translation: ['Tiket band populer itu habis terjual dalam lima menit sejak dirilis.', 'Tickets for the popular band sold out within five minutes of going on sale.'],
      },
      {
        context: ['Di kedai kue', 'At a pastry shop'],
        ja: '夕方[ゆうがた]に行[い]ったら、お目当[めあ]てのいちごケーキはもう売[う]り切[き]れでした。',
        translation: ['Saat saya datang sore hari, kue stroberi incaran saya sudah habis terjual.', 'When I got there in the evening, the strawberry cake I wanted was already sold out.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 売[う]り切[き]れ.', 'Choose the correct reading for 売[う]り切[き]れ.'],
        '売[う]り切[き]れ',
        [
          ['うりきれ', 'うりきれ'],
          ['うりぎれ', 'うりぎれ'],
          ['ばいせつ', 'ばいせつ'],
          ['うりきり', 'うりきり'],
        ],
        0,
        [
          ['Benar! 売り切れ dibaca うりきれ.', 'Correct! 売り切れ is read うりきれ.'],
          ['Tidak mengalami rendaku menjadi ぎれ.', 'Does not voice to ぎれ.'],
          ['Memakai bacaan kun うり + きれ.', 'Uses kun readings うり + きれ.'],
          ['売り切れ berakhir dengan れ (dari 切れる), bukan り.', '売り切れ ends in れ (from 切れる), not り.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Minuman edisi terbatas di mesin penjual otomatis sudah berlabel lampu merah “habis”. Lengkapi kalimatnya.', 'A limited-edition drink in a vending machine has the red “sold out” light on. Complete the sentence.'],
        '限定[げんてい]のコーヒーを買[か]おうと思[おも]いましたが、（　）のランプがついていました。',
        [
          ['売[う]り切[き]れ', '売[う]り切[き]れ'],
          ['お釣[つ]り', 'お釣[つ]り'],
          ['包装[ほうそう]', '包装[ほうそう]'],
          ['お得[とく]', 'お得[とく]'],
        ],
        0,
        [
          ['Benar! 売り切れのランプ adalah lampu penanda habis terjual.', 'Correct! 売り切れのランプ means the sold-out indicator light.'],
          ['お釣り berarti uang kembalian.', 'お釣り means change.'],
          ['包装 berarti kemasan.', '包装 means wrapping.'],
          ['お得 berarti untung/hemat.', 'お得 means good value.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V204',
    meaning: ['stok; persediaan barang', 'stock; inventory'],
    usage: [
      'Menyatakan ketersediaan barang di gudang atau toko (在庫がある = stok tersedia, 在庫切れ = kehabisan stok, 在庫を確認する = mengecek stok).',
      'Indicates merchandise currently on hand in a store or warehouse (在庫がある = in stock, 在庫切れ = out of stock, 在庫を確認する = check inventory).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '在庫[ざいこ]を確認[かくにん]する', translation: ['mengecek ketersediaan stok', 'to check stock'] },
        { ja: '在庫[ざいこ]切[ぎ]れ', translation: ['kehabisan stok', 'out of stock'] },
      ],
      kanjiLinks: [
        { character: '在', meaning: ['ada', 'exist'] },
        { character: '庫', meaning: ['gudang', 'warehouse; storehouse'] },
      ],
    },
    examples: [
      {
        context: ['Di toko sepatu', 'At a shoe store'],
        ja: '店頭[てんとう]に並[なら]んでいないサイズでも、裏[うら]に在庫[ざいこ]があるか調[しら]べてみますね。',
        translation: ['Walaupun ukurannya tidak dipajang di rak depan, saya cek dulu ya apakah ada stok di gudang.', 'Even if the size is not on display, let me check if we have it in stock in the back.'],
      },
      {
        context: ['Toko daring', 'Online store'],
        ja: '今[いま]は在庫[ざいこ]が切[き]れていますが、来週[らいしゅう]の水曜日[すいようび]に入荷[にゅうか]する予定[よてい]です。',
        translation: ['Saat ini stoknya sedang kosong, tetapi dijadwalkan masuk lagi hari Rabu depan.', 'It is currently out of stock, but a new shipment is scheduled for next Wednesday.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 在庫[ざいこ].', 'Choose the correct reading for 在庫[ざいこ].'],
        '在庫[ざいこ]',
        [
          ['ざいこ', 'ざいこ'],
          ['さいこ', 'さいこ'],
          ['ざいぐ', 'ざいぐ'],
          ['ありくら', 'ありくら'],
        ],
        0,
        [
          ['Benar! 在庫 dibaca ざいこ.', 'Correct! 在庫 is read ざいこ.'],
          ['在 dibaca ざい (bersuara), bukan さい.', '在 is voiced ざい, not さい.'],
          ['庫 dibaca こ, bukan ぐ.', '庫 is read こ, not ぐ.'],
          ['Memakai bacaan on-yomi ざいこ.', 'Uses the on-yomi ざいこ.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda menanyakan kepada staf apakah ukuran M masih ada persediaannya. Lengkapi kalimatnya.', 'You ask a store clerk if size M is still in stock. Complete the sentence.'],
        'すみません、このジャケットのＭサイズはまだ（　）がありますか。',
        [
          ['在庫[ざいこ]', '在庫[ざいこ]'],
          ['領収書[りょうしゅうしょ]', '領収書[りょうしゅうしょ]'],
          ['料金[りょうきん]', '料金[りょうきん]'],
          ['比[ひ]', '比[ひ]'],
        ],
        0,
        [
          ['Tepat! 在庫がありますか berarti apakah stoknya masih ada.', 'Spot on! 在庫がありますか means do you still have it in stock?'],
          ['領収書 berarti kuitansi resmi.', '領収書 means formal receipt.'],
          ['料金 berarti tarif.', '料金 means fee.'],
          ['比 berarti rasio.', '比 means ratio.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V205',
    meaning: ['menukar; pertukaran', 'exchange; to swap/replace'],
    usage: [
      'Menyatakan mengganti satu barang dengan barang lain (seperti menukar ukuran, baterai, atau kartu nama: サイズを交換する = menukar ukuran, 連絡先を交換する = bertukar kontak). Dapat menjadi verba する.',
      'Used for swapping one item for another (size exchange, battery replacement, exchanging contacts: サイズを交換する, 連絡先を交換する). Functions as a する verb.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: 'サイズを交換[こうかん]する', translation: ['menukar ukuran', 'to exchange a size'] },
        { ja: '連絡先[れんらくさき]を交換[こうかん]する', translation: ['bertukar kontak', 'to exchange contact info'] },
      ],
      kanjiLinks: [
        { character: '交', meaning: ['saling; silang', 'mingle; cross'] },
        { character: '換', meaning: ['tukar', 'exchange'] },
      ],
    },
    examples: [
      {
        context: ['Di toko pakaian', 'At a clothing shop'],
        ja: '家[いえ]で着[き]てみたら少[すこ]し小[ちい]さかったので、Ｌサイズに交換[こうかん]してもらいました。',
        translation: ['Saat dicoba di rumah ternyata agak kekecilan, jadi saya minta ditukar ke ukuran L.', 'When I tried it on at home it was a bit small, so I had it exchanged for a size L.'],
      },
      {
        context: ['Perawatan barang', 'Maintenance'],
        ja: '時計[とけい]が止[と]まってしまったので、新[あたら]しい電池[でんち]に交換[こうかん]しました。',
        translation: ['Karena jamnya berhenti, saya menggantinya dengan baterai baru.', 'My watch stopped, so I replaced the battery with a new one.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 交換[こうかん].', 'Choose the correct reading for 交換[こうかん].'],
        '交換[こうかん]',
        [
          ['こうかん', 'こうかん'],
          ['こかん', 'こかん'],
          ['きょうかん', 'きょうかん'],
          ['こうかえ', 'こうかえ'],
        ],
        0,
        [
          ['Benar! 交換 dibaca こうかん.', 'Correct! 交換 is read こうかん.'],
          ['交 memakai vokal panjang こう.', '交 has a long vowel こう.'],
          ['きょうかん adalah 共感 (empati).', 'きょうかん is 共感 (empathy).'],
          ['換 dibaca かん, bukan かえ.', '換 is read かん, not かえ.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Barang yang datang berbeda warna dari pesanan sehingga Anda meminta ditukar. Lengkapi kalimatnya.', 'The item arrived in the wrong color, so you ask to exchange it. Complete the sentence.'],
        '注文[ちゅうもん]と違[ちが]う色[いろ]が届[とど]いたので、正[ただ]しい色[いろ]に（　）していただけますか。',
        [
          ['交換[こうかん]', '交換[こうかん]'],
          ['会計[かいけい]', '会計[かいけい]'],
          ['包装[ほうそう]', '包装[ほうそう]'],
          ['割引[わりびき]', '割引[わりびき]'],
        ],
        0,
        [
          ['Benar! 正しい色に交換する berarti menukar dengan warna yang benar.', 'Correct! 正しい色に交換する means exchange it for the right color.'],
          ['会計 berarti pembayaran di kasir.', '会計 means checkout.'],
          ['包装 berarti pembungkusan.', '包装 means wrapping.'],
          ['割引 berarti diskon.', '割引 means discount.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V206',
    meaning: ['pengembalian barang (retur)', 'return of goods; to return a purchase'],
    usage: [
      'Menyatakan pengembalian barang yang telah dibeli ke toko/penjual untuk meminta pengembalian dana (返品する = meretur barang, 返品不可 = tidak bisa diretur). Dapat menjadi verba する.',
      'Refers to returning purchased merchandise to the seller for a refund (返品する = return an item, 返品不可 = non-returnable). Works as a する verb.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '商品[しょうひん]を返品[へんぴん]する', translation: ['mengembalikan (retur) produk', 'to return a product'] },
        { ja: '返品[へんぴん]不可[ふか]', translation: ['tidak dapat dikembalikan', 'no returns'] },
      ],
      nuance: [
        {
          compareTerm: '交換',
          compareReading: 'こうかん',
          diff: [
            '返品[へんぴん] mengembalikan barang dan membatalkan pembelian (uang kembali), sedangkan 交換[こうかん] menukar barang tersebut dengan ukuran/warna/unit pengganti.',
            '返品[へんぴん] returns the item for a refund, whereas 交換[こうかん] swaps it for another size, color, or replacement unit.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '返', meaning: ['kembali', 'return'] },
        { character: '品', meaning: ['barang', 'goods'] },
      ],
    },
    examples: [
      {
        context: ['Kebijakan toko', 'Store policy'],
        ja: 'セール品[ひん]は、不良品[ふりょうひん]を除[のぞ]いて返品[へんぴん]できませんのでご了承ください。',
        translation: ['Mohon dimaklumi bahwa barang obral tidak dapat dikembalikan kecuali barang cacat.', 'Please note that sale items cannot be returned unless defective.'],
      },
      {
        context: ['Belanja online', 'Online shopping'],
        ja: '届[とど]いた靴[くつ]のサイズが合[あ]わず、在庫[ざいこ]もなかったので返品[へんぴん]することにしました。',
        translation: ['Sepatu yang datang ukurannya tidak pas dan stok lain tidak ada, jadi saya memutuskan mereturnya.', 'The shoes did not fit and other sizes were out of stock, so I decided to return them.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 返品[へんぴん].', 'Choose the correct reading for 返品[へんぴん].'],
        '返品[へんぴん]',
        [
          ['へんぴん', 'へんぴん'],
          ['へんひん', 'へんひん'],
          ['かえしな', 'かえしな'],
          ['ばんぴん', 'ばんぴん'],
        ],
        0,
        [
          ['Benar! 返品 dibaca へんぴん (品 menjadi ぴん setelah ん).', 'Correct! 返品 is read へんぴん (品 becomes ぴん after ん).'],
          ['Setelah ん, ひん berubah menjadi ぴん.', 'After ん, ひん becomes ぴん.'],
          ['Memakai bacaan on-yomi へんぴん.', 'Uses on-yomi へんぴん.'],
          ['返 dibaca へん, bukan ばん.', '返 is read へん, not ばん.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Pada struk tertulis bahwa barang yang sudah dibuka segelnya tidak bisa diretur. Lengkapi kalimatnya.', 'The receipt states that opened items cannot be returned. Complete the sentence.'],
        '一度[いちど]開封[かいふう]した商品[しょうひん]は（　）をお断[ことわ]りしております。',
        [
          ['返品[へんぴん]', '返品[へんぴん]'],
          ['定価[ていか]', '定価[ていか]'],
          ['半額[はんがく]', '半額[はんがく]'],
          ['お釣[つ]り', 'お釣[つ]り'],
        ],
        0,
        [
          ['Tepat! 返品をお断りしております berarti tidak menerima pengembalian barang.', 'Spot on! 返品をお断りしております means we cannot accept returns.'],
          ['定価 berarti harga resmi.', '定価 means list price.'],
          ['半額 berarti setengah harga.', '半額 means half price.'],
          ['お釣り berarti uang kembalian.', 'お釣り means change.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V207',
    meaning: ['barang cacat; produk rusak dari pabrik', 'defective item; faulty product'],
    usage: [
      'Menyebut barang yang mengalami kerusakan, kecacatan produksi, atau tidak berfungsi semestinya sejak dibeli (不良品を交換する = menukar barang cacat).',
      'Refers to merchandise with manufacturing defects or faults out of the box (不良品を交換する = replace a defective item).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '不良品[ふりょうひん]が届[とど]く', translation: ['menerima barang cacat', 'to receive a defective item'] },
        { ja: '不良品[ふりょうひん]を取[と]り替[か]える', translation: ['mengganti barang yang cacat', 'to replace a faulty product'] },
      ],
      kanjiLinks: [
        { character: '不', meaning: ['tidak', 'not'] },
        { character: '良', meaning: ['baik', 'good'] },
        { character: '品', meaning: ['barang', 'goods'] },
      ],
    },
    examples: [
      {
        context: ['Layanan pelanggan', 'Customer service'],
        ja: '買[か]ったばかりのイヤホンから音[おと]が出[で]ないので、不良品[ふりょうひん]かもしれません。',
        translation: ['Earphone yang baru saya beli tidak mengeluarkan suara, mungkin ini barang cacat.', 'No sound comes out of the earphones I just bought—they might be defective.'],
      },
      {
        context: ['Kontrol kualitas', 'Quality control'],
        ja: '工場[こうじょう]では、出荷[しゅっか]する前[まえ]に不良品[ふりょうひん]が混[ま]ざっていないか検査[けんさ]します。',
        translation: ['Di pabrik, dilakukan pemeriksaan sebelum pengiriman agar tidak ada barang cacat yang tercampur.', 'At the factory, products are inspected before shipping to make sure no defective items slip through.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 不良品[ふりょうひん].', 'Choose the correct reading for 不良品[ふりょうひん].'],
        '不良品[ふりょうひん]',
        [
          ['ふりょうひん', 'ふりょうひん'],
          ['ぶりょうひん', 'ぶりょうひん'],
          ['ふりょひん', 'ふりょひん'],
          ['ふいいしな', 'ふいいしな'],
        ],
        0,
        [
          ['Benar! 不良品 dibaca ふりょうひん.', 'Correct! 不良品 is read ふりょうひん.'],
          ['不 dibaca ふ di sini, bukan ぶ.', '不 is read ふ here, not ぶ.'],
          ['良 memakai vokal panjang りょう.', '良 has a long vowel りょう.'],
          ['Memakai bacaan on-yomi ふりょうひん.', 'Uses on-yomi ふりょうひん.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Kancing jaket baru lepas sejak pertama kali dibuka dari kemasan. Anda melaporkannya sebagai barang cacat. Lengkapi kalimatnya.', 'A button fell off a brand-new jacket straight out of the package. You report it as defective. Complete the sentence.'],
        '万一[まんいち]（　）だった場合[ばあい]は、送料[そうりょう]無料[むりょう]で新[あたら]しい商品[しょうひん]と交換[こうかん]いたします。',
        [
          ['不良品[ふりょうひん]', '不良品[ふりょうひん]'],
          ['品物[しなもの]', '品物[しなもの]'],
          ['定価[ていか]', '定価[ていか]'],
          ['種類[しゅるい]', '種類[しゅるい]'],
        ],
        0,
        [
          ['Tepat! 不良品だった場合は berarti apabila ternyata barang cacat.', 'Spot on! 不良品だった場合は means if the item turns out to be defective.'],
          ['品物 terlalu umum, tidak berarti “cacat”.', '品物 just means general goods, not defective.'],
          ['定価 berarti harga resmi.', '定価 means list price.'],
          ['種類 berarti jenis.', '種類 means variety.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V208',
    meaning: ['cocok dipakai; serasi (untuk seseorang)', 'to suit; to look good on (someone)'],
    usage: [
      'Menyatakan pakaian, warna, gaya rambut, atau aksesori terlihat serasi dan bagus pada seseorang (赤いコートがよく似合う = mantel merah sangat cocok untukmu). Hal yang cocok memakai partikel が.',
      'Expresses that clothes, colors, hairstyles, or accessories look flattering on a person (赤いコートがよく似合う = a red coat looks great on you). Takes が for the item.',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'intransitive',
      collocations: [
        { ja: 'よく似合[にあ]っている', translation: ['sangat cocok dipakai', 'looks really good on someone'] },
        { ja: '髪型[かみがた]が似合[にあ]う', translation: ['gaya rambutnya cocok', 'the hairstyle suits someone'] },
      ],
      nuance: [
        {
          compareTerm: '合う',
          compareReading: 'あう',
          diff: [
            '似合[にあ]う menilai kecocokan estetika/penampilan pada seseorang (bagus dilihat), sedangkan 合[あ]う menilai kecocokan ukuran, jadwal, selera, atau kesesuaian teknis.',
            '似合[にあ]う judges aesthetic flattery on a person (looks great), while 合[あ]う covers size fit, schedules, taste, or factual match.',
          ],
        },
      ],
      trap: {
        wrong: ['その帽子[ぼうし]を似合[にあ]いますよ', 'その帽子[ぼうし]を似合[にあ]いますよ'],
        right: ['その帽子[ぼうし]、とても似合[にあ]いますよ', 'その帽子[ぼうし]、とても似合[にあ]いますよ'],
        note: [
          '似合[にあ]う adalah verba intransitif, jadi barang yang cocok ditandai dengan が atau は (bukan を), dan orangnya dengan に.',
          '似合[にあ]う is intransitive, so the flattering item takes が or は (never を), and the person takes に.',
        ],
      },
      kanjiLinks: [
        { character: '似', meaning: ['mirip; cocok', 'resemble'] },
        { character: '合', meaning: ['cocok; gabung', 'fit; match'] },
      ],
    },
    examples: [
      {
        context: ['Memuji teman', 'Complimenting a friend'],
        ja: '髪[かみ]を短[みじか]く切[き]ったんですね。とてもよく似合[にあ]っていますよ。',
        translation: ['Wah, rambutmu dipotong pendek ya. Cocok sekali lho!', 'You cut your hair short! It really suits you.'],
      },
      {
        context: ['Mencoba kacamata', 'Trying on glasses'],
        ja: '丸[まる]いめがねより、四角[しかく]いフレームの方[ほう]があなたに似合[にあ]うと思[おも]います。',
        translation: ['Menurut saya, bingkai kotak lebih cocok untukmu daripada kacamata bulat.', 'I think square frames suit you better than round glasses.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 似合[にあ]う.', 'Choose the correct reading for 似合[にあ]う.'],
        '似合[にあ]う',
        [
          ['にあう', 'にあう'],
          ['じあう', 'じあう'],
          ['いあう', 'いあう'],
          ['にがう', 'にがう'],
        ],
        0,
        [
          ['Benar! 似合う dibaca にあう.', 'Correct! 似合う is read にあう.'],
          ['似 memakai kun-yomi に (dari 似る).', '似 uses the kun reading に (from 似る).'],
          ['Bukan いあう.', 'Not いあう.'],
          ['合 dibaca あう, bukan がう.', '合 is read あう, not がう.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Teman Anda mencoba gaun biru dan terlihat sangat anggun. Anda ingin memujinya. Lengkapi kalimatnya.', 'Your friend tries on a blue dress and looks lovely. You compliment her. Complete the sentence.'],
        'その青[あお]いワンピース、リナさんによく（　）いますね！',
        [
          ['似合[にあ]って', '似合[にあ]って'],
          ['支払[しはら]って', '支払[しはら]って'],
          ['比[くら]べて', '比[くら]べて'],
          ['選択[せんたく]して', '選択[せんたく]して'],
        ],
        0,
        [
          ['Tepat! よく似合っていますね berarti “sangat cocok untukmu ya!”.', 'Spot on! よく似合っていますね means “it looks really great on you!”.'],
          ['支払って berarti membayar.', '支払って means paying.'],
          ['比べて berarti membandingkan.', '比べて means comparing.'],
          ['選択して berarti menyeleksi.', '選択して means selecting.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V209',
    meaning: ['pas; cocok; sesuai', 'to fit; to match; to agree'],
    usage: [
      'Menyatakan kesesuaian ukuran (サイズが合う), kecocokan rasa/selera (口に合う), kecocokan jadwal (予定が合う), atau ketepatan jawaban/perhitungan (計算が合う).',
      'Expresses physical fit (サイズが合う), suiting one’s palate (口に合う), matching schedules (予定が合う), or calculations/answers matching up (計算が合う).',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'intransitive',
      collocations: [
        { ja: 'サイズが合[あ]う', translation: ['ukurannya pas', 'the size fits'] },
        { ja: '予定[よてい]が合[あ]う', translation: ['jadwalnya cocok', 'schedules align'] },
      ],
      trap: {
        wrong: ['友達[ともだち]と合[あ]う (maksudnya “bertemu teman”)', '友達[ともだち]と合[あ]う (meaning “meet a friend”)'],
        right: ['友達[ともだち]に会[あ]う', '友達[ともだち]に会[あ]う'],
        note: [
          '合[あ]う (pas/cocok) dan 会[あ]う (bertemu) sama-sama dibaca あう. Jangan tertukar kanjinya!',
          '合[あ]う (fit/match) and 会[あ]う (meet a person) are both read あう—keep the kanji distinct!',
        ],
      },
      kanjiLinks: [{ character: '合', meaning: ['cocok; pas; gabung', 'fit; match'] }],
    },
    examples: [
      {
        context: ['Mencoba sepatu', 'Trying on shoes'],
        ja: 'デザインは好[す]きなのに、残念[ざんねん]ながら足[あし]のサイズが合[あ]いませんでした。',
        translation: ['Saya suka desainnya, tetapi sayangnya ukuran kakinya tidak pas.', 'I love the design, but unfortunately the size did not fit my feet.'],
      },
      {
        context: ['Di restoran', 'At a restaurant'],
        ja: 'この料理[りょうり]は少[すこ]し辛[から]いですが、私[わたし]の口[くち]によく合[あ]います。',
        translation: ['Masakan ini agak pedas, tetapi sangat cocok dengan selera saya.', 'This dish is a little spicy, but it really suits my taste.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Kanji mana yang tepat untuk menyatakan “ukurannya pas”?', 'Which kanji correctly expresses “the size fits”?'],
        'サイズが（　）',
        [
          ['合[あ]う', '合[あ]う'],
          ['会[あ]う', '会[あ]う'],
          ['遭[あ]う', '遭[あ]う'],
          ['開[あ]く', '開[あ]く'],
        ],
        0,
        [
          ['Benar! 合う menyatakan pas/cocok (ukuran, selera, perhitungan).', 'Correct! 合う means to fit or match.'],
          ['会う berarti bertemu orang.', '会う means to meet someone.'],
          ['遭う berarti mengalami kejadian buruk/kecelakaan.', '遭う means to encounter misfortune.'],
          ['開く berarti terbuka.', '開く means to open.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda mencoba beberapa pasang sepatu sampai menemukan yang pas di kaki. Lengkapi kalimatnya.', 'You try on several pairs of shoes until you find one that fits. Complete the sentence.'],
        '長[なが]く歩[ある]くので、足[あし]にぴったり（　）靴[くつ]を選[えら]びたいです。',
        [
          ['合[あ]う', '合[あ]う'],
          ['比[くら]べる', '比[くら]べる'],
          ['支払[しはら]う', '支払[しはら]う'],
          ['売[う]り切[き]れる', '売[う]り切[き]れる'],
        ],
        0,
        [
          ['Tepat! 足にぴったり合う靴 berarti sepatu yang pas sekali di kaki.', 'Spot on! 足にぴったり合う靴 means shoes that fit one’s feet snugly.'],
          ['比べる berarti membandingkan.', '比べる means to compare.'],
          ['支払う berarti membayar.', '支払う means to pay.'],
          ['売り切れる berarti habis terjual.', '売り切れる means to sell out.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V210',
    meaning: ['menguntungkan; hemat; bernilai bagus', 'good value; a bargain; advantageous'],
    usage: [
      'Menyatakan pembelian yang terasa lebih untung dibanding harga yang dibayar (お得なセット = paket hemat, まとめ買いがお得 = beli banyak lebih untung). Bersifat kata sifat-な.',
      'Describes a purchase that gives great value for the price (お得なセット = value set, まとめ買いがお得 = cheaper in bulk). Functions as a na-adjective.',
    ],
    guide: {
      pos: 'na-adj',
      collocations: [
        { ja: 'お得[とく]なセット', translation: ['paket hemat', 'a value set / great deal'] },
        { ja: 'ポイントが貯[た]まってお得[とく]', translation: ['untung karena poin terkumpul', 'rewarding since you earn points'] },
      ],
      kanjiLinks: [{ character: '得', meaning: ['untung; memperoleh', 'gain; profit'] }],
    },
    examples: [
      {
        context: ['Di kafe', 'At a café'],
        ja: 'ケーキとコーヒーを別々[べつべつ]に頼[たの]むより、セットの方[ほう]が二百円[にひゃくえん]お得[とく]です。',
        translation: ['Daripada memesan kue dan kopi terpisah, paket set lebih hemat dua ratus yen.', 'Ordering the set is 200 yen cheaper than ordering cake and coffee separately.'],
      },
      {
        context: ['Tiket kereta', 'Train pass'],
        ja: '一日[いちにち]乗車券[じょうしゃけん]を買[か]うと、観光[かんこう]スポットを回[まわ]る時[とき]にとてもお得[とく]ですよ。',
        translation: ['Kalau membeli tiket terusan satu hari, sangat hemat saat berkeliling tempat wisata lho.', 'Buying a one-day pass is great value when visiting sightseeing spots.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk お得[とく].', 'Choose the correct reading for お得[とく].'],
        'お得[とく]',
        [
          ['おとく', 'おとく'],
          ['おえ', 'おえ'],
          ['おどく', 'おどく'],
          ['おとっく', 'おとっく'],
        ],
        0,
        [
          ['Benar! お得 dibaca おとく.', 'Correct! お得 is read おとく.'],
          ['え adalah bacaan kun (得る = memperoleh).', 'え is the kun reading (得る).'],
          ['Tidak memakai tenten (どく adalah 毒 = racun!).', 'Unvoiced とく (どく is 毒 “poison”!).'],
          ['Tidak ada konsonan ganda っ.', 'No double consonant っ.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Membeli paket tiga botol lebih murah daripada beli satuan. Lengkapi kalimatnya.', 'Buying a three-pack costs less per bottle than buying individually. Complete the sentence.'],
        '一本[いっぽん]ずつ買[か]うより、三本[さんぼん]まとめて買[か]う方[ほう]がずっと（　）ですよ。',
        [
          ['お得[とく]', 'お得[とく]'],
          ['売[う]り切[き]れ', '売[う]り切[き]れ'],
          ['不良品[ふりょうひん]', '不良品[ふりょうひん]'],
          ['返品[へんぴん]', '返品[へんぴん]'],
        ],
        0,
        [
          ['Tepat! ずっとお得ですよ berarti jauh lebih hemat/menguntungkan lho.', 'Spot on! ずっとお得ですよ means it’s much better value.'],
          ['売り切れ berarti habis terjual.', '売り切れ means sold out.'],
          ['不良品 berarti barang cacat.', '不良品 means defective item.'],
          ['返品 berarti pengembalian barang.', '返品 means return of goods.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
];
