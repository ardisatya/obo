// JLPT N5 Unit 14 — Rumah dan letak benda (Home and Object Locations)
// Single-source bilingual authored module (40 items: V521–V560).
import { bilingualQ } from '../bilingual-unit.mjs';

export default [
  {
    id: 'V521',
    meaning: ['dapur', 'kitchen'],
    usage: [
      'Kata asli Jepang untuk dapur di rumah. Di apartemen modern dan denah properti, kata serapan キッチン juga sangat sering dipakai.',
      'Traditional Japanese word for a home kitchen. In modern apartments and floor plans, the loanword キッチン is also very common.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '台所[だいどころ]で料理[りょうり]する', translation: ['memasak di dapur', 'to cook in the kitchen'] },
        { ja: '広[ひろ]い台所[だいどころ]', translation: ['dapur yang luas', 'a spacious kitchen'] },
      ],
      nuance: [
        {
          compareTerm: 'キッチン',
          compareReading: 'キッチン',
          diff: [
            '台所 bernuansa akrab/rumah tangga tradisional; キッチン terasa lebih modern dan sering digunakan di iklan apartemen atau desain interior.',
            '台所 feels traditional and homey; キッチン sounds more modern and is standard in apartment listings.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '台', meaning: ['meja; alas', 'stand; counter'] },
        { character: '所', meaning: ['tempat', 'place'] },
      ],
    },
    examples: [
      {
        context: ['Pagi hari di rumah', 'Morning at home'],
        ja: '母[はは]は今[いま]、台所[だいどころ]で朝[あさ]ごはんを作[つく]っています。',
        translation: ['Ibu sekarang sedang membuat sarapan di dapur.', 'My mother is making breakfast in the kitchen right now.'],
      },
      {
        context: ['Melihat denah apartemen', 'Viewing an apartment'],
        ja: 'この部屋[へや]は台所[だいどころ]に冷蔵庫[れいぞうこ]を置[お]く場所[ばしょ]があります。',
        translation: ['Apartemen ini punya ruang untuk menaruh kulkas di dapur.', 'This apartment has space in the kitchen to place a refrigerator.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 台所[だいどころ].', 'Choose the right meaning for 台所[だいどころ].'],
        '台所[だいどころ]',
        [
          ['dapur', 'kitchen'],
          ['ruang tamu', 'living room'],
          ['kamar tidur', 'bedroom'],
          ['taman', 'garden'],
        ],
        0,
        [
          ['Benar! 台所[だいどころ] berarti dapur.', 'Correct! 台所[だいどころ] means kitchen.'],
          ['Ruang keluarga adalah 居間[いま].', 'Living room is 居間[いま].'],
          ['Kamar tidur adalah 寝室[しんしつ].', 'Bedroom is 寝室[しんしつ].'],
          ['Taman/halaman adalah 庭[にわ].', 'Garden is 庭[にわ].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang mencuci piring setelah makan malam berikut.', 'Complete this sentence about washing dishes after dinner.'],
        '晩[ばん]ごはんのあと、（　）でお皿[さら]を洗[あら]いました。',
        [
          ['台所[だいどころ]', '台所[だいどころ]'],
          ['玄関[げんかん]', '玄関[げんかん]'],
          ['寝室[しんしつ]', '寝室[しんしつ]'],
          ['ベランダ', 'ベランダ'],
        ],
        0,
        [
          ['Tepat! Mencuci piring dilakukan di 台所 (dapur).', 'Correct! Washing dishes is done in the 台所 (kitchen).'],
          ['玄関 berarti area pintu masuk rumah.', '玄関 means entranceway.'],
          ['寝室 berarti kamar tidur.', '寝室 means bedroom.'],
          ['ベランダ berarti balkon.', 'ベランダ means balcony.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V522',
    meaning: ['area pintu masuk rumah; serambi depan (genkan)', 'entranceway; foyer (genkan)'],
    usage: [
      'Bagian khusus di pintu masuk rumah/apartemen Jepang yang lantainya lebih rendah sebagai tempat melepas dan menata sepatu sebelum naik ke dalam rumah.',
      'The sunken entryway inside a Japanese home or apartment where you take off and arrange your shoes before stepping up into the living area.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '玄関[げんかん]で靴[くつ]を脱[ぬ]ぐ', translation: ['melepas sepatu di pintu masuk', 'to take off shoes at the entranceway'] },
        { ja: '玄関[げんかん]の鍵[かぎ]', translation: ['kunci pintu depan', 'front door key'] },
      ],
      kanjiLinks: [{ character: '関', meaning: ['gerbang; kaitan', 'barrier; gate'] }],
    },
    examples: [
      {
        context: ['Bertamu ke rumah teman', 'Visiting a friend’s home'],
        ja: '日本[にほん]の家[いえ]では、玄関[げんかん]で靴[くつ]を脱[ぬ]いで上[あ]がります。',
        translation: ['Di rumah Jepang, kita melepas sepatu di genkan lalu naik ke dalam.', 'In a Japanese house, you take off your shoes at the entranceway before stepping inside.'],
      },
      {
        context: ['Menaruh payung', 'Storing an umbrella'],
        ja: 'ぬれた傘[かさ]は玄関[げんかん]の外[そと]に置[お]いてください。',
        translation: ['Tolong taruh payung yang basah di luar area pintu masuk.', 'Please leave wet umbrellas outside the entranceway.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 玄関[げんかん].', 'Choose the right meaning for 玄関[げんかん].'],
        '玄関[げんかん]',
        [
          ['area pintu masuk rumah (genkan)', 'entranceway; foyer'],
          ['kamar mandi', 'bathroom'],
          ['dapur', 'kitchen'],
          ['balkon', 'balcony'],
        ],
        0,
        [
          ['Benar! 玄関[げんかん] berarti area pintu masuk rumah tempat melepas sepatu.', 'Correct! 玄関[げんかん] means entranceway/foyer.'],
          ['Kamar mandi adalah 浴室[よくしつ].', 'Bathroom is 浴室[よくしつ].'],
          ['Dapur adalah 台所[だいどころ].', 'Kitchen is 台所[だいどころ].'],
          ['Balkon adalah ベランダ.', 'Balcony is ベランダ.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang menerima paket di pintu depan berikut.', 'Complete this sentence about picking up a delivery at the front door.'],
        '宅配便[たくはいびん]が来[き]たので、（　）へ出[で]て荷物[にもつ]を受[う]け取[と]りました。',
        [
          ['玄関[げんかん]', '玄関[げんかん]'],
          ['浴室[よくしつ]', '浴室[よくしつ]'],
          ['冷蔵庫[れいぞうこ]', '冷蔵庫[れいぞうこ]'],
          ['棚[たな]', '棚[たな]'],
        ],
        0,
        [
          ['Tepat! Paket diterima di 玄関 (pintu masuk rumah).', 'Correct! Deliveries are received at the 玄関 (entranceway).'],
          ['浴室 berarti kamar mandi.', '浴室 means bathroom.'],
          ['冷蔵庫 berarti kulkas.', '冷蔵庫 means refrigerator.'],
          ['棚 berarti rak.', '棚 means shelf.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V523',
    meaning: ['ruang keluarga; ruang tamu', 'living room'],
    usage: [
      'Menyebut ruangan utama tempat anggota keluarga berkumpul, menonton TV, atau bersantai. Dalam gaya modern, kata serapan リビング juga sangat lazim.',
      'Refers to the main room where family members gather, watch TV, or relax. In modern speech, the loanword リビング is equally common.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '居間[いま]でテレビを見[み]る', translation: ['menonton TV di ruang keluarga', 'to watch TV in the living room'] },
        { ja: '明[あか]るい居間[いま]', translation: ['ruang keluarga yang terang', 'a bright living room'] },
      ],
      kanjiLinks: [
        { character: '居', meaning: ['tinggal; berada', 'reside; stay'] },
        { character: '間', meaning: ['ruang; selang', 'room; space'] },
      ],
    },
    examples: [
      {
        context: ['Sore bersama keluarga', 'Family evening'],
        ja: '夕食[ゆうしょく]のあと、家族[かぞく]みんなで居間[いま]に集[あつ]まって話[はな]します。',
        translation: ['Setelah makan malam, seluruh keluarga berkumpul dan mengobrol di ruang keluarga.', 'After dinner, the whole family gathers in the living room to talk.'],
      },
      {
        context: ['Letak perabot', 'Furniture layout'],
        ja: '居間[いま]の真[ま]ん中[なか]に大[おお]きいテーブルがあります。',
        translation: ['Di tengah ruang keluarga ada meja besar.', 'There is a big table in the middle of the living room.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 居間[いま].', 'Choose the right meaning for 居間[いま].'],
        '居間[いま]',
        [
          ['ruang keluarga; ruang tamu', 'living room'],
          ['kamar tidur', 'bedroom'],
          ['dapur', 'kitchen'],
          ['tempat cuci muka', 'washroom'],
        ],
        0,
        [
          ['Benar! 居間[いま] berarti ruang keluarga atau ruang tamu.', 'Correct! 居間[いま] means living room.'],
          ['Kamar tidur adalah 寝室[しんしつ].', 'Bedroom is 寝室[しんしつ].'],
          ['Dapur adalah 台所[だいどころ].', 'Kitchen is 台所[だいどころ].'],
          ['Tempat cuci muka adalah 洗面所[せんめんじょ].', 'Washroom is 洗面所[せんめんじょ].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang bersantai di sofa ruang keluarga berikut.', 'Complete this sentence about relaxing on the living room sofa.'],
        '父[ちち]は（　）のソファで新聞[しんぶん]を読[よ]んでいます。',
        [
          ['居間[いま]', '居間[いま]'],
          ['浴室[よくしつ]', '浴室[よくしつ]'],
          ['玄関[げんかん]', '玄関[げんかん]'],
          ['引[ひ]き出[だ]し', '引[ひ]き出[だ]し'],
        ],
        0,
        [
          ['Tepat! Sofa berada di 居間 (ruang keluarga).', 'Correct! The sofa is in the 居間 (living room).'],
          ['浴室 berarti kamar mandi.', '浴室 means bathroom.'],
          ['玄関 berarti area pintu masuk.', '玄関 means entranceway.'],
          ['引き出し berarti laci.', '引き出し means drawer.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V524',
    meaning: ['kamar tidur', 'bedroom'],
    usage: [
      'Gabungan 寝 (tidur) + 室 (ruangan). Dipakai untuk menyebut ruangan khusus untuk tidur di rumah atau apartemen berukuran beberapa kamar.',
      'Compound of 寝 (sleep) + 室 (room). Used for a dedicated bedroom in a multi-room house or apartment.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '二階[にかい]の寝室[しんしつ]', translation: ['kamar tidur di lantai dua', 'upstairs bedroom'] },
        { ja: '寝室[しんしつ]のベッド', translation: ['tempat tidur di kamar tidur', 'the bed in the bedroom'] },
      ],
      kanjiLinks: [
        { character: '寝', meaning: ['tidur', 'sleep'] },
        { character: '室', meaning: ['ruangan', 'room'] },
      ],
    },
    examples: [
      {
        context: ['Denah rumah', 'House layout'],
        ja: 'うちは一階[いっかい]が居間[いま]で、二階[にかい]に寝室[しんしつ]が二[ふた]つあります。',
        translation: ['Rumah kami lantai satunya ruang keluarga, dan di lantai dua ada dua kamar tidur.', 'Our house has the living room on the first floor and two bedrooms upstairs.'],
      },
      {
        context: ['Menata kamar', 'Arranging a room'],
        ja: '寝室[しんしつ]の窓[まど]の近[ちか]くにベッドを置[お]いています。',
        translation: ['Saya menaruh tempat tidur di dekat jendela kamar tidur.', 'I keep the bed near the bedroom window.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 寝室[しんしつ].', 'Choose the right meaning for 寝室[しんしつ].'],
        '寝室[しんしつ]',
        [
          ['kamar tidur', 'bedroom'],
          ['kamar mandi', 'bathroom'],
          ['dapur', 'kitchen'],
          ['halaman', 'garden'],
        ],
        0,
        [
          ['Benar! 寝室[しんしつ] berarti kamar tidur.', 'Correct! 寝室[しんしつ] means bedroom.'],
          ['Kamar mandi adalah 浴室[よくしつ].', 'Bathroom is 浴室[よくしつ].'],
          ['Dapur adalah 台所[だいどころ].', 'Kitchen is 台所[だいどころ].'],
          ['Halaman/taman adalah 庭[にわ].', 'Garden is 庭[にわ].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang mematikan lampu kamar tidur berikut.', 'Complete this sentence about turning off the bedroom light.'],
        '眠[ねむ]くなったので、（　）へ行[い]って布団[ふとん]に入[はい]りました。',
        [
          ['寝室[しんしつ]', '寝室[しんしつ]'],
          ['台所[だいどころ]', '台所[だいどころ]'],
          ['玄関[げんかん]', '玄関[げんかん]'],
          ['庭[にわ]', '庭[にわ]'],
        ],
        0,
        [
          ['Tepat! Saat mengantuk, kita pergi ke 寝室 (kamar tidur).', 'Correct! When sleepy, you go to the 寝室 (bedroom).'],
          ['台所 berarti dapur.', '台所 means kitchen.'],
          ['玄関 berarti area pintu masuk.', '玄関 means entranceway.'],
          ['庭 berarti halaman/taman.', '庭 means garden.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V525',
    meaning: ['halaman rumah; taman', 'garden; yard'],
    usage: [
      'Menyebut halaman atau taman pribadi di pekarangan rumah (bukan taman umum kota; taman umum adalah 公園 こうえん).',
      'Refers to a private yard or garden attached to a house (a public park is 公園 こうえん).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '庭[にわ]に花[はな]が咲[さ]く', translation: ['bunga mekar di halaman', 'flowers bloom in the garden'] },
        { ja: '庭[にわ]で犬[いぬ]と遊[あそ]ぶ', translation: ['bermain dengan anjing di halaman', 'to play with a dog in the yard'] },
      ],
      nuance: [
        {
          compareTerm: '公園',
          compareReading: 'こうえん',
          diff: [
            '庭 adalah halaman/kebun milik rumah, kuil, atau gedung; 公園 adalah taman umum terbuka untuk masyarakat luas.',
            '庭 is a private yard or temple/house garden; 公園 is a public park.',
          ],
        },
      ],
      kanjiLinks: [{ character: '庭', meaning: ['halaman; taman', 'garden; courtyard'] }],
    },
    examples: [
      {
        context: ['Hobi berkebun', 'Gardening'],
        ja: '祖父[そふ]は毎朝[まいあさ]、庭[にわ]の花[はな]に水[みず]をやっています。',
        translation: ['Kakek setiap pagi menyirami bunga di halaman.', 'My grandfather waters the flowers in the garden every morning.'],
      },
      {
        context: ['Hewan peliharaan', 'Pets at home'],
        ja: '庭[にわ]の大[おお]きな木[き]の下[した]に猫[ねこ]がいます。',
        translation: ['Di bawah pohon besar di halaman ada seekor kucing.', 'There is a cat under the big tree in the yard.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 庭[にわ].', 'Choose the right meaning for 庭[にわ].'],
        '庭[にわ]',
        [
          ['halaman rumah; taman', 'garden; yard'],
          ['lantai', 'floor'],
          ['dinding', 'wall'],
          ['rak', 'shelf'],
        ],
        0,
        [
          ['Benar! 庭[にわ] berarti halaman rumah atau taman.', 'Correct! 庭[にわ] means garden or yard.'],
          ['Lantai adalah 床[ゆか].', 'Floor is 床[ゆか].'],
          ['Dinding adalah 壁[かべ].', 'Wall is 壁[かべ].'],
          ['Rak adalah 棚[たな].', 'Shelf is 棚[たな].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang menanam sayuran di halaman rumah berikut.', 'Complete this sentence about growing vegetables in the backyard.'],
        'うちの裏[うら]の（　）でトマトを育[そだ]てています。',
        [
          ['庭[にわ]', '庭[にわ]'],
          ['壁[かべ]', '壁[かべ]'],
          ['枕[まくら]', '枕[まくら]'],
          ['冷蔵庫[れいぞうこ]', '冷蔵庫[れいぞうこ]'],
        ],
        0,
        [
          ['Tepat! Menanam tomat di 庭 (halaman/kebun rumah).', 'Correct! Growing tomatoes in the 庭 (yard/garden).'],
          ['壁 berarti dinding.', '壁 means wall.'],
          ['枕 berarti bantal.', '枕 means pillow.'],
          ['冷蔵庫 berarti kulkas.', '冷蔵庫 means refrigerator.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V526',
    meaning: ['kamar mandi (ruang mandi/bak berendam)', 'bathroom (bathing room)'],
    usage: [
      'Istilah formal/denah rumah untuk ruang mandi (biasanya terpisah dari toilet di rumah Jepang). Dalam percakapan sehari-hari di rumah, orang lebih sering menyebutnya お風呂 (おふろ).',
      'Formal/floor-plan word for the bathing room (usually separate from the toilet in Japanese homes). In everyday conversation, お風呂 (おふろ) is more common.',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: '浴室[よくしつ]を掃除[そうじ]する', translation: ['membersihkan kamar mandi', 'to clean the bathroom'] },
        { ja: '浴室[よくしつ]の窓[まど]', translation: ['jendela kamar mandi', 'bathroom window'] },
      ],
      nuance: [
        {
          compareTerm: 'お風呂',
          compareReading: 'おふろ',
          diff: [
            '浴室 dipakai pada denah properti, hotel, dan dokumen resmi; お風呂 adalah kata sehari-hari yang akrab untuk bak mandi maupun ruang mandinya.',
            '浴室 is used on floor plans, hotels, and formal guides; お風呂 is the warm everyday word for the bath/bathroom.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '浴', meaning: ['mandi; berendam', 'bathe'] },
        { character: '室', meaning: ['ruangan', 'room'] },
      ],
    },
    examples: [
      {
        context: ['Mengecek apartemen', 'Checking an apartment'],
        ja: 'このアパートはトイレと浴室[よくしつ]が別[べつ]になっています。',
        translation: ['Apartemen ini toilet dan kamar mandinya terpisah.', 'In this apartment, the toilet and bathroom are separate.'],
      },
      {
        context: ['Di hotel', 'At a hotel'],
        ja: '浴室[よくしつ]の隣[となり]に洗面所[せんめんじょ]があります。',
        translation: ['Di sebelah kamar mandi ada ruang cuci muka (wastafel).', 'There is a washroom next to the bathroom.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 浴室[よくしつ].', 'Choose the right meaning for 浴室[よくしつ].'],
        '浴室[よくしつ]',
        [
          ['kamar mandi', 'bathroom (bathing room)'],
          ['kamar tidur', 'bedroom'],
          ['ruang keluarga', 'living room'],
          ['dapur', 'kitchen'],
        ],
        0,
        [
          ['Benar! 浴室[よくしつ] berarti kamar mandi.', 'Correct! 浴室[よくしつ] means bathroom.'],
          ['Kamar tidur adalah 寝室[しんしつ].', 'Bedroom is 寝室[しんしつ].'],
          ['Ruang keluarga adalah 居間[いま].', 'Living room is 居間[いま].'],
          ['Dapur adalah 台所[だいどころ].', 'Kitchen is 台所[だいどころ].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi panduan penggunaan pengering di ruang mandi berikut.', 'Complete this note about ventilation in the bathroom.'],
        'シャワーを使[つか]ったあと、（　）の換気扇[かんきせん]を付[つ]けておきます。',
        [
          ['浴室[よくしつ]', '浴室[よくしつ]'],
          ['居間[いま]', '居間[いま]'],
          ['玄関[げんかん]', '玄関[げんかん]'],
          ['ベランダ', 'ベランダ'],
        ],
        0,
        [
          ['Tepat! Shower berada di 浴室 (kamar mandi).', 'Correct! The shower is in the 浴室 (bathroom).'],
          ['居間 berarti ruang keluarga.', '居間 means living room.'],
          ['玄関 berarti area pintu masuk.', '玄関 means entranceway.'],
          ['ベランダ berarti balkon.', 'ベランダ means balcony.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V527',
    meaning: ['ruang cuci muka; area wastafel', 'washroom; sink area'],
    usage: [
      'Ruangan dengan wastafel dan cermin tempat mencuci muka, menggosok gigi, dan biasanya juga tempat menaruh mesin cuci di rumah Jepang (bersebelahan dengan 浴室).',
      'The room with a sink and mirror for washing your face and brushing your teeth—usually right next to the bathroom and often where the washing machine sits.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '洗面所[せんめんじょ]で歯[は]を磨[みが]く', translation: ['menggosok gigi di area wastafel', 'to brush teeth at the washroom sink'] },
        { ja: '洗面所[せんめんじょ]の鏡[かがみ]', translation: ['cermin di ruang cuci muka', 'washroom mirror'] },
      ],
      kanjiLinks: [
        { character: '洗', meaning: ['mencuci', 'wash'] },
        { character: '面', meaning: ['wajah; permukaan', 'face; surface'] },
        { character: '所', meaning: ['tempat', 'place'] },
      ],
    },
    examples: [
      {
        context: ['Rutinitas pagi', 'Morning routine'],
        ja: '朝[あさ]起[お]きたら、まず洗面所[せんめんじょ]で顔[かお]を洗[あら]います。',
        translation: ['Setelah bangun pagi, pertama-tama saya mencuci muka di ruang wastafel.', 'When I wake up in the morning, I first wash my face in the washroom.'],
      },
      {
        context: ['Letak mesin cuci', 'Laundry setup'],
        ja: 'うちの洗濯機[せんたくき]は洗面所[せんめんじょ]に置[お]いてあります。',
        translation: ['Mesin cuci rumah kami diletakkan di ruang cuci muka.', 'Our washing machine is placed in the washroom.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 洗面所[せんめんじょ].', 'Choose the right meaning for 洗面所[せんめんじょ].'],
        '洗面所[せんめんじょ]',
        [
          ['ruang cuci muka; area wastafel', 'washroom; sink area'],
          ['dapur', 'kitchen'],
          ['halaman rumah', 'garden'],
          ['balkon', 'balcony'],
        ],
        0,
        [
          ['Benar! 洗面所[せんめんじょ] berarti ruang cuci muka / area wastafel.', 'Correct! 洗面所[せんめんじょ] means washroom / sink area.'],
          ['Dapur adalah 台所[だいどころ].', 'Kitchen is 台所[だいどころ].'],
          ['Halaman adalah 庭[にわ].', 'Garden is 庭[にわ].'],
          ['Balkon adalah ベランダ.', 'Balcony is ベランダ.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang mengambil handuk di dekat wastafel berikut.', 'Complete this sentence about placing clean towels by the sink.'],
        '新[あたら]しいタオルは（　）の棚[たな]に置[お]いてあります。',
        [
          ['洗面所[せんめんじょ]', '洗面所[せんめんじょ]'],
          ['電子[でんし]レンジ', '電子[でんし]レンジ'],
          ['庭[にわ]', '庭[にわ]'],
          ['南[みなみ]', '南[みなみ]'],
        ],
        0,
        [
          ['Tepat! Handuk bersih ditaruh di rak 洗面所 (ruang wastafel).', 'Correct! Clean towels are kept on the shelf in the 洗面所 (washroom).'],
          ['電子レンジ berarti microwave.', '電子レンジ means microwave.'],
          ['庭 berarti halaman.', '庭 means garden.'],
          ['南 berarti selatan.', '南 means south.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V528',
    meaning: ['balkon; beranda', 'balcony; veranda'],
    usage: [
      'Di apartemen Jepang, ベランダ adalah area luar kecil tempat menjemur pakaian dan futon atau menaruh tanaman pot.',
      'In Japanese apartments, the ベランダ is the outdoor balcony used for hanging laundry, airing out futons, or growing potted plants.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: 'ベランダに洗濯物[せんたくもの]を干[ほ]す', translation: ['menjemur cucian di balkon', 'to hang laundry on the balcony'] },
        { ja: '南向[みなみむ]きのベランダ', translation: ['balkon menghadap selatan', 'south-facing balcony'] },
      ],
    },
    examples: [
      {
        context: ['Cuaca cerah', 'Sunny day'],
        ja: '今日[きょう]は天気[てんき]がいいので、ベランダに布団[ふとん]を干[ほ]しました。',
        translation: ['Karena hari ini cuaca cerah, saya menjemur futon di balkon.', 'Because the weather is nice today, I aired the futon on the balcony.'],
      },
      {
        context: ['Menanam bunga', 'Potted flowers'],
        ja: 'ベランダで小[ちい]さい花[はな]を育[そだ]てています。',
        translation: ['Saya menanam bunga-bunga kecil di balkon.', 'I grow small flowers on my balcony.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk ベランダ.', 'Choose the right meaning for ベランダ.'],
        'ベランダ',
        [
          ['balkon; beranda', 'balcony; veranda'],
          ['tempat tidur', 'bed'],
          ['meja', 'table'],
          ['AC', 'air conditioner'],
        ],
        0,
        [
          ['Benar! ベランダ berarti balkon atau beranda.', 'Correct! ベランダ means balcony or veranda.'],
          ['Tempat tidur adalah ベッド.', 'Bed is ベッド.'],
          ['Meja adalah テーブル.', 'Table is テーブル.'],
          ['AC adalah エアコン.', 'Air conditioner is エアコン.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang mengambil jemuran saat hujan mulai turun berikut.', 'Complete this sentence about bringing in laundry when rain starts.'],
        '雨[あめ]が降[ふ]ってきたので、急[いそ]いで（　）からシャツを取[と]り込[こ]みました。',
        [
          ['ベランダ', 'ベランダ'],
          ['冷蔵庫[れいぞうこ]', '冷蔵庫[れいぞうこ]'],
          ['寝室[しんしつ]', '寝室[しんしつ]'],
          ['床[ゆか]', '床[ゆか]'],
        ],
        0,
        [
          ['Tepat! Jemuran diangkat dari ベランダ (balkon) saat hujan turun.', 'Correct! Laundry is brought in from the ベランダ (balcony) when it rains.'],
          ['冷蔵庫 berarti kulkas.', '冷蔵庫 means refrigerator.'],
          ['寝室 berarti kamar tidur.', '寝室 means bedroom.'],
          ['床 berarti lantai.', '床 means floor.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V529',
    meaning: ['selatan', 'south'],
    usage: [
      'Salah satu dari empat mata angin (東西南北: 東 timur, 西 barat, 南 selatan, 北 utara). Di Jepang, kamar menghadap selatan (南向き) sangat diminati karena mendapat banyak sinar matahari.',
      'One of the four cardinal directions (東西南北). In Japan, south-facing rooms (南向き) are prized for receiving abundant sunlight.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '南口[みなみぐち]', translation: ['pintu keluar selatan (stasiun)', 'south exit'] },
        { ja: '南[みなみ]の窓[まど]', translation: ['jendela sisi selatan', 'south-facing window'] },
      ],
      kanjiLinks: [{ character: '南', meaning: ['selatan', 'south'] }],
    },
    examples: [
      {
        context: ['Mencari kamar', 'Apartment hunting'],
        ja: '南[みなみ]に大[おお]きい窓[まど]があるので、冬[ふゆ]でも暖[あたた]かいです。',
        translation: ['Karena ada jendela besar di sisi selatan, musim dingin pun terasa hangat.', 'Because there is a large window facing south, it stays warm even in winter.'],
      },
      {
        context: ['Arah stasiun', 'Station directions'],
        ja: '駅[えき]の南[みなみ]の方[ほう]へ五分[ごふん]歩[ある]くと郵便局[ゆうびんきょく]があります。',
        translation: ['Jika berjalan lima menit ke arah selatan stasiun, ada kantor pos.', 'If you walk five minutes south of the station, there is a post office.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 南[みなみ].', 'Choose the right meaning for 南[みなみ].'],
        '南[みなみ]',
        [
          ['selatan', 'south'],
          ['utara', 'north'],
          ['atas', 'above'],
          ['bawah', 'below'],
        ],
        0,
        [
          ['Benar! 南[みなみ] berarti selatan.', 'Correct! 南[みなみ] means south.'],
          ['Utara adalah 北[きた].', 'North is 北[きた].'],
          ['Atas adalah 上[うえ].', 'Above is 上[うえ].'],
          ['Bawah adalah 下[した].', 'Below is 下[した].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang arah bertiupnya angin hangat berikut.', 'Complete this sentence about a warm breeze blowing from the south.'],
        '春[はる]になると、（　）から暖[あたた]かい風[かぜ]が吹[ふ]きます。',
        [
          ['南[みなみ]', '南[みなみ]'],
          ['北[きた]', '北[きた]'],
          ['中[なか]', '中[なか]'],
          ['隣[となり]', '隣[となり]'],
        ],
        0,
        [
          ['Tepat! Di belahan utara seperti Jepang, angin hangat bertiup dari 南 (selatan).', 'Correct! In Japan, warm spring winds blow from the 南 (south).'],
          ['北 berarti utara (biasanya angin dingin).', '北 means north (usually cold winds).'],
          ['中 berarti dalam.', '中 means inside.'],
          ['隣 berarti sebelah.', '隣 means next door.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V530',
    meaning: ['lantai', 'floor'],
    usage: [
      'Menyebut permukaan lantai di dalam ruangan (kayu, tatami, atau ubin). Berbeda dengan 階 (かい) yang menghitung tingkatan lantai gedung (一階, 二階).',
      'Refers to the floor surface inside a room (wood, tile, etc.), distinct from 階 (かい), which counts stories of a building (1st floor, 2nd floor).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '床[ゆか]を掃除[そうじ]する', translation: ['membersihkan lantai', 'to clean the floor'] },
        { ja: '床[ゆか]に座[すわ]る', translation: ['duduk di lantai', 'to sit on the floor'] },
      ],
      kanjiLinks: [{ character: '床', meaning: ['lantai; alas tidur', 'floor; bed'] }],
    },
    examples: [
      {
        context: ['Membersihkan rumah', 'House cleaning'],
        ja: '日曜日[にちようび]に掃除機[そうじき]で部屋[へや]の床[ゆか]をきれいにしました。',
        translation: ['Hari Minggu saya membersihkan lantai kamar dengan penyedot debu.', 'On Sunday I cleaned the room floor with a vacuum cleaner.'],
      },
      {
        context: ['Menata barang', 'Tidying up'],
        ja: '本[ほん]を床[ゆか]に置[お]かないで、棚[たな]にしまってください。',
        translation: ['Jangan menaruh buku di lantai, tolong simpan di rak.', 'Please do not leave books on the floor—put them on the shelf.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 床[ゆか].', 'Choose the right meaning for 床[ゆか].'],
        '床[ゆか]',
        [
          ['lantai', 'floor'],
          ['dinding', 'wall'],
          ['kotak', 'box'],
          ['pohon', 'tree'],
        ],
        0,
        [
          ['Benar! 床[ゆか] berarti lantai.', 'Correct! 床[ゆか] means floor.'],
          ['Dinding adalah 壁[かべ].', 'Wall is 壁[かべ].'],
          ['Kotak adalah 箱[はこ].', 'Box is 箱[はこ].'],
          ['Pohon adalah 木[き].', 'Tree is 木[き].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang mengambil pensil yang jatuh ke lantai berikut.', 'Complete this sentence about picking up a dropped pencil from the floor.'],
        '机[つくえ]から落[お]ちた鉛筆[えんぴつ]を（　）から拾[ひろ]いました。',
        [
          ['床[ゆか]', '床[ゆか]'],
          ['壁[かべ]', '壁[かべ]'],
          ['枕[まくら]', '枕[まくら]'],
          ['エアコン', 'エアコン'],
        ],
        0,
        [
          ['Tepat! Pensil yang jatuh dari meja dipungut dari 床 (lantai).', 'Correct! A pencil dropped from the desk is picked up from the 床 (floor).'],
          ['壁 berarti dinding.', '壁 means wall.'],
          ['枕 berarti bantal.', '枕 means pillow.'],
          ['エアコン berarti AC.', 'エアコン means air conditioner.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V531',
    meaning: ['dinding; tembok', 'wall'],
    usage: [
      'Menyebut dinding ruangan atau tembok bangunan. Sering berpasangan dengan 壁に掛ける (menggantung di dinding) atau 壁に貼る (menempel di dinding).',
      'Refers to the wall of a room or building. Commonly pairs with 壁に掛ける (hang on the wall) and 壁に貼る (stick/poster onto the wall).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '壁[かべ]に時計[とけい]を掛[か]ける', translation: ['menggantung jam di dinding', 'to hang a clock on the wall'] },
        { ja: '白[しろ]い壁[かべ]', translation: ['dinding putih', 'white wall'] },
      ],
      kanjiLinks: [{ character: '壁', meaning: ['dinding; tembok', 'wall'] }],
    },
    examples: [
      {
        context: ['Dekorasi kamar', 'Room decoration'],
        ja: '部屋[へや]の壁[かべ]にカレンダーと写真[しゃしん]を貼[は]っています。',
        translation: ['Saya menempel kalender dan foto di dinding kamar.', 'I have a calendar and photos stuck on my bedroom wall.'],
      },
      {
        context: ['Menghindari suara bising', 'Thin apartment walls'],
        ja: 'このアパートは壁[かべ]が薄[うす]いので、夜[よる]はテレビの音[おと]を小[ちい]さくします。',
        translation: ['Karena dinding apartemen ini tipis, malam hari saya mengecilkan volume TV.', 'The walls in this apartment are thin, so I lower the TV volume at night.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 壁[かべ].', 'Choose the right meaning for 壁[かべ].'],
        '壁[かべ]',
        [
          ['dinding; tembok', 'wall'],
          ['lantai', 'floor'],
          ['rak', 'shelf'],
          ['laci', 'drawer'],
        ],
        0,
        [
          ['Benar! 壁[かべ] berarti dinding atau tembok.', 'Correct! 壁[かべ] means wall.'],
          ['Lantai adalah 床[ゆか].', 'Floor is 床[ゆか].'],
          ['Rak adalah 棚[たな].', 'Shelf is 棚[たな].'],
          ['Laci adalah 引[ひ]き出[だ]し.', 'Drawer is 引[ひ]き出[だ]し.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang menggantung lukisan di dinding ruang tamu berikut.', 'Complete this sentence about hanging a painting on the wall.'],
        '居間[いま]の（　）にきれいな絵[え]が掛[か]けてあります。',
        [
          ['壁[かべ]', '壁[かべ]'],
          ['床[ゆか]', '床[ゆか]'],
          ['箱[はこ]', '箱[はこ]'],
          ['布団[ふとん]', '布団[ふとん]'],
        ],
        0,
        [
          ['Tepat! Lukisan digantung di 壁 (dinding).', 'Correct! Paintings are hung on the 壁 (wall).'],
          ['床 berarti lantai.', '床 means floor.'],
          ['箱 berarti kotak.', '箱 means box.'],
          ['布団 berarti futon.', '布団 means futon.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V532',
    meaning: ['rak', 'shelf'],
    usage: [
      'Menyebut rak secara umum. Sering membentuk kata majemuk seperti 本棚 (ほんだな, rak buku) atau 食器棚 (しょっきだな, rak piring) dengan perubahan bunyi たな → だな.',
      'Refers to a shelf in general. Frequently forms compounds like 本棚 (bookshelf) and 食器棚 (cupboard/dish shelf), where たな voices to だな.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '棚[たな]の上[うえ]に置[お]く', translation: ['meletakkan di atas rak', 'to place on top of the shelf'] },
        { ja: '棚[たな]から取[と]る', translation: ['mengambil dari rak', 'to take from the shelf'] },
      ],
      kanjiLinks: [{ character: '棚', meaning: ['rak', 'shelf'] }],
    },
    examples: [
      {
        context: ['Mencari kamus', 'Finding a dictionary'],
        ja: '日本語[にほんご]の辞書[じしょ]はあの高[たか]い棚[たな]の上[うえ]にあります。',
        translation: ['Kamus bahasa Jepang ada di atas rak yang tinggi itu.', 'The Japanese dictionary is on that high shelf.'],
      },
      {
        context: ['Menata dapur', 'Organizing the kitchen'],
        ja: '洗[あら]ったコップを棚[たな]に戻[もど]しました。',
        translation: ['Saya mengembalikan gelas yang sudah dicuci ke rak.', 'I put the washed cups back on the shelf.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 棚[たな].', 'Choose the right meaning for 棚[たな].'],
        '棚[たな]',
        [
          ['rak', 'shelf'],
          ['laci', 'drawer'],
          ['kotak', 'box'],
          ['bantal', 'pillow'],
        ],
        0,
        [
          ['Benar! 棚[たな] berarti rak.', 'Correct! 棚[たな] means shelf.'],
          ['Laci adalah 引[ひ]き出[だ]し.', 'Drawer is 引[ひ]き出[だ]し.'],
          ['Kotak adalah 箱[はこ].', 'Box is 箱[はこ].'],
          ['Bantal adalah 枕[まくら].', 'Pillow is 枕[まくら].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang menyusun buku di rak kamar berikut.', 'Complete this sentence about lining up books on a shelf.'],
        '読[よ]み終[お]わった小説[しょうせつ]を（　）にきれいに並[なら]べました。',
        [
          ['棚[たな]', '棚[たな]'],
          ['電灯[でんとう]', '電灯[でんとう]'],
          ['洗濯機[せんたくき]', '洗濯機[せんたくき]'],
          ['毛布[もうふ]', '毛布[もうふ]'],
        ],
        0,
        [
          ['Tepat! Buku disusun rapi di 棚 (rak).', 'Correct! Books are lined up neatly on a 棚 (shelf).'],
          ['電灯 berarti lampu listrik.', '電灯 means electric light.'],
          ['洗濯機 berarti mesin cuci.', '洗濯機 means washing machine.'],
          ['毛布 berarti selimut.', '毛布 means blanket.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V533',
    meaning: ['laci', 'drawer'],
    usage: [
      'Berasal dari kata kerja 引き出す (menarik keluar). Dipakai untuk laci meja (机の引き出し) atau laci lemari. Perhatikan partikel tempat menyimpan: 引き出しの中に入れる.',
      'Derived from the verb 引き出す (to pull out). Used for desk drawers (机の引き出し) or dresser drawers.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '机[つくえ]の引[ひ]き出[だ]し', translation: ['laci meja', 'desk drawer'] },
        { ja: '引[ひ]き出[だ]しを開[あ]ける', translation: ['membuka laci', 'to open a drawer'] },
      ],
      kanjiLinks: [
        { character: '引', meaning: ['menarik', 'pull'] },
        { character: '出', meaning: ['keluar', 'out'] },
      ],
    },
    examples: [
      {
        context: ['Mencari alat tulis', 'Looking for stationery'],
        ja: 'はさみは机[つくえ]の一番[いちばん]上[うえ]の引[ひ]き出[だ]しに入[はい]っています。',
        translation: ['Gunting ada di dalam laci meja paling atas.', 'The scissors are in the top drawer of the desk.'],
      },
      {
        context: ['Menyimpan dokumen', 'Storing documents'],
        ja: '大切[たいせつ]な書類[しょるい]を引[ひ]き出[だ]しにしまって鍵[かぎ]を掛[か]けました。',
        translation: ['Saya menyimpan dokumen penting di laci lalu menguncinya.', 'I put the important documents in the drawer and locked it.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 引[ひ]き出[だ]し.', 'Choose the right meaning for 引[ひ]き出[だ]し.'],
        '引[ひ]き出[だ]し',
        [
          ['laci', 'drawer'],
          ['rak', 'shelf'],
          ['kotak', 'box'],
          ['meja', 'table'],
        ],
        0,
        [
          ['Benar! 引[ひ]き出[だ]し berarti laci.', 'Correct! 引[ひ]き出[だ]し means drawer.'],
          ['Rak adalah 棚[たな].', 'Shelf is 棚[たな].'],
          ['Kotak adalah 箱[はこ].', 'Box is 箱[はこ].'],
          ['Meja adalah テーブル.', 'Table is テーブル.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang menyimpan kaus kaki di dalam laci berikut.', 'Complete this sentence about putting socks away in a drawer.'],
        '乾[かわ]いた靴下[くつした]をたたんで、（　）の中[なか]に入[い]れました。',
        [
          ['引[ひ]き出[だ]し', '引[ひ]き出[だ]し'],
          ['ベランダ', 'ベランダ'],
          ['壁[かべ]', '壁[かべ]'],
          ['電灯[でんとう]', '電灯[でんとう]'],
        ],
        0,
        [
          ['Tepat! Kaus kaki yang sudah dilipat disimpan di dalam 引き出し (laci).', 'Correct! Folded socks are put inside a 引き出し (drawer).'],
          ['ベランダ berarti balkon.', 'ベランダ means balcony.'],
          ['壁 berarti dinding.', '壁 means wall.'],
          ['電灯 berarti lampu listrik.', '電灯 means electric light.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V534',
    meaning: ['kotak; kardus', 'box; case'],
    usage: [
      'Menyebut berbagai kotak (kotak hadiah, kardus pindahan, kotak bekal お弁当箱). Saat menjadi kata majemuk, はこ sering berubah bunyi menjadi ばこ (ごみ箱, 道具箱).',
      'Refers to boxes of all kinds (gift box, moving box, lunch box). In compounds, はこ frequently voices to ばこ (e.g., ごみ箱).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '箱[はこ]を開[あ]ける', translation: ['membuka kotak', 'to open a box'] },
        { ja: '箱[はこ]に入[い]れる', translation: ['memasukkan ke dalam kotak', 'to put into a box'] },
      ],
      kanjiLinks: [{ character: '箱', meaning: ['kotak', 'box'] }],
    },
    examples: [
      {
        context: ['Pindahan rumah', 'Moving house'],
        ja: '冬[ふゆ]の服[ふく]を大[おお]きい箱[はこ]にまとめて入[い]れました。',
        translation: ['Saya mengumpulkan dan memasukkan pakaian musim dingin ke dalam kotak besar.', 'I packed all my winter clothes together into a large box.'],
      },
      {
        context: ['Membuka oleh-oleh', 'Opening souvenirs'],
        ja: 'テーブルの上[うえ]にきれいなお菓子[かし]の箱[はこ]があります。',
        translation: ['Di atas meja ada kotak kue yang cantik.', 'There is a pretty box of sweets on the table.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 箱[はこ].', 'Choose the right meaning for 箱[はこ].'],
        '箱[はこ]',
        [
          ['kotak; kardus', 'box; case'],
          ['rak', 'shelf'],
          ['lantai', 'floor'],
          ['dinding', 'wall'],
        ],
        0,
        [
          ['Benar! 箱[はこ] berarti kotak atau kardus.', 'Correct! 箱[はこ] means box or case.'],
          ['Rak adalah 棚[たな].', 'Shelf is 棚[たな].'],
          ['Lantai adalah 床[ゆか].', 'Floor is 床[ゆか].'],
          ['Dinding adalah 壁[かべ].', 'Wall is 壁[かべ].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang mengambil tisu dari kotaknya berikut.', 'Complete this sentence about putting shoes into a box.'],
        '古[ふる]い写真[しゃしん]を全部[ぜんぶ]この青[あお]い（　）にしまっています。',
        [
          ['箱[はこ]', '箱[はこ]'],
          ['庭[にわ]', '庭[にわ]'],
          ['北[きた]', '北[きた]'],
          ['犬[いぬ]', '犬[いぬ]'],
        ],
        0,
        [
          ['Tepat! Foto lama disimpan di dalam 箱 (kotak).', 'Correct! Old photos are stored in a 箱 (box).'],
          ['庭 berarti halaman.', '庭 means garden.'],
          ['北 berarti utara.', '北 means north.'],
          ['犬 berarti anjing.', '犬 means dog.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V535',
    meaning: ['meja (makan / ruang tamu)', 'table'],
    usage: [
      'Menyebut meja makan atau meja ruang tamu. Berbeda dengan 机 (つくえ) yang khusus untuk meja belajar atau meja kerja kantor.',
      'Refers to a dining table or living-room table, distinct from 机 (つくえ), which is specifically a study or office desk.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: 'テーブルの上[うえ]', translation: ['di atas meja', 'on the table'] },
        { ja: 'テーブルをふく', translation: ['mengelap meja', 'to wipe the table'] },
      ],
      nuance: [
        {
          compareTerm: '机',
          compareReading: 'つくえ',
          diff: [
            'テーブル dipakai untuk meja makan, meja kafe, atau meja tamu; 机 khusus meja belajar di kelas/kamar atau meja kerja kantor.',
            'テーブル is for dining, café, or coffee tables; 机 is specifically a school, study, or work desk.',
          ],
        },
      ],
    },
    examples: [
      {
        context: ['Menyiapkan makan malam', 'Setting the table'],
        ja: 'テーブルの上[うえ]に料理[りょうり]とおはしを並[なら]べました。',
        translation: ['Saya menata masakan dan sumpit di atas meja.', 'I set the food and chopsticks out on the table.'],
      },
      {
        context: ['Menaruh vas bunga', 'Placing flowers'],
        ja: 'テーブルの真[ま]ん中[なか]に白[しろ]い花[はな]が飾[かざ]ってあります。',
        translation: ['Di tengah meja dihiasi bunga putih.', 'White flowers are arranged in the center of the table.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk テーブル.', 'Choose the right meaning for テーブル.'],
        'テーブル',
        [
          ['meja (makan/tamu)', 'table'],
          ['tempat tidur', 'bed'],
          ['balkon', 'balcony'],
          ['AC', 'air conditioner'],
        ],
        0,
        [
          ['Benar! テーブル berarti meja makan atau meja tamu.', 'Correct! テーブル means table.'],
          ['Tempat tidur adalah ベッド.', 'Bed is ベッド.'],
          ['Balkon adalah ベランダ.', 'Balcony is ベランダ.'],
          ['AC adalah エアコン.', 'Air conditioner is エアコン.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang meletakkan cangkir teh di atas meja berikut.', 'Complete this sentence about setting a teacup on the table.'],
        'お茶[ちゃ]のカップを（　）の上[うえ]に置[お]きました。',
        [
          ['テーブル', 'テーブル'],
          ['枕[まくら]', '枕[まくら]'],
          ['毛布[もうふ]', '毛布[もうふ]'],
          ['洗濯機[せんたくき]', '洗濯機[せんたくき]'],
        ],
        0,
        [
          ['Tepat! Cangkir teh diletakkan di atas テーブル (meja).', 'Correct! A teacup is placed on the テーブル (table).'],
          ['枕 berarti bantal.', '枕 means pillow.'],
          ['毛布 berarti selimut.', '毛布 means blanket.'],
          ['洗濯機 berarti mesin cuci.', '洗濯機 means washing machine.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V536',
    meaning: ['tempat tidur; ranjang', 'bed'],
    usage: [
      'Menyebut tempat tidur bergaya Barat (berkaki dan berkasur). Berbeda dengan 布団 (ふとん) yang digelar langsung di lantai atau tatami. Perhatikan ejaan katakana: ベッド (berakhiran ド, bukan ト!).',
      'Refers to a Western-style raised bed, as opposed to a Japanese 布団 (futon) laid on the floor. Note the katakana spelling: ベッド (ends in ド, not ト — ペット means pet!).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: 'ベッドで寝[ね]る', translation: ['tidur di tempat tidur', 'to sleep in a bed'] },
        { ja: 'ベッドの下[した]', translation: ['di bawah tempat tidur', 'under the bed'] },
      ],
      trap: {
        wrong: 'ペットで寝ます (= tidur di hewan peliharaan?!)',
        right: 'ベッドで寝[ね]ます',
        note: [
          'Jangan tertukar ベッド (tempat tidur) dengan ペット (hewan peliharaan) — bedanya hanya pada tanda dakuten/handakuten!',
          'Do not confuse ベッド (bed) with ペット (pet)—only the dakuten/handakuten marks differ!',
        ],
      },
    },
    examples: [
      {
        context: ['Mencari barang', 'Looking for an item'],
        ja: 'スリッパがベッドの下[した]に入[はい]っていました。',
        translation: ['Sandal rumah masuk ke bawah tempat tidur.', 'The slippers had slid under the bed.'],
      },
      {
        context: ['Di kamar hotel', 'In a hotel room'],
        ja: 'ホテルのベッドがやわらかくてよく眠[ねむ]れました。',
        translation: ['Tempat tidur hotelnya empuk sehingga saya bisa tidur nyenyak.', 'The hotel bed was soft, so I slept soundly.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk ベッド.', 'Choose the right meaning for ベッド.'],
        'ベッド',
        [
          ['tempat tidur; ranjang', 'bed'],
          ['hewan peliharaan', 'pet'],
          ['meja', 'table'],
          ['selimut', 'blanket'],
        ],
        0,
        [
          ['Benar! ベッド berarti tempat tidur.', 'Correct! ベッド means bed.'],
          ['Hewan peliharaan adalah ペット.', 'Pet is ペット.'],
          ['Meja adalah テーブル.', 'Table is テーブル.'],
          ['Selimut adalah 毛布[もうふ].', 'Blanket is 毛布[もうふ].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang meletakkan jam weker di samping tempat tidur berikut.', 'Complete this sentence about putting an alarm clock beside the bed.'],
        '毎朝[まいあさ]起[お]きられるように、（　）の隣[となり]に目覚[めざ]まし時計[どけい]を置[お]いています。',
        [
          ['ベッド', 'ベッド'],
          ['冷蔵庫[れいぞうこ]', '冷蔵庫[れいぞうこ]'],
          ['電子[でんし]レンジ', '電子[でんし]レンジ'],
          ['台所[だいどころ]', '台所[だいどころ]'],
        ],
        0,
        [
          ['Tepat! Jam weker ditaruh di samping ベッド (tempat tidur).', 'Correct! An alarm clock goes next to the ベッド (bed).'],
          ['冷蔵庫 berarti kulkas.', '冷蔵庫 means refrigerator.'],
          ['電子レンジ berarti microwave.', '電子レンジ means microwave.'],
          ['台所 berarti dapur.', '台所 means kitchen.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V537',
    meaning: ['futon; kasur lipat Jepang', 'futon; Japanese bedding'],
    usage: [
      'Menyebut seperangkat kasur lantai dan selimut tebal khas Jepang yang digelar malam hari (布団を敷く し) dan dilipat/disimpan di lemari pagi hari (布団をたたむ).',
      'Traditional Japanese floor mattress and quilt set laid out at night (布団を敷く) and folded away into a closet in the morning (布団をたたむ).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '布団[ふとん]を敷[し]く', translation: ['menggelar futon', 'to lay out a futon'] },
        { ja: '布団[ふとん]を干[ほ]す', translation: ['menjemur futon', 'to air out a futon'] },
      ],
    },
    examples: [
      {
        context: ['Menginap di ryokan', 'Staying at a ryokan'],
        ja: '旅館[りょかん]の畳[たたみ]の部屋[へや]に布団[ふとん]が敷[し]いてありました。',
        translation: ['Di kamar tatami penginapan ryokan, futon sudah tergelar.', 'Futons were already laid out in the tatami room at the ryokan.'],
      },
      {
        context: ['Pagi hari', 'In the morning'],
        ja: '起[お]きたらすぐ布団[ふとん]をたたんで押[お]し入[い]れにしまいます。',
        translation: ['Begitu bangun, saya segera melipat futon dan menyimpannya di lemari.', 'As soon as I wake up, I fold the futon and put it in the closet.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 布団[ふとん].', 'Choose the right meaning for 布団[ふとん].'],
        '布団[ふとん]',
        [
          ['futon; kasur lipat Jepang', 'futon; Japanese bedding'],
          ['bantal', 'pillow'],
          ['selimut bulu', 'blanket'],
          ['kotak', 'box'],
        ],
        0,
        [
          ['Benar! 布団[ふとん] berarti futon (kasur lipat Jepang).', 'Correct! 布団[ふとん] means futon.'],
          ['Bantal adalah 枕[まくら].', 'Pillow is 枕[まくら].'],
          ['Selimut adalah 毛布[もうふ].', 'Blanket is 毛布[もうふ].'],
          ['Kotak adalah 箱[はこ].', 'Box is 箱[はこ].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang tidur hangat di dalam futon saat musim dingin berikut.', 'Complete this sentence about staying cozy under a futon in winter.'],
        '寒[さむ]い朝[あさ]は暖[あたた]かい（　）から出[で]るのがつらいです。',
        [
          ['布団[ふとん]', '布団[ふとん]'],
          ['冷蔵庫[れいぞうこ]', '冷蔵庫[れいぞうこ]'],
          ['洗濯機[せんたくき]', '洗濯機[せんたくき]'],
          ['棚[たな]', '棚[たな]'],
        ],
        0,
        [
          ['Tepat! Di pagi dingin, sulit keluar dari 布団 (futon) yang hangat.', 'Correct! On cold mornings it is hard to get out of a warm 布団 (futon).'],
          ['冷蔵庫 berarti kulkas.', '冷蔵庫 means refrigerator.'],
          ['洗濯機 berarti mesin cuci.', '洗濯機 means washing machine.'],
          ['棚 berarti rak.', '棚 means shelf.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V538',
    meaning: ['bantal', 'pillow'],
    usage: [
      'Menyebut bantal untuk tidur. Sering muncul dalam kolokasi 枕カバー (sarung bantal) dan 高い/低い枕 (bantal tinggi/rendah).',
      'Refers to a sleeping pillow. Commonly appears in 枕カバー (pillowcase) and 高い/低い枕 (high/low pillow).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '枕[まくら]カバーを洗[あら]う', translation: ['mencuci sarung bantal', 'to wash a pillowcase'] },
        { ja: 'やわらかい枕[まくら]', translation: ['bantal yang empuk', 'a soft pillow'] },
      ],
    },
    examples: [
      {
        context: ['Berbelanja perlengkapan tidur', 'Shopping for bedding'],
        ja: '首[くび]が痛[いた]くならないように、低[ひく]い枕[まくら]を買[か]いました。',
        translation: ['Supaya leher tidak sakit, saya membeli bantal yang rendah.', 'I bought a low pillow so my neck would not hurt.'],
      },
      {
        context: ['Mencuci mingguan', 'Weekly laundry'],
        ja: '週末[しゅうまつ]にシーツと枕[まくら]カバーを洗濯機[せんたくき]で洗[あら]います。',
        translation: ['Akhir pekan saya mencuci seprai dan sarung bantal dengan mesin cuci.', 'On weekends I wash the sheets and pillowcases in the washing machine.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 枕[まくら].', 'Choose the right meaning for 枕[まくら].'],
        '枕[まくら]',
        [
          ['bantal', 'pillow'],
          ['selimut', 'blanket'],
          ['futon', 'futon'],
          ['lantai', 'floor'],
        ],
        0,
        [
          ['Benar! 枕[まくら] berarti bantal.', 'Correct! 枕[まくら] means pillow.'],
          ['Selimut adalah 毛布[もうふ].', 'Blanket is 毛布[もうふ].'],
          ['Futon adalah 布団[ふとん].', 'Futon is 布団[ふとん].'],
          ['Lantai adalah 床[ゆか].', 'Floor is 床[ゆか].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang menaruh kacamata di samping bantal berikut.', 'Complete this sentence about setting glasses beside one’s pillow.'],
        '寝[ね]る前[まえ]にめがねを外[はず]して、（　）のそばに置[お]きます。',
        [
          ['枕[まくら]', '枕[まくら]'],
          ['玄関[げんかん]', '玄関[げんかん]'],
          ['庭[にわ]', '庭[にわ]'],
          ['電子[でんし]レンジ', '電子[でんし]レンジ'],
        ],
        0,
        [
          ['Tepat! Kacamata ditaruh di dekat 枕 (bantal) sebelum tidur.', 'Correct! Glasses are placed beside the 枕 (pillow) before sleeping.'],
          ['玄関 berarti area pintu masuk.', '玄関 means entranceway.'],
          ['庭 berarti halaman.', '庭 means garden.'],
          ['電子レンジ berarti microwave.', '電子レンジ means microwave.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V539',
    meaning: ['selimut', 'blanket'],
    usage: [
      'Gabungan 毛 (bulu/wol) + 布 (kain). Menyebut selimut kain/bulu yang dipakai saat dingin di atas atau di dalam selimut tebal (布団).',
      'Compound of 毛 (wool/fleece) + 布 (cloth). Refers to a warm wool or fleece blanket used on chilly nights.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '毛布[もうふ]を掛[か]ける', translation: ['menyelimuti / memakai selimut', 'to put a blanket over'] },
        { ja: '暖[あたた]かい毛布[もうふ]', translation: ['selimut yang hangat', 'a warm blanket'] },
      ],
      kanjiLinks: [
        { character: '毛', meaning: ['bulu; rambut', 'hair; wool'] },
        { character: '布', meaning: ['kain', 'cloth'] },
      ],
    },
    examples: [
      {
        context: ['Malam musim dingin', 'Winter night'],
        ja: '今夜[こんや]はとても寒[さむ]いので、毛布[もうふ]を一枚[いちまい]出[だ]しました。',
        translation: ['Malam ini sangat dingin, jadi saya mengeluarkan selembar selimut.', 'It is very cold tonight, so I took out an extra blanket.'],
      },
      {
        context: ['Tamu menginap', 'Overnight guest'],
        ja: '寒[さむ]かったら、棚[たな]の上[うえ]の毛布[もうふ]を使[つか]ってくださいね。',
        translation: ['Kalau kedinginan, silakan pakai selimut di atas rak ya.', 'If you get cold, please use the blanket on the shelf.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 毛布[もうふ].', 'Choose the right meaning for 毛布[もうふ].'],
        '毛布[もうふ]',
        [
          ['selimut', 'blanket'],
          ['bantal', 'pillow'],
          ['dinding', 'wall'],
          ['kulkas', 'refrigerator'],
        ],
        0,
        [
          ['Benar! 毛布[もうふ] berarti selimut.', 'Correct! 毛布[もうふ] means blanket.'],
          ['Bantal adalah 枕[まくら].', 'Pillow is 枕[まくら].'],
          ['Dinding adalah 壁[かべ].', 'Wall is 壁[かべ].'],
          ['Kulkas adalah 冷蔵庫[れいぞうこ].', 'Refrigerator is 冷蔵庫[れいぞうこ].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang mengambil selimut tambahan di dalam pesawat berikut.', 'Complete this sentence about asking for a blanket on a cold night.'],
        '部屋[へや]が少[すこ]し冷[ひ]えるので、ひざに（　）を掛[か]けて本[ほん]を読[よ]みます。',
        [
          ['毛布[もうふ]', '毛布[もうふ]'],
          ['箱[はこ]', '箱[はこ]'],
          ['電灯[でんとう]', '電灯[でんとう]'],
          ['鳥[とり]', '鳥[とり]'],
        ],
        0,
        [
          ['Tepat! 毛布を掛ける berarti menaruh selimut di atas lutut/tubuh.', 'Correct! 毛布を掛ける means to drape a blanket over yourself.'],
          ['箱 berarti kotak.', '箱 means box.'],
          ['電灯 berarti lampu listrik.', '電灯 means electric light.'],
          ['鳥 berarti burung.', '鳥 means bird.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V540',
    meaning: ['kulkas; lemari es', 'refrigerator; fridge'],
    usage: [
      'Gabungan 冷蔵 (menyimpan dingin) + 庫 (lemari/gudang). Untuk bagian pembeku (freezer), kata khususnya adalah 冷凍庫 (れいとうこ).',
      'Compound of 冷蔵 (cold storage) + 庫 (storage unit). The freezer compartment is 冷凍庫 (れいとうこ).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '冷蔵庫[れいぞうこ]に入[い]れる', translation: ['memasukkan ke dalam kulkas', 'to put in the fridge'] },
        { ja: '冷蔵庫[れいぞうこ]の中[なか]', translation: ['di dalam kulkas', 'inside the refrigerator'] },
      ],
      kanjiLinks: [{ character: '冷', meaning: ['dingin', 'cold; cool'] }],
    },
    examples: [
      {
        context: ['Pulang dari supermarket', 'Back from the store'],
        ja: '買[か]ってきた牛乳[ぎゅうにゅう]と野菜[やさい]をすぐ冷蔵庫[れいぞうこ]に入[い]れました。',
        translation: ['Saya langsung memasukkan susu dan sayuran yang baru dibeli ke kulkas.', 'I immediately put the milk and vegetables I bought into the refrigerator.'],
      },
      {
        context: ['Mencari minuman', 'Looking for a drink'],
        ja: '冷蔵庫[れいぞうこ]の中[なか]に冷[つめ]たいお茶[ちゃ]がありますよ。',
        translation: ['Di dalam kulkas ada teh dingin, lho.', 'There is cold tea inside the fridge.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 冷蔵庫[れいぞうこ].', 'Choose the right meaning for 冷蔵庫[れいぞうこ].'],
        '冷蔵庫[れいぞうこ]',
        [
          ['kulkas; lemari es', 'refrigerator'],
          ['microwave', 'microwave'],
          ['mesin cuci', 'washing machine'],
          ['AC', 'air conditioner'],
        ],
        0,
        [
          ['Benar! 冷蔵庫[れいぞうこ] berarti kulkas atau lemari es.', 'Correct! 冷蔵庫[れいぞうこ] means refrigerator.'],
          ['Microwave adalah 電子[でんし]レンジ.', 'Microwave is 電子[でんし]レンジ.'],
          ['Mesin cuci adalah 洗濯機[せんたくき].', 'Washing machine is 洗濯機[せんたくき].'],
          ['AC adalah エアコン.', 'Air conditioner is エアコン.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang mengecek persediaan telur di kulkas berikut.', 'Complete this sentence about checking eggs in the fridge.'],
        '（　）を開[あ]けたら、卵[たまご]がまだ三[みっ]つ残[のこ]っていました。',
        [
          ['冷蔵庫[れいぞうこ]', '冷蔵庫[れいぞうこ]'],
          ['洗濯機[せんたくき]', '洗濯機[せんたくき]'],
          ['エアコン', 'エアコン'],
          ['電灯[でんとう]', '電灯[でんとう]'],
        ],
        0,
        [
          ['Tepat! Telur disimpan di dalam 冷蔵庫 (kulkas).', 'Correct! Eggs are stored in the 冷蔵庫 (refrigerator).'],
          ['洗濯機 berarti mesin cuci.', '洗濯機 means washing machine.'],
          ['エアコン berarti AC.', 'エアコン means air conditioner.'],
          ['電灯 berarti lampu listrik.', '電灯 means electric light.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V541',
    meaning: ['microwave; oven gelombang mikro', 'microwave oven'],
    usage: [
      'Dalam percakapan sehari-hari sering disingkat menjadi レンジ (misalnya レンジで温める "menghangatkan di microwave"). Di minimarket Jepang, kasir sering menawarkan untuk menghangatkan bento dengan alat ini.',
      'Often shortened to レンジ in everyday speech (レンジで温める "to heat in the microwave"). Convenience store clerks in Japan regularly offer to warm bento boxes in one.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '電子[でんし]レンジで温[あたた]める', translation: ['menghangatkan dengan microwave', 'to heat in the microwave'] },
        { ja: '電子[でんし]レンジを使[つか]う', translation: ['menggunakan microwave', 'to use the microwave'] },
      ],
      kanjiLinks: [
        { character: '電', meaning: ['listrik', 'electricity'] },
        { character: '子', meaning: ['partikel; anak', 'particle; child'] },
      ],
    },
    examples: [
      {
        context: ['Makan siang cepat', 'Quick lunch'],
        ja: '冷[さ]めたお弁当[べんとう]を電子[でんし]レンジで二分[にふん]温[あたた]めました。',
        translation: ['Saya menghangatkan bento yang sudah dingin selama dua menit di microwave.', 'I warmed the cooled bento in the microwave for two minutes.'],
      },
      {
        context: ['Di ruang istirahat kantor', 'Office break room'],
        ja: '冷蔵庫[れいぞうこ]の上[うえ]に電子[でんし]レンジが置[お]いてあります。',
        translation: ['Di atas kulkas diletakkan sebuah microwave.', 'A microwave is placed on top of the refrigerator.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 電子[でんし]レンジ.', 'Choose the right meaning for 電子[でんし]レンジ.'],
        '電子[でんし]レンジ',
        [
          ['microwave', 'microwave oven'],
          ['kulkas', 'refrigerator'],
          ['mesin cuci', 'washing machine'],
          ['lampu listrik', 'electric light'],
        ],
        0,
        [
          ['Benar! 電子[でんし]レンジ berarti microwave.', 'Correct! 電子[でんし]レンジ means microwave oven.'],
          ['Kulkas adalah 冷蔵庫[れいぞうこ].', 'Refrigerator is 冷蔵庫[れいぞうこ].'],
          ['Mesin cuci adalah 洗濯機[せんたくき].', 'Washing machine is 洗濯機[せんたくき].'],
          ['Lampu listrik adalah 電灯[でんとう].', 'Electric light is 電灯[でんとう].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang menghangatkan susu di microwave berikut.', 'Complete this sentence about warming up milk in a microwave.'],
        'カップに牛乳[ぎゅうにゅう]を入[い]れて、（　）で一分[いっぷん]温[あたた]めます。',
        [
          ['電子[でんし]レンジ', '電子[でんし]レンジ'],
          ['洗濯機[せんたくき]', '洗濯機[せんたくき]'],
          ['冷蔵庫[れいぞうこ]', '冷蔵庫[れいぞうこ]'],
          ['ベランダ', 'ベランダ'],
        ],
        0,
        [
          ['Tepat! Susu dihangatkan memakai 電子レンジ (microwave).', 'Correct! Milk is heated using a 電子レンジ (microwave).'],
          ['洗濯機 berarti mesin cuci.', '洗濯機 means washing machine.'],
          ['冷蔵庫 berarti kulkas (untuk mendinginkan).', '冷蔵庫 means refrigerator (for cooling).'],
          ['ベランダ berarti balkon.', 'ベランダ means balcony.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V542',
    meaning: ['mesin cuci', 'washing machine'],
    usage: [
      'Gabungan 洗濯 (mencuci pakaian) + 機 (mesin). Kolokasi yang sangat alami adalah 洗濯機を回す (まわす, menjalankan mesin cuci) dan 洗濯機で洗う (mencuci dengan mesin cuci).',
      'Compound of 洗濯 (laundry) + 機 (machine). Natural collocations include 洗濯機を回す (to run the washing machine) and 洗濯機で洗う (to wash in the washing machine).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '洗濯機[せんたくき]を回[まわ]す', translation: ['menjalankan mesin cuci', 'to run the washing machine'] },
        { ja: '洗濯機[せんたくき]で洗[あら]う', translation: ['mencuci dengan mesin cuci', 'to wash in the washing machine'] },
      ],
      kanjiLinks: [
        { character: '洗', meaning: ['mencuci', 'wash'] },
        { character: '機', meaning: ['mesin', 'machine'] },
      ],
    },
    examples: [
      {
        context: ['Mencuci akhir pekan', 'Weekend laundry'],
        ja: '土曜日[どようび]の朝[あさ]はいつも洗濯機[せんたくき]を回[まわ]します。',
        translation: ['Sabtu pagi saya selalu menyalakan mesin cuci.', 'On Saturday mornings I always run the washing machine.'],
      },
      {
        context: ['Merawat pakaian', 'Clothing care'],
        ja: 'このセーターは洗濯機[せんたくき]で洗[あら]っても大丈夫[だいじょうぶ]ですか。',
        translation: ['Apakah sweter ini aman dicuci dengan mesin cuci?', 'Is it okay to wash this sweater in the washing machine?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 洗濯機[せんたくき].', 'Choose the right meaning for 洗濯機[せんたくき].'],
        '洗濯機[せんたくき]',
        [
          ['mesin cuci', 'washing machine'],
          ['kulkas', 'refrigerator'],
          ['microwave', 'microwave'],
          ['AC', 'air conditioner'],
        ],
        0,
        [
          ['Benar! 洗濯機[せんたくき] berarti mesin cuci.', 'Correct! 洗濯機[せんたくき] means washing machine.'],
          ['Kulkas adalah 冷蔵庫[れいぞうこ].', 'Refrigerator is 冷蔵庫[れいぞうこ].'],
          ['Microwave adalah 電子[でんし]レンジ.', 'Microwave is 電子[でんし]レンジ.'],
          ['AC adalah エアコン.', 'Air conditioner is エアコン.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang memasukkan baju kotor ke mesin cuci berikut.', 'Complete this sentence about putting dirty clothes into the washer.'],
        '汚[よご]れた服[ふく]を（　）に入[い]れてスイッチを押[お]しました。',
        [
          ['洗濯機[せんたくき]', '洗濯機[せんたくき]'],
          ['冷蔵庫[れいぞうこ]', '冷蔵庫[れいぞうこ]'],
          ['電子[でんし]レンジ', '電子[でんし]レンジ'],
          ['枕[まくら]', '枕[まくら]'],
        ],
        0,
        [
          ['Tepat! Pakaian kotor dimasukkan ke 洗濯機 (mesin cuci).', 'Correct! Dirty clothes go into the 洗濯機 (washing machine).'],
          ['冷蔵庫 berarti kulkas.', '冷蔵庫 means refrigerator.'],
          ['電子レンジ berarti microwave.', '電子レンジ means microwave.'],
          ['枕 berarti bantal.', '枕 means pillow.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V543',
    meaning: ['AC; pendingin/pemanas ruangan', 'air conditioner (AC)'],
    usage: [
      'Singkatan dari "air conditioner". Di Jepang, hampir semua エアコン memiliki dua mode: pendingin musim panas (冷房 れいぼう) dan pemanas musim dingin (暖房 だんぼう).',
      'Short for "air conditioner". In Japan, nearly all エアコン units serve both as summer coolers (冷房) and winter heaters (暖房).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: 'エアコンを付[つ]ける', translation: ['menyalakan AC', 'to turn on the AC'] },
        { ja: 'エアコンを消[け]す', translation: ['mematikan AC', 'to turn off the AC'] },
      ],
    },
    examples: [
      {
        context: ['Musim panas terik', 'Hot summer day'],
        ja: '外[そと]から帰[かえ]ったら、すぐエアコンを付[つ]けました。',
        translation: ['Begitu pulang dari luar, saya langsung menyalakan AC.', 'As soon as I got home from outside, I turned on the air conditioner.'],
      },
      {
        context: ['Sebelum keluar rumah', 'Before going out'],
        ja: '出[で]かける前[まえ]に、エアコンが消[き]えているか確認[かくにん]しましょう。',
        translation: ['Sebelum pergi keluar, mari pastikan apakah AC sudah mati.', 'Before heading out, let’s check whether the AC is turned off.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk エアコン.', 'Choose the right meaning for エアコン.'],
        'エアコン',
        [
          ['AC; penyejuk ruangan', 'air conditioner (AC)'],
          ['balkon', 'balcony'],
          ['meja', 'table'],
          ['tempat tidur', 'bed'],
        ],
        0,
        [
          ['Benar! エアコン berarti AC (air conditioner).', 'Correct! エアコン means air conditioner.'],
          ['Balkon adalah ベランダ.', 'Balcony is ベランダ.'],
          ['Meja adalah テーブル.', 'Table is テーブル.'],
          ['Tempat tidur adalah ベッド.', 'Bed is ベッド.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang mengatur suhu AC kamar berikut.', 'Complete this sentence about adjusting the AC temperature.'],
        '部屋[へや]が少[すこ]し寒[さむ]いので、（　）の温度[おんど]を上[あ]げました。',
        [
          ['エアコン', 'エアコン'],
          ['テーブル', 'テーブル'],
          ['ベッド', 'ベッド'],
          ['箱[はこ]', '箱[はこ]'],
        ],
        0,
        [
          ['Tepat! Suhu ruangan diatur lewat エアコン (AC).', 'Correct! Room temperature is adjusted on the エアコン (air conditioner).'],
          ['テーブル berarti meja.', 'テーブル means table.'],
          ['ベッド berarti tempat tidur.', 'ベッド means bed.'],
          ['箱 berarti kotak.', '箱 means box.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V544',
    meaning: ['listrik; lampu ruangan', 'electricity; room lights'],
    usage: [
      'Dalam bahasa Jepang sehari-hari, 電気 bukan hanya berarti "energi listrik" (電気代 = tagihan listrik), tetapi juga paling umum dipakai untuk menyebut "lampu ruangan" (電気を付ける / 消す).',
      'In everyday Japanese, 電気 means both "electricity" (電気代 = electric bill) and, very commonly, "room lights" (電気を付ける / 消す = turn the lights on/off).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '電気[でんき]を付[つ]ける', translation: ['menyalakan lampu', 'to turn on the light'] },
        { ja: '電気[でんき]代[だい]', translation: ['tagihan listrik', 'electricity bill'] },
      ],
      nuance: [
        {
          compareTerm: '電灯',
          compareReading: 'でんとう',
          diff: [
            '電気 dipakai dalam percakapan sehari-hari baik untuk listrik maupun lampu; 電灯 lebih spesifik merujuk pada perangkat/bola lampunya (agak formal atau klasik).',
            '電気 is the everyday word for both electricity and room lights; 電灯 specifically refers to an electric light fixture and sounds slightly more formal.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '電', meaning: ['listrik', 'electricity'] },
        { character: '気', meaning: ['energi; udara', 'energy; spirit'] },
      ],
    },
    examples: [
      {
        context: ['Pulang malam', 'Coming home at night'],
        ja: '玄関[げんかん]に入[はい]って、まず電気[でんき]を付[つ]けました。',
        translation: ['Masuk ke pintu depan, pertama-tama saya menyalakan lampu.', 'I stepped into the entranceway and first turned on the light.'],
      },
      {
        context: ['Tagihan bulanan', 'Monthly bills'],
        ja: '夏[なつ]はエアコンをたくさん使[つか]うので、電気[でんき]代[だい]が高[たか]くなります。',
        translation: ['Musim panas karena sering memakai AC, tagihan listrik jadi mahal.', 'In summer we use the AC a lot, so the electricity bill gets high.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 電気[でんき].', 'Choose the right meaning for 電気[でんき].'],
        '電気[でんき]',
        [
          ['listrik; lampu ruangan', 'electricity; room lights'],
          ['bunga', 'flower'],
          ['pohon', 'tree'],
          ['dinding', 'wall'],
        ],
        0,
        [
          ['Benar! 電気[でんき] berarti listrik atau lampu ruangan.', 'Correct! 電気[でんき] means electricity or room lights.'],
          ['Bunga adalah 花[はな].', 'Flower is 花[はな].'],
          ['Pohon adalah 木[き].', 'Tree is 木[き].'],
          ['Dinding adalah 壁[かべ].', 'Wall is 壁[かべ].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang mematikan lampu saat meninggalkan kamar berikut.', 'Complete this sentence about turning off the light when leaving.'],
        '部屋[へや]を出[で]るとき、忘[わす]れずに（　）を消[け]してください。',
        [
          ['電気[でんき]', '電気[でんき]'],
          ['床[ゆか]', '床[ゆか]'],
          ['棚[たな]', '棚[たな]'],
          ['庭[にわ]', '庭[にわ]'],
        ],
        0,
        [
          ['Tepat! 電気を消す berarti mematikan lampu.', 'Correct! 電気を消す means to turn off the light.'],
          ['床 berarti lantai.', '床 means floor.'],
          ['棚 berarti rak.', '棚 means shelf.'],
          ['庭 berarti halaman.', '庭 means garden.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V545',
    meaning: ['lampu listrik', 'electric light; lamp'],
    usage: [
      'Gabungan 電 (listrik) + 灯 (lampu/pelita). Menunjuk langsung pada perangkat lampu listrik di plafon, meja, atau tiang jalan (街灯).',
      'Compound of 電 (electricity) + 灯 (lamp). Refers specifically to an electric lamp or light fixture on a ceiling, desk, or street.',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: '電灯[でんとう]の下[した]', translation: ['di bawah lampu listrik', 'under the electric light'] },
        { ja: '明[あか]るい電灯[でんとう]', translation: ['lampu listrik yang terang', 'a bright electric light'] },
      ],
      kanjiLinks: [
        { character: '電', meaning: ['listrik', 'electricity'] },
        { character: '灯', meaning: ['lampu; cahaya', 'lamp; light'] },
      ],
    },
    examples: [
      {
        context: ['Membaca di malam hari', 'Reading at night'],
        ja: '目[め]に悪[わる]いので、明[あか]るい電灯[でんとう]の下[した]で本[ほん]を読[よ]みましょう。',
        translation: ['Karena tidak baik bagi mata, mari membaca buku di bawah lampu listrik yang terang.', 'Reading in dim light is bad for your eyes, so let’s read under a bright electric light.'],
      },
      {
        context: ['Mengganti bohlam', 'Changing a bulb'],
        ja: '廊下[ろうか]の電灯[でんとう]が切[き]れたので、新[あたら]しいものに替[か]えました。',
        translation: ['Karena lampu lorong putus, saya menggantinya dengan yang baru.', 'The hallway electric light burned out, so I replaced it with a new one.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 電灯[でんとう].', 'Choose the right meaning for 電灯[でんとう].'],
        '電灯[でんとう]',
        [
          ['lampu listrik', 'electric light'],
          ['mesin cuci', 'washing machine'],
          ['kulkas', 'refrigerator'],
          ['selimut', 'blanket'],
        ],
        0,
        [
          ['Benar! 電灯[でんとう] berarti lampu listrik.', 'Correct! 電灯[でんとう] means electric light.'],
          ['Mesin cuci adalah 洗濯機[せんたくき].', 'Washing machine is 洗濯機[せんたくき].'],
          ['Kulkas adalah 冷蔵庫[れいぞうこ].', 'Refrigerator is 冷蔵庫[れいぞうこ].'],
          ['Selimut adalah 毛布[もうふ].', 'Blanket is 毛布[もうふ].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang ruangan yang terang berkat lampu gantung berikut.', 'Complete this sentence about a room lit by ceiling lamps.'],
        '天井[てんじょう]の（　）が点[つ]いていて、部屋[へや]の中[なか]はとても明[あか]るいです。',
        [
          ['電灯[でんとう]', '電灯[でんとう]'],
          ['布団[ふとん]', '布団[ふとん]'],
          ['枕[まくら]', '枕[まくら]'],
          ['引[ひ]き出[だ]し', '引[ひ]き出[だ]し'],
        ],
        0,
        [
          ['Tepat! 電灯 (lampu listrik) di langit-langit membuat ruangan terang.', 'Correct! The ceiling 電灯 (electric light) makes the room bright.'],
          ['布団 berarti futon.', '布団 means futon.'],
          ['枕 berarti bantal.', '枕 means pillow.'],
          ['引き出し berarti laci.', '引き出し means drawer.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V546',
    meaning: ['bunga', 'flower; blossom'],
    usage: [
      'Menyebut bunga tanaman. Hati-hati dengan nada aksen Tokyo: 花 (はな↓, Odaka 2 — turun setelah な) berbeda nada dengan 鼻 (はな, Heiban 0 = hidung)!',
      'Refers to flowers/blossoms. Watch the Tokyo pitch accent: 花 (はな↓, Odaka 2) contrasts with homophone 鼻 (はな, Heiban 0 = nose)!',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '花[はな]を飾[かざ]る', translation: ['memajang / menghias dengan bunga', 'to arrange/display flowers'] },
        { ja: '花[はな]に水[みず]をやる', translation: ['menyiram bunga', 'to water the flowers'] },
      ],
      trap: {
        wrong: 'はな (datar / Heiban) untuk bunga',
        right: 'はな↓ (Odaka 2: な tinggi lalu partikel が rendah)',
        note: [
          '花[はな] (bunga) beraksen Odaka 2 (はな↓が), sedangkan 鼻[はな] (hidung) beraksen Heiban 0 (はなが datar).',
          '花[はな] (flower) is Odaka 2 (pitch drops on the following particle), while 鼻[はな] (nose) is Heiban 0 (flat).',
        ],
      },
      kanjiLinks: [{ character: '花', meaning: ['bunga', 'flower'] }],
    },
    examples: [
      {
        context: ['Menghias ruang tamu', 'Decorating the room'],
        ja: '玄関[げんかん]の棚[たな]の上[うえ]にきれいなお花[はな]があります。',
        translation: ['Di atas rak pintu masuk ada bunga yang indah.', 'There are pretty flowers on the shelf in the entranceway.'],
      },
      {
        context: ['Musim semi', 'Springtime'],
        ja: '暖[あたた]かくなって、庭[にわ]に赤[あか]や黄[き]の花[はな]が咲[さ]きました。',
        translation: ['Cuaca menjadi hangat, dan bunga merah serta kuning mekar di halaman.', 'It has turned warm, and red and yellow flowers have bloomed in the garden.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 花[はな].', 'Choose the right meaning for 花[はな].'],
        '花[はな]',
        [
          ['bunga', 'flower'],
          ['pohon', 'tree'],
          ['burung', 'bird'],
          ['kucing', 'cat'],
        ],
        0,
        [
          ['Benar! 花[はな] berarti bunga.', 'Correct! 花[はな] means flower.'],
          ['Pohon adalah 木[き].', 'Tree is 木[き].'],
          ['Burung adalah 鳥[とり].', 'Bird is 鳥[とり].'],
          ['Kucing adalah 猫[ねこ].', 'Cat is 猫[ねこ].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang memberi buket bunga untuk ibu berikut.', 'Complete this sentence about buying flowers for Mother’s Day.'],
        '母[はは]の日[ひ]に、駅[えき]の近[ちか]くの店[みせ]で赤[あか]い（　）を買[か]いました。',
        [
          ['花[はな]', '花[はな]'],
          ['床[ゆか]', '床[ゆか]'],
          ['壁[かべ]', '壁[かべ]'],
          ['北[きた]', '北[きた]'],
        ],
        0,
        [
          ['Tepat! Di Hari Ibu kita membeli 花 (bunga) merah.', 'Correct! For Mother’s Day, you buy red 花 (flowers).'],
          ['床 berarti lantai.', '床 means floor.'],
          ['壁 berarti dinding.', '壁 means wall.'],
          ['北 berarti utara.', '北 means north.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V547',
    meaning: ['pohon; kayu', 'tree; wood'],
    usage: [
      'Menyebut pohon hidup maupun bahan kayu (木のテーブル = meja kayu). Untuk menyatakan keberadaan pohon yang tidak bergerak, gunakan あります (庭に木があります).',
      'Means both a living tree and wood as a material (木のテーブル = wooden table). Because trees are stationary plants, use あります for their existence (庭に木があります).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '木[き]の下[した]', translation: ['di bawah pohon', 'under the tree'] },
        { ja: '木[き]のテーブル', translation: ['meja kayu', 'wooden table'] },
      ],
      kanjiLinks: [{ character: '木', meaning: ['pohon; kayu', 'tree; wood'] }],
    },
    examples: [
      {
        context: ['Berteduh di taman', 'Resting in the shade'],
        ja: '大[おお]きい木[き]の下[した]で少[すこ]し休[やす]みましょう。',
        translation: ['Mari beristirahat sebentar di bawah pohon besar.', 'Let’s rest for a bit under the big tree.'],
      },
      {
        context: ['Perabot kayu', 'Wooden furniture'],
        ja: 'この椅子[いす]は軽[かる]い木[き]で作[つく]られています。',
        translation: ['Kursi ini terbuat dari kayu yang ringan.', 'This chair is made of lightweight wood.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 木[き].', 'Choose the right meaning for 木[き].'],
        '木[き]',
        [
          ['pohon; kayu', 'tree; wood'],
          ['bunga', 'flower'],
          ['anjing', 'dog'],
          ['selatan', 'south'],
        ],
        0,
        [
          ['Benar! 木[き] berarti pohon atau kayu.', 'Correct! 木[き] means tree or wood.'],
          ['Bunga adalah 花[はな].', 'Flower is 花[はな].'],
          ['Anjing adalah 犬[いぬ].', 'Dog is 犬[いぬ].'],
          ['Selatan adalah 南[みなみ].', 'South is 南[みなみ].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang burung yang bertengger di atas pohon berikut.', 'Complete this sentence about a bird perched in a tree.'],
        '窓[まど]の外[そと]の（　）の上[うえ]に小[ちい]さい鳥[とり]がいます。',
        [
          ['木[き]', '木[き]'],
          ['箱[はこ]', '箱[はこ]'],
          ['毛布[もうふ]', '毛布[もうふ]'],
          ['冷蔵庫[れいぞうこ]', '冷蔵庫[れいぞうこ]'],
        ],
        0,
        [
          ['Tepat! Burung kecil bertengger di atas 木 (pohon) di luar jendela.', 'Correct! A small bird is up in the 木 (tree) outside the window.'],
          ['箱 berarti kotak.', '箱 means box.'],
          ['毛布 berarti selimut.', '毛布 means blanket.'],
          ['冷蔵庫 berarti kulkas.', '冷蔵庫 means refrigerator.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V548',
    meaning: ['kucing', 'cat'],
    usage: [
      'Karena kucing adalah makhluk hidup yang bergerak, keberadaannya wajib memakai います (いすの下に猫がいます), BUKAN あります! Kata bantu bilangannya adalah 匹 (ひき: 一匹, 二匹).',
      'As an animate creature, cats take います (いすの下に猫がいます), NOT あります! Counted with the small-animal counter 匹 (ひき).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '猫[ねこ]を飼[か]う', translation: ['memelihara kucing', 'to keep a cat'] },
        { ja: '猫[ねこ]がいる', translation: ['ada kucing', 'there is a cat'] },
      ],
      trap: {
        wrong: 'テーブルの下に猫があります',
        right: 'テーブルの下[した]に猫[ねこ]がいます',
        note: [
          'Untuk manusia dan hewan (seperti 猫, 犬, 鳥), selalu pakai います — jangan pakai あります.',
          'For people and animals (猫, 犬, 鳥), always use います, never あります.',
        ],
      },
      kanjiLinks: [{ character: '猫', meaning: ['kucing', 'cat'] }],
    },
    examples: [
      {
        context: ['Di ruang keluarga', 'In the living room'],
        ja: 'ソファの上[うえ]で白[しろ]い猫[ねこ]が気持[きも]ちよさそうに寝[ね]ています。',
        translation: ['Di atas sofa seekor kucing putih tidur dengan pulas.', 'A white cat is sleeping comfortably on the sofa.'],
      },
      {
        context: ['Hewan peliharaan', 'Family pet'],
        ja: 'うちの隣[となり]の家[いえ]にはかわいい猫[ねこ]が二匹[にひき]います。',
        translation: ['Di rumah sebelah kami ada dua ekor kucing yang lucu.', 'The house next door has two cute cats.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 猫[ねこ].', 'Choose the right meaning for 猫[ねこ].'],
        '猫[ねこ]',
        [
          ['kucing', 'cat'],
          ['anjing', 'dog'],
          ['burung', 'bird'],
          ['pohon', 'tree'],
        ],
        0,
        [
          ['Benar! 猫[ねこ] berarti kucing.', 'Correct! 猫[ねこ] means cat.'],
          ['Anjing adalah 犬[いぬ].', 'Dog is 犬[いぬ].'],
          ['Burung adalah 鳥[とり].', 'Bird is 鳥[とり].'],
          ['Pohon adalah 木[き].', 'Tree is 木[き].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang kucing yang bersembunyi di dalam kotak berikut.', 'Complete this sentence about a cat hiding inside a box.'],
        '空[から]の箱[はこ]の中[なか]に（　）が入[はい]っていました。',
        [
          ['猫[ねこ]', '猫[ねこ]'],
          ['冷蔵庫[れいぞうこ]', '冷蔵庫[れいぞうこ]'],
          ['台所[だいどころ]', '台所[だいどころ]'],
          ['ベランダ', 'ベランダ'],
        ],
        0,
        [
          ['Tepat! 猫 (kucing) suka masuk ke dalam kotak kosong.', 'Correct! A 猫 (cat) had climbed into the empty box.'],
          ['冷蔵庫 berarti kulkas.', '冷蔵庫 means refrigerator.'],
          ['台所 berarti dapur.', '台所 means kitchen.'],
          ['ベランダ berarti balkon.', 'ベランダ means balcony.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V549',
    meaning: ['anjing', 'dog'],
    usage: [
      'Seperti 猫, keberadaan anjing selalu memakai います (玄関の前に犬がいます) dan dihitung dengan 匹 (ひき). Kolokasi paling sering: 犬を飼う (memelihara anjing) dan 犬の散歩 (mengajak anjing jalan-jalan).',
      'Like 猫, dogs take います for existence and are counted with 匹 (ひき). Key collocations: 犬を飼う (keep a dog) and 犬の散歩 (walking the dog).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '犬[いぬ]の散歩[さんぽ]をする', translation: ['mengajak anjing jalan-jalan', 'to walk the dog'] },
        { ja: '犬[いぬ]を飼[か]う', translation: ['memelihara anjing', 'to keep a dog'] },
      ],
      kanjiLinks: [{ character: '犬', meaning: ['anjing', 'dog'] }],
    },
    examples: [
      {
        context: ['Rutinitas sore', 'Evening walk'],
        ja: '毎朝[まいあさ]六時[ろくじ]に公園[こうえん]で犬[いぬ]の散歩[さんぽ]をしています。',
        translation: ['Setiap pagi pukul enam saya mengajak anjing jalan-jalan di taman.', 'Every morning at six I walk my dog in the park.'],
      },
      {
        context: ['Di halaman rumah', 'In the yard'],
        ja: '庭[にわ]で茶色[ちゃいろ]い犬[いぬ]が元気[げんき]に走[はし]っています。',
        translation: ['Di halaman seekor anjing cokelat sedang berlari dengan lincah.', 'A brown dog is running energetically in the yard.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 犬[いぬ].', 'Choose the right meaning for 犬[いぬ].'],
        '犬[いぬ]',
        [
          ['anjing', 'dog'],
          ['kucing', 'cat'],
          ['burung', 'bird'],
          ['bunga', 'flower'],
        ],
        0,
        [
          ['Benar! 犬[いぬ] berarti anjing.', 'Correct! 犬[いぬ] means dog.'],
          ['Kucing adalah 猫[ねこ].', 'Cat is 猫[ねこ].'],
          ['Burung adalah 鳥[とり].', 'Bird is 鳥[とり].'],
          ['Bunga adalah 花[はな].', 'Flower is 花[はな].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang anjing yang menunggu di depan pintu masuk berikut.', 'Complete this sentence about a dog waiting by the front door.'],
        '帰[かえ]ってくると、いつも（　）が玄関[げんかん]の前[まえ]で待[ま]っています。',
        [
          ['犬[いぬ]', '犬[いぬ]'],
          ['棚[たな]', '棚[たな]'],
          ['壁[かべ]', '壁[かべ]'],
          ['床[ゆか]', '床[ゆか]'],
        ],
        0,
        [
          ['Tepat! 犬 (anjing) selalu menunggu di depan pintu masuk saat kita pulang.', 'Correct! The 犬 (dog) is always waiting by the entrance when you come home.'],
          ['棚 berarti rak.', '棚 means shelf.'],
          ['壁 berarti dinding.', '壁 means wall.'],
          ['床 berarti lantai.', '床 means floor.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V550',
    meaning: ['burung', 'bird'],
    usage: [
      'Menyebut burung secara umum. Sebagai makhluk hidup memakai います, dan kata bantu bilangan khusus untuk burung adalah 羽 (わ: 一羽, 二羽).',
      'Refers to birds in general. Takes います as an animate noun, and is counted with the wing/bird counter 羽 (わ: 一羽, 二羽).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '鳥[とり]の声[こえ]', translation: ['suara / kicauan burung', 'birdsong'] },
        { ja: '空[そら]を飛[と]ぶ鳥[とり]', translation: ['burung yang terbang di langit', 'birds flying in the sky'] },
      ],
      kanjiLinks: [{ character: '鳥', meaning: ['burung', 'bird'] }],
    },
    examples: [
      {
        context: ['Suasana pagi', 'Morning atmosphere'],
        ja: '朝[あさ]早[はや]くから外[そと]で鳥[とり]の鳴[な]き声[ごえ]が聞[き]こえます。',
        translation: ['Sejak pagi buta terdengar suara kicauan burung dari luar.', 'From early morning you can hear birds singing outside.'],
      },
      {
        context: ['Melihat ke balkon', 'Looking at the balcony'],
        ja: 'ベランダの手[て]すりに小[ちい]さい鳥[とり]が二羽[にわ]止[と]まっています。',
        translation: ['Dua ekor burung kecil sedang hinggap di pagar balkon.', 'Two small birds are perched on the balcony railing.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 鳥[とり].', 'Choose the right meaning for 鳥[とり].'],
        '鳥[とり]',
        [
          ['burung', 'bird'],
          ['kucing', 'cat'],
          ['anjing', 'dog'],
          ['pohon', 'tree'],
        ],
        0,
        [
          ['Benar! 鳥[とり] berarti burung.', 'Correct! 鳥[とり] means bird.'],
          ['Kucing adalah 猫[ねこ].', 'Cat is 猫[ねこ].'],
          ['Anjing adalah 犬[いぬ].', 'Dog is 犬[いぬ].'],
          ['Pohon adalah 木[き].', 'Tree is 木[き].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang kawanan burung yang terbang ke selatan berikut.', 'Complete this sentence about birds flying south for winter.'],
        '秋[あき]になると、たくさんの（　）が南[みなみ]へ飛[と]んでいきます。',
        [
          ['鳥[とり]', '鳥[とり]'],
          ['猫[ねこ]', '猫[ねこ]'],
          ['犬[いぬ]', '犬[いぬ]'],
          ['花[はな]', '花[はな]'],
        ],
        0,
        [
          ['Tepat! 鳥 (burung) terbang bermigrasi ke selatan.', 'Correct! 鳥 (birds) fly south in autumn.'],
          ['猫 berarti kucing.', '猫 means cat.'],
          ['犬 berarti anjing.', '犬 means dog.'],
          ['花 berarti bunga.', '花 means flower.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V551',
    meaning: ['atas; di atas', 'above; on top of; up'],
    usage: [
      'Kata benda lokasi yang dirangkai dengan の: 〈benda〉 の上 (di atas benda). Contoh: テーブルの上に本があります ("Di atas meja ada buku"). Lawan katanya 下 (した).',
      'Spatial noun linked with の: 〈object〉 の上 (on top of / above). Example: テーブルの上に本があります ("There is a book on the table"). Opposite of 下.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '机[つくえ]の上[うえ]', translation: ['di atas meja', 'on the desk'] },
        { ja: '一番[いちばん]上[うえ]', translation: ['paling atas', 'the very top'] },
      ],
      kanjiLinks: [{ character: '上', meaning: ['atas; naik', 'up; above'] }],
    },
    examples: [
      {
        context: ['Menunjukkan letak kunci', 'Pointing out keys'],
        ja: '車[くるま]の鍵[かぎ]はテレビの上[うえ]に置[お]いてあります。',
        translation: ['Kunci mobil diletakkan di atas TV.', 'The car keys are placed on top of the TV.'],
      },
      {
        context: ['Mencari barang di rak', 'Finding an item on a shelf'],
        ja: '棚[たな]の上[うえ]の箱[はこ]を取[と]ってくれませんか。',
        translation: ['Maukah kamu mengambilkan kotak di atas rak itu?', 'Could you hand me the box on top of the shelf?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 上[うえ].', 'Choose the right meaning for 上[うえ].'],
        '上[うえ]',
        [
          ['atas; di atas', 'above; on top of'],
          ['bawah; di bawah', 'below; under'],
          ['dalam', 'inside'],
          ['luar', 'outside'],
        ],
        0,
        [
          ['Benar! 上[うえ] berarti atas atau di atas.', 'Correct! 上[うえ] means above or on top of.'],
          ['Bawah adalah 下[した].', 'Below is 下[した].'],
          ['Dalam adalah 中[なか].', 'Inside is 中[なか].'],
          ['Luar adalah 外[そと].', 'Outside is 外[そと].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang letak bantal di atas tempat tidur berikut.', 'Complete this sentence about pillows resting on the bed.'],
        'ベッドの（　）に白[しろ]い枕[まくら]が二[ふた]つあります。',
        [
          ['上[うえ]', '上[うえ]'],
          ['下[した]', '下[した]'],
          ['外[そと]', '外[そと]'],
          ['北[きた]', '北[きた]'],
        ],
        0,
        [
          ['Tepat! Bantal berada di 上 (atas) tempat tidur.', 'Correct! Pillows sit on top of (上) the bed.'],
          ['下 berarti bawah.', '下 means under.'],
          ['外 berarti luar.', '外 means outside.'],
          ['北 berarti utara.', '北 means north.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V552',
    meaning: ['bawah; di bawah', 'below; under; bottom'],
    usage: [
      'Kata benda lokasi lawan kata 上, dipakai dalam pola 〈benda〉 の下 (di bawah benda). Contoh: 椅子の下に鞄があります ("Di bawah kursi ada tas").',
      'Spatial noun opposite to 上, used as 〈object〉 の下 (under / below). Example: 椅子の下に鞄があります ("There is a bag under the chair").',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: 'テーブルの下[した]', translation: ['di bawah meja', 'under the table'] },
        { ja: '一番[いちばん]下[した]の引[ひ]き出[だ]し', translation: ['laci paling bawah', 'the bottom drawer'] },
      ],
      kanjiLinks: [{ character: '下', meaning: ['bawah; turun', 'down; below'] }],
    },
    examples: [
      {
        context: ['Mencari kucing', 'Finding a cat'],
        ja: '猫[ねこ]はテーブルの下[した]で丸[まる]くなって寝[ね]ています。',
        translation: ['Kucingnya tidur meringkuk di bawah meja.', 'The cat is curled up asleep under the table.'],
      },
      {
        context: ['Meletakkan koper', 'Storing a suitcase'],
        ja: '大[おお]きいスーツケースはベッドの下[した]に入[い]れています。',
        translation: ['Saya memasukkan koper besar ke bawah tempat tidur.', 'I store my big suitcase under the bed.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 下[した].', 'Choose the right meaning for 下[した].'],
        '下[した]',
        [
          ['bawah; di bawah', 'below; under'],
          ['atas; di atas', 'above; on top of'],
          ['depan', 'front'],
          ['belakang', 'back'],
        ],
        0,
        [
          ['Benar! 下[した] berarti bawah atau di bawah.', 'Correct! 下[した] means below or under.'],
          ['Atas adalah 上[うえ].', 'Above is 上[うえ].'],
          ['Depan adalah 前[まえ].', 'Front is 前[まえ].'],
          ['Belakang adalah 後[うし]ろ.', 'Back is 後[うし]ろ.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang tas yang diletakkan di bawah kursi berikut.', 'Complete this sentence about putting a bag under the chair.'],
        'かばんは邪魔[じゃま]にならないように、椅子[いす]の（　）に置[お]いてください。',
        [
          ['下[した]', '下[した]'],
          ['上[うえ]', '上[うえ]'],
          ['外[そと]', '外[そと]'],
          ['南[みなみ]', '南[みなみ]'],
        ],
        0,
        [
          ['Tepat! Agar tidak menghalangi, tas ditaruh di 下 (bawah) kursi.', 'Correct! To keep it out of the way, place the bag under (下) the chair.'],
          ['上 berarti atas.', '上 means on top.'],
          ['外 berarti luar.', '外 means outside.'],
          ['南 berarti selatan.', '南 means south.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V553',
    meaning: ['dalam; di dalam; tengah', 'inside; in; middle'],
    usage: [
      'Menyatakan posisi di dalam wadah, ruangan, atau area (箱の中 = di dalam kotak, 部屋の中 = di dalam kamar). Lawan katanya 外 (そと).',
      'Indicates being inside a container, room, or area (箱の中 = inside the box, 部屋の中 = inside the room). Opposite of 外 (outside).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '箱[はこ]の中[なか]', translation: ['di dalam kotak', 'inside the box'] },
        { ja: '家[いえ]の中[なか]', translation: ['di dalam rumah', 'inside the house'] },
      ],
      kanjiLinks: [{ character: '中', meaning: ['dalam; tengah', 'inside; middle'] }],
    },
    examples: [
      {
        context: ['Mengecek isi kulkas', 'Checking the fridge'],
        ja: '冷蔵庫[れいぞうこ]の中[なか]にりんごが三[みっ]つ入[はい]っています。',
        translation: ['Di dalam kulkas ada tiga buah apel.', 'There are three apples inside the refrigerator.'],
      },
      {
        context: ['Di dalam dompet', 'Inside a wallet'],
        ja: '財布[さいふ]の中[なか]に小銭[こぜに]がいくらあるか見[み]てみます。',
        translation: ['Saya akan mengecek berapa uang koin di dalam dompet.', 'Let me check how much small change is inside my wallet.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 中[なか].', 'Choose the right meaning for 中[なか].'],
        '中[なか]',
        [
          ['dalam; di dalam', 'inside; in'],
          ['luar; di luar', 'outside'],
          ['sebelah', 'next to'],
          ['antara', 'between'],
        ],
        0,
        [
          ['Benar! 中[なか] berarti dalam atau di dalam.', 'Correct! 中[なか] means inside or in.'],
          ['Luar adalah 外[そと].', 'Outside is 外[そと].'],
          ['Sebelah adalah 隣[となり].', 'Next to is 隣[となり].'],
          ['Antara adalah 間[あいだ].', 'Between is 間[あいだ].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang barang di dalam tas berikut.', 'Complete this sentence about items inside a bag.'],
        'かばんの（　）にノートとペンとハンカチが入[はい]っています。',
        [
          ['中[なか]', '中[なか]'],
          ['外[そと]', '外[そと]'],
          ['後[うし]ろ', '後[うし]ろ'],
          ['隣[となり]', '隣[となり]'],
        ],
        0,
        [
          ['Tepat! Buku catatan dan pena ada di 中 (dalam) tas.', 'Correct! The notebook and pen are inside (中) the bag.'],
          ['外 berarti luar.', '外 means outside.'],
          ['後ろ berarti belakang.', '後ろ means behind.'],
          ['隣 berarti sebelah.', '隣 means next to.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V554',
    meaning: ['luar; di luar', 'outside; outdoors'],
    usage: [
      'Lawan kata dari 中 (なか). Dipakai untuk posisi di luar rumah/gedung (家の外) maupun kegiatan di luar ruangan (外で食べる = makan di luar).',
      'Opposite of 中 (inside). Used for locations outside a building/room (家の外) and outdoor activities (外で食べる = eat out/outside).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '窓[まど]の外[そと]', translation: ['di luar jendela', 'outside the window'] },
        { ja: '外[そと]へ出[で]る', translation: ['keluar ke luar ruangan', 'to go outside'] },
      ],
      kanjiLinks: [{ character: '外', meaning: ['luar', 'outside'] }],
    },
    examples: [
      {
        context: ['Melihat cuaca', 'Checking the weather'],
        ja: '外[そと]はとても寒[さむ]いので、コートを着[き]て出[で]かけてください。',
        translation: ['Di luar sangat dingin, jadi pakailah mantel saat pergi keluar.', 'It is very cold outside, so please wear a coat when you go out.'],
      },
      {
        context: ['Melihat pemandangan', 'Looking outside'],
        ja: '部屋[へや]の窓[まど]から外[そと]の庭[にわ]がよく見[み]えます。',
        translation: ['Dari jendela kamar, halaman di luar terlihat jelas.', 'From the room window, you can clearly see the garden outside.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 外[そと].', 'Choose the right meaning for 外[そと].'],
        '外[そと]',
        [
          ['luar; di luar', 'outside; outdoors'],
          ['dalam; di dalam', 'inside'],
          ['dekat', 'nearby'],
          ['utara', 'north'],
        ],
        0,
        [
          ['Benar! 外[そと] berarti luar atau di luar.', 'Correct! 外[そと] means outside or outdoors.'],
          ['Dalam adalah 中[なか].', 'Inside is 中[なか].'],
          ['Dekat adalah 近[ちか]く.', 'Nearby is 近[ちか]く.'],
          ['Utara adalah 北[きた].', 'North is 北[きた].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang anak-anak yang bermain di luar rumah berikut.', 'Complete this sentence about children playing outdoors.'],
        '晴[は]れた日[ひ]は家[いえ]の（　）で元気[げんき]に遊[あそ]びます。',
        [
          ['外[そと]', '外[そと]'],
          ['中[なか]', '中[なか]'],
          ['下[した]', '下[した]'],
          ['間[あいだ]', '間[あいだ]'],
        ],
        0,
        [
          ['Tepat! Di hari cerah, bermain di 外 (luar) rumah.', 'Correct! On sunny days, playing outside (外) the house.'],
          ['中 berarti dalam.', '中 means inside.'],
          ['下 berarti bawah.', '下 means under.'],
          ['間 berarti antara.', '間 means between.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V555',
    meaning: ['depan; sebelum', 'front; in front of; before'],
    usage: [
      'Menyatakan ruang ("di depan": 家の前) sekaligus waktu ("sebelum": 三年前 "tiga tahun lalu", 寝る前 "sebelum tidur"). Lawan kata lokasinya adalah 後ろ (うしろ).',
      'Expresses both space ("in front of": 家の前) and time ("before/ago": 三年前 "three years ago", 寝る前 "before sleeping"). Spatial opposite is 後ろ (behind).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '家[いえ]の前[まえ]', translation: ['di depan rumah', 'in front of the house'] },
        { ja: 'テレビの前[まえ]に座[すわ]る', translation: ['duduk di depan TV', 'to sit in front of the TV'] },
      ],
      kanjiLinks: [{ character: '前', meaning: ['depan; sebelum', 'front; before'] }],
    },
    examples: [
      {
        context: ['Menjelaskan alamat', 'Describing location'],
        ja: 'うちの前[まえ]に小[ちい]さい公園[こうえん]があります。',
        translation: ['Di depan rumah kami ada taman kecil.', 'There is a small park in front of my house.'],
      },
      {
        context: ['Letak perabot', 'Room arrangement'],
        ja: '本棚[ほんだな]の前[まえ]に机[つくえ]と椅子[いす]が並[なら]んでいます。',
        translation: ['Di depan rak buku berjajar meja belajar dan kursi.', 'A desk and chair are placed in front of the bookshelf.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 前[まえ].', 'Choose the right meaning for 前[まえ].'],
        '前[まえ]',
        [
          ['depan; sebelum', 'front; before'],
          ['belakang', 'back; behind'],
          ['atas', 'above'],
          ['sebelah', 'next to'],
        ],
        0,
        [
          ['Benar! 前[まえ] berarti depan atau sebelum.', 'Correct! 前[まえ] means front or before.'],
          ['Belakang adalah 後[うし]ろ.', 'Behind is 後[うし]ろ.'],
          ['Atas adalah 上[うえ].', 'Above is 上[うえ].'],
          ['Sebelah adalah 隣[となり].', 'Next to is 隣[となり].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang cermin di depan wastafel berikut.', 'Complete this sentence about standing in front of a mirror.'],
        '朝[あさ]、鏡[かがみ]の（　）に立[た]って髪[かみ]をとかします。',
        [
          ['前[まえ]', '前[まえ]'],
          ['後[うし]ろ', '後[うし]ろ'],
          ['下[した]', '下[した]'],
          ['中[なか]', '中[なか]'],
        ],
        0,
        [
          ['Tepat! Menyisir rambut dilakukan di 前 (depan) cermin.', 'Correct! You comb your hair in front of (前) the mirror.'],
          ['後ろ berarti belakang.', '後ろ means behind.'],
          ['下 berarti bawah.', '下 means under.'],
          ['中 berarti dalam.', '中 means inside.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V556',
    meaning: ['belakang; di belakang', 'back; behind'],
    usage: [
      'Lawan kata spasial dari 前 (まえ). Perhatikan bacaannya yang khusus: 後 + ろ dibaca うしろ (bukan あと!). Jangan tertukar dengan 後 (あと = nanti/sesudah).',
      'Spatial opposite of 前 (in front). Note the special reading: 後ろ is read うしろ (behind), distinct from 後 (あと = after/later).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '椅子[いす]の後[うし]ろ', translation: ['di belakang kursi', 'behind the chair'] },
        { ja: '後[うし]ろを向[む]く', translation: ['menoleh ke belakang', 'to look behind'] },
      ],
      kanjiLinks: [{ character: '後', meaning: ['belakang; sesudah', 'behind; after'] }],
    },
    examples: [
      {
        context: ['Foto kelas', 'Class photo'],
        ja: '背[せ]が高[たか]い人[ひと]は後[うし]ろの列[れつ]に立[た]ってください。',
        translation: ['Orang yang bertubuh tinggi silakan berdiri di barisan belakang.', 'Tall people, please stand in the back row.'],
      },
      {
        context: ['Mencari barang', 'Finding an item'],
        ja: '傘[かさ]はドアの後[うし]ろに立[た]てかけてあります。',
        translation: ['Payungnya disandarkan di belakang pintu.', 'The umbrella is leaning behind the door.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 後[うし]ろ.', 'Choose the right meaning for 後[うし]ろ.'],
        '後[うし]ろ',
        [
          ['belakang; di belakang', 'back; behind'],
          ['depan', 'front'],
          ['sebelah', 'next to'],
          ['antara', 'between'],
        ],
        0,
        [
          ['Benar! 後[うし]ろ berarti belakang atau di belakang.', 'Correct! 後[うし]ろ means back or behind.'],
          ['Depan adalah 前[まえ].', 'Front is 前[まえ].'],
          ['Sebelah adalah 隣[となり].', 'Next to is 隣[となり].'],
          ['Antara adalah 間[あいだ].', 'Between is 間[あいだ].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang taman yang terletak di belakang sekolah berikut.', 'Complete this sentence about a garden behind the building.'],
        'ソファの（　）に落[お]ちていたリモコンを見[み]つけました。',
        [
          ['後[うし]ろ', '後[うし]ろ'],
          ['前[まえ]', '前[まえ]'],
          ['南[みなみ]', '南[みなみ]'],
          ['北[きた]', '北[きた]'],
        ],
        0,
        [
          ['Tepat! Remote ditemukan terjatuh di 後ろ (belakang) sofa.', 'Correct! The remote was found fallen behind (後ろ) the sofa.'],
          ['前 berarti depan.', '前 means front.'],
          ['南 berarti selatan.', '南 means south.'],
          ['北 berarti utara.', '北 means north.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V557',
    meaning: ['sebelah; di sebelah; tetangga sebelah', 'next to; next door; beside'],
    usage: [
      'Menyatakan posisi tepat bersebelahan antara dua hal yang sejenis (rumah dengan rumah, kursi dengan kursi, toko dengan toko). Jika jenis bendanya berbeda jauh (misalnya kucing di samping kulkas), 横 (よこ) atau そば lebih alami.',
      'Indicates being directly next to something of the same category (house next to house, seat next to seat, building next to building). For unlike items (e.g., a cat beside a fridge), 横 or そば is more natural.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '隣[となり]の部屋[へや]', translation: ['kamar sebelah', 'the next room'] },
        { ja: '銀行[ぎんこう]の隣[となり]', translation: ['di sebelah bank', 'next to the bank'] },
      ],
      nuance: [
        {
          compareTerm: '横',
          compareReading: 'よこ',
          diff: [
            '隣 dipakai untuk dua benda/orang/bangunan sejenis yang berjejer (隣の席, 隣の家); 横 lebih umum untuk "di samping" benda apa saja.',
            '隣 is used for adjacent items of the same kind (next seat, house next door); 横 works broadly for "at the side of" any object.',
          ],
        },
      ],
      kanjiLinks: [{ character: '隣', meaning: ['sebelah; tetangga', 'next door; neighbor'] }],
    },
    examples: [
      {
        context: ['Menjelaskan letak toko', 'Describing shop location'],
        ja: '郵便局[ゆうびんきょく]の隣[となり]に新[あたら]しいパン屋[や]ができました。',
        translation: ['Di sebelah kantor pos baru saja buka toko roti baru.', 'A new bakery opened right next to the post office.'],
      },
      {
        context: ['Letak peralatan dapur', 'Kitchen layout'],
        ja: '冷蔵庫[れいぞうこ]の隣[となり]に棚[たな]を置[お]いています。',
        translation: ['Saya menaruh rak di sebelah kulkas.', 'I have placed a shelf next to the refrigerator.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 隣[となり].', 'Choose the right meaning for 隣[となり].'],
        '隣[となり]',
        [
          ['sebelah; di sebelah', 'next to; next door'],
          ['antara', 'between'],
          ['dekat', 'nearby'],
          ['belakang', 'behind'],
        ],
        0,
        [
          ['Benar! 隣[となり] berarti sebelah atau di sebelah.', 'Correct! 隣[となり] means next to or next door.'],
          ['Antara adalah 間[あいだ].', 'Between is 間[あいだ].'],
          ['Dekat/sekitar adalah 近[ちか]く.', 'Nearby is 近[ちか]く.'],
          ['Belakang adalah 後[うし]ろ.', 'Behind is 後[うし]ろ.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang teman yang duduk di kursi sebelah berikut.', 'Complete this sentence about a classmate sitting in the next seat.'],
        'クラスで私[わたし]の（　）の席[せき]に座[すわ]っている人[ひと]は韓国[かんこく]から来[き]ました。',
        [
          ['隣[となり]', '隣[となり]'],
          ['上[うえ]', '上[うえ]'],
          ['下[した]', '下[した]'],
          ['中[なか]', '中[なか]'],
        ],
        0,
        [
          ['Tepat! 隣の席 berarti kursi di sebelah.', 'Correct! 隣の席 means the seat next to mine.'],
          ['上 berarti atas.', '上 means above.'],
          ['下 berarti bawah.', '下 means below.'],
          ['中 berarti dalam.', '中 means inside.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V558',
    meaning: ['dekat; di sekitar; lingkungan sekitar', 'near; nearby; neighborhood'],
    usage: [
      'Bentuk kata benda dari kata sifat-i 近い (ちかい). Dipakai dalam pola 〈tempat〉 の近くに (di dekat tempat) atau 近くのスーパー (supermarket terdekat).',
      'Noun form of the i-adjective 近い (close/near). Used in patterns like 〈place〉 の近くに (near a place) or 近くのスーパー (a nearby supermarket).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '駅[えき]の近[ちか]く', translation: ['di dekat stasiun', 'near the station'] },
        { ja: '近[ちか]くのスーパー', translation: ['supermarket di dekat sini', 'nearby supermarket'] },
      ],
      kanjiLinks: [{ character: '近', meaning: ['dekat', 'near'] }],
    },
    examples: [
      {
        context: ['Lokasi tempat tinggal', 'Home location'],
        ja: 'うちは大学[だいがく]の近[ちか]くにあるので、毎日[まいにち]歩[ある]いて通[かよ]っています。',
        translation: ['Karena rumah saya ada di dekat universitas, setiap hari saya pergi berjalan kaki.', 'My home is near the university, so I walk there every day.'],
      },
      {
        context: ['Mencari toko', 'Looking for a store'],
        ja: 'この近[ちか]くにコンビニはありますか。',
        translation: ['Apakah ada minimarket di dekat sini?', 'Is there a convenience store near here?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 近[ちか]く.', 'Choose the right meaning for 近[ちか]く.'],
        '近[ちか]く',
        [
          ['dekat; di sekitar', 'near; nearby'],
          ['antara', 'between'],
          ['luar', 'outside'],
          ['selatan', 'south'],
        ],
        0,
        [
          ['Benar! 近[ちか]く berarti dekat atau lingkungan sekitar.', 'Correct! 近[ちか]く means near or nearby.'],
          ['Antara adalah 間[あいだ].', 'Between is 間[あいだ].'],
          ['Luar adalah 外[そと].', 'Outside is 外[そと].'],
          ['Selatan adalah 南[みなみ].', 'South is 南[みなみ].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang menaruh meja di dekat jendela berikut.', 'Complete this sentence about placing a desk near the window.'],
        '明[あか]るいので、窓[まど]の（　）に勉強机[べんきょうづくえ]を置[お]いています。',
        [
          ['近[ちか]く', '近[ちか]く'],
          ['中[なか]', '中[なか]'],
          ['上[うえ]', '上[うえ]'],
          ['間[あいだ]', '間[あいだ]'],
        ],
        0,
        [
          ['Tepat! 窓の近く berarti di dekat jendela.', 'Correct! 窓の近く means near the window.'],
          ['中 berarti dalam.', '中 means inside.'],
          ['上 berarti atas.', '上 means on top of.'],
          ['間 memerlukan dua acuan (AとBの間).', '間 requires two reference points (between A and B).'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V559',
    meaning: ['antara; di antara; selama', 'between; among; during'],
    usage: [
      'Untuk lokasi, selalu menghubungkan DUA titik dengan pola A と B の間 (di antara A dan B). Juga dipakai untuk rentang waktu ("selama", misalnya 夏休みの間).',
      'For location, always links two points in the pattern A と B の間 (between A and B). Also used for time spans ("during", e.g., 夏休みの間).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: 'ＡとＢの間[あいだ]', translation: ['di antara A dan B', 'between A and B'] },
        { ja: '本棚[ほんだな]と机[つくえ]の間[あいだ]', translation: ['di antara rak buku dan meja', 'between the bookshelf and the desk'] },
      ],
      kanjiLinks: [{ character: '間', meaning: ['antara; ruang; waktu', 'interval; space; time'] }],
    },
    examples: [
      {
        context: ['Menjelaskan letak perabot', 'Describing furniture'],
        ja: 'ベッドと壁[かべ]の間[あいだ]に小[ちい]さいテーブルがあります。',
        translation: ['Di antara tempat tidur dan dinding ada meja kecil.', 'There is a small table between the bed and the wall.'],
      },
      {
        context: ['Letak toko', 'Shop location'],
        ja: '薬局[やっきょく]は銀行[ぎんこう]と本屋[ほんや]の間[あいだ]にあります。',
        translation: ['Apotek berada di antara bank dan toko buku.', 'The pharmacy is between the bank and the bookstore.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 間[あいだ].', 'Choose the right meaning for 間[あいだ].'],
        '間[あいだ]',
        [
          ['antara; di antara', 'between; during'],
          ['sebelah', 'next to'],
          ['depan', 'front'],
          ['bawah', 'below'],
        ],
        0,
        [
          ['Benar! 間[あいだ] berarti antara atau di antara.', 'Correct! 間[あいだ] means between or during.'],
          ['Sebelah adalah 隣[となり].', 'Next to is 隣[となり].'],
          ['Depan adalah 前[まえ].', 'Front is 前[まえ].'],
          ['Bawah adalah 下[した].', 'Below is 下[した].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang meletakkan tanaman di antara kulkas dan rak berikut.', 'Complete this sentence about placing a trash bin between the fridge and shelf.'],
        '冷蔵庫[れいぞうこ]と棚[たな]の（　）にごみ箱[ばこ]を置[お]きました。',
        [
          ['間[あいだ]', '間[あいだ]'],
          ['上[うえ]', '上[うえ]'],
          ['中[なか]', '中[なか]'],
          ['外[そと]', '外[そと]'],
        ],
        0,
        [
          ['Tepat! Pola AとBの間 berarti di antara A dan B.', 'Correct! The pattern AとBの間 means between A and B.'],
          ['上 berarti atas.', '上 means above.'],
          ['中 berarti dalam.', '中 means inside.'],
          ['外 berarti luar.', '外 means outside.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V560',
    meaning: ['utara', 'north'],
    usage: [
      'Lawan kata dari 南 (みなみ, selatan). Sering muncul pada nama wilayah (北海道 ほっかいどう), pintu keluar stasiun (北口 きたぐち), dan arah angin dingin musim dingin (北風 きたかぜ).',
      'Opposite of 南 (south). Frequently appears in place names (北海道), station exits (北口 north exit), and cold winter north winds (北風).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '北口[きたぐち]', translation: ['pintu keluar utara (stasiun)', 'north exit'] },
        { ja: '北[きた]のほう', translation: ['sebelah utara / arah utara', 'to the north'] },
      ],
      kanjiLinks: [{ character: '北', meaning: ['utara', 'north'] }],
    },
    examples: [
      {
        context: ['Iklim Jepang', 'Japan’s climate'],
        ja: '日本[にほん]の北[きた]の地域[ちいき]は冬[ふゆ]に雪[ゆき]がたくさん降[ふ]ります。',
        translation: ['Wilayah utara Jepang turun banyak salju pada musim dingin.', 'Northern regions of Japan get a lot of snow in winter.'],
      },
      {
        context: ['Janji di stasiun', 'Meeting at the station'],
        ja: '駅[えき]の北[きた]の出口[でぐち]で十時[じゅうじ]に待[ま]っています。',
        translation: ['Saya menunggu pukul sepuluh di pintu keluar utara stasiun.', 'I will be waiting at the north exit of the station at ten.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 北[きた].', 'Choose the right meaning for 北[きた].'],
        '北[きた]',
        [
          ['utara', 'north'],
          ['selatan', 'south'],
          ['dalam', 'inside'],
          ['luar', 'outside'],
        ],
        0,
        [
          ['Benar! 北[きた] berarti utara.', 'Correct! 北[きた] means north.'],
          ['Selatan adalah 南[みなみ].', 'South is 南[みなみ].'],
          ['Dalam adalah 中[なか].', 'Inside is 中[なか].'],
          ['Luar adalah 外[そと].', 'Outside is 外[そと].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang angin dingin dari utara berikut.', 'Complete this sentence about cold winter winds from the north.'],
        '冬[ふゆ]になると、（　）から冷[つめ]たい風[かぜ]が吹[ふ]いてきます。',
        [
          ['北[きた]', '北[きた]'],
          ['南[みなみ]', '南[みなみ]'],
          ['隣[となり]', '隣[となり]'],
          ['前[まえ]', '前[まえ]'],
        ],
        0,
        [
          ['Tepat! Angin musim dingin yang dingin datang dari 北 (utara).', 'Correct! Cold winter winds blow from the 北 (north).'],
          ['南 berarti selatan.', '南 means south.'],
          ['隣 berarti sebelah.', '隣 means next to.'],
          ['前 berarti depan.', '前 means front.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
];
