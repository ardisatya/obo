// JLPT N5 Unit 9 — Belanja dan jumlah (Shopping and Quantities)
// Single-source bilingual authored module (40 items: V321–V360).
import { bilingualQ } from '../bilingual-unit.mjs';

export default [
  {
    id: 'V321',
    meaning: ['membeli', 'to buy'],
    usage: [
      'Kata kerja transitif untuk membeli barang dengan uang (barang を + 買う, tempat で + 買う). Lawan katanya adalah 売る (menjual).',
      'Transitive verb meaning to purchase something (item を + 買う, place で + 買う). Its antonym is 売る (to sell).',
    ],
    guide: {
      pos: 'verb-1',
      register: 'neutral',
      transitivity: 'transitive',
      collocations: [
        { ja: 'スーパーで買[か]う', translation: ['membeli di supermarket', 'to buy at the supermarket'] },
        { ja: '新[あたら]しい靴[くつ]を買[か]う', translation: ['membeli sepatu baru', 'to buy new shoes'] },
      ],
      nuance: [
        {
          compareTerm: '買い物する',
          compareReading: 'かいものする',
          diff: [
            '買う fokus pada benda spesifik yang dibeli (リンゴを買う); 買い物する berarti "berbelanja" sebagai aktivitas umum tanpa harus menyebut satu barang.',
            '買う focuses on buying a specific item (リンゴを買う); 買い物する refers to the general activity of going shopping.',
          ],
        },
      ],
      kanjiLinks: [{ character: '買', meaning: ['membeli', 'buy'] }],
    },
    examples: [
      {
        context: ['Pulang kerja', 'On the way home'],
        ja: '駅[えき]のコンビニで朝[あさ]ごはんのパンを買[か]いました。',
        translation: ['Saya membeli roti untuk sarapan di minimarket stasiun.', 'I bought bread for breakfast at the station convenience store.'],
      },
      {
        context: ['Mencari hadiah', 'Looking for a gift'],
        ja: '母[はは]の誕生日[たんじょうび]に花[はな]を買[か]うつもりです。',
        translation: ['Saya berencana membeli bunga untuk ulang tahun ibu.', 'I plan to buy flowers for my mother’s birthday.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 買[か]う.', 'Choose the right meaning for 買[か]う.'],
        '買[か]う',
        [
          ['membeli', 'to buy'],
          ['menjual', 'to sell'],
          ['memakai baju', 'to wear clothes'],
          ['membayar tunai', 'to pay cash'],
        ],
        0,
        [
          ['Benar! 買[か]う berarti membeli.', 'Correct! 買[か]う means to buy.'],
          ['Menjual adalah 売[う]る.', 'To sell is 売[う]る.'],
          ['Memakai baju adalah 着[き]る.', 'To wear clothes is 着[き]る.'],
          ['Membayar adalah 払[はら]う.', 'To pay is 払[はら]う.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih bentuk-te yang benar untuk kata kerja 買[か]う.', 'Choose the right te-form of the verb 買[か]う.'],
        'デパートでシャツを（　　）、すぐ家[いえ]に帰[かえ]りました。',
        [
          ['買[か]って', '買[か]って'],
          ['買[か]いて', '買[か]いて'],
          ['買[か]んで', '買[か]んで'],
          ['買[か]て', '買[か]て'],
        ],
        0,
        [
          ['Tepat! Kata kerja godan berakhiran う berubah menjadi って → 買[か]って.', 'Correct! Godan verbs ending in う take って → 買[か]って.'],
          ['いて dipakai untuk akhiran く (seperti 書く → 書いて).', 'いて is for く-ending verbs (like 書く → 書いて).'],
          ['んで dipakai untuk akhiran む・ぶ・ぬ.', 'んで is for む, ぶ, and ぬ endings.'],
          ['Konsonan rangkap っ wajib ada: 買って, bukan 買て.', 'The small っ is required: 買って, not 買て.'],
        ],
        { skill: 'form' },
      ),
    ],
  },
  {
    id: 'V322',
    meaning: ['menjual', 'to sell'],
    usage: [
      'Kata kerja transitif untuk menjual barang atau jasa. Dalam bentuk pasif/keadaan sering muncul sebagai 売っています ("sedang dijual / menyediakan barang itu").',
      'Transitive verb meaning to sell goods or services. The progressive form 売っています often means "they sell / carry it."',
    ],
    guide: {
      pos: 'verb-1',
      register: 'neutral',
      transitivity: 'transitive',
      collocations: [
        { ja: '野菜[やさい]を売[う]る', translation: ['menjual sayuran', 'to sell vegetables'] },
        { ja: '古[ふる]い本[ほん]を売[う]る', translation: ['menjual buku bekas', 'to sell used books'] },
      ],
      trap: {
        note: [
          '売る termasuk kata kerja godan (berakhiran る didahului bunyi u), jadi bentuk sopannya 売ります dan bentuk-te 売って (bukan 売ます / 売て).',
          '売る is a godan verb (ending in -uru), so its polite form is 売ります and its te-form is 売って (never 売ます).',
        ],
        wrong: '売[う]ます',
        right: '売[う]ります',
      },
      kanjiLinks: [{ character: '売', meaning: ['menjual', 'sell'] }],
    },
    examples: [
      {
        context: ['Di pasar pagi', 'At a morning market'],
        ja: 'この店[みせ]では新鮮[しんせん]な魚[さかな]を安[やす]く売[う]っています。',
        translation: ['Di toko ini mereka menjual ikan segar dengan harga murah.', 'This shop sells fresh fish at low prices.'],
      },
      {
        context: ['Merapikan lemari', 'Decluttering a closet'],
        ja: '使[つか]わなくなった自転車[じてんしゃ]を友達[ともだち]に売[う]りました。',
        translation: ['Saya menjual sepeda yang sudah tidak terpakai kepada teman.', 'I sold the bicycle I no longer use to a friend.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 売[う]る.', 'Choose the right meaning for 売[う]る.'],
        '売[う]る',
        [
          ['menjual', 'to sell'],
          ['membeli', 'to buy'],
          ['meminjam', 'to borrow'],
          ['memilih', 'to choose'],
        ],
        0,
        [
          ['Benar! 売[う]る berarti menjual.', 'Correct! 売[う]る means to sell.'],
          ['Membeli adalah 買[か]う.', 'To buy is 買[か]う.'],
          ['Meminjam adalah 借[か]りる.', 'To borrow is 借[か]りる.'],
          ['Memilih adalah 選[えら]ぶ.', 'To choose is 選[えら]ぶ.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi pertanyaan pembeli di minimarket berikut.', 'Complete this customer question at a convenience store.'],
        'すみません、ここで傘[かさ]を（　　）か。',
        [
          ['売[う]っています', '売[う]っています'],
          ['買[か]っています', '買[か]っています'],
          ['着[き]ています', '着[き]ています'],
          ['払[はら]っています', '払[はら]っています'],
        ],
        0,
        [
          ['Tepat! 傘を売っていますか berarti "Apakah di sini menjual payung?".', 'Correct! 傘を売っていますか means "Do you sell umbrellas here?"'],
          ['買っています berarti sedang membeli.', '買っています means buying.'],
          ['着ています berarti sedang mengenakan pakaian.', '着ています means wearing.'],
          ['払っています berarti sedang membayar.', '払っています means paying.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V323',
    meaning: ['uang', 'money'],
    usage: [
      'Kata sehari-hari paling umum untuk "uang" (awalan sopan お + 金 "logam/uang"). Tanpa お, bentuk 金[かね] terdengar kasar atau terlalu blak-blakan dalam percakapan biasa.',
      'The standard everyday word for money (polite prefix お + 金). Dropping お to say 金[かね] sounds blunt or rough in ordinary conversation.',
    ],
    guide: {
      pos: 'noun',
      register: 'polite',
      collocations: [
        { ja: 'お金[かね]を払[はら]う', translation: ['membayar uang', 'to pay money'] },
        { ja: 'お金[かね]がかかる', translation: ['membutuhkan biaya/uang', 'to cost money'] },
      ],
      kanjiLinks: [{ character: '金', meaning: ['emas; uang', 'gold; money'] }],
    },
    examples: [
      {
        context: ['Sebelum berangkat', 'Before heading out'],
        ja: '財布[さいふ]にお金[かね]が入[はい]っているか確認[かくにん]しました。',
        translation: ['Saya memeriksa apakah ada uang di dalam dompet.', 'I checked whether there was money in my wallet.'],
      },
      {
        context: ['Berhemat', 'Saving up'],
        ja: '旅行[りょこう]のために毎月[まいつき]少[すこ]しずつお金[かね]を貯[た]めています。',
        translation: ['Saya menabung sedikit demi sedikit setiap bulan untuk bepergian.', 'I save a little money every month for traveling.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk お金[かね].', 'Choose the right meaning for お金[かね].'],
        'お金[かね]',
        [
          ['uang', 'money'],
          ['harga', 'price'],
          ['toko', 'shop'],
          ['barang dagangan', 'merchandise'],
        ],
        0,
        [
          ['Benar! お金[かね] berarti uang.', 'Correct! お金[かね] means money.'],
          ['Harga adalah 値段[ねだん].', 'Price is 値段[ねだん].'],
          ['Toko adalah 店[みせ].', 'Shop is 店[みせ].'],
          ['Barang dagangan adalah 商品[しょうひん].', 'Merchandise is 商品[しょうひん].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat di kasir berikut.', 'Complete this sentence at the checkout counter.'],
        '今[いま]、細[こま]かい（　　）がないのでカードで払[はら]います。',
        [
          ['お金[かね]', 'お金[かね]'],
          ['色[いろ]', '色[いろ]'],
          ['店員[てんいん]', '店員[てんいん]'],
          ['市場[いちば]', '市場[いちば]'],
        ],
        0,
        [
          ['Tepat! 細かいお金 berarti uang pecahan kecil / uang pas.', 'Correct! 細かいお金 means small change / small bills.'],
          ['色 berarti warna.', '色 means color.'],
          ['店員 berarti pramuniaga.', '店員 means shop clerk.'],
          ['市場 berarti pasar.', '市場 means market.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V324',
    meaning: ['yen (mata uang Jepang)', 'yen (Japanese currency)'],
    usage: [
      'Satuan mata uang resmi Jepang, langsung diletakkan di belakang angka tanpa spasi (500円 = ごひゃくえん). Di Jepang selalu dibaca えん, bukan "yen" dengan bunyi y.',
      'Official currency unit of Japan, placed directly after a number (500円 = ごひゃくえん). Pronounced "en" in Japanese, not "yen."',
    ],
    guide: {
      pos: 'counter',
      register: 'neutral',
      collocations: [
        { ja: '百円[ひゃくえん]ショップ', translation: ['toko serba 100 yen', '100-yen shop'] },
        { ja: '千円[せんえん]札[さつ]', translation: ['uang kertas 1.000 yen', '1,000-yen bill'] },
      ],
      kanjiLinks: [{ character: '円', meaning: ['yen; lingkaran', 'yen; circle'] }],
    },
    examples: [
      {
        context: ['Membeli minuman', 'Buying a drink'],
        ja: '自動[じどう]販売機[はんばいき]の緑茶[りょくちゃ]は百五十円[ひゃくごじゅうえん]です。',
        translation: ['Teh hijau di mesin penjual otomatis harganya 150 yen.', 'Green tea from the vending machine costs 150 yen.'],
      },
      {
        context: ['Melihat harga tiket', 'Checking ticket fare'],
        ja: 'ここから新宿[しんじゅく]まで二百十円[にひゃくじゅうえん]かかります。',
        translation: ['Dari sini ke Shinjuku biayanya 210 yen.', 'It costs 210 yen from here to Shinjuku.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa arti satuan 円[えん]?', 'What does the unit 円[えん] mean?'],
        '円[えん]',
        [
          ['yen (mata uang Jepang)', 'yen (Japanese currency)'],
          ['seratus', 'hundred'],
          ['seribu', 'thousand'],
          ['diskon', 'discount'],
        ],
        0,
        [
          ['Benar! 円[えん] adalah satuan mata uang yen.', 'Correct! 円[えん] is the Japanese yen unit.'],
          ['Seratus adalah 百[ひゃく].', 'Hundred is 百[ひゃく].'],
          ['Seribu adalah 千[せん].', 'Thousand is 千[せん].'],
          ['Diskon adalah 割引[わりびき].', 'Discount is 割引[わりびき].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat kasir saat menyebutkan total belanja berikut.', 'Complete what the cashier says when stating the total.'],
        '全部[ぜんぶ]で八百五十（　　）になります。',
        [
          ['円[えん]', '円[えん]'],
          ['個[こ]', '個[こ]'],
          ['枚[まい]', '枚[まい]'],
          ['本[ほん]', '本[ほん]'],
        ],
        0,
        [
          ['Tepat! Total harga 850 memakai satuan mata uang 円[えん].', 'Correct! A price total of 850 uses the currency unit 円[えん].'],
          ['個 untuk menghitung benda kecil.', '個 counts small items.'],
          ['枚 untuk benda tipis/lembaran.', '枚 counts flat sheets.'],
          ['本 untuk benda panjang.', '本 counts long objects.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V325',
    meaning: ['harga', 'price'],
    usage: [
      'Menyatakan nominal harga suatu barang dagangan (値段が高い = harganya mahal, 値段を見る = melihat banderol harga).',
      'Refers to the price of an item (値段が高い = expensive, 値段を見る = to check the price tag).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '値段[ねだん]が高[たか]い', translation: ['harganya mahal', 'the price is high'] },
        { ja: '値段[ねだん]を比[くら]べる', translation: ['membandingkan harga', 'to compare prices'] },
      ],
      kanjiLinks: [{ character: '値', meaning: ['nilai; harga', 'value; price'] }],
    },
    examples: [
      {
        context: ['Melihat etalase', 'Window shopping'],
        ja: 'このコートはデザインもいいし、値段[ねだん]も手頃[てごろ]です。',
        translation: ['Mantel ini desainnya bagus dan harganya juga terjangkau.', 'This coat has a nice design and a reasonable price too.'],
      },
      {
        context: ['Belanja kebutuhan pokok', 'Grocery shopping'],
        ja: '最近[さいきん]、野菜[やさい]の値段[ねだん]が少[すこ]し上[あ]がりました。',
        translation: ['Akhir-akhir ini harga sayuran sedikit naik.', 'Recently, the price of vegetables has gone up a bit.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 値段[ねだん].', 'Choose the right meaning for 値段[ねだん].'],
        '値段[ねだん]',
        [
          ['harga', 'price'],
          ['uang kembalian', 'change'],
          ['warna', 'color'],
          ['ukuran', 'size'],
        ],
        0,
        [
          ['Benar! 値段[ねだん] berarti harga.', 'Correct! 値段[ねだん] means price.'],
          ['Uang kembalian adalah お釣[つ]り.', 'Change is お釣[つ]り.'],
          ['Warna adalah 色[いろ].', 'Color is 色[いろ].'],
          ['Ukuran adalah サイズ.', 'Size is サイズ.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi percakapan saat memilih tas berikut.', 'Complete this remark when checking a bag before buying.'],
        '買[か]う前[まえ]に、まずタグの（　　）を確認[かくにん]しましょう。',
        [
          ['値段[ねだん]', '値段[ねだん]'],
          ['店員[てんいん]', '店員[てんいん]'],
          ['靴下[くつした]', '靴下[くつした]'],
          ['市場[いちば]', '市場[いちば]'],
        ],
        0,
        [
          ['Tepat! Di label/tag barang yang diperiksa sebelum membeli adalah 値段[ねだん] (harga).', 'Correct! On a price tag you check the 値段[ねだん] (price).'],
          ['店員 berarti staf toko.', '店員 means shop clerk.'],
          ['靴下 berarti kaus kaki.', '靴下 means socks.'],
          ['市場 berarti pasar.', '市場 means market.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V326',
    meaning: ['berapa (harga)', 'how much (price)'],
    usage: [
      'Kata tanya khusus untuk menanyakan harga barang atau biaya layanan (これはいくらですか = ini berapa harganya?). Jangan tertukar dengan いくつ (berapa buah/umur).',
      'Interrogative used specifically for asking prices or costs (これはいくらですか = how much is this?). Distinct from いくつ (how many / how old).',
    ],
    guide: {
      pos: 'pronoun',
      register: 'neutral',
      collocations: [
        { ja: 'いくらですか', translation: ['berapa harganya?', 'how much is it?'] },
        { ja: '全部[ぜんぶ]でいくら', translation: ['semuanya jadi berapa?', 'how much in total?'] },
      ],
      trap: {
        note: [
          'Gunakan いくら untuk menanyakan HARGA (uang), sedangkan untuk menanyakan JUMLAH benda gunakan いくつ atau 何個[なんこ].',
          'Use いくら to ask for a PRICE; use いくつ or 何個[なんこ] to ask for a QUANTITY of items.',
        ],
        wrong: 'りんごはいくら買[か]いましたか（jumlah）',
        right: 'りんごはいくつ買[か]いましたか',
      },
    },
    examples: [
      {
        context: ['Bertanya ke penjual', 'Asking a clerk'],
        ja: 'すみません、あの赤[あか]い帽子[ぼうし]はいくらですか。',
        translation: ['Permisi, topi merah di sana berapa harganya?', 'Excuse me, how much is that red hat over there?'],
      },
      {
        context: ['Membayar bersama', 'Checking the total'],
        ja: 'コーヒーとケーキを合[あ]わせていくらになりますか。',
        translation: ['Kopi dan kue digabung semuanya jadi berapa?', 'How much do the coffee and cake come to altogether?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa arti kata tanya いくら?', 'What does the question word いくら mean?'],
        'いくら',
        [
          ['berapa (harga)', 'how much (price)'],
          ['berapa buah', 'how many things'],
          ['di mana', 'where'],
          ['kapan', 'when'],
        ],
        0,
        [
          ['Benar! いくら dipakai untuk menanyakan harga.', 'Correct! いくら asks for the price.'],
          ['Berapa buah adalah いくつ.', 'How many things is いくつ.'],
          ['Di mana adalah どこ.', 'Where is どこ.'],
          ['Kapan adalah いつ.', 'When is いつ.'],
        ],
        { skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih kata tanya yang tepat saat menanyakan harga kemeja.', 'Choose the right question word to ask the price of a shirt.'],
        'この白[しろ]いシャツは（　　）ですか。',
        [
          ['いくら', 'いくら'],
          ['だれ', 'だれ'],
          ['いつ', 'いつ'],
          ['どこ', 'どこ'],
        ],
        0,
        [
          ['Tepat! Menanyakan harga kemeja memakai いくらですか.', 'Correct! Asking the price of a shirt uses いくらですか.'],
          ['だれ menanyakan orang.', 'だれ asks who.'],
          ['いつ menanyakan waktu.', 'いつ asks when.'],
          ['どこ menanyakan tempat.', 'どこ asks where.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V327',
    meaning: ['seratus', 'hundred'],
    usage: [
      'Bilangan 100. Perhatikan tiga perubahan bunyi penting pada kelipatan ratusan: 300 = 三百[さんびゃく], 600 = 六百[ろっぴゃく], 800 = 八百[はっぴゃく].',
      'The number 100. Watch three key sound changes in multiples of 100: 300 = 三百[さんびゃく], 600 = 六百[ろっぴゃく], and 800 = 八百[はっぴゃく].',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '百円[ひゃくえん]玉[だま]', translation: ['koin 100 yen', '100-yen coin'] },
        { ja: '三百[さんびゃく]グラム', translation: ['300 gram', '300 grams'] },
      ],
      trap: {
        note: [
          'Jangan membaca 300/600/800 secara reguler: 300 = さんびゃく, 600 = ろっぴゃく, 800 = はっぴゃく.',
          'Remember the irregular sound changes: 300 = さんびゃく, 600 = ろっぴゃく, 800 = はっぴゃく.',
        ],
        wrong: '六百[ろくひゃく]',
        right: '六百[ろっぴゃく]',
      },
      kanjiLinks: [{ character: '百', meaning: ['seratus', 'hundred'] }],
    },
    examples: [
      {
        context: ['Belanja di toko 100 yen', 'At a 100-yen shop'],
        ja: 'この店[みせ]の品物[しなもの]はほとんど百円[ひゃくえん]です。',
        translation: ['Barang-barang di toko ini hampir semuanya 100 yen.', 'Almost all items in this store cost 100 yen.'],
      },
      {
        context: ['Mengukur jarak', 'Giving distance'],
        ja: 'ホテルから海[うみ]まで歩いて三百[さんびゃく]メートルぐらいです。',
        translation: ['Dari hotel ke laut kira-kira 300 meter berjalan kaki.', 'It is about 300 meters on foot from the hotel to the sea.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 百[ひゃく].', 'Choose the right meaning for 百[ひゃく].'],
        '百[ひゃく]',
        [
          ['seratus (100)', 'one hundred (100)'],
          ['seribu (1.000)', 'one thousand (1,000)'],
          ['sepuluh ribu (10.000)', 'ten thousand (10,000)'],
          ['sepuluh (10)', 'ten (10)'],
        ],
        0,
        [
          ['Benar! 百[ひゃく] berarti 100.', 'Correct! 百[ひゃく] means 100.'],
          ['1.000 adalah 千[せん].', '1,000 is 千[せん].'],
          ['10.000 adalah 万[まん].', '10,000 is 万[まん].'],
          ['10 adalah 十[じゅう].', '10 is 十[じゅう].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih bacaan yang benar untuk angka 600 (六百).', 'Choose the correct reading for 600 (六百).'],
        'この本[ほん]は六百円（　　えん）です。',
        [
          ['ろっぴゃく', 'ろっぴゃく'],
          ['ろくひゃく', 'ろくひゃく'],
          ['ろくびゃく', 'ろくびゃく'],
          ['むっぴゃく', 'むっぴゃく'],
        ],
        0,
        [
          ['Tepat! 600 mengalami perubahan bunyi menjadi ろっぴゃく.', 'Correct! 600 undergoes sound change to ろっぴゃく.'],
          ['ろくひゃく tidak digunakan.', 'ろくひゃく is not standard.'],
          ['ろくびゃく tidak digunakan; びゃく hanya untuk 300 (さんびゃく).', 'びゃく is only used for 300 (さんびゃく).'],
          ['むっぴゃく bukan bacaan angka ratusan.', 'むっぴゃく is not a reading for 600.'],
        ],
        { skill: 'form' },
      ),
    ],
  },
  {
    id: 'V328',
    meaning: ['seribu', 'thousand'],
    usage: [
      'Bilangan 1.000. Perhatikan dua perubahan bunyi pada kelipatan ribuan: 3.000 = 三千[さんぜん] dan 8.000 = 八千[はっせん]. Untuk 1.000 cukup 千 (bukan 一千).',
      'The number 1,000. Watch two sound changes in multiples: 3,000 = 三千[さんぜん] and 8,000 = 八千[はっせん]. For 1,000 simply say 千 (not 一千).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '二千円[にせんえん]ぐらい', translation: ['sekitar 2.000 yen', 'around 2,000 yen'] },
        { ja: '三千[さんぜん]メートル', translation: ['3.000 meter', '3,000 meters'] },
      ],
      kanjiLinks: [{ character: '千', meaning: ['seribu', 'thousand'] }],
    },
    examples: [
      {
        context: ['Membeli kemeja', 'Buying a shirt'],
        ja: 'セールだったので、このシャツは千円[せんえん]で買[か]えました。',
        translation: ['Karena sedang diskon, saya bisa membeli kemeja ini seharga 1.000 yen.', 'Because it was on sale, I got this shirt for 1,000 yen.'],
      },
      {
        context: ['Mengunjungi museum', 'Visiting a museum'],
        ja: '美術館[びじゅつかん]のチケットは大人[おとな]一人[ひとり]千二百円[せんにひゃくえん]です。',
        translation: ['Tiket museum seni adalah 1.200 yen per orang dewasa.', 'An adult ticket to the art museum is 1,200 yen.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 千[せん].', 'Choose the right meaning for 千[せん].'],
        '千[せん]',
        [
          ['seribu (1.000)', 'one thousand (1,000)'],
          ['seratus (100)', 'one hundred (100)'],
          ['sepuluh ribu (10.000)', 'ten thousand (10,000)'],
          ['sejuta (1.000.000)', 'one million (1,000,000)'],
        ],
        0,
        [
          ['Benar! 千[せん] berarti 1.000.', 'Correct! 千[せん] means 1,000.'],
          ['100 adalah 百[ひゃく].', '100 is 百[ひゃく].'],
          ['10.000 adalah 万[まん].', '10,000 is 万[まん].'],
          ['1.000.000 adalah 百万[ひゃくまん].', '1,000,000 is 百万[ひゃくまん].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih bacaan yang tepat untuk harga 3.000 yen (三千円).', 'Choose the right reading for 3,000 yen (三千円).'],
        'その靴[くつ]は三千円（　　えん）でした。',
        [
          ['さんぜん', 'さんぜん'],
          ['さんせん', 'さんせん'],
          ['さんっせん', 'さんっせん'],
          ['みっせん', 'みっせん'],
        ],
        0,
        [
          ['Tepat! 3.000 mengalami penyuaraan (rendaku) menjadi さんぜん.', 'Correct! 3,000 voices to さんぜん.'],
          ['さんせん kurang tepat; bunyi s berubah menjadi z.', 'さんせん is non-standard; the s voices to z.'],
          ['Tidak ada bunyi rangkap っ pada 3.000 (っ hanya pada 8.000 はっせん).', 'Small っ is only in 8,000 (はっせん), not 3,000.'],
          ['みっせん bukan bacaan ribuan.', 'みっせん is not used for thousands.'],
        ],
        { skill: 'form' },
      ),
    ],
  },
  {
    id: 'V329',
    meaning: ['sepuluh ribu', 'ten thousand'],
    usage: [
      'Satuan bilangan 10.000 (satu laksa). Berbeda dari pengelompokan 3 digit Barat, bahasa Jepang mengelompokkan angka besar per 4 digit: 10.000 = 一万[いちまん] (wajib memakai 一 di depan 万!).',
      'The unit for 10,000. Unlike Western 3-digit grouping, Japanese groups large numbers in 4-digit units: 10,000 = 一万[いちまん] (always requires 一 before 万).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '一万円[いちまんえん]札[さつ]', translation: ['uang kertas 10.000 yen', '10,000-yen bill'] },
        { ja: '二万円[にまんえん]ぐらい', translation: ['sekitar 20.000 yen', 'about 20,000 yen'] },
      ],
      trap: {
        note: [
          'Untuk 100 dan 1.000 tidak memakai 一 (百, 千), tetapi untuk 10.000 WAJIB memakai 一 → 一万[いちまん] (bukan 万 saja).',
          'Unlike 百 (100) and 千 (1,000), 10,000 ALWAYS requires 一 → 一万[いちまん] (never plain 万).',
        ],
        wrong: '万円[まんえん]です',
        right: '一万円[いちまんえん]です',
      },
      kanjiLinks: [{ character: '万', meaning: ['sepuluh ribu', 'ten thousand'] }],
    },
    examples: [
      {
        context: ['Membeli sepatu', 'Buying shoes'],
        ja: 'この革靴[かわぐつ]は一万二千円[いちまんにせんえん]しました。',
        translation: ['Sepatu kulit ini harganya 12.000 yen.', 'These leather shoes cost 12,000 yen.'],
      },
      {
        context: ['Mengambil uang di ATM', 'Withdrawing cash at an ATM'],
        ja: '銀行[ぎんこう]のATMで三万円[さんまんえん]おろしました。',
        translation: ['Saya menarik 30.000 yen di ATM bank.', 'I withdrew 30,000 yen at the bank ATM.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Berapa nilai bilangan 一万[いちまん]?', 'What number does 一万[いちまん] represent?'],
        '一万[いちまん]',
        [
          ['10.000 (sepuluh ribu)', '10,000 (ten thousand)'],
          ['1.000 (seribu)', '1,000 (one thousand)'],
          ['100.000 (seratus ribu)', '100,000 (one hundred thousand)'],
          ['1.000.000 (satu juta)', '1,000,000 (one million)'],
        ],
        0,
        [
          ['Benar! 一万[いちまん] adalah 10.000.', 'Correct! 一万[いちまん] is 10,000.'],
          ['1.000 adalah 千[せん].', '1,000 is 千[せん].'],
          ['100.000 adalah 十万[じゅうまん].', '100,000 is 十万[じゅうまん].'],
          ['1.000.000 adalah 百万[ひゃくまん].', '1,000,000 is 百万[ひゃくまん].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Bagaimana menyebut harga 10.000 yen dengan tepat?', 'How do you correctly say 10,000 yen?'],
        'カメラの修理代[しゅうりだい]はちょうど（　　）でした。',
        [
          ['一万円[いちまんえん]', '一万円[いちまんえん]'],
          ['万円[まんえん]', '万円[まんえん]'],
          ['十千円[じゅうせんえん]', '十千円[じゅうせんえん]'],
          ['百円[ひゃくえん]', '百円[ひゃくえん]'],
        ],
        0,
        [
          ['Tepat! 10.000 yen wajib disebut 一万円[いちまんえん].', 'Correct! 10,000 yen is always 一万円[いちまんえん].'],
          ['万 tidak bisa berdiri sendiri tanpa 一 untuk angka 10.000.', '万 requires 一 for 10,000.'],
          ['Bahasa Jepang tidak memakai 十千 untuk 10.000.', 'Japanese does not say 十千 for 10,000.'],
          ['百円 hanya 100 yen.', '百円 is only 100 yen.'],
        ],
        { skill: 'form' },
      ),
    ],
  },
  {
    id: 'V330',
    meaning: ['satu buah; satu hal', 'one thing'],
    usage: [
      'Penghitung asli Jepang (wago) serbaguna untuk 1 benda (buah, kue, ide, pertanyaan). Dipakai bila tidak tahu satuan khusus atau untuk benda umum dari 1 sampai 10.',
      'Versatile native-Japanese counter for one item (fruit, cake, question, idea). Used as a general counter from 1 to 10.',
    ],
    guide: {
      pos: 'counter',
      register: 'neutral',
      collocations: [
        { ja: 'りんごを一[ひと]つ', translation: ['satu buah apel', 'one apple'] },
        { ja: '質問[しつもん]が一[ひと]つある', translation: ['ada satu pertanyaan', 'to have one question'] },
      ],
      kanjiLinks: [{ character: '一', meaning: ['satu', 'one'] }],
    },
    examples: [
      {
        context: ['Di toko roti', 'At a bakery'],
        ja: 'すみません、カレーパンを一[ひと]つください。',
        translation: ['Permisi, saya minta satu roti kari.', 'Excuse me, one curry bun, please.'],
      },
      {
        context: ['Saat pelajaran', 'In class'],
        ja: '先生[せんせい]、もう一[ひと]つ質問[しつもん]してもいいですか。',
        translation: ['Guru, bolehkah saya bertanya satu hal lagi?', 'Teacher, may I ask one more question?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan dan arti yang tepat untuk 一[ひと]つ.', 'Choose the right reading and meaning of 一[ひと]つ.'],
        '一[ひと]つ',
        [
          ['ひとつ · satu buah', 'ひとつ · one thing'],
          ['ふたつ · dua buah', 'ふたつ · two things'],
          ['いっこ · satu buah kecil', 'いっこ · one small object'],
          ['いちまい · satu lembar', 'いちまい · one flat sheet'],
        ],
        0,
        [
          ['Benar! 一つ dibaca ひとつ dan berarti satu buah/hal.', 'Correct! 一つ is read ひとつ and means one thing.'],
          ['ふたつ adalah 二つ (dua buah).', 'ふたつ is 二つ (two things).'],
          ['いっこ ditulis 一個.', 'いっこ is written 一個.'],
          ['いちまい ditulis 一枚.', 'いちまい is written 一枚.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat saat memesan satu kue di kafe berikut.', 'Complete this order for one cake at a café.'],
        'チーズケーキを（　　）とホットコーヒーをお願[ねが]いします。',
        [
          ['一[ひと]つ', '一[ひと]つ'],
          ['一人[ひとり]', '一人[ひとり]'],
          ['一日[ついたち]', '一日[ついたち]'],
          ['一回[いっかい]', '一回[いっかい]'],
        ],
        0,
        [
          ['Tepat! Memesan satu potong kue memakai penghitung umum 一[ひと]つ.', 'Correct! Ordering one cake uses the general counter 一[ひと]つ.'],
          ['一人 dipakai untuk orang.', '一人 counts people.'],
          ['一日 dipakai untuk tanggal 1 / satu hari.', '一日 is for dates or days.'],
          ['一回 dipakai untuk frekuensi ("sekali").', '一回 counts occurrences ("once").'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V331',
    meaning: ['dua buah', 'two things'],
    usage: [
      'Penghitung umum asli Jepang untuk jumlah 2 benda atau 2 hal (misalnya dua jeruk, dua koper, dua syarat). Dibaca ふたつ.',
      'General native-Japanese counter for two items or things (two oranges, two suitcases, two conditions). Read ふたつ.',
    ],
    guide: {
      pos: 'counter',
      register: 'neutral',
      collocations: [
        { ja: 'みかんを二[ふた]つ', translation: ['dua buah jeruk', 'two oranges'] },
        { ja: '二[ふた]つの理由[りゆう]', translation: ['dua alasan', 'two reasons'] },
      ],
      kanjiLinks: [{ character: '二', meaning: ['dua', 'two'] }],
    },
    examples: [
      {
        context: ['Di kedai bakpao', 'At a steamed-bun shop'],
        ja: '肉[にく]まんを二[ふた]つ包[つつ]んでください。',
        translation: ['Tolong bungkuskan dua buah bakpao daging.', 'Please wrap up two meat buns for me.'],
      },
      {
        context: ['Membawa barang', 'Carrying bags'],
        ja: '大[おお]きいカバンを二[ふた]つ持[も]っています。',
        translation: ['Saya membawa dua tas besar.', 'I am carrying two large bags.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan dan arti yang tepat untuk 二[ふた]つ.', 'Choose the right reading and meaning of 二[ふた]つ.'],
        '二[ふた]つ',
        [
          ['ふたつ · dua buah', 'ふたつ · two things'],
          ['ひとつ · satu buah', 'ひとつ · one thing'],
          ['みっつ · tiga buah', 'みっつ · three things'],
          ['よっつ · empat buah', 'よっつ · four things'],
        ],
        0,
        [
          ['Benar! 二つ dibaca ふたつ dan berarti dua buah.', 'Correct! 二つ is read ふたつ and means two things.'],
          ['ひとつ adalah 一つ (satu buah).', 'ひとつ is 一つ (one thing).'],
          ['みっつ adalah 三つ (tiga buah).', 'みっつ is 三つ (three things).'],
          ['よっつ adalah 四つ (empat buah).', 'よっつ is 四つ (four things).'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang dua pilihan warna berikut.', 'Complete this sentence about two color choices.'],
        '黒[くろ]と白[しろ]の（　　）の中[なか]から好[す]きな色[いろ]を選[えら]べます。',
        [
          ['二[ふた]つ', '二[ふた]つ'],
          ['一[ひと]つ', '一[ひと]つ'],
          ['三[みっ]つ', '三[みっ]つ'],
          ['九[ここの]つ', '九[ここの]つ'],
        ],
        0,
        [
          ['Tepat! Hitam dan putih adalah 二[ふた]つ (dua pilihan).', 'Correct! Black and white make 二[ふた]つ (two choices).'],
          ['一つ hanya satu.', '一つ is only one.'],
          ['三つ adalah tiga.', '三つ is three.'],
          ['九つ adalah sembilan.', '九つ is nine.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V332',
    meaning: ['tiga buah', 'three things'],
    usage: [
      'Penghitung umum asli Jepang untuk 3 benda atau hal. Perhatikan konsonan rangkap っ pada bacaan みっつ.',
      'General native-Japanese counter for three items or things. Notice the small っ in the reading みっつ.',
    ],
    guide: {
      pos: 'counter',
      register: 'neutral',
      collocations: [
        { ja: 'みかんを三[みっ]つ', translation: ['tiga buah jeruk', 'three oranges'] },
        { ja: '三[みっ]つに分[わ]ける', translation: ['membagi menjadi tiga bagian', 'to divide into three'] },
      ],
      kanjiLinks: [{ character: '三', meaning: ['tiga', 'three'] }],
    },
    examples: [
      {
        context: ['Di toko buah', 'At a fruit stand'],
        ja: 'おいしそうな桃[もも]を三[みっ]つ買[か]いました。',
        translation: ['Saya membeli tiga buah persik yang tampak lezat.', 'I bought three delicious-looking peaches.'],
      },
      {
        context: ['Penjelasan rute', 'Giving directions'],
        ja: 'この先[さき]の信号[しんごう]を三[みっ]つ渡[わた]るとデパートがあります。',
        translation: ['Setelah melewati tiga lampu lalu lintas di depan sana, ada department store.', 'Cross three traffic lights ahead and you will see the department store.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang benar untuk 三[みっ]つ.', 'Choose the right reading for 三[みっ]つ.'],
        '三[みっ]つ',
        [
          ['みっつ (tiga buah)', 'みっつ (three things)'],
          ['みつ (tiga buah)', 'みつ (three things)'],
          ['さんつ (tiga buah)', 'さんつ (three things)'],
          ['むっつ (enam buah)', 'むっつ (six things)'],
        ],
        0,
        [
          ['Benar! 三つ dibaca みっつ dengan bunyi rangkap っ.', 'Correct! 三つ is read みっつ with a small っ.'],
          ['Perlu っ kecil: みっつ, bukan みつ.', 'The small っ is required: みっつ, not みつ.'],
          ['Penghitung 〜つ menggunakan bacaan asli Jepang, bukan さん.', 'The 〜つ series uses native readings, not さん.'],
          ['むっつ adalah 六つ (enam buah).', 'むっつ is 六つ (six things).'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat saat membeli roti untuk tiga anggota keluarga berikut.', 'Complete this sentence about buying buns for three people.'],
        '家族[かぞく]は三人[さんにん]なので、あんパンを（　　）買[か]いました。',
        [
          ['三[みっ]つ', '三[みっ]つ'],
          ['二[ふた]つ', '二[ふた]つ'],
          ['五[いつ]つ', '五[いつ]つ'],
          ['八[やっ]つ', '八[やっ]つ'],
        ],
        0,
        [
          ['Tepat! Untuk tiga orang, membeli 三[みっ]つ (tiga buah) roti.', 'Correct! For three people, you buy 三[みっ]つ (three buns).'],
          ['二つ hanya dua buah.', '二つ is only two.'],
          ['五つ adalah lima buah.', '五つ is five.'],
          ['八つ adalah delapan buah.', '八つ is eight.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V333',
    meaning: ['empat buah', 'four things'],
    usage: [
      'Penghitung umum asli Jepang untuk 4 benda atau hal. Dibaca よっつ dengan konsonan rangkap っ (jangan tertukar dengan やっつ = 8 buah).',
      'General native-Japanese counter for four items or things. Read よっつ with small っ (do not confuse with やっつ = eight things).',
    ],
    guide: {
      pos: 'counter',
      register: 'neutral',
      collocations: [
        { ja: 'りんごを四[よっ]つ', translation: ['empat buah apel', 'four apples'] },
        { ja: '四[よっ]つの季節[きせつ]', translation: ['empat musim', 'four seasons'] },
      ],
      nuance: [
        {
          compareTerm: '八つ',
          compareReading: 'やっつ',
          diff: [
            '四つ（よっつ）= 4 buah (bunyi yo); 八つ（やっつ）= 8 buah (bunyi ya). Sangat mudah tertukar jika tidak memperhatikan vokalnya.',
            '四つ (よっつ) = four things (yo); 八つ (やっつ) = eight things (ya). Easy to mix up if you rush the vowel.',
          ],
        },
      ],
      kanjiLinks: [{ character: '四', meaning: ['empat', 'four'] }],
    },
    examples: [
      {
        context: ['Membeli oleh-oleh', 'Buying souvenirs'],
        ja: 'お土産[みやげ]のクッキーを四[よっ]つ買[か]って帰[かえ]りました。',
        translation: ['Saya membeli empat kotak kue oleh-oleh lalu pulang.', 'I bought four boxes of souvenir cookies and went home.'],
      },
      {
        context: ['Mengatur kursi', 'Setting up chairs'],
        ja: 'テーブルの周[まわ]りに椅子[いす]が四[よっ]つ並[なら]んでいます。',
        translation: ['Ada empat kursi berjajar di sekeliling meja.', 'Four chairs are arranged around the table.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan dan arti yang tepat untuk 四[よっ]つ.', 'Choose the right reading and meaning for 四[よっ]つ.'],
        '四[よっ]つ',
        [
          ['よっつ · empat buah', 'よっつ · four things'],
          ['やっつ · delapan buah', 'やっつ · eight things'],
          ['いつつ · lima buah', 'いつつ · five things'],
          ['みっつ · tiga buah', 'みっつ · three things'],
        ],
        0,
        [
          ['Benar! 四つ dibaca よっつ dan berarti empat buah.', 'Correct! 四つ is read よっつ and means four things.'],
          ['やっつ adalah 八つ (delapan buah).', 'やっつ is 八つ (eight things).'],
          ['いつつ adalah 五つ (lima buah).', 'いつつ is 五つ (five things).'],
          ['みっつ adalah 三つ (tiga buah).', 'みっつ is 三つ (three things).'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang musim di Jepang berikut.', 'Complete this sentence about the seasons in Japan.'],
        '日本[にほん]には春[はる]・夏[なつ]・秋[あき]・冬[ふゆ]の（　　）の季節[きせつ]があります。',
        [
          ['四[よっ]つ', '四[よっ]つ'],
          ['二[ふた]つ', '二[ふた]つ'],
          ['六[むっ]つ', '六[むっ]つ'],
          ['七[なな]つ', '七[なな]つ'],
        ],
        0,
        [
          ['Tepat! Musim semi, panas, gugur, dan dingin berjumlah 四[よっ]つ (empat).', 'Correct! Spring, summer, autumn, and winter make 四[よっ]つ (four).'],
          ['二つ hanya dua.', '二つ is two.'],
          ['六つ adalah enam.', '六つ is six.'],
          ['七つ adalah tujuh.', '七つ is seven.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V334',
    meaning: ['lima buah', 'five things'],
    usage: [
      'Penghitung umum asli Jepang untuk 5 benda atau hal. Perhatikan bahwa 五つ dibaca いつつ TANPA konsonan rangkap っ.',
      'General native-Japanese counter for five items or things. Notice 五つ is read いつつ with NO small っ.',
    ],
    guide: {
      pos: 'counter',
      register: 'neutral',
      collocations: [
        { ja: 'トマトを五[いつ]つ', translation: ['lima buah tomat', 'five tomatoes'] },
        { ja: '星[ほし]五[いつ]つの評価[ひょうか]', translation: ['penilaian bintang lima', 'a five-star rating'] },
      ],
      kanjiLinks: [{ character: '五', meaning: ['lima', 'five'] }],
    },
    examples: [
      {
        context: ['Belanja di pasar', 'Shopping at the market'],
        ja: 'かごの中[なか]に大[おお]きいみかんが五[いつ]つ入[はい]っています。',
        translation: ['Di dalam keranjang ada lima buah jeruk besar.', 'There are five large oranges in the basket.'],
      },
      {
        context: ['Menyiapkan bekal', 'Packing snacks'],
        ja: 'ピクニックにおにぎりを五[いつ]つ作[つく]って行[い]きました。',
        translation: ['Saya membuat dan membawa lima buah onigiri untuk piknik.', 'I made five rice balls and brought them to the picnic.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 五[いつ]つ.', 'Choose the right reading for 五[いつ]つ.'],
        '五[いつ]つ',
        [
          ['いつつ (lima buah)', 'いつつ (five things)'],
          ['いっつ (lima buah)', 'いっつ (five things)'],
          ['ごつ (lima buah)', 'ごつ (five things)'],
          ['ひとつ (satu buah)', 'ひとつ (one thing)'],
        ],
        0,
        [
          ['Benar! 五つ dibaca いつつ tanpa っ kecil.', 'Correct! 五つ is read いつつ with no small っ.'],
          ['五つ tidak memakai konsonan rangkap っ.', '五つ does not have a small っ.'],
          ['Bukan bacaan sino-Jepang ご.', 'It uses the native reading, not ご.'],
          ['ひとつ adalah 一つ (satu buah).', 'ひとつ is 一つ (one thing).'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang jumlah jari di satu tangan berikut.', 'Complete this sentence about fingers on one hand.'],
        '片手[かたて]の指[ゆび]は（　　）あります。',
        [
          ['五[いつ]つ', '五[いつ]つ'],
          ['三[みっ]つ', '三[みっ]つ'],
          ['七[なな]つ', '七[なな]つ'],
          ['九[ここの]つ', '九[ここの]つ'],
        ],
        0,
        [
          ['Tepat! Satu tangan memiliki 五[いつ]つ (lima) jari.', 'Correct! One hand has 五[いつ]つ (five) fingers.'],
          ['三つ adalah tiga.', '三つ is three.'],
          ['七つ adalah tujuh.', '七つ is seven.'],
          ['九つ adalah sembilan.', '九つ is nine.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V335',
    meaning: ['enam buah', 'six things'],
    usage: [
      'Penghitung umum asli Jepang untuk 6 benda atau hal. Dibaca むっつ dengan konsonan rangkap っ (mirip 三つ みっつ, jadi perhatikan vokal u vs i).',
      'General native-Japanese counter for six items or things. Read むっつ with a small っ (watch the u vs i vowel against 三つ みっつ).',
    ],
    guide: {
      pos: 'counter',
      register: 'neutral',
      collocations: [
        { ja: '卵[たまご]を六[むっ]つ', translation: ['enam butir telur', 'six eggs'] },
        { ja: '六[むっ]つ入[い]りの箱[はこ]', translation: ['kotak isi enam', 'a box of six'] },
      ],
      kanjiLinks: [{ character: '六', meaning: ['enam', 'six'] }],
    },
    examples: [
      {
        context: ['Membeli kue', 'Buying pastries'],
        ja: 'シュークリームを六[むっ]つ箱[はこ]に入[い]れてください。',
        translation: ['Tolong masukkan enam buah kue sus ke dalam kotak.', 'Please put six cream puffs in a box.'],
      },
      {
        context: ['Di dapur', 'In the kitchen'],
        ja: '冷蔵庫[れいぞうこ]に卵[たまご]がまだ六[むっ]つ残[のこ]っています。',
        translation: ['Di dalam kulkas masih tersisa enam butir telur.', 'There are still six eggs left in the refrigerator.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan dan arti yang tepat untuk 六[むっ]つ.', 'Choose the right reading and meaning of 六[むっ]つ.'],
        '六[むっ]つ',
        [
          ['むっつ · enam buah', 'むっつ · six things'],
          ['みっつ · tiga buah', 'みっつ · three things'],
          ['ななつ · tujuh buah', 'ななつ · seven things'],
          ['ろくつ · enam buah', 'ろくつ · six things'],
        ],
        0,
        [
          ['Benar! 六つ dibaca むっつ dan berarti enam buah.', 'Correct! 六つ is read むっつ and means six things.'],
          ['みっつ adalah 三つ (tiga buah).', 'みっつ is 三つ (three things).'],
          ['ななつ adalah 七つ (tujuh buah).', 'ななつ is 七つ (seven things).'],
          ['ろくつ bukan bacaan yang benar.', 'ろくつ is incorrect.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat saat membeli paket telur isi enam berikut.', 'Complete this sentence about buying a six-pack of eggs.'],
        '二人[ふたり]ぐらしなので、卵[たまご]は十個[じゅっこ]ではなく（　　）入[い]りを買[か]います。',
        [
          ['六[むっ]つ', '六[むっ]つ'],
          ['一[ひと]つ', '一[ひと]つ'],
          ['十個[じゅっこ]', '十個[じゅっこ]'],
          ['百[ひゃく]', '百[ひゃく]'],
        ],
        0,
        [
          ['Tepat! Di Jepang kemasan telur kecil umumnya 六[むっ]つ入[い]り (isi enam).', 'Correct! Small egg cartons in Japan commonly come in packs of 六[むっ]つ (six).'],
          ['一つ hanya satu butir.', '一つ is just one.'],
          ['Kalimat sudah mengecualikan 十個 (ではなく).', 'The sentence explicitly rules out 十個.'],
          ['百 berarti seratus.', '百 means one hundred.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V336',
    meaning: ['tujuh buah', 'seven things'],
    usage: [
      'Penghitung umum asli Jepang untuk 7 benda atau hal. Dibaca ななつ tanpa konsonan rangkap っ.',
      'General native-Japanese counter for seven items or things. Read ななつ with no small っ.',
    ],
    guide: {
      pos: 'counter',
      register: 'neutral',
      collocations: [
        { ja: '七[なな]つの色[いろ]', translation: ['tujuh warna', 'seven colors'] },
        { ja: 'りんごを七[なな]つ', translation: ['tujuh buah apel', 'seven apples'] },
      ],
      kanjiLinks: [{ character: '七', meaning: ['tujuh', 'seven'] }],
    },
    examples: [
      {
        context: ['Melihat pelangi', 'Seeing a rainbow'],
        ja: '雨[あめ]の後[あと]に出[で]る虹[にじ]は七[なな]つの色[いろ]があると言[い]われます。',
        translation: ['Pelangi yang muncul setelah hujan dikatakan memiliki tujuh warna.', 'A rainbow after rain is said to have seven colors.'],
      },
      {
        context: ['Membeli donat', 'Buying donuts'],
        ja: 'みんなで食[た]べるドーナツを七[なな]つ選[えら]びました。',
        translation: ['Saya memilih tujuh buah donat untuk dimakan bersama.', 'I picked out seven donuts for everyone to share.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan dan arti yang tepat untuk 七[なな]つ.', 'Choose the right reading and meaning of 七[なな]つ.'],
        '七[なな]つ',
        [
          ['ななつ · tujuh buah', 'ななつ · seven things'],
          ['しちつ · tujuh buah', 'しちつ · seven things'],
          ['やっつ · delapan buah', 'やっつ · eight things'],
          ['ここのつ · sembilan buah', 'ここのつ · nine things'],
        ],
        0,
        [
          ['Benar! 七つ dibaca ななつ dan berarti tujuh buah.', 'Correct! 七つ is read ななつ and means seven things.'],
          ['しちつ tidak digunakan; penghitung 〜つ memakai なな.', 'しちつ is not used; 〜つ takes なな.'],
          ['やっつ adalah 八つ (delapan buah).', 'やっつ is 八つ (eight things).'],
          ['ここのつ adalah 九つ (sembilan buah).', 'ここのつ is 九つ (nine things).'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang jumlah hari dalam seminggu berikut.', 'Complete this sentence about the days of the week.'],
        '一週間[いっしゅうかん]には曜日[ようび]が（　　）あります。',
        [
          ['七[なな]つ', '七[なな]つ'],
          ['五[いつ]つ', '五[いつ]つ'],
          ['六[むっ]つ', '六[むっ]つ'],
          ['九[ここの]つ', '九[ここの]つ'],
        ],
        0,
        [
          ['Tepat! Dalam satu minggu terdapat 七[なな]つ (tujuh) hari.', 'Correct! A week has 七[なな]つ (seven) days.'],
          ['五つ adalah lima.', '五つ is five.'],
          ['六つ adalah enam.', '六つ is six.'],
          ['九つ adalah sembilan.', '九つ is nine.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V337',
    meaning: ['delapan buah', 'eight things'],
    usage: [
      'Penghitung umum asli Jepang untuk 8 benda atau hal. Dibaca やっつ dengan konsonan rangkap っ.',
      'General native-Japanese counter for eight items or things. Read やっつ with a small っ.',
    ],
    guide: {
      pos: 'counter',
      register: 'neutral',
      collocations: [
        { ja: 'たこ焼[や]き八[やっ]つ', translation: ['delapan butir takoyaki', 'eight pieces of takoyaki'] },
        { ja: '八[やっ]つに切[き]る', translation: ['memotong jadi delapan bagian', 'to cut into eight pieces'] },
      ],
      kanjiLinks: [{ character: '八', meaning: ['delapan', 'eight'] }],
    },
    examples: [
      {
        context: ['Membagi pizza', 'Sharing pizza'],
        ja: '大[おお]きいピザを八[やっ]つに切[き]って、みんなで食[た]べました。',
        translation: ['Kami memotong pizza besar menjadi delapan potong lalu memakannya bersama.', 'We cut the large pizza into eight slices and ate it together.'],
      },
      {
        context: ['Di kios jajanan', 'At a street-food stall'],
        ja: 'たこ焼[や]きが一パックに八[やっ]つ入[はい]っています。',
        translation: ['Satu bungkus takoyaki berisi delapan buah.', 'There are eight pieces of takoyaki in one pack.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan dan arti yang tepat untuk 八[やっ]つ.', 'Choose the right reading and meaning of 八[やっ]つ.'],
        '八[やっ]つ',
        [
          ['やっつ · delapan buah', 'やっつ · eight things'],
          ['よっつ · empat buah', 'よっつ · four things'],
          ['はちつ · delapan buah', 'はちつ · eight things'],
          ['むっつ · enam buah', 'むっつ · six things'],
        ],
        0,
        [
          ['Benar! 八つ dibaca やっつ dan berarti delapan buah.', 'Correct! 八つ is read やっつ and means eight things.'],
          ['よっつ adalah 四つ (empat buah).', 'よっつ is 四つ (four things).'],
          ['はちつ bukan bacaan yang benar.', 'はちつ is incorrect.'],
          ['むっつ adalah 六つ (enam buah).', 'むっつ is 六つ (six things).'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang membagi kue tar berikut.', 'Complete this sentence about slicing a birthday cake.'],
        'パーティーに八人[はちにん]集[あつ]まったので、ケーキを（　　）に切[き]りました。',
        [
          ['八[やっ]つ', '八[やっ]つ'],
          ['四[よっ]つ', '四[よっ]つ'],
          ['三[みっ]つ', '三[みっ]つ'],
          ['二[ふた]つ', '二[ふた]つ'],
        ],
        0,
        [
          ['Tepat! Karena ada delapan orang, kue dipotong menjadi 八[やっ]つ (delapan bagian).', 'Correct! With eight people gathered, the cake is cut into 八[やっ]つ (eight slices).'],
          ['四つ hanya empat potong.', '四つ is only four slices.'],
          ['三つ hanya tiga potong.', '三つ is only three slices.'],
          ['二つ hanya dua potong.', '二つ is only two slices.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V338',
    meaning: ['sembilan buah', 'nine things'],
    usage: [
      'Penghitung umum asli Jepang untuk 9 benda atau hal. Dibaca ここのつ (bacaan terpanjang dalam seri ひとつ〜とお).',
      'General native-Japanese counter for nine items or things. Read ここのつ (the longest reading in the ひとつ–とお series).',
    ],
    guide: {
      pos: 'counter',
      register: 'neutral',
      collocations: [
        { ja: '九[ここの]つの部屋[へや]', translation: ['sembilan ruangan', 'nine rooms'] },
        { ja: 'みかんを九[ここの]つ', translation: ['sembilan buah jeruk', 'nine oranges'] },
      ],
      kanjiLinks: [{ character: '九', meaning: ['sembilan', 'nine'] }],
    },
    examples: [
      {
        context: ['Menghitung kue', 'Counting pastries'],
        ja: 'お皿[さら]の上[うえ]にまんじゅうが九[ここの]つ並[なら]んでいます。',
        translation: ['Di atas piring tersusun sembilan buah kue manju.', 'Nine manju buns are arranged on the plate.'],
      },
      {
        context: ['Membeli buah', 'Buying fruit'],
        ja: '十個[じゅっこ]入[い]りの袋[ふくろ]から一[ひと]つ食[た]べたので、残[のこ]りは九[ここの]つです。',
        translation: ['Karena saya makan satu dari kantong isi sepuluh, sisanya sembilan buah.', 'I ate one from the bag of ten, so nine are left.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan dan arti yang tepat untuk 九[ここの]つ.', 'Choose the right reading and meaning of 九[ここの]つ.'],
        '九[ここの]つ',
        [
          ['ここのつ · sembilan buah', 'ここのつ · nine things'],
          ['きゅうつ · sembilan buah', 'きゅうつ · nine things'],
          ['ななつ · tujuh buah', 'ななつ · seven things'],
          ['いつつ · lima buah', 'いつつ · five things'],
        ],
        0,
        [
          ['Benar! 九つ dibaca ここのつ dan berarti sembilan buah.', 'Correct! 九つ is read ここのつ and means nine things.'],
          ['きゅうつ tidak digunakan untuk seri 〜つ.', 'きゅうつ is not used in the 〜つ counter series.'],
          ['ななつ adalah 七つ (tujuh buah).', 'ななつ is 七つ (seven things).'],
          ['いつつ adalah 五つ (lima buah).', 'いつつ is 五つ (five things).'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi hitungan sederhana berikut.', 'Complete this simple subtraction statement.'],
        'りんごが十個[じゅっこ]ありましたが、一[ひと]つあげたので今[いま]は（　　）です。',
        [
          ['九[ここの]つ', '九[ここの]つ'],
          ['八[やっ]つ', '八[やっ]つ'],
          ['七[なな]つ', '七[なな]つ'],
          ['五[いつ]つ', '五[いつ]つ'],
        ],
        0,
        [
          ['Tepat! Sepuluh dikurangi satu menyisakan 九[ここの]つ (sembilan buah).', 'Correct! Ten minus one leaves 九[ここの]つ (nine).'],
          ['八つ adalah delapan.', '八つ is eight.'],
          ['七つ adalah tujuh.', '七つ is seven.'],
          ['五つ adalah lima.', '五つ is five.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V339',
    meaning: ['sepuluh buah (benda kecil)', 'ten (small objects)'],
    usage: [
      'Menghitung sepuluh benda kecil/berbentuk padat (telur, buah, permen, kotak kecil) memakai satuan 個[こ]. Dalam percakapan sehari-hari dibaca じゅっこ (atau baku じっこ).',
      'Counts ten small or compact objects (eggs, fruit, candies, small boxes) using the counter 個[こ]. Spoken じゅっこ (formal じっこ).',
    ],
    guide: {
      pos: 'counter',
      register: 'neutral',
      collocations: [
        { ja: '卵[たまご]十個[じゅっこ]入[い]り', translation: ['telur kemasan isi sepuluh', 'a ten-pack of eggs'] },
        { ja: '飴[あめ]を十個[じゅっこ]', translation: ['sepuluh butir permen', 'ten candies'] },
      ],
      trap: {
        note: [
          'Untuk penghitung asli 〜つ, angka 10 adalah とお (tanpa つ!). Mulai angka 10 ke atas untuk benda kecil, orang lebih sering memakai 〜個 (十個 じゅっこ, 十一個 じゅういっこ).',
          'In the native 〜つ series, 10 is とお (no つ!). From 10 upward, 〜個 (十個 じゅっこ, 十一個) is the everyday counter for small objects.',
        ],
        wrong: '十[じゅう]つ',
        right: '十個[じゅっこ] / 十[とお]',
      },
      kanjiLinks: [{ character: '十', meaning: ['sepuluh', 'ten'] }],
    },
    examples: [
      {
        context: ['Belanja mingguan', 'Weekly grocery run'],
        ja: 'スーパーで卵[たまご]を十個[じゅっこ]買[か]いました。',
        translation: ['Saya membeli sepuluh butir telur di supermarket.', 'I bought ten eggs at the supermarket.'],
      },
      {
        context: ['Membeli gyoza', 'Ordering dumplings'],
        ja: '焼[や]き餃子[ぎょうざ]を十個[じゅっこ]お持[も]ち帰[かえ]りでください。',
        translation: ['Saya minta sepuluh buah gyoza panggang untuk dibawa pulang.', 'Ten pan-fried dumplings to go, please.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 十個[じゅっこ].', 'Choose the right meaning for 十個[じゅっこ].'],
        '十個[じゅっこ]',
        [
          ['sepuluh buah (benda kecil)', 'ten (small objects)'],
          ['satu buah (benda kecil)', 'one (small object)'],
          ['sepuluh lembar', 'ten flat items'],
          ['sepuluh batang', 'ten long items'],
        ],
        0,
        [
          ['Benar! 十 (10) + 個 (satuan benda kecil) = sepuluh buah.', 'Correct! 十 (10) + 個 (counter for small objects) = ten small objects.'],
          ['Satu buah kecil adalah 一個[いっこ].', 'One small object is 一個[いっこ].'],
          ['Sepuluh lembar adalah 十枚[じゅうまい].', 'Ten flat items is 十枚[じゅうまい].'],
          ['Sepuluh batang adalah 十本[じゅっぽん].', 'Ten long items is 十本[じゅっぽん].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat di kasir supermarket berikut.', 'Complete this sentence about a carton of eggs.'],
        'このパックには新[あたら]しい卵[たまご]が（　　）入[はい]っています。',
        [
          ['十個[じゅっこ]', '十個[じゅっこ]'],
          ['一枚[いちまい]', '一枚[いちまい]'],
          ['一本[いっぽん]', '一本[いっぽん]'],
          ['百円[ひゃくえん]', '百円[ひゃくえん]'],
        ],
        0,
        [
          ['Tepat! Telur dihitung dengan 個 → 十個[じゅっこ].', 'Correct! Eggs are counted with 個 → 十個[じゅっこ].'],
          ['一枚 untuk benda tipis seperti kertas atau baju.', '一枚 is for flat things like paper or shirts.'],
          ['一本 untuk benda panjang seperti botol atau pensil.', '一本 is for long items like bottles or pencils.'],
          ['百円 adalah nominal harga, bukan jumlah telur.', '百円 is a price, not an egg count.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V340',
    meaning: ['satu lembar; satu helai', 'one flat item'],
    usage: [
      'Penghitung 枚[まい] khusus untuk benda tipis dan pipih: kertas, tiket, kartu, foto, piring, kemeja, rok, roti tawar.',
      'The counter 枚[まい] counts thin, flat objects: paper, tickets, cards, photos, plates, shirts, skirts, and slices of bread.',
    ],
    guide: {
      pos: 'counter',
      register: 'neutral',
      collocations: [
        { ja: '切符[きっぷ]を一枚[いちまい]', translation: ['satu lembar tiket', 'one ticket'] },
        { ja: 'シャツを一枚[いちまい]買[か]う', translation: ['membeli satu helai kemeja', 'to buy one shirt'] },
      ],
      kanjiLinks: [{ character: '一', meaning: ['satu', 'one'] }],
    },
    examples: [
      {
        context: ['Di loket bioskop', 'At the movie ticket counter'],
        ja: '大人[おとな]のチケットを一枚[いちまい]お願[ねが]いします。',
        translation: ['Saya minta satu lembar tiket dewasa.', 'One adult ticket, please.'],
      },
      {
        context: ['Di toko pakaian', 'At a clothing store'],
        ja: '夏用[なつよう]の白[しろ]いTシャツを一枚[いちまい]買[か]いました。',
        translation: ['Saya membeli satu helai kaus putih untuk musim panas.', 'I bought one white T-shirt for summer.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Benda manakah yang tepat dihitung dengan 一枚[いちまい]?', 'Which item is properly counted with 一枚[いちまい]?'],
        '一枚[いちまい]',
        [
          ['benda tipis/pipih (tiket, kertas, kemeja)', 'thin, flat objects (tickets, paper, shirts)'],
          ['benda panjang (botol, payung, pensil)', 'long objects (bottles, umbrellas, pencils)'],
          ['benda bulat kecil (apel, permen)', 'small round objects (apples, candies)'],
          ['kendaraan bermotor (mobil, sepeda)', 'vehicles (cars, bicycles)'],
        ],
        0,
        [
          ['Benar! 枚[まい] adalah penghitung benda tipis dan pipih.', 'Correct! 枚[まい] counts thin, flat objects.'],
          ['Benda panjang memakai 本[ほん].', 'Long objects take 本[ほん].'],
          ['Benda bulat kecil memakai 個[こ].', 'Small round objects take 個[こ].'],
          ['Kendaraan memakai 台[だい].', 'Vehicles take 台[だい].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih penghitung yang tepat untuk foto.', 'Choose the right counter for a photograph.'],
        '記念[きねん]にみんなで写真[しゃしん]を（　　）撮[と]りましょう。',
        [
          ['一枚[いちまい]', '一枚[いちまい]'],
          ['一本[いっぽん]', '一本[いっぽん]'],
          ['一個[いっこ]', '一個[いっこ]'],
          ['一円[いちえん]', '一円[いちえん]'],
        ],
        0,
        [
          ['Tepat! Foto adalah benda lembaran sehingga dihitung dengan 一枚[いちまい].', 'Correct! Photos are flat items counted with 一枚[いちまい].'],
          ['一本 untuk benda panjang seperti pensil atau botol.', '一本 is for long cylindrical items.'],
          ['一個 untuk benda kecil 3 dimensi.', '一個 is for small 3D objects.'],
          ['一円 adalah 1 yen.', '一円 is 1 yen.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V341',
    meaning: ['satu batang; satu botol', 'one long cylindrical item'],
    usage: [
      'Penghitung 本[ほん] untuk benda panjang dan silindris: pensil, payung, botol, pisang, pohon, bahkan perjalanan kereta/bus. Perhatikan perubahan bunyi: 1本 = いっぽん, 3本 = さんぼん, 6本 = ろっぽん, 8本 = はっぽん, 10本 = じゅっぽん.',
      'The counter 本[ほん] counts long, cylindrical objects: pens, umbrellas, bottles, bananas, trees, and trains/buses. Watch sound changes: 1 = いっぽん, 3 = さんぼん, 6 = ろっぽん, 8 = はっぽん, 10 = じゅっぽん.',
    ],
    guide: {
      pos: 'counter',
      register: 'neutral',
      collocations: [
        { ja: '水[みず]を一本[いっぽん]買[か]う', translation: ['membeli sebotol air', 'to buy one bottle of water'] },
        { ja: '傘[かさ]を一本[いっぽん]持[も]つ', translation: ['membawa satu payung', 'to carry one umbrella'] },
      ],
      trap: {
        note: [
          'Meski menggunakan kanji 本 ("buku"), sebagai satuan penggolong 一本[いっぽん] TIDAK dipakai untuk buku (buku memakai 冊[さつ]), melainkan untuk benda panjang seperti botol, pulpen, dan payung.',
          'Even though it uses the kanji 本 ("book"), the counter 一本[いっぽん] is NOT for books (books use 冊[さつ]); it counts long objects like bottles, pens, and umbrellas.',
        ],
        wrong: '本[ほん]を一本[いっぽん]買[か]いました',
        right: 'ペンを一本[いっぽん]買[か]いました',
      },
      kanjiLinks: [
        { character: '一', meaning: ['satu', 'one'] },
        { character: '本', meaning: ['satuan benda panjang; buku', 'long-object counter; book'] },
      ],
    },
    examples: [
      {
        context: ['Di minimarket', 'At a convenience store'],
        ja: 'のどが渇[かわ]いたので、冷[つめ]たいお茶[ちゃ]を一本[いっぽん]買[か]いました。',
        translation: ['Karena haus, saya membeli sebotol teh dingin.', 'I was thirsty, so I bought a bottle of cold tea.'],
      },
      {
        context: ['Di toko alat tulis', 'At a stationery shop'],
        ja: '黒[くろ]いボールペンを一本[いっぽん]ください。',
        translation: ['Saya minta satu batang pulpen hitam.', 'One black ballpoint pen, please.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Benda manakah yang dihitung dengan 一本[いっぽん]?', 'Which item is counted with 一本[いっぽん]?'],
        '一本[いっぽん]',
        [
          ['benda panjang (botol, pulpen, payung)', 'long objects (bottles, pens, umbrellas)'],
          ['buku dan majalah', 'books and magazines'],
          ['baju dan kertas', 'shirts and paper'],
          ['telur dan apel', 'eggs and apples'],
        ],
        0,
        [
          ['Benar! 一本[いっぽん] dipakai untuk benda panjang/silindris.', 'Correct! 一本[いっぽん] counts long cylindrical items.'],
          ['Buku dihitung dengan 冊[さつ].', 'Books are counted with 冊[さつ].'],
          ['Baju dan kertas dihitung dengan 枚[まい].', 'Shirts and paper use 枚[まい].'],
          ['Telur dan apel dihitung dengan 個[こ] atau 〜つ.', 'Eggs and apples use 個[こ] or 〜つ.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih satuan yang tepat untuk sebotol jus.', 'Choose the right counter for a bottle of juice.'],
        'スーパーでオレンジジュースを（　　）買[か]いました。',
        [
          ['一本[いっぽん]', '一本[いっぽん]'],
          ['一枚[いちまい]', '一枚[いちまい]'],
          ['一個[いっこ]', '一個[いっこ]'],
          ['一円[いちえん]', '一円[いちえん]'],
        ],
        0,
        [
          ['Tepat! Botol minuman dihitung dengan 本 → 一本[いっぽん].', 'Correct! Bottled drinks are counted with 本 → 一本[いっぽん].'],
          ['一枚 untuk benda tipis seperti kertas.', '一枚 is for flat objects.'],
          ['一個 untuk benda bulat/kotak kecil.', '一個 is for small compact objects.'],
          ['一円 adalah 1 yen.', '一円 is 1 yen.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V342',
    meaning: ['satu buah (benda kecil)', 'one small item'],
    usage: [
      'Penghitung 個[こ] untuk satu benda kecil tiga dimensi (buah, telur, penghapus, bola, kotak kecil). Dibaca いっこ dengan konsonan rangkap っ.',
      'The counter 個[こ] for one small three-dimensional object (fruit, egg, eraser, ball, small box). Read いっこ with a small っ.',
    ],
    guide: {
      pos: 'counter',
      register: 'neutral',
      collocations: [
        { ja: 'りんご一個[いっこ]百円[ひゃくえん]', translation: ['apel 100 yen per buah', '100 yen per apple'] },
        { ja: '消[け]しゴムを一個[いっこ]', translation: ['satu buah penghapus', 'one eraser'] },
      ],
      kanjiLinks: [{ character: '一', meaning: ['satu', 'one'] }],
    },
    examples: [
      {
        context: ['Melihat harga buah', 'Checking fruit prices'],
        ja: 'このりんごは一個[いっこ]百五十円[ひゃくごじゅうえん]です。',
        translation: ['Apel ini harganya 150 yen per buah.', 'These apples are 150 yen each.'],
      },
      {
        context: ['Memasak sarapan', 'Cooking breakfast'],
        ja: '毎朝[まいあさ]、ゆで卵[たまご]を一個[いっこ]食[た]べます。',
        translation: ['Setiap pagi saya makan satu butir telur rebus.', 'I eat one boiled egg every morning.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan dan arti yang tepat untuk 一個[いっこ].', 'Choose the right reading and meaning of 一個[いっこ].'],
        '一個[いっこ]',
        [
          ['いっこ · satu buah (benda kecil)', 'いっこ · one small object'],
          ['いちこ · satu buah', 'いちこ · one object'],
          ['いっぽん · satu batang', 'いっぽん · one long object'],
          ['いちまい · satu lembar', 'いちまい · one flat item'],
        ],
        0,
        [
          ['Benar! 一個 dibaca いっこ dan menghitung satu benda kecil.', 'Correct! 一個 is read いっこ and counts one small object.'],
          ['いち + こ berubah menjadi konsonan rangkap いっこ.', 'いち + こ assimilates to いっこ.'],
          ['いっぽん ditulis 一本.', 'いっぽん is written 一本.'],
          ['いちまい ditulis 一枚.', 'いちまい is written 一枚.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih satuan yang tepat untuk satu buah penghapus.', 'Choose the right counter for one eraser.'],
        '文房具屋[ぶんぼうぐや]で白[しろ]い消[け]しゴムを（　　）買[か]いました。',
        [
          ['一個[いっこ]', '一個[いっこ]'],
          ['一本[いっぽん]', '一本[いっぽん]'],
          ['一枚[いちまい]', '一枚[いちまい]'],
          ['一人[ひとり]', '一人[ひとり]'],
        ],
        0,
        [
          ['Tepat! Penghapus adalah benda kecil berbentuk kotak → 一個[いっこ].', 'Correct! An eraser is a small compact object → 一個[いっこ].'],
          ['一本 dipakai untuk benda panjang seperti pensil.', '一本 is for long items like pencils.'],
          ['一枚 dipakai untuk benda tipis seperti kertas.', '一枚 is for flat objects like paper.'],
          ['一人 dipakai untuk menghitung orang.', '一人 counts people.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V343',
    meaning: ['toko; kedai', 'shop; store'],
    usage: [
      'Kata umum untuk segala jenis toko maupun kedai/restoran. Bentuk sopan sehari-harinya sangat sering ditambah awalan お menjadi お店[みせ].',
      'General word for any shop, store, or eatery. Very frequently softened with the polite prefix お as お店[みせ].',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: 'パンの店[みせ]', translation: ['toko roti', 'a bakery / bread shop'] },
        { ja: '店[みせ]に入[はい]る', translation: ['masuk ke toko', 'to enter a shop'] },
      ],
      kanjiLinks: [{ character: '店', meaning: ['toko', 'shop; store'] }],
    },
    examples: [
      {
        context: ['Rekomendasi kuliner', 'Recommending a shop'],
        ja: '駅[えき]の近[ちか]くに新[あたら]しいケーキの店[みせ]ができました。',
        translation: ['Di dekat stasiun baru saja buka toko kue yang baru.', 'A new cake shop just opened near the station.'],
      },
      {
        context: ['Jam operasional', 'Store hours'],
        ja: 'この店[みせ]は夜[よる]九時[くじ]まで開[あ]いています。',
        translation: ['Toko ini buka sampai jam sembilan malam.', 'This store is open until nine at night.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 店[みせ].', 'Choose the right meaning for 店[みせ].'],
        '店[みせ]',
        [
          ['toko; kedai', 'shop; store'],
          ['staf toko', 'shop clerk'],
          ['barang dagangan', 'merchandise'],
          ['pasar tradisional', 'market'],
        ],
        0,
        [
          ['Benar! 店[みせ] berarti toko atau kedai.', 'Correct! 店[みせ] means shop or store.'],
          ['Staf toko adalah 店員[てんいん].', 'Shop clerk is 店員[てんいん].'],
          ['Barang dagangan adalah 商品[しょうひん].', 'Merchandise is 商品[しょうひん].'],
          ['Pasar adalah 市場[いちば].', 'Market is 市場[いちば].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang jam tutup toko berikut.', 'Complete this sentence about a store’s closing day.'],
        'あの靴[くつ]の（　　）は水曜日[すいようび]が休[やす]みです。',
        [
          ['店[みせ]', '店[みせ]'],
          ['値段[ねだん]', '値段[ねだん]'],
          ['色[いろ]', '色[いろ]'],
          ['お金[かね]', 'お金[かね]'],
        ],
        0,
        [
          ['Tepat! 靴の店 berarti toko sepatu.', 'Correct! 靴の店 means shoe shop.'],
          ['値段 berarti harga.', '値段 means price.'],
          ['色 berarti warna.', '色 means color.'],
          ['お金 berarti uang.', 'お金 means money.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V344',
    meaning: ['pramuniaga; staf toko', 'shop clerk; store staff'],
    usage: [
      'Menyebut pegawai yang bekerja di toko atau restoran (店 "toko" + 員 "anggota/staf"). Saat menyapa langsung, orang biasa memanggil すみません atau 店員さん.',
      'Refers to someone working at a shop or restaurant (店 "shop" + 員 "staff"). When calling out politely, people say すみません or 店員さん.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '店員[てんいん]に聞[き]く', translation: ['bertanya kepada staf toko', 'to ask a shop clerk'] },
        { ja: '親切[しんせつ]な店員[てんいん]', translation: ['pramuniaga yang ramah', 'a kind store clerk'] },
      ],
      kanjiLinks: [{ character: '店', meaning: ['toko', 'shop; store'] }],
    },
    examples: [
      {
        context: ['Mencari ukuran', 'Asking for a size'],
        ja: 'サイズが見[み]つからなかったので、店員[てんいん]に聞[き]きました。',
        translation: ['Karena ukurannya tidak ketemu, saya bertanya kepada pramuniaga.', 'I could not find my size, so I asked a store clerk.'],
      },
      {
        context: ['Kerja paruh waktu', 'Part-time job'],
        ja: '姉[あね]は週末[しゅうまつ]に本屋[ほんや]の店員[てんいん]として働[はたら]いています。',
        translation: ['Kakak perempuan saya bekerja sebagai staf toko buku di akhir pekan.', 'My older sister works as a bookstore clerk on weekends.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 店員[てんいん].', 'Choose the right meaning for 店員[てんいん].'],
        '店員[てんいん]',
        [
          ['pramuniaga; staf toko', 'shop clerk; store staff'],
          ['pelanggan; tamu', 'customer'],
          ['toko serba ada', 'department store'],
          ['produk; barang', 'product'],
        ],
        0,
        [
          ['Benar! 店員[てんいん] berarti staf atau pramuniaga toko.', 'Correct! 店員[てんいん] means shop clerk.'],
          ['Pelanggan adalah お客[きゃく]さん.', 'Customer is お客[きゃく]さん.'],
          ['Toko serba ada adalah デパート.', 'Department store is デパート.'],
          ['Produk adalah 商品[しょうひん].', 'Product is 商品[しょうひん].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang keramahan staf toko berikut.', 'Complete this sentence about helpful store staff.'],
        'このカフェの（　　）さんはいつも笑顔[えがお]で挨拶[あいさつ]してくれます。',
        [
          ['店員[てんいん]', '店員[てんいん]'],
          ['商品[しょうひん]', '商品[しょうひん]'],
          ['市場[いちば]', '市場[いちば]'],
          ['値段[ねだん]', '値段[ねだん]'],
        ],
        0,
        [
          ['Tepat! 店員さん berarti staf kafe/toko yang melayani pelanggan.', 'Correct! 店員さん refers to the café staff greeting customers.'],
          ['商品 berarti barang dagangan.', '商品 means merchandise.'],
          ['市場 berarti pasar.', '市場 means market.'],
          ['値段 berarti harga.', '値段 means price.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V345',
    meaning: ['toserba; department store', 'department store'],
    usage: [
      'Serapan dari bahasa Inggris "department store". Di Jepang, department store besar (seperti Isetan, Takashimaya) terkenal dengan lantai bawah tanah (デパ地下) yang menjual makanan dan oleh-oleh berkualitas tinggi.',
      'Loanword from "department store." Major Japanese department stores are famous for their basement food halls (デパ地下) selling gourmet foods and gifts.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: 'デパートで服[ふく]を買[か]う', translation: ['membeli baju di department store', 'to buy clothes at a department store'] },
        { ja: 'デパートの屋上[おくじょう]', translation: ['atap gedung department store', 'department store rooftop'] },
      ],
    },
    examples: [
      {
        context: ['Belanja akhir pekan', 'Weekend shopping'],
        ja: '日曜日[にちようび]に友達[ともだち]と駅前[えきまえ]のデパートへ買[か]い物[もの]に行[い]きました。',
        translation: ['Pada hari Minggu saya pergi berbelanja ke department store depan stasiun bersama teman.', 'On Sunday I went shopping with a friend at the department store by the station.'],
      },
      {
        context: ['Mencari hadiah', 'Buying a gift'],
        ja: 'デパートの地下[ちか]で有名[ゆうめい]なお菓子[かし]を買[か]いました。',
        translation: ['Saya membeli kue terkenal di lantai bawah tanah department store.', 'I bought famous sweets in the department store basement.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk デパート.', 'Choose the right meaning for デパート.'],
        'デパート',
        [
          ['toserba; department store', 'department store'],
          ['apartemen', 'apartment'],
          ['minimarket 24 jam', 'convenience store'],
          ['pasar ikan', 'fish market'],
        ],
        0,
        [
          ['Benar! デパート adalah department store.', 'Correct! デパート means department store.'],
          ['Apartemen adalah アパート (perhatikan huruf awal ア vs デ).', 'Apartment is アパート (watch ア vs デ).'],
          ['Minimarket adalah コンビニ.', 'Convenience store is コンビニ.'],
          ['Pasar adalah 市場[いちば].', 'Market is 市場[いちば].'],
        ],
        { skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang gedung belanja bertingkat berikut.', 'Complete this sentence about a multi-floor shopping building.'],
        'あの（　　）の五階[ごかい]にはレストランと本屋[ほんや]があります。',
        [
          ['デパート', 'デパート'],
          ['ズボン', 'ズボン'],
          ['シャツ', 'シャツ'],
          ['スカート', 'スカート'],
        ],
        0,
        [
          ['Tepat! Gedung bertingkat yang memiliki lantai 5 berisi restoran dan toko buku adalah デパート.', 'Correct! A multi-floor store with a 5th-floor restaurant and bookstore is a デパート.'],
          ['ズボン berarti celana panjang.', 'ズボン means trousers.'],
          ['シャツ berarti kemeja.', 'シャツ means shirt.'],
          ['スカート berarti rok.', 'スカート means skirt.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V346',
    meaning: ['supermarket', 'supermarket'],
    usage: [
      'Kependekan dari スーパーマーケット. Tempat utama membeli bahan masakan harian (sayur, daging, ikan, bumbu) dengan harga lebih hemat dibanding minimarket.',
      'Short for スーパーマーケット. The main place to buy daily groceries (produce, meat, fish, seasonings) at lower prices than convenience stores.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '近所[きんじょ]のスーパー', translation: ['supermarket di lingkungan sekitar', 'neighborhood supermarket'] },
        { ja: 'スーパーで食材[しょくざい]を買[か]う', translation: ['membeli bahan makanan di supermarket', 'to buy groceries at the supermarket'] },
      ],
    },
    examples: [
      {
        context: ['Menyiapkan makan malam', 'Preparing dinner'],
        ja: '仕事[しごと]の帰[かえ]りにスーパーへ寄[よ]って野菜[やさい]を買[か]います。',
        translation: ['Sepulang kerja saya mampir ke supermarket untuk membeli sayuran.', 'I stop by the supermarket on my way home from work to buy vegetables.'],
      },
      {
        context: ['Diskon sore', 'Evening discount'],
        ja: 'このスーパーは夜[よる]八時[はちじ]からお弁当[べんとう]が安[やす]くなります。',
        translation: ['Di supermarket ini bento menjadi lebih murah mulai jam delapan malam.', 'Bento boxes get discounted from 8 p.m. at this supermarket.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa arti kata スーパー dalam konteks belanja?', 'What does スーパー mean in a shopping context?'],
        'スーパー',
        [
          ['supermarket', 'supermarket'],
          ['department store', 'department store'],
          ['toko pakaian', 'clothing store'],
          ['kemeja', 'shirt'],
        ],
        0,
        [
          ['Benar! スーパー adalah kependekan dari supermarket.', 'Correct! スーパー is short for supermarket.'],
          ['Department store adalah デパート.', 'Department store is デパート.'],
          ['Toko pakaian adalah 服屋[ふくや].', 'Clothing store is 服屋[ふくや].'],
          ['Kemeja adalah シャツ.', 'Shirt is シャツ.'],
        ],
        { skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih tempat yang paling tepat untuk membeli bahan masakan harian berikut.', 'Choose the best place for buying daily cooking ingredients.'],
        '今晩[こんばん]はカレーを作[つく]るので、（　　）で肉[にく]とにんじんを買[か]います。',
        [
          ['スーパー', 'スーパー'],
          ['靴下[くつした]', '靴下[くつした]'],
          ['帽子[ぼうし]', '帽子[ぼうし]'],
          ['値段[ねだん]', '値段[ねだん]'],
        ],
        0,
        [
          ['Tepat! Daging dan wortel untuk memasak biasa dibeli di スーパー.', 'Correct! Meat and carrots for cooking are bought at a スーパー.'],
          ['靴下 berarti kaus kaki.', '靴下 means socks.'],
          ['帽子 berarti topi.', '帽子 means hat.'],
          ['値段 berarti harga.', '値段 means price.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V347',
    meaning: ['minimarket', 'convenience store'],
    usage: [
      'Kependekan dari コンビニエンスストア. Umumnya buka 24 jam dan menyediakan makanan siap saji, kopi, ATM, fotokopi, hingga layanan kirim paket dan bayar tagihan.',
      'Short for コンビニエンスストア. Typically open 24 hours with ready-to-eat meals, coffee, ATMs, copiers, parcel shipping, and bill payment.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '二十四時間[にじゅうよじかん]のコンビニ', translation: ['minimarket 24 jam', 'a 24-hour convenience store'] },
        { ja: 'コンビニのお弁当[べんとう]', translation: ['bento minimarket', 'convenience store bento'] },
      ],
    },
    examples: [
      {
        context: ['Tengah malam', 'Late at night'],
        ja: '家[いえ]のすぐそばにコンビニがあるので、夜遅[よるおそ]くでも安心[あんしん]です。',
        translation: ['Karena ada minimarket tepat di dekat rumah, larut malam pun tetap tenang.', 'There is a convenience store right near my home, so even late at night it is reassuring.'],
      },
      {
        context: ['Mencetak dokumen', 'Printing documents'],
        ja: 'コンビニのコピー機[き]でレポートを印刷[いんさつ]しました。',
        translation: ['Saya mencetak laporan menggunakan mesin fotokopi di minimarket.', 'I printed my report on the copier at the convenience store.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk コンビニ.', 'Choose the right meaning for コンビニ.'],
        'コンビニ',
        [
          ['minimarket', 'convenience store'],
          ['pasar tradisional', 'open-air market'],
          ['stasiun', 'train station'],
          ['bank', 'bank'],
        ],
        0,
        [
          ['Benar! コンビニ berarti minimarket (convenience store).', 'Correct! コンビニ means convenience store.'],
          ['Pasar tradisional adalah 市場[いちば].', 'Open-air market is 市場[いちば].'],
          ['Stasiun adalah 駅[えき].', 'Station is 駅[えき].'],
          ['Bank adalah 銀行[ぎんこう].', 'Bank is 銀行[ぎんこう].'],
        ],
        { skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang toko yang tetap buka dini hari berikut.', 'Complete this sentence about a store open at 2 a.m.'],
        '午前二時[ごぜんにじ]でも開[あ]いている（　　）で水[みず]を買[か]いました。',
        [
          ['コンビニ', 'コンビニ'],
          ['デパート', 'デパート'],
          ['学校[がっこう]', '学校[がっこう]'],
          ['図書館[としょかん]', '図書館[としょかん]'],
        ],
        0,
        [
          ['Tepat! Toko yang buka jam 2 pagi di Jepang adalah コンビニ.', 'Correct! A store open at 2 a.m. in Japan is a コンビニ.'],
          ['デパート biasanya tutup sekitar jam 8 malam.', 'Department stores usually close around 8 p.m.'],
          ['学校 adalah sekolah.', '学校 is school.'],
          ['図書館 adalah perpustakaan.', '図書館 is library.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V348',
    meaning: ['pasar (tradisional/segar)', 'market; marketplace'],
    usage: [
      'Menyebut pasar fisik tempat banyak pedagang menjual bahan segar seperti ikan, sayur, dan buah (朝市・魚市場). Dibaca いちば (bedakan dengan しじょう yang berarti "pasar ekonomi/bisnis").',
      'Refers to a physical marketplace where vendors sell fresh fish, produce, and goods (朝市, 魚市場). Read いちば (distinct from しじょう, "economic market").',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '魚[さかな]の市場[いちば]', translation: ['pasar ikan', 'fish market'] },
        { ja: '朝[あさ]の市場[いちば]へ行[い]く', translation: ['pergi ke pasar pagi', 'to go to the morning market'] },
      ],
      kanjiLinks: [{ character: '市', meaning: ['kota; pasar', 'city; market'] }],
    },
    examples: [
      {
        context: ['Wisata pagi', 'Morning sightseeing'],
        ja: '早起[はやお]きして海[うみ]の近[ちか]くの市場[いちば]で朝[あさ]ごはんを食[た]べました。',
        translation: ['Saya bangun pagi-pagi lalu sarapan di pasar dekat laut.', 'I woke up early and had breakfast at the market near the sea.'],
      },
      {
        context: ['Belanja bahan segar', 'Buying fresh produce'],
        ja: 'この市場[いちば]では地元[じもと]の農家[のうか]が野菜[やさい]を売[う]っています。',
        translation: ['Di pasar ini petani setempat menjual sayuran mereka.', 'Local farmers sell vegetables at this market.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan dan arti yang tepat untuk 市場[いちば].', 'Choose the right reading and meaning of 市場[いちば].'],
        '市場[いちば]',
        [
          ['いちば · pasar tradisional/segar', 'いちば · marketplace; fresh market'],
          ['てんいん · staf toko', 'てんいん · shop clerk'],
          ['しょうひん · barang dagangan', 'しょうひん · merchandise'],
          ['ねだん · harga', 'ねだん · price'],
        ],
        0,
        [
          ['Benar! 市場 dibaca いちば saat menyebut pasar fisik tempat jual beli bahan segar.', 'Correct! 市場 is read いちば for a physical fresh-goods market.'],
          ['てんいん adalah 店員.', 'てんいん is 店員.'],
          ['しょうひん adalah 商品.', 'しょうひん is 商品.'],
          ['ねだん adalah 値段.', 'ねだん is 値段.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang tempat membeli ikan segar subuh hari berikut.', 'Complete this sentence about buying fresh fish at dawn.'],
        '料理人[りょうりにん]は毎朝[まいあさ]早[はや]く（　　）へ魚[さかな]を仕入[しい]れに行[い]きます。',
        [
          ['市場[いちば]', '市場[いちば]'],
          ['帽子[ぼうし]', '帽子[ぼうし]'],
          ['靴[くつ]', '靴[くつ]'],
          ['色[いろ]', '色[いろ]'],
        ],
        0,
        [
          ['Tepat! Koki pergi ke 市場[いちば] (pasar) pagi-pagi untuk membeli stok ikan segar.', 'Correct! Chefs head to the 市場[いちば] (market) early to source fresh fish.'],
          ['帽子 berarti topi.', '帽子 means hat.'],
          ['靴 berarti sepatu.', '靴 means shoes.'],
          ['色 berarti warna.', '色 means color.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V349',
    meaning: ['barang dagangan; produk', 'merchandise; goods; product'],
    usage: [
      'Menyebut barang-barang yang dijual di toko atau situs belanja (商 "dagang" + 品 "barang"). Lebih spesifik pada konteks jual-beli dibanding 物[もの] ("benda" secara umum).',
      'Refers to goods sold in a store or online (商 "commerce" + 品 "article"). More specific to retail than general 物[もの] ("thing").',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '人気[にんき]の商品[しょうひん]', translation: ['produk populer', 'a popular product'] },
        { ja: '新[あたら]しい商品[しょうひん]', translation: ['produk baru', 'a new product'] },
      ],
      kanjiLinks: [{ character: '品', meaning: ['barang; kualitas', 'goods; article'] }],
    },
    examples: [
      {
        context: ['Melihat rak toko', 'Browsing store shelves'],
        ja: 'この棚[たな]の商品[しょうひん]は全部[ぜんぶ]半額[はんがく]です。',
        translation: ['Semua barang dagangan di rak ini diskon setengah harga.', 'All merchandise on this shelf is half price.'],
      },
      {
        context: ['Belanja daring', 'Online shopping'],
        ja: '注文[ちゅうもん]した商品[しょうひん]が明日[あした]家[いえ]に届[とど]きます。',
        translation: ['Barang yang saya pesan akan tiba di rumah besok.', 'The item I ordered will arrive at my house tomorrow.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 商品[しょうひん].', 'Choose the right meaning for 商品[しょうひん].'],
        '商品[しょうひん]',
        [
          ['barang dagangan; produk', 'merchandise; goods'],
          ['staf toko', 'shop clerk'],
          ['uang kertas', 'paper money'],
          ['pakaian', 'clothes'],
        ],
        0,
        [
          ['Benar! 商品[しょうひん] berarti barang dagangan atau produk.', 'Correct! 商品[しょうひん] means merchandise or product.'],
          ['Staf toko adalah 店員[てんいん].', 'Shop clerk is 店員[てんいん].'],
          ['Uang adalah お金[かね].', 'Money is お金[かね].'],
          ['Pakaian adalah 服[ふく].', 'Clothes is 服[ふく].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi papan pengumuman di toko berikut.', 'Complete this sign inside a store.'],
        '壊[こわ]れやすい（　　）ですので、手[て]に取[と]るときはお気[き]をつけください。',
        [
          ['商品[しょうひん]', '商品[しょうひん]'],
          ['市場[いちば]', '市場[いちば]'],
          ['円[えん]', '円[えん]'],
          ['店員[てんいん]', '店員[てんいん]'],
        ],
        0,
        [
          ['Tepat! 壊れやすい商品 berarti barang dagangan yang mudah pecah.', 'Correct! 壊れやすい商品 means fragile merchandise.'],
          ['市場 berarti pasar.', '市場 means market.'],
          ['円 berarti yen.', '円 means yen.'],
          ['店員 berarti staf toko.', '店員 means shop clerk.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V350',
    meaning: ['pakaian; baju', 'clothes; clothing'],
    usage: [
      'Kata umum untuk pakaian sehari-hari. Kata kerja pasangannya adalah 着[き]る (memakai baju); juga sering muncul dalam bentuk 洋服[ようふく] (pakaian bergaya Barat).',
      'General word for clothes. Pairs with the verb 着[き]る (to put on / wear); also appears in compounds like 洋服[ようふく] (Western-style clothes).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '服[ふく]を着[き]る', translation: ['memakai pakaian', 'to wear clothes'] },
        { ja: '服[ふく]を選[えら]ぶ', translation: ['memilih baju', 'to choose clothes'] },
      ],
      kanjiLinks: [{ character: '服', meaning: ['pakaian', 'clothing'] }],
    },
    examples: [
      {
        context: ['Musim dingin tiba', 'Winter approaching'],
        ja: '寒[さむ]くなってきたので、暖[あたた]かい服[ふく]を買[か]いに行[い]きます。',
        translation: ['Karena cuaca mulai dingin, saya pergi membeli pakaian hangat.', 'It is getting cold, so I am going to buy warm clothes.'],
      },
      {
        context: ['Memuji teman', 'Complimenting a friend'],
        ja: '今日[きょう]着[き]ている服[ふく]、とても似合[にあ]っていますね。',
        translation: ['Pakaian yang kamu pakai hari ini sangat cocok untukmu, ya.', 'The clothes you are wearing today look great on you.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 服[ふく].', 'Choose the right meaning for 服[ふく].'],
        '服[ふく]',
        [
          ['pakaian; baju', 'clothes; clothing'],
          ['sepatu', 'shoes'],
          ['topi', 'hat'],
          ['warna', 'color'],
        ],
        0,
        [
          ['Benar! 服[ふく] berarti pakaian.', 'Correct! 服[ふく] means clothes.'],
          ['Sepatu adalah 靴[くつ].', 'Shoes is 靴[くつ].'],
          ['Topi adalah 帽子[ぼうし].', 'Hat is 帽子[ぼうし].'],
          ['Warna adalah 色[いろ].', 'Color is 色[いろ].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang mencuci pakaian berikut.', 'Complete this sentence about drying clothes.'],
        '雨[あめ]にぬれた（　　）を早[はや]く着替[きが]えました。',
        [
          ['服[ふく]', '服[ふく]'],
          ['値段[ねだん]', '値段[ねだん]'],
          ['店[みせ]', '店[みせ]'],
          ['お金[かね]', 'お金[かね]'],
        ],
        0,
        [
          ['Tepat! 着替える (berganti pakaian) berpasangan dengan 服[ふく].', 'Correct! 着替える (to change clothes) pairs with 服[ふく].'],
          ['値段 berarti harga.', '値段 means price.'],
          ['店 berarti toko.', '店 means shop.'],
          ['お金 berarti uang.', 'お金 means money.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V351',
    meaning: ['sepatu', 'shoes'],
    usage: [
      'Kata umum untuk sepatu (sepatu kets, sepatu kulit, dll.). Kata kerja pasangannya adalah 履[は]く (memakai untuk bagian bawah tubuh) dan 脱[ぬ]ぐ (melepas), BUKAN 着る.',
      'General word for shoes. Pairs with 履[は]く (to put on footwear/lower-body wear) and 脱[ぬ]ぐ (to take off)—never 着る.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '靴[くつ]を履[は]く', translation: ['memakai sepatu', 'to put on shoes'] },
        { ja: '玄関[げんかん]で靴[くつ]を脱[ぬ]ぐ', translation: ['melepas sepatu di pintu masuk', 'to take off shoes at the entrance'] },
      ],
      trap: {
        note: [
          'Di bahasa Jepang, kata kerja "memakai" berbeda menurut bagian tubuh: atas tubuh (服・シャツ) memakai 着る, bawah tubuh (靴・靴下・ズボン・スカート) memakai 履[は]く, kepala (帽子) memakai かぶる.',
          'Japanese uses different verbs for "to wear": upper body (服, シャツ) = 着る; lower body/feet (靴, 靴下, ズボン, スカート) = 履[は]く; head (帽子) = かぶる.',
        ],
        wrong: '靴[くつ]を着[き]ます',
        right: '靴[くつ]を履[は]きます',
      },
      kanjiLinks: [{ character: '靴', meaning: ['sepatu', 'shoes'] }],
    },
    examples: [
      {
        context: ['Bertamu ke rumah orang Jepang', 'Visiting a Japanese home'],
        ja: '日本[にほん]の家[いえ]に入[はい]るときは、玄関[げんかん]で靴[くつ]を脱[ぬ]ぎます。',
        translation: ['Saat masuk ke rumah di Jepang, kita melepas sepatu di area pintu masuk.', 'When entering a Japanese home, you take off your shoes at the entryway.'],
      },
      {
        context: ['Mencoba sepatu di toko', 'Trying on shoes'],
        ja: '歩[ある]きやすい軽[かる]い靴[くつ]を探[さが]しています。',
        translation: ['Saya sedang mencari sepatu ringan yang nyaman untuk berjalan.', 'I am looking for light shoes that are easy to walk in.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 靴[くつ].', 'Choose the right meaning for 靴[くつ].'],
        '靴[くつ]',
        [
          ['sepatu', 'shoes'],
          ['kaus kaki', 'socks'],
          ['celana panjang', 'trousers'],
          ['topi', 'hat'],
        ],
        0,
        [
          ['Benar! 靴[くつ] berarti sepatu.', 'Correct! 靴[くつ] means shoes.'],
          ['Kaus kaki adalah 靴下[くつした].', 'Socks is 靴下[くつした].'],
          ['Celana panjang adalah ズボン.', 'Trousers is ズボン.'],
          ['Topi adalah 帽子[ぼうし].', 'Hat is 帽子[ぼうし].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih kata kerja yang tepat untuk memakai sepatu.', 'Choose the right verb for putting on shoes.'],
        '出[で]かける前[まえ]に玄関[げんかん]で靴[くつ]を（　　）。',
        [
          ['履[は]きます', '履[は]きます'],
          ['着[き]ます', '着[き]ます'],
          ['かぶります', 'かぶります'],
          ['かけます', 'かけます'],
        ],
        0,
        [
          ['Tepat! Sepatu (bagian kaki) memakai kata kerja 履[は]きます.', 'Correct! Shoes take the verb 履[は]きます.'],
          ['着ます dipakai untuk atasan seperti kemeja atau jaket.', '着ます is for upper-body clothing.'],
          ['かぶります dipakai untuk topi.', 'かぶります is for hats.'],
          ['かけます dipakai untuk kacamata.', 'かけます is for glasses.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V352',
    meaning: ['kaus kaki', 'socks'],
    usage: [
      'Secara harfiah 靴 ("sepatu") + 下 ("di bawah") = "yang dipakai di dalam/bawah sepatu". Sama seperti sepatu, kata kerja pasangannya adalah 履[は]く.',
      'Literally 靴 ("shoes") + 下 ("under") = what you wear inside shoes. Like shoes, it pairs with the verb 履[は]く.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '白[しろ]い靴下[くつした]', translation: ['kaus kaki putih', 'white socks'] },
        { ja: '靴下[くつした]を履[は]く', translation: ['memakai kaus kaki', 'to put on socks'] },
      ],
      kanjiLinks: [
        { character: '靴', meaning: ['sepatu', 'shoes'] },
        { character: '下', meaning: ['bawah', 'under; below'] },
      ],
    },
    examples: [
      {
        context: ['Bersiap ke sekolah', 'Getting ready for school'],
        ja: '靴下[くつした]が片方[かたほう]見[み]つかりません。',
        translation: ['Sebelah kaus kaki saya tidak ketemu.', 'I cannot find one of my socks.'],
      },
      {
        context: ['Musim dingin', 'Cold weather'],
        ja: '足[あし]が冷[つめ]たいので、厚[あつ]い靴下[くつした]を買[か]いました。',
        translation: ['Karena kaki saya dingin, saya membeli kaus kaki tebal.', 'My feet get cold, so I bought thick socks.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 靴下[くつした].', 'Choose the right meaning for 靴下[くつした].'],
        '靴下[くつした]',
        [
          ['kaus kaki', 'socks'],
          ['sepatu', 'shoes'],
          ['rok', 'skirt'],
          ['kemeja', 'shirt'],
        ],
        0,
        [
          ['Benar! 靴 (sepatu) + 下 (bawah) = kaus kaki.', 'Correct! 靴 (shoes) + 下 (under) = socks.'],
          ['Sepatu adalah 靴[くつ].', 'Shoes is 靴[くつ].'],
          ['Rok adalah スカート.', 'Skirt is スカート.'],
          ['Kemeja adalah シャツ.', 'Shirt is シャツ.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang barang yang dipakai sebelum sepatu berikut.', 'Complete this sentence about what you wear before shoes.'],
        '靴[くつ]を履[は]く前[まえ]に、まず（　　）を履[は]きます。',
        [
          ['靴下[くつした]', '靴下[くつした]'],
          ['帽子[ぼうし]', '帽子[ぼうし]'],
          ['デパート', 'デパート'],
          ['値段[ねだん]', '値段[ねだん]'],
        ],
        0,
        [
          ['Tepat! Sebelum memakai sepatu, kita memakai 靴下[くつした] (kaus kaki).', 'Correct! Before putting on shoes, you put on 靴下[くつした] (socks).'],
          ['帽子 adalah topi (di kepala).', '帽子 is a hat (worn on the head).'],
          ['デパート adalah department store.', 'デパート is a department store.'],
          ['値段 adalah harga.', '値段 is price.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V353',
    meaning: ['topi', 'hat; cap'],
    usage: [
      'Menyebut berbagai jenis penutup kepala (topi pet, topi rimba, kupluk). Kata kerja pasangannya adalah かぶる (memakai di kepala).',
      'Covers all kinds of headwear (caps, sun hats, beanies). Pairs with the verb かぶる (to put on one’s head).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '帽子[ぼうし]をかぶる', translation: ['memakai topi', 'to wear a hat'] },
        { ja: '帽子[ぼうし]を脱[ぬ]ぐ', translation: ['melepas topi', 'to take off a hat'] },
      ],
    },
    examples: [
      {
        context: ['Cuaca terik', 'Sunny day'],
        ja: '今日[きょう]は日差[ひざ]しが強[つよ]いので、帽子[ぼうし]をかぶって出[で]かけます。',
        translation: ['Hari ini sinar mataharinya terik, jadi saya keluar memakai topi.', 'The sun is strong today, so I am going out wearing a hat.'],
      },
      {
        context: ['Mencari teman', 'Spotting a friend'],
        ja: '赤[あか]い帽子[ぼうし]をかぶっている人[ひと]が弟[おとうと]です。',
        translation: ['Orang yang memakai topi merah itu adalah adik laki-laki saya.', 'The person wearing the red hat is my younger brother.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 帽子[ぼうし].', 'Choose the right meaning for 帽子[ぼうし].'],
        '帽子[ぼうし]',
        [
          ['topi', 'hat; cap'],
          ['kemeja', 'shirt'],
          ['sepatu', 'shoes'],
          ['celana panjang', 'trousers'],
        ],
        0,
        [
          ['Benar! 帽子[ぼうし] berarti topi.', 'Correct! 帽子[ぼうし] means hat or cap.'],
          ['Kemeja adalah シャツ.', 'Shirt is シャツ.'],
          ['Sepatu adalah 靴[くつ].', 'Shoes is 靴[くつ].'],
          ['Celana panjang adalah ズボン.', 'Trousers is ズボン.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih kata kerja yang benar untuk mengenakan topi.', 'Choose the right verb for wearing a hat.'],
        '外[そと]は寒[さむ]いので、暖[あたた]かい帽子[ぼうし]を（　　）ください。',
        [
          ['かぶって', 'かぶって'],
          ['履[は]いて', '履[は]いて'],
          ['着[き]て', '着[き]て'],
          ['売[う]って', '売[う]って'],
        ],
        0,
        [
          ['Tepat! Penutup kepala seperti topi memakai kata kerja かぶる → かぶって.', 'Correct! Hats use the verb かぶる → かぶって.'],
          ['履いて dipakai untuk sepatu, kaus kaki, dan celana.', '履いて is for footwear and lower-body garments.'],
          ['着て dipakai untuk baju/jaket.', '着て is for tops and jackets.'],
          ['売って berarti menjual.', '売って means selling.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V354',
    meaning: ['kemeja', 'shirt'],
    usage: [
      'Serapan dari bahasa Inggris "shirt", biasanya mengacu pada kemeja berkancing (sedangkan kaus oblong disebut Tシャツ). Kata kerja pasangannya adalah 着[き]る.',
      'Loanword from "shirt," typically referring to a button-up shirt (a T-shirt is Tシャツ). Pairs with the verb 着[き]る.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '白[しろ]いシャツを着[き]る', translation: ['memakai kemeja putih', 'to wear a white shirt'] },
        { ja: 'シャツにアイロンをかける', translation: ['menyetrika kemeja', 'to iron a shirt'] },
      ],
    },
    examples: [
      {
        context: ['Persiapan wawancara', 'Preparing for an interview'],
        ja: '明日[あした]の面接[めんせつ]のために新[あたら]しい白[しろ]いシャツを買[か]いました。',
        translation: ['Saya membeli kemeja putih baru untuk wawancara besok.', 'I bought a new white shirt for tomorrow’s interview.'],
      },
      {
        context: ['Di toko pakaian', 'At a clothing shop'],
        ja: 'この青[あお]いシャツは洗濯[せんたく]してもすぐ乾[かわ]きます。',
        translation: ['Kemeja biru ini cepat kering setelah dicuci.', 'This blue shirt dries quickly after washing.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk シャツ.', 'Choose the right meaning for シャツ.'],
        'シャツ',
        [
          ['kemeja', 'shirt'],
          ['celana panjang', 'trousers'],
          ['rok', 'skirt'],
          ['sepatu', 'shoes'],
        ],
        0,
        [
          ['Benar! シャツ berarti kemeja.', 'Correct! シャツ means shirt.'],
          ['Celana panjang adalah ズボン.', 'Trousers is ズボン.'],
          ['Rok adalah スカート.', 'Skirt is スカート.'],
          ['Sepatu adalah 靴[くつ].', 'Shoes is 靴[くつ].'],
        ],
        { skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat di ruang pas toko pakaian berikut.', 'Complete this sentence at a clothing store fitting room.'],
        'この（　　）はMサイズでちょうどいいです。一枚[いちまい]買[か]います。',
        [
          ['シャツ', 'シャツ'],
          ['市場[いちば]', '市場[いちば]'],
          ['店員[てんいん]', '店員[てんいん]'],
          ['お金[かね]', 'お金[かね]'],
        ],
        0,
        [
          ['Tepat! Kemeja (シャツ) memiliki ukuran M dan dihitung dengan 一枚[いちまい].', 'Correct! A shirt (シャツ) comes in size M and is counted with 一枚[いちまい].'],
          ['市場 berarti pasar.', '市場 means market.'],
          ['店員 berarti staf toko.', '店員 means shop clerk.'],
          ['お金 berarti uang.', 'お金 means money.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V355',
    meaning: ['celana panjang', 'pants; trousers'],
    usage: [
      'Kata sehari-hari umum untuk celana panjang (dari bahasa Prancis "jupon"). Di toko fashion modern sering juga disebut パンツ. Kata kerja pasangannya adalah 履[は]く.',
      'Standard everyday word for pants or trousers (from French "jupon"; fashion stores also say パンツ). Pairs with the verb 履[は]く.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '黒[くろ]いズボンを履[は]く', translation: ['memakai celana hitam', 'to wear black pants'] },
        { ja: 'ズボンのポケット', translation: ['saku celana', 'trouser pocket'] },
      ],
    },
    examples: [
      {
        context: ['Di ruang coba', 'In the fitting room'],
        ja: 'このズボンは少[すこ]し長[なが]いので、裾[すそ]を直[なお]してもらいました。',
        translation: ['Celana ini agak kepanjangan, jadi saya minta potong bagian bawahnya.', 'These pants were a bit long, so I had them hemmed.'],
      },
      {
        context: ['Mencari kunci', 'Looking for keys'],
        ja: '家[いえ]の鍵[かぎ]はズボンのポケットに入[い]れました。',
        translation: ['Kunci rumah saya masukkan ke saku celana.', 'I put the house key in my pants pocket.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk ズボン.', 'Choose the right meaning for ズボン.'],
        'ズボン',
        [
          ['celana panjang', 'pants; trousers'],
          ['rok', 'skirt'],
          ['kemeja', 'shirt'],
          ['topi', 'hat'],
        ],
        0,
        [
          ['Benar! ズボン berarti celana panjang.', 'Correct! ズボン means pants or trousers.'],
          ['Rok adalah スカート.', 'Skirt is スカート.'],
          ['Kemeja adalah シャツ.', 'Shirt is シャツ.'],
          ['Topi adalah 帽子[ぼうし].', 'Hat is 帽子[ぼうし].'],
        ],
        { skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang berpakaian untuk mendaki gunung berikut.', 'Complete this sentence about dressing for a hike.'],
        '山[やま]を歩[ある]くときは、動[うご]きやすい（　　）を履[は]いたほうがいいです。',
        [
          ['ズボン', 'ズボン'],
          ['帽子[ぼうし]', '帽子[ぼうし]'],
          ['シャツ', 'シャツ'],
          ['値段[ねだん]', '値段[ねだん]'],
        ],
        0,
        [
          ['Tepat! 履く dipakai untuk bawahan, sehingga ズボン (celana) adalah pilihan tepat.', 'Correct! 履く pairs with lower-body wear, making ズボン (pants) the right fit.'],
          ['帽子 memakai kata kerja かぶる.', '帽子 takes かぶる.'],
          ['シャツ memakai kata kerja 着る.', 'シャツ takes 着る.'],
          ['値段 berarti harga.', '値段 means price.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V356',
    meaning: ['rok', 'skirt'],
    usage: [
      'Serapan dari bahasa Inggris "skirt". Termasuk pakaian bagian bawah tubuh sehingga kata kerja pasangannya adalah 履[は]く (bukan 着る).',
      'Loanword from "skirt." Because it is worn on the lower body, it pairs with the verb 履[は]く (never 着る).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '長[なが]いスカート', translation: ['rok panjang', 'a long skirt'] },
        { ja: 'スカートを履[は]く', translation: ['memakai rok', 'to wear a skirt'] },
      ],
    },
    examples: [
      {
        context: ['Belanja di mal', 'Shopping at the mall'],
        ja: '妹[いもうと]は春[はる]らしい明[あか]るい色[いろ]のスカートを買[か]いました。',
        translation: ['Adik perempuan saya membeli rok berwarna cerah bernuansa musim semi.', 'My younger sister bought a bright spring-colored skirt.'],
      },
      {
        context: ['Berangkat ke pesta', 'Getting ready for a party'],
        ja: '今日[きょう]は黒[くろ]いスカートに白[しろ]いシャツを合[あ]わせました。',
        translation: ['Hari ini saya memadukan rok hitam dengan kemeja putih.', 'Today I paired a black skirt with a white shirt.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk スカート.', 'Choose the right meaning for スカート.'],
        'スカート',
        [
          ['rok', 'skirt'],
          ['celana panjang', 'trousers'],
          ['kaus kaki', 'socks'],
          ['kemeja', 'shirt'],
        ],
        0,
        [
          ['Benar! スカート berarti rok.', 'Correct! スカート means skirt.'],
          ['Celana panjang adalah ズボン.', 'Trousers is ズボン.'],
          ['Kaus kaki adalah 靴下[くつした].', 'Socks is 靴下[くつした].'],
          ['Kemeja adalah シャツ.', 'Shirt is シャツ.'],
        ],
        { skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat saat memilih pakaian di butik berikut.', 'Complete this remark while browsing a boutique.'],
        '風[かぜ]が強[つよ]い日[ひ]は、短[みじか]い（　　）よりズボンのほうが安心[あんしん]です。',
        [
          ['スカート', 'スカート'],
          ['スーパー', 'スーパー'],
          ['コンビニ', 'コンビニ'],
          ['デパート', 'デパート'],
        ],
        0,
        [
          ['Tepat! 短いスカート (rok pendek) dikontraskan langsung dengan ズボン (celana panjang).', 'Correct! 短いスカート (short skirt) contrasts directly with ズボン (pants).'],
          ['スーパー adalah supermarket.', 'スーパー is supermarket.'],
          ['コンビニ adalah minimarket.', 'コンビニ is convenience store.'],
          ['デパート adalah department store.', 'デパート is department store.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V357',
    meaning: ['warna', 'color'],
    usage: [
      'Menyebut warna secara umum (何色ですか = warnanya apa?). Juga sering muncul dalam frasa 色々[いろいろ] ("bermacam-macam").',
      'General word for color (何色ですか = what color is it?). Also appears in the common word 色々[いろいろ] ("various").',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '好[す]きな色[いろ]', translation: ['warna favorit', 'favorite color'] },
        { ja: '色[いろ]を選[えら]ぶ', translation: ['memilih warna', 'to choose a color'] },
      ],
      kanjiLinks: [{ character: '色', meaning: ['warna', 'color'] }],
    },
    examples: [
      {
        context: ['Memilih koper', 'Choosing a suitcase'],
        ja: 'このカバンは黒[くろ]と赤[あか]と白[しろ]の三[みっ]つの色[いろ]があります。',
        translation: ['Tas ini tersedia dalam tiga warna: hitam, merah, dan putih.', 'This bag comes in three colors: black, red, and white.'],
      },
      {
        context: ['Obrolan ringan', 'Small talk'],
        ja: '一番[いちばん]好[す]きな色[いろ]は何色[なにいろ]ですか。',
        translation: ['Warna apa yang paling kamu sukai?', 'What is your favorite color?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 色[いろ].', 'Choose the right meaning for 色[いろ].'],
        '色[いろ]',
        [
          ['warna', 'color'],
          ['harga', 'price'],
          ['pakaian', 'clothes'],
          ['toko', 'shop'],
        ],
        0,
        [
          ['Benar! 色[いろ] berarti warna.', 'Correct! 色[いろ] means color.'],
          ['Harga adalah 値段[ねだん].', 'Price is 値段[ねだん].'],
          ['Pakaian adalah 服[ふく].', 'Clothes is 服[ふく].'],
          ['Toko adalah 店[みせ].', 'Shop is 店[みせ].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi pertanyaan di toko pakaian berikut.', 'Complete this question at a clothing store.'],
        'すみません、このシャツはほかの（　　）もありますか。',
        [
          ['色[いろ]', '色[いろ]'],
          ['円[えん]', '円[えん]'],
          ['市場[いちば]', '市場[いちば]'],
          ['店員[てんいん]', '店員[てんいん]'],
        ],
        0,
        [
          ['Tepat! ほかの色もありますか berarti "Apakah ada warna lain juga?".', 'Correct! ほかの色もありますか means "Do you have other colors too?"'],
          ['円 berarti yen.', '円 means yen.'],
          ['市場 berarti pasar.', '市場 means market.'],
          ['店員 berarti staf toko.', '店員 means shop clerk.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V358',
    meaning: ['hitam (kata benda)', 'black (noun)'],
    usage: [
      'Bentuk kata benda untuk warna hitam (黒が好きです = suka warna hitam, 黒のコート = mantel berwarna hitam). Untuk bentuk kata sifat langsung di depan benda, gunakan 黒い (黒い靴 = sepatu hitam).',
      'Noun form for the color black (黒が好きです = I like black, 黒のコート = a black coat). The i-adjective form is 黒い (黒い靴 = black shoes).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '黒[くろ]のズボン', translation: ['celana warna hitam', 'black trousers'] },
        { ja: '黒[くろ]と白[しろ]', translation: ['hitam dan putih', 'black and white'] },
      ],
      nuance: [
        {
          compareTerm: '黒い',
          compareReading: 'くろい',
          diff: [
            '黒 adalah kata benda warna ("warna hitam": 黒をください, 黒の靴); 黒い adalah kata sifat-i ("berwarna hitam": 黒い靴).',
            '黒 is the color noun ("black": 黒をください, 黒の靴); 黒い is the i-adjective ("black": 黒い靴).',
          ],
        },
      ],
      kanjiLinks: [{ character: '黒', meaning: ['hitam', 'black'] }],
    },
    examples: [
      {
        context: ['Memilih warna tas', 'Picking a bag color'],
        ja: '汚[よご]れが目立[めだ]たないので、黒[くろ]を選[えら]びました。',
        translation: ['Karena noda tidak mudah terlihat, saya memilih warna hitam.', 'Stains do not show easily, so I chose black.'],
      },
      {
        context: ['Gaya busana', 'Fashion preference'],
        ja: '私[わたし]のクローゼットには黒[くろ]の服[ふく]が多[おお]いです。',
        translation: ['Di lemari saya banyak pakaian berwarna hitam.', 'There are a lot of black clothes in my closet.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 黒[くろ].', 'Choose the right meaning for 黒[くろ].'],
        '黒[くろ]',
        [
          ['hitam', 'black'],
          ['putih', 'white'],
          ['merah', 'red'],
          ['biru', 'blue'],
        ],
        0,
        [
          ['Benar! 黒[くろ] berarti warna hitam.', 'Correct! 黒[くろ] means black.'],
          ['Putih adalah 白[しろ].', 'White is 白[しろ].'],
          ['Merah adalah 赤[あか].', 'Red is 赤[あか].'],
          ['Biru adalah 青[あお].', 'Blue is 青[あお].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi percakapan saat memilih warna pulpen berikut.', 'Complete this exchange when choosing a pen color.'],
        '赤[あか]と（　　）のボールペンを一本[いっぽん]ずつ買[か]いました。',
        [
          ['黒[くろ]', '黒[くろ]'],
          ['店[みせ]', '店[みせ]'],
          ['靴[くつ]', '靴[くつ]'],
          ['円[えん]', '円[えん]'],
        ],
        0,
        [
          ['Tepat! Pulpen merah (赤) dan hitam (黒) masing-masing satu batang.', 'Correct! One red (赤) and one black (黒) ballpoint pen.'],
          ['店 berarti toko.', '店 means shop.'],
          ['靴 berarti sepatu.', '靴 means shoes.'],
          ['円 berarti yen.', '円 means yen.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V359',
    meaning: ['putih (kata benda)', 'white (noun)'],
    usage: [
      'Bentuk kata benda untuk warna putih (白が似合う = cocok memakai warna putih, 白のシャツ = kemeja warna putih). Bentuk kata sifat-i adalah 白い.',
      'Noun form for the color white (白が似合う = white suits you, 白のシャツ = a white shirt). The i-adjective form is 白い.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '白[しろ]のスニーカー', translation: ['sepatu kets putih', 'white sneakers'] },
        { ja: '白[しろ]が似合[にあ]う', translation: ['cocok memakai warna putih', 'white looks good on someone'] },
      ],
      kanjiLinks: [{ character: '白', meaning: ['putih', 'white'] }],
    },
    examples: [
      {
        context: ['Di toko sepatu', 'At a shoe store'],
        ja: 'このデザインなら、黒[くろ]より白[しろ]のほうが爽[さわ]やかです。',
        translation: ['Kalau desain ini, warna putih terlihat lebih segar daripada hitam.', 'For this design, white looks fresher than black.'],
      },
      {
        context: ['Memilih kaus', 'Choosing a T-shirt'],
        ja: '夏[なつ]は涼[すず]しく見[み]えるので、白[しろ]のTシャツをよく買[か]います。',
        translation: ['Di musim panas saya sering membeli kaus warna putih karena tampak sejuk.', 'In summer I often buy white T-shirts because they look cool.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 白[しろ].', 'Choose the right meaning for 白[しろ].'],
        '白[しろ]',
        [
          ['putih', 'white'],
          ['hitam', 'black'],
          ['merah', 'red'],
          ['kuning', 'yellow'],
        ],
        0,
        [
          ['Benar! 白[しろ] berarti warna putih.', 'Correct! 白[しろ] means white.'],
          ['Hitam adalah 黒[くろ].', 'Black is 黒[くろ].'],
          ['Merah adalah 赤[あか].', 'Red is 赤[あか].'],
          ['Kuning adalah 黄色[きいろ].', 'Yellow is 黄色[きいろ].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang bendera Jepang berikut.', 'Complete this sentence about the Japanese flag.'],
        '日本[にほん]の国旗[こっき]は（　　）と赤[あか]の二色[にしょく]です。',
        [
          ['白[しろ]', '白[しろ]'],
          ['黒[くろ]', '黒[くろ]'],
          ['服[ふく]', '服[ふく]'],
          ['靴[くつ]', '靴[くつ]'],
        ],
        0,
        [
          ['Tepat! Bendera Jepang terdiri dari dua warna: 白[しろ] (putih) dan 赤[あか] (merah).', 'Correct! Japan’s flag has two colors: 白[しろ] (white) and 赤[あか] (red).'],
          ['黒 berarti hitam.', '黒 means black.'],
          ['服 berarti pakaian.', '服 means clothes.'],
          ['靴 berarti sepatu.', '靴 means shoes.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V360',
    meaning: ['merah (kata benda)', 'red (noun)'],
    usage: [
      'Bentuk kata benda untuk warna merah (赤が好き = suka warna merah, 信号が赤になる = lampu lalu lintas menjadi merah). Bentuk kata sifat-i adalah 赤い.',
      'Noun form for the color red (赤が好き = I like red, 信号が赤になる = the traffic light turns red). The i-adjective form is 赤い.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '信号[しんごう]の赤[あか]', translation: ['lampu merah lalu lintas', 'red traffic light'] },
        { ja: '赤[あか]のセーター', translation: ['sweter warna merah', 'a red sweater'] },
      ],
      kanjiLinks: [{ character: '赤', meaning: ['merah', 'red'] }],
    },
    examples: [
      {
        context: ['Memilih bungkus kado', 'Choosing gift wrap'],
        ja: 'プレゼントのリボンは明[あか]るい赤[あか]にお願[ねが]いします。',
        translation: ['Tolong pita bungkus kadonya warna merah cerah.', 'Please use bright red for the gift ribbon.'],
      },
      {
        context: ['Menyeberang jalan', 'Crossing the street'],
        ja: '信号[しんごう]が赤[あか]に変[か]わったので、止[と]まって待[ま]ちました。',
        translation: ['Karena lampu lalu lintas berubah merah, saya berhenti dan menunggu.', 'The traffic light turned red, so I stopped and waited.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 赤[あか].', 'Choose the right meaning for 赤[あか].'],
        '赤[あか]',
        [
          ['merah', 'red'],
          ['putih', 'white'],
          ['hitam', 'black'],
          ['hijau', 'green'],
        ],
        0,
        [
          ['Benar! 赤[あか] berarti warna merah.', 'Correct! 赤[あか] means red.'],
          ['Putih adalah 白[しろ].', 'White is 白[しろ].'],
          ['Hitam adalah 黒[くろ].', 'Black is 黒[くろ].'],
          ['Hijau adalah 緑[みどり].', 'Green is 緑[みどり].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang warna apel matang berikut.', 'Complete this sentence about the color of ripe strawberries.'],
        'このいちごはきれいな（　　）で、とても甘[あま]そうです。',
        [
          ['赤[あか]', '赤[あか]'],
          ['黒[くろ]', '黒[くろ]'],
          ['白[しろ]', '白[しろ]'],
          ['店[みせ]', '店[みせ]'],
        ],
        0,
        [
          ['Tepat! Stroberi matang berwarna 赤[あか] (merah) cerah.', 'Correct! Ripe strawberries are bright 赤[あか] (red).'],
          ['黒 berarti hitam.', '黒 means black.'],
          ['白 berarti putih.', '白 means white.'],
          ['店 berarti toko.', '店 means shop.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
];
