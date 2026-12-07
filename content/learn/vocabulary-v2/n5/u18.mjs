// JLPT N5 Unit 18 — Cuaca dan perbandingan (Weather and Comparisons)
// Single-source bilingual authored module (40 items: V681–V720).
import { bilingualQ } from '../bilingual-unit.mjs';

export default [
  {
    id: 'V681',
    meaning: ['musim', 'season'],
    usage: [
      'Menyebut empat musim (春, 夏, 秋, 冬) atau masa tertentu dalam setahun (季節の料理 = hidangan musiman).',
      'Refers to the four seasons (春, 夏, 秋, 冬) or a particular time of year (季節の料理 = seasonal dishes).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '好[す]きな季節[きせつ]', translation: ['musim favorit', 'favorite season'] },
        { ja: '季節[きせつ]の果物[くだもの]', translation: ['buah musiman', 'seasonal fruit'] },
      ],
      kanjiLinks: [
        { character: '季', meaning: ['musim', 'season'] },
        { character: '節', meaning: ['ruas; pergantian musim', 'node; season'] },
      ],
    },
    examples: [
      {
        context: ['Obrolan ringan', 'Small talk'],
        ja: '日本[にほん]には春[はる]・夏[なつ]・秋[あき]・冬[ふゆ]の四[よっ]つの季節[きせつ]があります。',
        translation: ['Di Jepang ada empat musim: semi, panas, gugur, dan dingin.', 'Japan has four seasons: spring, summer, autumn, and winter.'],
      },
      {
        context: ['Menanyakan preferensi', 'Asking preferences'],
        ja: '一年[いちねん]の中[なか]で、どの季節[きせつ]が一番[いちばん]好[す]きですか。',
        translation: ['Dalam satu tahun, musim mana yang paling Anda sukai?', 'Out of the whole year, which season do you like best?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 季節[きせつ].', 'Choose the right meaning for 季節[きせつ].'],
        '季節[きせつ]',
        [
          ['musim', 'season'],
          ['cuaca cerah', 'sunny weather'],
          ['matahari', 'sun'],
          ['angin', 'wind'],
        ],
        0,
        [
          ['Benar! 季節[きせつ] berarti musim.', 'Correct! 季節[きせつ] means season.'],
          ['Cuaca cerah adalah 晴[は]れ.', 'Sunny weather is 晴[は]れ.'],
          ['Matahari adalah 太陽[たいよう].', 'Sun is 太陽[たいよう].'],
          ['Angin adalah 風[かぜ].', 'Wind is 風[かぜ].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang pergantian cuaca berikut.', 'Complete this sentence about changing times of the year.'],
        '桜[さくら]が咲[さ]く（　）になると、公園[こうえん]がにぎやかになります。',
        [
          ['季節[きせつ]', '季節[きせつ]'],
          ['太陽[たいよう]', '太陽[たいよう]'],
          ['雲[くも]', '雲[くも]'],
          ['星[ほし]', '星[ほし]'],
        ],
        0,
        [
          ['Tepat! 桜が咲く季節 berarti musim mekarnya bunga sakura.', 'Correct! 桜が咲く季節 means the season when cherry blossoms bloom.'],
          ['太陽 berarti matahari.', '太陽 means sun.'],
          ['雲 berarti awan.', '雲 means cloud.'],
          ['星 berarti bintang.', '星 means star.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V682',
    meaning: ['musim semi', 'spring'],
    usage: [
      'Musim sekitar Maret–Mei di Jepang, identik dengan bunga sakura, udara hangat (暖かい), dan tahun ajaran baru (春休み = libur musim semi).',
      'Springtime (roughly March–May in Japan), associated with cherry blossoms, warm weather (暖かい), and the new school year (春休み = spring break).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '春休[はるやす]み', translation: ['libur musim semi', 'spring break'] },
        { ja: '春[はる]の風[かぜ]', translation: ['angin musim semi', 'spring breeze'] },
      ],
      kanjiLinks: [{ character: '春', meaning: ['musim semi', 'spring'] }],
    },
    examples: [
      {
        context: ['Bulan April di Jepang', 'April in Japan'],
        ja: '春[はる]になると、あたたかくなって桜[さくら]が咲[さ]きます。',
        translation: ['Ketika musim semi tiba, udara menjadi hangat dan sakura mekar.', 'When spring comes, it gets warm and the cherry blossoms bloom.'],
      },
      {
        context: ['Rencana liburan', 'Holiday plans'],
        ja: '春[はる]は旅行[りょこう]にちょうどいい季節[きせつ]ですね。',
        translation: ['Musim semi adalah musim yang pas untuk bepergian ya.', 'Spring is just the right season for traveling.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 春[はる].', 'Choose the right meaning for 春[はる].'],
        '春[はる]',
        [
          ['musim semi', 'spring'],
          ['musim panas', 'summer'],
          ['musim gugur', 'autumn'],
          ['musim dingin', 'winter'],
        ],
        0,
        [
          ['Benar! 春[はる] berarti musim semi.', 'Correct! 春[はる] means spring.'],
          ['Musim panas adalah 夏[なつ].', 'Summer is 夏[なつ].'],
          ['Musim gugur adalah 秋[あき].', 'Autumn is 秋[あき].'],
          ['Musim dingin adalah 冬[ふゆ].', 'Winter is 冬[ふゆ].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang awal tahun ajaran di Jepang.', 'Complete this sentence about the start of the Japanese school year.'],
        '日本[にほん]の学校[がっこう]は、（　）の四月[しがつ]に新[あたら]しい学年[がくねん]が始[はじ]まります。',
        [
          ['春[はる]', '春[はる]'],
          ['夏[なつ]', '夏[なつ]'],
          ['秋[あき]', '秋[あき]'],
          ['冬[ふゆ]', '冬[ふゆ]'],
        ],
        0,
        [
          ['Tepat! Bulan April di Jepang termasuk musim semi (春).', 'Correct! April in Japan falls in spring (春).'],
          ['夏 adalah musim panas (Juni–Agustus).', '夏 is summer (June–August).'],
          ['秋 adalah musim gugur (September–November).', '秋 is autumn (September–November).'],
          ['冬 adalah musim dingin (Desember–Februari).', '冬 is winter (December–February).'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V683',
    meaning: ['musim panas', 'summer'],
    usage: [
      'Musim sekitar Juni–Agustus yang panas dan lembap di Jepang. Membentuk banyak kata majemuk seperti 夏休み (libur musim panas) dan 夏祭り (festival musim panas).',
      'The hot, humid season (roughly June–August in Japan). Forms common compounds like 夏休み (summer vacation) and 夏祭り (summer festival).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '夏休[なつやす]み', translation: ['libur musim panas', 'summer vacation'] },
        { ja: '夏[なつ]の海[うみ]', translation: ['laut saat musim panas', 'the sea in summer'] },
      ],
      kanjiLinks: [{ character: '夏', meaning: ['musim panas', 'summer'] }],
    },
    examples: [
      {
        context: ['Cuaca bulan Agustus', 'August weather'],
        ja: '日本[にほん]の夏[なつ]はむし暑[あつ]いので、水分[すいぶん]をよくとります。',
        translation: ['Musim panas di Jepang panas dan lembap, jadi saya banyak minum air.', 'Japanese summers are hot and humid, so I stay well hydrated.'],
      },
      {
        context: ['Rencana bulan Juli', 'July plans'],
        ja: '今年[ことし]の夏[なつ]は友達[ともだち]と沖縄[おきなわ]の海[うみ]へ行[い]きたいです。',
        translation: ['Musim panas tahun ini saya ingin pergi ke pantai Okinawa bersama teman.', 'This summer I want to go to the beach in Okinawa with friends.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 夏[なつ].', 'Choose the right meaning for 夏[なつ].'],
        '夏[なつ]',
        [
          ['musim panas', 'summer'],
          ['musim dingin', 'winter'],
          ['musim semi', 'spring'],
          ['musim gugur', 'autumn'],
        ],
        0,
        [
          ['Benar! 夏[なつ] berarti musim panas.', 'Correct! 夏[なつ] means summer.'],
          ['Musim dingin adalah 冬[ふゆ].', 'Winter is 冬[ふゆ].'],
          ['Musim semi adalah 春[はる].', 'Spring is 春[はる].'],
          ['Musim gugur adalah 秋[あき].', 'Autumn is 秋[あき].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih musim yang tepat untuk kalimat tentang kembang api dan semangka.', 'Choose the season that fits fireworks and watermelon.'],
        '（　）の夜[よる]に、みんなで花火[はなび]を見[み]に行[い]きました。',
        [
          ['夏[なつ]', '夏[なつ]'],
          ['冬[ふゆ]', '冬[ふゆ]'],
          ['曇[くも]り', '曇[くも]り'],
          ['雪[ゆき]', '雪[ゆき]'],
        ],
        0,
        [
          ['Tepat! Festival kembang api (花火) sangat khas dengan malam musim panas (夏の夜).', 'Correct! Fireworks festivals are a hallmark of summer nights (夏の夜).'],
          ['冬 berarti musim dingin.', '冬 means winter.'],
          ['曇り berarti cuaca berawan.', '曇り means cloudy weather.'],
          ['雪 berarti salju.', '雪 means snow.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V684',
    meaning: ['musim gugur', 'autumn; fall'],
    usage: [
      'Musim sekitar September–November yang sejuk (涼しい), terkenal dengan daun merah musim gugur (紅葉 こうよう) dan panen buah.',
      'The cool season (roughly September–November), famous for autumn foliage (紅葉 こうよう) and seasonal harvests.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '秋[あき]の空[そら]', translation: ['langit musim gugur', 'autumn sky'] },
        { ja: '涼[すず]しい秋[あき]', translation: ['musim gugur yang sejuk', 'cool autumn'] },
      ],
      kanjiLinks: [{ character: '秋', meaning: ['musim gugur', 'autumn'] }],
    },
    examples: [
      {
        context: ['Pemandangan Oktober', 'October scenery'],
        ja: '秋[あき]になると、山[やま]の木[き]が赤[あか]や黄色[きいろ]に変[か]わります。',
        translation: ['Saat musim gugur tiba, pepohonan di gunung berubah menjadi merah dan kuning.', 'When autumn arrives, the trees in the mountains turn red and yellow.'],
      },
      {
        context: ['Cuaca nyaman', 'Comfortable weather'],
        ja: '暑[あつ]い夏[なつ]より、涼[すず]しい秋[あき]の方[ほう]が過[す]ごしやすいです。',
        translation: ['Dibanding musim panas yang terik, musim gugur yang sejuk lebih nyaman dijalani.', 'Cool autumn is easier to spend time in than hot summer.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 秋[あき].', 'Choose the right meaning for 秋[あき].'],
        '秋[あき]',
        [
          ['musim gugur', 'autumn; fall'],
          ['musim semi', 'spring'],
          ['musim panas', 'summer'],
          ['musim dingin', 'winter'],
        ],
        0,
        [
          ['Benar! 秋[あき] berarti musim gugur.', 'Correct! 秋[あき] means autumn or fall.'],
          ['Musim semi adalah 春[はる].', 'Spring is 春[はる].'],
          ['Musim panas adalah 夏[なつ].', 'Summer is 夏[なつ].'],
          ['Musim dingin adalah 冬[ふゆ].', 'Winter is 冬[ふゆ].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang udara sejuk setelah musim panas.', 'Complete this sentence about cool breezes after summer.'],
        '九月[くがつ]の終[お]わりから少[すこ]しずつ涼[すず]しくなって、（　）を感[かん]じます。',
        [
          ['秋[あき]', '秋[あき]'],
          ['春[はる]', '春[はる]'],
          ['雨[あめ]', '雨[あめ]'],
          ['星[ほし]', '星[ほし]'],
        ],
        0,
        [
          ['Tepat! Akhir September yang mulai sejuk menandai datangnya 秋 (musim gugur).', 'Correct! Cool weather in late September signals 秋 (autumn).'],
          ['春 adalah musim semi.', '春 is spring.'],
          ['雨 berarti hujan.', '雨 means rain.'],
          ['星 berarti bintang.', '星 means star.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V685',
    meaning: ['musim dingin', 'winter'],
    usage: [
      'Musim sekitar Desember–Februari yang dingin (寒い) dan bersalju di banyak wilayah Jepang (冬休み = libur musim dingin).',
      'The cold season (roughly December–February) with snow in many parts of Japan (冬休み = winter vacation).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '冬休[ふゆやす]み', translation: ['libur musim dingin', 'winter break'] },
        { ja: '冬[ふゆ]のコート', translation: ['mantel musim dingin', 'winter coat'] },
      ],
      kanjiLinks: [{ character: '冬', meaning: ['musim dingin', 'winter'] }],
    },
    examples: [
      {
        context: ['Cuaca di Hokkaido', 'Weather in Hokkaido'],
        ja: '北海道[ほっかいどう]の冬[ふゆ]はとても寒[さむ]くて、毎日[まいにち]雪[ゆき]が降[ふ]ります。',
        translation: ['Musim dingin di Hokkaido sangat dingin dan salju turun setiap hari.', 'Winter in Hokkaido is very cold, and it snows every day.'],
      },
      {
        context: ['Berbelanja pakaian', 'Clothes shopping'],
        ja: 'もうすぐ冬[ふゆ]なので、あたたかいセーターを買[か]いました。',
        translation: ['Karena sebentar lagi musim dingin, saya membeli sweter yang hangat.', 'Winter is coming soon, so I bought a warm sweater.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 冬[ふゆ].', 'Choose the right meaning for 冬[ふゆ].'],
        '冬[ふゆ]',
        [
          ['musim dingin', 'winter'],
          ['musim semi', 'spring'],
          ['musim gugur', 'autumn'],
          ['musim panas', 'summer'],
        ],
        0,
        [
          ['Benar! 冬[ふゆ] berarti musim dingin.', 'Correct! 冬[ふゆ] means winter.'],
          ['Musim semi adalah 春[はる].', 'Spring is 春[はる].'],
          ['Musim gugur adalah 秋[あき].', 'Autumn is 秋[あき].'],
          ['Musim panas adalah 夏[なつ].', 'Summer is 夏[なつ].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang hari yang cepat gelap pada bulan Desember.', 'Complete this sentence about short daylight hours in December.'],
        '（　）は夕方[ゆうがた]の五時[ごじ]にはもう暗[くら]くなります。',
        [
          ['冬[ふゆ]', '冬[ふゆ]'],
          ['夏[なつ]', '夏[なつ]'],
          ['晴[は]れ', '晴[は]れ'],
          ['風[かぜ]', '風[かぜ]'],
        ],
        0,
        [
          ['Benar! Pada 冬 (musim dingin), langit sudah gelap pukul 5 sore.', 'Correct! In 冬 (winter), it is already dark by 5 p.m.'],
          ['Pada 夏 (musim panas), pukul 5 sore masih sangat terang.', 'In 夏 (summer), 5 p.m. is still very bright.'],
          ['晴れ berarti cerah.', '晴れ means sunny weather.'],
          ['風 berarti angin.', '風 means wind.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V686',
    meaning: ['cuaca cerah', 'clear sky; sunny weather'],
    usage: [
      'Kata benda untuk kondisi langit cerah tanpa hujan (bentuk kata kerjanya 晴れる "menjadi cerah"). Sangat sering muncul di prakiraan cuaca: 晴れ時々曇り (cerah kadang berawan).',
      'Noun for clear, sunny weather (verb form 晴れる "to clear up"). Constantly heard in weather forecasts: 晴れ時々曇り (sunny with occasional clouds).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '晴[は]れの日[ひ]', translation: ['hari yang cerah', 'a sunny day'] },
        { ja: '晴[は]れ時々[ときどき]曇[くも]り', translation: ['cerah kadang berawan', 'sunny, occasionally cloudy'] },
      ],
      kanjiLinks: [{ character: '晴', meaning: ['cerah', 'clear up; sunny'] }],
    },
    examples: [
      {
        context: ['Prakiraan cuaca', 'Weather forecast'],
        ja: '天気予報[てんきよほう]によると、明日[あした]は一日中[いちにちじゅう]晴[は]れだそうです。',
        translation: ['Menurut prakiraan cuaca, besok kabarnya cerah sepanjang hari.', 'According to the forecast, tomorrow is supposed to be sunny all day.'],
      },
      {
        context: ['Rencana piknik', 'Picnic plan'],
        ja: '晴[は]れの日[ひ]には、公園[こうえん]でランチを食[た]べるのが気持[きも]ちいいです。',
        translation: ['Di hari yang cerah, makan siang di taman terasa sangat menyenangkan.', 'On sunny days, having lunch in the park feels great.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 晴[は]れ.', 'Choose the right meaning for 晴[は]れ.'],
        '晴[は]れ',
        [
          ['cuaca cerah', 'sunny weather; clear sky'],
          ['cuaca berawan', 'cloudy weather'],
          ['hujan', 'rain'],
          ['salju', 'snow'],
        ],
        0,
        [
          ['Benar! 晴[は]れ berarti cuaca cerah.', 'Correct! 晴[は]れ means sunny weather or clear sky.'],
          ['Cuaca berawan adalah 曇[くも]り.', 'Cloudy weather is 曇[くも]り.'],
          ['Hujan adalah 雨[あめ].', 'Rain is 雨[あめ].'],
          ['Salju adalah 雪[ゆき].', 'Snow is 雪[ゆき].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang menjemur cucian saat langit bersih.', 'Complete this sentence about hanging laundry out in clear weather.'],
        '今日[きょう]はきれいな（　）なので、洗濯物[せんたくもの]がすぐ乾[かわ]きますね。',
        [
          ['晴[は]れ', '晴[は]れ'],
          ['雨[あめ]', '雨[あめ]'],
          ['雪[ゆき]', '雪[ゆき]'],
          ['冬[ふゆ]', '冬[ふゆ]'],
        ],
        0,
        [
          ['Benar! Cucian cepat kering saat cuaca 晴れ (cerah).', 'Correct! Laundry dries quickly in 晴れ (sunny weather).'],
          ['雨 berarti hujan.', '雨 means rain.'],
          ['雪 berarti salju.', '雪 means snow.'],
          ['冬 berarti musim dingin.', '冬 means winter.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V687',
    meaning: ['cuaca berawan; mendung', 'cloudy weather'],
    usage: [
      'Kata benda untuk kondisi langit tertutup awan (dari kata kerja 曇る "menjadi mendung"). Berbeda dari 雲 (くも = awan sebagai bendanya).',
      'Noun for overcast or cloudy weather (from the verb 曇る "to become cloudy"). Distinct from 雲 (くも = cloud itself).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '曇[くも]りの日[ひ]', translation: ['hari yang mendung', 'a cloudy day'] },
        { ja: '曇[くも]りのち雨[あめ]', translation: ['berawan lalu hujan', 'cloudy, later rain'] },
      ],
      kanjiLinks: [{ character: '曇', meaning: ['mendung; berawan', 'cloudy'] }],
    },
    examples: [
      {
        context: ['Melihat ke luar jendela', 'Looking out the window'],
        ja: '今朝[けさ]は曇[くも]りですが、午後[ごご]から晴[は]れるそうです。',
        translation: ['Pagi ini berawan, tetapi kabarnya mulai siang akan cerah.', 'It is cloudy this morning, but it is supposed to clear up in the afternoon.'],
      },
      {
        context: ['Prakiraan televisi', 'TV forecast'],
        ja: '東京[とうきょう]の明日[あした]の天気[てんき]は、曇[くも]りのち雨[あめ]です。',
        translation: ['Cuaca Tokyo besok berawan lalu hujan.', 'Tomorrow’s weather in Tokyo is cloudy with rain later.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 曇[くも]り.', 'Choose the right meaning for 曇[くも]り.'],
        '曇[くも]り',
        [
          ['cuaca berawan; mendung', 'cloudy weather'],
          ['cuaca cerah', 'sunny weather'],
          ['angin kencang', 'strong wind'],
          ['salju', 'snow'],
        ],
        0,
        [
          ['Benar! 曇[くも]り berarti cuaca berawan atau mendung.', 'Correct! 曇[くも]り means cloudy weather.'],
          ['Cuaca cerah adalah 晴[は]れ.', 'Sunny weather is 晴[は]れ.'],
          ['Angin kencang adalah 強[つよ]い風[かぜ].', 'Strong wind is 強[つよ]い風[かぜ].'],
          ['Salju adalah 雪[ゆき].', 'Snow is 雪[ゆき].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang hari tanpa terik matahari maupun hujan.', 'Complete this sentence about an overcast day with no rain yet.'],
        '雨[あめ]はまだ降[ふ]っていませんが、空[そら]は朝からずっと（　）です。',
        [
          ['曇[くも]り', '曇[くも]り'],
          ['晴[は]れ', '晴[は]れ'],
          ['太陽[たいよう]', '太陽[たいよう]'],
          ['星[ほし]', '星[ほし]'],
        ],
        0,
        [
          ['Tepat! Belum hujan tapi langit mendung sejak pagi disebut 曇り.', 'Correct! Overcast skies without rain yet are described as 曇り.'],
          ['晴れ berarti cerah.', '晴れ means sunny.'],
          ['太陽 berarti matahari.', '太陽 means sun.'],
          ['星 berarti bintang.', '星 means star.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V688',
    meaning: ['hujan', 'rain'],
    usage: [
      'Kata benda untuk hujan; berpasangan tetap dengan kata kerja 降る (雨が降る = turun hujan) dan やむ (雨がやむ = hujan reda). Perhatikan aksen atamadaka あ↓め agar tidak tertukar dengan 飴 (あめ "permen", heiban).',
      'Noun for rain; pairs with 降る (雨が降る = it rains) and やむ (雨がやむ = the rain stops). Watch the atamadaka pitch あ↓め so it is not confused with 飴 (あめ "candy", heiban).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '雨[あめ]が降[ふ]る', translation: ['turun hujan', 'to rain'] },
        { ja: '雨[あめ]がやむ', translation: ['hujan reda', 'the rain stops'] },
      ],
      trap: {
        wrong: 'あめ (heiban datar untuk hujan)',
        right: 'あ↓め (nada turun setelah あ)',
        note: [
          'Dalam aksen Tokyo, 雨 (hujan) bernada tinggi-rendah あ↓め, sedangkan 飴 (permen) bernada rendah-tinggi datar あめ.',
          'In Tokyo pitch accent, 雨 (rain) falls after the first mora (あ↓め), whereas 飴 (candy) is flat heiban (あめ).',
        ],
      },
      kanjiLinks: [{ character: '雨', meaning: ['hujan', 'rain'] }],
    },
    examples: [
      {
        context: ['Sebelum keluar rumah', 'Before leaving home'],
        ja: '外[そと]は雨[あめ]が降[ふ]っていますから、傘[かさ]を持[も]って行[い]きましょう。',
        translation: ['Di luar sedang turun hujan, jadi mari bawa payung.', 'It is raining outside, so let us take umbrellas.'],
      },
      {
        context: ['Menunggu di kafe', 'Waiting at a café'],
        ja: '強[つよ]い雨[あめ]がやっとやんで、明[あか]るくなってきました。',
        translation: ['Hujan deras akhirnya reda dan langit mulai terang.', 'The heavy rain finally stopped and it is getting bright.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 雨[あめ].', 'Choose the right meaning for 雨[あめ].'],
        '雨[あめ]',
        [
          ['hujan', 'rain'],
          ['salju', 'snow'],
          ['awan', 'cloud'],
          ['angin', 'wind'],
        ],
        0,
        [
          ['Benar! 雨[あめ] berarti hujan.', 'Correct! 雨[あめ] means rain.'],
          ['Salju adalah 雪[ゆき].', 'Snow is 雪[ゆき].'],
          ['Awan adalah 雲[くも].', 'Cloud is 雲[くも].'],
          ['Angin adalah 風[かぜ].', 'Wind is 風[かぜ].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang membatalkan pertandingan di luar ruangan.', 'Complete this sentence about canceling an outdoor match.'],
        '昨日[きのう]はひどい（　）だったので、サッカーの試合[しあい]は中止[ちゅうし]になりました。',
        [
          ['雨[あめ]', '雨[あめ]'],
          ['晴[は]れ', '晴[は]れ'],
          ['月[つき]', '月[つき]'],
          ['春[はる]', '春[はる]'],
        ],
        0,
        [
          ['Tepat! ひどい雨 berarti hujan yang sangat deras.', 'Correct! ひどい雨 means heavy/terrible rain.'],
          ['晴れ berarti cerah.', '晴れ means sunny.'],
          ['月 berarti bulan.', '月 means moon.'],
          ['春 berarti musim semi.', '春 means spring.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V689',
    meaning: ['salju', 'snow'],
    usage: [
      'Berpasangan dengan kata kerja 降る (雪が降る = turun salju) dan 積もる (雪が積もる = salju menumpuk).',
      'Pairs with 降る (雪が降る = it snows) and 積もる (雪が積もる = snow piles up).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '雪[ゆき]が降[ふ]る', translation: ['turun salju', 'to snow'] },
        { ja: '白[しろ]い雪[ゆき]', translation: ['salju putih', 'white snow'] },
      ],
      kanjiLinks: [{ character: '雪', meaning: ['salju', 'snow'] }],
    },
    examples: [
      {
        context: ['Pagi musim dingin', 'Winter morning'],
        ja: '朝[あさ]起[お]きたら、庭[にわ]に白[しろ]い雪[ゆき]が積[つ]もっていました。',
        translation: ['Ketika bangun pagi, salju putih sudah menumpuk di halaman.', 'When I woke up this morning, white snow had piled up in the yard.'],
      },
      {
        context: ['Pengalaman pertama di Jepang', 'First winter in Japan'],
        ja: '生[う]まれて初[はじ]めて本物[ほんもの]の雪[ゆき]を見[み]て、とても感動[かんどう]しました。',
        translation: ['Saya sangat terkesan melihat salju asli untuk pertama kalinya seumur hidup.', 'Seeing real snow for the very first time in my life moved me deeply.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 雪[ゆき].', 'Choose the right meaning for 雪[ゆき].'],
        '雪[ゆき]',
        [
          ['salju', 'snow'],
          ['hujan', 'rain'],
          ['awan', 'cloud'],
          ['bintang', 'star'],
        ],
        0,
        [
          ['Benar! 雪[ゆき] berarti salju.', 'Correct! 雪[ゆき] means snow.'],
          ['Hujan adalah 雨[あめ].', 'Rain is 雨[あめ].'],
          ['Awan adalah 雲[くも].', 'Cloud is 雲[くも].'],
          ['Bintang adalah 星[ほし].', 'Star is 星[ほし].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang kereta yang terlambat di musim dingin.', 'Complete this sentence about train delays in winter.'],
        'きのうの夜[よる]から大[おお]きな（　）が降[ふ]って、電車[でんしゃ]が遅[おく]れています。',
        [
          ['雪[ゆき]', '雪[ゆき]'],
          ['太陽[たいよう]', '太陽[たいよう]'],
          ['季節[きせつ]', '季節[きせつ]'],
          ['茶色[ちゃいろ]', '茶色[ちゃいろ]'],
        ],
        0,
        [
          ['Tepat! Kata kerja 降る (turun dari langit) berpasangan dengan 雪 (atau 雨).', 'Correct! The verb 降る (to fall from the sky) pairs with 雪 (snow) or 雨 (rain).'],
          ['太陽 berarti matahari.', '太陽 means sun.'],
          ['季節 berarti musim.', '季節 means season.'],
          ['茶色 berarti warna cokelat.', '茶色 means brown.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V690',
    meaning: ['angin', 'wind; breeze'],
    usage: [
      'Berpasangan dengan kata kerja 吹く (風が吹く = angin bertiup). Hati-hati: bunyinya sama persis dengan 風邪 (かぜ = masuk angin/pilek), bedakan dari kanji dan konteksnya.',
      'Pairs with 吹く (風が吹く = the wind blows). Watch out: it sounds identical to 風邪 (かぜ = a cold), so distinguish them by kanji and context.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '風[かぜ]が吹[ふ]く', translation: ['angin bertiup', 'the wind blows'] },
        { ja: '強[つよ]い風[かぜ]', translation: ['angin kencang', 'strong wind'] },
      ],
      kanjiLinks: [{ character: '風', meaning: ['angin; gaya', 'wind; style'] }],
    },
    examples: [
      {
        context: ['Cuaca berangin', 'Windy day'],
        ja: '今日[きょう]は風[かぜ]が強[つよ]いので、帽子[ぼうし]が飛[と]ばされそうです。',
        translation: ['Hari ini anginnya kencang, sampai topi rasanya mau terbang.', 'The wind is strong today, so my hat feels like it might blow away.'],
      },
      {
        context: ['Sore di pantai', 'Evening by the sea'],
        ja: '海[うみ]から涼[すず]しい風[かぜ]が吹[ふ]いてきて、とても気持[きも]ちいいです。',
        translation: ['Angin sejuk bertiup dari laut dan terasa sangat nyaman.', 'A cool breeze is blowing in from the sea and it feels wonderful.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 風[かぜ].', 'Choose the right meaning for 風[かぜ].'],
        '風[かぜ]',
        [
          ['angin', 'wind'],
          ['awan', 'cloud'],
          ['hujan', 'rain'],
          ['matahari', 'sun'],
        ],
        0,
        [
          ['Benar! 風[かぜ] berarti angin.', 'Correct! 風[かぜ] means wind.'],
          ['Awan adalah 雲[くも].', 'Cloud is 雲[くも].'],
          ['Hujan adalah 雨[あめ].', 'Rain is 雨[あめ].'],
          ['Matahari adalah 太陽[たいよう].', 'Sun is 太陽[たいよう].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat saat daun berguguran tertiup udara.', 'Complete this sentence about leaves fluttering in the air.'],
        '窓[まど]を開[あ]けると、気持[きも]ちのいい（　）が部屋[へや]に入[はい]ってきます。',
        [
          ['風[かぜ]', '風[かぜ]'],
          ['月[つき]', '月[つき]'],
          ['星[ほし]', '星[ほし]'],
          ['冬[ふゆ]', '冬[ふゆ]'],
        ],
        0,
        [
          ['Benar! 気持ちのいい風 berarti angin sepoi-sepoi yang segar.', 'Correct! 気持ちのいい風 means a pleasant breeze.'],
          ['月 berarti bulan.', '月 means moon.'],
          ['星 berarti bintang.', '星 means star.'],
          ['冬 berarti musim dingin.', '冬 means winter.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V691',
    meaning: ['awan', 'cloud'],
    usage: [
      'Awan di langit (白い雲 = awan putih, 黒い雲 = awan gelap/mendung). Jangan tertukar dengan 曇り (くもり = cuaca berawan).',
      'Clouds in the sky (白い雲 = white clouds, 黒い雲 = dark clouds). Do not confuse with 曇り (くもり = cloudy weather).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '白[しろ]い雲[くも]', translation: ['awan putih', 'white cloud'] },
        { ja: '雲[くも]が一[ひと]つもない', translation: ['tidak ada awan sedikit pun', 'not a single cloud in the sky'] },
      ],
      kanjiLinks: [{ character: '雲', meaning: ['awan', 'cloud'] }],
    },
    examples: [
      {
        context: ['Melihat langit', 'Looking at the sky'],
        ja: '青[あお]い空[そら]に白[しろ]い雲[くも]がゆっくり動[うご]いています。',
        translation: ['Di langit biru, awan putih bergerak perlahan.', 'White clouds are drifting slowly across the blue sky.'],
      },
      {
        context: ['Tanda akan hujan', 'Sign of incoming rain'],
        ja: '黒[くろ]い雲[くも]が出[で]てきましたよ。もうすぐ雨[あめ]が降[ふ]りそうです。',
        translation: ['Awan hitam mulai muncul lho. Sepertinya sebentar lagi hujan.', 'Dark clouds have appeared. It looks like it will rain soon.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 雲[くも].', 'Choose the right meaning for 雲[くも].'],
        '雲[くも]',
        [
          ['awan', 'cloud'],
          ['angin', 'wind'],
          ['bintang', 'star'],
          ['bulan', 'moon'],
        ],
        0,
        [
          ['Benar! 雲[くも] berarti awan.', 'Correct! 雲[くも] means cloud.'],
          ['Angin adalah 風[かぜ].', 'Wind is 風[かぜ].'],
          ['Bintang adalah 星[ほし].', 'Star is 星[ほし].'],
          ['Bulan adalah 月[つき].', 'Moon is 月[つき].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang melihat puncak Gunung Fuji.', 'Complete this sentence about seeing Mount Fuji’s peak.'],
        '今日[きょう]は富士山[ふじさん]の上[うえ]に（　）がかかっていて、頂上[ちょうじょう]が見[み]えません。',
        [
          ['雲[くも]', '雲[くも]'],
          ['緑[みどり]', '緑[みどり]'],
          ['茶色[ちゃいろ]', '茶色[ちゃいろ]'],
          ['秋[あき]', '秋[あき]'],
        ],
        0,
        [
          ['Tepat! 雲がかかっている berarti tertutup awan.', 'Correct! 雲がかかっている means covered in clouds.'],
          ['緑 berarti hijau.', '緑 means green.'],
          ['茶色 berarti cokelat.', '茶色 means brown.'],
          ['秋 berarti musim gugur.', '秋 means autumn.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V692',
    meaning: ['matahari', 'sun'],
    usage: [
      'Menyebut benda langit matahari (太陽が昇る = matahari terbit; 太陽の光 = cahaya matahari).',
      'Refers to the sun as a celestial body (太陽が昇る = the sun rises; 太陽の光 = sunlight).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '太陽[たいよう]の光[ひかり]', translation: ['cahaya matahari', 'sunlight'] },
        { ja: '太陽[たいよう]が出[で]る', translation: ['matahari muncul', 'the sun comes out'] },
      ],
      kanjiLinks: [
        { character: '太', meaning: ['besar; agung', 'big; thick'] },
        { character: '陽', meaning: ['sinar matahari; sisi terang', 'sunshine; yang'] },
      ],
    },
    examples: [
      {
        context: ['Setelah hujan', 'After the rain'],
        ja: '雲[くも]がなくなって、明[あか]るい太陽[たいよう]が出[で]てきました。',
        translation: ['Awan menghilang dan matahari yang terang mulai muncul.', 'The clouds cleared away and the bright sun came out.'],
      },
      {
        context: ['Menanam bunga', 'Growing plants'],
        ja: '植物[しょくぶつ]が元気[げんき]に育[そだ]つには、水[みず]と太陽[たいよう]の光[ひかり]が必要[ひつよう]です。',
        translation: ['Agar tanaman tumbuh subur, diperlukan air dan cahaya matahari.', 'For plants to grow well, water and sunlight are necessary.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 太陽[たいよう].', 'Choose the right meaning for 太陽[たいよう].'],
        '太陽[たいよう]',
        [
          ['matahari', 'sun'],
          ['bulan', 'moon'],
          ['bintang', 'star'],
          ['awan', 'cloud'],
        ],
        0,
        [
          ['Benar! 太陽[たいよう] berarti matahari.', 'Correct! 太陽[たいよう] means sun.'],
          ['Bulan adalah 月[つき].', 'Moon is 月[つき].'],
          ['Bintang adalah 星[ほし].', 'Star is 星[ほし].'],
          ['Awan adalah 雲[くも].', 'Cloud is 雲[くも].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang arah terbitnya matahari.', 'Complete this sentence about where the sun rises.'],
        '（　）は毎朝[まいあさ]東[ひがし]から昇[のぼ]って、西[にし]へ沈[しず]みます。',
        [
          ['太陽[たいよう]', '太陽[たいよう]'],
          ['雪[ゆき]', '雪[ゆき]'],
          ['雨[あめ]', '雨[あめ]'],
          ['風[かぜ]', '風[かぜ]'],
        ],
        0,
        [
          ['Tepat! 太陽 (matahari) terbit di timur dan terbenam di barat.', 'Correct! The 太陽 (sun) rises in the east and sets in the west.'],
          ['雪 berarti salju.', '雪 means snow.'],
          ['雨 berarti hujan.', '雨 means rain.'],
          ['風 berarti angin.', '風 means wind.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V693',
    meaning: ['bulan (di langit)', 'moon'],
    usage: [
      'Ketika berdiri sendiri dengan bacaan つき, 月 berarti bulan di langit (満月 = bulan purnama). Catatan: dalam nama bulan kalender dibaca がつ (四月) dan untuk menghitung durasi bulan dibaca げつ (一か月).',
      'Standing alone as つき, 月 means the moon in the sky. Note: in calendar month names it is read がつ (四月) and in month counters げつ (一か月).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: 'きれいな月[つき]', translation: ['bulan yang indah', 'a beautiful moon'] },
        { ja: '月[つき]が出[で]る', translation: ['bulan terbit / muncul', 'the moon comes out'] },
      ],
      trap: {
        wrong: 'Mengira 月 selalu berarti "bulan kalender" (month)',
        right: '月 (つき) = bulan di langit (moon); 〜月 (がつ) = nama bulan kalender',
        note: [
          'Saat berdiri sendiri dibaca つき, arti utamanya adalah bulan di langit (sejajar dengan 太陽 dan 星).',
          'Standing alone as つき, its primary meaning here is the moon (paired with 太陽 and 星).',
        ],
      },
      kanjiLinks: [{ character: '月', meaning: ['bulan (langit & kalender)', 'moon; month'] }],
    },
    examples: [
      {
        context: ['Malam musim gugur', 'Autumn night'],
        ja: '今夜[こんや]は雲[くも]がなくて、丸[まる]い月[つき]がきれいに見[み]えます。',
        translation: ['Malam ini tidak ada awan, sehingga bulan bulat terlihat indah.', 'Tonight there are no clouds, and the round moon looks beautiful.'],
      },
      {
        context: ['Tradisi Jepang', 'Japanese custom'],
        ja: '秋[あき]にお団子[だんご]を食[た]べながら月[つき]を見[み]る習慣[しゅうかん]があります。',
        translation: ['Di musim gugur ada tradisi memandangi bulan sambil makan dango.', 'In autumn there is a custom of viewing the moon while eating dango.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 月[つき] dalam konteks langit malam.', 'Choose the right meaning for 月[つき] in a night-sky context.'],
        '月[つき]',
        [
          ['bulan (di langit)', 'moon'],
          ['matahari', 'sun'],
          ['bintang', 'star'],
          ['awan', 'cloud'],
        ],
        0,
        [
          ['Benar! 月[つき] berarti bulan di langit.', 'Correct! 月[つき] means the moon.'],
          ['Matahari adalah 太陽[たいよう].', 'Sun is 太陽[たいよう].'],
          ['Bintang adalah 星[ほし].', 'Star is 星[ほし].'],
          ['Awan adalah 雲[くも].', 'Cloud is 雲[くも].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang langit malam yang terang.', 'Complete this sentence about a bright night sky.'],
        '夜[よる]の空[そら]を見上[みあ]げたら、明[あか]るい（　）が光[ひか]っていました。',
        [
          ['月[つき]', '月[つき]'],
          ['太陽[たいよう]', '太陽[たいよう]'],
          ['春[はる]', '春[はる]'],
          ['晴[は]れ', '晴[は]れ'],
        ],
        0,
        [
          ['Tepat! Di langit malam (夜の空), yang bersinar terang adalah 月 (bulan).', 'Correct! Shining brightly in the night sky (夜の空) is the 月 (moon).'],
          ['太陽 (matahari) bersinar pada siang hari.', '太陽 (sun) shines during the daytime.'],
          ['春 berarti musim semi.', '春 means spring.'],
          ['晴れ berarti cuaca cerah.', '晴れ means sunny weather.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V694',
    meaning: ['bintang', 'star'],
    usage: [
      'Menyebut bintang di langit malam (星が光る = bintang bersinar) maupun peringkat bintang untuk hotel/restoran (五つ星 = bintang lima).',
      'Refers to stars in the night sky (星が光る = stars shine) as well as star ratings for hotels or restaurants (五つ星 = five-star).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '星[ほし]を見[み]る', translation: ['melihat bintang', 'to stargaze'] },
        { ja: 'きれいな星空[ほしぞら]', translation: ['langit berbintang yang indah', 'a starry sky'] },
      ],
      kanjiLinks: [{ character: '星', meaning: ['bintang', 'star'] }],
    },
    examples: [
      {
        context: ['Berkemah di gunung', 'Camping in the mountains'],
        ja: '山[やま]の上[うえ]では、町[まち]よりずっとたくさんの星[ほし]が見[み]えます。',
        translation: ['Di puncak gunung terlihat jauh lebih banyak bintang daripada di kota.', 'Up in the mountains, you can see far more stars than in the city.'],
      },
      {
        context: ['Malam musim dingin', 'Winter night'],
        ja: '冬[ふゆ]は空気[くうき]がすんでいて、星[ほし]がとてもきれいに光[ひか]ります。',
        translation: ['Saat musim dingin udaranya jernih, sehingga bintang bersinar sangat indah.', 'In winter the air is crisp, so the stars shine brilliantly.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 星[ほし].', 'Choose the right meaning for 星[ほし].'],
        '星[ほし]',
        [
          ['bintang', 'star'],
          ['bulan', 'moon'],
          ['matahari', 'sun'],
          ['salju', 'snow'],
        ],
        0,
        [
          ['Benar! 星[ほし] berarti bintang.', 'Correct! 星[ほし] means star.'],
          ['Bulan adalah 月[つき].', 'Moon is 月[つき].'],
          ['Matahari adalah 太陽[たいよう].', 'Sun is 太陽[たいよう].'],
          ['Salju adalah 雪[ゆき].', 'Snow is 雪[ゆき].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang melihat benda langit yang berkelap-kelip.', 'Complete this sentence about twinkling lights in the night sky.'],
        '暗[くら]い夜空[よぞら]に、小[ちい]さな（　）がキラキラ光[ひか]っています。',
        [
          ['星[ほし]', '星[ほし]'],
          ['雨[あめ]', '雨[あめ]'],
          ['風[かぜ]', '風[かぜ]'],
          ['曇[くも]り', '曇[くも]り'],
        ],
        0,
        [
          ['Tepat! 小さな星がキラキラ光る berarti bintang-bintang kecil berkelap-kelip.', 'Correct! 小さな星がキラキラ光る means little stars are twinkling.'],
          ['雨 berarti hujan.', '雨 means rain.'],
          ['風 berarti angin.', '風 means wind.'],
          ['曇り berarti cuaca mendung.', '曇り means cloudy weather.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V695',
    meaning: ['panas (cuaca/udara)', 'hot (weather/air)'],
    usage: [
      'Khusus untuk suhu udara, cuaca, atau ruangan (今日は暑い = hari ini panas). Untuk benda atau minuman panas saat disentuh/diminum, gunakan kanji 熱い (V699).',
      'Specifically for weather, air, or room temperature (今日は暑い = it is hot today). For objects or drinks that are hot to the touch, use the kanji 熱い (V699).',
    ],
    guide: {
      pos: 'i-adj',
      register: 'neutral',
      collocations: [
        { ja: '暑[あつ]い夏[なつ]', translation: ['musim panas yang terik', 'a hot summer'] },
        { ja: 'とても暑[あつ]い日[ひ]', translation: ['hari yang sangat panas', 'a very hot day'] },
      ],
      nuance: [
        {
          compareTerm: '熱い',
          compareReading: 'あつい',
          diff: [
            '暑い (dengan radikal 日 matahari) dipakai untuk cuaca dan suhu ruangan; 熱い dipakai untuk benda, makanan, atau air panas yang disentuh.',
            '暑い (with the sun radical 日) is for weather and ambient air; 熱い is for hot objects, food, or drinks you touch.',
          ],
        },
      ],
      kanjiLinks: [{ character: '暑', meaning: ['panas (cuaca)', 'hot weather'] }],
    },
    examples: [
      {
        context: ['Siang bulan Agustus', 'August afternoon'],
        ja: '今日[きょう]はとても暑[あつ]いので、エアコンをつけましょう。',
        translation: ['Hari ini sangat panas, jadi ayo nyalakan AC.', 'It is very hot today, so let us turn on the air conditioner.'],
      },
      {
        context: ['Membandingkan dua hari', 'Comparing two days'],
        ja: '昨日[きのう]より今日[きょう]の方[ほう]がずっと暑[あつ]いですね。',
        translation: ['Hari ini jauh lebih panas daripada kemarin ya.', 'Today is much hotter than yesterday, isn’t it?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 暑[あつ]い.', 'Choose the right meaning for 暑[あつ]い.'],
        '暑[あつ]い',
        [
          ['panas (cuaca)', 'hot (weather)'],
          ['dingin (cuaca)', 'cold (weather)'],
          ['sejuk', 'cool'],
          ['hangat', 'warm'],
        ],
        0,
        [
          ['Benar! 暑[あつ]い berarti panas untuk cuaca atau udara.', 'Correct! 暑[あつ]い means hot (for weather/air).'],
          ['Dingin (cuaca) adalah 寒[さむ]い.', 'Cold (weather) is 寒[さむ]い.'],
          ['Sejuk adalah 涼[すず]しい.', 'Cool is 涼[すず]しい.'],
          ['Hangat adalah 暖[あたた]かい.', 'Warm is 暖[あたた]かい.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih kanji yang tepat untuk menggambarkan suhu udara ruangan.', 'Choose the right kanji to describe a hot room temperature.'],
        'この部屋[へや]は少[すこ]し（　）ので、窓[まど]を開[あ]けてもいいですか。',
        [
          ['暑[あつ]い', '暑[あつ]い'],
          ['熱[あつ]い', '熱[あつ]い'],
          ['冷[つめ]たい', '冷[つめ]たい'],
          ['重[おも]い', '重[おも]い'],
        ],
        0,
        [
          ['Tepat! Suhu ruangan/udara memakai 暑い (bukan 熱い).', 'Correct! Room and air temperature uses 暑い (not 熱い).'],
          ['熱い dipakai untuk benda atau minuman panas, bukan suhu ruangan.', '熱い is used for hot objects or drinks, not room temperature.'],
          ['冷たい berarti dingin saat disentuh.', '冷たい means cold to the touch.'],
          ['重い berarti berat.', '重い means heavy.'],
        ],
        { skill: 'nuance' },
      ),
    ],
  },
  {
    id: 'V696',
    meaning: ['dingin (cuaca/udara)', 'cold (weather/air)'],
    usage: [
      'Khusus untuk suhu udara, cuaca, atau ruangan (冬は寒い = musim dingin itu dingin). Untuk air, minuman, atau benda yang dingin saat disentuh, pakai 冷たい (V700).',
      'Specifically for weather, air, or room temperature (冬は寒い = winter is cold). For cold water, drinks, or objects to the touch, use 冷たい (V700).',
    ],
    guide: {
      pos: 'i-adj',
      register: 'neutral',
      collocations: [
        { ja: '寒[さむ]い冬[ふゆ]', translation: ['musim dingin yang menusuk', 'a cold winter'] },
        { ja: '寒[さむ]い朝[あさ]', translation: ['pagi yang dingin', 'a cold morning'] },
      ],
      nuance: [
        {
          compareTerm: '冷たい',
          compareReading: 'つめたい',
          diff: [
            '寒い dipakai untuk cuaca/suhu tubuh yang kedinginan; 冷たい dipakai untuk minuman, makanan, atau benda dingin saat disentuh (dan juga sikap yang dingin).',
            '寒い is for weather and feeling chilled; 冷たい is for drinks, food, or objects cold to the touch (and also a cold attitude).',
          ],
        },
      ],
      kanjiLinks: [{ character: '寒', meaning: ['dingin (cuaca)', 'cold (weather)'] }],
    },
    examples: [
      {
        context: ['Berangkat pagi', 'Leaving in the morning'],
        ja: '今朝[けさ]はすごく寒[さむ]いので、厚[あつ]いコートを着[き]て出[で]かけました。',
        translation: ['Pagi ini sangat dingin, jadi saya berangkat memakai mantel tebal.', 'It is freezing this morning, so I went out wearing a thick coat.'],
      },
      {
        context: ['Cuaca di ruangan', 'Indoor temperature'],
        ja: 'エアコンが強[つよ]すぎて、少[すこ]し寒[さむ]くなってきました。',
        translation: ['AC-nya terlalu kencang sehingga terasa agak dingin.', 'The air conditioning is too strong and I am starting to feel chilly.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 寒[さむ]い.', 'Choose the right meaning for 寒[さむ]い.'],
        '寒[さむ]い',
        [
          ['dingin (cuaca)', 'cold (weather)'],
          ['panas (cuaca)', 'hot (weather)'],
          ['hangat', 'warm'],
          ['gelap', 'dark'],
        ],
        0,
        [
          ['Benar! 寒[さむ]い berarti dingin untuk cuaca atau udara.', 'Correct! 寒[さむ]い means cold (weather/air).'],
          ['Panas (cuaca) adalah 暑[あつ]い.', 'Hot (weather) is 暑[あつ]い.'],
          ['Hangat adalah 暖[あたた]かい.', 'Warm is 暖[あたた]かい.'],
          ['Gelap adalah 暗[くら]い.', 'Dark is 暗[くら]い.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih kata sifat yang tepat untuk malam bersalju.', 'Choose the right adjective for a snowy night.'],
        '雪[ゆき]が降[ふ]る夜[よる]は外[そと]がとても（　）ですね。',
        [
          ['寒[さむ]い', '寒[さむ]い'],
          ['冷[つめ]たい', '冷[つめ]たい'],
          ['暑[あつ]い', '暑[あつ]い'],
          ['軽[かる]い', '軽[かる]い'],
        ],
        0,
        [
          ['Benar! Cuaca luar yang dingin bersalju menggunakan 寒い.', 'Correct! Cold outdoor weather uses 寒い.'],
          ['冷たい dipakai untuk benda atau air dingin yang disentuh.', '冷たい is for cold objects or water, not general weather.'],
          ['暑い berarti panas (cuaca).', '暑い means hot weather.'],
          ['軽い berarti ringan.', '軽い means light in weight.'],
        ],
        { skill: 'nuance' },
      ),
    ],
  },
  {
    id: 'V697',
    meaning: ['hangat', 'warm'],
    usage: [
      'Menyebut cuaca, ruangan, atau pakaian yang hangat dan nyaman (暖かい春 = musim semi yang hangat). Untuk makanan/minuman hangat, kanji 温かい juga umum dipakai dengan bunyi sama persis.',
      'Describes pleasant warm weather, rooms, or clothing (暖かい春 = warm spring). For warm food or drinks, the kanji 温かい is also used with the exact same reading.',
    ],
    guide: {
      pos: 'i-adj',
      register: 'neutral',
      collocations: [
        { ja: '暖[あたた]かい日[ひ]', translation: ['hari yang hangat', 'a warm day'] },
        { ja: '暖[あたた]かい服[ふく]', translation: ['pakaian hangat', 'warm clothes'] },
      ],
      kanjiLinks: [{ character: '暖', meaning: ['hangat (cuaca/udara)', 'warmth'] }],
    },
    examples: [
      {
        context: ['Hari musim semi', 'Spring day'],
        ja: '今日[きょう]は太陽[たいよう]が出[で]ていて、とても暖[あたた]かいですね。',
        translation: ['Hari ini matahari bersinar sehingga terasa sangat hangat ya.', 'The sun is out today, so it feels really warm.'],
      },
      {
        context: ['Pulang saat hujan', 'Coming home in the rain'],
        ja: '暖[あたた]かい部屋[へや]に入[はい]って、やっとほっとしました。',
        translation: ['Begitu masuk ke ruangan yang hangat, akhirnya saya merasa lega.', 'Once I stepped into the warm room, I finally felt relieved.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 暖[あたた]かい.', 'Choose the right meaning for 暖[あたた]かい.'],
        '暖[あたた]かい',
        [
          ['hangat', 'warm'],
          ['sejuk', 'cool'],
          ['panas terik', 'hot'],
          ['sempit', 'narrow'],
        ],
        0,
        [
          ['Benar! 暖[あたた]かい berarti hangat.', 'Correct! 暖[あたた]かい means warm.'],
          ['Sejuk adalah 涼[すず]しい.', 'Cool is 涼[すず]しい.'],
          ['Panas terik adalah 暑[あつ]い.', 'Hot is 暑[あつ]い.'],
          ['Sempit adalah 狭[せま]い.', 'Narrow is 狭[せま]い.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang pergantian dari musim dingin ke semi.', 'Complete this sentence about the transition from winter to spring.'],
        '三月[さんがつ]になって、だんだん（　）なってきましたね。',
        [
          ['暖[あたた]かく', '暖[あたた]かく'],
          ['寒[さむ]く', '寒[さむ]く'],
          ['暗[くら]く', '暗[くら]く'],
          ['重[おも]く', '重[おも]く'],
        ],
        0,
        [
          ['Tepat! 暖かくなってきました berarti mulai menjadi hangat.', 'Correct! 暖かくなってきました means it has been getting warmer.'],
          ['寒く berarti menjadi dingin.', '寒く means becoming cold.'],
          ['暗く berarti menjadi gelap.', '暗く means becoming dark.'],
          ['重く berarti menjadi berat.', '重く means becoming heavy.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V698',
    meaning: ['sejuk; segar (cuaca/angin)', 'cool; refreshing (weather/breeze)'],
    usage: [
      'Menyebut udara, angin, atau ruangan yang sejuk dan menyegarkan (selalu bernuansa positif, tidak menggigil seperti 寒い).',
      'Describes pleasantly cool, refreshing air, breeze, or rooms (always positive, unlike chilly 寒い).',
    ],
    guide: {
      pos: 'i-adj',
      register: 'neutral',
      collocations: [
        { ja: '涼[すず]しい風[かぜ]', translation: ['angin yang sejuk', 'a cool breeze'] },
        { ja: '涼[すず]しい部屋[へや]', translation: ['ruangan yang sejuk', 'a cool room'] },
      ],
      kanjiLinks: [{ character: '涼', meaning: ['sejuk; adem', 'cool; refreshing'] }],
    },
    examples: [
      {
        context: ['Malam setelah panas', 'Evening after a hot day'],
        ja: '夕方[ゆうがた]になると、涼[すず]しい風[かぜ]が吹[ふ]いて散歩[さんぽ]しやすいです。',
        translation: ['Saat sore hari angin sejuk bertiup sehingga enak untuk jalan-jalan.', 'In the evening a cool breeze blows, making it pleasant for a walk.'],
      },
      {
        context: ['Berlibur ke pegunungan', 'Mountain getaway'],
        ja: '夏[なつ]でも山[やま]の中[なか]は涼[すず]しくて、エアコンがいりません。',
        translation: ['Meski musim panas, di pegunungan tetap sejuk sehingga tidak butuh AC.', 'Even in summer it is cool in the mountains, so you do not need AC.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 涼[すず]しい.', 'Choose the right meaning for 涼[すず]しい.'],
        '涼[すず]しい',
        [
          ['sejuk', 'cool; refreshing'],
          ['hangat', 'warm'],
          ['terang', 'bright'],
          ['luas', 'wide'],
        ],
        0,
        [
          ['Benar! 涼[すず]しい berarti sejuk dan nyaman.', 'Correct! 涼[すず]しい means cool and refreshing.'],
          ['Hangat adalah 暖[あたた]かい.', 'Warm is 暖[あたた]かい.'],
          ['Terang adalah 明[あか]るい.', 'Bright is 明[あか]るい.'],
          ['Luas adalah 広[ひろ]い.', 'Wide is 広[ひろ]い.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang berteduh di bawah pohon saat siang.', 'Complete this sentence about resting under a tree at noon.'],
        '木[き]の下[した]は日陰[ひかげ]になっていて、とても（　）です。',
        [
          ['涼[すず]しい', '涼[すず]しい'],
          ['熱[あつ]い', '熱[あつ]い'],
          ['狭[せま]い', '狭[せま]い'],
          ['弱[よわ]い', '弱[よわ]い'],
        ],
        0,
        [
          ['Benar! Di tempat teduh di bawah pohon terasa 涼しい (sejuk).', 'Correct! In the shade under a tree it feels 涼しい (cool).'],
          ['熱い berarti panas saat disentuh.', '熱い means hot to the touch.'],
          ['狭い berarti sempit.', '狭い means narrow.'],
          ['弱い berarti lemah.', '弱い means weak.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V699',
    meaning: ['panas (sentuhan/benda/minuman)', 'hot (to the touch / drinks)'],
    usage: [
      'Menyebut benda, air, sup, teh, atau kopi yang panas saat disentuh atau diminum (熱いお茶). Bunyinya sama dengan 暑い (cuaca), hanya berbeda kanji dan pemakaian.',
      'Describes objects, water, soup, tea, or coffee that are hot to the touch or to drink (熱いお茶). Sounds identical to 暑い (weather), differing in kanji and use.',
    ],
    guide: {
      pos: 'i-adj',
      register: 'neutral',
      collocations: [
        { ja: '熱[あつ]いお茶[ちゃ]', translation: ['teh panas', 'hot tea'] },
        { ja: '熱[あつ]いお風呂[ふろ]', translation: ['bak mandi air panas', 'a hot bath'] },
      ],
      kanjiLinks: [{ character: '熱', meaning: ['panas; demam', 'heat; fever'] }],
    },
    examples: [
      {
        context: ['Di kedai ramen', 'At a ramen shop'],
        ja: 'このラーメンのスープはとても熱[あつ]いので、気[き]をつけて食[た]べてください。',
        translation: ['Kuah ramen ini sangat panas, jadi makanlah dengan hati-hati.', 'This ramen broth is very hot, so please eat carefully.'],
      },
      {
        context: ['Pagi musim dingin', 'Winter morning'],
        ja: '寒[さむ]い朝[あさ]は、熱[あつ]いコーヒーを飲[の]むと目[め]が覚[さ]めます。',
        translation: ['Di pagi yang dingin, minum kopi panas membuat mata langsung segar.', 'On a cold morning, drinking hot coffee wakes you right up.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 熱[あつ]い.', 'Choose the right meaning for 熱[あつ]い.'],
        '熱[あつ]い',
        [
          ['panas (sentuhan/minuman)', 'hot (to the touch)'],
          ['dingin (sentuhan)', 'cold (to the touch)'],
          ['ringan', 'light (weight)'],
          ['kuat', 'strong'],
        ],
        0,
        [
          ['Benar! 熱[あつ]い berarti panas untuk benda, air, atau makanan/minuman.', 'Correct! 熱[あつ]い means hot for objects, water, or food/drinks.'],
          ['Dingin (sentuhan) adalah 冷[つめ]たい.', 'Cold (to the touch) is 冷[つめ]たい.'],
          ['Ringan adalah 軽[かる]い.', 'Light is 軽[かる]い.'],
          ['Kuat adalah 強[つよ]い.', 'Strong is 強[つよ]い.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih kata yang tepat untuk memperingatkan teman tentang cangkir teh.', 'Choose the right word to warn a friend about a teacup.'],
        'いれたばかりですから、カップが（　）ですよ。',
        [
          ['熱[あつ]い', '熱[あつ]い'],
          ['暑[あつ]い', '暑[あつ]い'],
          ['寒[さむ]い', '寒[さむ]い'],
          ['広[ひろ]い', '広[ひろ]い'],
        ],
        0,
        [
          ['Benar! Cangkir yang panas saat dipegang memakai 熱い.', 'Correct! A teacup that is hot to hold uses 熱い.'],
          ['暑い hanya dipakai untuk cuaca dan udara sekitar.', '暑い is only for weather and ambient temperature.'],
          ['寒い berarti dingin (cuaca).', '寒い means cold weather.'],
          ['広い berarti luas.', '広い means wide.'],
        ],
        { skill: 'nuance' },
      ),
    ],
  },
  {
    id: 'V700',
    meaning: ['dingin (sentuhan/minuman)', 'cold (to the touch / drinks)'],
    usage: [
      'Menyebut air, minuman, es krim, tangan, atau permukaan benda yang terasa dingin saat disentuh (冷たい水). Juga bisa menggambarkan angin atau sikap yang dingin.',
      'Describes water, drinks, ice cream, hands, or surfaces that feel cold to the touch (冷たい水). Can also describe a chilly wind or a cold attitude.',
    ],
    guide: {
      pos: 'i-adj',
      register: 'neutral',
      collocations: [
        { ja: '冷[つめ]たい水[みず]', translation: ['air dingin', 'cold water'] },
        { ja: '冷[つめ]たい手[て]', translation: ['tangan yang dingin', 'cold hands'] },
      ],
      kanjiLinks: [{ character: '冷', meaning: ['dingin; mendinginkan', 'cold; chill'] }],
    },
    examples: [
      {
        context: ['Seusai berolahraga', 'After exercising'],
        ja: '暑[あつ]い日[ひ]に走[はし]ったあとで飲[の]む冷[つめ]たい水[みず]は最高[さいこう]です。',
        translation: ['Air dingin yang diminum setelah berlari di hari panas rasanya luar biasa.', 'Cold water drunk after running on a hot day is the best.'],
      },
      {
        context: ['Saat musim dingin', 'In winter'],
        ja: '手袋[てぶくろ]を忘[わす]れたので、手[て]がとても冷[つめ]たくなりました。',
        translation: ['Karena lupa memakai sarung tangan, tangan saya jadi sangat dingin.', 'I forgot my gloves, so my hands got freezing cold.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 冷[つめ]たい.', 'Choose the right meaning for 冷[つめ]たい.'],
        '冷[つめ]たい',
        [
          ['dingin (sentuhan/minuman)', 'cold (to the touch)'],
          ['panas (sentuhan)', 'hot (to the touch)'],
          ['sejuk', 'cool'],
          ['berat', 'heavy'],
        ],
        0,
        [
          ['Benar! 冷[つめ]たい berarti dingin saat disentuh atau diminum.', 'Correct! 冷[つめ]たい means cold to the touch or to drink.'],
          ['Panas (sentuhan) adalah 熱[あつ]い.', 'Hot (to the touch) is 熱[あつ]い.'],
          ['Sejuk adalah 涼[すず]しい.', 'Cool is 涼[すず]しい.'],
          ['Berat adalah 重[おも]い.', 'Heavy is 重[おも]い.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi pesanan minuman di kafe saat musim panas.', 'Complete a drink order at a café in summer.'],
        'すみません、なにか（　）飲[の]み物[もの]をください。',
        [
          ['冷[つめ]たい', '冷[つめ]たい'],
          ['寒[さむ]い', '寒[さむ]い'],
          ['暗[くら]い', '暗[くら]い'],
          ['弱[よわ]い', '弱[よわ]い'],
        ],
        0,
        [
          ['Tepat! 冷たい飲み物 berarti minuman dingin (jangan pakai 寒い).', 'Correct! 冷たい飲み物 means a cold drink (never 寒い).'],
          ['寒い hanya untuk cuaca atau udara.', '寒い is only for weather or ambient air.'],
          ['暗い berarti gelap.', '暗い means dark.'],
          ['弱い berarti lemah.', '弱い means weak.'],
        ],
        { skill: 'nuance' },
      ),
    ],
  },
  {
    id: 'V701',
    meaning: ['terang; ceria', 'bright; well-lit; cheerful'],
    usage: [
      'Menyebut ruangan atau langit yang terang benderang (明るい部屋) serta kepribadian orang yang ceria dan ramah (明るい性格). Lawan katanya 暗い.',
      'Describes a well-lit room or bright sky (明るい部屋), as well as a cheerful, upbeat personality (明るい性格). Opposite of 暗い.',
    ],
    guide: {
      pos: 'i-adj',
      register: 'neutral',
      collocations: [
        { ja: '明[あか]るい部屋[へや]', translation: ['ruangan yang terang', 'a bright room'] },
        { ja: '明[あか]るい性格[せいかく]', translation: ['kepribadian yang ceria', 'a cheerful personality'] },
      ],
      kanjiLinks: [{ character: '明', meaning: ['terang; jelas', 'bright; clear'] }],
    },
    examples: [
      {
        context: ['Mencari apartemen', 'Apartment hunting'],
        ja: '南向[みなみむ]きの大[おお]きい窓[まど]があって、とても明[あか]るい部屋[へや]です。',
        translation: ['Ada jendela besar menghadap selatan sehingga ruangannya sangat terang.', 'With a large south-facing window, it is a very bright room.'],
      },
      {
        context: ['Bercerita tentang teman', 'Describing a friend'],
        ja: 'サクラさんはいつも笑顔[えがお]で、明[あか]るい人[ひと]です。',
        translation: ['Sakura selalu tersenyum dan merupakan orang yang ceria.', 'Sakura is always smiling and is a cheerful person.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 明[あか]るい.', 'Choose the right meaning for 明[あか]るい.'],
        '明[あか]るい',
        [
          ['terang; ceria', 'bright; cheerful'],
          ['gelap', 'dark'],
          ['ringan', 'light (weight)'],
          ['sempit', 'narrow'],
        ],
        0,
        [
          ['Benar! 明[あか]るい berarti terang (cahaya) atau ceria (sifat).', 'Correct! 明[あか]るい means bright or cheerful.'],
          ['Gelap adalah 暗[くら]い.', 'Dark is 暗[くら]い.'],
          ['Ringan (bobot) adalah 軽[かる]い.', 'Light in weight is 軽[かる]い.'],
          ['Sempit adalah 狭[せま]い.', 'Narrow is 狭[せま]い.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang malam musim panas yang masih terang.', 'Complete this sentence about bright summer evenings.'],
        '夏[なつ]は夕方[ゆうがた]の六時[ろくじ]でも、まだ外[そと]が（　）です。',
        [
          ['明[あか]るい', '明[あか]るい'],
          ['重[おも]い', '重[おも]い'],
          ['狭[せま]い', '狭[せま]い'],
          ['寒[さむ]い', '寒[さむ]い'],
        ],
        0,
        [
          ['Benar! Pada musim panas pukul 6 sore di luar masih 明るい (terang).', 'Correct! In summer it is still 明るい (bright) outside at 6 p.m.'],
          ['重い berarti berat.', '重い means heavy.'],
          ['狭い berarti sempit.', '狭い means narrow.'],
          ['寒い berarti dingin.', '寒い means cold.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V702',
    meaning: ['gelap; muram', 'dark; dim; gloomy'],
    usage: [
      'Lawan kata dari 明るい. Menyebut tempat/langit yang kurang cahaya (暗い道 = jalan gelap) atau suasana hati/warna yang gelap.',
      'Opposite of 明るい. Describes poorly lit places or skies (暗い道 = a dark road), as well as dark colors or a gloomy mood.',
    ],
    guide: {
      pos: 'i-adj',
      register: 'neutral',
      collocations: [
        { ja: '暗[くら]い道[みち]', translation: ['jalan yang gelap', 'a dark street'] },
        { ja: '暗[くら]くなる', translation: ['menjadi gelap', 'to grow dark'] },
      ],
      kanjiLinks: [{ character: '暗', meaning: ['gelap', 'dark'] }],
    },
    examples: [
      {
        context: ['Pulang sore', 'Heading home'],
        ja: 'もう暗[くら]くなってきたから、そろそろ家[いえ]に帰[かえ]りましょう。',
        translation: ['Langit sudah mulai gelap, mari segera pulang ke rumah.', 'It is getting dark already, so let us head home soon.'],
      },
      {
        context: ['Membaca buku', 'Reading a book'],
        ja: '暗[くら]いところで本[ほん]を読[よ]むと、目[め]が悪[わる]くなりますよ。',
        translation: ['Kalau membaca buku di tempat gelap, mata bisa jadi rusak lho.', 'Reading in a dark place is bad for your eyes.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 暗[くら]い.', 'Choose the right meaning for 暗[くら]い.'],
        '暗[くら]い',
        [
          ['gelap', 'dark'],
          ['terang', 'bright'],
          ['kuat', 'strong'],
          ['luas', 'wide'],
        ],
        0,
        [
          ['Benar! 暗[くら]い berarti gelap.', 'Correct! 暗[くら]い means dark.'],
          ['Terang adalah 明[あか]るい.', 'Bright is 明[あか]るい.'],
          ['Kuat adalah 強[つよ]い.', 'Strong is 強[つよ]い.'],
          ['Luas adalah 広[ひろ]い.', 'Wide is 広[ひろ]い.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat saat masuk ke ruangan yang lampunya mati.', 'Complete this sentence upon entering an unlit room.'],
        '部屋[へや]が（　）ので、電気[でんき]をつけてもいいですか。',
        [
          ['暗[くら]い', '暗[くら]い'],
          ['明[あか]るい', '明[あか]るい'],
          ['軽[かる]い', '軽[かる]い'],
          ['涼[すず]しい', '涼[すず]しい'],
        ],
        0,
        [
          ['Tepat! Karena ruangan 暗い (gelap), kita meminta menyalakan lampu.', 'Correct! Because the room is 暗い (dark), you ask to turn on the light.'],
          ['明るい berarti terang.', '明るい means bright.'],
          ['軽い berarti ringan.', '軽い means light.'],
          ['涼しい berarti sejuk.', '涼しい means cool.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V703',
    meaning: ['kuat; kencang', 'strong; powerful'],
    usage: [
      'Menyebut tenaga fisik, angin/hujan yang kencang (強い風), tim olahraga yang tangguh, atau mental yang kuat. Lawan katanya 弱い.',
      'Describes physical strength, strong wind or rain (強い風), tough teams, or strong willpower. Opposite of 弱い.',
    ],
    guide: {
      pos: 'i-adj',
      register: 'neutral',
      collocations: [
        { ja: '強[つよ]い風[かぜ]', translation: ['angin kencang', 'strong wind'] },
        { ja: '強[つよ]いチーム', translation: ['tim yang kuat', 'a strong team'] },
      ],
      kanjiLinks: [{ character: '強', meaning: ['kuat', 'strong'] }],
    },
    examples: [
      {
        context: ['Peringatan cuaca', 'Weather warning'],
        ja: '台風[たいふう]が近[ちか]づいていて、強[つよ]い雨[あめ]と風[かぜ]に注意[ちゅうい]が必要[ひつよう]です。',
        translation: ['Topan sedang mendekat, jadi perlu waspada terhadap hujan deras dan angin kencang.', 'A typhoon is approaching, so watch out for heavy rain and strong winds.'],
      },
      {
        context: ['Pertandingan olahraga', 'Sports match'],
        ja: 'あちらの大学[だいがく]のサッカー部[ぶ]はとても強[つよ]いです。',
        translation: ['Klub sepak bola universitas sana sangat kuat.', 'That university’s soccer club is very strong.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 強[つよ]い.', 'Choose the right meaning for 強[つよ]い.'],
        '強[つよ]い',
        [
          ['kuat; kencang', 'strong'],
          ['lemah', 'weak'],
          ['berat', 'heavy'],
          ['sempit', 'narrow'],
        ],
        0,
        [
          ['Benar! 強[つよ]い berarti kuat atau kencang.', 'Correct! 強[つよ]い means strong.'],
          ['Lemah adalah 弱[よわ]い.', 'Weak is 弱[よわ]い.'],
          ['Berat adalah 重[おも]い.', 'Heavy is 重[おも]い.'],
          ['Sempit adalah 狭[せま]い.', 'Narrow is 狭[せま]い.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang sinar matahari siang di musim panas.', 'Complete this sentence about midday summer sunlight.'],
        '今日[きょう]は太陽[たいよう]の光[ひかり]が（　）ので、サングラスをかけました。',
        [
          ['強[つよ]い', '強[つよ]い'],
          ['弱[よわ]い', '弱[よわ]い'],
          ['重[おも]い', '重[おも]い'],
          ['寒[さむ]い', '寒[さむ]い'],
        ],
        0,
        [
          ['Benar! 太陽の光が強い berarti sinar matahari terik/kuat.', 'Correct! 太陽の光が強い means the sunlight is strong.'],
          ['弱い berarti lemah.', '弱い means weak.'],
          ['重い berarti berat.', '重い means heavy.'],
          ['寒い berarti dingin.', '寒い means cold.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V704',
    meaning: ['lemah; pelan', 'weak; fragile'],
    usage: [
      'Lawan kata 強い. Dipakai untuk tenaga, angin/hujan yang pelan, daya tahan tubuh (体が弱い = fisiknya lemah), atau tidak kuat terhadap sesuatu (暑さに弱い = tidak tahan panas).',
      'Opposite of 強い. Used for physical strength, light wind/rain, health (体が弱い = physically weak), or low tolerance (暑さに弱い = sensitive to heat).',
    ],
    guide: {
      pos: 'i-adj',
      register: 'neutral',
      collocations: [
        { ja: '体[からだ]が弱[よわ]い', translation: ['tubuh lemah / mudah sakit', 'physically weak'] },
        { ja: '寒[さむ]さに弱[よわ]い', translation: ['tidak tahan dingin', 'sensitive to the cold'] },
      ],
      kanjiLinks: [{ character: '弱', meaning: ['lemah', 'weak'] }],
    },
    examples: [
      {
        context: ['Ketahanan cuaca', 'Weather tolerance'],
        ja: '私[わたし]は寒[さむ]さに弱[よわ]いので、冬[ふゆ]より夏[なつ]の方[ほう]が好[す]きです。',
        translation: ['Saya tidak tahan dingin, jadi lebih suka musim panas daripada musim dingin.', 'I do not handle the cold well, so I prefer summer to winter.'],
      },
      {
        context: ['Sinyal Wi-Fi', 'Wi-Fi signal'],
        ja: 'この部屋[へや]はWi-Fiの電波[でんぱ]が少[すこ]し弱[よわ]いです。',
        translation: ['Di ruangan ini sinyal Wi-Fi-nya agak lemah.', 'The Wi-Fi signal in this room is a bit weak.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 弱[よわ]い.', 'Choose the right meaning for 弱[よわ]い.'],
        '弱[よわ]い',
        [
          ['lemah', 'weak'],
          ['kuat', 'strong'],
          ['ringan', 'light (weight)'],
          ['terang', 'bright'],
        ],
        0,
        [
          ['Benar! 弱[よわ]い berarti lemah.', 'Correct! 弱[よわ]い means weak.'],
          ['Kuat adalah 強[つよ]い.', 'Strong is 強[つよ]い.'],
          ['Ringan adalah 軽[かる]い.', 'Light is 軽[かる]い.'],
          ['Terang adalah 明[あか]るい.', 'Bright is 明[あか]るい.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang angin yang mulai mereda.', 'Complete this sentence about the wind dying down.'],
        '午後[ごご]になって、ようやく風[かぜ]が（　）なってきました。',
        [
          ['弱[よわ]く', '弱[よわ]く'],
          ['広[ひろ]く', '広[ひろ]く'],
          ['重[おも]く', '重[おも]く'],
          ['赤[あか]く', '赤[あか]く'],
        ],
        0,
        [
          ['Tepat! 風が弱くなる berarti angin melemah/mereda.', 'Correct! 風が弱くなる means the wind weakens.'],
          ['広く berarti menjadi luas.', '広く means becoming wide.'],
          ['重く berarti menjadi berat.', '重く means becoming heavy.'],
          ['赤く berarti menjadi merah.', '赤く means turning red.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V705',
    meaning: ['berat', 'heavy'],
    usage: [
      'Menyebut bobot benda yang berat (重い荷物) maupun penyakit/tanggung jawab yang serius (重い病気). Lawan katanya 軽い.',
      'Describes heavy physical weight (重い荷物) as well as serious illness or responsibility (重い病気). Opposite of 軽い.',
    ],
    guide: {
      pos: 'i-adj',
      register: 'neutral',
      collocations: [
        { ja: '重[おも]い荷物[にもつ]', translation: ['barang bawaan yang berat', 'heavy luggage'] },
        { ja: '重[おも]いかばん', translation: ['tas yang berat', 'a heavy bag'] },
      ],
      kanjiLinks: [{ character: '重', meaning: ['berat; bertumpuk', 'heavy; stack'] }],
    },
    examples: [
      {
        context: ['Menawarkan bantuan', 'Offering help'],
        ja: 'そのスーツケース、重[おも]そうですね。一緒[いっしょ]に持[も]ちましょうか。',
        translation: ['Koper itu kelihatannya berat ya. Mau saya bantu bawa bersama?', 'That suitcase looks heavy. Shall I help you carry it?'],
      },
      {
        context: ['Pulang belanja', 'Coming back from shopping'],
        ja: 'お米[こめ]と水[みず]を買[か]ったので、買[か]い物[もの]袋[ぶくろ]がとても重[おも]いです。',
        translation: ['Karena membeli beras dan air, kantong belanjaan saya sangat berat.', 'I bought rice and water, so my shopping bag is really heavy.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 重[おも]い.', 'Choose the right meaning for 重[おも]い.'],
        '重[おも]い',
        [
          ['berat', 'heavy'],
          ['ringan', 'light (weight)'],
          ['luas', 'wide'],
          ['kuat', 'strong'],
        ],
        0,
        [
          ['Benar! 重[おも]い berarti berat.', 'Correct! 重[おも]い means heavy.'],
          ['Ringan adalah 軽[かる]い.', 'Light is 軽[かる]い.'],
          ['Luas adalah 広[ひろ]い.', 'Wide is 広[ひろ]い.'],
          ['Kuat adalah 強[つよ]い.', 'Strong is 強[つよ]い.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang membawa banyak buku teks.', 'Complete this sentence about carrying many textbooks.'],
        '今日[きょう]は教科書[きょうかしょ]を五冊[ごさつ]入[い]れたので、リュックがとても（　）です。',
        [
          ['重[おも]い', '重[おも]い'],
          ['軽[かる]い', '軽[かる]い'],
          ['涼[すず]しい', '涼[すず]しい'],
          ['青[あお]い', '青[あお]い'],
        ],
        0,
        [
          ['Tepat! Memasukkan 5 buku teks membuat ransel terasa 重い (berat).', 'Correct! Packing five textbooks makes a backpack 重い (heavy).'],
          ['軽い berarti ringan.', '軽い means light.'],
          ['涼しい berarti sejuk.', '涼しい means cool.'],
          ['青い berarti biru.', '青い means blue.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V706',
    meaning: ['ringan (berat)', 'light (in weight)'],
    usage: [
      'Lawan kata 重い. Dipakai untuk benda ringan (軽いパソコン), makanan ringan (軽い食事), atau gejala ringan (軽い風邪).',
      'Opposite of 重い. Used for lightweight objects (軽いパソコン), a light meal (軽い食事), or mild symptoms (軽い風邪).',
    ],
    guide: {
      pos: 'i-adj',
      register: 'neutral',
      collocations: [
        { ja: '軽[かる]いパソコン', translation: ['laptop yang ringan', 'a lightweight laptop'] },
        { ja: '軽[かる]い食事[しょくじ]', translation: ['makanan ringan', 'a light meal'] },
      ],
      kanjiLinks: [{ character: '軽', meaning: ['ringan', 'light (weight)'] }],
    },
    examples: [
      {
        context: ['Memilih laptop', 'Choosing a laptop'],
        ja: '毎日[まいにち]大学[だいがく]へ持[も]っていくので、軽[かる]いパソコンを選[えら]びました。',
        translation: ['Karena dibawa ke kampus setiap hari, saya memilih laptop yang ringan.', 'Since I carry it to university every day, I chose a lightweight laptop.'],
      },
      {
        context: ['Membandingkan tas', 'Comparing bags'],
        ja: '黒[くろ]いかばんより、この茶色[ちゃいろ]のかばんの方[ほう]がずっと軽[かる]いです。',
        translation: ['Dibanding tas hitam, tas cokelat ini jauh lebih ringan.', 'This brown bag is much lighter than the black one.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 軽[かる]い.', 'Choose the right meaning for 軽[かる]い.'],
        '軽[かる]い',
        [
          ['ringan', 'light (weight)'],
          ['berat', 'heavy'],
          ['terang', 'bright'],
          ['lemah', 'weak'],
        ],
        0,
        [
          ['Benar! 軽[かる]い berarti ringan (bobot).', 'Correct! 軽[かる]い means light in weight.'],
          ['Berat adalah 重[おも]い.', 'Heavy is 重[おも]い.'],
          ['Terang adalah 明[あか]るい.', 'Bright is 明[あか]るい.'],
          ['Lemah adalah 弱[よわ]い.', 'Weak is 弱[よわ]い.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang membeli payung lipat untuk tas harian.', 'Complete this sentence about buying a folding umbrella.'],
        'いつもかばんに入[い]れておきたいので、小[ちい]さくて（　）傘[かさ]を買[か]いました。',
        [
          ['軽[かる]い', '軽[かる]い'],
          ['重[おも]い', '重[おも]い'],
          ['暗[くら]い', '暗[くら]い'],
          ['狭[せま]い', '狭[せま]い'],
        ],
        0,
        [
          ['Tepat! 小さくて軽い傘 berarti payung yang kecil dan ringan.', 'Correct! 小さくて軽い傘 means a small, lightweight umbrella.'],
          ['重い berarti berat.', '重い means heavy.'],
          ['暗い berarti gelap.', '暗い means dark.'],
          ['狭い berarti sempit.', '狭い means narrow.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V707',
    meaning: ['luas; lebar', 'wide; spacious'],
    usage: [
      'Menyebut ruangan, taman, jalan, atau lahan yang luas dan lega (広い部屋, 広い道). Lawan katanya 狭い.',
      'Describes spacious rooms, large parks, or wide streets (広い部屋, 広い道). Opposite of 狭い.',
    ],
    guide: {
      pos: 'i-adj',
      register: 'neutral',
      collocations: [
        { ja: '広[ひろ]い公園[こうえん]', translation: ['taman yang luas', 'a spacious park'] },
        { ja: '広[ひろ]い道[みち]', translation: ['jalan yang lebar', 'a wide road'] },
      ],
      kanjiLinks: [{ character: '広', meaning: ['luas; lebar', 'wide; broad'] }],
    },
    examples: [
      {
        context: ['Melihat rumah baru', 'Touring a new home'],
        ja: '新[あたら]しいアパートは前[まえ]の部屋[へや]よりずっと広[ひろ]いです。',
        translation: ['Apartemen baru ini jauh lebih luas daripada kamar sebelumnya.', 'The new apartment is much more spacious than my previous room.'],
      },
      {
        context: ['Akhir pekan di taman', 'Weekend in the park'],
        ja: 'この広[ひろ]い公園[こうえん]では、週末[しゅうまつ]にたくさんの家族[かぞく]が遊[あそ]んでいます。',
        translation: ['Di taman yang luas ini, banyak keluarga bermain saat akhir pekan.', 'In this spacious park, many families play on weekends.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 広[ひろ]い.', 'Choose the right meaning for 広[ひろ]い.'],
        '広[ひろ]い',
        [
          ['luas; lebar', 'wide; spacious'],
          ['sempit', 'narrow'],
          ['berat', 'heavy'],
          ['terang', 'bright'],
        ],
        0,
        [
          ['Benar! 広[ひろ]い berarti luas atau lebar.', 'Correct! 広[ひろ]い means wide or spacious.'],
          ['Sempit adalah 狭[せま]い.', 'Narrow is 狭[せま]い.'],
          ['Berat adalah 重[おも]い.', 'Heavy is 重[おも]い.'],
          ['Terang adalah 明[あか]るい.', 'Bright is 明[あか]るい.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang aula sekolah yang menampung ratusan orang.', 'Complete this sentence about a hall holding hundreds of people.'],
        'この体育館[たいいくかん]はとても（　）ので、三百人[さんびゃくにん]入[はい]れます。',
        [
          ['広[ひろ]い', '広[ひろ]い'],
          ['狭[せま]い', '狭[せま]い'],
          ['弱[よわ]い', '弱[よわ]い'],
          ['冷[つめ]たい', '冷[つめ]たい'],
        ],
        0,
        [
          ['Tepat! Bisa menampung 300 orang menunjukkan gedungnya 広い (luas).', 'Correct! Fitting 300 people shows the gym is 広い (spacious).'],
          ['狭い berarti sempit.', '狭い means narrow.'],
          ['弱い berarti lemah.', '弱い means weak.'],
          ['冷たい berarti dingin (sentuhan).', '冷たい means cold to the touch.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V708',
    meaning: ['sempit', 'narrow; cramped'],
    usage: [
      'Lawan kata 広い. Dipakai untuk gang/jalan sempit (狭い道), kamar kecil (狭い部屋), atau tempat parkir yang sempit.',
      'Opposite of 広い. Used for narrow alleys/roads (狭い道), small cramped rooms (狭い部屋), or tight parking spaces.',
    ],
    guide: {
      pos: 'i-adj',
      register: 'neutral',
      collocations: [
        { ja: '狭[せま]い道[みち]', translation: ['jalan sempit', 'a narrow street'] },
        { ja: '狭[せま]い部屋[へや]', translation: ['kamar yang sempit', 'a cramped room'] },
      ],
      kanjiLinks: [{ character: '狭', meaning: ['sempit', 'narrow'] }],
    },
    examples: [
      {
        context: ['Mengemudi di kota tua', 'Driving in an old neighborhood'],
        ja: 'このあたりは道[みち]が狭[せま]いので、車[くるま]より自転車[じてんしゃ]の方[ほう]が便利[べんり]です。',
        translation: ['Di sekitar sini jalannya sempit, jadi sepeda lebih praktis daripada mobil.', 'The streets around here are narrow, so a bicycle is handier than a car.'],
      },
      {
        context: ['Menceritakan kamar kos', 'Describing a studio apartment'],
        ja: '私[わたし]の部屋[へや]は少[すこ]し狭[せま]いですが、駅[えき]に近[ちか]くて快適[かいてき]です。',
        translation: ['Kamar saya agak sempit, tetapi dekat stasiun dan nyaman.', 'My room is a little cramped, but it is close to the station and comfortable.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 狭[せま]い.', 'Choose the right meaning for 狭[せま]い.'],
        '狭[せま]い',
        [
          ['sempit', 'narrow; cramped'],
          ['luas', 'wide; spacious'],
          ['gelap', 'dark'],
          ['ringan', 'light'],
        ],
        0,
        [
          ['Benar! 狭[せま]い berarti sempit.', 'Correct! 狭[せま]い means narrow or cramped.'],
          ['Luas adalah 広[ひろ]い.', 'Wide is 広[ひろ]い.'],
          ['Gelap adalah 暗[くら]い.', 'Dark is 暗[くら]い.'],
          ['Ringan adalah 軽[かる]い.', 'Light is 軽[かる]い.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang dapur kecil yang sulit dipakai berdua.', 'Complete this sentence about a tiny kitchen.'],
        '台所[だいどころ]が（　）ので、二人[ふたり]で同時[どうじ]に料理[りょうり]するのは大変[たいへん]です。',
        [
          ['狭[せま]い', '狭[せま]い'],
          ['広[ひろ]い', '広[ひろ]い'],
          ['明[あか]るい', '明[あか]るい'],
          ['暖[あたた]かい', '暖[あたた]かい'],
        ],
        0,
        [
          ['Tepat! Sulit memasak berdua sekaligus karena dapurnya 狭い (sempit).', 'Correct! Cooking with two people at once is hard because the kitchen is 狭い (cramped).'],
          ['広い berarti luas.', '広い means spacious.'],
          ['明るい berarti terang.', '明るい means bright.'],
          ['暖かい berarti hangat.', '暖かい means warm.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V709',
    meaning: ['biru', 'blue'],
    usage: [
      'Kata sifat -i untuk warna biru (青い空 = langit biru). Catatan budaya: di Jepang, 青い juga secara tradisional dipakai untuk benda hijau tertentu seperti lampu lalu lintas hijau (青信号) dan apel/daun hijau muda.',
      'An i-adjective for blue (青い空 = blue sky). Cultural note: in Japan, 青い is also traditionally used for certain green things like green traffic lights (青信号) and fresh green apples/leaves.',
    ],
    guide: {
      pos: 'i-adj',
      register: 'neutral',
      collocations: [
        { ja: '青[あお]い空[そら]', translation: ['langit biru', 'blue sky'] },
        { ja: '青[あお]い海[うみ]', translation: ['laut biru', 'blue sea'] },
      ],
      nuance: [
        {
          compareTerm: '緑',
          compareReading: 'みどり',
          diff: [
            'Secara umum 青い = biru dan 緑 = hijau, tetapi untuk lampu lalu lintas hijau di Jepang disebut 青信号 (bukan 緑信号).',
            'In general 青い = blue and 緑 = green, yet a green traffic light in Japan is called 青信号 (literally "blue signal").',
          ],
        },
      ],
      kanjiLinks: [{ character: '青', meaning: ['biru', 'blue'] }],
    },
    examples: [
      {
        context: ['Hari yang cerah', 'Clear sunny day'],
        ja: '今日[きょう]は雲[くも]が一[ひと]つもない、きれいな青[あお]い空[そら]ですね。',
        translation: ['Hari ini langit birunya indah tanpa awan sedikit pun ya.', 'Today is a gorgeous blue sky without a single cloud.'],
      },
      {
        context: ['Memilih pulpen', 'Picking a pen'],
        ja: 'ノートの大事[だいじ]なところを青[あお]いペンで書[か]いています。',
        translation: ['Saya menulis bagian penting di buku catatan dengan pulpen biru.', 'I write the important parts in my notebook with a blue pen.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 青[あお]い.', 'Choose the right meaning for 青[あお]い.'],
        '青[あお]い',
        [
          ['biru', 'blue'],
          ['merah', 'red'],
          ['putih', 'white'],
          ['hitam', 'black'],
        ],
        0,
        [
          ['Benar! 青[あお]い berarti biru.', 'Correct! 青[あお]い means blue.'],
          ['Merah adalah 赤[あか]い.', 'Red is 赤[あか]い.'],
          ['Putih adalah 白[しろ]い.', 'White is 白[しろ]い.'],
          ['Hitam adalah 黒[くろ]い.', 'Black is 黒[くろ]い.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang melihat laut Okinawa dari pesawat.', 'Complete this sentence about viewing Okinawa’s ocean from a plane.'],
        '飛行機[ひこうき]の窓[まど]から、とてもきれいな（　）海[うみ]が見[み]えました。',
        [
          ['青[あお]い', '青[あお]い'],
          ['赤[あか]い', '赤[あか]い'],
          ['黒[くろ]い', '黒[くろ]い'],
          ['黄色[きいろ]い', '黄色[きいろ]い'],
        ],
        0,
        [
          ['Tepat! 青い海 berarti laut biru.', 'Correct! 青い海 means blue sea.'],
          ['赤い berarti merah.', '赤い means red.'],
          ['黒い berarti hitam.', '黒い means black.'],
          ['黄色い berarti kuning.', '黄色い means yellow.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V710',
    meaning: ['merah', 'red'],
    usage: [
      'Kata sifat -i untuk warna merah (赤いりんご = apel merah). Bentuk kata bendanya adalah 赤 (あか).',
      'An i-adjective for red (赤いりんご = red apple). Its noun form is 赤 (あか).',
    ],
    guide: {
      pos: 'i-adj',
      register: 'neutral',
      collocations: [
        { ja: '赤[あか]い花[はな]', translation: ['bunga merah', 'red flower'] },
        { ja: '赤[あか]いペン', translation: ['pulpen merah', 'red pen'] },
      ],
      kanjiLinks: [{ character: '赤', meaning: ['merah', 'red'] }],
    },
    examples: [
      {
        context: ['Mengoreksi jawaban', 'Grading answers'],
        ja: '間違[まちが]えたところを赤[あか]いペンで直[なお]しましょう。',
        translation: ['Mari perbaiki bagian yang salah dengan pulpen merah.', 'Let us correct the mistaken parts with a red pen.'],
      },
      {
        context: ['Melihat kebun', 'In the garden'],
        ja: '庭[にわ]に赤[あか]いバラがたくさん咲[さ]いています。',
        translation: ['Banyak bunga mawar merah mekar di halaman.', 'Lots of red roses are blooming in the garden.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 赤[あか]い.', 'Choose the right meaning for 赤[あか]い.'],
        '赤[あか]い',
        [
          ['merah', 'red'],
          ['biru', 'blue'],
          ['kuning', 'yellow'],
          ['putih', 'white'],
        ],
        0,
        [
          ['Benar! 赤[あか]い berarti merah.', 'Correct! 赤[あか]い means red.'],
          ['Biru adalah 青[あお]い.', 'Blue is 青[あお]い.'],
          ['Kuning adalah 黄色[きいろ]い.', 'Yellow is 黄色[きいろ]い.'],
          ['Putih adalah 白[しろ]い.', 'White is 白[しろ]い.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang kotak pos di Jepang.', 'Complete this sentence about Japanese mailboxes.'],
        '日本[にほん]の郵便[ゆうびん]ポストは、ほとんど（　）です。',
        [
          ['赤[あか]い', '赤[あか]い'],
          ['白[しろ]い', '白[しろ]い'],
          ['黒[くろ]い', '黒[くろ]い'],
          ['寒[さむ]い', '寒[さむ]い'],
        ],
        0,
        [
          ['Tepat! Kotak pos di Jepang identik dengan warna merah (赤い).', 'Correct! Mailboxes in Japan are famously red (赤い).'],
          ['白い berarti putih.', '白い means white.'],
          ['黒い berarti hitam.', '黒い means black.'],
          ['寒い berarti dingin.', '寒い means cold.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V711',
    meaning: ['putih', 'white'],
    usage: [
      'Kata sifat -i untuk warna putih (白いシャツ = kemeja putih). Bentuk kata bendanya adalah 白 (しろ).',
      'An i-adjective for white (白いシャツ = white shirt). Its noun form is 白 (しろ).',
    ],
    guide: {
      pos: 'i-adj',
      register: 'neutral',
      collocations: [
        { ja: '白[しろ]いシャツ', translation: ['kemeja putih', 'white shirt'] },
        { ja: '白[しろ]い紙[かみ]', translation: ['kertas putih', 'white paper'] },
      ],
      kanjiLinks: [{ character: '白', meaning: ['putih', 'white'] }],
    },
    examples: [
      {
        context: ['Bersiap wawancara', 'Getting ready for an interview'],
        ja: '明日[あした]の面接[めんせつ]には、白[しろ]いシャツを着[き]て行[い]きます。',
        translation: ['Untuk wawancara besok, saya akan berangkat memakai kemeja putih.', 'I will wear a white shirt to tomorrow’s interview.'],
      },
      {
        context: ['Melihat kucing tetangga', 'Seeing a neighbor’s cat'],
        ja: 'あそこにいる白[しろ]い猫[ねこ]、とてもかわいいですね。',
        translation: ['Kucing putih yang ada di sana imut sekali ya.', 'That white cat over there is so cute.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 白[しろ]い.', 'Choose the right meaning for 白[しろ]い.'],
        '白[しろ]い',
        [
          ['putih', 'white'],
          ['hitam', 'black'],
          ['merah', 'red'],
          ['biru', 'blue'],
        ],
        0,
        [
          ['Benar! 白[しろ]い berarti putih.', 'Correct! 白[しろ]い means white.'],
          ['Hitam adalah 黒[くろ]い.', 'Black is 黒[くろ]い.'],
          ['Merah adalah 赤[あか]い.', 'Red is 赤[あか]い.'],
          ['Biru adalah 青[あお]い.', 'Blue is 青[あお]い.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang pemandangan gunung yang tertutup salju.', 'Complete this sentence about snow-covered mountains.'],
        '冬[ふゆ]の富士山[ふじさん]は、上[うえ]の方[ほう]が雪[ゆき]で（　）なります。',
        [
          ['白[しろ]く', '白[しろ]く'],
          ['黒[くろ]く', '黒[くろ]く'],
          ['赤[あか]く', '赤[あか]く'],
          ['青[あお]く', '青[あお]く'],
        ],
        0,
        [
          ['Tepat! 雪で白くなる berarti menjadi putih tertutup salju.', 'Correct! 雪で白くなる means to turn white with snow.'],
          ['黒く berarti menjadi hitam.', '黒く means turning black.'],
          ['赤く berarti menjadi merah.', '赤く means turning red.'],
          ['青く berarti menjadi biru.', '青く means turning blue.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V712',
    meaning: ['hitam', 'black'],
    usage: [
      'Kata sifat -i untuk warna hitam (黒い靴 = sepatu hitam). Bentuk kata bendanya adalah 黒 (くろ).',
      'An i-adjective for black (黒い靴 = black shoes). Its noun form is 黒 (くろ).',
    ],
    guide: {
      pos: 'i-adj',
      register: 'neutral',
      collocations: [
        { ja: '黒[くろ]い靴[くつ]', translation: ['sepatu hitam', 'black shoes'] },
        { ja: '黒[くろ]い傘[かさ]', translation: ['payung hitam', 'black umbrella'] },
      ],
      kanjiLinks: [{ character: '黒', meaning: ['hitam', 'black'] }],
    },
    examples: [
      {
        context: ['Mencari barang tertinggal', 'Looking for a lost item'],
        ja: 'すみません、黒[くろ]い財布[さいふ]の落[お]とし物[もの]はありませんか。',
        translation: ['Permisi, apakah ada temuan dompet berwarna hitam?', 'Excuse me, has anyone turned in a black wallet?'],
      },
      {
        context: ['Mengenali teman', 'Spotting a friend'],
        ja: '黒[くろ]いジャケットを着[き]ている人[ひと]が田中[たなか]さんです。',
        translation: ['Orang yang memakai jaket hitam itu adalah Pak Tanaka.', 'The person wearing the black jacket is Mr. Tanaka.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 黒[くろ]い.', 'Choose the right meaning for 黒[くろ]い.'],
        '黒[くろ]い',
        [
          ['hitam', 'black'],
          ['putih', 'white'],
          ['kuning', 'yellow'],
          ['biru', 'blue'],
        ],
        0,
        [
          ['Benar! 黒[くろ]い berarti hitam.', 'Correct! 黒[くろ]い means black.'],
          ['Putih adalah 白[しろ]い.', 'White is 白[しろ]い.'],
          ['Kuning adalah 黄色[きいろ]い.', 'Yellow is 黄色[きいろ]い.'],
          ['Biru adalah 青[あお]い.', 'Blue is 青[あお]い.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang mengisi formulir resmi.', 'Complete this sentence about filling out an official form.'],
        'この申込書[もうしこみしょ]は、（　）ボールペンで書[か]いてください。',
        [
          ['黒[くろ]い', '黒[くろ]い'],
          ['黄色[きいろ]い', '黄色[きいろ]い'],
          ['白[しろ]い', '白[しろ]い'],
          ['暑[あつ]い', '暑[あつ]い'],
        ],
        0,
        [
          ['Tepat! Formulir resmi di Jepang diisi dengan pulpen hitam (黒いボールペン).', 'Correct! Official forms in Japan are filled out with a black ballpoint pen (黒いボールペン).'],
          ['黄色い berarti kuning.', '黄色い means yellow.'],
          ['白い berarti putih.', '白い means white.'],
          ['暑い berarti panas.', '暑い means hot.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V713',
    meaning: ['kuning', 'yellow'],
    usage: [
      'Salah satu dari hanya sedikit warna yang berbentuk kata sifat -i (黄色い花 = bunga kuning; bentuk kata bendanya 黄色 きいろ).',
      'One of the few color words that take the i-adjective ending (黄色い花 = yellow flower; noun form 黄色 きいろ).',
    ],
    guide: {
      pos: 'i-adj',
      register: 'neutral',
      collocations: [
        { ja: '黄色[きいろ]い花[はな]', translation: ['bunga kuning', 'yellow flower'] },
        { ja: '黄色[きいろ]い帽子[ぼうし]', translation: ['topi kuning', 'yellow hat'] },
      ],
      kanjiLinks: [
        { character: '黄', meaning: ['kuning', 'yellow'] },
        { character: '色', meaning: ['warna', 'color'] },
      ],
    },
    examples: [
      {
        context: ['Anak SD di Jepang', 'Elementary students in Japan'],
        ja: '日本[にほん]の小学生[しょうがくせい]は、安全[あんぜん]のために黄色[きいろ]い帽子[ぼうし]をかぶることがあります。',
        translation: ['Anak SD di Jepang sering memakai topi kuning demi keselamatan di jalan.', 'Elementary schoolers in Japan often wear yellow caps for road safety.'],
      },
      {
        context: ['Di stasiun kereta', 'At a train station'],
        ja: '危[あぶ]ないですから、黄色[きいろ]い線[せん]の内側[うちがわ]でお待[ま]ちください。',
        translation: ['Karena berbahaya, silakan menunggu di dalam garis kuning.', 'For your safety, please wait behind the yellow line.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 黄色[きいろ]い.', 'Choose the right meaning for 黄色[きいろ]い.'],
        '黄色[きいろ]い',
        [
          ['kuning', 'yellow'],
          ['hijau', 'green'],
          ['cokelat', 'brown'],
          ['ungu', 'purple'],
        ],
        0,
        [
          ['Benar! 黄色[きいろ]い berarti kuning.', 'Correct! 黄色[きいろ]い means yellow.'],
          ['Hijau adalah 緑[みどり].', 'Green is 緑[みどり].'],
          ['Cokelat adalah 茶色[ちゃいろ].', 'Brown is 茶色[ちゃいろ].'],
          ['Ungu adalah 紫[むらさき].', 'Purple is 紫[むらさき].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang buah lemon atau pisang yang matang.', 'Complete this sentence about ripe bananas.'],
        'このスーパーのバナナはきれいな（　）色[いろ]をしていますね。',
        [
          ['黄色[きいろ]', '黄色[きいろ]'],
          ['黒[くろ]', '黒[くろ]'],
          ['青[あお]', '青[あお]'],
          ['紫[むらさき]', '紫[むらさき]'],
        ],
        0,
        [
          ['Tepat! Pisang matang berwarna kuning (黄色).', 'Correct! Ripe bananas are yellow (黄色).'],
          ['黒 berarti hitam.', '黒 means black.'],
          ['青 berarti biru.', '青 means blue.'],
          ['紫 berarti ungu.', '紫 means purple.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V714',
    meaning: ['warna cokelat', 'brown'],
    usage: [
      'Kata benda untuk warna cokelat (harfiah: warna teh, 茶 + 色). Saat menerangkan kata benda, gunakan partikel の (茶色の靴) — atau bentuk sifat santai 茶色い. Jangan tertukar dengan makanan cokelat (チョコレート).',
      'Noun for the color brown (literally "tea color", 茶 + 色). Modify nouns with の (茶色の靴), or use the adjective form 茶色い. Distinct from chocolate (チョコレート).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '茶色[ちゃいろ]の靴[くつ]', translation: ['sepatu cokelat', 'brown shoes'] },
        { ja: '茶色[ちゃいろ]のコート', translation: ['mantel cokelat', 'brown coat'] },
      ],
      kanjiLinks: [
        { character: '茶', meaning: ['teh; cokelat', 'tea; brown'] },
        { character: '色', meaning: ['warna', 'color'] },
      ],
    },
    examples: [
      {
        context: ['Berbelanja di toko sepatu', 'At a shoe store'],
        ja: '黒[くろ]と茶色[ちゃいろ]と、どちらの靴[くつ]がいいと思[おも]いますか。',
        translation: ['Antara hitam dan cokelat, sepatu mana yang menurutmu lebih bagus?', 'Between black and brown, which pair of shoes do you think looks better?'],
      },
      {
        context: ['Melihat hewan peliharaan', 'Seeing a pet'],
        ja: '公園[こうえん]で茶色[ちゃいろ]の小[ちい]さい犬[いぬ]を見[み]かけました。',
        translation: ['Saya melihat seekor anjing kecil berwarna cokelat di taman.', 'I spotted a small brown dog in the park.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 茶色[ちゃいろ].', 'Choose the right meaning for 茶色[ちゃいろ].'],
        '茶色[ちゃいろ]',
        [
          ['warna cokelat', 'brown'],
          ['warna hijau', 'green'],
          ['warna ungu', 'purple'],
          ['warna kuning', 'yellow'],
        ],
        0,
        [
          ['Benar! 茶色[ちゃいろ] berarti warna cokelat.', 'Correct! 茶色[ちゃいろ] means brown.'],
          ['Hijau adalah 緑[みどり].', 'Green is 緑[みどり].'],
          ['Ungu adalah 紫[むらさき].', 'Purple is 紫[むらさき].'],
          ['Kuning adalah 黄色[きいろ].', 'Yellow is 黄色[きいろ].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang warna meja kayu di ruang tamu.', 'Complete this sentence about a wooden table in the living room.'],
        '居間[いま]に落[お]ち着[つ]いた（　）の木[き]のテーブルを置[お]きました。',
        [
          ['茶色[ちゃいろ]', '茶色[ちゃいろ]'],
          ['青[あお]い', '青[あお]い'],
          ['赤[あか]い', '赤[あか]い'],
          ['白[しろ]い', '白[しろ]い'],
        ],
        0,
        [
          ['Tepat! Di depan の kita butuh kata benda warna, yaitu 茶色 (cokelat).', 'Correct! Before の we need a noun color, 茶色 (brown), which naturally fits a wooden table.'],
          ['青い adalah kata sifat -i, tidak diikuti の sebelum kata benda.', '青い is an i-adjective and does not take の before a noun.'],
          ['赤い adalah kata sifat -i.', '赤い is an i-adjective.'],
          ['白い adalah kata sifat -i.', '白い is an i-adjective.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V715',
    meaning: ['hijau; pepohonan hijau', 'green; greenery'],
    usage: [
      'Kata benda untuk warna hijau (緑のセーター) maupun alam/pepohonan hijau (緑が多い町 = kota yang asri penuh pepohonan). Tidak pernah berbentuk 緑い!',
      'Noun for the color green (緑のセーター) and natural greenery (緑が多い町 = a leafy town). Never takes an -i ending (never 緑い!).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '緑[みどり]が多[おお]い町[まち]', translation: ['kota yang banyak pepohonan hijaunya', 'a town with lots of greenery'] },
        { ja: '緑[みどり]の葉[は]', translation: ['daun hijau', 'green leaves'] },
      ],
      trap: {
        wrong: '緑いシャツ',
        right: '緑のシャツ',
        note: [
          'Berbeda dengan 青い/赤い/白い/黒い, kata warna 緑 adalah kata benda sehingga wajib memakai の saat menerangkan benda (緑の〜).',
          'Unlike 青い/赤い/白い/黒い, 緑 is a noun and must connect to another noun with の (緑の〜).',
        ],
      },
      kanjiLinks: [{ character: '緑', meaning: ['hijau', 'green'] }],
    },
    examples: [
      {
        context: ['Lingkungan sekitar', 'Neighborhood'],
        ja: 'この辺[あた]りは緑[みどり]が多[おお]くて、空気[くうき]がとてもきれいです。',
        translation: ['Di sekitar sini banyak pepohonan hijau dan udaranya sangat bersih.', 'There is a lot of greenery around here and the air is very clean.'],
      },
      {
        context: ['Memilih pakaian', 'Picking an outfit'],
        ja: '今日[きょう]は緑[みどり]のセーターを着[き]て出[で]かけました。',
        translation: ['Hari ini saya keluar memakai sweter hijau.', 'Today I went out wearing a green sweater.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 緑[みどり].', 'Choose the right meaning for 緑[みどり].'],
        '緑[みどり]',
        [
          ['hijau', 'green'],
          ['ungu', 'purple'],
          ['cokelat', 'brown'],
          ['biru', 'blue'],
        ],
        0,
        [
          ['Benar! 緑[みどり] berarti hijau atau pepohonan hijau.', 'Correct! 緑[みどり] means green or greenery.'],
          ['Ungu adalah 紫[むらさき].', 'Purple is 紫[むらさき].'],
          ['Cokelat adalah 茶色[ちゃいろ].', 'Brown is 茶色[ちゃいろ].'],
          ['Biru adalah 青[あお]い.', 'Blue is 青[あお]い.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih cara menggabungkan 緑 dengan かばん yang benar.', 'Choose the grammatically correct way to say "green bag".'],
        'あの（　）は私[わたし]のです。',
        [
          ['緑[みどり]のかばん', '緑[みどり]のかばん'],
          ['緑[みどり]いかばん', '緑[みどり]いかばん'],
          ['緑[みどり]なかばん', '緑[みどり]なかばん'],
          ['緑[みどり]をかばん', '緑[みどり]をかばん'],
        ],
        0,
        [
          ['Tepat! 緑 adalah kata benda warna, jadi harus memakai の: 緑のかばん.', 'Correct! 緑 is a noun color, so it connects with の: 緑のかばん.'],
          ['緑 tidak pernah punya bentuk -i (緑い salah).', '緑 never takes an -i ending.'],
          ['緑 bukan kata sifat -na.', '緑 is not a na-adjective.'],
          ['を tidak dipakai untuk menghubungkan dua kata benda.', 'を does not link two nouns.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V716',
    meaning: ['ungu', 'purple; violet'],
    usage: [
      'Kata benda untuk warna ungu (紫の花 = bunga ungu; 紫色 = warna ungu). Sama seperti 緑, sambungkan dengan の saat menerangkan benda.',
      'Noun for the color purple (紫の花 = purple flower; 紫色 = purple color). Just like 緑, connect it to nouns with の.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '紫[むらさき]の花[はな]', translation: ['bunga ungu', 'purple flower'] },
        { ja: '紫色[むらさきいろ]', translation: ['warna ungu', 'purple color'] },
      ],
      kanjiLinks: [{ character: '紫', meaning: ['ungu', 'purple'] }],
    },
    examples: [
      {
        context: ['Melihat kebun bunga', 'At a flower park'],
        ja: '北海道[ほっかいどう]の夏[なつ]は、紫[むらさき]のラベンダーがとてもきれいです。',
        translation: ['Musim panas di Hokkaido terkenal dengan lavender ungu yang sangat indah.', 'In summer in Hokkaido, the purple lavender is gorgeous.'],
      },
      {
        context: ['Berbelanja tas', 'Shopping for a bag'],
        ja: '母[はは]の誕生日[たんじょうび]に、紫[むらさき]のスカーフをプレゼントしました。',
        translation: ['Pada ulang tahun ibu, saya menghadiahkan syal berwarna ungu.', 'For my mother’s birthday, I gave her a purple scarf.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 紫[むらさき].', 'Choose the right meaning for 紫[むらさき].'],
        '紫[むらさき]',
        [
          ['ungu', 'purple'],
          ['hijau', 'green'],
          ['cokelat', 'brown'],
          ['kuning', 'yellow'],
        ],
        0,
        [
          ['Benar! 紫[むらさき] berarti ungu.', 'Correct! 紫[むらさき] means purple.'],
          ['Hijau adalah 緑[みどり].', 'Green is 緑[みどり].'],
          ['Cokelat adalah 茶色[ちゃいろ].', 'Brown is 茶色[ちゃいろ].'],
          ['Kuning adalah 黄色[きいろ]い.', 'Yellow is 黄色[きいろ]い.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang warna buah anggur atau terong.', 'Complete this sentence about the color of grapes.'],
        'このぶどうは濃[こ]い（　）色[いろ]をしていて、とても甘[あま]そうです。',
        [
          ['紫[むらさき]', '紫[むらさき]'],
          ['白[しろ]', '白[しろ]'],
          ['茶[ちゃ]', '茶[ちゃ]'],
          ['黄[き]', '黄[き]'],
        ],
        0,
        [
          ['Benar! 濃い紫色 berarti warna ungu tua.', 'Correct! 濃い紫色 means deep purple.'],
          ['白色 berarti warna putih.', '白色 means white.'],
          ['茶色 berarti warna cokelat.', '茶色 means brown.'],
          ['黄色 berarti warna kuning.', '黄色 means yellow.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V717',
    meaning: ['paling; nomor satu', 'most; number one'],
    usage: [
      'Kata keterangan superlatif untuk menyatakan "yang paling" dalam pola 〈kelompok〉の中で〈X〉が一番〈kata sifat〉 (contoh: 果物の中でりんごが一番好きです).',
      'Superlative adverb meaning "the most" in the pattern 〈group〉の中で〈X〉が一番〈adjective〉 (e.g., 果物の中でりんごが一番好きです).',
    ],
    guide: {
      pos: 'adverb',
      register: 'neutral',
      collocations: [
        { ja: '一番[いちばん]好[す]き', translation: ['paling suka', 'like the most'] },
        { ja: '一番[いちばん]近[ちか]い駅[えき]', translation: ['stasiun terdekat', 'the nearest station'] },
      ],
      kanjiLinks: [
        { character: '一', meaning: ['satu', 'one'] },
        { character: '番', meaning: ['nomor; urutan', 'number; turn'] },
      ],
    },
    examples: [
      {
        context: ['Membandingkan musim', 'Comparing seasons'],
        ja: '一年[いちねん]で八月[はちがつ]が一番[いちばん]暑[あつ]いです。',
        translation: ['Dalam setahun, bulan Agustus adalah yang paling panas.', 'August is the hottest month of the year.'],
      },
      {
        context: ['Bertanya makanan favorit', 'Asking favorite food'],
        ja: '日本料理[にほんりょうり]の中[なか]で、何[なに]が一番[いちばん]好[す]きですか。',
        translation: ['Di antara masakan Jepang, apa yang paling Anda sukai?', 'Among Japanese dishes, which do you like the best?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 一番[いちばん].', 'Choose the right meaning for 一番[いちばん].'],
        '一番[いちばん]',
        [
          ['paling; nomor satu', 'most; number one'],
          ['barangkali', 'probably'],
          ['yang mana (dari dua)', 'which of two'],
          ['sedikit', 'a little'],
        ],
        0,
        [
          ['Benar! 一番[いちばん] berarti paling atau nomor satu.', 'Correct! 一番[いちばん] means most or number one.'],
          ['Barangkali adalah たぶん.', 'Probably is たぶん.'],
          ['Yang mana dari dua pilihan adalah どちら.', 'Which of two is どちら.'],
          ['Sedikit adalah 少[すこ]し.', 'A little is 少[すこ]し.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat superlatif tentang kelas yang paling besar.', 'Complete this superlative sentence about the largest room.'],
        'この建物[たてもの]の中[なか]で、三階[さんがい]の部屋[へや]が（　）広[ひろ]いです。',
        [
          ['一番[いちばん]', '一番[いちばん]'],
          ['たぶん', 'たぶん'],
          ['どちら', 'どちら'],
          ['どっち', 'どっち'],
        ],
        0,
        [
          ['Tepat! 一番広いです berarti yang paling luas.', 'Correct! 一番広いです means the most spacious.'],
          ['たぶん berarti mungkin/barangkali.', 'たぶん means probably.'],
          ['どちら adalah kata tanya untuk dua pilihan.', 'どちら is a question word for two options.'],
          ['どっち adalah bentuk santai dari どちら.', 'どっち is the casual form of どちら.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V718',
    meaning: ['yang mana (dari dua pilihan); arah mana', 'which (of two); which way'],
    usage: [
      'Kata tanya sopan untuk membandingkan DUA pilihan dalam pola AとBと、どちらが〈sifat〉ですか (antara A dan B, mana yang lebih ...?). Juga dipakai sebagai bentuk sopan dari どこ (arah/asal).',
      'Polite question word comparing TWO options in the pattern AとBと、どちらが〈adj〉ですか (between A and B, which is more ...?). Also a polite form of どこ (where/which way).',
    ],
    guide: {
      pos: 'pronoun',
      register: 'polite',
      collocations: [
        { ja: 'どちらが好[す]きですか', translation: ['lebih suka yang mana?', 'which one do you prefer?'] },
        { ja: 'コーヒーと紅茶[こうちゃ]とどちら', translation: ['kopi atau teh hitam, yang mana', 'coffee or black tea, which one'] },
      ],
      nuance: [
        {
          compareTerm: 'どっち',
          diff: [
            'どちら adalah bentuk standar/sopan yang aman untuk semua lawan bicara; どっち adalah bentuk santai yang dipakai bersama teman dekat atau keluarga.',
            'どちら is the standard polite form safe with anyone; どっち is the casual form used with close friends or family.',
          ],
        },
      ],
    },
    examples: [
      {
        context: ['Menawarkan minuman ke tamu', 'Offering drinks to a guest'],
        ja: '熱[あつ]いお茶[ちゃ]と冷[つめ]たいお茶[ちゃ]と、どちらがいいですか。',
        translation: ['Teh panas atau teh dingin, Anda lebih berkenan yang mana?', 'Between hot tea and iced tea, which would you prefer?'],
      },
      {
        context: ['Membandingkan musim', 'Comparing seasons'],
        ja: '春[はる]と秋[あき]と、どちらが好[す]きですか。',
        translation: ['Antara musim semi dan musim gugur, mana yang lebih Anda sukai?', 'Between spring and autumn, which do you like better?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk どちら.', 'Choose the right meaning for どちら.'],
        'どちら',
        [
          ['yang mana (dari dua pilihan)', 'which (of two options)'],
          ['paling', 'most'],
          ['barangkali', 'maybe'],
          ['siapa saja', 'anyone'],
        ],
        0,
        [
          ['Benar! どちら berarti yang mana (di antara dua pilihan, sopan).', 'Correct! どちら means which of two options (polite).'],
          ['Paling adalah 一番[いちばん].', 'Most is 一番[いちばん].'],
          ['Barangkali adalah たぶん.', 'Maybe is たぶん.'],
          ['Siapa saja adalah だれでも.', 'Anyone is だれでも.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi pertanyaan sopan staf toko saat membandingkan dua ukuran.', 'Complete a clerk’s polite question comparing two sizes.'],
        '大[おお]きいサイズと小[ちい]さいサイズと、（　）になさいますか。',
        [
          ['どちら', 'どちら'],
          ['どっち', 'どっち'],
          ['一番[いちばん]', '一番[いちばん]'],
          ['たぶん', 'たぶん'],
        ],
        0,
        [
          ['Tepat! Kepada pelanggan, staf selalu memakai bentuk sopan どちら.', 'Correct! Speaking to a customer, staff use the polite form どちら.'],
          ['どっち terlalu santai untuk staf toko kepada pelanggan.', 'どっち is too casual for store staff addressing a customer.'],
          ['一番 berarti paling.', '一番 means most.'],
          ['たぶん berarti barangkali.', 'たぶん means probably.'],
        ],
        { skill: 'nuance' },
      ),
    ],
  },
  {
    id: 'V719',
    meaning: ['yang mana (santai, dari dua pilihan)', 'which one (casual, of two)'],
    usage: [
      'Bentuk percakapan santai dari どちら untuk menanyakan pilihan di antara dua hal kepada teman dekat atau keluarga (どっちにする？ = pilih yang mana?).',
      'Casual spoken counterpart to どちら for choosing between two options with friends or family (どっちにする？ = which one will you pick?).',
    ],
    guide: {
      pos: 'pronoun',
      register: 'casual',
      collocations: [
        { ja: 'どっちがいい？', translation: ['bagusan yang mana?', 'which one is better?'] },
        { ja: 'どっちにする？', translation: ['mau pilih yang mana?', 'which one are you going with?'] },
      ],
    },
    examples: [
      {
        context: ['Memilih menu bersama teman', 'Choosing lunch with a friend'],
        ja: '今日[きょう]のお昼[ひる]、ラーメンとカレー、どっちがいい？',
        translation: ['Makan siang hari ini, ramen atau kari, kamu mau yang mana?', 'For lunch today, ramen or curry—which do you feel like?'],
      },
      {
        context: ['Memilih warna baju', 'Picking a shirt color'],
        ja: '赤[あか]と青[あお]、どっちが似合[にあ]うと思[おも]う？',
        translation: ['Merah atau biru, menurutmu mana yang lebih cocok?', 'Red or blue—which one do you think suits me better?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk どっち.', 'Choose the right meaning for どっち.'],
        'どっち',
        [
          ['yang mana (santai)', 'which one (casual)'],
          ['paling', 'most'],
          ['mungkin', 'probably'],
          ['semuanya', 'all of them'],
        ],
        0,
        [
          ['Benar! どっち adalah bentuk santai dari どちら (yang mana dari dua pilihan).', 'Correct! どっち is the casual form of どちら (which of two).'],
          ['Paling adalah 一番[いちばん].', 'Most is 一番[いちばん].'],
          ['Mungkin adalah たぶん.', 'Probably is たぶん.'],
          ['Semuanya adalah 全部[ぜんぶ].', 'All of them is 全部[ぜんぶ].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi obrolan santai dua sahabat di stasiun.', 'Complete this casual chat between two close friends at the station.'],
        'バスと電車[でんしゃ]、（　）が早[はや]いかな。',
        [
          ['どっち', 'どっち'],
          ['たぶん', 'たぶん'],
          ['一番[いちばん]', '一番[いちばん]'],
          ['季節[きせつ]', '季節[きせつ]'],
        ],
        0,
        [
          ['Tepat! どっちが早いかな sangat alami dalam percakapan santai membandingkan dua moda transportasi.', 'Correct! どっちが早いかな sounds completely natural when casually comparing two transit options.'],
          ['たぶん berarti barangkali.', 'たぶん means probably.'],
          ['一番 dipakai untuk membandingkan tiga hal atau lebih.', '一番 is used when comparing three or more items.'],
          ['季節 berarti musim.', '季節 means season.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V720',
    meaning: ['barangkali; mungkin; kemungkinan besar', 'probably; maybe'],
    usage: [
      'Menyatakan dugaan pembicara dengan tingkat keyakinan cukup tinggi (sekitar 70–80%). Sangat sering berpasangan dengan と思います atau でしょう (たぶん晴れると思います).',
      'Expresses a speaker’s fairly confident guess (around 70–80% likely). Very frequently pairs with と思います or でしょう (たぶん晴れると思います).',
    ],
    guide: {
      pos: 'adverb',
      register: 'neutral',
      collocations: [
        { ja: 'たぶん大丈夫[だいじょうぶ]です', translation: ['kemungkinan besar tidak apa-apa', 'it is probably fine'] },
        { ja: 'たぶん雨[あめ]が降[ふ]ると思[おも]います', translation: ['mungkin akan turun hujan', 'I think it will probably rain'] },
      ],
    },
    examples: [
      {
        context: ['Memperkirakan cuaca', 'Guessing the weather'],
        ja: '黒[くろ]い雲[くも]が多[おお]いから、午後[ごご]はたぶん雨[あめ]になると思[おも]います。',
        translation: ['Karena awan hitamnya banyak, siang nanti kemungkinan besar akan hujan.', 'There are lots of dark clouds, so it will probably rain this afternoon.'],
      },
      {
        context: ['Memperkirakan jam tiba', 'Estimating arrival'],
        ja: '道[みち]がすいているので、たぶん三時[さんじ]までに着[つ]くでしょう。',
        translation: ['Karena jalannya lancar, barangkali kita akan sampai sebelum pukul tiga.', 'Traffic is light, so we will probably arrive by three o’clock.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk たぶん.', 'Choose the right meaning for たぶん.'],
        'たぶん',
        [
          ['barangkali; mungkin', 'probably; maybe'],
          ['paling', 'most'],
          ['yang mana', 'which one'],
          ['selalu', 'always'],
        ],
        0,
        [
          ['Benar! たぶん berarti barangkali atau kemungkinan besar.', 'Correct! たぶん means probably or maybe.'],
          ['Paling adalah 一番[いちばん].', 'Most is 一番[いちばん].'],
          ['Yang mana adalah どちら / どっち.', 'Which one is どちら / どっち.'],
          ['Selalu adalah いつも.', 'Always is いつも.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat dugaan tentang kehadiran teman berikut.', 'Complete this guess about whether a friend will come.'],
        'ケンさんは昨日[きのう]熱[ねつ]があったから、今日[きょう]は（　）休[やす]むと思[おも]います。',
        [
          ['たぶん', 'たぶん'],
          ['一番[いちばん]', '一番[いちばん]'],
          ['どちら', 'どちら'],
          ['どっち', 'どっち'],
        ],
        0,
        [
          ['Tepat! たぶん〜と思います adalah pola baku menyatakan dugaan.', 'Correct! たぶん〜と思います is the standard pattern for expressing a guess.'],
          ['一番 berarti paling.', '一番 means most.'],
          ['どちら adalah kata tanya untuk dua pilihan.', 'どちら is a question word for two options.'],
          ['どっち adalah bentuk santai dari どちら.', 'どっち is the casual form of どちら.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
];
