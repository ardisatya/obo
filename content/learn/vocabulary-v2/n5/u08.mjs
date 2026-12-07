// JLPT N5 Unit 8 — Di restoran (At a Restaurant)
// Single-source bilingual authored module (40 items: V281–V320).
import { bilingualQ } from '../bilingual-unit.mjs';

export default [
  {
    id: 'V281',
    meaning: ['makanan', 'food'],
    usage: [
      'Menyebut segala jenis makanan secara umum (gabungan 食べ dari 食べる + 物 "benda"). Sering muncul dalam pertanyaan selera seperti 好きな食べ物は何ですか.',
      'Refers to food in general (from 食べる "to eat" + 物 "thing"). Frequently appears in questions about tastes, such as 好きな食べ物は何ですか.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '好[す]きな食べ物[たべもの]', translation: ['makanan favorit', 'favorite food'] },
        { ja: '日本[にほん]の食べ物[たべもの]', translation: ['makanan Jepang', 'Japanese food'] },
      ],
      kanjiLinks: [
        { character: '食', meaning: ['makan', 'eat; food'] },
        { character: '物', meaning: ['benda; sesuatu', 'thing'] },
      ],
    },
    examples: [
      {
        context: ['Obrolan perkenalan', 'Getting to know someone'],
        ja: '日本[にほん]の食べ物[たべもの]の中[なか]で何[なに]が一番[いちばん]好[す]きですか。',
        translation: ['Di antara makanan Jepang, apa yang paling Anda sukai?', 'Among Japanese foods, what do you like the best?'],
      },
      {
        context: ['Aturan perpustakaan', 'Library rule'],
        ja: 'ここは食べ物[たべもの]の持[も]ち込[こ]みが禁止[きんし]です。',
        translation: ['Di sini dilarang membawa makanan masuk.', 'Bringing food in here is prohibited.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 食べ物[たべもの].', 'Choose the right meaning for 食べ物[たべもの].'],
        '食べ物[たべもの]',
        [
          ['makanan', 'food'],
          ['minuman', 'beverage'],
          ['pesanan', 'order'],
          ['rasa', 'taste'],
        ],
        0,
        [
          ['Benar! 食べ物[たべもの] (yang dimakan) berarti makanan.', 'Correct! 食べ物[たべもの] (things to eat) means food.'],
          ['Minuman adalah 飲み物[のみもの].', 'Beverage is 飲み物[のみもの].'],
          ['Pesanan adalah 注文[ちゅうもん].', 'Order is 注文[ちゅうもん].'],
          ['Rasa adalah 味[あじ].', 'Taste is 味[あじ].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi pertanyaan tentang selera kuliner berikut.', 'Complete this question about food preferences.'],
        'あなたの一番[いちばん]好[す]きな（　　）は何[なん]ですか。',
        [
          ['食べ物[たべもの]', '食べ物[たべもの]'],
          ['お腹[なか]', 'お腹[なか]'],
          ['おかわり', 'おかわり'],
          ['まずい', 'まずい'],
        ],
        0,
        [
          ['Tepat! 好きな食べ物 berarti makanan kesukaan.', 'Correct! 好きな食べ物 means favorite food.'],
          ['お腹 berarti perut.', 'お腹 means stomach.'],
          ['おかわり berarti tambah porsi.', 'おかわり means another serving.'],
          ['まずい adalah kata sifat (tidak enak).', 'まずい is an adjective (bad-tasting).'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V282',
    meaning: ['minuman', 'drink; beverage'],
    usage: [
      'Menyebut segala jenis minuman (dari 飲む "minum" + 物 "benda"). Di restoran Jepang sering terdengar saat pelayan menawarkan menu minuman pertama kali: お飲み物は何になさいますか.',
      'Refers to beverages in general (飲む "to drink" + 物 "thing"). Commonly heard at Japanese restaurants when servers ask what you would like to drink first.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '冷[つめ]たい飲み物[のみもの]', translation: ['minuman dingin', 'a cold drink'] },
        { ja: 'お飲み物[のみもの]メニュー', translation: ['daftar menu minuman', 'drink menu'] },
      ],
      kanjiLinks: [{ character: '飲', meaning: ['minum', 'drink'] }],
    },
    examples: [
      {
        context: ['Di restoran', 'At a restaurant'],
        ja: 'まずお飲み物[のみもの]を注文[ちゅうもん]しましょうか。',
        translation: ['Bagaimana kalau kita memesan minuman dulu?', 'Shall we order drinks first?'],
      },
      {
        context: ['Hari panas', 'On a hot day'],
        ja: 'とても暑[あつ]いので、冷[つめ]たい飲み物[のみもの]が欲[ほ]しいです。',
        translation: ['Karena panas sekali, saya ingin minuman dingin.', 'It is so hot that I want a cold drink.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa arti kata 飲み物[のみもの]?', 'What does 飲み物[のみもの] mean?'],
        '飲み物[のみもの]',
        [
          ['minuman', 'beverage; drink'],
          ['makanan', 'food'],
          ['sayuran', 'vegetables'],
          ['buah-buahan', 'fruit'],
        ],
        0,
        [
          ['Benar! 飲み物[のみもの] berarti minuman.', 'Correct! 飲み物[のみもの] means beverage or drink.'],
          ['Makanan adalah 食べ物[たべもの].', 'Food is 食べ物[たべもの].'],
          ['Sayuran adalah 野菜[やさい].', 'Vegetables is 野菜[やさい].'],
          ['Buah adalah 果物[くだもの].', 'Fruit is 果物[くだもの].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih kata yang tepat untuk melengkapi pertanyaan di pesta rumah ini.', 'Choose the right word to complete this question at a house party.'],
        'お茶[ちゃ]とジュースとコーヒー、どの（　　）がいいですか。',
        [
          ['飲み物[のみもの]', '飲み物[のみもの]'],
          ['食べ物[たべもの]', '食べ物[たべもの]'],
          ['果物[くだもの]', '果物[くだもの]'],
          ['野菜[やさい]', '野菜[やさい]'],
        ],
        0,
        [
          ['Tepat! Teh, jus, dan kopi semuanya termasuk 飲み物[のみもの] (minuman).', 'Correct! Tea, juice, and coffee are all 飲み物[のみもの] (drinks).'],
          ['食べ物 berarti makanan padat.', '食べ物 means solid food.'],
          ['果物 berarti buah-buahan.', '果物 means fruit.'],
          ['野菜 berarti sayuran.', '野菜 means vegetables.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V283',
    meaning: ['air (dingin / suhu ruang)', 'water (cold or room temperature)'],
    usage: [
      'Menyebut air dingin atau air suhu ruang; di restoran sering diperhalus dengan awalan お menjadi お水 (お水をください). Untuk air panas/mendidih, bahasa Jepang memakai kata berbeda yaitu お湯 (おゆ)!',
      'Refers to cold or room-temperature water; at restaurants often softened to お水 (お水をください). For hot water, Japanese uses a separate word: お湯 (おゆ)!',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: 'お水[みず]をください', translation: ['tolong minta air minum', 'water, please'] },
        { ja: '水[みず]を飲[の]む', translation: ['minum air putih', 'to drink water'] },
      ],
      trap: {
        wrong: ['熱[あつ]い水[みず]をください (untuk meminta air panas)', '熱[あつ]い水[みず]をください (when asking for hot water)'],
        right: ['お湯[ゆ]をください / 冷[つめ]たいお水[みず]をください', 'お湯[ゆ]をください / 冷[つめ]たいお水[みず]をください'],
        note: [
          '水 hanya untuk air dingin atau bersuhu ruang; jika ingin air panas (untuk teh atau kopi), gunakan お湯 (おゆ).',
          '水 is only for cold or room-temperature water; for hot water (for tea or coffee), always use お湯 (おゆ).',
        ],
      },
      nuance: [
        {
          compareTerm: 'お湯',
          compareReading: 'おゆ',
          diff: [
            '水 = air dingin/suhu ruang; お湯 = air panas atau air mendidih.',
            '水 is cold or room-temperature water; お湯 is hot or boiling water.',
          ],
        },
      ],
      kanjiLinks: [{ character: '水', meaning: ['air', 'water'] }],
    },
    examples: [
      {
        context: ['Meminta minum di kedai', 'Asking for water'],
        ja: 'すみません、お水[みず]を一杯[いっぱい]いただけますか。',
        translation: ['Permisi, boleh saya minta segelas air putih?', 'Excuse me, could I have a glass of water?'],
      },
      {
        context: ['Kebiasaan sehat', 'Healthy habit'],
        ja: '朝[あさ]起[お]きたら、まずコップ一杯[いっぱい]の水[みず]を飲[の]みます。',
        translation: ['Setelah bangun pagi, saya terlebih dahulu minum segelas air.', 'After waking up, I first drink a glass of water.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 水[みず].', 'Choose the right meaning for 水[みず].'],
        '水[みず]',
        [
          ['air (dingin / suhu ruang)', 'water (cold / room temperature)'],
          ['air mendidih', 'boiling water'],
          ['teh hitam', 'black tea'],
          ['susu sapi', 'cow’s milk'],
        ],
        0,
        [
          ['Benar! 水[みず] berarti air dingin atau bersuhu ruang.', 'Correct! 水[みず] means cold or room-temperature water.'],
          ['Air panas/mendidih adalah お湯[ゆ].', 'Hot/boiling water is お湯[ゆ].'],
          ['Teh hitam adalah 紅茶[こうちゃ].', 'Black tea is 紅茶[こうちゃ].'],
          ['Susu sapi adalah 牛乳[ぎゅうにゅう].', 'Cow’s milk is 牛乳[ぎゅうにゅう].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi permintaan air minum di restoran Jepang berikut.', 'Complete this request for drinking water at a restaurant.'],
        'すみません、冷[つめ]たい（　　）をもう一杯[いっぱい]ください。',
        [
          ['お水[みず]', 'お水[みず]'],
          ['塩[しお]', '塩[しお]'],
          ['砂糖[さとう]', '砂糖[さとう]'],
          ['肉[にく]', '肉[にく]'],
        ],
        0,
        [
          ['Tepat! 冷たいお水 (air dingin) sangat wajar diminta dengan satuan 一杯 (segelas).', 'Correct! 冷たいお水 (cold water) pairs naturally with 一杯 (one glass).'],
          ['塩 berarti garam.', '塩 means salt.'],
          ['砂糖 berarti gula.', '砂糖 means sugar.'],
          ['肉 berarti daging.', '肉 means meat.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V284',
    meaning: ['teh (terutama teh hijau Jepang)', 'tea (especially Japanese green tea)'],
    usage: [
      'Menyebut teh secara umum dan secara khusus merujuk teh hijau Jepang (緑茶) yang biasa disajikan gratis di restoran Jepang. Untuk teh hitam Barat dipakai 紅茶.',
      'Refers to tea in general and by default Japanese green tea (緑茶) often served free at restaurants. For Western black tea, use 紅茶.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '温[あたた]かいお茶[ちゃ]', translation: ['teh hangat', 'hot/warm tea'] },
        { ja: 'お茶[ちゃ]をいれる', translation: ['menyeduh teh', 'to make/brew tea'] },
      ],
      nuance: [
        {
          compareTerm: '紅茶',
          compareReading: 'こうちゃ',
          diff: [
            'お茶 biasanya merujuk teh hijau Jepang tanpa gula; 紅茶 khusus teh hitam (seperti Earl Grey atau English Breakfast).',
            'お茶 usually means unsweetened Japanese green tea; 紅茶 specifically means black tea.',
          ],
        },
      ],
    },
    examples: [
      {
        context: ['Menjamu tamu', 'Welcoming a guest'],
        ja: 'どうぞ、温[あたた]かいお茶[ちゃ]を飲[の]んでください。',
        translation: ['Silakan minum teh hangatnya.', 'Please have some warm tea.'],
      },
      {
        context: ['Di restoran sushi', 'At a sushi restaurant'],
        ja: '寿司[すし]を食[た]べるときは、いつも緑[みどり]のお茶[ちゃ]を飲[の]みます。',
        translation: ['Saat makan sushi saya selalu minum teh hijau.', 'Whenever I eat sushi, I always drink green tea.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk お茶[ちゃ].', 'Choose the right meaning for お茶[ちゃ].'],
        'お茶[ちゃ]',
        [
          ['teh (umumnya teh hijau Jepang)', 'tea (typically green tea)'],
          ['kopi hitam', 'black coffee'],
          ['jus jeruk', 'orange juice'],
          ['sup hangat', 'warm soup'],
        ],
        0,
        [
          ['Benar! お茶[ちゃ] berarti teh (terutama teh hijau Jepang).', 'Correct! お茶[ちゃ] means tea (especially Japanese green tea).'],
          ['Kopi adalah コーヒー.', 'Coffee is コーヒー.'],
          ['Jus adalah ジュース.', 'Juice is ジュース.'],
          ['Sup adalah スープ.', 'Soup is スープ.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih minuman tradisional Jepang yang biasa menemani kue tradisional (和菓子).', 'Choose the traditional Japanese drink served with wagashi sweets.'],
        '和菓子[わがし]と一緒[いっしょ]に温[あたた]かい（　　）をいただきました。',
        [
          ['お茶[ちゃ]', 'お茶[ちゃ]'],
          ['ビール', 'ビール'],
          ['サラダ', 'サラダ'],
          ['カレー', 'カレー'],
        ],
        0,
        [
          ['Tepat! Kue tradisional Jepang paling serasi disajikan dengan お茶[ちゃ] hangat.', 'Correct! Traditional Japanese sweets pair classically with warm お茶[ちゃ].'],
          ['ビール adalah minuman beralkohol dingin.', 'ビール is cold beer.'],
          ['サラダ adalah makanan (salad).', 'サラダ is a dish (salad).'],
          ['カレー adalah nasi kari.', 'カレー is curry.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V285',
    meaning: ['teh hitam', 'black tea'],
    usage: [
      'Menyebut teh hitam bergaya Barat (secara harfiah 紅 "merah tua" + 茶 "teh", karena warna seduhannya kemerahan). Sering dipesan bersama susu (ミルクティー) atau lemon (レモンティー).',
      'Refers to Western-style black tea (literally 紅 "crimson" + 茶 "tea", from its reddish brew). Often ordered with milk or lemon.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '紅茶[こうちゃ]に砂糖[さとう]を入[い]れる', translation: ['menambahkan gula ke teh hitam', 'to put sugar in black tea'] },
        { ja: 'ホット紅茶[こうちゃ]', translation: ['teh hitam panas', 'hot black tea'] },
      ],
    },
    examples: [
      {
        context: ['Sore hari di kafe', 'Afternoon at a café'],
        ja: 'ケーキと紅茶[こうちゃ]のセットを注文[ちゅうもん]しました。',
        translation: ['Saya memesan paket kue dan teh hitam.', 'I ordered the cake and black tea set.'],
      },
      {
        context: ['Kebiasaan minum', 'Drink preference'],
        ja: '私[わたし]はコーヒーより紅茶[こうちゃ]のほうが好[す]きです。',
        translation: ['Saya lebih suka teh hitam daripada kopi.', 'I like black tea better than coffee.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa arti kata 紅茶[こうちゃ]?', 'What does 紅茶[こうちゃ] mean?'],
        '紅茶[こうちゃ]',
        [
          ['teh hitam', 'black tea'],
          ['susu sapi', 'cow’s milk'],
          ['air putih', 'plain water'],
          ['sup tomat', 'tomato soup'],
        ],
        0,
        [
          ['Benar! 紅茶[こうちゃ] berarti teh hitam.', 'Correct! 紅茶[こうちゃ] means black tea.'],
          ['Susu sapi adalah 牛乳[ぎゅうにゅう].', 'Cow’s milk is 牛乳[ぎゅうにゅう].'],
          ['Air putih adalah 水[みず].', 'Water is 水[みず].'],
          ['Sup adalah スープ.', 'Soup is スープ.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi dialog di kafe tentang pilihan antara kopi dan teh hitam.', 'Complete this café dialogue choosing between coffee and black tea.'],
        'A: 食後[しょくご]はコーヒーですか、（　　）ですか。　B: レモンティーをお願[ねが]いします。',
        [
          ['紅茶[こうちゃ]', '紅茶[こうちゃ]'],
          ['豚肉[ぶたにく]', '豚肉[ぶたにく]'],
          ['野菜[やさい]', '野菜[やさい]'],
          ['うどん', 'うどん'],
        ],
        0,
        [
          ['Tepat! Jawaban レモンティー (teh lemon) adalah variasi dari 紅茶[こうちゃ].', 'Correct! Lemon tea is a type of 紅茶[こうちゃ] (black tea).'],
          ['豚肉 berarti daging babi.', '豚肉 means pork.'],
          ['野菜 berarti sayuran.', '野菜 means vegetables.'],
          ['うどん adalah mi udon.', 'うどん is udon noodles.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V286',
    meaning: ['kopi', 'coffee'],
    usage: [
      'Kata serapan untuk kopi. Di kafe Jepang biasa ditawarkan dalam pilihan ホットコーヒー (panas) atau アイスコーヒー (es kopi), dengan atau tanpa gula/susu.',
      'Loanword for coffee. At Japanese cafés commonly ordered as ホットコーヒー (hot) or アイスコーヒー (iced), black or with sugar/milk.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: 'コーヒーを飲[の]む', translation: ['minum kopi', 'to drink coffee'] },
        { ja: 'アイスコーヒー', translation: ['es kopi', 'iced coffee'] },
      ],
    },
    examples: [
      {
        context: ['Pagi sebelum kerja', 'Before work'],
        ja: '毎朝[まいあさ]、砂糖[さとう]を入れないでブラックコーヒーを飲[の]みます。',
        translation: ['Setiap pagi saya minum kopi hitam tanpa gula.', 'Every morning I drink black coffee without sugar.'],
      },
      {
        context: ['Memesan di kafe', 'Ordering at a café'],
        ja: 'ホットコーヒーを二[ふた]つお願[ねが]いします。',
        translation: ['Tolong dua cangkir kopi panas.', 'Two hot coffees, please.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa arti kata コーヒー?', 'What does コーヒー mean?'],
        'コーヒー',
        [
          ['kopi', 'coffee'],
          ['roti', 'bread'],
          ['kari', 'curry'],
          ['kue', 'cake'],
        ],
        0,
        [
          ['Benar! コーヒー berarti kopi.', 'Correct! コーヒー means coffee.'],
          ['Roti adalah パン.', 'Bread is パン.'],
          ['Kari adalah カレー.', 'Curry is カレー.'],
          ['Kue adalah ケーキ.', 'Cake is ケーキ.'],
        ],
        { skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat di kedai kopi berikut.', 'Complete this sentence at a coffee shop.'],
        '眠[ねむ]いので、濃[こ]い（　　）を一杯[いっぱい]飲[の]みたいです。',
        [
          ['コーヒー', 'コーヒー'],
          ['サラダ', 'サラダ'],
          ['みかん', 'みかん'],
          ['魚[さかな]', '魚[さかな]'],
        ],
        0,
        [
          ['Tepat! Saat mengantuk, orang meminum 濃いコーヒー (kopi kental).', 'Correct! When sleepy, a strong cup of コーヒー hits the spot.'],
          ['サラダ adalah makanan, tidak diminum dengan 一杯.', 'サラダ is food, not drunk by the cup.'],
          ['みかん adalah jeruk mandarin.', 'みかん is mandarin orange.'],
          ['魚 adalah ikan.', '魚 is fish.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V287',
    meaning: ['susu (sapi)', 'milk (cow’s milk)'],
    usage: [
      'Kata sehari-hari di Jepang untuk susu sapi dalam kemasan atau gelas (牛 "sapi" + 乳 "susu"). Untuk krimer/susu tambahan di kopi atau teh, biasanya disebut ミルク.',
      'Everyday Japanese word for fresh cow’s milk in cartons or glasses (牛 "cow" + 乳 "milk"). Milk added to coffee or tea is more often called ミルク.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '牛乳[ぎゅうにゅう]を飲[の]む', translation: ['minum susu', 'to drink milk'] },
        { ja: '温[あたた]かい牛乳[ぎゅうにゅう]', translation: ['susu hangat', 'warm milk'] },
      ],
      nuance: [
        {
          compareTerm: 'ミルク',
          diff: [
            '牛乳 = susu sapi murni yang diminum langsung atau dipakai memasak; ミルク = susu tambahan untuk kopi/teh atau susu formula bayi.',
            '牛乳 is fresh cow’s milk drunk straight or used in cooking; ミルク is milk/creamer for coffee/tea or baby formula.',
          ],
        },
      ],
    },
    examples: [
      {
        context: ['Sarapan pagi', 'Breakfast'],
        ja: '朝[あさ]はパンと卵[たまご]と牛乳[ぎゅうにゅう]をいただきます。',
        translation: ['Pagi hari saya sarapan roti, telur, dan susu.', 'In the morning I have bread, eggs, and milk.'],
      },
      {
        context: ['Belanja di minimarket', 'At the convenience store'],
        ja: '冷蔵庫[れいぞうこ]に牛乳[ぎゅうにゅう]がもうありませんから、買[か]って帰[かえ]ります。',
        translation: ['Susu di kulkas sudah habis, jadi saya beli dulu sebelum pulang.', 'We are out of milk in the fridge, so I will buy some on the way home.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 牛乳[ぎゅうにゅう].', 'Choose the right meaning for 牛乳[ぎゅうにゅう].'],
        '牛乳[ぎゅうにゅう]',
        [
          ['susu sapi', 'cow’s milk'],
          ['daging sapi', 'beef'],
          ['es krim', 'ice cream'],
          ['jus buah', 'fruit juice'],
        ],
        0,
        [
          ['Benar! 牛乳[ぎゅうにゅう] berarti susu sapi.', 'Correct! 牛乳[ぎゅうにゅう] means cow’s milk.'],
          ['Daging sapi adalah 牛肉[ぎゅうにく] (hati-hati 乳 vs 肉!).', 'Beef is 牛肉[ぎゅうにく] (watch 乳 vs 肉!).'],
          ['Es krim adalah アイスクリーム.', 'Ice cream is アイスクリーム.'],
          ['Jus adalah ジュース.', 'Juice is ジュース.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih bahan cair yang tepat untuk melengkapi resep pancake ini.', 'Choose the liquid ingredient for this pancake mix sentence.'],
        'ボウルに卵[たまご]と砂糖[さとう]と（　　）を入[い]れて混[ま]ぜます。',
        [
          ['牛乳[ぎゅうにゅう]', '牛乳[ぎゅうにゅう]'],
          ['寿司[すし]', '寿司[すし]'],
          ['ラーメン', 'ラーメン'],
          ['そば', 'そば'],
        ],
        0,
        [
          ['Tepat! Telur, gula, dan 牛乳[ぎゅうにゅう] (susu) adalah bahan dasar adonan kue.', 'Correct! Eggs, sugar, and 牛乳[ぎゅうにゅう] (milk) are classic batter ingredients.'],
          ['寿司 adalah sushi.', '寿司 is sushi.'],
          ['ラーメン adalah mi ramen.', 'ラーメン is ramen.'],
          ['そば adalah mi soba.', 'そば is soba noodles.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V288',
    meaning: ['jus (buah/minuman ringan)', 'juice'],
    usage: [
      'Kata serapan untuk jus buah (オレンジジュース, りんごジュース). Dalam percakapan santai di Jepang, kadang dipakai pula secara longgar untuk minuman manis non-alkohol di mesin penjual otomatis.',
      'Loanword for fruit juice (オレンジジュース, りんごジュース). In casual Japanese it can also loosely cover sweet non-alcoholic drinks from vending machines.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: 'りんごジュース', translation: ['jus apel', 'apple juice'] },
        { ja: 'オレンジジュース', translation: ['jus jeruk', 'orange juice'] },
      ],
    },
    examples: [
      {
        context: ['Memesan untuk anak', 'Ordering for a child'],
        ja: '子供[こども]にはりんごジュースを一[ひと]つお願[ねが]いします。',
        translation: ['Untuk anak saya tolong satu jus apel.', 'One apple juice for my child, please.'],
      },
      {
        context: ['Di mesin minuman', 'At a vending machine'],
        ja: '喉[のど]が渇[かわ]いたので、自販機[じはんき]で冷[つめ]たいジュースを買[か]いました。',
        translation: ['Karena haus, saya membeli jus dingin di mesin penjual otomatis.', 'I was thirsty, so I bought a cold juice from the vending machine.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa arti kata ジュース?', 'What does ジュース mean?'],
        'ジュース',
        [
          ['jus', 'juice'],
          ['sup', 'soup'],
          ['bir', 'beer'],
          ['es krim', 'ice cream'],
        ],
        0,
        [
          ['Benar! ジュース berarti jus.', 'Correct! ジュース means juice.'],
          ['Sup adalah スープ.', 'Soup is スープ.'],
          ['Bir adalah ビール.', 'Beer is ビール.'],
          ['Es krim adalah アイスクリーム.', 'Ice cream is アイスクリーム.'],
        ],
        { skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih minuman non-alkohol yang biasa dipesan anak-anak di restoran keluarga.', 'Choose the non-alcoholic drink commonly ordered for kids at a family restaurant.'],
        '弟[おとうと]はいつもレストランでみかんの（　　）を飲[の]みます。',
        [
          ['ジュース', 'ジュース'],
          ['ビール', 'ビール'],
          ['塩[しお]', '塩[しお]'],
          ['注文[ちゅうもん]', '注文[ちゅうもん]'],
        ],
        0,
        [
          ['Tepat! みかんのジュース = jus jeruk mandarin.', 'Correct! みかんのジュース means mandarin orange juice.'],
          ['ビール mengandung alkohol, bukan minuman untuk anak-anak.', 'ビール is alcoholic beer, not for kids.'],
          ['塩 berarti garam.', '塩 means salt.'],
          ['注文 berarti pesanan.', '注文 means order.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V289',
    meaning: ['bir', 'beer'],
    usage: [
      'Minuman beralkohol yang sangat umum dipesan di izakaya (kedai makan malam Jepang), sering dengan ungkapan terkenal とりあえずビール (untuk sementara pesan bir dulu). Batas usia legal minum alkohol di Jepang adalah 20 tahun.',
      'Popular alcoholic drink ordered at izakaya, famously in the phrase とりあえずビール ("beer to start with"). The legal drinking age in Japan is 20.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '生[なま]ビール', translation: ['bir draft segar', 'draft beer'] },
        { ja: 'ビールを飲[の]む', translation: ['minum bir', 'to drink beer'] },
      ],
    },
    examples: [
      {
        context: ['Di kedai makan malam', 'At an izakaya'],
        ja: '仕事[しごと]の後[あと]で飲[の]む冷[つめ]たいビールは最高[さいこう]です。',
        translation: ['Bir dingin setelah pulang kerja rasanya luar biasa.', 'A cold beer after work is the best.'],
      },
      {
        context: ['Menolak alkohol', 'Declining alcohol'],
        ja: '私[わたし]はビールが飲[の]めないので、お茶[ちゃ]にします。',
        translation: ['Karena saya tidak bisa minum bir, saya pesan teh saja.', 'I cannot drink beer, so I will have tea instead.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk ビール.', 'Choose the right meaning for ビール.'],
        'ビール',
        [
          ['bir', 'beer'],
          ['gedung bertingkat', 'office building'],
          ['jus buah', 'fruit juice'],
          ['sup hangat', 'warm soup'],
        ],
        0,
        [
          ['Benar! ビール (vokal panjang ー) berarti bir.', 'Correct! ビール (long vowel ー) means beer.'],
          ['Gedung bertingkat ditulis ビル (vokal pendek, tanpa ー!).', 'A building is written ビル (short vowel, no ー!).'],
          ['Jus adalah ジュース.', 'Juice is ジュース.'],
          ['Sup adalah スープ.', 'Soup is スープ.'],
        ],
        { skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat aturan usia legal di Jepang berikut.', 'Complete this sentence about Japan’s legal drinking age.'],
        '日本[にほん]では二十歳[はたち]になるまで（　　）を飲[の]んではいけません。',
        [
          ['ビール', 'ビール'],
          ['牛乳[ぎゅうにゅう]', '牛乳[ぎゅうにゅう]'],
          ['水[みず]', '水[みず]'],
          ['スープ', 'スープ'],
        ],
        0,
        [
          ['Tepat! Di Jepang, minuman beralkohol seperti ビール baru boleh diminum mulai usia 20 tahun.', 'Correct! In Japan, alcoholic drinks like ビール are prohibited until age 20.'],
          ['牛乳 (susu) boleh diminum segala usia.', '牛乳 (milk) is for all ages.'],
          ['水 (air) boleh diminum segala usia.', '水 (water) is for all ages.'],
          ['スープ (sup) adalah makanan cair tanpa alkohol.', 'スープ (soup) is non-alcoholic.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V290',
    meaning: ['roti', 'bread'],
    usage: [
      'Berasal dari kata Portugis "pão". Mencakup roti tawar (食パン), roti isi manis seperti anpan/melonpan, hingga baguette. Toko roti disebut パン屋 (パンや).',
      'Borrowed from Portuguese "pão". Covers sliced sandwich bread (食パン), sweet bakery buns like melonpan, and baguettes. A bakery is パン屋 (パンや).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: 'パンを焼[や]く', translation: ['memanggang roti', 'to toast/bake bread'] },
        { ja: 'パン屋[や]', translation: ['toko roti', 'bakery'] },
      ],
    },
    examples: [
      {
        context: ['Sarapan praktis', 'Quick breakfast'],
        ja: '朝[あさ]はごはんよりパンを食[た]べることが多[おお]いです。',
        translation: ['Pagi hari saya lebih sering sarapan roti daripada nasi.', 'In the morning I eat bread more often than rice.'],
      },
      {
        context: ['Mampir ke toko roti', 'Stopping by a bakery'],
        ja: '駅[えき]の前[まえ]のパン屋[や]で焼[や]きたてのパンを買[か]いました。',
        translation: ['Saya membeli roti yang baru matang di toko roti depan stasiun.', 'I bought freshly baked bread at the bakery in front of the station.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa arti kata パン?', 'What does パン mean?'],
        'パン',
        [
          ['roti', 'bread'],
          ['kue tart', 'cake'],
          ['nasi kari', 'curry rice'],
          ['telur rebus', 'boiled egg'],
        ],
        0,
        [
          ['Benar! パン berarti roti.', 'Correct! パン means bread.'],
          ['Kue adalah ケーキ.', 'Cake is ケーキ.'],
          ['Kari adalah カレー.', 'Curry is カレー.'],
          ['Telur adalah 卵[たまご].', 'Egg is 卵[たまご].'],
        ],
        { skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih makanan yang biasa dipanggang untuk sarapan bersama kopi.', 'Choose the food typically toasted for breakfast with coffee.'],
        'トースターで（　　）を焼[や]いて、ジャムをつけて食[た]べました。',
        [
          ['パン', 'パン'],
          ['寿司[すし]', '寿司[すし]'],
          ['スープ', 'スープ'],
          ['アイスクリーム', 'アイスクリーム'],
        ],
        0,
        [
          ['Tepat! Roti (パン) dipanggang di pemanggang roti lalu diolesi selai.', 'Correct! Bread (パン) is toasted in a toaster and spread with jam.'],
          ['寿司 tidak dipanggang di pemanggang roti.', '寿司 is never toasted in a toaster.'],
          ['スープ adalah sup cair.', 'スープ is liquid soup.'],
          ['アイスクリーム akan meleleh jika dipanggang.', 'アイスクリーム would melt in a toaster.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V291',
    meaning: ['pesanan; memesan', 'order; placing an order'],
    usage: [
      'Menyebut pesanan di restoran, kafe, maupun belanja daring. Sering dijadikan kata kerja 注文する (memesan) dan dipakai pelayan dalam bentuk sopan ご注文はお決まりですか (apakah pesanan Anda sudah siap?).',
      'Refers to an order at a restaurant, café, or online shop. Commonly used as the verb 注文する (to order), and heard politely from servers as ご注文はお決まりですか (are you ready to order?).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '注文[ちゅうもん]する', translation: ['memesan (makanan/barang)', 'to place an order'] },
        { ja: 'ご注文[ちゅうもん]はお決[き]まりですか', translation: ['apakah Anda sudah siap memesan?', 'are you ready to order?'] },
      ],
    },
    examples: [
      {
        context: ['Memanggil pelayan', 'Calling a server'],
        ja: 'すみません、注文[ちゅうもん]をお願[ねが]いします。',
        translation: ['Permisi, saya mau memesan.', 'Excuse me, I would like to order, please.'],
      },
      {
        context: ['Di restoran ramen', 'At a ramen shop'],
        ja: 'タブレットでラーメンと餃子[ぎょうざ]を注文[ちゅうもん]しました。',
        translation: ['Saya memesan ramen dan gyoza melalui tablet.', 'I ordered ramen and gyoza on the tablet.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 注文[ちゅうもん].', 'Choose the right meaning for 注文[ちゅうもん].'],
        '注文[ちゅうもん]',
        [
          ['pesanan; memesan', 'order; placing an order'],
          ['tambah satu porsi', 'another serving'],
          ['rasa masakan', 'taste of food'],
          ['daftar harga', 'price list'],
        ],
        0,
        [
          ['Benar! 注文[ちゅうもん] berarti pesanan (注文する = memesan).', 'Correct! 注文[ちゅうもん] means order (注文する = to order).'],
          ['Tambah porsi adalah おかわり.', 'Another serving is おかわり.'],
          ['Rasa adalah 味[あじ].', 'Taste is 味[あじ].'],
          ['Daftar harga/menu adalah メニュー.', 'Menu is メニュー.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi sapaan khas pelayan restoran Jepang saat datang ke meja tamu.', 'Complete this classic line from a Japanese restaurant server.'],
        '店員[てんいん]：いらっしゃいませ。ご（　　）はお決[き]まりですか。',
        [
          ['注文[ちゅうもん]', '注文[ちゅうもん]'],
          ['野菜[やさい]', '野菜[やさい]'],
          ['果物[くだもの]', '果物[くだもの]'],
          ['お腹[なか]', 'お腹[なか]'],
        ],
        0,
        [
          ['Tepat! ご注文はお決まりですか adalah kalimat standar pelayan menanyakan pesanan.', 'Correct! ご注文はお決まりですか is the standard server phrase asking if you are ready to order.'],
          ['野菜 berarti sayuran.', '野菜 means vegetables.'],
          ['果物 berarti buah.', '果物 means fruit.'],
          ['お腹 berarti perut.', 'お腹 means stomach.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V292',
    meaning: ['telur', 'egg'],
    usage: [
      'Menyebut telur ayam atau telur unggas untuk memasak. Dalam masakan Jepang sangat akrab dalam bentuk 卵焼き (telur dadar gulung) atau ゆで卵 (telur rebus).',
      'Refers to chicken or poultry eggs used in cooking. Very common in Japanese cuisine such as 卵焼き (rolled omelet) and ゆで卵 (boiled egg).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '卵[たまご]を焼[や]く', translation: ['menggoreng / mendadar telur', 'to fry an egg'] },
        { ja: 'ゆで卵[たまご]', translation: ['telur rebus', 'boiled egg'] },
      ],
    },
    examples: [
      {
        context: ['Membuat sarapan', 'Making breakfast'],
        ja: '毎朝[まいあさ]、目玉焼[めだまや]きの卵[たまご]に少[すこ]し塩[しお]をかけて食[た]べます。',
        translation: ['Setiap pagi saya makan telur mata sapi dengan sedikit garam.', 'Every morning I eat a fried egg with a pinch of salt.'],
      },
      {
        context: ['Memesan ramen', 'Ordering ramen'],
        ja: 'ラーメンに味付[あじつ]け卵[たまご]を追加[ついか]しました。',
        translation: ['Saya menambahkan telur rebus berbumbu ke dalam ramen.', 'I added a seasoned soft-boiled egg to my ramen.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa arti kata 卵[たまご]?', 'What does 卵[たまご] mean?'],
        '卵[たまご]',
        [
          ['telur', 'egg'],
          ['ikan', 'fish'],
          ['garam', 'salt'],
          ['gula', 'sugar'],
        ],
        0,
        [
          ['Benar! 卵[たまご] berarti telur.', 'Correct! 卵[たまご] means egg.'],
          ['Ikan adalah 魚[さかな].', 'Fish is 魚[さかな].'],
          ['Garam adalah 塩[しお].', 'Salt is 塩[しお].'],
          ['Gula adalah 砂糖[さとう].', 'Sugar is 砂糖[さとう].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih bahan yang biasa ditambahkan ke topping ramen atau dibuat omelet.', 'Choose the ingredient commonly cooked into omelets or added on top of ramen.'],
        '冷蔵庫[れいぞうこ]から（　　）を二個[にこ]出[だ]して、オムレツを作[つく]りました。',
        [
          ['卵[たまご]', '卵[たまご]'],
          ['紅茶[こうちゃ]', '紅茶[こうちゃ]'],
          ['水[みず]', '水[みず]'],
          ['ビール', 'ビール'],
        ],
        0,
        [
          ['Tepat! Omelet dibuat dari 卵[たまご] (telur) yang dihitung dengan satuan 個 (二個).', 'Correct! An omelet is made from 卵[たまご] (eggs), counted with 個.'],
          ['紅茶 adalah teh hitam.', '紅茶 is black tea.'],
          ['水 adalah air.', '水 is water.'],
          ['ビール adalah bir.', 'ビール is beer.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V293',
    meaning: ['daging', 'meat'],
    usage: [
      'Menyebut daging hewan secara umum (sering diperhalus menjadi お肉 dalam percakapan sehari-hari). Merupakan unsur pembentuk 牛肉 (sapi), 豚肉 (babi), dan 鶏肉 (ayam).',
      'Refers to meat in general (often softened to お肉 in everyday speech). Forms compound words like 牛肉 (beef), 豚肉 (pork), and 鶏肉 (chicken).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '肉[にく]を焼[や]く', translation: ['memanggang daging', 'to grill meat'] },
        { ja: '肉[にく]料理[りょうり]', translation: ['hidangan berbahan daging', 'meat dish'] },
      ],
      kanjiLinks: [{ character: '肉', meaning: ['daging', 'meat'] }],
    },
    examples: [
      {
        context: ['Preferensi makan', 'Dietary preference'],
        ja: '私[わたし]は肉[にく]より魚[さかな]のほうが好[す]きです。',
        translation: ['Saya lebih suka ikan daripada daging.', 'I like fish better than meat.'],
      },
      {
        context: ['Makan malam bersama', 'Dinner out'],
        ja: '今日[きょう]の夜[よる]は友達[ともだち]と焼肉[やきにく]の店[みせ]で肉[にく]を食[た]べます。',
        translation: ['Malam ini saya makan daging di restoran yakiniku bersama teman.', 'Tonight I am eating meat at a yakiniku restaurant with friends.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 肉[にく].', 'Choose the right meaning for 肉[にく].'],
        '肉[にく]',
        [
          ['daging', 'meat'],
          ['ikan', 'fish'],
          ['sayuran', 'vegetable'],
          ['buah', 'fruit'],
        ],
        0,
        [
          ['Benar! 肉[にく] berarti daging.', 'Correct! 肉[にく] means meat.'],
          ['Ikan adalah 魚[さかな].', 'Fish is 魚[さかな].'],
          ['Sayuran adalah 野菜[やさい].', 'Vegetable is 野菜[やさい].'],
          ['Buah adalah 果物[くだもの].', 'Fruit is 果物[くだもの].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang pola makan vegetarian berikut.', 'Complete this sentence about a vegetarian diet.'],
        'ベジタリアンなので、（　　）は食[た]べないで野菜[やさい]を中心[ちゅうしん]に食[た]べます。',
        [
          ['肉[にく]', '肉[にく]'],
          ['果物[くだもの]', '果物[くだもの]'],
          ['水[みず]', '水[みず]'],
          ['パン', 'パン'],
        ],
        0,
        [
          ['Tepat! Seorang vegetarian tidak makan 肉[にく] (daging).', 'Correct! A vegetarian does not eat 肉[にく] (meat).'],
          ['果物 (buah) dimakan oleh vegetarian.', '果物 (fruit) is eaten by vegetarians.'],
          ['水 (air) adalah minuman.', '水 (water) is a drink.'],
          ['パン (roti) bukan daging.', 'パン (bread) is not meat.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V294',
    meaning: ['daging sapi', 'beef'],
    usage: [
      'Gabungan 牛 (ぎゅう = sapi) + 肉 (にく = daging). Bahan utama hidangan populer Jepang seperti 牛丼 (nasi mangkuk daging sapi) dan すき焼き (sukiyaki).',
      'Combines 牛 (cow/ox) + 肉 (meat). The main ingredient in classic Japanese dishes such as 牛丼 (beef bowl) and すき焼き (sukiyaki).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '牛肉[ぎゅうにく]のカレー', translation: ['kari daging sapi', 'beef curry'] },
        { ja: '牛肉[ぎゅうにく]を炒[いた]める', translation: ['menumis daging sapi', 'to stir-fry beef'] },
      ],
    },
    examples: [
      {
        context: ['Di restoran kari', 'At a curry shop'],
        ja: 'この店[みせ]では牛肉[ぎゅうにく]のカレーが一番[いちばん]人気[にんき]です。',
        translation: ['Di restoran ini kari daging sapi paling populer.', 'Beef curry is the most popular dish at this restaurant.'],
      },
      {
        context: ['Memasak di rumah', 'Cooking at home'],
        ja: 'スーパーで安[やす]い牛肉[ぎゅうにく]と玉[たま]ねぎを買[か]いました。',
        translation: ['Saya membeli daging sapi murah dan bawang bombai di supermarket.', 'I bought affordable beef and onions at the supermarket.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 牛肉[ぎゅうにく].', 'Choose the right meaning for 牛肉[ぎゅうにく].'],
        '牛肉[ぎゅうにく]',
        [
          ['daging sapi', 'beef'],
          ['daging babi', 'pork'],
          ['daging ayam', 'chicken meat'],
          ['susu sapi', 'cow’s milk'],
        ],
        0,
        [
          ['Benar! 牛肉[ぎゅうにく] berarti daging sapi.', 'Correct! 牛肉[ぎゅうにく] means beef.'],
          ['Daging babi adalah 豚肉[ぶたにく].', 'Pork is 豚肉[ぶたにく].'],
          ['Daging ayam adalah 鶏肉[とりにく].', 'Chicken meat is 鶏肉[とりにく].'],
          ['Susu sapi adalah 牛乳[ぎゅうにゅう].', 'Cow’s milk is 牛乳[ぎゅうにゅう].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih jenis daging yang digunakan dalam hidangan ステーキ (steak sapi) atau すき焼き.', 'Choose the meat used in sukiyaki and beef steak.'],
        '今夜[こんや]は薄[うす]く切[き]った（　　）ですき焼[や]きを作[つく]ります。',
        [
          ['牛肉[ぎゅうにく]', '牛肉[ぎゅうにく]'],
          ['牛乳[ぎゅうにゅう]', '牛乳[ぎゅうにゅう]'],
          ['果物[くだもの]', '果物[くだもの]'],
          ['砂糖[さとう]', '砂糖[さとう]'],
        ],
        0,
        [
          ['Tepat! Sukiyaki dibuat dengan irisan tipis 牛肉[ぎゅうにく] (daging sapi).', 'Correct! Sukiyaki is made with thinly sliced 牛肉[ぎゅうにく] (beef).'],
          ['牛乳 adalah susu cair, tidak diiris tipis (薄く切った).', '牛乳 is milk, not thinly sliced.'],
          ['果物 adalah buah-buahan.', '果物 is fruit.'],
          ['砂糖 adalah gula.', '砂糖 is sugar.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V295',
    meaning: ['daging babi', 'pork'],
    usage: [
      'Gabungan 豚 (ぶた = babi) + 肉 (にく = daging). Sangat penting dikenali pada menu di Jepang bagi yang menghindari daging babi—misalnya kalimat 豚肉が入っていますか (apakah mengandung daging babi?).',
      'Combines 豚 (pig) + 肉 (meat). Essential to recognize on Japanese menus for dietary needs—e.g. 豚肉が入っていますか (does this contain pork?).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '豚肉[ぶたにく]が入[はい]っていますか', translation: ['apakah mengandung daging babi?', 'does this contain pork?'] },
        { ja: '豚肉[ぶたにく]は食[た]べられません', translation: ['saya tidak bisa makan daging babi', 'I cannot eat pork'] },
      ],
    },
    examples: [
      {
        context: ['Bertanya bahan makanan', 'Checking ingredients'],
        ja: 'すみません、このスープに豚肉[ぶたにく]は入[はい]っていますか。',
        translation: ['Permisi, apakah sup ini mengandung daging babi?', 'Excuse me, does this soup contain pork?'],
      },
      {
        context: ['Memilih menu', 'Choosing from a menu'],
        ja: '私[わたし]は豚肉[ぶたにく]を食[た]べないので、鶏肉[とりにく]の料理[りょうり]にします。',
        translation: ['Karena saya tidak makan daging babi, saya pesan masakan daging ayam.', 'I do not eat pork, so I will order a chicken dish.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 豚肉[ぶたにく].', 'Choose the right meaning for 豚肉[ぶたにく].'],
        '豚肉[ぶたにく]',
        [
          ['daging babi', 'pork'],
          ['daging sapi', 'beef'],
          ['daging ayam', 'chicken meat'],
          ['ikan laut', 'fish'],
        ],
        0,
        [
          ['Benar! 豚肉[ぶたにく] berarti daging babi.', 'Correct! 豚肉[ぶたにく] means pork.'],
          ['Daging sapi adalah 牛肉[ぎゅうにく].', 'Beef is 牛肉[ぎゅうにく].'],
          ['Daging ayam adalah 鶏肉[とりにく].', 'Chicken meat is 鶏肉[とりにく].'],
          ['Ikan adalah 魚[さかな].', 'Fish is 魚[さかな].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi pertanyaan penting saat memeriksa komposisi kaldu di restoran.', 'Complete this important dietary check at a restaurant.'],
        '宗教[しゅうきょう]の理由[りゆう]で（　　）が食[た]べられません。入[はい]っていますか。',
        [
          ['豚肉[ぶたにく]', '豚肉[ぶたにく]'],
          ['野菜[やさい]', '野菜[やさい]'],
          ['果物[くだもの]', '果物[くだもの]'],
          ['お水[みず]', 'お水[みず]'],
        ],
        0,
        [
          ['Tepat! Menanyakan keberadaan 豚肉[ぶたにく] sangat praktis untuk memastikan makanan halal.', 'Correct! Asking about 豚肉[ぶたにく] is a practical real-world restaurant phrase.'],
          ['野菜 adalah sayuran.', '野菜 is vegetables.'],
          ['果物 adalah buah.', '果物 is fruit.'],
          ['お水 adalah air putih.', 'お水 is water.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V296',
    meaning: ['daging ayam', 'chicken (meat)'],
    usage: [
      'Gabungan 鶏 (とり = ayam/unggas) + 肉 (にく = daging). Bahan utama hidangan populer seperti から揚げ (ayam goreng Jepang) dan 親子丼 (oyakodon). Perhatikan bacaannya とりにく.',
      'Combines 鶏 (chicken) + 肉 (meat), read とりにく. Main ingredient in popular dishes like から揚げ (fried chicken) and 親子丼.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '鶏肉[とりにく]のから揚[あ]げ', translation: ['ayam goreng karaage', 'Japanese fried chicken'] },
        { ja: '鶏肉[とりにく]と野菜[やさい]', translation: ['daging ayam dan sayuran', 'chicken and vegetables'] },
      ],
    },
    examples: [
      {
        context: ['Memesan makan siang', 'Ordering lunch'],
        ja: '鶏肉[とりにく]と卵[たまご]を使[つか]った親子丼[おやこどん]を注文[ちゅうもん]しました。',
        translation: ['Saya memesan oyakodon yang menggunakan daging ayam dan telur.', 'I ordered oyakodon made with chicken and egg.'],
      },
      {
        context: ['Memasak sup', 'Making soup'],
        ja: '鶏肉[とりにく]を入[い]れると、スープの味[あじ]がぐっと良[よ]くなります。',
        translation: ['Kalau diberi daging ayam, rasa supnya jadi jauh lebih lezat.', 'Adding chicken makes the soup taste much better.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan dan arti yang tepat untuk 鶏肉.', 'Choose the right reading and meaning for 鶏肉.'],
        '鶏肉',
        [
          ['とりにく — daging ayam', 'とりにく — chicken meat'],
          ['ぶたにく — daging ayam', 'ぶたにく — chicken meat'],
          ['ぎゅうにく — daging ayam', 'ぎゅうにく — chicken meat'],
          ['さかなにく — daging ikan', 'さかなにく — fish meat'],
        ],
        0,
        [
          ['Benar! 鶏肉 dibaca とりにく dan berarti daging ayam.', 'Correct! 鶏肉 is read とりにく and means chicken meat.'],
          ['ぶたにく adalah 豚肉 (daging babi).', 'ぶたにく is 豚肉 (pork).'],
          ['ぎゅうにく adalah 牛肉 (daging sapi).', 'ぎゅうにく is 牛肉 (beef).'],
          ['Ikan cukup disebut 魚[さかな], bukan さかなにく.', 'Fish is simply 魚[さかな].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih bahan utama untuk membuat karaage (ayam goreng khas Jepang).', 'Choose the main ingredient for making Japanese karaage.'],
        '今晩[こんばん]は（　　）を揚[あ]げて、から揚[あ]げを作[つく]ります。',
        [
          ['鶏肉[とりにく]', '鶏肉[とりにく]'],
          ['いちご', 'いちご'],
          ['ケーキ', 'ケーキ'],
          ['紅茶[こうちゃ]', '紅茶[こうちゃ]'],
        ],
        0,
        [
          ['Tepat! Karaage dibuat dengan menggoreng 鶏肉[とりにく] (daging ayam).', 'Correct! Karaage is made by frying 鶏肉[とりにく] (chicken).'],
          ['いちご adalah stroberi.', 'いちご is strawberry.'],
          ['ケーキ adalah kue.', 'ケーキ is cake.'],
          ['紅茶 adalah teh hitam.', '紅茶 is black tea.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V297',
    meaning: ['ikan', 'fish'],
    usage: [
      'Menyebut ikan baik yang hidup di air maupun sebagai bahan makanan (焼き魚 = ikan bakar, 刺身 = ikan mentah iris). Perhatikan bacaannya yang terdiri dari 3 suku kata: さかな.',
      'Refers to both live fish and fish as food (焼き魚 = grilled fish, 刺身 = raw sliced fish). Note its three-syllable reading: さかな.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '新鮮[しんせん]な魚[さかな]', translation: ['ikan segar', 'fresh fish'] },
        { ja: '魚[さかな]を焼[や]く', translation: ['membakar/memanggang ikan', 'to grill fish'] },
      ],
      kanjiLinks: [{ character: '魚', meaning: ['ikan', 'fish'] }],
    },
    examples: [
      {
        context: ['Makan siang khas Jepang', 'Japanese set meal'],
        ja: '昼[ひる]ごはんに焼[や]き魚[ざかな]の定食[ていしょく]を食[た]べました。',
        translation: ['Untuk makan siang saya makan paket ikan bakar.', 'For lunch I ate a grilled fish set meal.'],
      },
      {
        context: ['Wisata ke kota pelabuhan', 'Visiting a port town'],
        ja: 'この海辺[うみべ]の町[まち]は魚[さかな]がとても美味[おい]しいです。',
        translation: ['Ikan di kota pesisir ini sangat enak.', 'The fish in this seaside town is very delicious.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa arti kata 魚[さかな]?', 'What does 魚[さかな] mean?'],
        '魚[さかな]',
        [
          ['ikan', 'fish'],
          ['daging', 'meat'],
          ['telur', 'egg'],
          ['sayuran', 'vegetable'],
        ],
        0,
        [
          ['Benar! 魚[さかな] berarti ikan.', 'Correct! 魚[さかな] means fish.'],
          ['Daging adalah 肉[にく].', 'Meat is 肉[にく].'],
          ['Telur adalah 卵[たまご].', 'Egg is 卵[たまご].'],
          ['Sayuran adalah 野菜[やさい].', 'Vegetable is 野菜[やさい].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat di pasar tradisional dekat pelabuhan berikut.', 'Complete this sentence at a harbor fish market.'],
        '朝[あさ]の市場[いちば]で海[うみ]からとれたばかりの新鮮[しんせん]な（　　）を買[か]いました。',
        [
          ['魚[さかな]', '魚[さかな]'],
          ['牛肉[ぎゅうにく]', '牛肉[ぎゅうにく]'],
          ['りんご', 'りんご'],
          ['パン', 'パン'],
        ],
        0,
        [
          ['Tepat! Hasil tangkapan segar dari laut (海からとれた) adalah 魚[さかな].', 'Correct! Freshly caught from the sea refers to 魚[さかな] (fish).'],
          ['牛肉 adalah daging sapi (hewan darat).', '牛肉 is beef (land animal).'],
          ['りんご adalah buah apel.', 'りんご is apple.'],
          ['パン adalah roti.', 'パン is bread.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V298',
    meaning: ['sayuran', 'vegetable; vegetables'],
    usage: [
      'Menyebut sayur-mayur secara umum (tomat, kol, bayam, wortel). Sering dipakai dalam ungkapan kesehatan 野菜をたくさん食べる (makan banyak sayuran).',
      'Refers to vegetables in general (tomatoes, cabbage, spinach, carrots). Frequently heard in health advice like 野菜をたくさん食べる (eat plenty of vegetables).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '野菜[やさい]サラダ', translation: ['salad sayur', 'vegetable salad'] },
        { ja: '野菜[やさい]を切[き]る', translation: ['memotong sayuran', 'to chop vegetables'] },
      ],
    },
    examples: [
      {
        context: ['Pola makan sehat', 'Healthy eating'],
        ja: '健康[けんこう]のために、毎日[まいにち]野菜[やさい]をたくさん食[た]べています。',
        translation: ['Demi kesehatan, saya makan banyak sayuran setiap hari.', 'For my health, I eat plenty of vegetables every day.'],
      },
      {
        context: ['Di kantin', 'At the cafeteria'],
        ja: '肉[にく]だけではなく、野菜[やさい]もバランスよく食[た]べましょう。',
        translation: ['Jangan hanya daging, mari makan sayuran juga secara seimbang.', 'Let us eat a good balance of vegetables too, not just meat.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 野菜[やさい].', 'Choose the right meaning for 野菜[やさい].'],
        '野菜[やさい]',
        [
          ['sayuran', 'vegetables'],
          ['buah-buahan', 'fruit'],
          ['daging ayam', 'chicken'],
          ['bumbu dapur', 'seasoning'],
        ],
        0,
        [
          ['Benar! 野菜[やさい] berarti sayuran.', 'Correct! 野菜[やさい] means vegetables.'],
          ['Buah-buahan adalah 果物[くだもの].', 'Fruit is 果物[くだもの].'],
          ['Daging ayam adalah 鶏肉[とりにく].', 'Chicken is 鶏肉[とりにく].'],
          ['Garam dan gula adalah 塩[しお] dan 砂糖[さとう].', 'Salt and sugar are 塩[しお] and 砂糖[さとう].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih kelompok makanan yang tepat untuk salad segar ini.', 'Choose the food category that belongs in a fresh garden salad.'],
        'キャベツやトマトなど、新鮮[しんせん]な（　　）でサラダを作[つく]りました。',
        [
          ['野菜[やさい]', '野菜[やさい]'],
          ['飲み物[のみもの]', '飲み物[のみもの]'],
          ['牛肉[ぎゅうにく]', '牛肉[ぎゅうにく]'],
          ['ケーキ', 'ケーキ'],
        ],
        0,
        [
          ['Tepat! Kubis dan tomat termasuk 野菜[やさい] (sayuran).', 'Correct! Cabbage and tomatoes are 野菜[やさい] (vegetables).'],
          ['飲み物 adalah minuman.', '飲み物 means drinks.'],
          ['牛肉 adalah daging sapi.', '牛肉 means beef.'],
          ['ケーキ adalah kue.', 'ケーキ means cake.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V299',
    meaning: ['buah-buahan', 'fruit'],
    usage: [
      'Menyebut buah-buahan secara umum (apel, pisang, jeruk mandarin, stroberi). Bacaannya adalah くだもの (bukan かもつ atau はてもの!).',
      'Refers to fruit in general (apples, bananas, mandarins, strawberries). Note its native reading くだもの.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '甘[あま]い果物[くだもの]', translation: ['buah yang manis', 'sweet fruit'] },
        { ja: '季節[きせつ]の果物[くだもの]', translation: ['buah musiman', 'seasonal fruit'] },
      ],
    },
    examples: [
      {
        context: ['Makanan penutup', 'Dessert'],
        ja: 'デザートに冷[つめ]たい果物[くだもの]を食[た]べましょう。',
        translation: ['Mari makan buah dingin sebagai hidangan penutup.', 'Let us have some chilled fruit for dessert.'],
      },
      {
        context: ['Membawa oleh-oleh', 'Bringing a gift'],
        ja: 'お見舞[みま]いに新鮮[しんせん]な果物[くだもの]を持[も]って行[い]きました。',
        translation: ['Saya membawa buah segar saat menjenguk orang sakit.', 'I brought fresh fruit as a get-well gift.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan dan arti yang tepat untuk 果物.', 'Choose the right reading and meaning for 果物.'],
        '果物',
        [
          ['くだもの — buah-buahan', 'くだもの — fruit'],
          ['たべもの — buah-buahan', 'たべもの — fruit'],
          ['やさい — sayuran', 'やさい — vegetables'],
          ['のみもの — minuman', 'のみもの — beverage'],
        ],
        0,
        [
          ['Benar! 果物 dibaca くだもの dan berarti buah-buahan.', 'Correct! 果物 is read くだもの and means fruit.'],
          ['たべもの adalah 食べ物 (makanan).', 'たべもの is 食べ物 (food).'],
          ['やさい adalah 野菜 (sayuran).', 'やさい is 野菜 (vegetables).'],
          ['のみもの adalah 飲み物 (minuman).', 'のみもの is 飲み物 (drinks).'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih kategori yang menaungi apel, pisang, dan stroberi berikut.', 'Choose the category that covers apples, bananas, and strawberries.'],
        'りんごやバナナやいちごの中[なか]で、どの（　　）が一番[いちばん]好[す]きですか。',
        [
          ['果物[くだもの]', '果物[くだもの]'],
          ['野菜[やさい]', '野菜[やさい]'],
          ['肉[にく]', '肉[にく]'],
          ['魚[さかな]', '魚[さかな]'],
        ],
        0,
        [
          ['Tepat! Apel, pisang, dan stroberi semuanya adalah 果物[くだもの] (buah).', 'Correct! Apples, bananas, and strawberries are all 果物[くだもの] (fruit).'],
          ['野菜 adalah sayuran.', '野菜 means vegetables.'],
          ['肉 adalah daging.', '肉 means meat.'],
          ['魚 adalah ikan.', '魚 means fish.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V300',
    meaning: ['apel', 'apple'],
    usage: [
      'Buah apel yang sangat terkenal di Jepang (terutama dari Prefektur Aomori dan Nagano). Umumnya ditulis dalam hiragana りんご atau katakana リンゴ.',
      'Apple, famously grown in Aomori and Nagano prefectures in Japan. Usually written in hiragana (りんご) or katakana (リンゴ).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '赤[あか]いりんご', translation: ['apel merah', 'a red apple'] },
        { ja: 'りんごをむく', translation: ['mengupas apel', 'to peel an apple'] },
      ],
    },
    examples: [
      {
        context: ['Buah khas daerah', 'Regional specialty'],
        ja: '青森[あおもり]のりんごは甘[あま]くてとても美味[おい]しいです。',
        translation: ['Apel dari Aomori manis dan sangat enak.', 'Apples from Aomori are sweet and delicious.'],
      },
      {
        context: ['Camilan sore', 'Afternoon snack'],
        ja: 'りんごを切[き]って、みんなでおやつに食[た]べました。',
        translation: ['Saya memotong apel lalu kami memakannya bersama sebagai camilan.', 'I sliced an apple and we ate it together as a snack.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa arti kata りんご?', 'What does りんご mean?'],
        'りんご',
        [
          ['apel', 'apple'],
          ['pisang', 'banana'],
          ['jeruk mandarin', 'mandarin orange'],
          ['stroberi', 'strawberry'],
        ],
        0,
        [
          ['Benar! りんご berarti apel.', 'Correct! りんご means apple.'],
          ['Pisang adalah バナナ.', 'Banana is バナナ.'],
          ['Jeruk mandarin adalah みかん.', 'Mandarin orange is みかん.'],
          ['Stroberi adalah いちご (苺).', 'Strawberry is いちご (苺).'],
        ],
        { skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih buah berkulit merah yang biasa dibuat pai apel atau jus.', 'Choose the red fruit used for pies and juice.'],
        '赤[あか]くて丸[まる]い（　　）を三[みっ]つ買[か]いました。',
        [
          ['りんご', 'りんご'],
          ['バナナ', 'バナナ'],
          ['うどん', 'うどん'],
          ['塩[しお]', '塩[しお]'],
        ],
        0,
        [
          ['Tepat! Merah dan bulat sangat cocok untuk りんご (apel).', 'Correct! Red and round matches りんご (apple).'],
          ['バナナ berwarna kuning dan memanjang.', 'バナナ is yellow and curved/long.'],
          ['うどん adalah mi putih tebal.', 'うどん is thick white noodles.'],
          ['塩 adalah garam.', '塩 is salt.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V301',
    meaning: ['pisang', 'banana'],
    usage: [
      'Kata serapan untuk buah pisang. Praktis disantap untuk sarapan cepat atau bekal sebelum berolahraga.',
      'Loanword for banana. Popular as a quick breakfast or energy snack before exercise.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: 'バナナを一本[いっぽん]', translation: ['satu buah pisang', 'one banana'] },
        { ja: 'バナナジュース', translation: ['jus/smoothie pisang', 'banana smoothie'] },
      ],
    },
    examples: [
      {
        context: ['Sarapan terburu-buru', 'Busy morning'],
        ja: '時間[じかん]がない朝[あさ]は、バナナを一本[いっぽん]と牛乳[ぎゅうにゅう]だけです。',
        translation: ['Di pagi yang terburu-buru, saya hanya makan satu pisang dan susu.', 'On rushed mornings, I just have a banana and milk.'],
      },
      {
        context: ['Di supermarket', 'At the supermarket'],
        ja: 'このバナナはまだ少[すこ]し緑[みどり]ですね。',
        translation: ['Pisang ini masih agak hijau ya.', 'These bananas are still a little green.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa arti kata バナナ?', 'What does バナナ mean?'],
        'バナナ',
        [
          ['pisang', 'banana'],
          ['apel', 'apple'],
          ['tomat', 'tomato'],
          ['roti', 'bread'],
        ],
        0,
        [
          ['Benar! バナナ berarti pisang.', 'Correct! バナナ means banana.'],
          ['Apel adalah りんご.', 'Apple is りんご.'],
          ['Tomat adalah トマト.', 'Tomato is トマト.'],
          ['Roti adalah パン.', 'Bread is パン.'],
        ],
        { skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih buah berwarna kuning panjang yang dihitung dengan satuan 本 (一本).', 'Choose the long yellow fruit counted with 本 (一本).'],
        '黄色[きいろ]い（　　）の皮[かわ]をむいて食[た]べました。',
        [
          ['バナナ', 'バナナ'],
          ['トマト', 'トマト'],
          ['いちご', 'いちご'],
          ['スープ', 'スープ'],
        ],
        0,
        [
          ['Tepat! Buah kuning berkulit yang dikupas sebelum dimakan adalah バナナ.', 'Correct! A yellow fruit you peel before eating is バナナ.'],
          ['トマト berwarna merah dan biasa dimakan langsung dengan kulitnya.', 'トマト is red and usually eaten unpeeled.'],
          ['いちご berwarna merah kecil tanpa kulit yang dikupas.', 'いちご is a small red berry that is not peeled.'],
          ['スープ adalah sup cair.', 'スープ is liquid soup.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V302',
    meaning: ['jeruk mandarin; jeruk satsuma', 'mandarin orange; tangerine'],
    usage: [
      'Jeruk kecil berkulit tipis yang mudah dikupas dengan tangan—ikon musim dingin Jepang yang biasa dimakan sambil duduk di bawah meja penghangat (こたつ). Berbeda dari オレンジ (jeruk impor besar).',
      'Small easy-to-peel citrus fruit—an iconic Japanese winter snack eaten around a heated table (こたつ). Distinct from larger imported oranges (オレンジ).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '冬[ふゆ]のみかん', translation: ['jeruk mandarin musim dingin', 'winter mandarin oranges'] },
        { ja: '甘[あま]いみかん', translation: ['jeruk mandarin yang manis', 'a sweet mandarin orange'] },
      ],
    },
    examples: [
      {
        context: ['Musim dingin di rumah', 'Winter at home'],
        ja: '日本[にほん]の冬[ふゆ]はこたつでみかんを食[た]べるのが定番[ていばん]です。',
        translation: ['Saat musim dingin di Jepang, makan jeruk mandarin di kotatsu sudah menjadi tradisi.', 'In Japanese winters, eating mandarin oranges at a kotatsu is a classic tradition.'],
      },
      {
        context: ['Berbagi buah', 'Sharing fruit'],
        ja: 'とても甘[あま]いみかんをいただいたので、一[ひと]つどうぞ。',
        translation: ['Saya diberi jeruk mandarin yang sangat manis, silakan ambil satu.', 'I was given some very sweet mandarins—please have one.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk みかん.', 'Choose the right meaning for みかん.'],
        'みかん',
        [
          ['jeruk mandarin', 'mandarin orange'],
          ['stroberi', 'strawberry'],
          ['apel', 'apple'],
          ['tomat', 'tomato'],
        ],
        0,
        [
          ['Benar! みかん berarti jeruk mandarin.', 'Correct! みかん means mandarin orange.'],
          ['Stroberi adalah いちご.', 'Strawberry is いちご.'],
          ['Apel adalah りんご.', 'Apple is りんご.'],
          ['Tomat adalah トマト.', 'Tomato is トマト.'],
        ],
        { skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih buah khas musim dingin Jepang yang mudah dikupas dengan tangan.', 'Choose the iconic Japanese winter fruit easily peeled by hand.'],
        '冬[ふゆ]になると、箱[はこ]でたくさん（　　）を買[か]う家[いえ]が多[おお]いです。',
        [
          ['みかん', 'みかん'],
          ['ラーメン', 'ラーメン'],
          ['そば', 'そば'],
          ['ステーキ', 'ステーキ'],
        ],
        0,
        [
          ['Tepat! Banyak keluarga Jepang membeli sekotak penuh みかん saat musim dingin.', 'Correct! Many Japanese households buy whole boxes of みかん in winter.'],
          ['ラーメン adalah hidangan mi berkuah.', 'ラーメン is a noodle soup dish.'],
          ['そば adalah mi soba.', 'そば is soba noodles.'],
          ['ステーキ adalah bistik daging.', 'ステーキ is steak.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V303',
    meaning: ['stroberi', 'strawberry'],
    usage: [
      'Buah stroberi merah yang sangat populer di Jepang saat musim dingin hingga musim semi, sering dipakai untuk kue tart (ショートケーキ) maupun es krim. Lebih sering ditulis hiragana いちご atau katakana イチゴ.',
      'Strawberry, enormously popular in Japan from winter through spring for shortcakes and desserts. Most often written in kana (いちご / イチゴ).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '苺[いちご]のケーキ', translation: ['kue tart stroberi', 'strawberry cake'] },
        { ja: '苺[いちご]狩[が]り', translation: ['wisata petik stroberi', 'strawberry picking'] },
      ],
    },
    examples: [
      {
        context: ['Di toko kue', 'At a pastry shop'],
        ja: '誕生日[たんじょうび]に苺[いちご]がたくさん乗[の]ったケーキを買[か]いました。',
        translation: ['Untuk ulang tahun, saya membeli kue dengan banyak stroberi di atasnya.', 'For the birthday, I bought a cake topped with lots of strawberries.'],
      },
      {
        context: ['Wisata musim semi', 'Spring outing'],
        ja: '春[はる]に友達[ともだち]と苺[いちご]狩[が]りへ行[い]く予定[よてい]です。',
        translation: ['Musim semi nanti saya berencana pergi memetik stroberi bersama teman.', 'In spring I plan to go strawberry picking with friends.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 苺[いちご].', 'Choose the right meaning for 苺[いちご].'],
        '苺[いちご]',
        [
          ['stroberi', 'strawberry'],
          ['tomat', 'tomato'],
          ['apel', 'apple'],
          ['jeruk mandarin', 'mandarin orange'],
        ],
        0,
        [
          ['Benar! 苺[いちご] berarti stroberi.', 'Correct! 苺[いちご] means strawberry.'],
          ['Tomat adalah トマト.', 'Tomato is トマト.'],
          ['Apel adalah りんご.', 'Apple is りんご.'],
          ['Jeruk mandarin adalah みかん.', 'Mandarin orange is みかん.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi nama kue ulang tahun favorit di Jepang berikut.', 'Complete this description of Japan’s favorite birthday cake.'],
        '白[しろ]いクリームの上[うえ]に赤[あか]い（　　）が乗[の]ったショートケーキが好[す]きです。',
        [
          ['苺[いちご]', '苺[いちご]'],
          ['塩[しお]', '塩[しお]'],
          ['豚肉[ぶたにく]', '豚肉[ぶたにく]'],
          ['うどん', 'うどん'],
        ],
        0,
        [
          ['Tepat! Shortcake khas Jepang dihiasi krim putih dan 苺[いちご] merah.', 'Correct! Japanese shortcake is topped with white cream and red 苺[いちご].'],
          ['塩 (garam) bukan hiasan kue ulang tahun.', '塩 (salt) is not a cake topping.'],
          ['豚肉 (daging babi) bukan hiasan kue manis.', '豚肉 (pork) does not go on sweet cake.'],
          ['うどん adalah mi udon.', 'うどん is udon noodles.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V304',
    meaning: ['tomat', 'tomato'],
    usage: [
      'Kata serapan untuk tomat, sayuran wajib dalam salad, saus pasta, dan bekal bento (プチトマト = tomat ceri).',
      'Loanword for tomato, a staple in salads, pasta sauces, and bento boxes (プチトマト = cherry tomato).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: 'トマトサラダ', translation: ['salad tomat', 'tomato salad'] },
        { ja: 'トマトスープ', translation: ['sup tomat', 'tomato soup'] },
      ],
    },
    examples: [
      {
        context: ['Di kafe makan siang', 'At a lunch café'],
        ja: '温[あたた]かいトマトスープとパンを注文[ちゅうもん]しました。',
        translation: ['Saya memesan sup tomat hangat dan roti.', 'I ordered warm tomato soup and bread.'],
      },
      {
        context: ['Selera makanan', 'Food preference'],
        ja: '昔[むかし]はトマトが苦手[にがて]でしたが、今[いま]は好[す]きになりました。',
        translation: ['Dulu saya kurang suka tomat, tetapi sekarang jadi suka.', 'I used to dislike tomatoes, but now I have come to like them.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa arti kata トマト?', 'What does トマト mean?'],
        'トマト',
        [
          ['tomat', 'tomato'],
          ['salad', 'salad'],
          ['stroberi', 'strawberry'],
          ['kentang', 'potato'],
        ],
        0,
        [
          ['Benar! トマト berarti tomat.', 'Correct! トマト means tomato.'],
          ['Salad adalah サラダ.', 'Salad is サラダ.'],
          ['Stroberi adalah いちご.', 'Strawberry is いちご.'],
          ['Kentang adalah じゃがいも.', 'Potato is じゃがいも.'],
        ],
        { skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih bahan berwarna merah yang menjadi dasar saus spageti ini.', 'Choose the red vegetable used to make this pasta sauce.'],
        '新鮮[しんせん]な（　　）でスパゲッティのソースを作[つく]りました。',
        [
          ['トマト', 'トマト'],
          ['バナナ', 'バナナ'],
          ['みかん', 'みかん'],
          ['アイスクリーム', 'アイスクリーム'],
        ],
        0,
        [
          ['Tepat! Saus spageti merah dibuat dari トマト segar.', 'Correct! Red spaghetti sauce is made with fresh トマト.'],
          ['バナナ adalah pisang.', 'バナナ is banana.'],
          ['みかん adalah jeruk mandarin.', 'みかん is mandarin orange.'],
          ['アイスクリーム adalah es krim.', 'アイスクリーム is ice cream.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V305',
    meaning: ['salad', 'salad'],
    usage: [
      'Hidangan sayuran segar (atau kentang/pasta) dengan saus dressing. Di restoran Jepang sering menjadi bagian dari paket makan siang (ランチセット).',
      'Dish of fresh vegetables (or potato/pasta) with dressing. Commonly included in Japanese restaurant lunch sets.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '野菜[やさい]サラダ', translation: ['salad sayur', 'vegetable salad'] },
        { ja: 'サラダを頼[たの]む', translation: ['memesan salad', 'to order a salad'] },
      ],
    },
    examples: [
      {
        context: ['Memesan hidangan pembuka', 'Ordering a starter'],
        ja: 'まずみんなで分[わ]けるサラダを一[ひと]つ注文[ちゅうもん]しましょう。',
        translation: ['Mari pesan satu salad dulu untuk dimakan bersama.', 'Let us order one salad first to share.'],
      },
      {
        context: ['Makan malam ringan', 'Light dinner'],
        ja: '今夜[こんや]は軽[かる]くサラダとスープだけにします。',
        translation: ['Malam ini saya makan ringan salad dan sup saja.', 'Tonight I will keep it light with just salad and soup.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa arti kata サラダ?', 'What does サラダ mean?'],
        'サラダ',
        [
          ['salad', 'salad'],
          ['sup', 'soup'],
          ['gula', 'sugar'],
          ['piring', 'plate'],
        ],
        0,
        [
          ['Benar! サラダ berarti salad.', 'Correct! サラダ means salad.'],
          ['Sup adalah スープ.', 'Soup is スープ.'],
          ['Gula adalah 砂糖[さとう].', 'Sugar is 砂糖[さとう].'],
          ['Piring adalah お皿[さら].', 'Plate is お皿[さら].'],
        ],
        { skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi menu makan siang sehat di kafe berikut.', 'Complete this healthy café lunch order.'],
        'パンとスープと新鮮[しんせん]な野菜[やさい]（　　）のセットをください。',
        [
          ['サラダ', 'サラダ'],
          ['ビール', 'ビール'],
          ['お茶[ちゃ]', 'お茶[ちゃ]'],
          ['塩[しお]', '塩[しお]'],
        ],
        0,
        [
          ['Tepat! 野菜サラダ adalah padanan alami untuk salad sayuran.', 'Correct! 野菜サラダ is the natural phrase for a vegetable salad.'],
          ['ビール adalah bir.', 'ビール is beer.'],
          ['お茶 adalah teh.', 'お茶 is tea.'],
          ['塩 adalah garam.', '塩 is salt.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V306',
    meaning: ['sup', 'soup'],
    usage: [
      'Menyebut sup bergaya Barat maupun Tiongkok (seperti sup jagung, sup tomat) serta kaldu kuah ramen (ラーメンのスープ). Untuk sup miso tradisional Jepang biasanya disebut 味噌汁 (みそしる).',
      'Refers to Western or Chinese-style soups (corn soup, tomato soup) as well as ramen broth (ラーメンのスープ). Traditional miso soup is usually called 味噌汁 (みそしる).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '温[あたた]かいスープ', translation: ['sup hangat', 'warm soup'] },
        { ja: 'スープを飲[の]む', translation: ['menyeruput / minum sup', 'to have/drink soup'] },
      ],
    },
    examples: [
      {
        context: ['Cuaca dingin', 'On a cold day'],
        ja: '寒[さむ]い日[ひ]は温[あたた]かいスープを飲[の]むとほっとします。',
        translation: ['Di hari dingin, menyantap sup hangat terasa sangat melegakan.', 'On a cold day, drinking warm soup feels comforting.'],
      },
      {
        context: ['Menilai rasa ramen', 'Commenting on ramen'],
        ja: 'このラーメンはスープの味[あじ]がとても濃[こ]いです。',
        translation: ['Kuah sup ramen ini rasanya sangat gurih pekat.', 'The broth of this ramen has a very rich flavor.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa arti kata スープ?', 'What does スープ mean?'],
        'スープ',
        [
          ['sup; kuah', 'soup; broth'],
          ['roti', 'bread'],
          ['kue', 'cake'],
          ['jus', 'juice'],
        ],
        0,
        [
          ['Benar! スープ berarti sup atau kuah kaldu.', 'Correct! スープ means soup or broth.'],
          ['Roti adalah パン.', 'Bread is パン.'],
          ['Kue adalah ケーキ.', 'Cake is ケーキ.'],
          ['Jus adalah ジュース.', 'Juice is ジュース.'],
        ],
        { skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih kata yang tepat untuk cairan hangat yang disantap dengan sendok berikut.', 'Choose the warm liquid dish eaten with a spoon here.'],
        '熱[あつ]いコーン（　　）をスプーンで飲[の]みました。',
        [
          ['スープ', 'スープ'],
          ['サラダ', 'サラダ'],
          ['ケーキ', 'ケーキ'],
          ['パン', 'パン'],
        ],
        0,
        [
          ['Tepat! コーンスープ berarti sup jagung yang disantap dengan sendok (memakai verba 飲む di bahasa Jepang).', 'Correct! コーンスープ means corn soup (note Japanese uses 飲む for soup).'],
          ['サラダ dimakan dengan garpu atau sumpit (食べる).', 'サラダ is eaten with a fork or chopsticks (食べる).'],
          ['ケーキ dimakan dengan garpu (食べる).', 'ケーキ is eaten with a fork (食べる).'],
          ['パン dimakan (食べる), bukan diminum.', 'パン is eaten (食べる), not drunk.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V307',
    meaning: ['ramen', 'ramen'],
    usage: [
      'Hidangan mi gandum khas Jepang berkuah kaldu gurih (醤油 shoyu, 味噌 miso, 塩 shio, atau 豚骨 tonkotsu). Kedai ramen disebut ラーメン屋 (ラーメンや).',
      'Japanese wheat noodles in savory broth (shoyu, miso, shio, or tonkotsu). A ramen shop is called ラーメン屋 (ラーメンや).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: 'ラーメン屋[や]', translation: ['kedai ramen', 'ramen shop'] },
        { ja: '醤油[しょうゆ]ラーメン', translation: ['ramen kuah kecap asin', 'soy-sauce ramen'] },
      ],
    },
    examples: [
      {
        context: ['Makan malam cepat', 'Quick dinner'],
        ja: '駅[えき]の近[ちか]くに美味[おい]しい味噌[みそ]ラーメンの店[みせ]があります。',
        translation: ['Di dekat stasiun ada kedai miso ramen yang enak.', 'Near the station there is a delicious miso ramen shop.'],
      },
      {
        context: ['Rekomendasi menu', 'Menu tip'],
        ja: '熱々[あつあつ]のラーメンを食[た]べて、体[からだ]が温[あたた]まりました。',
        translation: ['Setelah makan ramen panas mengepul, tubuh saya jadi hangat.', 'Eating piping hot ramen warmed me right up.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa yang dimaksud dengan ラーメン?', 'What is ラーメン?'],
        'ラーメン',
        [
          ['mi kuah ramen khas Jepang', 'Japanese ramen noodles'],
          ['nasi kepal dengan ikan segar', 'vinegared rice with fish'],
          ['mi soba dari tepung soba', 'buckwheat noodles'],
          ['nasi kari kental', 'thick curry rice'],
        ],
        0,
        [
          ['Benar! ラーメン adalah hidangan mi berkuah kaldu gurih khas Jepang.', 'Correct! ラーメン is Japanese wheat noodles in savory broth.'],
          ['Nasi dengan ikan adalah 寿司[すし].', 'Rice with fish is 寿司[すし].'],
          ['Mi tepung soba adalah そば.', 'Buckwheat noodles are そば.'],
          ['Nasi kari adalah カレー.', 'Curry is カレー.'],
        ],
        { skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih hidangan mi yang terkenal dengan varian kuah 醤油, 味噌, dan 塩.', 'Choose the noodle dish famous for shoyu, miso, and shio broths.'],
        '札幌[さっぽろ]へ行[い]ったら、有名[ゆうめい]な味噌[みそ]（　　）を食[た]べたいです。',
        [
          ['ラーメン', 'ラーメン'],
          ['ケーキ', 'ケーキ'],
          ['サラダ', 'サラダ'],
          ['ジュース', 'ジュース'],
        ],
        0,
        [
          ['Tepat! Sapporo sangat terkenal dengan 味噌ラーメン (miso ramen).', 'Correct! Sapporo is famous for 味噌ラーメン (miso ramen).'],
          ['ケーキ adalah kue manis.', 'ケーキ is sweet cake.'],
          ['サラダ adalah salad.', 'サラダ is salad.'],
          ['ジュース adalah jus.', 'ジュース is juice.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V308',
    meaning: ['udon (mi tebal putih)', 'udon noodles'],
    usage: [
      'Mi tradisional Jepang berbahan tepung terigu yang tebal, putih, dan kenyal, disajikan hangat dengan kuah dashi ringan atau dingin dicelup saus. Berbeda tekstur dan bahan dari そば (mi soba tipis keabu-abuan).',
      'Thick, chewy white traditional Japanese wheat noodles, served hot in mild dashi broth or chilled with dipping sauce. Distinct in texture and flour from thinner buckwheat そば.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '温[あたた]かいうどん', translation: ['udon kuah hangat', 'hot udon'] },
        { ja: '天[てん]ぷらうどん', translation: ['udon dengan tempura', 'tempura udon'] },
      ],
      nuance: [
        {
          compareTerm: 'そば',
          diff: [
            'うどん = mi tebal putih dari tepung terigu, bertekstur kenyal; そば = mi tipis kecokelatan dari tepung gandum soba (buckwheat).',
            'うどん are thick, chewy white wheat noodles; そば are thin brownish buckwheat noodles.',
          ],
        },
      ],
    },
    examples: [
      {
        context: ['Makan saat kurang enak badan', 'Comfort food'],
        ja: 'お腹[なか]の調子[ちょうし]が良[よ]くないときは、温[あたた]かいうどんを食[た]べます。',
        translation: ['Kalau perut sedang kurang nyaman, saya makan udon hangat.', 'When my stomach feels uneasy, I eat warm udon.'],
      },
      {
        context: ['Makan siang singkat', 'Quick lunch'],
        ja: '駅[えき]の立[た]ち食[ぐ]い店[てん]で天[てん]ぷらうどんを食[た]べました。',
        translation: ['Saya makan udon tempura di kedai makan berdiri di stasiun.', 'I ate tempura udon at a standing noodle shop in the station.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih ciri khas dari うどん.', 'Choose the description that matches うどん.'],
        'うどん',
        [
          ['mi tradisional putih tebal dan kenyal', 'thick, chewy white wheat noodles'],
          ['mi tipis dari tepung soba', 'thin buckwheat noodles'],
          ['hidangan nasi dengan kari', 'curry over rice'],
          ['nasi dengan potongan ikan segar', 'sushi'],
        ],
        0,
        [
          ['Benar! うどん adalah mi gandum putih yang tebal dan kenyal.', 'Correct! うどん are thick, chewy white wheat noodles.'],
          ['Mi tepung soba adalah そば.', 'Buckwheat noodles are そば.'],
          ['Nasi kari adalah カレー.', 'Curry is カレー.'],
          ['Nasi dengan ikan segar adalah 寿司[すし].', 'Sushi is 寿司[すし].'],
        ],
        { skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih kata yang tepat untuk melengkapi pasangan dua mi tradisional Jepang ini.', 'Complete this sentence pairing Japan’s two classic traditional noodles.'],
        'この店[みせ]はそばも美味[おい]しいですが、太[ふと]くて白[しろ]い（　　）も人気[にんき]です。',
        [
          ['うどん', 'うどん'],
          ['カレー', 'カレー'],
          ['パン', 'パン'],
          ['コーヒー', 'コーヒー'],
        ],
        0,
        [
          ['Tepat! Mi yang tebal dan putih (太くて白い) adalah うどん.', 'Correct! Thick white noodles (太くて白い) describe うどん.'],
          ['カレー adalah kari.', 'カレー is curry.'],
          ['パン adalah roti.', 'パン is bread.'],
          ['コーヒー adalah kopi.', 'コーヒー is coffee.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V309',
    meaning: ['soba (mi tepung soba)', 'soba; buckwheat noodles'],
    usage: [
      'Mi tipis khas Jepang dari tepung soba (buckwheat), disajikan dingin di atas anyaman bambu (ざるそば) atau hangat berkuah, dan menjadi tradisi malam Tahun Baru (年越しそば). Jangan tertukar dengan そば yang berarti "di dekat / di samping"!',
      'Thin Japanese buckwheat noodles, served chilled on a bamboo tray (ざるそば) or hot in broth, and traditionally eaten on New Year’s Eve (年越しそば). Do not confuse with the homonym そば meaning "beside/near"!',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: 'ざるそば', translation: ['soba dingin dengan saus celup', 'chilled soba noodles'] },
        { ja: '年越[としこ]しそば', translation: ['soba malam Tahun Baru', 'New Year’s Eve soba'] },
      ],
      trap: {
        note: [
          'Hati-hati homonim! そば (蕎麦) = mi soba, sedangkan そば (側) = di sebelah/dekat (seperti 駅のそば = dekat stasiun). Bedakan dari konteksnya.',
          'Watch the homonym! そば (蕎麦) = buckwheat noodles, while そば (側) = beside/near (e.g. 駅のそば = near the station).',
        ],
      },
    },
    examples: [
      {
        context: ['Makan siang musim panas', 'Summer lunch'],
        ja: '暑[あつ]い日[ひ]は冷[つめ]たいざるそばが一番[いちばん]美味[おい]しいです。',
        translation: ['Di hari panas, soba dingin adalah yang paling nikmat.', 'On hot days, chilled zaru soba tastes the best.'],
      },
      {
        context: ['Malam Tahun Baru', 'New Year’s Eve'],
        ja: '十二月[じゅうにがつ]三十一日[さんじゅういちにち]の夜[よる]に家族[かぞく]でそばを食[た]べます。',
        translation: ['Pada malam 31 Desember kami makan soba bersama keluarga.', 'On the night of December 31 we eat soba as a family.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk そば dalam konteks menu restoran.', 'Choose the right meaning for そば on a restaurant menu.'],
        'そば',
        [
          ['mi tipis dari tepung soba (buckwheat)', 'buckwheat noodles'],
          ['mi putih tebal kenyal', 'thick white udon noodles'],
          ['es krim vanila', 'vanilla ice cream'],
          ['sup sayuran', 'vegetable soup'],
        ],
        0,
        [
          ['Benar! そば adalah mi tipis dari tepung soba (buckwheat).', 'Correct! そば means buckwheat noodles.'],
          ['Mi putih tebal adalah うどん.', 'Thick white noodles are うどん.'],
          ['Es krim adalah アイスクリーム.', 'Ice cream is アイスクリーム.'],
          ['Sup adalah スープ.', 'Soup is スープ.'],
        ],
        { skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih hidangan tradisional yang disantap pada malam Tahun Baru di Jepang.', 'Choose the traditional dish eaten on New Year’s Eve in Japan.'],
        '大晦日[おおみそか]には長生[ながい]きを願[ねが]って（　　）を食[た]べます。',
        [
          ['そば', 'そば'],
          ['ケーキ', 'ケーキ'],
          ['バナナ', 'バナナ'],
          ['アイスクリーム', 'アイスクリーム'],
        ],
        0,
        [
          ['Tepat! Tradisi malam Tahun Baru di Jepang adalah menyantap 年越しそば sebagai harapan panjang umur.', 'Correct! Eating soba (年越しそば) on New Year’s Eve symbolizes wishing for a long life.'],
          ['ケーキ lebih identik dengan Natal atau ulang tahun.', 'ケーキ is associated with Christmas or birthdays.'],
          ['バナナ bukan tradisi malam Tahun Baru.', 'バナナ is not the New Year’s Eve tradition.'],
          ['アイスクリーム bukan hidangan tradisi malam Tahun Baru.', 'アイスクリーム is not the traditional dish here.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V310',
    meaning: ['sushi', 'sushi'],
    usage: [
      'Hidangan ikonik Jepang berupa nasi berbumbu cuka dengan potongan ikan segar, telur, atau sayuran. Dalam percakapan sehari-hari sangat sering diberi awalan sopan お menjadi お寿司 (おすし).',
      'Iconic Japanese dish of vinegared rice paired with fresh fish, egg, or vegetables. Very commonly softened with お in everyday speech as お寿司 (おすし).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '回転[かいてん]寿司[ずし]', translation: ['restoran sushi sabuk berjalan', 'conveyor-belt sushi'] },
        { ja: 'お寿司[すし]を握[にぎ]る', translation: ['membentuk sushi dengan tangan', 'to shape sushi by hand'] },
      ],
    },
    examples: [
      {
        context: ['Perayaan khusus', 'Special celebration'],
        ja: '合格[ごうかく]のお祝[いわ]いに家族[かぞく]でお寿司[すし]を食[た]べに行[い]きました。',
        translation: ['Untuk merayakan kelulusan, kami pergi makan sushi sekeluarga.', 'To celebrate passing the exam, our family went out for sushi.'],
      },
      {
        context: ['Makan bersama teman', 'Eating with friends'],
        ja: '回転[かいてん]寿司[ずし]は安[やす]くていろいろな魚[さかな]が選[えら]べます。',
        translation: ['Sushi sabuk berjalan itu murah dan bisa memilih beragam ikan.', 'Conveyor-belt sushi is affordable and lets you choose many kinds of fish.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 寿司[すし].', 'Choose the right meaning for 寿司[すし].'],
        '寿司[すし]',
        [
          ['sushi', 'sushi'],
          ['ramen', 'ramen'],
          ['kari', 'curry'],
          ['salad', 'salad'],
        ],
        0,
        [
          ['Benar! 寿司[すし] berarti sushi.', 'Correct! 寿司[すし] means sushi.'],
          ['Ramen ditulis ラーメン.', 'Ramen is ラーメン.'],
          ['Kari ditulis カレー.', 'Curry is カレー.'],
          ['Salad ditulis サラダ.', 'Salad is サラダ.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih hidangan Jepang yang disajikan dengan nasi cuka, ikan segar, dan kecap asin.', 'Choose the dish served with vinegared rice, fresh fish, and soy sauce.'],
        'まぐろやサーモンの（　　）に醤油[しょうゆ]を少[すこ]しつけて食[た]べます。',
        [
          ['お寿司[すし]', 'お寿司[すし]'],
          ['ケーキ', 'ケーキ'],
          ['コーヒー', 'コーヒー'],
          ['砂糖[さとう]', '砂糖[さとう]'],
        ],
        0,
        [
          ['Tepat! Tuna (まぐろ) dan salmon dengan sedikit kecap asin adalah お寿司[すし].', 'Correct! Tuna and salmon dipped lightly in soy sauce describes お寿司[すし].'],
          ['ケーキ adalah kue manis.', 'ケーキ is sweet cake.'],
          ['コーヒー adalah kopi.', 'コーヒー is coffee.'],
          ['砂糖 adalah gula.', '砂糖 is sugar.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V311',
    meaning: ['kari (nasi kari Jepang)', 'curry (Japanese curry rice)'],
    usage: [
      'Salah satu masakan rumahan paling digemari di Jepang (sering disebut カレーライス), bercita rasa kental dan lembut dengan potongan daging, kentang, dan wortel. Tingkat kepedasan biasa dibagi 甘口 (manis), 中辛 (sedang), dan 辛口 (pedas).',
      'One of Japan’s most beloved home-style dishes (often called カレーライス), rich and thick with meat, potatoes, and carrots. Spice levels are usually 甘口 (mild), 中辛 (medium), and 辛口 (hot).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: 'カレーライス', translation: ['nasi kari', 'curry and rice'] },
        { ja: '辛[から]いカレー', translation: ['kari pedas', 'spicy curry'] },
      ],
    },
    examples: [
      {
        context: ['Masakan rumah', 'Home cooking'],
        ja: '今日[きょう]の晩[ばん]ごはんは鶏肉[とりにく]と野菜[やさい]のカレーです。',
        translation: ['Makan malam hari ini adalah kari daging ayam dan sayuran.', 'Tonight’s dinner is chicken and vegetable curry.'],
      },
      {
        context: ['Memesan tingkat pedas', 'Choosing spice level'],
        ja: '辛[から]いのが苦手[にがて]なので、甘口[あまくち]のカレーをお願[ねが]いします。',
        translation: ['Karena saya kurang tahan pedas, tolong kari yang tidak pedas (manis).', 'I am not good with spicy food, so mild curry, please.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa arti kata カレー?', 'What does カレー mean?'],
        'カレー',
        [
          ['kari', 'curry'],
          ['kopi', 'coffee'],
          ['kue', 'cake'],
          ['salad', 'salad'],
        ],
        0,
        [
          ['Benar! カレー berarti kari.', 'Correct! カレー means curry.'],
          ['Kopi adalah コーヒー.', 'Coffee is コーヒー.'],
          ['Kue adalah ケーキ.', 'Cake is ケーキ.'],
          ['Salad adalah サラダ.', 'Salad is サラダ.'],
        ],
        { skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih hidangan yang paling cocok dengan pilihan kepedasan 甘口・中辛・辛口.', 'Choose the dish ordered with spice levels mild, medium, or hot.'],
        '中辛[ちゅうから]のチキン（　　）を大盛[おおも]りでください。',
        [
          ['カレー', 'カレー'],
          ['アイスクリーム', 'アイスクリーム'],
          ['紅茶[こうちゃ]', '紅茶[こうちゃ]'],
          ['りんご', 'りんご'],
        ],
        0,
        [
          ['Tepat! チキンカレー dengan tingkat kepedasan 中辛 (sedang) dan porsi 大盛り (besar).', 'Correct! Medium-spicy chicken カレー in a large serving fits naturally.'],
          ['アイスクリーム adalah makanan penutup dingin manis.', 'アイスクリーム is sweet ice cream.'],
          ['紅茶 adalah teh hitam.', '紅茶 is black tea.'],
          ['りんご adalah buah apel.', 'りんご is an apple.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V312',
    meaning: ['kue; kue tart', 'cake'],
    usage: [
      'Menyebut aneka kue manis bergaya Barat (strawberry shortcake, cheesecake, chocolate cake). Toko kue disebut ケーキ屋 (ケーキや).',
      'Refers to Western-style cakes (shortcake, cheesecake, chocolate cake). A pastry/cake shop is ケーキ屋 (ケーキや).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '誕生日[たんじょうび]ケーキ', translation: ['kue ulang tahun', 'birthday cake'] },
        { ja: 'ケーキ屋[や]', translation: ['toko kue', 'cake shop / patisserie'] },
      ],
    },
    examples: [
      {
        context: ['Bersantai sore', 'Afternoon tea'],
        ja: '午後の休[やす]みにチーズケーキと紅茶[こうちゃ]を楽[たの]しみました。',
        translation: ['Saat istirahat sore saya menikmati cheesecake dan teh hitam.', 'During my afternoon break I enjoyed cheesecake and black tea.'],
      },
      {
        context: ['Merayakan ulang tahun', 'Birthday celebration'],
        ja: '駅[えき]のケーキ屋[や]で母[はは]のためにケーキを買[か]って帰[かえ]りました。',
        translation: ['Saya membelikan kue untuk ibu di toko kue stasiun dalam perjalanan pulang.', 'I bought a cake for my mother at the station cake shop on the way home.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa arti kata ケーキ?', 'What does ケーキ mean?'],
        'ケーキ',
        [
          ['kue; kue tart', 'cake'],
          ['roti', 'bread'],
          ['kari', 'curry'],
          ['es krim', 'ice cream'],
        ],
        0,
        [
          ['Benar! ケーキ berarti kue.', 'Correct! ケーキ means cake.'],
          ['Roti adalah パン.', 'Bread is パン.'],
          ['Kari adalah カレー.', 'Curry is カレー.'],
          ['Es krim adalah アイスクリーム.', 'Ice cream is アイスクリーム.'],
        ],
        { skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih makanan penutup manis yang identik dengan lilin ulang tahun.', 'Choose the sweet dessert traditionally served with birthday candles.'],
        '友達[ともだち]の誕生日[たんじょうび]に手作[てづく]りのチョコレート（　　）を焼[や]きました。',
        [
          ['ケーキ', 'ケーキ'],
          ['ラーメン', 'ラーメン'],
          ['魚[さかな]', '魚[さかな]'],
          ['塩[しお]', '塩[しお]'],
        ],
        0,
        [
          ['Tepat! チョコレートケーキ (kue cokelat) buatan sendiri untuk ulang tahun teman.', 'Correct! Homemade chocolate ケーキ fits a friend’s birthday.'],
          ['ラーメン adalah mi kuah gurih.', 'ラーメン is savory noodle soup.'],
          ['魚 adalah ikan.', '魚 is fish.'],
          ['塩 adalah garam.', '塩 is salt.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V313',
    meaning: ['es krim', 'ice cream'],
    usage: [
      'Hidangan penutup dingin yang sering disingkat アイス dalam percakapan sehari-hari di Jepang (misalnya コンビニでアイスを買う = beli es krim di minimarket).',
      'Frozen sweet dessert, very frequently shortened to アイス in casual Japanese (e.g. コンビニでアイスを買う = buy ice cream at the convenience store).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '抹茶[まっちゃ]アイスクリーム', translation: ['es krim matcha', 'matcha ice cream'] },
        { ja: 'バニラアイスクリーム', translation: ['es krim vanila', 'vanilla ice cream'] },
      ],
    },
    examples: [
      {
        context: ['Wisata ke Kyoto', 'Sightseeing in Kyoto'],
        ja: '京都[きょうと]で濃[こ]い抹茶[まっちゃ]のアイスクリームを食[た]べました。',
        translation: ['Di Kyoto saya makan es krim matcha yang kental.', 'In Kyoto I ate rich matcha ice cream.'],
      },
      {
        context: ['Hari musim panas', 'Summer day'],
        ja: '暑[あつ]すぎて、アイスクリームがすぐ溶[と]けてしまいました。',
        translation: ['Saking panasnya, es krimnya langsung meleleh.', 'It was so hot that the ice cream melted right away.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa arti kata アイスクリーム?', 'What does アイスクリーム mean?'],
        'アイスクリーム',
        [
          ['es krim', 'ice cream'],
          ['kue tart', 'cake'],
          ['susu dingin', 'cold milk'],
          ['jus buah', 'fruit juice'],
        ],
        0,
        [
          ['Benar! アイスクリーム berarti es krim.', 'Correct! アイスクリーム means ice cream.'],
          ['Kue adalah ケーキ.', 'Cake is ケーキ.'],
          ['Susu adalah 牛乳[ぎゅうにゅう].', 'Milk is 牛乳[ぎゅうにゅう].'],
          ['Jus adalah ジュース.', 'Juice is ジュース.'],
        ],
        { skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih makanan penutup dingin yang mudah meleleh di hari terik ini.', 'Choose the cold dessert that melts quickly on a hot day.'],
        '食後[しょくご]のデザートに冷[つめ]たいバニラ（　　）を注文[ちゅうもん]しました。',
        [
          ['アイスクリーム', 'アイスクリーム'],
          ['スープ', 'スープ'],
          ['カレー', 'カレー'],
          ['牛肉[ぎゅうにく]', '牛肉[ぎゅうにく]'],
        ],
        0,
        [
          ['Tepat! バニラアイスクリーム (es krim vanila dingin) cocok sebagai hidangan penutup.', 'Correct! Cold vanilla アイスクリーム fits naturally as a dessert.'],
          ['スープ adalah sup hangat.', 'スープ is warm soup.'],
          ['カレー adalah hidangan utama.', 'カレー is a main dish.'],
          ['牛肉 adalah daging sapi.', '牛肉 is beef.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V314',
    meaning: ['gula', 'sugar'],
    usage: [
      'Pemanis untuk minuman (kopi, teh hitam) dan bahan memasak/membuat kue. Dalam percakapan sopan sehari-hari sering diberi awalan お menjadi お砂糖 (おさとう).',
      'Sweetener for drinks (coffee, black tea) and cooking or baking. Frequently softened to お砂糖 (おさとう) in everyday conversation.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '砂糖[さとう]を入[い]れる', translation: ['menambahkan gula', 'to add sugar'] },
        { ja: '砂糖[さとう]と塩[しお]', translation: ['gula dan garam', 'sugar and salt'] },
      ],
    },
    examples: [
      {
        context: ['Di kafe', 'At a café'],
        ja: 'コーヒーに砂糖[さとう]とミルクを入[い]れますか。',
        translation: ['Apakah Anda menambahkan gula dan susu ke dalam kopi?', 'Do you take sugar and milk in your coffee?'],
      },
      {
        context: ['Kesalahan di dapur', 'Kitchen mix-up'],
        ja: '塩[しお]と間違[まちが]えて、料理[りょうり]に砂糖[さとう]をたくさん入[い]れてしまいました。',
        translation: ['Saya keliru dengan garam dan malah memasukkan banyak gula ke masakan.', 'I mistook it for salt and accidentally put lots of sugar into the dish.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 砂糖[さとう].', 'Choose the right meaning for 砂糖[さとう].'],
        '砂糖[さとう]',
        [
          ['gula', 'sugar'],
          ['garam', 'salt'],
          ['rasa', 'taste'],
          ['susu', 'milk'],
        ],
        0,
        [
          ['Benar! 砂糖[さとう] berarti gula.', 'Correct! 砂糖[さとう] means sugar.'],
          ['Garam adalah 塩[しお].', 'Salt is 塩[しお].'],
          ['Rasa adalah 味[あじ].', 'Taste is 味[あじ].'],
          ['Susu adalah 牛乳[ぎゅうにゅう].', 'Milk is 牛乳[ぎゅうにゅう].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih bumbu pemanis yang biasa ditawarkan bersama teh hitam panas.', 'Choose the sweetener commonly offered with hot black tea.'],
        '紅茶[こうちゃ]が苦[にが]いので、（　　）を少[すこ]し入[い]れてもいいですか。',
        [
          ['お砂糖[さとう]', 'お砂糖[さとう]'],
          ['お塩[しお]', 'お塩[しお]'],
          ['魚[さかな]', '魚[さかな]'],
          ['野菜[やさい]', '野菜[やさい]'],
        ],
        0,
        [
          ['Tepat! Untuk mengurangi rasa pahit pada teh hitam, tambahkan お砂糖[さとう] (gula).', 'Correct! To soften bitter black tea, you add お砂糖[さとう] (sugar).'],
          ['お塩 (garam) membuat teh jadi asin, bukan manis.', 'お塩 (salt) would make tea salty rather than sweet.'],
          ['魚 adalah ikan.', '魚 is fish.'],
          ['野菜 adalah sayuran.', '野菜 is vegetables.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V315',
    meaning: ['garam', 'salt'],
    usage: [
      'Bumbu dasar pemberi rasa asin (sering disebut お塩 dalam rumah tangga). Juga nama salah satu varian kuah ramen bening (塩ラーメン = shio ramen).',
      'Basic salty seasoning (often お塩 at home). Also names a light, clear ramen broth style (塩ラーメン = shio ramen).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '塩[しお]をかける', translation: ['menaburkan garam', 'to sprinkle salt'] },
        { ja: '塩[しお]ラーメン', translation: ['ramen kuah garam (bening)', 'salt-broth ramen'] },
      ],
    },
    examples: [
      {
        context: ['Di meja makan', 'At the dining table'],
        ja: 'すみません、そこの塩[しお]を取[と]っていただけますか。',
        translation: ['Permisi, bisakah tolong ambilkan garam di sebelah sana?', 'Excuse me, could you pass the salt over there?'],
      },
      {
        context: ['Memasak di rumah', 'Cooking at home'],
        ja: 'スープの味[あじ]が薄[うす]いので、塩[しお]を少[すこ]し足[た]しました。',
        translation: ['Karena rasa supnya hambar, saya menambahkan sedikit garam.', 'The soup tasted bland, so I added a little salt.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa arti kata 塩[しお]?', 'What does 塩[しお] mean?'],
        '塩[しお]',
        [
          ['garam', 'salt'],
          ['gula', 'sugar'],
          ['rasa', 'taste'],
          ['telur', 'egg'],
        ],
        0,
        [
          ['Benar! 塩[しお] berarti garam.', 'Correct! 塩[しお] means salt.'],
          ['Gula adalah 砂糖[さとう].', 'Sugar is 砂糖[さとう].'],
          ['Rasa adalah 味[あじ].', 'Taste is 味[あじ].'],
          ['Telur adalah 卵[たまご].', 'Egg is 卵[たまご].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih bumbu asin yang tepat untuk menaikkan rasa sup yang hambar.', 'Choose the salty seasoning to fix a bland soup.'],
        '健康[けんこう]のために、料理[りょうり]に使う（　　）を少[すく]なくしています。',
        [
          ['塩[しお]', '塩[しお]'],
          ['注文[ちゅうもん]', '注文[ちゅうもん]'],
          ['お腹[なか]', 'お腹[なか]'],
          ['果物[くだもの]', '果物[くだもの]'],
        ],
        0,
        [
          ['Tepat! Mengurangi pemakaian 塩[しお] (garam) sangat umum untuk menjaga kesehatan.', 'Correct! Cutting back on 塩[しお] (salt) in cooking is a classic health habit.'],
          ['注文 berarti pesanan.', '注文 means order.'],
          ['お腹 berarti perut.', 'お腹 means stomach.'],
          ['果物 berarti buah.', '果物 means fruit.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V316',
    meaning: ['rasa; cita rasa', 'taste; flavor'],
    usage: [
      'Menyatakan cita rasa makanan atau minuman (味がいい = rasanya enak, 味が濃い = rasanya pekat/kuat, 味が薄い = rasanya ringan/hambar), maupun varian rasa (抹茶味 = rasa matcha).',
      'Refers to the taste or flavor of food and drinks (味がいい = tastes good, 味が濃い = strong flavor, 味が薄い = mild/bland), as well as flavor varieties (抹茶味 = matcha flavor).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '味[あじ]がいい', translation: ['rasanya enak', 'it tastes good'] },
        { ja: '味[あじ]が濃[こ]い / 薄[うす]い', translation: ['rasanya pekat / hambar', 'strong / mild flavor'] },
      ],
      kanjiLinks: [{ character: '味', meaning: ['rasa', 'taste; flavor'] }],
    },
    examples: [
      {
        context: ['Memilih es krim', 'Choosing ice cream'],
        ja: 'アイスクリームは何[なん]の味[あじ]が一番[いちばん]好[す]きですか。',
        translation: ['Es krim rasa apa yang paling Anda sukai?', 'What flavor of ice cream do you like best?'],
      },
      {
        context: ['Mencicipi masakan', 'Tasting a dish'],
        ja: 'この店[みせ]のカレーは少[すこ]し甘[あま]くて優[やさ]しい味[あじ]です。',
        translation: ['Kari di kedai ini rasanya agak manis dan lembut.', 'The curry at this shop has a mildly sweet, gentle flavor.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 味[あじ].', 'Choose the right meaning for 味[あじ].'],
        '味[あじ]',
        [
          ['rasa; cita rasa', 'taste; flavor'],
          ['perut', 'stomach'],
          ['garam', 'salt'],
          ['pesanan', 'order'],
        ],
        0,
        [
          ['Benar! 味[あじ] berarti rasa atau cita rasa.', 'Correct! 味[あじ] means taste or flavor.'],
          ['Perut adalah お腹[なか].', 'Stomach is お腹[なか].'],
          ['Garam adalah 塩[しお].', 'Salt is 塩[しお].'],
          ['Pesanan adalah 注文[ちゅうもん].', 'Order is 注文[ちゅうもん].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang mencicipi masakan ibu berikut.', 'Complete this sentence about the familiar flavor of home cooking.'],
        'このスープは母[はは]が作[つく]ってくれたのと同[おな]じ（　　）がします。',
        [
          ['味[あじ]', '味[あじ]'],
          ['注文[ちゅうもん]', '注文[ちゅうもん]'],
          ['おかわり', 'おかわり'],
          ['お腹[なか]', 'お腹[なか]'],
        ],
        0,
        [
          ['Tepat! 同じ味がします berarti memiliki cita rasa yang sama.', 'Correct! 同じ味がします means it has the very same taste.'],
          ['注文 berarti pesanan.', '注文 means order.'],
          ['おかわり berarti tambah porsi.', 'おかわり means seconds/refill.'],
          ['お腹 berarti perut.', 'お腹 means stomach.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V317',
    meaning: ['enak; lezat', 'delicious; tasty'],
    usage: [
      'Kata sifat paling sering diucapkan saat memuji makanan dan minuman (美味[おい]しい!). Biasanya ditulis dengan hiragana おいしい dalam keseharian. Lawan katanya adalah まずい.',
      'The go-to adjective for praising delicious food and drinks (美味[おい]しい!). Commonly written in hiragana (おいしい) in everyday use. Its antonym is まずい.',
    ],
    guide: {
      pos: 'i-adj',
      register: 'neutral',
      collocations: [
        { ja: 'とても美味[おい]しい', translation: ['sangat lezat', 'very delicious'] },
        { ja: '美味[おい]しそう', translation: ['kelihatannya enak', 'looks delicious'] },
      ],
    },
    examples: [
      {
        context: ['Mencicipi sushi', 'Tasting sushi'],
        ja: 'わあ、このサーモンのお寿司[すし]、本当[ほんとう]に美味[おい]しいですね！',
        translation: ['Wah, sushi salmon ini benar-benar enak sekali!', 'Wow, this salmon sushi is truly delicious!'],
      },
      {
        context: ['Seusai makan', 'After a meal'],
        ja: 'ごちそうさまでした。とても美味[おい]しかったです。',
        translation: ['Terima kasih atas hidangannya. Tadi sangat lezat.', 'Thank you for the meal. It was very delicious.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 美味[おい]しい.', 'Choose the right meaning for 美味[おい]しい.'],
        '美味[おい]しい',
        [
          ['enak; lezat', 'delicious; tasty'],
          ['tidak enak', 'bad-tasting'],
          ['terlalu mahal', 'too expensive'],
          ['sangat lapar', 'very hungry'],
        ],
        0,
        [
          ['Benar! 美味[おい]しい berarti enak atau lezat.', 'Correct! 美味[おい]しい means delicious or tasty.'],
          ['Tidak enak adalah まずい.', 'Bad-tasting is まずい.'],
          ['Mahal adalah 高[たか]い.', 'Expensive is 高[たか]い.'],
          ['Lapar adalah お腹[なか]が空[す]いた.', 'Hungry is お腹[なか]が空[す]いた.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi pujian hangat untuk hidangan buatan tuan rumah berikut.', 'Complete this warm compliment for a host’s home-cooked meal.'],
        'この手料理[てりょうり]、最高[さいこう]に（　　）です！もう一杯[いっぱい]いいですか。',
        [
          ['美味[おい]しい', '美味[おい]しい'],
          ['まずい', 'まずい'],
          ['悪[わる]い', '悪[わる]い'],
          ['難[むずか]しい', '難[むずか]しい'],
        ],
        0,
        [
          ['Tepat! Sampai ingin nambah satu porsi lagi menunjukkan makanannya 美味[おい]しい.', 'Correct! Asking for another serving shows the food is 美味[おい]しい (delicious).'],
          ['まずい berarti tidak enak—sangat tidak sopan diucapkan pada tuan rumah.', 'まずい means bad-tasting and would be very rude to a host.'],
          ['悪い berarti buruk.', '悪い means bad.'],
          ['難しい berarti sulit.', '難しい means difficult.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V318',
    meaning: ['tidak enak (rasanya)', 'bad-tasting; unappetizing'],
    usage: [
      'Lawan kata langsung dari 美味しい. Nadanya sangat terus terang—aman dipakai untuk obat pahit atau masakan sendiri yang gagal, tetapi hindari mengatakannya di depan koki atau tuan rumah (lebih sopan katakan あまり好きじゃない atau 口に合わない).',
      'Direct antonym of 美味しい. Very blunt—fine for bitter medicine or your own failed cooking, but avoid saying it to a chef or host (soften it to あまり好きじゃない).',
    ],
    guide: {
      pos: 'i-adj',
      register: 'casual',
      collocations: [
        { ja: 'まずい薬[くすり]', translation: ['obat yang rasanya tidak enak', 'bad-tasting medicine'] },
        { ja: '味[あじ]がまずい', translation: ['rasanya tidak enak', 'the flavor is awful'] },
      ],
      trap: {
        note: [
          'Jangan ucapkan まずい kepada orang yang memasakkan Anda makanan karena terasa sangat kasar; simpan untuk keluhan pribadi atau obat pahit.',
          'Avoid saying まずい to anyone who cooked for you, as it sounds harsh; reserve it for bitter medicine or joking about your own cooking.',
        ],
      },
    },
    examples: [
      {
        context: ['Minum obat pahit', 'Taking bitter medicine'],
        ja: 'この粉薬[こなぐすり]はすごくまずいですが、飲[の]まなければなりません。',
        translation: ['Obat bubuk ini rasanya tidak enak sekali, tetapi harus diminum.', 'This powdered medicine tastes awful, yet I have to take it.'],
      },
      {
        context: ['Gagal memasak', 'Cooking mishap'],
        ja: '塩[しお]を入れすぎて、スープがとてもまずくなってしまいました。',
        translation: ['Saya terlalu banyak memberi garam sehingga supnya jadi tidak enak sekali.', 'I put in too much salt, so the soup turned out terrible.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk まずい.', 'Choose the right meaning for まずい.'],
        'まずい',
        [
          ['tidak enak (rasanya)', 'bad-tasting'],
          ['sangat enak', 'very delicious'],
          ['terlalu manis', 'too sweet'],
          ['sangat kenyang', 'very full'],
        ],
        0,
        [
          ['Benar! まずい berarti tidak enak rasanya.', 'Correct! まずい means bad-tasting.'],
          ['Enak adalah 美味[おい]しい (lawan katanya).', 'Delicious is 美味[おい]しい (its antonym).'],
          ['Manis adalah 甘[あま]い.', 'Sweet is 甘[あま]い.'],
          ['Kenyang adalah お腹[なか]がいっぱい.', 'Full is お腹[なか]がいっぱい.'],
        ],
        { skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang kesalahan menukar gula dan garam saat membuat kue.', 'Complete this sentence about accidentally using salt instead of sugar in a cake.'],
        '砂糖[さとう]の代[か]わりに塩[しお]を入[い]れたので、ケーキがとても（　　）かったです。',
        [
          ['まず', 'まず'],
          ['美味[おい]し', '美味[おい]し'],
          ['嬉[うれ]し', '嬉[うれ]し'],
          ['優[やさ]し', '優[やさ]し'],
        ],
        0,
        [
          ['Tepat! Kue yang diberi garam bukannya gula tentu rasanya まずかった (tidak enak).', 'Correct! A cake made with salt instead of sugar is bound to taste bad (まずかった).'],
          ['美味しかった berarti lezat, tidak cocok untuk kue asin.', '美味しかった means delicious, contradicting a salty cake.'],
          ['嬉しかった berarti gembira.', '嬉しかった means glad.'],
          ['優しかった berarti baik hati.', '優しかった means kind.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V319',
    meaning: ['perut', 'stomach; belly'],
    usage: [
      'Kata sopan sehari-hari untuk perut. Wajib dihafal bersama dua ungkapan restoran paling penting: お腹が空いた (おなかがすいた = lapar) dan お腹がいっぱい (kenyang).',
      'Everyday polite word for stomach/belly. Essential for the two most useful restaurant expressions: お腹が空いた (I am hungry) and お腹がいっぱい (I am full).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: 'お腹[なか]が空[す]いた', translation: ['perut lapar', 'I am hungry'] },
        { ja: 'お腹[なか]がいっぱいだ', translation: ['perut kenyang', 'I am full'] },
      ],
    },
    examples: [
      {
        context: ['Menjelang makan siang', 'Before lunch'],
        ja: 'もう十二時[じゅうにじ]ですね。お腹[なか]が空[す]いたので、何[なに]か食[た]べましょう。',
        translation: ['Sudah jam 12 ya. Saya lapar, mari makan sesuatu.', 'It is already twelve. I am hungry, so let us grab something to eat.'],
      },
      {
        context: ['Selesai makan besar', 'After a hearty meal'],
        ja: 'たくさん食[た]べて、お腹[なか]がいっぱいになりました。',
        translation: ['Setelah makan banyak, perut saya jadi kenyang sekali.', 'I ate so much that my stomach is completely full.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk お腹[なか].', 'Choose the right meaning for お腹[なか].'],
        'お腹[なか]',
        [
          ['perut', 'stomach; belly'],
          ['rasa makanan', 'taste of food'],
          ['tambah porsi', 'another serving'],
          ['pesanan makanan', 'food order'],
        ],
        0,
        [
          ['Benar! お腹[なか] berarti perut.', 'Correct! お腹[なか] means stomach or belly.'],
          ['Rasa adalah 味[あじ].', 'Taste is 味[あじ].'],
          ['Tambah porsi adalah おかわり.', 'Another serving is おかわり.'],
          ['Pesanan adalah 注文[ちゅうもん].', 'Order is 注文[ちゅうもん].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi ungkapan bahasa Jepang untuk "saya kenyang".', 'Complete the Japanese expression for "I am full."'],
        'もう十分[じゅうぶん]食[た]べました。（　　）がいっぱいです。',
        [
          ['お腹[なか]', 'お腹[なか]'],
          ['味[あじ]', '味[あじ]'],
          ['注文[ちゅうもん]', '注文[ちゅうもん]'],
          ['飲み物[のみもの]', '飲み物[のみもの]'],
        ],
        0,
        [
          ['Tepat! お腹[なか]がいっぱいです berarti perut sudah kenyang.', 'Correct! お腹[なか]がいっぱいです means my stomach is full.'],
          ['味がいっぱい tidak berarti kenyang.', '味がいっぱい does not mean full.'],
          ['注文 berarti pesanan.', '注文 means order.'],
          ['飲み物 berarti minuman.', '飲み物 means drinks.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V320',
    meaning: ['tambah satu porsi lagi; isi ulang', 'another serving; seconds; refill'],
    usage: [
      'Dipakai saat meminta tambahan nasi, sup, teh, atau minuman di rumah maupun restoran (おかわりをください = tolong tambah satu porsi lagi). Di banyak restoran定食 Jepang tertera tulisan ごはんおかわり自由 (bebas tambah nasi).',
      'Used when asking for seconds of rice, soup, tea, or drinks at home or a restaurant (おかわりをください = another serving, please). Many set-meal diners offer ごはんおかわり自由 (free rice refills).',
    ],
    guide: {
      pos: 'expression',
      register: 'neutral',
      collocations: [
        { ja: 'おかわりをください', translation: ['tolong tambah satu porsi lagi', 'another serving, please'] },
        { ja: 'ごはんおかわり自由[じゆう]', translation: ['bebas tambah nasi gratis', 'free rice refills'] },
      ],
    },
    examples: [
      {
        context: ['Makan di rumah', 'At the family table'],
        ja: 'このカレー、すごく美味[おい]しい！おかわりしてもいい？',
        translation: ['Kari ini enak sekali! Boleh saya nambah lagi?', 'This curry is so good! May I have seconds?'],
      },
      {
        context: ['Di restoran paket siang', 'At a set-meal diner'],
        ja: 'すみません、ごはんのおかわりをお願[ねが]いします。',
        translation: ['Permisi, saya minta tambah nasi satu porsi lagi.', 'Excuse me, may I have another bowl of rice, please?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Kapan kata おかわり diucapkan saat makan?', 'When do you say おかわり during a meal?'],
        'おかわり',
        [
          ['saat ingin menambah satu porsi/gelas lagi', 'when asking for another serving or refill'],
          ['saat meminta bon pembayaran', 'when asking for the check'],
          ['saat perut sudah terlalu kenyang', 'when you are completely full'],
          ['saat menanyakan bahan makanan', 'when asking about ingredients'],
        ],
        0,
        [
          ['Benar! おかわり berarti menambah satu porsi makanan atau isi ulang minuman.', 'Correct! おかわり means seconds or a refill.'],
          ['Meminta bon pembayaran adalah お会計[かいけい]をお願[ねが]いします.', 'Asking for the check is お会計[かいけい]をお願[ねが]いします.'],
          ['Kenyang adalah お腹[なか]がいっぱい.', 'Being full is お腹[なか]がいっぱい.'],
          ['Menanyakan pesanan adalah 注文[ちゅうもん].', 'Placing an order is 注文[ちゅうもん].'],
        ],
        { skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih ungkapan yang tepat untuk meminta tambahan nasi gratis di restoran.', 'Choose the right word to request a second bowl of rice.'],
        'すみません、ごはんの（　　）をいただけますか。',
        [
          ['おかわり', 'おかわり'],
          ['まずい', 'まずい'],
          ['お腹[なか]', 'お腹[なか]'],
          ['砂糖[さとう]', '砂糖[さとう]'],
        ],
        0,
        [
          ['Tepat! ごはんのおかわりをいただけますか = bolehkah saya minta tambah nasi?', 'Correct! ごはんのおかわりをいただけますか politely asks for another bowl of rice.'],
          ['まずい adalah kata sifat (tidak enak).', 'まずい is an adjective (bad-tasting).'],
          ['お腹 berarti perut.', 'お腹 means stomach.'],
          ['砂糖 berarti gula.', '砂糖 means sugar.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
];
