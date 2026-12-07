// JLPT N4 Unit 07 — Syarat dan pengandaian I (Conditions & Weather/Climate)
// Single-source bilingual authored module (35 items: V211–V245).
import { bilingualQ } from '../bilingual-unit.mjs';

export default [
  {
    id: 'V211',
    meaning: ['informasi cuaca / meteorologi', 'meteorological information; weather bulletin'],
    usage: [
      'Istilah resmi yang sering terdengar di berita TV, radio, dan peringatan Badan Meteorologi Jepang saat melaporkan perubahan cuaca penting atau bencana (最新の気象情報 = info cuaca terbaru).',
      'Official term heard on TV news, radio, and Japan Meteorological Agency advisories for weather updates and alerts (最新の気象情報 = latest weather bulletin).',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: '最新[さいしん]の気象情報[きしょうじょうほう]', translation: ['informasi cuaca terbaru', 'the latest meteorological update'] },
        { ja: '気象情報[きしょうじょうほう]を確認[かくにん]する', translation: ['mengecek informasi cuaca', 'to check weather advisories'] },
      ],
      kanjiLinks: [
        { character: '気', meaning: ['udara; cuaca', 'air; atmosphere'] },
        { character: '象', meaning: ['fenomena', 'phenomenon'] },
        { character: '情', meaning: ['keadaan', 'circumstances'] },
        { character: '報', meaning: ['laporan', 'report'] },
      ],
    },
    examples: [
      {
        context: ['Mendaki gunung', 'Mountain hiking'],
        ja: '山[やま]へ登[のぼ]る前[まえ]は、必[かなら]ず最新[さいしん]の気象情報[きしょうじょうほう]を確認[かくにん]してください。',
        translation: ['Sebelum mendaki gunung, pastikan selalu mengecek informasi cuaca terbaru.', 'Before climbing a mountain, be sure to check the latest weather information.'],
      },
      {
        context: ['Saat topan mendekat', 'As a typhoon approaches'],
        ja: 'テレビで気象情報[きしょうじょうほう]を見[み]ながら、明日[あした]の出発[しゅっぱつ]時間[じかん]を相談[そうだん]しました。',
        translation: ['Sambil melihat berita cuaca di TV, kami mendiskusikan jam keberangkatan besok.', 'Watching the weather report on TV, we discussed tomorrow’s departure time.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 気象情報[きしょうじょうほう].', 'Choose the correct reading for 気象情報[きしょうじょうほう].'],
        '気象情報[きしょうじょうほう]',
        [
          ['きしょうじょうほう', 'きしょうじょうほう'],
          ['きぞうじょうほう', 'きぞうじょうほう'],
          ['きしょじょほう', 'きしょじょほう'],
          ['けしょうじょうほう', 'けしょうじょうほう'],
        ],
        0,
        [
          ['Benar! 気象情報 dibaca きしょうじょうほう.', 'Correct! 気象情報 is read きしょうじょうほう.'],
          ['象 dibaca しょう di sini, bukan ぞう (gajah).', '象 is read しょう here, not ぞう (elephant).'],
          ['Ketiga suku kata しょう・じょう・ほう memakai vokal panjang.', 'しょう, じょう, and ほう all have long vowels.'],
          ['けしょう adalah 化粧 (riasan/makeup).', 'けしょう is 化粧 (makeup).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Sebelum berangkat berkemah akhir pekan, Anda memeriksa buletin cuaca resmi. Lengkapi kalimatnya.', 'Before leaving for a weekend camping trip, you check the official weather bulletin. Complete the sentence.'],
        'キャンプに出[で]かける前[まえ]に、アプリで最新[さいしん]の（　）をチェックしておきました。',
        [
          ['気象情報[きしょうじょうほう]', '気象情報[きしょうじょうほう]'],
          ['降水量[こうすいりょう]', '降水量[こうすいりょう]'],
          ['暖房[だんぼう]', '暖房[だんぼう]'],
          ['積雪[せきせつ]', '積雪[せきせつ]'],
        ],
        0,
        [
          ['Tepat! 最新の気象情報 berarti informasi cuaca terbaru.', 'Spot on! 最新の気象情報 means the latest weather information.'],
          ['降水量 berarti curah hujan.', '降水量 means precipitation amount.'],
          ['暖房 berarti pemanas ruangan.', '暖房 means heating.'],
          ['積雪 berarti timbunan salju.', '積雪 means snow accumulation.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V212',
    meaning: ['kondisi cuaca (formal)', 'weather conditions (formal)'],
    usage: [
      'Menyatakan kondisi cuaca secara lebih formal dan tertulis dibanding 天気, sering muncul di pengumuman pembatalan acara atau transportasi (悪天候のため中止 = dibatalkan karena cuaca buruk).',
      'A more formal, written word for weather conditions than 天気, common in event cancellations and travel notices (悪天候のため中止 = canceled due to bad weather).',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: '悪[あく]天候[てんこう]のため中止[ちゅうし]', translation: ['dibatalkan karena cuaca buruk', 'canceled due to inclement weather'] },
        { ja: '天候[てんこう]が回復[かいふく]する', translation: ['kondisi cuaca membaik', 'the weather clears up'] },
      ],
      nuance: [
        {
          compareTerm: '気候',
          compareReading: 'きこう',
          diff: [
            '天候[てんこう] adalah kondisi cuaca dalam rentang pendek (beberapa jam/hari), sedangkan 気候[きこう] adalah iklim jangka panjang suatu wilayah sepanjang tahun.',
            '天候[てんこう] refers to short-term weather over hours or days, while 気候[きこう] is the long-term climate of a region.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '天', meaning: ['langit', 'sky'] },
        { character: '候', meaning: ['keadaan musim/cuaca', 'weather; season'] },
      ],
    },
    examples: [
      {
        context: ['Pengumuman acara', 'Event announcement'],
        ja: '天候[てんこう]が悪[わる]い場合[ばあい]は、花火[はなび]大会[たいかい]を来週[らいしゅう]に延期[えんき]します。',
        translation: ['Jika kondisi cuaca buruk, festival kembang api akan ditunda ke minggu depan.', 'If weather conditions are poor, the fireworks festival will be postponed to next week.'],
      },
      {
        context: ['Di bandara', 'At the airport'],
        ja: '悪[あく]天候[てんこう]の影響[えいきょう]で、いくつか飛行機[ひこうき]が遅[おく]れています。',
        translation: ['Akibat pengaruh cuaca buruk, beberapa penerbangan mengalami keterlambatan.', 'Due to inclement weather, several flights are delayed.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 天候[てんこう].', 'Choose the correct reading for 天候[てんこう].'],
        '天候[てんこう]',
        [
          ['てんこう', 'てんこう'],
          ['てんき', 'てんき'],
          ['てんごう', 'てんごう'],
          ['てんこ', 'てんこ'],
        ],
        0,
        [
          ['Benar! 天候 dibaca てんこう.', 'Correct! 天候 is read てんこう.'],
          ['てんき adalah 天気.', 'てんき is 天気.'],
          ['候 dibaca こう tanpa tenten.', '候 is unvoiced こう.'],
          ['候 memakai vokal panjang こう.', '候 has a long vowel こう.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Turnamen luar ruangan dapat dibatalkan sewaktu-waktu bila cuaca memburuk. Lengkapi kalimatnya.', 'An outdoor tournament may be canceled if weather conditions worsen. Complete the sentence.'],
        '（　）が急[きゅう]に悪[わる]くなったら、試合[しあい]は体育館[たいいくかん]で行[おこな]います。',
        [
          ['天候[てんこう]', '天候[てんこう]'],
          ['気候[きこう]', '気候[きこう]'],
          ['季節[きせつ]', '季節[きせつ]'],
          ['自然[しぜん]', '自然[しぜん]'],
        ],
        0,
        [
          ['Tepat! 天候 dipakai untuk kondisi cuaca jangka pendek yang bisa berubah mendadak.', 'Correct! 天候 refers to short-term weather that can change suddenly.'],
          ['気候 adalah iklim tahunan, tidak berubah mendadak dalam sehari.', '気候 is long-term climate, which does not change suddenly in a day.'],
          ['季節 berarti musim.', '季節 means season.'],
          ['自然 berarti alam.', '自然 means nature.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V213',
    meaning: ['suhu udara', 'air temperature'],
    usage: [
      'Khusus menyatakan suhu udara di luar ruangan dalam laporan cuaca (最高気温 = suhu tertinggi, 気温が下がる = suhu udara turun). Berbeda dengan 温度 yang mencakup suhu air/benda/ruangan.',
      'Specifically refers to atmospheric/outdoor air temperature (最高気温 = high temperature, 気温が下がる = temperature drops), unlike 温度 which applies to water, objects, or rooms.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '気温[きおん]が下[さ]がる', translation: ['suhu udara turun', 'the temperature drops'] },
        { ja: '最高[さいこう]気温[きおん]', translation: ['suhu udara tertinggi', 'daily high temperature'] },
      ],
      kanjiLinks: [
        { character: '気', meaning: ['udara', 'air'] },
        { character: '温', meaning: ['hangat; suhu', 'warmth; temperature'] },
      ],
    },
    examples: [
      {
        context: ['Pergantian musim', 'Change of seasons'],
        ja: '朝[あさ]と夜[よる]で気温[きおん]の差[さ]が大[おお]きいので、上着[うわぎ]を持[も]って行[い]くといいですよ。',
        translation: ['Karena perbedaan suhu udara pagi dan malam besar, sebaiknya bawa jaket ya.', 'The temperature gap between morning and night is wide, so bringing a jacket is a good idea.'],
      },
      {
        context: ['Prakiraan cuaca', 'Weather forecast'],
        ja: '明日[あした]の最高[さいこう]気温[きおん]は三十度[さんじゅうど]を超[こ]える予想[よそう]です。',
        translation: ['Suhu udara tertinggi besok diperkirakan melampaui tiga puluh derajat.', 'Tomorrow’s high temperature is expected to exceed 30 degrees.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 気温[きおん].', 'Choose the correct reading for 気温[きおん].'],
        '気温[きおん]',
        [
          ['きおん', 'きおん'],
          ['きうん', 'きうん'],
          ['けおん', 'けおん'],
          ['きあつ', 'きあつ'],
        ],
        0,
        [
          ['Benar! 気温 dibaca きおん.', 'Correct! 気温 is read きおん.'],
          ['温 dibaca おん, bukan うん.', '温 is read おん, not うん.'],
          ['気 dibaca き, bukan け.', '気 is read き, not け.'],
          ['きあつ adalah 気圧 (tekanan udara).', 'きあつ is 気圧 (atmospheric pressure).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Bila suhu udara malam ini turun di bawah nol derajat, jalanan bisa membeku. Lengkapi kalimatnya.', 'If the air temperature drops below zero tonight, the roads may freeze. Complete the sentence.'],
        '今夜[こんや]は（　）が零度[れいど]以下[いか]になれば、道路[どうろ]が凍[こお]るかもしれません。',
        [
          ['気温[きおん]', '気温[きおん]'],
          ['湿度[しつど]', '湿度[しつど]'],
          ['降水量[こうすいりょう]', '降水量[こうすいりょう]'],
          ['強風[きょうふう]', '強風[きょうふう]'],
        ],
        0,
        [
          ['Tepat! 気温が零度以下 berarti suhu udara di bawah 0°C.', 'Spot on! 気温が零度以下 means air temperature at or below 0°C.'],
          ['湿度 adalah kelembapan udara (%).', '湿度 is humidity (%).'],
          ['降水量 adalah curah hujan (mm).', '降水量 is precipitation (mm).'],
          ['強風 adalah angin kencang.', '強風 is strong wind.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V214',
    meaning: ['kelembapan udara', 'humidity'],
    usage: [
      'Menyatakan tingkat uap air di udara (湿度が高い = kelembapan tinggi/gerah, 湿度が低い = udara kering). Sangat sering disebut saat musim hujan (梅雨) dan musim dingin di Jepang.',
      'Indicates moisture levels in the air (湿度が高い = high humidity, 湿度が低い = low humidity/dry). Frequently mentioned during Japan’s rainy season and dry winters.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '湿度[しつど]が高[たか]い', translation: ['kelembapannya tinggi', 'humidity is high'] },
        { ja: '湿度[しつど]を保[たも]つ', translation: ['menjaga kelembapan', 'to maintain humidity'] },
      ],
      kanjiLinks: [
        { character: '湿', meaning: ['lembap', 'damp; humid'] },
        { character: '度', meaning: ['derajat; tingkat', 'degree; level'] },
      ],
    },
    examples: [
      {
        context: ['Musim hujan Jepang', 'Japanese rainy season'],
        ja: '梅雨[つゆ]の時期[じき]は湿度[しつど]が高[たか]くて、洗濯物[せんたくもの]がなかなか乾[かわ]きません。',
        translation: ['Saat musim hujan kelembapan sangat tinggi sehingga jemuran sulit kering.', 'During the rainy season the humidity is so high that laundry barely dries.'],
      },
      {
        context: ['Musim dingin', 'Winter health'],
        ja: '冬[ふゆ]は暖房[だんぼう]をつけると湿度[しつど]が下[さ]がるので、加湿器[かしつき]を使[つか]っています。',
        translation: ['Di musim dingin, menyalakan pemanas membuat kelembapan turun, jadi saya memakai pelembap udara.', 'In winter, running the heater lowers humidity, so I use a humidifier.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 湿度[しつど].', 'Choose the correct reading for 湿度[しつど].'],
        '湿度[しつど]',
        [
          ['しつど', 'しつど'],
          ['しめど', 'しめど'],
          ['しつと', 'しつと'],
          ['じつど', 'じつど'],
        ],
        0,
        [
          ['Benar! 湿度 dibaca しつど.', 'Correct! 湿度 is read しつど.'],
          ['湿 memakai on-yomi しつ, bukan kun-yomi しめ.', '湿 uses on-yomi しつ, not kun-yomi しめ.'],
          ['度 dibaca ど (bersuara), bukan と.', '度 is voiced ど, not と.'],
          ['湿 dibaca しつ tanpa tenten.', '湿 is unvoiced しつ.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Meskipun suhunya tidak terlalu ekstrem, udara terasa sangat lengket karena kelembapannya 85%. Lengkapi kalimatnya.', 'Even though the temperature is moderate, the air feels sticky because humidity is 85%. Complete the sentence.'],
        '今日[きょう]は（　）が八十五[はちじゅうご]パーセントもあって、とても蒸[む]し暑[あつ]いです。',
        [
          ['湿度[しつど]', '湿度[しつど]'],
          ['気温[きおん]', '気温[きおん]'],
          ['積雪[せきせつ]', '積雪[せきせつ]'],
          ['条件[じょうけん]', '条件[じょうけん]'],
        ],
        0,
        [
          ['Tepat! 湿度 dinyatakan dalam persen (%) dan menyebabkan rasa gerah.', 'Correct! 湿度 is measured in percent and causes muggy heat.'],
          ['気温 diukur dalam derajat (°C).', '気温 is measured in degrees.'],
          ['積雪 diukur dalam sentimeter/meter salju.', '積雪 is measured in snow depth.'],
          ['条件 berarti syarat.', '条件 means condition.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V215',
    meaning: ['prakiraan; meramalkan cuaca', 'forecast; to forecast'],
    usage: [
      'Menyatakan ramalan berbasis data tentang kejadian yang akan datang—paling dikenal dalam 天気予報 (prakiraan cuaca), tetapi juga dipakai untuk 桜の開花予報 (prakiraan mekarnya sakura). Dapat menjadi verba する.',
      'Data-based prediction of upcoming conditions—best known in 天気予報 (weather forecast) and also used in 開花予報 (blossom forecast). Functions as a する verb.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '天気[てんき]予報[よほう]を見[み]る', translation: ['melihat prakiraan cuaca', 'to check the weather forecast'] },
        { ja: '予報[よほう]が外[はず]れる', translation: ['prakiraannya meleset', 'the forecast turns out wrong'] },
      ],
      kanjiLinks: [
        { character: '予', meaning: ['sebelumnya', 'in advance'] },
        { character: '報', meaning: ['berita; laporan', 'report'] },
      ],
    },
    examples: [
      {
        context: ['Sebelum keluar rumah', 'Before leaving home'],
        ja: '天気[てんき]予報[よほう]によると、午後[ごご]から雨[あめ]が降[ふ]るそうなので傘[かさ]を持[も]って行[い]きます。',
        translation: ['Menurut prakiraan cuaca, sore nanti akan turun hujan, jadi saya membawa payung.', 'According to the weather forecast, it will rain from the afternoon, so I am taking an umbrella.'],
      },
      {
        context: ['Cuaca tak terduga', 'Unexpected weather'],
        ja: '晴[は]れの予報[よほう]だったのに、夕方[ゆうがた]に急[きゅう]に雷雨[らいう]になりました。',
        translation: ['Padahal prakiraannya cerah, tapi sore hari mendadak hujan petir.', 'Even though the forecast was for clear skies, a thunderstorm hit suddenly in the evening.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 予報[よほう].', 'Choose the correct reading for 予報[よほう].'],
        '予報[よほう]',
        [
          ['よほう', 'よほう'],
          ['ようほう', 'ようほう'],
          ['よぼう', 'よぼう'],
          ['よほ', 'よほ'],
        ],
        0,
        [
          ['Benar! 予報 dibaca よほう (よ pendek, ほう panjang).', 'Correct! 予報 is read よほう (short よ, long ほう).'],
          ['ようほう adalah 用法 (aturan pemakaian).', 'ようほう is 用法 (usage instructions).'],
          ['よぼう adalah 予防 (pencegahan penyakit/bencana)! Hati-hati tertukar.', 'よぼう is 予防 (prevention)—be careful!'],
          ['報 memakai vokal panjang ほう.', '報 has a long vowel ほう.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Menurut prakiraan cuaca pagi ini, angin sore nanti akan sangat kencang. Lengkapi kalimatnya.', 'According to this morning’s weather forecast, afternoon winds will be very strong. Complete the sentence.'],
        '今朝[けさ]の天気[てんき]（　）では、午後[ごご]から強風[きょうふう]に注意[ちゅうい]が必要[ひつよう]だそうです。',
        [
          ['予報[よほう]', '予報[よほう]'],
          ['季節[きせつ]', '季節[きせつ]'],
          ['冷房[れいぼう]', '冷房[れいぼう]'],
          ['場合[ばあい]', '場合[ばあい]'],
        ],
        0,
        [
          ['Tepat! 天気予報 berarti prakiraan cuaca.', 'Spot on! 天気予報 means weather forecast.'],
          ['季節 berarti musim.', '季節 means season.'],
          ['冷房 berarti pendingin ruangan (AC).', '冷房 means air conditioning.'],
          ['場合 berarti kasus/situasi.', '場合 means case/situation.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V216',
    meaning: ['topan; badai taifun', 'typhoon'],
    usage: [
      'Menyebut badai tropis besar yang sering melanda Jepang pada akhir musim panas hingga musim gugur (台風が近づく = topan mendekat, 台風が上陸する = topan mendarat).',
      'Refers to the tropical cyclones that frequently hit Japan from late summer through autumn (台風が近づく = a typhoon approaches, 台風が上陸する = makes landfall).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '台風[たいふう]が近[ちか]づく', translation: ['topan mendekat', 'a typhoon approaches'] },
        { ja: '台風[たいふう]が過[す]ぎ去[さ]る', translation: ['topan berlalu', 'a typhoon passes'] },
      ],
      kanjiLinks: [
        { character: '台', meaning: ['pusat; panggung', 'platform; typhoon'] },
        { character: '風', meaning: ['angin', 'wind'] },
      ],
    },
    examples: [
      {
        context: ['Persiapan bencana', 'Storm preparation'],
        ja: '大型[おおがた]の台風[たいふう]が近[ちか]づいているので、食料[しょくりょう]と水[みず]を買[か]っておきました。',
        translation: ['Karena topan besar sedang mendekat, saya sudah membeli persediaan makanan dan air.', 'A large typhoon is approaching, so I stocked up on food and water.'],
      },
      {
        context: ['Transportasi umum', 'Public transit'],
        ja: 'もし明日[あした]の朝[あさ]も台風[たいふう]の影響[えいきょう]が残[のこ]ったら、電車[でんしゃ]が止[と]まるかもしれません。',
        translation: ['Jika besok pagi pengaruh topan masih terasa, kereta mungkin akan berhenti beroperasi.', 'If the typhoon’s effects linger tomorrow morning, trains may be suspended.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 台風[たいふう].', 'Choose the correct reading for 台風[たいふう].'],
        '台風[たいふう]',
        [
          ['たいふう', 'たいふう'],
          ['だいふう', 'だいふう'],
          ['たいかぜ', 'たいかぜ'],
          ['たいぷう', 'たいぷう'],
        ],
        0,
        [
          ['Benar! 台風 dibaca たいふう.', 'Correct! 台風 is read たいふう.'],
          ['台 dibaca たい (tanpa tenten) dalam 台風.', '台 is unvoiced たい in 台風.'],
          ['風 memakai on-yomi ふう.', '風 uses the on-yomi ふう.'],
          ['Bukan ぷう.', 'Not ぷう.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Sekolah diliburkan bila badai topan melintas langsung di atas kota. Lengkapi kalimatnya.', 'Schools close if a typhoon passes directly over the city. Complete the sentence.'],
        '（　）が上陸[じょうりく]した場合[ばあい]、午前中[ごぜんちゅう]の授業[じゅぎょう]は休講[きゅうこう]になります。',
        [
          ['台風[たいふう]', '台風[たいふう]'],
          ['霧[きり]', '霧[きり]'],
          ['秋晴[あきば]れ', '秋晴[あきば]れ'],
          ['春先[はるさき]', '春先[はるさき]'],
        ],
        0,
        [
          ['Benar! 台風が上陸する berarti topan mencapai daratan.', 'Correct! 台風が上陸する means a typhoon makes landfall.'],
          ['霧 berarti kabut.', '霧 means fog.'],
          ['秋晴れ berarti cuaca cerah musim gugur.', '秋晴れ means crisp, clear autumn weather.'],
          ['春先 berarti awal musim semi.', '春先 means early spring.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V217',
    meaning: ['gempa bumi', 'earthquake'],
    usage: [
      'Menyatakan guncangan tanah akibat aktivitas tektonik (地震が起きる = gempa terjadi, 地震に備える = bersiap menghadapi gempa). Perhatikan homofonnya: 自信 (percaya diri).',
      'Refers to seismic ground tremors (地震が起きる = an earthquake occurs, 地震に備える = prepare for earthquakes). Watch its homophone 自信 (self-confidence).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '地震[じしん]が起[お]きる', translation: ['gempa bumi terjadi', 'an earthquake strikes'] },
        { ja: '地震[じしん]に備[そな]える', translation: ['bersiap menghadapi gempa', 'to prepare for earthquakes'] },
      ],
      trap: {
        wrong: ['自信[じしん]が起[お]きたら机[つくえ]の下[した]に入[はい]る', '自信[じしん]が起[お]きたら机[つくえ]の下[した]に入[はい]る'],
        right: ['地震[じしん]が起[お]きたら机[つくえ]の下[した]に入[はい]る', '地震[じしん]が起[お]きたら机[つくえ]の下[した]に入[はい]る'],
        note: [
          '地震[じしん] (gempa bumi) dan 自信[じしん] (percaya diri) sama-sama dibaca じしん! Pastikan kanji 地 (bumi) + 震 (getar).',
          '地震[じしん] (earthquake) and 自信[じしん] (confidence) are both read じしん—check for 地 (earth) + 震 (quake)!',
        ],
      },
      kanjiLinks: [
        { character: '地', meaning: ['bumi; tanah', 'earth; ground'] },
        { character: '震', meaning: ['bergetar', 'quake; shake'] },
      ],
    },
    examples: [
      {
        context: ['Keselamatan gempa', 'Earthquake safety'],
        ja: 'もし大[おお]きな地震[じしん]が起[お]きたら、まず頭[あたま]を守[まも]って机[つくえ]の下[した]に隠[かく]れてください。',
        translation: ['Jika terjadi gempa besar, pertama-tama lindungi kepala dan berlindunglah di bawah meja.', 'If a big earthquake hits, first protect your head and get under a desk.'],
      },
      {
        context: ['Latihan evakuasi', 'Evacuation drill'],
        ja: 'このマンションでは年[ねん]に一度[いちど]、地震[じしん]を想定[そうてい]した避難[ひなん]訓練[くんれん]があります。',
        translation: ['Di apartemen ini ada latihan evakuasi gempa bumi sekali setahun.', 'This apartment building holds an earthquake evacuation drill once a year.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih kanji yang tepat untuk “gempa bumi” (じしん).', 'Choose the right kanji for “earthquake” (じしん).'],
        'じしん',
        [
          ['地震[じしん]', '地震[じしん]'],
          ['自信[じしん]', '自信[じしん]'],
          ['自身[じしん]', '自身[じしん]'],
          ['時震[じしん]', '時震[じしん]'],
        ],
        0,
        [
          ['Benar! 地震 (bumi bergetar) berarti gempa bumi.', 'Correct! 地震 (earth + quake) means earthquake.'],
          ['自信 berarti rasa percaya diri.', '自信 means self-confidence.'],
          ['自身 berarti diri sendiri.', '自身 means oneself.'],
          ['Bukan kata baku.', 'Not a real word.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Keluarga Anda menyiapkan tas darurat berisi senter dan air minum untuk berjaga-jaga bila gempa terjadi. Lengkapi kalimatnya.', 'Your family packs an emergency bag with a flashlight and water in case of an earthquake. Complete the sentence.'],
        '大[おお]きな（　）に備[そな]えて、玄関[げんかん]に防災[ぼうさい]リュックを置[お]いています。',
        [
          ['地震[じしん]', '地震[じしん]'],
          ['晴天[せいてん]', '晴天[せいてん]'],
          ['暖房[だんぼう]', '暖房[だんぼう]'],
          ['梅雨[つゆ]', '梅雨[つゆ]'],
        ],
        0,
        [
          ['Tepat! 大きな地震に備える berarti bersiap menghadapi gempa besar.', 'Spot on! 大きな地震に備える means preparing for a major earthquake.'],
          ['晴天 berarti langit cerah.', '晴天 means clear skies.'],
          ['暖房 berarti pemanas ruangan.', '暖房 means heating.'],
          ['梅雨 berarti musim hujan awal panas.', '梅雨 means rainy season.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V218',
    meaning: ['banjir', 'flood; flooding'],
    usage: [
      'Menyatakan luapan air sungai atau genangan besar akibat hujan lebat berkepanjangan (洪水警報 = peringatan banjir, 洪水が起きる = terjadi banjir).',
      'Refers to overflowing rivers or severe inundation from heavy rain (洪水警報 = flood warning, 洪水が起きる = flooding occurs).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '洪水[こうずい]警報[けいほう]', translation: ['peringatan bahaya banjir', 'flood warning'] },
        { ja: '洪水[こうずい]の被害[ひがい]', translation: ['kerusakan akibat banjir', 'flood damage'] },
      ],
      kanjiLinks: [
        { character: '洪', meaning: ['meluap; luas', 'deluge; vast'] },
        { character: '水', meaning: ['air', 'water'] },
      ],
    },
    examples: [
      {
        context: ['Berita bencana', 'Disaster news'],
        ja: '三日間[みっかかん]も大雨[おおあめ]が続[つづ]いたため、川[かわ]があふれて洪水[こうずい]になりました。',
        translation: ['Karena hujan deras berlangsung tiga hari berturut-turut, sungai meluap dan terjadi banjir.', 'Because heavy rain continued for three days, the river overflowed and caused a flood.'],
      },
      {
        context: ['Peta evakuasi', 'Hazard map'],
        ja: '川[かわ]の近[ちか]くに住[す]んでいるので、洪水[こうずい]のハザードマップで避難[ひなん]場所[ばしょ]を確認[かくにん]しました。',
        translation: ['Karena tinggal dekat sungai, saya mengecek lokasi evakuasi di peta rawan banjir.', 'Since I live near a river, I checked the shelter locations on the flood hazard map.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 洪水[こうずい].', 'Choose the correct reading for 洪水[こうずい].'],
        '洪水[こうずい]',
        [
          ['こうずい', 'こうずい'],
          ['こうすい', 'こうすい'],
          ['おおみず', 'おおみず'],
          ['こずい', 'こずい'],
        ],
        0,
        [
          ['Benar! 洪水 dibaca こうずい (水 mengalami rendaku menjadi ずい).', 'Correct! 洪水 is read こうずい (水 voices to ずい).'],
          ['こうすい adalah 香水 (parfum) atau 降水 (curah hujan).', 'こうすい is 香水 (perfume) or 降水 (precipitation).'],
          ['おおみず ditulis 大水, bukan 洪水.', 'おおみず is written 大水, not 洪水.'],
          ['洪 memakai vokal panjang こう.', '洪 has a long vowel こう.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Ponsel warga berbunyi menerima peringatan bahaya banjir saat hujan ekstrem. Lengkapi kalimatnya.', 'Residents’ phones chime with a flood warning during torrential rain. Complete the sentence.'],
        '川[かわ]の水位[すいい]が急[きゅう]に上[あ]がり、市内[しない]に（　）警報[けいほう]が出[で]ました。',
        [
          ['洪水[こうずい]', '洪水[こうずい]'],
          ['曇天[どんてん]', '曇天[どんてん]'],
          ['真夏[まなつ]', '真夏[まなつ]'],
          ['冷房[れいぼう]', '冷房[れいぼう]'],
        ],
        0,
        [
          ['Tepat! 洪水警報 berarti peringatan bahaya banjir.', 'Spot on! 洪水警報 means flood warning.'],
          ['曇天 berarti langit mendung.', '曇天 means overcast sky.'],
          ['真夏 berarti puncak musim panas.', '真夏 means midsummer.'],
          ['冷房 berarti pendingin ruangan.', '冷房 means air conditioning.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V219',
    meaning: ['langit cerah; cuaca terang benderang', 'clear skies; fine weather'],
    usage: [
      'Istilah tertulis/formal untuk cuaca cerah tanpa awan berarti, lawan kata dari 曇天 (晴天が続く = cuaca cerah berlanjut, 晴天に恵まれる = diberkati cuaca cerah).',
      'Formal/written term for bright, clear skies, the opposite of 曇天 (晴天が続く = clear weather continues, 晴天に恵まれる = blessed with clear skies).',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: '晴天[せいてん]に恵[めぐ]まれる', translation: ['diberkati cuaca cerah', 'to be blessed with fine weather'] },
        { ja: '晴天[せいてん]が続[つづ]く', translation: ['cuaca cerah berlanjut', 'clear skies continue'] },
      ],
      kanjiLinks: [
        { character: '晴', meaning: ['cerah', 'clear; sunny'] },
        { character: '天', meaning: ['langit', 'sky'] },
      ],
    },
    examples: [
      {
        context: ['Festival olahraga', 'Sports day'],
        ja: '運動会[うんどうかい]の当日[とうじつ]は雲[くも]ひとつない晴天[せいてん]に恵[めぐ]まれました。',
        translation: ['Pada hari festival olahraga, kami diberkati langit cerah tanpa segumpal awan pun.', 'On the day of the sports festival, we were blessed with cloudless clear skies.'],
      },
      {
        context: ['Liburan panjang', 'Long holiday'],
        ja: '連休[れんきゅう]中[ちゅう]はずっと晴天[せいてん]が続[つづ]き、どこも観光客[かんこうきゃく]でにぎわっていました。',
        translation: ['Selama libur panjang cuaca cerah terus berlanjut, sehingga setiap tempat ramai wisatawan.', 'Clear weather lasted all through the long holiday, and tourist spots were lively everywhere.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 晴天[せいてん].', 'Choose the correct reading for 晴天[せいてん].'],
        '晴天[せいてん]',
        [
          ['せいてん', 'せいてん'],
          ['はれてん', 'はれてん'],
          ['せいでん', 'せいでん'],
          ['しょうてん', 'しょうてん'],
        ],
        0,
        [
          ['Benar! 晴天 dibaca せいてん.', 'Correct! 晴天 is read せいてん.'],
          ['Memakai bacaan on-yomi せい, bukan はれ.', 'Uses on-yomi せい, not はれ.'],
          ['天 dibaca てん tanpa tenten.', '天 is unvoiced てん.'],
          ['しょうてん adalah 商店 (toko) atau 焦点 (fokus).', 'しょうてん is 商店 (shop) or 焦点 (focus).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Pada hari upacara kelulusan, cuaca begitu cerah dan indah. Lengkapi kalimatnya.', 'On graduation day, the weather was wonderfully bright and clear. Complete the sentence.'],
        '卒業式[そつぎょうしき]の日[ひ]はすばらしい（　）に恵[めぐ]まれ、外[そと]で記念[きねん]写真[しゃしん]を撮[と]りました。',
        [
          ['晴天[せいてん]', '晴天[せいてん]'],
          ['吹雪[ふぶき]', '吹雪[ふぶき]'],
          ['洪水[こうずい]', '洪水[こうずい]'],
          ['雨雲[あまぐも]', '雨雲[あまぐも]'],
        ],
        0,
        [
          ['Tepat! 晴天に恵まれる adalah kolokasi alami untuk cuaca cerah di hari penting.', 'Spot on! 晴天に恵まれる is a classic collocation for fine weather on a big day.'],
          ['吹雪 berarti badai salju.', '吹雪 means blizzard.'],
          ['洪水 berarti banjir.', '洪水 means flood.'],
          ['雨雲 berarti awan hujan.', '雨雲 means rain cloud.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V220',
    meaning: ['langit mendung; cuaca berawan pekat', 'cloudy skies; overcast weather'],
    usage: [
      'Istilah tertulis/formal untuk langit tertutup awan mendung, pasangan antonim langsung dari 晴天 (曇天が広がる = langit mendung membentang). Lebih formal daripada 曇り.',
      'Formal/written term for overcast skies, the direct antonym of 晴天 (曇天が広がる = overcast skies stretch out). More formal than 曇り.',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: '曇天[どんてん]が続[つづ]く', translation: ['cuaca mendung berlanjut', 'overcast weather continues'] },
        { ja: '曇天[どんてん]の空[そら]', translation: ['langit yang mendung', 'an overcast sky'] },
      ],
      kanjiLinks: [
        { character: '曇', meaning: ['mendung', 'cloudy'] },
        { character: '天', meaning: ['langit', 'sky'] },
      ],
    },
    examples: [
      {
        context: ['Cuaca musim dingin', 'Winter weather'],
        ja: '日本海[にほんかい]側[がわ]では、冬[ふゆ]になると曇天[どんてん]の日[ひ]が多[おお]くなります。',
        translation: ['Di sisi Laut Jepang, ketika musim dingin tiba, hari-hari mendung menjadi lebih banyak.', 'Along the Sea of Japan coast, overcast days become frequent in winter.'],
      },
      {
        context: ['Fotografi luar ruang', 'Outdoor photography'],
        ja: '朝[あさ]から曇天[どんてん]で暗[くら]かったため、富士山[ふじさん]の姿[すがた]は見[み]えませんでした。',
        translation: ['Karena sejak pagi langit mendung dan gelap, sosok Gunung Fuji tidak terlihat.', 'Because the sky was overcast and dim since morning, Mount Fuji was not visible.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 曇天[どんてん].', 'Choose the correct reading for 曇天[どんてん].'],
        '曇天[どんてん]',
        [
          ['どんてん', 'どんてん'],
          ['くもてん', 'くもてん'],
          ['とんてん', 'とんてん'],
          ['だんてん', 'だんてん'],
        ],
        0,
        [
          ['Benar! 曇天 dibaca どんてん.', 'Correct! 曇天 is read どんてん.'],
          ['Memakai bacaan on-yomi どん, bukan kun-yomi くも.', 'Uses on-yomi どん, not kun-yomi くも.'],
          ['どん bersuara (pakai tenten).', 'どん is voiced.'],
          ['Bukan だんてん.', 'Not だんてん.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Langit tertutup awan kelabu sejak pagi sehingga matahari tidak tampak. Lengkapi kalimatnya.', 'Gray clouds cover the sky since morning, hiding the sun. Complete the sentence.'],
        '一日中[いちにちじゅう]（　）が広[ひろ]がっていて、太陽[たいよう]が一度[いちど]も顔[かお]を出[だ]しませんでした。',
        [
          ['曇天[どんてん]', '曇天[どんてん]'],
          ['晴天[せいてん]', '晴天[せいてん]'],
          ['秋晴[あきば]れ', '秋晴[あきば]れ'],
          ['真夏[まなつ]', '真夏[まなつ]'],
        ],
        0,
        [
          ['Benar! 曇天 berarti langit mendung pekat.', 'Correct! 曇天 means overcast skies.'],
          ['晴天 adalah langit cerah.', '晴天 means clear skies.'],
          ['秋晴れ adalah cuaca cerah musim gugur.', '秋晴れ means crisp, sunny autumn weather.'],
          ['真夏 adalah puncak musim panas.', '真夏 means midsummer.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V221',
    meaning: ['curah hujan / presipitasi', 'amount of precipitation; rainfall'],
    usage: [
      'Istilah meteorologi untuk jumlah air hujan atau salju yang turun dalam kurun waktu tertentu (diukur dalam milimeter: 一時間の降水量 = curah hujan per jam, 年間降水量 = curah hujan tahunan).',
      'Meteorological term for total rain or snow falling over a period (measured in mm: 一時間の降水量 = hourly rainfall, 年間降水量 = annual precipitation).',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: '年間[ねんかん]降水量[こうすいりょう]', translation: ['curah hujan tahunan', 'annual precipitation'] },
        { ja: '降水量[こうすいりょう]が増[ふ]える', translation: ['curah hujan meningkat', 'precipitation increases'] },
      ],
      kanjiLinks: [
        { character: '降', meaning: ['turun (hujan/salju)', 'fall (rain/snow)'] },
        { character: '水', meaning: ['air', 'water'] },
        { character: '量', meaning: ['jumlah; volume', 'amount'] },
      ],
    },
    examples: [
      {
        context: ['Peringatan hujan lebat', 'Heavy rain alert'],
        ja: '一時間[いちじかん]の降水量[こうすいりょう]が五十[ごじゅう]ミリを超[こ]えると、道路[どうろ]が冠水[かんすい]しやすくなります。',
        translation: ['Jika curah hujan per jam melampaui 50 milimeter, jalanan mudah tergenang air.', 'When hourly rainfall exceeds 50 mm, roads easily become flooded.'],
      },
      {
        context: ['Geografi Jepang', 'Geography of Japan'],
        ja: 'この地域[ちいき]は夏[なつ]の降水量[こうすいりょう]が多[おお]く、緑[みどり]がとても豊[ゆた]かです。',
        translation: ['Wilayah ini curah hujan musim panasnya tinggi sehingga vegetasinya sangat subur.', 'This region has high summer rainfall and lush greenery.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 降水量[こうすいりょう].', 'Choose the correct reading for 降水量[こうすいりょう].'],
        '降水量[こうすいりょう]',
        [
          ['こうすいりょう', 'こうすいりょう'],
          ['こうずいりょう', 'こうずいりょう'],
          ['ふりみずりょう', 'ふりみずりょう'],
          ['こうすいりょ', 'こうすいりょ'],
        ],
        0,
        [
          ['Benar! 降水量 dibaca こうすいりょう (tanpa tenten pada すい, beda dengan 洪水 こうずい!).', 'Correct! 降水量 is read こうすいりょう (unvoiced すい, unlike 洪水 こうずい!).'],
          ['水 tetap すい pada 降水, bukan ずい.', '水 stays unvoiced すい in 降水, not ずい.'],
          ['Memakai bacaan on-yomi こうすいりょう.', 'Uses on-yomi こうすいりょう.'],
          ['量 memakai vokal panjang りょう.', '量 has a long vowel りょう.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Berita cuaca melaporkan rekor curah hujan bulanan tertinggi tahun ini. Lengkapi kalimatnya.', 'Weather news reports a record monthly precipitation total this year. Complete the sentence.'],
        '今月[こんげつ]の（　）は例年[れいねん]の二倍[にばい]以上[いじょう]に達[たっ]しました。',
        [
          ['降水量[こうすいりょう]', '降水量[こうすいりょう]'],
          ['気温[きおん]', '気温[きおん]'],
          ['暖房[だんぼう]', '暖房[だんぼう]'],
          ['季節[きせつ]', '季節[きせつ]'],
        ],
        0,
        [
          ['Tepat! 降水量 adalah volume curah hujan/salju.', 'Correct! 降水量 means total precipitation.'],
          ['気温 adalah suhu udara.', '気温 means air temperature.'],
          ['暖房 adalah pemanas ruangan.', '暖房 means heating.'],
          ['季節 adalah musim.', '季節 means season.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V222',
    meaning: ['reda; berhenti (hujan, angin, salju, suara)', 'to stop; to cease; to let up (rain, wind, snow)'],
    usage: [
      'Khusus dipakai untuk fenomena alam atau bunyi yang berhenti dengan sendirinya (雨がやむ = hujan reda, 風がやむ = angin berhenti). Berbeda dengan 止まる (kendaraan/mesin berhenti) atau やめる (berhenti melakukan sesuatu dengan sengaja).',
      'Specifically used when natural phenomena or sounds cease on their own (雨がやむ = rain stops, 風がやむ = wind dies down), unlike 止まる (vehicles) or やめる (quitting intentionally).',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'intransitive',
      collocations: [
        { ja: '雨[あめ]がやむ', translation: ['hujannya reda', 'the rain stops'] },
        { ja: '風[かぜ]がやむのを待[ま]つ', translation: ['menunggu angin mereda', 'to wait for the wind to die down'] },
      ],
      trap: {
        wrong: ['雨[あめ]が止[と]まったら出[で]かけましょう', '雨[あめ]が止[と]まったら出[で]かけましょう'],
        right: ['雨[あめ]がやんだら出[で]かけましょう', '雨[あめ]がやんだら出[で]かけましょう'],
        note: [
          'Untuk hujan, salju, dan angin yang berhenti, bahasa Jepang alami memakai やむ (bukan 止まる).',
          'For rain, snow, or wind stopping, natural Japanese uses やむ (not 止まる).',
        ],
      },
    },
    examples: [
      {
        context: ['Menunggu di kafe', 'Waiting at a café'],
        ja: 'もうすぐ雨[あめ]がやみそうなので、もう少[すこ]しここでコーヒーを飲[の]みながら待[ま]ちましょう。',
        translation: ['Sepertinya hujan sebentar lagi reda, mari tunggu sedikit lagi di sini sambil minum kopi.', 'It looks like the rain will stop soon, so let us wait a bit longer over coffee.'],
      },
      {
        context: ['Sore setelah badai', 'After a storm'],
        ja: '夕方[ゆうがた]になってようやく強[つよ]い風[かぜ]がやみ、空[そら]に虹[にじ]が出[で]ました。',
        translation: ['Menjelang sore akhirnya angin kencang mereda, lalu pelangi muncul di langit.', 'By evening the strong wind finally died down, and a rainbow appeared in the sky.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bentuk lampau biasa (た-form) yang tepat dari やむ.', 'Choose the correct plain past (た-form) of やむ.'],
        'やむ',
        [
          ['やんだ', 'やんだ'],
          ['やめた', 'やめた'],
          ['やった', 'やった'],
          ['やいた', 'やいた'],
        ],
        0,
        [
          ['Benar! Verba Gol. 1 berakhiran む berubah menjadi んだ (やんだ).', 'Correct! Group 1 verbs ending in む take んだ (やんだ).'],
          ['やめた adalah bentuk lampau dari やめる (berhenti sengaja/resign).', 'やめた is the past tense of やめる (quit/stop doing).'],
          ['やった berasal dari やる.', 'やった is from やる.'],
          ['やいた berasal dari 焼く.', 'やいた is from 焼く.'],
        ],
        { skill: 'form' },
      ),
      bilingualQ(
        ['Bila hujan reda, Anda ingin langsung pergi berbelanja ke supermarket. Lengkapi kalimatnya.', 'Once the rain stops, you want to head out to the supermarket. Complete the sentence.'],
        '雨[あめ]が（　）、すぐにスーパーへ買[か]い物[もの]に行[い]くつもりです。',
        [
          ['やんだら', 'やんだら'],
          ['止[と]めたら', '止[と]めたら'],
          ['やめたら', 'やめたら'],
          ['降[ふ]らせたら', '降[ふ]らせたら'],
        ],
        0,
        [
          ['Tepat! 雨がやんだら berarti “kalau hujannya sudah reda”.', 'Spot on! 雨がやんだら means “once the rain stops”.'],
          ['止める adalah verba transitif (menghentikan benda/kendaraan).', '止める is transitive (to stop a vehicle/machine).'],
          ['やめる untuk menghentikan kebiasaan/pekerjaan secara sadar.', 'やめる means intentionally quitting an action/job.'],
          ['降らせたら berarti menyebabkan hujan turun.', '降らせたら means if someone makes it rain.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V223',
    meaning: ['badai salju', 'snowstorm; blizzard'],
    usage: [
      'Menyatakan hujan salju lebat yang disertai embusan angin kencang sehingga jarak pandang memburuk (激しい吹雪 = badai salju hebat, 吹雪になる = berubah jadi badai salju).',
      'Refers to heavy snow driven by strong winds that reduces visibility (激しい吹雪 = severe blizzard, 吹雪になる = turn into a blizzard).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '激[はげ]しい吹雪[ふぶき]', translation: ['badai salju yang dahsyat', 'a fierce blizzard'] },
        { ja: '吹雪[ふぶき]で前[まえ]が見[み]えない', translation: ['tidak bisa melihat ke depan karena badai salju', 'cannot see ahead in the blizzard'] },
      ],
      kanjiLinks: [
        { character: '吹', meaning: ['tiup', 'blow'] },
        { character: '雪', meaning: ['salju', 'snow'] },
      ],
    },
    examples: [
      {
        context: ['Musim dingin di Hokkaido', 'Winter in Hokkaido'],
        ja: '激[はげ]しい吹雪[ふぶき]のため、高速[こうそく]道路[どうろ]が通行止[つうこうど]めになりました。',
        translation: ['Akibat badai salju dahsyat, jalan tol ditutup untuk lalu lintas.', 'Due to a fierce blizzard, the expressway was closed to traffic.'],
      },
      {
        context: ['Resor ski', 'At a ski resort'],
        ja: 'もし午後[ごご]から吹雪[ふぶき]になったら、早[はや]めにホテルへ戻[もど]りましょう。',
        translation: ['Jika sore nanti terjadi badai salju, mari segera kembali ke hotel lebih awal.', 'If a blizzard starts in the afternoon, let us head back to the hotel early.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 吹雪[ふぶき].', 'Choose the correct reading for 吹雪[ふぶき].'],
        '吹雪[ふぶき]',
        [
          ['ふぶき', 'ふぶき'],
          ['ふくゆき', 'ふくゆき'],
          ['すいせつ', 'すいせつ'],
          ['ふゆき', 'ふゆき'],
        ],
        0,
        [
          ['Benar! 吹雪 memakai bacaan khusus (jukujikun) ふぶき.', 'Correct! 吹雪 has the special reading ふぶき.'],
          ['Bukan ふくゆき.', 'Not ふくゆき.'],
          ['Bukan on-yomi すいせつ.', 'Not on-yomi すいせつ.'],
          ['Bukan ふゆき.', 'Not ふゆき.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Angin kencang bercampur salju membuat jarak pandang di jalan sangat pendek. Lengkapi kalimatnya.', 'Driven snow and wind make visibility on the road nearly zero. Complete the sentence.'],
        '外[そと]はひどい（　）になっていて、十メートル先[さき]もよく見[み]えません。',
        [
          ['吹雪[ふぶき]', '吹雪[ふぶき]'],
          ['秋晴[あきば]れ', '秋晴[あきば]れ'],
          ['梅雨[つゆ]', '梅雨[つゆ]'],
          ['暑[あつ]さ', '暑[あつ]さ'],
        ],
        0,
        [
          ['Tepat! ひどい吹雪 berarti badai salju yang parah.', 'Spot on! ひどい吹雪 means a severe snowstorm.'],
          ['秋晴れ berarti cuaca cerah musim gugur.', '秋晴れ means clear autumn skies.'],
          ['梅雨 berarti musim hujan.', '梅雨 means rainy season.'],
          ['暑さ berarti hawa panas.', '暑さ means heat.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V224',
    meaning: ['angin kencang', 'strong wind; gale'],
    usage: [
      'Istilah cuaca resmi maupun harian untuk angin yang berembus kencang dan berpotensi mengganggu kereta atau merusak payung (強風注意報 = imbauan waspada angin kencang).',
      'Weather term for high winds strong enough to disrupt trains or damage umbrellas (強風注意報 = strong wind advisory).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '強風[きょうふう]注意報[ちゅういほう]', translation: ['peringatan waspada angin kencang', 'strong wind advisory'] },
        { ja: '強風[きょうふう]で電車[でんしゃ]が止[と]まる', translation: ['kereta berhenti karena angin kencang', 'trains stop due to high winds'] },
      ],
      kanjiLinks: [
        { character: '強', meaning: ['kuat', 'strong'] },
        { character: '風', meaning: ['angin', 'wind'] },
      ],
    },
    examples: [
      {
        context: ['Pengumuman stasiun', 'Station announcement'],
        ja: 'ただいま、沿岸部[えんがんぶ]での強風[きょうふう]のため、運転[うんてん]を見合[みあ]わせております。',
        translation: ['Saat ini operasional kereta dihentikan sementara akibat angin kencang di wilayah pesisir.', 'Train service is currently suspended due to strong winds along the coast.'],
      },
      {
        context: ['Berjalan di luar', 'Walking outside'],
        ja: '強風[きょうふう]の日[ひ]は傘[かさ]が折[お]れやすいので、レインコートを着[き]た方[ほう]が安全[あんぜん]です。',
        translation: ['Pada hari berangin kencang payung mudah patah, jadi lebih aman memakai jas hujan.', 'On windy days umbrellas snap easily, so wearing a raincoat is safer.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 強風[きょうふう].', 'Choose the correct reading for 強風[きょうふう].'],
        '強風[きょうふう]',
        [
          ['きょうふう', 'きょうふう'],
          ['つよかぜ', 'つよかぜ'],
          ['ごうふう', 'ごうふう'],
          ['きょふ', 'きょふ'],
        ],
        0,
        [
          ['Benar! 強風 dibaca きょうふう.', 'Correct! 強風 is read きょうふう.'],
          ['Memakai on-yomi きょうふう, bukan kun-yomi つよかぜ.', 'Uses on-yomi きょうふう, not つよかぜ.'],
          ['強 dibaca きょう (tanpa tenten).', '強 is unvoiced きょう.'],
          ['Kedua suku kata memakai vokal panjang きょう・ふう.', 'Both syllables have long vowels: きょうふう.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Di jembatan penyeberangan laut, mobil diminta melaju pelan karena angin kencang. Lengkapi kalimatnya.', 'On a sea bridge, drivers are warned to slow down because of strong winds. Complete the sentence.'],
        '橋[はし]の上[うえ]は（　）が吹[ふ]きやすいので、スピードを落[お]として運転[うんてん]してください。',
        [
          ['強風[きょうふう]', '強風[きょうふう]'],
          ['積雪[せきせつ]', '積雪[せきせつ]'],
          ['湿度[しつど]', '湿度[しつど]'],
          ['冷房[れいぼう]', '冷房[れいぼう]'],
        ],
        0,
        [
          ['Tepat! 強風が吹く berarti angin kencang berembus.', 'Correct! 強風が吹く means strong winds blow.'],
          ['積雪 berarti salju menumpuk (tidak memakai 吹く).', '積雪 means snow accumulation (does not pair with 吹く).'],
          ['湿度 berarti kelembapan.', '湿度 means humidity.'],
          ['冷房 berarti pendingin ruangan.', '冷房 means air conditioning.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V225',
    meaning: ['timbunan salju; kedalaman salju yang menumpuk', 'accumulated snow; snow depth'],
    usage: [
      'Menyatakan salju yang menumpuk di tanah/atap, sering dipakai dengan angka sentimeter dalam berita cuaca atau info ski (積雪量 = ketebalan salju, 積雪30センチ = salju menumpuk 30 cm).',
      'Refers to snow piled up on the ground, often paired with centimeters in forecasts or ski reports (積雪量 = snow depth, 積雪30センチ = 30 cm of snow accumulation).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '積雪[せきせつ]量[りょう]', translation: ['ketebalan timbunan salju', 'snowfall accumulation depth'] },
        { ja: '積雪[せきせつ]が多[おお]い地域[ちいき]', translation: ['daerah bersalju tebal', 'regions with heavy snowpack'] },
      ],
      kanjiLinks: [
        { character: '積', meaning: ['menumpuk', 'accumulate'] },
        { character: '雪', meaning: ['salju', 'snow'] },
      ],
    },
    examples: [
      {
        context: ['Info resor ski', 'Ski resort report'],
        ja: '今朝[けさ]のスキー場[じょう]の積雪[せきせつ]は百二十[ひゃくにじゅう]センチで、コンディションは最高[さいこう]です。',
        translation: ['Ketebalan salju di arena ski pagi ini 120 sentimeter, kondisinya prima sekali.', 'Snow depth at the ski resort this morning is 120 cm—conditions are ideal.'],
      },
      {
        context: ['Berkendara di musim dingin', 'Winter driving'],
        ja: '道路[どうろ]に積雪[せきせつ]がある場合[ばあい]は、冬用[ふゆよう]タイヤでないと大変[たいへん]危険[きけん]です。',
        translation: ['Jika ada timbunan salju di jalan, sangat berbahaya bila tidak memakai ban musim dingin.', 'When there is snow accumulated on the road, driving without winter tires is very dangerous.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 積雪[せきせつ].', 'Choose the correct reading for 積雪[せきせつ].'],
        '積雪[せきせつ]',
        [
          ['せきせつ', 'せきせつ'],
          ['つみゆき', 'つみゆき'],
          ['せきゆき', 'せきゆき'],
          ['しゃくせつ', 'しゃくせつ'],
        ],
        0,
        [
          ['Benar! 積雪 dibaca せきせつ.', 'Correct! 積雪 is read せきせつ.'],
          ['Memakai on-yomi せきせつ, bukan つみゆき.', 'Uses on-yomi せきせつ, not つみゆき.'],
          ['雪 dibaca せつ di sini.', '雪 is read せつ here.'],
          ['積 dibaca せき, bukan しゃく.', '積 is read せき, not しゃく.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Hujan salju semalaman menumpuk setinggi 20 cm di depan stasiun. Lengkapi kalimatnya.', 'Overnight snow piled up 20 cm deep outside the station. Complete the sentence.'],
        '一晩[ひとばん]で（　）が二十[にじゅう]センチに達[たっ]し、朝[あさ]から雪[ゆき]かきに追[お]われました。',
        [
          ['積雪[せきせつ]', '積雪[せきせつ]'],
          ['気温[きおん]', '気温[きおん]'],
          ['雷[かみなり]', '雷[かみなり]'],
          ['気候[きこう]', '気候[きこう]'],
        ],
        0,
        [
          ['Tepat! 積雪が二十センチに達する berarti timbunan salju mencapai 20 cm.', 'Correct! 積雪が二十センチに達する means snow depth reached 20 cm.'],
          ['気温 adalah suhu udara.', '気温 means air temperature.'],
          ['雷 adalah petir.', '雷 means thunder/lightning.'],
          ['気候 adalah iklim.', '気候 means climate.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V226',
    meaning: ['awan hujan; awan mendung gelap', 'rain cloud'],
    usage: [
      'Menyebut awan gelap yang membawa hujan (雨雲が近づく = awan hujan mendekat, 雨雲レーダー = radar awan hujan di aplikasi cuaca).',
      'Refers to dark clouds carrying rain (雨雲が近づく = rain clouds approach, 雨雲レーダー = rain radar on weather apps).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '雨雲[あまぐも]が近[ちか]づく', translation: ['awan hujan mendekat', 'rain clouds approach'] },
        { ja: '雨雲[あまぐも]レーダー', translation: ['radar awan hujan', 'rain-cloud radar'] },
      ],
      kanjiLinks: [
        { character: '雨', meaning: ['hujan', 'rain'] },
        { character: '雲', meaning: ['awan', 'cloud'] },
      ],
    },
    examples: [
      {
        context: ['Mengecek aplikasi cuaca', 'Checking a weather app'],
        ja: '雨雲[あまぐも]レーダーを見[み]たら、三十分[さんじゅっぷん]後[ご]にこの辺[あた]りを通過[つうか]するみたいです。',
        translation: ['Saat saya lihat radar awan hujan, sepertinya awannya akan melintas di sekitar sini tiga puluh menit lagi.', 'Looking at the rain radar, the rain clouds seem to pass over this area in 30 minutes.'],
      },
      {
        context: ['Melihat ke langit', 'Looking at the sky'],
        ja: '西[にし]の空[そら]に黒[くろ]い雨雲[あまぐも]が出[で]てきたので、急[いそ]いで洗濯物[せんたくもの]を取[と]り込[こ]みました。',
        translation: ['Karena awan hujan hitam mulai muncul di langit barat, saya buru-buru mengangkat jemuran.', 'Dark rain clouds appeared in the western sky, so I hurried to bring in the laundry.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 雨雲[あまぐも].', 'Choose the correct reading for 雨雲[あまぐも].'],
        '雨雲[あまぐも]',
        [
          ['あまぐも', 'あまぐも'],
          ['あめくも', 'あめくも'],
          ['ううん', 'ううん'],
          ['あまくも', 'あまくも'],
        ],
        0,
        [
          ['Benar! 雨 berubah menjadi あま dan 雲 mengalami rendaku menjadi ぐも → あまぐも.', 'Correct! 雨 shifts to あま and 雲 voices to ぐも → あまぐも.'],
          ['あめ berubah menjadi あま dalam kata majemuk seperti 雨雲 dan 雨傘.', 'あめ shifts to あま in compounds like 雨雲 and 雨傘.'],
          ['Memakai bacaan kun あまぐも.', 'Uses kun reading あまぐも.'],
          ['雲 memakai rendaku ぐも.', '雲 voices to ぐも.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Langit tiba-tiba menggelap karena awan pembawa hujan mulai berkumpul di atas gunung. Lengkapi kalimatnya.', 'The sky darkens as rain-bearing clouds gather above the mountains. Complete the sentence.'],
        '山[やま]の上[うえ]に厚[あつ]い（　）が広[ひろ]がってきたから、もうすぐ降[ふ]り出[だ]しますよ。',
        [
          ['雨雲[あまぐも]', '雨雲[あまぐも]'],
          ['晴天[せいてん]', '晴天[せいてん]'],
          ['暖房[だんぼう]', '暖房[だんぼう]'],
          ['季節[きせつ]', '季節[きせつ]'],
        ],
        0,
        [
          ['Tepat! 厚い雨雲 berarti awan hujan yang tebal.', 'Spot on! 厚い雨雲 means thick rain clouds.'],
          ['晴天 berarti langit cerah.', '晴天 means clear skies.'],
          ['暖房 berarti pemanas ruangan.', '暖房 means heating.'],
          ['季節 berarti musim.', '季節 means season.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V227',
    meaning: ['petir; guntur; halilintar', 'thunder; lightning'],
    usage: [
      'Mencakup baik suara guntur maupun sambaran petir. Perhatikan pasangan verbanya yang khas: 雷が鳴る (guntur bergemuruh) dan 雷が落ちる (petir menyambar).',
      'Covers both thunder and lightning. Note its classic verb pairings: 雷が鳴る (thunder rumbles) and 雷が落ちる (lightning strikes).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '雷[かみなり]が鳴[な]る', translation: ['guntur bergemuruh', 'thunder rumbles'] },
        { ja: '雷[かみなり]が落[お]ちる', translation: ['petir menyambar', 'lightning strikes'] },
      ],
      kanjiLinks: [{ character: '雷', meaning: ['petir; guntur', 'thunder; lightning'] }],
    },
    examples: [
      {
        context: ['Sore musim panas', 'Summer afternoon'],
        ja: '遠[とお]くで雷[かみなり]が鳴[な]り始[はじ]めたら、すぐ建物[たてもの]の中[なか]に入[はい]ってください。',
        translation: ['Kalau guntur mulai terdengar di kejauhan, segeralah masuk ke dalam bangunan.', 'If thunder starts rumbling in the distance, get inside a building right away.'],
      },
      {
        context: ['Mati lampu', 'Power outage'],
        ja: '近[ちか]くの電柱[でんちゅう]に雷[かみなり]が落[お]ちて、一時的[いちじてき]に停電[ていでん]しました。',
        translation: ['Petir menyambar tiang listrik di dekat sini sehingga sempat mati lampu sementara.', 'Lightning struck a nearby utility pole, causing a temporary power outage.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 雷[かみなり].', 'Choose the correct reading for 雷[かみなり].'],
        '雷[かみなり]',
        [
          ['かみなり', 'かみなり'],
          ['らいなり', 'らいなり'],
          ['あまなり', 'あまなり'],
          ['かぜなり', 'かぜなり'],
        ],
        0,
        [
          ['Benar! 雷 dibaca かみなり saat berdiri sendiri (on-yomi らい dipakai dalam 雷雨).', 'Correct! Standalone 雷 is read かみなり (on-yomi らい appears in 雷雨).'],
          ['Bukan らいなり.', 'Not らいなり.'],
          ['Bukan あまなり.', 'Not あまなり.'],
          ['Bukan かぜなり.', 'Not かぜなり.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Terdengar suara guntur menggelegar dari kejauhan saat Anda berada di kolam renang terbuka. Lengkapi kalimatnya.', 'Thunder rumbles in the distance while you are at an outdoor pool. Complete the sentence.'],
        'プールで泳[およ]いでいたら（　）が鳴[な]り出[だ]したので、すぐ水[みず]から上[あ]がりました。',
        [
          ['雷[かみなり]', '雷[かみなり]'],
          ['霧[きり]', '霧[きり]'],
          ['湿度[しつど]', '湿度[しつど]'],
          ['積雪[せきせつ]', '積雪[せきせつ]'],
        ],
        0,
        [
          ['Tepat! 雷が鳴り出す berarti petir/guntur mulai menggelegar.', 'Spot on! 雷が鳴り出す means thunder starts rumbling.'],
          ['霧 berarti kabut (tidak berbunyi 鳴る).', '霧 means fog (does not pair with 鳴る).'],
          ['湿度 berarti kelembapan.', '湿度 means humidity.'],
          ['積雪 berarti timbunan salju.', '積雪 means snow accumulation.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V228',
    meaning: ['kabut', 'fog; mist'],
    usage: [
      'Menyatakan kabut tipis hingga pekat di pegunungan, danau, atau pagi hari. Perhatikan pasangan verbanya: 霧が出る / 霧がかかる (kabut turun/menyelimuti) dan 霧が晴れる (kabut menghilang).',
      'Refers to fog or mist in mountains, over lakes, or in the morning. Pairs idiomatically with 霧が出る / 霧がかかる (fog rolls in) and 霧が晴れる (fog lifts).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '濃[こ]い霧[きり]が出[で]る', translation: ['kabut tebal turun', 'thick fog rolls in'] },
        { ja: '霧[きり]が晴[は]れる', translation: ['kabut menghilang/terang kembali', 'the fog clears'] },
      ],
      kanjiLinks: [{ character: '霧', meaning: ['kabut', 'fog'] }],
    },
    examples: [
      {
        context: ['Jalan pegunungan', 'Mountain road'],
        ja: '山道[やまみち]に濃[こ]い霧[きり]がかかっていて、車[くるま]のライトをつけてゆっくり走[はし]りました。',
        translation: ['Jalan pegunungan diselimuti kabut tebal, jadi saya menyalakan lampu mobil dan melaju pelan.', 'Thick fog blanketed the mountain road, so I turned on the headlights and drove slowly.'],
      },
      {
        context: ['Pagi di danau', 'Morning by a lake'],
        ja: '九時[くじ]ごろになってようやく霧[きり]が晴[は]れ、湖[みずうみ]の向[む]こうの景色[けしき]が見[み]えました。',
        translation: ['Sekitar pukul sembilan akhirnya kabut menghilang, dan pemandangan di seberang danau pun terlihat.', 'Around nine the fog finally lifted, revealing the view across the lake.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 霧[きり].', 'Choose the correct reading for 霧[きり].'],
        '霧[きり]',
        [
          ['きり', 'きり'],
          ['くも', 'くも'],
          ['つゆ', 'つゆ'],
          ['しも', 'しも'],
        ],
        0,
        [
          ['Benar! 霧 dibaca きり.', 'Correct! 霧 is read きり.'],
          ['くも adalah 雲 (awan).', 'くも is 雲 (cloud).'],
          ['つゆ adalah 露 (embun) atau 梅雨 (musim hujan).', 'つゆ is 露 (dew) or 梅雨 (rainy season).'],
          ['しも adalah 霜 (embun beku/frost).', 'しも is 霜 (frost).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Pagi hari di dataran tinggi, kabut putih menyelimuti pemandangan sehingga pandangan terbatas. Lengkapi kalimatnya.', 'On a highland morning, white fog blankets the valley and limits visibility. Complete the sentence.'],
        '朝[あさ]早[はや]くは深[ふか]い（　）が出[で]ていましたが、太陽[たいよう]が昇[のぼ]るとすぐ晴[は]れました。',
        [
          ['霧[きり]', '霧[きり]'],
          ['雷[かみなり]', '雷[かみなり]'],
          ['地震[じしん]', '地震[じしん]'],
          ['条件[じょうけん]', '条件[じょうけん]'],
        ],
        0,
        [
          ['Tepat! 深い霧が出る lalu 晴れる adalah pasangan alami untuk kabut.', 'Spot on! 深い霧が出る followed by 晴れる is the natural phrasing for fog.'],
          ['雷 berarti petir.', '雷 means thunder/lightning.'],
          ['地震 berarti gempa bumi.', '地震 means earthquake.'],
          ['条件 berarti syarat.', '条件 means condition.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V229',
    meaning: ['musim', 'season'],
    usage: [
      'Menyebut empat musim (春・夏・秋・冬) atau periode tahunan tertentu (季節の変わり目 = pergantian musim, 季節限定 = edisi khusus musim tertentu).',
      'Refers to the four seasons or a specific seasonal period (季節の変わり目 = change of seasons, 季節限定 = seasonal limited edition).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '季節[きせつ]の変[か]わり目[め]', translation: ['masa pergantian musim', 'the change of seasons'] },
        { ja: '季節[きせつ]限定[げんてい]', translation: ['edisi terbatas musiman', 'seasonal limited edition'] },
      ],
      kanjiLinks: [
        { character: '季', meaning: ['musim', 'season'] },
        { character: '節', meaning: ['masa; ruas', 'period; season'] },
      ],
    },
    examples: [
      {
        context: ['Kesehatan', 'Health care'],
        ja: '季節[きせつ]の変[か]わり目[め]は風邪[かぜ]をひきやすいので、体調[たいちょう]に気[き]をつけてください。',
        translation: ['Di masa pergantian musim orang mudah masuk angin, jadi jagalah kondisi tubuh.', 'It is easy to catch a cold during the change of seasons, so take care of your health.'],
      },
      {
        context: ['Percakapan ringan', 'Small talk'],
        ja: '日本[にほん]の四季[しき]の中[なか]で、どの季節[きせつ]が一番[いちばん]好[す]きですか。',
        translation: ['Di antara empat musim di Jepang, musim mana yang paling Anda sukai?', 'Among Japan’s four seasons, which season do you like best?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 季節[きせつ].', 'Choose the correct reading for 季節[きせつ].'],
        '季節[きせつ]',
        [
          ['きせつ', 'きせつ'],
          ['きぜつ', 'きぜつ'],
          ['きっせつ', 'きっせつ'],
          ['けせつ', 'けせつ'],
        ],
        0,
        [
          ['Benar! 季節 dibaca きせつ.', 'Correct! 季節 is read きせつ.'],
          ['きぜつ adalah 気絶 (pingsan)! Jangan tertukar.', 'きぜつ is 気絶 (fainting)—watch out!'],
          ['Tidak ada konsonan ganda っ.', 'No double consonant っ.'],
          ['季 dibaca き, bukan け.', '季 is read き, not け.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Kafe favorit Anda baru saja merilis kue edisi khusus musim gugur. Lengkapi kalimatnya.', 'Your favorite café just released an autumn seasonal special cake. Complete the sentence.'],
        'このケーキは栗[くり]を使[つか]った（　）限定[げんてい]のメニューです。',
        [
          ['季節[きせつ]', '季節[きせつ]'],
          ['天候[てんこう]', '天候[てんこう]'],
          ['気温[きおん]', '気温[きおん]'],
          ['条件[じょうけん]', '条件[じょうけん]'],
        ],
        0,
        [
          ['Tepat! 季節限定 berarti edisi terbatas musiman.', 'Spot on! 季節限定 means seasonal limited edition.'],
          ['天候 berarti kondisi cuaca harian.', '天候 means weather conditions.'],
          ['気温 berarti suhu udara.', '気温 means air temperature.'],
          ['条件 berarti syarat.', '条件 means condition.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V230',
    meaning: ['musim hujan (Juni–Juli di Jepang)', 'rainy season (tsuyu)'],
    usage: [
      'Menyebut musim hujan lembap yang berlangsung di sebagian besar wilayah Jepang (kecuali Hokkaido) sekitar Juni hingga pertengahan Juli. Istilah khas: 梅雨入り (masuk musim hujan) dan 梅雨明け (berakhirnya musim hujan).',
      'Japan’s humid rainy season from roughly June to mid-July (except Hokkaido). Key expressions: 梅雨入り (onset of the rainy season) and 梅雨明け (end of the rainy season).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '梅雨[つゆ]に入[はい]る', translation: ['memasuki musim hujan', 'the rainy season begins'] },
        { ja: '梅雨[つゆ]が明[あ]ける', translation: ['musim hujan berakhir', 'the rainy season ends'] },
      ],
      kanjiLinks: [
        { character: '梅', meaning: ['buah plum ume', 'plum'] },
        { character: '雨', meaning: ['hujan', 'rain'] },
      ],
    },
    examples: [
      {
        context: ['Bulan Juni di Tokyo', 'June in Tokyo'],
        ja: 'もうすぐ梅雨[つゆ]に入[はい]るので、折[お]りたたみ傘[がさ]をいつもカバンに入[い]れています。',
        translation: ['Karena sebentar lagi masuk musim hujan, saya selalu menyimpan payung lipat di dalam tas.', 'The rainy season is about to start, so I always keep a folding umbrella in my bag.'],
      },
      {
        context: ['Pertengahan Juli', 'Mid-July'],
        ja: '梅雨[つゆ]が明[あ]けると、いよいよ本格的[ほんかくてき]な夏[なつ]が始[はじ]まります。',
        translation: ['Begitu musim hujan berakhir, musim panas yang sesungguhnya pun dimulai.', 'Once the rainy season ends, full-fledged summer finally begins.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 梅雨[つゆ].', 'Choose the correct reading for 梅雨[つゆ].'],
        '梅雨[つゆ]',
        [
          ['つゆ', 'つゆ'],
          ['うめあめ', 'うめあめ'],
          ['ばいあめ', 'ばいあめ'],
          ['つうゆ', 'つうゆ'],
        ],
        0,
        [
          ['Benar! 梅雨 memakai bacaan khusus つゆ (bacaan on ばいう muncul dalam kata majemuk seperti 梅雨前線).', 'Correct! 梅雨 is read つゆ (the on-yomi ばいう appears in compounds like 梅雨前線).'],
          ['Tidak dibaca うめあめ.', 'Not read うめあめ.'],
          ['Tidak dibaca ばいあめ.', 'Not read ばいあめ.'],
          ['Vokal つ pendek: つゆ.', 'Short つ: つゆ.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Ketika bulan Juni tiba, hujan gerimis turun hampir setiap hari dan bunga ajisai bermekaran. Lengkapi kalimatnya.', 'When June arrives, drizzle falls nearly every day and hydrangeas bloom. Complete the sentence.'],
        '六月[ろくがつ]になって（　）に入[はい]ると、あじさいの花[はな]がきれいに咲[さ]きます。',
        [
          ['梅雨[つゆ]', '梅雨[つゆ]'],
          ['真冬[まふゆ]', '真冬[まふゆ]'],
          ['春先[はるさき]', '春先[はるさき]'],
          ['秋晴[あきば]れ', '秋晴[あきば]れ'],
        ],
        0,
        [
          ['Tepat! 梅雨に入る berarti memasuki musim hujan (Juni).', 'Correct! 梅雨に入る means entering the June rainy season.'],
          ['真冬 berarti puncak musim dingin.', '真冬 means midwinter.'],
          ['春先 berarti awal musim semi.', '春先 means early spring.'],
          ['秋晴れ berarti cuaca cerah musim gugur.', '秋晴れ means crisp autumn weather.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V231',
    meaning: ['awal musim semi', 'early spring'],
    usage: [
      'Menyebut masa peralihan dari akhir musim dingin ke awal musim semi (sekitar akhir Februari hingga Maret) saat udara masih sering dingin tetapi tanda-tanda musim semi mulai tampak.',
      'Refers to the transition into early spring (late February to March), when air can still be chilly yet signs of spring emerge.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '春先[はるさき]の気温[きおん]', translation: ['suhu awal musim semi', 'early-spring temperatures'] },
        { ja: '春先[はるさき]に着[き]るコート', translation: ['mantel untuk awal musim semi', 'a coat for early spring'] },
      ],
      kanjiLinks: [
        { character: '春', meaning: ['musim semi', 'spring'] },
        { character: '先', meaning: ['awal; depan', 'tip; start'] },
      ],
    },
    examples: [
      {
        context: ['Berpakaian di bulan Maret', 'Dressing in March'],
        ja: '春先[はるさき]は昼間[ひるま]は暖[あたた]かくても、夜[よる]になるとまだ寒[さむ]い日[ひ]が多[おお]いです。',
        translation: ['Di awal musim semi, meski siang hangat, saat malam masih banyak hari yang dingin.', 'In early spring, even when days are warm, nights are still chilly on many days.'],
      },
      {
        context: ['Alergi serbuk sari', 'Pollen season'],
        ja: '私[わたし]は毎年[まいとし]春先[はるさき]になると花粉症[かふんしょう]でくしゃみが止[と]まりません。',
        translation: ['Setiap awal musim semi, alergi serbuk sari membuat saya bersin tak henti-henti.', 'Every early spring, hay fever keeps me sneezing nonstop.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 春先[はるさき].', 'Choose the correct reading for 春先[はるさき].'],
        '春先[はるさき]',
        [
          ['はるさき', 'はるさき'],
          ['しゅんせん', 'しゅんせん'],
          ['はるせん', 'はるせん'],
          ['はるざき', 'はるざき'],
        ],
        0,
        [
          ['Benar! 春先 dibaca はるさき.', 'Correct! 春先 is read はるさき.'],
          ['Memakai bacaan kun はる + さき.', 'Uses kun readings はる + さき.'],
          ['先 dibaca さき di sini.', '先 is read さき here.'],
          ['Tidak mengalami rendaku menjadi ざき.', 'Does not voice to ざき.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Di akhir Februari hingga awal Maret, angin dingin sisa musim dingin terkadang masih terasa. Lengkapi kalimatnya.', 'In late February and early March, lingering winter chill can still be felt. Complete the sentence.'],
        '（　）は天気[てんき]が変[か]わりやすいので、軽[かる]いコートがあると便利[べんり]です。',
        [
          ['春先[はるさき]', '春先[はるさき]'],
          ['真夏[まなつ]', '真夏[まなつ]'],
          ['真冬[まふゆ]', '真冬[まふゆ]'],
          ['梅雨[つゆ]', '梅雨[つゆ]'],
        ],
        0,
        [
          ['Tepat! 春先 cocok dengan mantel ringan saat cuaca peralihan awal semi.', 'Spot on! 春先 fits wearing a light coat during early-spring weather swings.'],
          ['真夏 adalah puncak musim panas (terlalu panas untuk mantel).', '真夏 is midsummer (far too hot for a coat).'],
          ['真冬 memerlukan mantel tebal, bukan mantel ringan.', '真冬 requires a heavy winter coat, not a light one.'],
          ['梅雨 adalah musim hujan yang lembap.', '梅雨 is the humid rainy season.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V232',
    meaning: ['puncak musim panas; pertengahan musim panas', 'midsummer; height of summer'],
    usage: [
      'Awalan 真[ま] menegaskan “puncak/inti”, sehingga 真夏 berarti masa terpanas musim panas (sekitar akhir Juli–Agustus). Pasangan antonimnya adalah 真冬 (puncak musim dingin).',
      'The prefix 真[ま] intensifies “dead/peak of”, so 真夏 means the hottest peak of summer (late July–August). Its direct counterpart is 真冬 (midwinter).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '真夏[まなつ]の太陽[たいよう]', translation: ['matahari puncak musim panas', 'the midsummer sun'] },
        { ja: '真夏[まなつ]日[び]', translation: ['hari super panas (≥30°C)', 'midsummer day (≥30°C)'] },
      ],
      kanjiLinks: [
        { character: '真', meaning: ['sejati; tepat di tengah', 'true; dead center'] },
        { character: '夏', meaning: ['musim panas', 'summer'] },
      ],
    },
    examples: [
      {
        context: ['Mencegah heatstroke', 'Preventing heatstroke'],
        ja: '真夏[まなつ]に外[そと]で運動[うんどう]する時[とき]は、こまめに水[みず]を飲[の]まないと危険[きけん]です。',
        translation: ['Saat berolahraga di luar pada puncak musim panas, berbahaya jika tidak sering minum air.', 'When exercising outside in midsummer, it is dangerous not to drink water frequently.'],
      },
      {
        context: ['Suhu tidak biasa', 'Unseasonable heat'],
        ja: 'まだ五月[ごがつ]なのに、今日[きょう]は真夏[まなつ]のように暑[あつ]いですね。',
        translation: ['Padahal baru bulan Mei, tapi hari ini panasnya seperti puncak musim panas ya.', 'It is only May, yet today feels as hot as midsummer.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 真夏[まなつ].', 'Choose the correct reading for 真夏[まなつ].'],
        '真夏[まなつ]',
        [
          ['まなつ', 'まなつ'],
          ['しんか', 'しんか'],
          ['まか', 'まか'],
          ['しんなつ', 'しんなつ'],
        ],
        0,
        [
          ['Benar! 真夏 dibaca まなつ (seperti 真冬 まふゆ dan 真夜中 まよなか).', 'Correct! 真夏 is read まなつ (just like 真冬 まふゆ and 真夜中 まよなか).'],
          ['しんか adalah 進化 (evolusi).', 'しんか is 進化 (evolution).'],
          ['夏 dibaca なつ di sini.', '夏 is read なつ here.'],
          ['真 dibaca ま di sini.', '真 is read ま here.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Pada bulan Agustus yang terik, pendingin ruangan di kereta terasa sangat menyejukkan. Lengkapi kalimatnya.', 'During scorching August days, the train’s air conditioning feels wonderful. Complete the sentence.'],
        '（　）の炎天下[えんてんか]を歩[ある]いたあとに飲[の]む冷[つめ]たい麦茶[むぎちゃ]は最高[さいこう]です。',
        [
          ['真夏[まなつ]', '真夏[まなつ]'],
          ['真冬[まふゆ]', '真冬[まふゆ]'],
          ['春先[はるさき]', '春先[はるさき]'],
          ['吹雪[ふぶき]', '吹雪[ふぶき]'],
        ],
        0,
        [
          ['Tepat! 真夏の炎天下 berarti terik matahari puncak musim panas.', 'Spot on! 真夏の炎天下 means under the blazing midsummer sun.'],
          ['真冬 adalah puncak musim dingin.', '真冬 is midwinter.'],
          ['春先 adalah awal musim semi.', '春先 is early spring.'],
          ['吹雪 adalah badai salju.', '吹雪 is blizzard.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V233',
    meaning: ['cuaca cerah sejuk musim gugur', 'clear, crisp autumn weather'],
    usage: [
      'Ungkapan musiman khas Jepang untuk hari musim gugur yang langitnya tinggi, biru bersih, tidak lembap, dan sangat nyaman untuk bepergian atau olahraga.',
      'A classic Japanese seasonal word for a crisp, cloudless, dry autumn day—ideal for outings and outdoor sports.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '気持[きも]ちのいい秋晴[あきば]れ', translation: ['cuaca cerah musim gugur yang menyegarkan', 'refreshingly crisp autumn weather'] },
        { ja: '秋晴[あきば]れの空[そら]', translation: ['langit cerah musim gugur', 'a clear autumn sky'] },
      ],
      kanjiLinks: [
        { character: '秋', meaning: ['musim gugur', 'autumn'] },
        { character: '晴', meaning: ['cerah', 'clear; sunny'] },
      ],
    },
    examples: [
      {
        context: ['Akhir pekan di bulan Oktober', 'An October weekend'],
        ja: '今日[きょう]は絶好[ぜっこう]の秋晴[あきば]れなので、公園[こうえん]へピクニックに行[い]きましょう。',
        translation: ['Hari ini cuaca cerah musim gugur yang sempurna, yuk pergi piknik ke taman.', 'Today is glorious clear autumn weather, so let us go for a picnic in the park.'],
      },
      {
        context: ['Berwisata melihat momiji', 'Autumn foliage trip'],
        ja: 'さわやかな秋晴[あきば]れの下[もと]で、赤[あか]く染[そ]まった紅葉[こうよう]を楽[たの]しみました。',
        translation: ['Di bawah langit musim gugur yang cerah dan sejuk, kami menikmati dedaunan merah momiji.', 'Under crisp autumn skies, we enjoyed the crimson autumn foliage.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 秋晴[あきば]れ.', 'Choose the correct reading for 秋晴[あきば]れ.'],
        '秋晴[あきば]れ',
        [
          ['あきばれ', 'あきばれ'],
          ['あきはれ', 'あきはれ'],
          ['しゅうせい', 'しゅうせい'],
          ['あきせい', 'あきせい'],
        ],
        0,
        [
          ['Benar! 秋晴れ dibaca あきばれ (晴れ mengalami rendaku menjadi ばれ).', 'Correct! 秋晴れ is read あきばれ (晴れ voices to ばれ).'],
          ['晴れ berubah menjadi ばれ dalam 秋晴れ dan 日本晴れ.', '晴れ voices to ばれ in 秋晴れ and 日本晴れ.'],
          ['しゅうせい adalah 修正 (revisi/perbaikan).', 'しゅうせい is 修正 (correction).'],
          ['Memakai bacaan kun あき + ばれ.', 'Uses kun readings あき + ばれ.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Langit bulan Oktober berwarna biru cerah dan udaranya sejuk kering tanpa kelembapan. Lengkapi kalimatnya.', 'The October sky is crisp blue with cool, dry air. Complete the sentence.'],
        '湿気[しっけ]もなくて空[そら]が高[たか]い、とても気持[きも]ちのいい（　）の一日[いちにち]でした。',
        [
          ['秋晴[あきば]れ', '秋晴[あきば]れ'],
          ['梅雨[つゆ]', '梅雨[つゆ]'],
          ['曇天[どんてん]', '曇天[どんてん]'],
          ['洪水[こうずい]', '洪水[こうずい]'],
        ],
        0,
        [
          ['Tepat! 秋晴れ menggambarkan hari musim gugur yang cerah, kering, dan sejuk.', 'Spot on! 秋晴れ captures a crisp, dry, sunny autumn day.'],
          ['梅雨 adalah musim hujan yang lembap.', '梅雨 is the humid rainy season.'],
          ['曇天 adalah langit mendung.', '曇天 is overcast sky.'],
          ['洪水 adalah banjir.', '洪水 is flood.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V234',
    meaning: ['puncak musim dingin; pertengahan musim dingin', 'midwinter; dead of winter'],
    usage: [
      'Menyebut masa terdingin di pertengahan musim dingin (sekitar Januari–awal Februari). Lawan kata dari 真夏 (真冬の寒さ = dinginnya puncak musim dingin).',
      'Refers to the coldest heart of winter (around January–early February). Antonym of 真夏 (真冬の寒さ = midwinter cold).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '真冬[まふゆ]の寒[さむ]さ', translation: ['hawa dingin puncak musim dingin', 'the bitter chill of midwinter'] },
        { ja: '真冬[まふゆ]並[な]みの冷[ひ]え込[こ]み', translation: ['dingin menusuk setara puncak musim dingin', 'a midwinter-level cold snap'] },
      ],
      kanjiLinks: [
        { character: '真', meaning: ['sejati; puncak', 'true; dead center'] },
        { character: '冬', meaning: ['musim dingin', 'winter'] },
      ],
    },
    examples: [
      {
        context: ['Cuaca bulan November', 'November weather'],
        ja: 'まだ十一月[じゅういちがつ]なのに、今朝[けさ]は真冬[まふゆ]のように冷[ひ]え込[こ]みましたね。',
        translation: ['Padahal baru November, tetapi pagi ini dingin sekali seperti puncak musim dingin ya.', 'It is only November, yet this morning chilled down like midwinter.'],
      },
      {
        context: ['Persiapan pakaian', 'Winter gear'],
        ja: '北海道[ほっかいどう]の真冬[まふゆ]を過[す]ごすには、厚手[あつで]のダウンコートと滑[すべ]りにくい靴[くつ]が必須[ひっす]です。',
        translation: ['Untuk melewati puncak musim dingin di Hokkaido, mantel tebal dan sepatu antiselip wajib dimiliki.', 'To get through midwinter in Hokkaido, a thick down coat and non-slip boots are essential.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 真冬[まふゆ].', 'Choose the correct reading for 真冬[まふゆ].'],
        '真冬[まふゆ]',
        [
          ['まふゆ', 'まふゆ'],
          ['しんとう', 'しんとう'],
          ['まぶゆ', 'まぶゆ'],
          ['しんふゆ', 'しんふゆ'],
        ],
        0,
        [
          ['Benar! 真冬 dibaca まふゆ.', 'Correct! 真冬 is read まふゆ.'],
          ['Memakai bacaan kun ま + ふゆ.', 'Uses kun readings ま + ふゆ.'],
          ['ふ tidak mengalami rendaku.', 'ふ does not voice to ぶ.'],
          ['真 dibaca ま, bukan しん.', '真 is read ま, not しん.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Di puncak musim dingin bulan Januari, suhu di kota pegunungan ini turun sampai minus sepuluh derajat. Lengkapi kalimatnya.', 'In the dead of January winter, temperatures in this mountain town drop to minus ten. Complete the sentence.'],
        'この町[まち]は（　）になると、朝[あさ]の気温[きおん]がマイナス十度[じゅうど]まで下[さ]がります。',
        [
          ['真冬[まふゆ]', '真冬[まふゆ]'],
          ['真夏[まなつ]', '真夏[まなつ]'],
          ['梅雨[つゆ]', '梅雨[つゆ]'],
          ['春先[はるさき]', '春先[はるさき]'],
        ],
        0,
        [
          ['Tepat! 真冬 adalah puncak musim dingin saat suhu paling rendah.', 'Spot on! 真冬 is midwinter when temperatures hit their lowest.'],
          ['真夏 adalah puncak musim panas.', '真夏 is midsummer.'],
          ['梅雨 adalah musim hujan.', '梅雨 is rainy season.'],
          ['春先 adalah awal musim semi.', '春先 is early spring.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V235',
    meaning: ['pemanas ruangan; penghangat', 'heating (room heater / AC heat mode)'],
    usage: [
      'Menyatakan sistem atau mode pemanas ruangan di musim dingin (暖房をつける = menyalakan pemanas, 暖房が効いている = pemanasnya terasa hangat). Lawan kata dari 冷房.',
      'Refers to room heating or the heat mode on an air conditioner in winter (暖房をつける = turn on the heat, 暖房が効いている = the heating is working well). Antonym of 冷房.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '暖房[だんぼう]をつける', translation: ['menyalakan pemanas ruangan', 'to turn on the heating'] },
        { ja: '暖房[だんぼう]が効[き]いている', translation: ['pemanasnya terasa hangat', 'the heating is on and cozy'] },
      ],
      trap: {
        wrong: ['夏[なつ]に暖房[だんぼう]をつけて涼[すず]しくする', '夏[なつ]に暖房[だんぼう]をつけて涼[すず]しくする'],
        right: ['夏[なつ]に冷房[れいぼう]をつけて涼[すず]しくする', '夏[なつ]に冷房[れいぼう]をつけて涼[すず]しくする'],
        note: [
          'Jangan tertukar tombol remot AC di Jepang: 暖房[だんぼう] (暖 = hangat) untuk menghangatkan di musim dingin, sedangkan 冷房[れいぼう] (冷 = dingin) untuk mendinginkan di musim panas!',
          'Do not mix up Japanese AC remotes: 暖房[だんぼう] (暖 = warm) heats in winter, while 冷房[れいぼう] (冷 = cool) cools in summer!',
        ],
      },
      kanjiLinks: [
        { character: '暖', meaning: ['hangat', 'warm'] },
        { character: '房', meaning: ['ruangan', 'room; chamber'] },
      ],
    },
    examples: [
      {
        context: ['Di dalam kamar musim dingin', 'Inside a room in winter'],
        ja: '部屋[へや]が寒[さむ]かったので、帰[かえ]ってすぐ暖房[だんぼう]をつけました。',
        translation: ['Karena kamar terasa dingin, begitu pulang saya langsung menyalakan pemanas.', 'The room was cold, so I turned on the heater as soon as I got home.'],
      },
      {
        context: ['Di dalam kereta', 'On the train'],
        ja: '電車[でんしゃ]の中[なか]は暖房[だんぼう]がよく効[き]いていて、コートを着[き]たままだと少[すこ]し暑[あつ]いです。',
        translation: ['Di dalam kereta pemanasnya sangat hangat, jadi terasa agak gerah kalau tetap memakai mantel.', 'The heating on the train is strong, so it feels a bit warm with a coat on.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 暖房[だんぼう].', 'Choose the correct reading for 暖房[だんぼう].'],
        '暖房[だんぼう]',
        [
          ['だんぼう', 'だんぼう'],
          ['たんぼう', 'たんぼう'],
          ['だんほう', 'だんほう'],
          ['あたたぼう', 'あたたぼう'],
        ],
        0,
        [
          ['Benar! 暖房 dibaca だんぼう.', 'Correct! 暖房 is read だんぼう.'],
          ['暖 dibaca だん (bersuara), bukan たん.', '暖 is voiced だん, not たん.'],
          ['房 dibaca ぼう (bersuara) setelah ん.', '房 is voiced ぼう after ん.'],
          ['Memakai on-yomi だんぼう.', 'Uses on-yomi だんぼう.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Di musim dingin, suhu ruangan turun sehingga Anda menyalakan pemanas. Lengkapi kalimatnya.', 'In winter, the room gets chilly so you switch on the heating. Complete the sentence.'],
        '寒[さむ]くなってきたので、エアコンの（　）を二十度[にじゅうど]に設定[せってい]しました。',
        [
          ['暖房[だんぼう]', '暖房[だんぼう]'],
          ['冷房[れいぼう]', '冷房[れいぼう]'],
          ['台風[たいふう]', '台風[たいふう]'],
          ['湿度[しつど]', '湿度[しつど]'],
        ],
        0,
        [
          ['Tepat! 暖房 adalah mode pemanas pada AC.', 'Spot on! 暖房 is the heating mode on an AC unit.'],
          ['冷房 adalah mode pendingin (untuk musim panas).', '冷房 is cooling mode (for summer).'],
          ['台風 berarti topan.', '台風 means typhoon.'],
          ['湿度 berarti kelembapan.', '湿度 means humidity.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V236',
    meaning: ['pendingin ruangan (AC mode dingin)', 'air conditioning; cooling'],
    usage: [
      'Menyatakan sistem atau mode pendingin ruangan di musim panas (冷房を入れる = menyalakan AC dingin, 弱冷房車 = gerbong kereta ber-AC ringan). Lawan kata dari 暖房.',
      'Refers to room cooling or the cool mode on an AC in summer (冷房を入れる = turn on the AC, 弱冷房車 = mildly air-conditioned train car). Antonym of 暖房.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '冷房[れいぼう]をつける', translation: ['menyalakan pendingin ruangan', 'to turn on the air conditioning'] },
        { ja: '弱[じゃく]冷房[れいぼう]車[しゃ]', translation: ['gerbong kereta ber-AC ringan', 'mildly air-conditioned train car'] },
      ],
      kanjiLinks: [
        { character: '冷', meaning: ['dingin', 'cool; cold'] },
        { character: '房', meaning: ['ruangan', 'room'] },
      ],
    },
    examples: [
      {
        context: ['Di kantor musim panas', 'In a summer office'],
        ja: 'オフィスは冷房[れいぼう]が強[つよ]すぎるので、いつもカーディガンを置[お]いています。',
        translation: ['Karena AC di kantor terlalu dingin, saya selalu menyimpan kardigan di sana.', 'The air conditioning at the office is too strong, so I always keep a cardigan there.'],
      },
      {
        context: ['Hemat listrik', 'Saving energy'],
        ja: '省[しょう]エネのため、夏[なつ]の冷房[れいぼう]は二十八度[にじゅうはちど]をめやすにしています。',
        translation: ['Demi hemat energi, kami menyetel AC musim panas di kisaran dua puluh delapan derajat.', 'To save energy, we aim to set summer cooling around 28°C.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 冷房[れいぼう].', 'Choose the correct reading for 冷房[れいぼう].'],
        '冷房[れいぼう]',
        [
          ['れいぼう', 'れいぼう'],
          ['れいほう', 'れいほう'],
          ['つめぼう', 'つめぼう'],
          ['りょうぼう', 'りょうぼう'],
        ],
        0,
        [
          ['Benar! 冷房 dibaca れいぼう.', 'Correct! 冷房 is read れいぼう.'],
          ['房 dibaca ぼう (bersuara), bukan ほう.', '房 is voiced ぼう, not ほう.'],
          ['Memakai bacaan on-yomi れいぼう.', 'Uses on-yomi れいぼう.'],
          ['冷 dibaca れい, bukan りょう.', '冷 is read れい, not りょう.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Jika Anda mudah kedinginan di kereta musim panas, naiklah gerbong ber-AC ringan. Lengkapi kalimatnya.', 'If you get cold easily on summer trains, ride the mildly air-conditioned car. Complete the sentence.'],
        '冷[ひ]えやすい人[ひと]は、夏[なつ]の電車[でんしゃ]では弱[じゃく]（　）車[しゃ]に乗[の]ると快適[かいてき]です。',
        [
          ['冷房[れいぼう]', '冷房[れいぼう]'],
          ['暖房[だんぼう]', '暖房[だんぼう]'],
          ['積雪[せきせつ]', '積雪[せきせつ]'],
          ['降水量[こうすいりょう]', '降水量[こうすいりょう]'],
        ],
        0,
        [
          ['Tepat! 弱冷房車 adalah gerbong ber-AC ringan yang umum di kereta Jepang.', 'Spot on! 弱冷房車 is the mildly cooled train car common across Japan.'],
          ['暖房 adalah pemanas ruangan (musim dingin).', '暖房 is heating (winter).'],
          ['積雪 berarti timbunan salju.', '積雪 means snow accumulation.'],
          ['降水量 berarti curah hujan.', '降水量 means precipitation.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V237',
    meaning: ['panas dan lembap; gerah', 'hot and humid; muggy; sultry'],
    usage: [
      'Kata sifat majemuk (蒸す “mengukus” + 暑い “panas”) untuk menggambarkan hawa panas berkeringat akibat kelembapan tinggi—sangat khas musim hujan dan musim panas Jepang.',
      'Compound i-adjective (蒸す “steam” + 暑い “hot”) describing sticky, sweltering humidity—a defining sensation of Japanese rainy season and summer.',
    ],
    guide: {
      pos: 'i-adj',
      collocations: [
        { ja: '蒸[む]し暑[あつ]い夜[よる]', translation: ['malam yang panas dan gerah', 'a hot and muggy night'] },
        { ja: '蒸[む]し暑[あつ]い日[ひ]が続[つづ]く', translation: ['hari-hari gerah terus berlanjut', 'muggy days continue'] },
      ],
      kanjiLinks: [
        { character: '蒸', meaning: ['uap; kukus', 'steam'] },
        { character: '暑', meaning: ['panas (cuaca)', 'hot (weather)'] },
      ],
    },
    examples: [
      {
        context: ['Malam musim panas', 'Summer night'],
        ja: '昨夜[ゆうべ]はあまりにも蒸[む]し暑[あつ]くて、何度[なんど]も目[め]が覚[さ]めてしまいました。',
        translation: ['Tadi malam begitu panas dan gerah sampai saya terbangun berkali-kali.', 'Last night was so hot and humid that I woke up over and over.'],
      },
      {
        context: ['Setelah hujan berhenti', 'After rain stops'],
        ja: '雨[あめ]がやんだあと太陽[たいよう]が出[で]ると、急[きゅう]に蒸[む]し暑[あつ]くなりますね。',
        translation: ['Kalau matahari muncul setelah hujan reda, udara mendadak jadi sangat gerah ya.', 'When the sun comes out right after the rain stops, it suddenly gets really muggy.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 蒸[む]し暑[あつ]い.', 'Choose the correct reading for 蒸[む]し暑[あつ]い.'],
        '蒸[む]し暑[あつ]い',
        [
          ['むしあつい', 'むしあつい'],
          ['じょうあつい', 'じょうあつい'],
          ['むししょい', 'むししょい'],
          ['むすあつい', 'むすあつい'],
        ],
        0,
        [
          ['Benar! 蒸し暑い dibaca むしあつい.', 'Correct! 蒸し暑い is read むしあつい.'],
          ['蒸 memakai bentuk sambung kun むし (dari 蒸す).', '蒸 uses the kun stem むし (from 蒸す).'],
          ['暑 dibaca あつ, bukan しょ.', '暑 is read あつ, not しょ.'],
          ['Bentuk sambungnya adalah むし, bukan むす.', 'The combining stem is むし, not むす.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Udara panas disertai kelembapan tinggi membuat baju terasa lengket. Lengkapi kalimatnya.', 'Heat combined with high humidity makes your clothes stick to you. Complete the sentence.'],
        '梅雨[つゆ]の時期[じき]は湿度[しつど]が高[たか]くて、毎日[まいにち]（　）ですね。',
        [
          ['蒸[む]し暑[あつ]い', '蒸[む]し暑[あつ]い'],
          ['涼[すず]しい', '涼[すず]しい'],
          ['寒[さむ]い', '寒[さむ]い'],
          ['最高[さいこう]', '最高[さいこう]'],
        ],
        0,
        [
          ['Tepat! 蒸し暑い adalah kata paling pas untuk panas lembap saat musim hujan.', 'Spot on! 蒸し暑い is the exact word for rainy-season mugginess.'],
          ['涼しい berarti sejuk.', '涼しい means cool/refreshing.'],
          ['寒い berarti dingin.', '寒い means cold.'],
          ['最高 berarti tertinggi/terbaik.', '最高 means highest/best.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V238',
    meaning: ['rasa dingin; hawa dingin', 'coldness; the cold'],
    usage: [
      'Bentuk nomina dari 寒い (dengan akhiran 〜さ) untuk menyatakan suhu dingin sebagai fenomena/kondisi (寒さが厳しい = dinginnya menusuk, 寒さに強い = tahan dingin).',
      'Noun formed from 寒い + 〜さ referring to cold weather as a condition (寒さが厳しい = bitter cold, 寒さに強い = resilient to cold).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '寒[さむ]さが厳[きび]しい', translation: ['hawa dinginnya menusuk', 'the cold is severe'] },
        { ja: '寒[さむ]さ対策[たいさく]', translation: ['persiapan/antisipasi hawa dingin', 'cold-weather precautions'] },
      ],
      kanjiLinks: [{ character: '寒', meaning: ['dingin (cuaca)', 'cold'] }],
    },
    examples: [
      {
        context: ['Kesehatan di musim dingin', 'Winter advice'],
        ja: '今年[ことし]は寒[さむ]さが厳[きび]しいので、マフラーと手袋[てぶくろ]が手放[てばな]せません。',
        translation: ['Tahun ini hawa dinginnya sangat menusuk sehingga saya tak bisa lepas dari syal dan sarung tangan.', 'The cold is so severe this year that I cannot do without a scarf and gloves.'],
      },
      {
        context: ['Keunggulan fisik', 'Personal trait'],
        ja: '雪国[ゆきぐに]で育[そだ]ったので、寒[さむ]さにはかなり強[つよ]い方[ほう]です。',
        translation: ['Karena tumbuh besar di daerah bersalju, saya termasuk cukup tahan dingin.', 'Having grown up in snow country, I handle the cold fairly well.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 寒[さむ]さ.', 'Choose the correct reading for 寒[さむ]さ.'],
        '寒[さむ]さ',
        [
          ['さむさ', 'さむさ'],
          ['かんさ', 'かんさ'],
          ['つめさ', 'つめさ'],
          ['すずさ', 'すずさ'],
        ],
        0,
        [
          ['Benar! 寒さ dibaca さむさ (dari 寒い + さ).', 'Correct! 寒さ is read さむさ (from 寒い + さ).'],
          ['かん adalah bacaan on-yomi (seperti 寒気 = udara dingin).', 'かん is the on-yomi (as in 寒気).'],
          ['冷たさ adalah つめたさ (dinginnya benda/air).', '冷たさ is つめたさ (coldness to the touch).'],
          ['涼しさ adalah すずしさ (kesejukan).', '涼しさ is すずしさ (coolness).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Jika Anda berlibur ke daerah bersalju di bulan Januari, siapkan perlengkapan penahan dingin. Lengkapi kalimatnya.', 'If you travel to a snowy region in January, prepare cold-weather gear. Complete the sentence.'],
        '一月[いちがつ]に東北[とうほく]へ行[い]くなら、しっかり（　）対策[たいさく]をして行[い]ってください。',
        [
          ['寒[さむ]さ', '寒[さむ]さ'],
          ['暑[あつ]さ', '暑[あつ]さ'],
          ['梅雨[つゆ]', '梅雨[つゆ]'],
          ['真夏[まなつ]', '真夏[まなつ]'],
        ],
        0,
        [
          ['Tepat! 寒さ対策 berarti langkah antisipasi hawa dingin.', 'Spot on! 寒さ対策 means cold-weather preparation.'],
          ['暑さ berarti hawa panas.', '暑さ means heat.'],
          ['梅雨 berarti musim hujan.', '梅雨 means rainy season.'],
          ['真夏 berarti puncak musim panas.', '真夏 means midsummer.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V239',
    meaning: ['hawa panas; panasnya cuaca', 'heat; hot weather'],
    usage: [
      'Bentuk nomina dari 暑い (dengan akhiran 〜さ) khusus untuk panasnya cuaca/iklim (暑さが続く = hawa panas berlanjut, 暑さに弱い = tidak tahan panas). Beda kanji dengan 熱さ (panasnya benda/air).',
      'Noun formed from 暑い + 〜さ specifically for hot weather (暑さが続く = heat persists, 暑さに弱い = sensitive to heat). Distinct kanji from 熱さ (heat of objects/liquids).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '暑[あつ]さが和[やわ]らぐ', translation: ['hawa panas mulai mereda', 'the heat eases up'] },
        { ja: '暑[あつ]さに弱[よわ]い', translation: ['tidak tahan hawa panas', 'sensitive to the heat'] },
      ],
      kanjiLinks: [{ character: '暑', meaning: ['panas (cuaca)', 'hot (weather)'] }],
    },
    examples: [
      {
        context: ['Akhir September', 'Late September'],
        ja: '九月[くがつ]の終[お]わりになって、ようやく厳[きび]しい暑[あつ]さが和[やわ]らいできました。',
        translation: ['Memasuki akhir September, akhirnya hawa panas yang menyengat mulai mereda.', 'By late September, the intense heat has finally started to ease.'],
      },
      {
        context: ['Surat sapaan musim panas', 'Summer greeting'],
        ja: '毎日[まいにち]厳[きび]しい暑[あつ]さが続[つづ]いていますが、お元気[げんき]でお過[す]ごしでしょうか。',
        translation: ['Hawa panas terik masih terus berlanjut setiap hari, apakah Anda sehat-sehat saja?', 'The fierce heat continues every day—I hope you are keeping well.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Kanji mana yang benar untuk “hawa panas cuaca” (あつさ)?', 'Which kanji is right for “weather heat” (あつさ)?'],
        'あつさ',
        [
          ['暑[あつ]さ', '暑[あつ]さ'],
          ['熱[あつ]さ', '熱[あつ]さ'],
          ['厚[あつ]さ', '厚[あつ]さ'],
          ['温[あつ]さ', '温[あつ]さ'],
        ],
        0,
        [
          ['Benar! 暑さ dipakai khusus untuk panas cuaca/musim panas.', 'Correct! 暑さ is specifically for atmospheric/summer heat.'],
          ['熱さ dipakai untuk panas benda, api, air, atau semangat.', '熱さ is for hot objects, water, or passion.'],
          ['厚さ berarti ketebalan (dari 厚い).', '厚さ means thickness (from 厚い).'],
          ['温 adalah 暖かさ/温かさ (kehangatan).', '温 is for warmth (温かさ).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda mudah lelah bila suhu musim panas terlalu terik. Lengkapi kalimatnya.', 'You tire easily when summer weather gets scorching hot. Complete the sentence.'],
        '私[わたし]は（　）に弱[よわ]いので、八月[はちがつ]はあまり外[そと]に出[で]たくないです。',
        [
          ['暑[あつ]さ', '暑[あつ]さ'],
          ['寒[さむ]さ', '寒[さむ]さ'],
          ['吹雪[ふぶき]', '吹雪[ふぶき]'],
          ['積雪[せきせつ]', '積雪[せきせつ]'],
        ],
        0,
        [
          ['Tepat! 暑さに弱い berarti tidak tahan panas.', 'Spot on! 暑さに弱い means not good with the heat.'],
          ['寒さ berarti hawa dingin (tidak cocok dengan bulan Agustus di Jepang).', '寒さ means coldness (mismatch with August in Japan).'],
          ['吹雪 berarti badai salju.', '吹雪 means blizzard.'],
          ['積雪 berarti timbunan salju.', '積雪 means snow accumulation.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V240',
    meaning: ['terendah; minimum; paling buruk', 'lowest; minimum; the worst'],
    usage: [
      'Memiliki dua pemakaian utama: (1) batas minimum/angka terendah (最低気温 = suhu terendah, 最低でも三十分 = minimal tiga puluh menit), dan (2) penilaian negatif “payah/paling buruk” (最低の気分 = suasana hati terburuk).',
      'Has two main uses: (1) numerical minimum/lowest (最低気温 = low temperature, 最低でも三十分 = at least 30 minutes), and (2) “the worst / awful” (最低の気分 = worst mood).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '最低[さいてい]気温[きおん]', translation: ['suhu udara terendah', 'minimum / low temperature'] },
        { ja: '最低[さいてい]でも一時間[いちじかん]', translation: ['minimal satu jam', 'at least one hour'] },
      ],
      kanjiLinks: [
        { character: '最', meaning: ['paling', 'most'] },
        { character: '低', meaning: ['rendah', 'low'] },
      ],
    },
    examples: [
      {
        context: ['Berita cuaca pagi', 'Morning weather report'],
        ja: '明日[あした]の朝[あさ]の最低[さいてい]気温[きおん]は三度[さんど]まで下[さ]がる見込[みこ]みです。',
        translation: ['Suhu terendah besok pagi diperkirakan turun hingga tiga derajat.', 'Tomorrow morning’s low temperature is projected to drop to 3°C.'],
      },
      {
        context: ['Rencana belajar', 'Study plan'],
        ja: '試験[しけん]に合格[ごうかく]するには、毎日[まいにち]最低[さいてい]でも三十分[さんじゅっぷん]は勉強[べんきょう]した方[ほう]がいいです。',
        translation: ['Untuk lulus ujian, sebaiknya belajar minimal tiga puluh menit setiap hari.', 'To pass the exam, you should study for at least thirty minutes every day.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 最低[さいてい].', 'Choose the correct reading for 最低[さいてい].'],
        '最低[さいてい]',
        [
          ['さいてい', 'さいてい'],
          ['さいひく', 'さいひく'],
          ['さいでい', 'さいでい'],
          ['もっててい', 'もっててい'],
        ],
        0,
        [
          ['Benar! 最低 dibaca さいてい.', 'Correct! 最低 is read さいてい.'],
          ['Memakai on-yomi てい, bukan kun-yomi ひく.', 'Uses on-yomi てい, not kun-yomi ひく.'],
          ['低 dibaca てい tanpa tenten.', '低 is unvoiced てい.'],
          ['最 dibaca さい dalam kata majemuk.', '最 is read さい in compounds.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Untuk mendaftar beasiswa ini, syaratnya minimal harus memiliki sertifikat N4. Lengkapi kalimatnya.', 'To apply for this scholarship, you need at least an N4 certificate. Complete the sentence.'],
        'この奨学金[しょうがくきん]に応募[おうぼ]するには、（　）でもＮ４レベルが必要[ひつよう]です。',
        [
          ['最低[さいてい]', '最低[さいてい]'],
          ['最高[さいこう]', '最高[さいこう]'],
          ['晴天[せいてん]', '晴天[せいてん]'],
          ['気候[きこう]', '気候[きこう]'],
        ],
        0,
        [
          ['Tepat! 最低でも〜が必要 berarti “setidaknya / minimal diperlukan 〜”.', 'Spot on! 最低でも〜が必要 means “at a minimum, 〜 is required”.'],
          ['最高 berarti tertinggi/terbaik.', '最高 means highest/best.'],
          ['晴天 berarti langit cerah.', '晴天 means clear skies.'],
          ['気候 berarti iklim.', '気候 means climate.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V241',
    meaning: ['tertinggi; maksimum; paling hebat', 'highest; maximum; the best'],
    usage: [
      'Lawan kata 最低 dengan dua makna utama: (1) angka/batas tertinggi (最高気温 = suhu tertinggi, 最高速度 = kecepatan maksimum), dan (2) pujian “luar biasa/terbaik” (最高の思い出 = kenangan terbaik).',
      'Antonym of 最低 with two main uses: (1) numerical maximum/highest (最高気温 = high temperature, 最高速度 = top speed), and (2) “the best / awesome” (最高の思い出 = the best memories).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '最高[さいこう]気温[きおん]', translation: ['suhu udara tertinggi', 'maximum / high temperature'] },
        { ja: '最高[さいこう]の思[おも]い出[で]', translation: ['kenangan terbaik', 'the very best memories'] },
      ],
      kanjiLinks: [
        { character: '最', meaning: ['paling', 'most'] },
        { character: '高', meaning: ['tinggi', 'high'] },
      ],
    },
    examples: [
      {
        context: ['Laporan cuaca', 'Weather report'],
        ja: '今日[きょう]の最高[さいこう]気温[きおん]は三十五度[さんじゅうごど]で、今年[ことし]一番[いちばん]の暑[あつ]さになりました。',
        translation: ['Suhu tertinggi hari ini 35 derajat, menjadi hari terpanas tahun ini.', 'Today’s high reached 35°C, making it the hottest day of the year.'],
      },
      {
        context: ['Setelah konser', 'After a concert'],
        ja: '友達[ともだち]と見[み]た夏[なつ]の花火[はなび]は、本当[ほんとう]に最高[さいこう]でした！',
        translation: ['Kembang api musim panas yang saya tonton bersama teman benar-benar luar biasa!', 'Watching summer fireworks with my friends was truly the best!'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 最高[さいこう].', 'Choose the correct reading for 最高[さいこう].'],
        '最高[さいこう]',
        [
          ['さいこう', 'さいこう'],
          ['さいたか', 'さいたか'],
          ['さいごう', 'さいごう'],
          ['さいこ', 'さいこ'],
        ],
        0,
        [
          ['Benar! 最高 dibaca さいこう.', 'Correct! 最高 is read さいこう.'],
          ['Memakai on-yomi こう, bukan たか.', 'Uses on-yomi こう, not たか.'],
          ['高 dibaca こう tanpa tenten.', '高 is unvoiced こう.'],
          ['高 memakai vokal panjang こう.', '高 has a long vowel こう.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Setelah mendaki hingga puncak gunung saat cuaca cerah, pemandangannya benar-benar luar biasa. Lengkapi kalimatnya.', 'After hiking to the summit on a clear day, the view is truly the best. Complete the sentence.'],
        '山頂[さんちょう]から見[み]た朝[あさ]の景色[けしき]は、言葉[ことば]にできないほど（　）でした。',
        [
          ['最高[さいこう]', '最高[さいこう]'],
          ['最低[さいてい]', '最低[さいてい]'],
          ['曇天[どんてん]', '曇天[どんてん]'],
          ['場合[ばあい]', '場合[ばあい]'],
        ],
        0,
        [
          ['Tepat! 最高でした berarti “benar-benar luar biasa/terbaik!”.', 'Spot on! 最高でした means “it was truly the best!”.'],
          ['最低 berarti terburuk/terendah.', '最低 means worst/lowest.'],
          ['曇天 berarti langit mendung.', '曇天 means overcast sky.'],
          ['場合 berarti kasus/situasi.', '場合 means case/situation.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V242',
    meaning: ['iklim', 'climate'],
    usage: [
      'Menyatakan pola cuaca rata-rata suatu negara atau wilayah dalam jangka panjang (温暖な気候 = iklim sejuk/hangat, 気候変動 = perubahan iklim). Jangan tertukar dengan 天気 (cuaca hari ini).',
      'Refers to the long-term weather pattern of a region or country (温暖な気候 = mild climate, 気候変動 = climate change). Do not confuse with 天気 (daily weather).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '温暖[おんだん]な気候[きこう]', translation: ['iklim yang hangat dan nyaman', 'a mild climate'] },
        { ja: '気候[きこう]変動[へんどう]', translation: ['perubahan iklim', 'climate change'] },
      ],
      trap: {
        wrong: ['今日[きょう]の気候[きこう]は晴[は]れです', '今日[きょう]の気候[きこう]は晴[は]れです'],
        right: ['今日[きょう]の天気[てんき]は晴[は]れです', '今日[きょう]の天気[てんき]は晴[は]れです'],
        note: [
          '気候[きこう] dipakai untuk pola iklim jangka panjang suatu wilayah/negara, bukan cuaca satu hari tertentu (pakai 天気[てんき] atau 天候[てんこう]).',
          '気候[きこう] describes long-term regional climate, never a single day’s weather (use 天気[てんき] or 天候[てんこう]).',
        ],
      },
      kanjiLinks: [
        { character: '気', meaning: ['udara', 'atmosphere'] },
        { character: '候', meaning: ['keadaan musim', 'climate; season'] },
      ],
    },
    examples: [
      {
        context: ['Membandingkan daerah', 'Comparing regions'],
        ja: '沖縄[おきなわ]は一年中[いちねんじゅう]暖[あたた]かい気候[きこう]なので、冬[ふゆ]でも過[す]ごしやすいです。',
        translation: ['Karena Okinawa beriklim hangat sepanjang tahun, di musim dingin pun nyaman ditinggali.', 'Okinawa has a warm climate year-round, making it comfortable even in winter.'],
      },
      {
        context: ['Isu global', 'Global issues'],
        ja: '最近[さいきん]、世界[せかい]各地[かくち]で気候[きこう]変動[へんどう]による異常[いじょう]気象[きしょう]が増[ふ]えています。',
        translation: ['Belakangan ini, cuaca ekstrem akibat perubahan iklim meningkat di berbagai belahan dunia.', 'Lately, extreme weather driven by climate change is increasing around the world.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 気候[きこう].', 'Choose the correct reading for 気候[きこう].'],
        '気候[きこう]',
        [
          ['きこう', 'きこう'],
          ['きこ', 'きこ'],
          ['けこう', 'けこう'],
          ['きごう', 'きごう'],
        ],
        0,
        [
          ['Benar! 気候 dibaca きこう.', 'Correct! 気候 is read きこう.'],
          ['候 memakai vokal panjang こう.', '候 has a long vowel こう.'],
          ['気 dibaca き, bukan け.', '気 is read き, not け.'],
          ['きごう adalah 記号 (simbol/tanda).', 'きごう is 記号 (symbol).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda pindah ke negara baru dan butuh waktu beradaptasi dengan iklim yang berbeda. Lengkapi kalimatnya.', 'You move to a new country and take time to adjust to its climate. Complete the sentence.'],
        '最初[さいしょ]は日本[にほん]の（　）に慣[な]れるまで少[すこ]し時間[じかん]がかかりました。',
        [
          ['気候[きこう]', '気候[きこう]'],
          ['予報[よほう]', '予報[よほう]'],
          ['冷房[れいぼう]', '冷房[れいぼう]'],
          ['雷[かみなり]', '雷[かみなり]'],
        ],
        0,
        [
          ['Tepat! 日本の気候に慣れる berarti membiasakan diri dengan iklim Jepang.', 'Spot on! 日本の気候に慣れる means getting used to Japan’s climate.'],
          ['予報 berarti prakiraan cuaca.', '予報 means forecast.'],
          ['冷房 berarti AC dingin.', '冷房 means air conditioning.'],
          ['雷 berarti petir.', '雷 means thunder/lightning.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V243',
    meaning: ['alam; alami / wajar', 'nature; natural'],
    usage: [
      'Berfungsi ganda: sebagai kata benda untuk “lingkungan alam” (自然を守る = menjaga alam, 自然が豊か = kaya akan alam), dan sebagai kata sifat-な untuk “alami/wajar” (自然な日本語 = bahasa Jepang yang natural).',
      'Works both as a noun for the natural world (自然を守る = protect nature, 自然が豊か = rich in nature) and as a na-adjective meaning “natural” (自然な日本語 = natural Japanese).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '自然[しぜん]が豊[ゆた]か', translation: ['kaya akan alam', 'rich in nature'] },
        { ja: '自然[しぜん]な表現[ひょうげん]', translation: ['ungkapan yang alami/natural', 'a natural expression'] },
      ],
      kanjiLinks: [
        { character: '自', meaning: ['sendiri', 'self'] },
        { character: '然', meaning: ['demikian; keadaan', 'so; sort of thing'] },
      ],
    },
    examples: [
      {
        context: ['Liburan ke pegunungan', 'Mountain getaway'],
        ja: '週末[しゅうまつ]は都会[とかい]を離[はな]れて、自然[しぜん]の多[おお]い場所[ばしょ]でのんびりしたいです。',
        translation: ['Akhir pekan nanti saya ingin menjauh dari kota dan bersantai di tempat yang penuh alam.', 'This weekend I want to leave the city and unwind somewhere surrounded by nature.'],
      },
      {
        context: ['Belajar bahasa Jepang', 'Learning Japanese'],
        ja: '日本[にほん]のドラマをたくさん見[み]たら、より自然[しぜん]な会話[かいわ]ができるようになりました。',
        translation: ['Setelah banyak menonton drama Jepang, saya bisa bercakap-cakap dengan lebih alami.', 'After watching lots of Japanese dramas, I became able to converse more naturally.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 自然[しぜん].', 'Choose the correct reading for 自然[しぜん].'],
        '自然[しぜん]',
        [
          ['しぜん', 'しぜん'],
          ['じぜん', 'じぜん'],
          ['しねん', 'しねん'],
          ['じねん', 'じねん'],
        ],
        0,
        [
          ['Benar! 自然 dibaca しぜん (自 dibaca し tanpa tenten!).', 'Correct! 自然 is read しぜん (自 is unvoiced し here!).'],
          ['じぜん adalah 事前 (sebelumnya/di muka)! Hati-hati tertukar.', 'じぜん is 事前 (in advance)—watch out!'],
          ['然 dibaca ぜん di sini.', '然 is read ぜん here.'],
          ['じねん hanya muncul di istilah khusus seperti 自然薯 (ubi liar).', 'じねん only occurs in rare terms like 自然薯.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Kampung halaman teman Anda dikelilingi gunung dan sungai yang masih asri. Lengkapi kalimatnya.', 'Your friend’s hometown is surrounded by unspoiled mountains and rivers. Complete the sentence.'],
        '彼[かれ]の故郷[ふるさと]は山[やま]と川[かわ]に囲[かこ]まれた、（　）が豊[ゆた]かな町[まち]です。',
        [
          ['自然[しぜん]', '自然[しぜん]'],
          ['条件[じょうけん]', '条件[じょうけん]'],
          ['暖房[だんぼう]', '暖房[だんぼう]'],
          ['予報[よほう]', '予報[よほう]'],
        ],
        0,
        [
          ['Tepat! 自然が豊かな町 berarti kota yang kaya akan alam.', 'Spot on! 自然が豊かな町 means a town rich in nature.'],
          ['条件 berarti syarat.', '条件 means condition.'],
          ['暖房 berarti pemanas ruangan.', '暖房 means heating.'],
          ['予報 berarti prakiraan.', '予報 means forecast.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V244',
    meaning: ['kasus; keadaan; apabila (pola 〜場合)', 'case; situation; in the event that'],
    usage: [
      'Kata kunci tata bahasa syarat N4! Dipakai dalam pola「〜場合（は）」(“apabila / dalam kasus 〜”) untuk situasi hipotetis, aturan resmi, atau petunjuk darurat (雨の場合は中止 = apabila hujan, dibatalkan).',
      'A core N4 conditional noun! Used in the pattern 「〜場合（は）」 (“in the case that / if 〜”) for formal rules, procedures, and contingencies (雨の場合は中止 = canceled in case of rain).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '雨[あめ]の場合[ばあい]は中止[ちゅうし]', translation: ['apabila hujan maka dibatalkan', 'canceled in case of rain'] },
        { ja: '場合[ばあい]によっては', translation: ['tergantung situasinya / bisa jadi', 'depending on the situation'] },
      ],
      kanjiLinks: [
        { character: '場', meaning: ['tempat; situasi', 'place; scene'] },
        { character: '合', meaning: ['temu; padu', 'meet; fit'] },
      ],
    },
    examples: [
      {
        context: ['Papan pengumuman', 'Notice board'],
        ja: '欠席[けっせき]する場合[ばあい]は、授業[じゅぎょう]が始[はじ]まる前[まえ]にメールで連絡[れんらく]してください。',
        translation: ['Apabila berhalangan hadir, harap menghubungi lewat email sebelum kelas dimulai.', 'In case you are absent, please contact us by email before class starts.'],
      },
      {
        context: ['Keadaan darurat', 'Emergency guide'],
        ja: '火事[かじ]の場合[ばあい]はエレベーターを使[つか]わず、必[かなら]ず階段[かいだん]で避難[ひなん]してください。',
        translation: ['Dalam kasus kebakaran, jangan gunakan lift dan selalu evakuasi melalui tangga.', 'In the event of a fire, do not use the elevator; always evacuate via the stairs.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 場合[ばあい].', 'Choose the correct reading for 場合[ばあい].'],
        '場合[ばあい]',
        [
          ['ばあい', 'ばあい'],
          ['じょうごう', 'じょうごう'],
          ['ばごう', 'ばごう'],
          ['ばわい', 'ばわい'],
        ],
        0,
        [
          ['Benar! 場合 dibaca ばあい (meski dalam percakapan cepat kadang terdengar mirip ばわい, ejaan bakunya ばあい).', 'Correct! 場合 is read ばあい (spelled ばあい, not ばわい).'],
          ['Memakai bacaan kun ば + あい.', 'Uses kun readings ば + あい.'],
          ['合 dibaca あい di sini.', '合 is read あい here.'],
          ['Ejaan kana yang baku adalah ばあい, bukan ばわい.', 'The standard kana spelling is ばあい, not ばわい.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Apabila barang yang Anda pesan terlambat datang, silakan hubungi layanan pelanggan. Lengkapi kalimatnya.', 'In case your order arrives late, please contact customer support. Complete the sentence.'],
        '一週間[いっしゅうかん]たっても荷物[にもつ]が届[とど]かない（　）は、お問[と]い合[あ]わせください。',
        [
          ['場合[ばあい]', '場合[ばあい]'],
          ['季節[きせつ]', '季節[きせつ]'],
          ['天候[てんこう]', '天候[てんこう]'],
          ['自然[しぜん]', '自然[しぜん]'],
        ],
        0,
        [
          ['Tepat! 届かない場合は berarti “apabila belum tiba”.', 'Spot on! 届かない場合は means “in the event that it does not arrive”.'],
          ['季節 berarti musim.', '季節 means season.'],
          ['天候 berarti kondisi cuaca.', '天候 means weather conditions.'],
          ['自然 berarti alam.', '自然 means nature.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V245',
    meaning: ['syarat; persyaratan; ketentuan', 'condition; requirement; terms'],
    usage: [
      'Menyatakan kriteria atau ketentuan yang harus dipenuhi dalam kontrak, lowongan kerja, apartemen, atau percobaan (条件を満たす = memenuhi syarat, 希望の条件 = kriteria yang diinginkan).',
      'Expresses criteria, terms, or prerequisites in contracts, job listings, apartments, or agreements (条件を満たす = meet the requirements, 希望の条件 = desired terms).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '条件[じょうけん]を満[み]たす', translation: ['memenuhi persyaratan', 'to meet the requirements'] },
        { ja: '好[こう]条件[じょうけん]の仕事[しごと]', translation: ['pekerjaan dengan syarat/gaji menguntungkan', 'a job with favorable terms'] },
      ],
      kanjiLinks: [
        { character: '条', meaning: ['pasal; butir', 'clause; article'] },
        { character: '件', meaning: ['perkara; hal', 'matter; item'] },
      ],
    },
    examples: [
      {
        context: ['Mencari apartemen', 'Apartment hunting'],
        ja: '駅[えき]から徒歩[とほ]十分[じゅっぷん]以内[いない]というのが、部屋[へや]探[さが]しの絶対[ぜったい]条件[じょうけん]です。',
        translation: ['Maksimal sepuluh menit jalan kaki dari stasiun adalah syarat mutlak saya mencari kamar.', 'Being within a ten-minute walk of the station is my non-negotiable condition for apartment hunting.'],
      },
      {
        context: ['Lowongan kerja', 'Job application'],
        ja: '応募[おうぼ]条件[じょうけん]をよく読[よ]んでから、履歴書[りれきしょ]を送[おく]ることにしました。',
        translation: ['Setelah membaca syarat pendaftaran dengan cermat, saya memutuskan mengirim CV.', 'After carefully reading the application requirements, I decided to send my résumé.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 条件[じょうけん].', 'Choose the correct reading for 条件[じょうけん].'],
        '条件[じょうけん]',
        [
          ['じょうけん', 'じょうけん'],
          ['じょけん', 'じょけん'],
          ['ちょうけん', 'ちょうけん'],
          ['じょうげん', 'じょうげん'],
        ],
        0,
        [
          ['Benar! 条件 dibaca じょうけん.', 'Correct! 条件 is read じょうけん.'],
          ['条 memakai vokal panjang じょう.', '条 has a long vowel じょう.'],
          ['条 dibaca じょう (bersuara), bukan ちょう.', '条 is voiced じょう, not ちょう.'],
          ['じょうげん adalah 上限 (batas atas).', 'じょうげん is 上限 (upper limit).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Agar bisa ikut tur mendaki ini, peserta harus memenuhi syarat kesehatan tertentu. Lengkapi kalimatnya.', 'To join this trekking tour, participants must meet specific health requirements. Complete the sentence.'],
        '参加[さんか]するための（　）をすべて満[み]たしているので、申[もう]し込[こ]むことができます。',
        [
          ['条件[じょうけん]', '条件[じょうけん]'],
          ['気候[きこう]', '気候[きこう]'],
          ['気温[きおん]', '気温[きおん]'],
          ['晴天[せいてん]', '晴天[せいてん]'],
        ],
        0,
        [
          ['Tepat! 条件を満たす adalah kolokasi baku untuk “memenuhi persyaratan”.', 'Spot on! 条件を満たす is the standard collocation for “to meet the requirements”.'],
          ['気候 berarti iklim.', '気候 means climate.'],
          ['気温 berarti suhu udara.', '気温 means air temperature.'],
          ['晴天 berarti langit cerah.', '晴天 means clear skies.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
];
