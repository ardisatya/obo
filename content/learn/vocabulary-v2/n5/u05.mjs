// JLPT N5 Unit 5 — Arah dan transportasi (Directions & Transportation)
// Single-source bilingual authored module (40 items: V161–V200).
import { bilingualQ } from '../bilingual-unit.mjs';

export default [
  {
    id: 'V161',
    meaning: ['stasiun kereta', 'train station'],
    usage: [
      'Menyebut stasiun kereta api maupun kereta bawah tanah, sering menjadi patokan utama saat memberi petunjuk arah di Jepang.',
      'Refers to a railway or subway station, commonly used as the main landmark when giving directions in Japan.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '駅[えき]の近[ちか]く', translation: ['dekat stasiun', 'near the station'] },
        { ja: '駅[えき]まで歩[ある]く', translation: ['berjalan kaki sampai stasiun', 'to walk to the station'] },
      ],
      kanjiLinks: [{ character: '駅', meaning: ['stasiun', 'station'] }],
    },
    examples: [
      {
        context: ['Janji bertemu', 'Meeting up'],
        ja: '午後[ごご]三時[さんじ]に駅[えき]の前[まえ]で会[あ]いましょう。',
        translation: ['Mari bertemu di depan stasiun pukul tiga sore.', 'Let us meet in front of the station at 3:00 p.m.'],
      },
      {
        context: ['Mencari tempat tinggal', 'House hunting'],
        ja: 'このアパートは駅[えき]から歩[ある]いて五分[ごふん]です。',
        translation: ['Apartemen ini lima menit jalan kaki dari stasiun.', 'This apartment is a five-minute walk from the station.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk kata 駅[えき].', 'Choose the right meaning for 駅[えき].'],
        '駅[えき]',
        [
          ['stasiun kereta', 'train station'],
          ['bandara udara', 'airport'],
          ['halte bus antarkota', 'intercity bus stop'],
          ['kantor pos pusat', 'central post office'],
        ],
        0,
        [
          ['Benar! 駅[えき] berarti stasiun kereta.', 'Correct! 駅[えき] means train station.'],
          ['Bandara adalah 空港[くうこう], bukan 駅[えき].', 'Airport is 空港[くうこう], not 駅[えき].'],
          ['Halte bus disebut バス停[てい]; 駅[えき] khusus stasiun kereta.', 'A bus stop is バス停[てい]; 駅[えき] is a train station.'],
          ['Kantor pos adalah 郵便局[ゆうびんきょく].', 'Post office is 郵便局[ゆうびんきょく].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang jarak dari stasiun berikut.', 'Complete this sentence about walking distance from the station.'],
        '家[いえ]から（　　）まで自転車[じてんしゃ]で十分[じゅっぷん]かかります。',
        [
          ['駅[えき]', '駅[えき]'],
          ['道[みち]', '道[みち]'],
          ['東[ひがし]', '東[ひがし]'],
          ['右[みぎ]', '右[みぎ]'],
        ],
        0,
        [
          ['Tepat! 駅[えき]まで menyatakan tujuan sampai ke stasiun.', 'Right! 駅[えき]まで means all the way to the station.'],
          ['道[みち] berarti jalan, bukan tujuan spesifik seperti stasiun.', '道[みち] means road, not a destination like a station.'],
          ['東[ひがし] adalah arah timur, kurang tepat tanpa nama tempat.', '東[ひがし] means east, which needs a place name.'],
          ['右[みぎ] berarti kanan, bukan tempat tujuan.', '右[みぎ] means right, not a destination.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V162',
    meaning: ['kereta listrik; kereta api', 'train; electric train'],
    usage: [
      'Moda transportasi rel utama di kota-kota Jepang. Saat menyatakan sarana perjalanan, gunakan partikel で (電車で行く).',
      'The primary rail transport in Japanese cities. Use the particle で to state the means of transport (電車で行く).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '電車[でんしゃ]に乗[の]る', translation: ['naik kereta', 'to take the train'] },
        { ja: '電車[でんしゃ]で行[い]く', translation: ['pergi naik kereta', 'to go by train'] },
      ],
      kanjiLinks: [
        { character: '電', meaning: ['listrik', 'electricity'] },
        { character: '車', meaning: ['kendaraan', 'vehicle'] },
      ],
    },
    examples: [
      {
        context: ['Berangkat kerja', 'Morning commute'],
        ja: '毎朝[まいあさ]、電車[でんしゃ]で会社[かいしゃ]へ行[い]きます。',
        translation: ['Setiap pagi saya pergi ke kantor naik kereta.', 'Every morning I go to work by train.'],
      },
      {
        context: ['Di peron stasiun', 'On the platform'],
        ja: '次[つぎ]の電車[でんしゃ]は八時[はちじ]十分[じゅっぷん]に出[で]ます。',
        translation: ['Kereta berikutnya berangkat pukul 08.10.', 'The next train departs at 8:10.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa arti kata 電車[でんしゃ]?', 'What does 電車[でんしゃ] mean?'],
        '電車[でんしゃ]',
        [
          ['kereta listrik', 'train'],
          ['sepeda kayuh', 'bicycle'],
          ['mobil pribadi', 'private car'],
          ['kapal laut', 'ship'],
        ],
        0,
        [
          ['Benar! 電車[でんしゃ] tersusun dari 電 (listrik) + 車 (kendaraan).', 'Correct! 電車[でんしゃ] combines 電 (electric) + 車 (vehicle).'],
          ['Sepeda adalah 自転車[じてんしゃ].', 'Bicycle is 自転車[じてんしゃ].'],
          ['Mobil adalah 車[くるま].', 'Car is 車[くるま].'],
          ['Kapal adalah 船[ふね].', 'Ship is 船[ふね].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih kendaraan yang tepat untuk kalimat ini.', 'Choose the right vehicle for this sentence.'],
        '朝[あさ]の（　　）はいつも人[ひと]が多[おお]いです。',
        [
          ['電車[でんしゃ]', '電車[でんしゃ]'],
          ['自転車[じてんしゃ]', '自転車[じてんしゃ]'],
          ['橋[はし]', '橋[はし]'],
          ['左[ひだり]', '左[ひだり]'],
        ],
        0,
        [
          ['Tepat! 朝の電車 menggambarkan kereta komuter pagi yang penuh penumpang.', 'Spot on! 朝の電車 refers to the crowded morning commuter train.'],
          ['自転車[じてんしゃ] hanya dinaiki satu orang, tidak tepat diikuti 人が多い.', '自転車[じてんしゃ] is a personal bicycle, not crowded with many people.'],
          ['橋[はし] berarti jembatan, bukan kendaraan.', '橋[はし] means bridge, not a vehicle.'],
          ['左[ひだり] berarti kiri.', '左[ひだり] means left.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V163',
    meaning: ['kereta bawah tanah', 'subway; metro'],
    usage: [
      'Menunjuk jaringan kereta bawah tanah perkotaan seperti Tokyo Metro atau Osaka Metro. Secara harfiah berarti "rel besi di bawah tanah".',
      'Refers to urban underground rail networks such as Tokyo Metro or Osaka Metro—literally "under-ground iron".',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '地下鉄[ちかてつ]の駅[えき]', translation: ['stasiun kereta bawah tanah', 'subway station'] },
        { ja: '地下鉄[ちかてつ]に乗[の]り換[か]える', translation: ['pindah ke kereta bawah tanah', 'to transfer to the subway'] },
      ],
      kanjiLinks: [
        { character: '地', meaning: ['tanah; bumi', 'ground; earth'] },
        { character: '下', meaning: ['bawah', 'under'] },
      ],
    },
    examples: [
      {
        context: ['Wisata kota', 'City sightseeing'],
        ja: '雨[あめ]の日[ひ]は地下鉄[ちかてつ]が便利[べんり]です。',
        translation: ['Pada hari hujan, kereta bawah tanah sangat praktis.', 'On rainy days, the subway is convenient.'],
      },
      {
        context: ['Menanyakan arah', 'Asking for directions'],
        ja: '地下鉄[ちかてつ]の入口[いりぐち]はあそこにあります。',
        translation: ['Pintu masuk kereta bawah tanah ada di sana.', 'The subway entrance is over there.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 地下鉄[ちかてつ].', 'Choose the correct meaning of 地下鉄[ちかてつ].'],
        '地下鉄[ちかてつ]',
        [
          ['kereta bawah tanah', 'subway'],
          ['pesawat terbang', 'airplane'],
          ['jembatan layang', 'overpass bridge'],
          ['jalan tol', 'expressway'],
        ],
        0,
        [
          ['Benar! 地下 (bawah tanah) + 鉄 (rel besi) = kereta bawah tanah.', 'Correct! 地下 (underground) + 鉄 (rail) = subway.'],
          ['Pesawat terbang adalah 飛行機[ひこうき].', 'Airplane is 飛行機[ひこうき].'],
          ['Jembatan adalah 橋[はし].', 'Bridge is 橋[はし].'],
          ['Jalan adalah 道[みち].', 'Road is 道[みち].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih kata yang paling pas untuk melengkapi percakapan ini.', 'Pick the best word to complete this sentence.'],
        '道[みち]が込[こ]んでいるので、（　　）で行[い]きましょう。',
        [
          ['地下鉄[ちかてつ]', '地下鉄[ちかてつ]'],
          ['タクシー', 'タクシー'],
          ['車[くるま]', '車[くるま]'],
          ['バス', 'バス'],
        ],
        0,
        [
          ['Tepat! Karena jalanan macet, 地下鉄[ちかてつ] menghindari lalu lintas permukaan.', 'Right! Since the roads are congested, taking the 地下鉄[ちかてつ] avoids traffic.'],
          ['タクシー justru ikut terjebak macet di jalan raya.', 'タクシー would also get stuck in road traffic.'],
          ['車[くるま] tetap melewati jalan yang macet.', '車[くるま] still runs on the congested road.'],
          ['バス juga terhambat kemacetan jalan.', 'バス is also slowed down by traffic jams.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V164',
    meaning: ['bus', 'bus'],
    usage: [
      'Kata serapan untuk bus kota maupun bus wisata jarak jauh. Penumpang naik dan turun di halte (バス停) dengan pola バスに乗る / バスを降りる.',
      'Loanword for city buses and long-distance coaches. Passengers board and exit at bus stops (バス停) using バスに乗る / バスを降りる.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: 'バスに乗[の]る', translation: ['naik bus', 'to get on the bus'] },
        { ja: 'バスを待[ま]つ', translation: ['menunggu bus', 'to wait for the bus'] },
      ],
    },
    examples: [
      {
        context: ['Pulang sekolah', 'Heading home from school'],
        ja: '学校[がっこう]の前[まえ]からバスで帰[かえ]ります。',
        translation: ['Saya pulang naik bus dari depan sekolah.', 'I go home by bus from in front of the school.'],
      },
      {
        context: ['Melihat jadwal', 'Checking the timetable'],
        ja: 'このバスは病院[びょういん]の前[まえ]に止[と]まります。',
        translation: ['Bus ini berhenti di depan rumah sakit.', 'This bus stops in front of the hospital.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa arti バス dalam konteks transportasi?', 'What does バス mean in transportation?'],
        'バス',
        [
          ['bus', 'bus'],
          ['taksi', 'taxi'],
          ['kapal feri', 'ferry'],
          ['kereta cepat', 'bullet train'],
        ],
        0,
        [
          ['Benar! バス adalah kata serapan untuk bus.', 'Correct! バス is the loanword for bus.'],
          ['Taksi ditulis タクシー.', 'Taxi is written タクシー.'],
          ['Kapal disebut 船[ふね].', 'Ship/boat is 船[ふね].'],
          ['Kereta adalah 電車[でんしゃ].', 'Train is 電車[でんしゃ].'],
        ],
        { skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat di halte berikut.', 'Complete this sentence at the bus stop.'],
        '駅[えき]の前[まえ]で（　　）を十分[じゅっぷん]待[ま]ちました。',
        [
          ['バス', 'バス'],
          ['飛行機[ひこうき]', '飛行機[ひこうき]'],
          ['船[ふね]', '船[ふね]'],
          ['空港[くうこう]', '空港[くうこう]'],
        ],
        0,
        [
          ['Tepat! Di depan stasiun, orang menunggu バス.', 'Correct! Outside the station, people wait for a バス.'],
          ['飛行機[ひこうき] ditunggu di bandara, bukan di depan stasiun.', '飛行機[ひこうき] is boarded at an airport, not outside a train station.'],
          ['船[ふね] berlabuh di pelabuhan.', '船[ふね] departs from a port.'],
          ['空港[くうこう] adalah nama tempat (bandara), bukan kendaraan yang ditunggu.', '空港[くうこう] is a place (airport), not a vehicle you wait for.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V165',
    meaning: ['taksi', 'taxi'],
    usage: [
      'Angkutan penumpang sewaan berargo. Sering dipakai bersama kata kerja 乗る (naik) atau 呼ぶ (memanggil taksi) ketika membawa barang berat atau terburu-buru.',
      'Metered passenger cab. Often paired with 乗る (to take) or 呼ぶ (to call a taxi) when carrying heavy luggage or running late.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: 'タクシーを呼[よ]ぶ', translation: ['memanggil taksi', 'to call a taxi'] },
        { ja: 'タクシーで行[い]く', translation: ['pergi naik taksi', 'to go by taxi'] },
      ],
    },
    examples: [
      {
        context: ['Membawa koper', 'With heavy luggage'],
        ja: '荷物[にもつ]が多[おお]いので、ホテルまでタクシーに乗[の]りました。',
        translation: ['Karena barangnya banyak, saya naik taksi ke hotel.', 'Because I had a lot of luggage, I took a taxi to the hotel.'],
      },
      {
        context: ['Hampir terlambat', 'Running late'],
        ja: '時間[じかん]がないから、タクシーで行[い]きましょう。',
        translation: ['Karena waktunya mepet, mari pergi naik taksi.', 'We are short on time, so let us go by taxi.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti kata タクシー.', 'Choose the meaning of タクシー.'],
        'タクシー',
        [
          ['taksi', 'taxi'],
          ['bus kota', 'city bus'],
          ['sepeda motor', 'motorcycle'],
          ['stasiun', 'station'],
        ],
        0,
        [
          ['Benar! タクシー berarti taksi.', 'Correct! タクシー means taxi.'],
          ['Bus ditulis バス.', 'Bus is バス.'],
          ['Sepeda adalah 自転車[じてんしゃ].', 'Bicycle is 自転車[じてんしゃ].'],
          ['Stasiun adalah 駅[えき].', 'Station is 駅[えき].'],
        ],
        { skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih kendaraan yang paling cocok untuk situasi darurat di malam hari ini.', 'Choose the most suitable vehicle for this late-night situation.'],
        '終電[しゅうでん]が終[お]わったので、（　　）で家[いえ]へ帰[かえ]りました。',
        [
          ['タクシー', 'タクシー'],
          ['電車[でんしゃ]', '電車[でんしゃ]'],
          ['飛行機[ひこうき]', '飛行機[ひこうき]'],
          ['船[ふね]', '船[ふね]'],
        ],
        0,
        [
          ['Tepat! Saat kereta terakhir sudah lewat, pilihan paling wajar untuk pulang adalah タクシー.', 'Correct! After the last train has gone, taking a タクシー home makes the most sense.'],
          ['Kereta terakhir sudah berhenti, jadi tidak bisa naik 電車[でんしゃ].', 'The last train already ended, so 電車[でんしゃ] is unavailable.'],
          ['飛行機[ひこうき] bukan kendaraan untuk pulang dalam kota.', '飛行機[ひこうき] is not used to commute home in the city.'],
          ['船[ふね] adalah kapal, tidak sesuai konteks kereta terakhir.', '船[ふね] is a boat/ship, which does not fit here.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V166',
    meaning: ['sepeda', 'bicycle'],
    usage: [
      'Sangat umum di Jepang untuk pergi ke sekolah, stasiun, atau belanja dekat rumah. Tetap menggunakan 乗る (naik), bukan mengendarai dengan 運転する.',
      'Very common in Japan for commuting to school, stations, or nearby shops. Uses 乗る (to ride) rather than 運転する (to drive).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '自転車[じてんしゃ]に乗[の]る', translation: ['naik sepeda', 'to ride a bicycle'] },
        { ja: '自転車[じてんしゃ]を止[と]める', translation: ['memarkir sepeda', 'to park a bicycle'] },
      ],
      kanjiLinks: [
        { character: '自', meaning: ['diri sendiri', 'self'] },
        { character: '車', meaning: ['roda; kendaraan', 'wheel; vehicle'] },
      ],
    },
    examples: [
      {
        context: ['Berangkat ke kampus', 'Going to university'],
        ja: '天気[てんき]がいい日[ひ]は自転車[じてんしゃ]で大学[だいがく]へ行[い]きます。',
        translation: ['Pada hari yang cerah saya pergi ke kampus naik sepeda.', 'On sunny days I ride my bicycle to university.'],
      },
      {
        context: ['Akhir pekan di taman', 'Weekend in the park'],
        ja: '公園[こうえん]の横[よこ]に自転車[じてんしゃ]を止[と]めました。',
        translation: ['Saya memarkir sepeda di samping taman.', 'I parked my bicycle next to the park.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 自転車[じてんしゃ].', 'Select the correct meaning of 自転車[じてんしゃ].'],
        '自転車[じてんしゃ]',
        [
          ['sepeda', 'bicycle'],
          ['kereta listrik', 'electric train'],
          ['mobil pribadi', 'car'],
          ['kapal laut', 'ship'],
        ],
        0,
        [
          ['Benar! 自転車[じてんしゃ] berarti sepeda.', 'Correct! 自転車[じてんしゃ] means bicycle.'],
          ['Kereta listrik adalah 電車[でんしゃ].', 'Electric train is 電車[でんしゃ].'],
          ['Mobil adalah 車[くるま].', 'Car is 車[くるま].'],
          ['Kapal adalah 船[ふね].', 'Ship is 船[ふね].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Kata benda mana yang tepat untuk melengkapi kalimat berikut?', 'Which noun fits this sentence best?'],
        '駅[えき]まで遠[とお]くないので、いつも（　　）で行[い]きます。',
        [
          ['自転車[じてんしゃ]', '自転車[じてんしゃ]'],
          ['飛行機[ひこうき]', '飛行機[ひこうき]'],
          ['船[ふね]', '船[ふね]'],
          ['空港[くうこう]', '空港[くうこう]'],
        ],
        0,
        [
          ['Tepat! Untuk jarak yang tidak jauh ke stasiun, 自転車[じてんしゃ] paling masuk akal.', 'Right! For a short distance to the station, 自転車[じてんしゃ] is the natural choice.'],
          ['飛行機[ひこうき] digunakan untuk penerbangan jarak jauh.', '飛行機[ひこうき] is for long-distance flights.'],
          ['船[ふね] melaju di air, bukan ke stasiun kereta.', '船[ふね] travels on water, not to a station.'],
          ['空港[くうこう] adalah bandara, bukan alat transportasi.', '空港[くうこう] is an airport, not a vehicle.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V167',
    meaning: ['mobil', 'car; automobile'],
    usage: [
      'Menunjuk mobil penumpang pada umumnya. Dipakai bersama 運転する (menyetir mobil) atau 乗る (naik mobil).',
      'Refers to passenger cars in general. Commonly paired with 運転する (to drive a car) or 乗る (to ride in a car).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '車[くるま]を運転[うんてん]する', translation: ['menyetir mobil', 'to drive a car'] },
        { ja: '車[くるま]が止[と]まる', translation: ['mobil berhenti', 'a car stops'] },
      ],
      kanjiLinks: [{ character: '車', meaning: ['mobil; kendaraan', 'car; vehicle'] }],
    },
    examples: [
      {
        context: ['Liburan keluarga', 'Family trip'],
        ja: '週末[しゅうまつ]は父[ちち]の車[くるま]で海[うみ]へ行[い]きます。',
        translation: ['Akhir pekan ini kami pergi ke pantai naik mobil ayah.', 'This weekend we are going to the beach in my father’s car.'],
      },
      {
        context: ['Di jalan raya', 'On the street'],
        ja: 'この道[みち]は車[くるま]が多[おお]いので気[き]をつけてください。',
        translation: ['Jalan ini banyak mobil, jadi harap berhati-hati.', 'There are many cars on this road, so please be careful.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa arti kata 車[くるま]?', 'What does 車[くるま] mean?'],
        '車[くるま]',
        [
          ['mobil', 'car'],
          ['stasiun', 'station'],
          ['jalan raya', 'road'],
          ['jembatan', 'bridge'],
        ],
        0,
        [
          ['Benar! 車[くるま] berarti mobil.', 'Correct! 車[くるま] means car.'],
          ['Stasiun adalah 駅[えき].', 'Station is 駅[えき].'],
          ['Jalan adalah 道[みち].', 'Road is 道[みち].'],
          ['Jembatan adalah 橋[はし].', 'Bridge is 橋[はし].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih objek yang tepat untuk verba 運転します.', 'Choose the right object for the verb 運転します.'],
        '兄[あに]は毎日[まいにち]（　　）を運転[うんてん]して会社[かいしゃ]へ行[い]きます。',
        [
          ['車[くるま]', '車[くるま]'],
          ['駅[えき]', '駅[えき]'],
          ['道[みち]', '道[みち]'],
          ['銀行[ぎんこう]', '銀行[ぎんこう]'],
        ],
        0,
        [
          ['Tepat! 車[くるま]を運転[うんてん]する berarti menyetir mobil.', 'Correct! 車[くるま]を運転[うんてん]する means to drive a car.'],
          ['駅[えき] adalah bangunan stasiun, tidak bisa dikemudikan.', '駅[えき] is a station building, not something you drive.'],
          ['道[みち] berarti jalan, bukan kendaraan.', '道[みち] is a road, not a vehicle.'],
          ['銀行[ぎんこう] adalah bank.', '銀行[ぎんこう] is a bank.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V168',
    meaning: ['pesawat terbang', 'airplane'],
    usage: [
      'Alat transportasi udara untuk perjalanan antarpulau atau antarnegara. Sering muncul bersama 空港 (bandara) dan 切符/チケット (tiket).',
      'Air transport for domestic or international travel. Frequently paired with 空港 (airport) and tickets.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '飛行機[ひこうき]に乗[の]る', translation: ['naik pesawat terbang', 'to board an airplane'] },
        { ja: '飛行機[ひこうき]で行[い]く', translation: ['pergi naik pesawat', 'to go by plane'] },
      ],
      kanjiLinks: [
        { character: '行', meaning: ['pergi; melaju', 'go; move'] },
      ],
    },
    examples: [
      {
        context: ['Perjalanan luar negeri', 'International travel'],
        ja: '日本[にほん]まで飛行機[ひこうき]で七時間[ななじかん]かかります。',
        translation: ['Ke Jepang memakan waktu tujuh jam naik pesawat.', 'It takes seven hours to Japan by airplane.'],
      },
      {
        context: ['Di bandara', 'At the airport'],
        ja: '十時[じゅうじ]の飛行機[ひこうき]はもう出発[しゅっぱつ]しました。',
        translation: ['Pesawat pukul sepuluh sudah berangkat.', 'The ten o’clock flight has already departed.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang benar untuk 飛行機[ひこうき].', 'Choose the right meaning for 飛行機[ひこうき].'],
        '飛行機[ひこうき]',
        [
          ['pesawat terbang', 'airplane'],
          ['kereta bawah tanah', 'subway'],
          ['kapal penumpang', 'passenger ship'],
          ['sepeda', 'bicycle'],
        ],
        0,
        [
          ['Benar! 飛行機[ひこうき] berarti pesawat terbang.', 'Correct! 飛行機[ひこうき] means airplane.'],
          ['Kereta bawah tanah adalah 地下鉄[ちかてつ].', 'Subway is 地下鉄[ちかてつ].'],
          ['Kapal adalah 船[ふね].', 'Ship is 船[ふね].'],
          ['Sepeda adalah 自転車[じてんしゃ].', 'Bicycle is 自転車[じてんしゃ].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat di bandara berikut.', 'Complete this airport sentence.'],
        '空港[くうこう]から（　　）で北海道[ほっかいどう]へ行[い]きます。',
        [
          ['飛行機[ひこうき]', '飛行機[ひこうき]'],
          ['自転車[じてんしゃ]', '自転車[じてんしゃ]'],
          ['図書館[としょかん]', '図書館[としょかん]'],
          ['橋[はし]', '橋[はし]'],
        ],
        0,
        [
          ['Tepat! Dari 空港[くうこう] (bandara), kita bepergian naik 飛行機[ひこうき].', 'Spot on! From an airport (空港), you travel by 飛行機[ひこうき].'],
          ['自転車[じてんしゃ] tidak berangkat dari bandara ke Hokkaido.', '自転車[じてんしゃ] is a bicycle, not flown from an airport.'],
          ['図書館[としょかん] adalah perpustakaan.', '図書館[としょかん] means library.'],
          ['橋[はし] adalah jembatan.', '橋[はし] means bridge.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V169',
    meaning: ['kapal; perahu', 'boat; ship'],
    usage: [
      'Mencakup perahu kecil maupun kapal besar penyeberangan laut dan sungai. Menggunakan partikel で untuk sarana (船で行く) dan に bersama 乗る.',
      'Covers both small boats and large ships crossing seas or rivers. Takes で for means of transport (船で行く) and に with 乗る.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '船[ふね]に乗[の]る', translation: ['naik kapal', 'to board a boat/ship'] },
        { ja: '船[ふね]で行[い]く', translation: ['pergi naik kapal', 'to go by ship'] },
      ],
    },
    examples: [
      {
        context: ['Wisata pulau', 'Island trip'],
        ja: 'その島[しま]へは船[ふね]で三十分[さんじゅっぷん]かかります。',
        translation: ['Ke pulau itu memakan waktu tiga puluh menit naik kapal.', 'It takes thirty minutes by boat to that island.'],
      },
      {
        context: ['Melihat pelabuhan', 'At the harbor'],
        ja: '大[おお]きい船[ふね]がゆっくり港[みなと]に入[はい]ります。',
        translation: ['Kapal besar itu masuk ke pelabuhan dengan perlahan.', 'A large ship is slowly entering the harbor.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa arti kata 船[ふね]?', 'What does 船[ふね] mean?'],
        '船[ふね]',
        [
          ['kapal; perahu', 'boat; ship'],
          ['pesawat terbang', 'airplane'],
          ['jembatan kayu', 'wooden bridge'],
          ['taman kota', 'city park'],
        ],
        0,
        [
          ['Benar! 船[ふね] berarti kapal atau perahu.', 'Correct! 船[ふね] means boat or ship.'],
          ['Pesawat adalah 飛行機[ひこうき].', 'Airplane is 飛行機[ひこうき].'],
          ['Jembatan adalah 橋[はし].', 'Bridge is 橋[はし].'],
          ['Taman adalah 公園[こうえん].', 'Park is 公園[こうえん].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih kendaraan yang tepat untuk menyeberang ke pulau kecil.', 'Choose the right vehicle for crossing to a small island.'],
        '海[うみ]を渡[わた]って、（　　）で島[しま]へ行[い]きました。',
        [
          ['船[ふね]', '船[ふね]'],
          ['地下鉄[ちかてつ]', '地下鉄[ちかてつ]'],
          ['自転車[じてんしゃ]', '自転車[じてんしゃ]'],
          ['タクシー', 'タクシー'],
        ],
        0,
        [
          ['Tepat! Menyeberangi laut menuju pulau menggunakan 船[ふね].', 'Correct! Crossing the sea to an island uses a 船[ふね].'],
          ['地下鉄[ちかてつ] adalah kereta bawah tanah perkotaan.', '地下鉄[ちかてつ] is an urban subway.'],
          ['自転車[じてんしゃ] tidak bisa menyeberangi laut.', '自転車[じてんしゃ] cannot cross the sea.'],
          ['タクシー hanya beroperasi di jalan darat.', 'タクシー only operates on roads.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V170',
    meaning: ['jalan; rute', 'road; street; way'],
    usage: [
      'Menunjuk jalan raya, gang, maupun rute menuju suatu lokasi. Saat berjalan menyusuri jalan, gunakan partikel を (道を歩く).',
      'Refers to a road, street, or route to a place. When walking along a road, pair it with the particle を (道を歩く).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '道[みち]を歩[ある]く', translation: ['berjalan menyusuri jalan', 'to walk along the road'] },
        { ja: '道[みち]を聞[き]く', translation: ['bertanya jalan/arah', 'to ask for directions'] },
      ],
      trap: {
        wrong: ['道[みち]で歩[ある]く', '道[みち]で歩[ある]く'],
        right: ['道[みち]を歩[ある]く', '道[みち]を歩[ある]く'],
        note: [
          'Untuk gerak melintasi atau menyusuri jalur (歩く・走る・渡る), gunakan partikel を, bukan で.',
          'For movement along or across a path (歩く, 走る, 渡る), use the particle を rather than で.',
        ],
      },
      kanjiLinks: [{ character: '道', meaning: ['jalan; rute', 'road; way'] }],
    },
    examples: [
      {
        context: ['Tersesat di kota', 'Lost in the city'],
        ja: '駅[えき]への道[みち]が分[わ]からないので、警察[けいさつ]に聞[き]きました。',
        translation: ['Karena tidak tahu jalan ke stasiun, saya bertanya kepada polisi.', 'I did not know the way to the station, so I asked a police officer.'],
      },
      {
        context: ['Memberi petunjuk arah', 'Giving directions'],
        ja: 'この道[みち]を真[ま]っ直[す]ぐ行[い]くと、右[みぎ]に銀行[ぎんこう]があります。',
        translation: ['Jika lurus mengikuti jalan ini, di sebelah kanan ada bank.', 'If you go straight down this street, there is a bank on the right.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 道[みち].', 'Choose the correct meaning of 道[みち].'],
        '道[みち]',
        [
          ['jalan; rute', 'road; way'],
          ['kota kecil', 'town'],
          ['jembatan', 'bridge'],
          ['taman', 'park'],
        ],
        0,
        [
          ['Benar! 道[みち] berarti jalan atau rute.', 'Correct! 道[みち] means road or way.'],
          ['Kota kecil adalah 町[まち].', 'Town is 町[まち].'],
          ['Jembatan adalah 橋[はし].', 'Bridge is 橋[はし].'],
          ['Taman adalah 公園[こうえん].', 'Park is 公園[こうえん].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Partikel apa yang tepat untuk melengkapi kalimat menyusuri jalan ini?', 'Which particle correctly completes this walking-along-a-road sentence?'],
        '静[しず]かな道[みち]（　　）歩[ある]くのが好[す]きです。',
        [
          ['を', 'を'],
          ['に', 'に'],
          ['へ', 'へ'],
          ['が', 'が'],
        ],
        0,
        [
          ['Tepat! Gerakan menyusuri jalur bersama 歩く memakai partikel を.', 'Correct! Moving along a path with 歩く takes the particle を.'],
          ['Partikel に dipakai untuk titik tujuan akhir, bukan jalur yang disusuri.', 'に marks a final destination, not the path walked along.'],
          ['へ menandai arah tujuan, tidak cocok dengan 歩く secara langsung di sini.', 'へ marks direction toward a goal, not the path itself.'],
          ['が menandai subjek, padahal 道 bukan pelaku yang berjalan.', 'が marks the subject, whereas 道 is not doing the walking.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V171',
    meaning: ['timur', 'east'],
    usage: [
      'Arah mata angin timur. Di Jepang sering muncul pada nama pintu keluar stasiun (東口, pintu timur) atau wilayah seperti 東京 (Tokyo, ibu kota timur).',
      'The compass direction east. Very common in station exit names (東口, east exit) and place names like 東京 (Tokyo).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '東口[ひがしぐち]', translation: ['pintu keluar timur', 'east exit'] },
        { ja: '東[ひがし]の方[ほう]', translation: ['arah timur', 'toward the east'] },
      ],
      kanjiLinks: [{ character: '東', meaning: ['timur', 'east'] }],
    },
    examples: [
      {
        context: ['Bertemu di stasiun', 'Meeting at a station'],
        ja: '新宿駅[しんじゅくえき]の東口[ひがしぐち]で待[ま]っています。',
        translation: ['Saya menunggu di pintu keluar timur Stasiun Shinjuku.', 'I am waiting at the east exit of Shinjuku Station.'],
      },
      {
        context: ['Geografi dasar', 'Basic geography'],
        ja: '太陽[たいよう]は東[ひがし]から上[のぼ]ります。',
        translation: ['Matahari terbit dari arah timur.', 'The sun rises in the east.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa arti kanji 東[ひがし]?', 'What does 東[ひがし] mean?'],
        '東[ひがし]',
        [
          ['timur', 'east'],
          ['barat', 'west'],
          ['kanan', 'right'],
          ['kiri', 'left'],
        ],
        0,
        [
          ['Benar! 東[ひがし] berarti timur.', 'Correct! 東[ひがし] means east.'],
          ['Barat adalah 西[にし].', 'West is 西[にし].'],
          ['Kanan adalah 右[みぎ].', 'Right is 右[みぎ].'],
          ['Kiri adalah 左[ひだり].', 'Left is 左[ひだり].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi fakta arah mata angin berikut.', 'Complete this compass-direction statement.'],
        '太陽[たいよう]は朝[あさ]（　　）から出[で]ます。',
        [
          ['東[ひがし]', '東[ひがし]'],
          ['西[にし]', '西[にし]'],
          ['左[ひだり]', '左[ひだり]'],
          ['橋[はし]', '橋[はし]'],
        ],
        0,
        [
          ['Tepat! Matahari pagi terbit dari 東[ひがし] (timur).', 'Right! The morning sun rises in the 東[ひがし] (east).'],
          ['西[にし] adalah barat, tempat matahari terbenam.', '西[にし] is west, where the sun sets.'],
          ['左[ひだり] adalah kiri, bergantung posisi menghadap.', '左[ひだり] is left, which depends on where you face.'],
          ['橋[はし] berarti jembatan.', '橋[はし] means bridge.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V172',
    meaning: ['barat', 'west'],
    usage: [
      'Arah mata angin barat, lawan kata dari 東 (timur). Sering muncul pada nama pintu stasiun (西口) maupun wilayah Kansai di Jepang barat (西日本).',
      'The compass direction west, opposite of 東 (east). Frequently seen in station exits (西口) and regional terms like 西日本 (western Japan).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '西口[にしぐち]', translation: ['pintu keluar barat', 'west exit'] },
        { ja: '西[にし]へ行[い]く', translation: ['pergi ke arah barat', 'to head west'] },
      ],
      kanjiLinks: [{ character: '西', meaning: ['barat', 'west'] }],
    },
    examples: [
      {
        context: ['Mencari halte bus', 'Finding the bus terminal'],
        ja: 'バス乗[の]り場[ば]は駅[えき]の西[にし]にあります。',
        translation: ['Terminal bus ada di sebelah barat stasiun.', 'The bus boarding area is on the west side of the station.'],
      },
      {
        context: ['Peta wilayah', 'Looking at a map'],
        ja: '京都[きょうと]は東京[とうきょう]より西[にし]にあります。',
        translation: ['Kyoto terletak di sebelah barat Tokyo.', 'Kyoto is located west of Tokyo.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 西[にし].', 'Choose the correct meaning of 西[にし].'],
        '西[にし]',
        [
          ['barat', 'west'],
          ['timur', 'east'],
          ['lurus', 'straight'],
          ['dekat', 'near'],
        ],
        0,
        [
          ['Benar! 西[にし] berarti barat.', 'Correct! 西[にし] means west.'],
          ['Timur adalah 東[ひがし].', 'East is 東[ひがし].'],
          ['Lurus adalah 真[ま]っ直[す]ぐ.', 'Straight is 真[ま]っ直[す]ぐ.'],
          ['Dekat adalah 近[ちか]い.', 'Near is 近[ちか]い.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih arah yang berlawanan dengan 東 untuk melengkapi kalimat ini.', 'Choose the direction opposite 東 to complete this sentence.'],
        '夕方[ゆうがた]、空[そら]の（　　）が赤[あか]くなります。',
        [
          ['西[にし]', '西[にし]'],
          ['東[ひがし]', '東[ひがし]'],
          ['右[みぎ]', '右[みぎ]'],
          ['道[みち]', '道[みち]'],
        ],
        0,
        [
          ['Tepat! Saat senja, langit di arah 西[にし] (barat) memerah karena matahari terbenam.', 'Correct! At dusk, the 西[にし] (west) sky turns red as the sun sets.'],
          ['東[ひがし] adalah arah matahari terbit di pagi hari.', '東[ひがし] is where the sun rises in the morning.'],
          ['右[みぎ] berarti kanan, bukan arah mata angin.', '右[みぎ] means right, not a compass direction.'],
          ['道[みち] berarti jalan.', '道[みち] means road.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V173',
    meaning: ['jembatan', 'bridge'],
    usage: [
      'Bangunan penghubung yang melintasi sungai atau jalan. Sering digunakan bersama verba 渡る (menyeberangi jembatan: 橋を渡る).',
      'Structure spanning a river or road. Commonly paired with the verb 渡る (to cross a bridge: 橋を渡る).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '橋[はし]を渡[わた]る', translation: ['menyeberangi jembatan', 'to cross a bridge'] },
        { ja: '大[おお]きい橋[はし]', translation: ['jembatan besar', 'a big bridge'] },
      ],
      trap: {
        note: [
          'Hati-hati aksen nada! 橋 はし (jembatan) bernada rendah-tinggi lalu turun di partikel (Odaka 2), sedangkan 箸 はし (sumpit) turun di suku kata pertama (Atamadaka 1).',
          'Watch the pitch accent! 橋 はし (bridge) rises on し and drops on the particle (Odaka 2), while 箸 はし (chopsticks) drops after は (Atamadaka 1).',
        ],
      },
      nuance: [
        {
          compareTerm: '箸',
          compareReading: 'はし',
          diff: [
            'Keduanya dibaca はし, tetapi 橋 (jembatan) beraksen Odaka (2) dan 箸 (sumpit) beraksen Atamadaka (1).',
            'Both are read はし, but 橋 (bridge) is Odaka (2) whereas 箸 (chopsticks) is Atamadaka (1).',
          ],
        },
      ],
    },
    examples: [
      {
        context: ['Petunjuk ke taman', 'Directions to the park'],
        ja: 'あの白[しろ]い橋[はし]を渡[わた]ると、すぐ公園[こうえん]です。',
        translation: ['Begitu menyeberangi jembatan putih itu, langsung sampai taman.', 'Once you cross that white bridge, the park is right there.'],
      },
      {
        context: ['Jalan sore', 'Evening stroll'],
        ja: '橋[はし]の上[うえ]から川[かわ]を見[み]ました。',
        translation: ['Saya melihat sungai dari atas jembatan.', 'I looked at the river from the top of the bridge.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 橋[はし].', 'Choose the correct meaning of 橋[はし].'],
        '橋[はし]',
        [
          ['jembatan', 'bridge'],
          ['sumpit makan', 'chopsticks'],
          ['stasiun kereta', 'train station'],
          ['pintu keluar', 'exit'],
        ],
        0,
        [
          ['Benar! Kanji 橋[はし] berarti jembatan.', 'Correct! The kanji 橋[はし] means bridge.'],
          ['Sumpit ditulis dengan kanji 箸[はし], bukan 橋[はし].', 'Chopsticks are written 箸[はし], not 橋[はし].'],
          ['Stasiun adalah 駅[えき].', 'Station is 駅[えき].'],
          ['Pintu keluar adalah 出口[でぐち].', 'Exit is 出口[でぐち].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih objek yang paling wajar untuk verba 渡ります.', 'Choose the most natural object for the verb 渡ります.'],
        '川[かわ]の上[うえ]の（　　）を渡[わた]って、左[ひだり]へ曲[ま]がってください。',
        [
          ['橋[はし]', '橋[はし]'],
          ['銀行[ぎんこう]', '銀行[ぎんこう]'],
          ['空港[くうこう]', '空港[くうこう]'],
          ['電車[でんしゃ]', '電車[でんしゃ]'],
        ],
        0,
        [
          ['Tepat! 橋[はし]を渡[わた]る berarti menyeberangi jembatan di atas sungai.', 'Right! 橋[はし]を渡[わた]る means crossing the bridge over the river.'],
          ['銀行[ぎんこう] (bank) adalah gedung, bukan sesuatu yang diseberangi.', '銀行[ぎんこう] (bank) is a building, not crossed over a river.'],
          ['空港[くうこう] (bandara) tidak berada di atas sungai untuk diseberangi.', '空港[くうこう] (airport) is not crossed over a river.'],
          ['電車[でんしゃ] dinaiki (乗る), bukan diseberangi.', '電車[でんしゃ] is boarded (乗る), not crossed.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V174',
    meaning: ['kanan', 'right (direction/side)'],
    usage: [
      'Menunjuk sisi kanan atau arah belok kanan. Digunakan dalam pola 右へ/に曲がる (belok kanan) dan 〜の右にある (berada di sebelah kanan ...).',
      'Indicates the right side or turning right. Used in 右へ/に曲がる (turn right) and 〜の右にある (to the right of ...).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '右[みぎ]へ曲[ま]がる', translation: ['belok ke kanan', 'to turn right'] },
        { ja: '右[みぎ]側[がわ]', translation: ['sisi sebelah kanan', 'the right side'] },
      ],
      kanjiLinks: [{ character: '右', meaning: ['kanan', 'right'] }],
    },
    examples: [
      {
        context: ['Mengarahkan sopir', 'Guiding a driver'],
        ja: '次[つぎ]の角[かど]を右[みぎ]へ曲[ま]がってください。',
        translation: ['Tolong belok kanan di tikungan berikutnya.', 'Please turn right at the next corner.'],
      },
      {
        context: ['Mencari kantor pos', 'Finding the post office'],
        ja: '郵便局[ゆうびんきょく]は銀行[ぎんこう]の右[みぎ]にあります。',
        translation: ['Kantor pos ada di sebelah kanan bank.', 'The post office is to the right of the bank.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa arti kata 右[みぎ]?', 'What does 右[みぎ] mean?'],
        '右[みぎ]',
        [
          ['kanan', 'right'],
          ['kiri', 'left'],
          ['timur', 'east'],
          ['lurus', 'straight'],
        ],
        0,
        [
          ['Benar! 右[みぎ] berarti kanan.', 'Correct! 右[みぎ] means right.'],
          ['Kiri adalah 左[ひだり].', 'Left is 左[ひだり].'],
          ['Timur adalah 東[ひがし].', 'East is 東[ひがし].'],
          ['Lurus adalah 真[ま]っ直[す]ぐ.', 'Straight is 真[ま]っ直[す]ぐ.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih pasangan kata yang melengkapi ungkapan melihat kiri-kanan saat menyeberang.', 'Complete this safety expression about looking both ways before crossing.'],
        '道[みち]を渡[わた]る前[まえ]に、左[ひだり]と（　　）をよく見[み]ます。',
        [
          ['右[みぎ]', '右[みぎ]'],
          ['駅[えき]', '駅[えき]'],
          ['船[ふね]', '船[ふね]'],
          ['町[まち]', '町[まち]'],
        ],
        0,
        [
          ['Tepat! 左[ひだり]と右[みぎ] berarti kiri dan kanan.', 'Correct! 左[ひだり]と右[みぎ] means left and right.'],
          ['駅[えき] adalah stasiun, bukan pasangan dari 左.', '駅[えき] is a station, not the pair of 左.'],
          ['船[ふね] berarti kapal.', '船[ふね] means ship.'],
          ['町[まち] berarti kota kecil.', '町[まち] means town.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V175',
    meaning: ['kiri', 'left (direction/side)'],
    usage: [
      'Menunjuk sisi kiri atau arah belok kiri, lawan kata dari 右 (kanan). Sangat penting di Jepang karena lalu lintas kendaraan berjalan di sisi kiri.',
      'Indicates the left side or turning left, opposite of 右 (right). Especially useful in Japan, where road traffic keeps to the left.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '左[ひだり]に曲[ま]がる', translation: ['belok ke kiri', 'to turn left'] },
        { ja: '左[ひだり]手[て]', translation: ['tangan kiri', 'left hand'] },
      ],
      kanjiLinks: [{ character: '左', meaning: ['kiri', 'left'] }],
    },
    examples: [
      {
        context: ['Menuju perpustakaan', 'Walking to the library'],
        ja: '信号[しんごう]を左[ひだり]に曲[ま]がると、図書館[としょかん]が見[み]えます。',
        translation: ['Jika belok kiri di lampu lalu lintas, perpustakaan akan terlihat.', 'If you turn left at the traffic light, you will see the library.'],
      },
      {
        context: ['Aturan lalu lintas', 'Traffic rule'],
        ja: '日本[にほん]では車[くるま]は道[みち]の左[ひだり]を走[はし]ります。',
        translation: ['Di Jepang mobil melaju di sisi kiri jalan.', 'In Japan, cars drive on the left side of the road.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 左[ひだり].', 'Choose the right meaning for 左[ひだり].'],
        '左[ひだり]',
        [
          ['kiri', 'left'],
          ['kanan', 'right'],
          ['barat', 'west'],
          ['jauh', 'far'],
        ],
        0,
        [
          ['Benar! 左[ひだり] berarti kiri.', 'Correct! 左[ひだり] means left.'],
          ['Kanan adalah 右[みぎ].', 'Right is 右[みぎ].'],
          ['Barat adalah 西[にし].', 'West is 西[にし].'],
          ['Jauh adalah 遠[とお]い.', 'Far is 遠[とお]い.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi petunjuk jalan menuju taman berikut.', 'Complete this direction to the park.'],
        '病院[びょういん]の前[まえ]を（　　）へ曲[ま]がってください。',
        [
          ['左[ひだり]', '左[ひだり]'],
          ['速[はや]い', '速[はや]い'],
          ['近[ちか]い', '近[ちか]い'],
          ['遅[おそ]い', '遅[おそ]い'],
        ],
        0,
        [
          ['Tepat! 左[ひだり]へ曲[ま]がる berarti belok ke kiri.', 'Correct! 左[ひだり]へ曲[ま]がる means to turn left.'],
          ['速[はや]い adalah kata sifat (cepat), tidak bisa diikuti へ曲がる.', '速[はや]い is an adjective (fast) and cannot precede へ曲がる.'],
          ['近[ちか]い adalah kata sifat (dekat), bukan arah belok.', '近[ちか]い means near, not a turning direction.'],
          ['遅[おそ]い adalah kata sifat (lambat/terlambat).', '遅[おそ]い means slow or late.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V176',
    meaning: ['lurus ke depan', 'straight ahead'],
    usage: [
      'Menyatakan arah berjalan atau berkendara tanpa berbelok. Dipakai langsung di depan kata kerja gerak seperti 行く atau 歩く tanpa partikel に.',
      'Indicates moving straight without turning. Used directly before motion verbs like 行く or 歩く without needing the particle に.',
    ],
    guide: {
      pos: 'adverb',
      register: 'neutral',
      collocations: [
        { ja: '真[ま]っ直[す]ぐ行[い]く', translation: ['jalan lurus terus', 'to go straight ahead'] },
        { ja: '真[ま]っ直[す]ぐ歩[ある]く', translation: ['berjalan kaki lurus', 'to walk straight'] },
      ],
    },
    examples: [
      {
        context: ['Menunjukkan jalan', 'Giving street directions'],
        ja: 'この道[みち]を百[ひゃく]メートル真[ま]っ直[す]ぐ行[い]ってください。',
        translation: ['Tolong jalan lurus seratus meter mengikuti jalan ini.', 'Please go straight down this road for 100 meters.'],
      },
      {
        context: ['Pulang langsung', 'Heading straight home'],
        ja: '今日[きょう]は仕事[しごと]の後[あと]で、真[ま]っ直[す]ぐ家[いえ]へ帰[かえ]ります。',
        translation: ['Hari ini setelah kerja saya langsung pulang ke rumah.', 'Today after work I am going straight home.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa arti 真[ま]っ直[す]ぐ?', 'What does 真[ま]っ直[す]ぐ mean?'],
        '真[ま]っ直[す]ぐ',
        [
          ['lurus ke depan', 'straight ahead'],
          ['belok tajam', 'sharp turn'],
          ['sangat jauh', 'very far'],
          ['dengan lambat', 'slowly'],
        ],
        0,
        [
          ['Benar! 真[ま]っ直[す]ぐ berarti lurus ke depan (juga bisa berarti langsung).', 'Correct! 真[ま]っ直[す]ぐ means straight ahead (or directly).'],
          ['Berbelok adalah 曲[ま]がる.', 'To turn is 曲[ま]がる.'],
          ['Jauh adalah 遠[とお]い.', 'Far is 遠[とお]い.'],
          ['Lambat adalah 遅[おそ]い.', 'Slow is 遅[おそ]い.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih kata keterangan yang tepat untuk berjalan tanpa berbelok.', 'Choose the adverb for continuing without turning.'],
        '曲[ま]がらないで、そのまま（　　）歩[ある]いてください。',
        [
          ['真[ま]っ直[す]ぐ', '真[ま]っ直[す]ぐ'],
          ['どうやって', 'どうやって'],
          ['右[みぎ]', '右[みぎ]'],
          ['東[ひがし]', '東[ひがし]'],
        ],
        0,
        [
          ['Tepat! 曲がらないで diikuti 真[ま]っ直[す]ぐ歩[ある]いてください (jangan belok, jalan lurus saja).', 'Correct! 曲がらないで pairs naturally with 真[ま]っ直[す]ぐ歩[ある]いてください (do not turn, just walk straight).'],
          ['どうやって adalah kata tanya (bagaimana caranya), bukan perintah arah.', 'どうやって is a question word (how), not a direction.'],
          ['右[みぎ] membutuhkan partikel へ/に dan bertentangan dengan 曲がらないで.', '右[みぎ] needs a particle and contradicts "do not turn".'],
          ['東[ひがし] membutuhkan partikel へ/に.', '東[ひがし] requires a particle like へ or に.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V177',
    meaning: ['dekat', 'near; close'],
    usage: [
      'Menyatakan jarak fisik yang pendek antara dua tempat. Sering digunakan dalam pola AはBから近い (A dekat dari B) atau 近くの〜 (yang ada di dekat sini).',
      'Describes a short physical distance between places. Frequently used in the pattern AはBから近い (A is close to B) or 近くの〜 (nearby ...).',
    ],
    guide: {
      pos: 'i-adj',
      register: 'neutral',
      collocations: [
        { ja: '駅[えき]から近[ちか]い', translation: ['dekat dari stasiun', 'close to the station'] },
        { ja: '近[ちか]くの公園[こうえん]', translation: ['taman di dekat sini', 'a nearby park'] },
      ],
      kanjiLinks: [{ character: '近', meaning: ['dekat', 'near'] }],
    },
    examples: [
      {
        context: ['Bercerita tentang rumah', 'Talking about home'],
        ja: '私[わたし]の家[いえ]は学校[がっこう]からとても近[ちか]いです。',
        translation: ['Rumah saya sangat dekat dari sekolah.', 'My house is very close to school.'],
      },
      {
        context: ['Mencari ATM', 'Looking for a bank'],
        ja: 'この辺[あた]りに近[ちか]い銀行[ぎんこう]はありますか。',
        translation: ['Apakah ada bank yang dekat di sekitar sini?', 'Is there a bank close by around here?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 近[ちか]い.', 'Choose the correct meaning of 近[ちか]い.'],
        '近[ちか]い',
        [
          ['dekat', 'near; close'],
          ['jauh', 'far'],
          ['cepat', 'fast'],
          ['lambat', 'slow'],
        ],
        0,
        [
          ['Benar! 近[ちか]い berarti dekat.', 'Correct! 近[ちか]い means near or close.'],
          ['Jauh adalah 遠[とお]い (lawan katanya).', 'Far is 遠[とお]い (its antonym).'],
          ['Cepat adalah 速[はや]い.', 'Fast is 速[はや]い.'],
          ['Lambat adalah 遅[おそ]い.', 'Slow is 遅[おそ]い.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang jarak yang bisa ditempuh 3 menit jalan kaki.', 'Complete this sentence about a three-minute walk.'],
        '歩[ある]いて三分[さんぷん]なので、駅[えき]からとても（　　）です。',
        [
          ['近[ちか]い', '近[ちか]い'],
          ['遠[とお]い', '遠[とお]い'],
          ['遅[おそ]い', '遅[おそ]い'],
          ['速[はや]い', '速[はや]い'],
        ],
        0,
        [
          ['Tepat! Jarak tiga menit jalan kaki menandakan tempatnya sangat 近[ちか]い (dekat).', 'Correct! A three-minute walk means the place is very 近[ちか]い (close).'],
          ['遠[とお]い berarti jauh, bertentangan dengan tiga menit jalan kaki.', '遠[とお]い means far, contradicting a three-minute walk.'],
          ['遅[おそ]い menggambarkan kecepatan atau keterlambatan, bukan jarak.', '遅[おそ]い describes speed or lateness, not distance.'],
          ['速[はや]い berarti cepat, tidak menerangkan jarak stasiun.', '速[はや]い means fast, not distance from a station.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V178',
    meaning: ['jauh', 'far; distant'],
    usage: [
      'Lawan kata dari 近い, menyatakan jarak yang cukup jauh untuk ditempuh. Perhatikan vokal panjang おお pada bacaannya: とおい.',
      'Opposite of 近い, expressing a long distance. Note the long vowel in its reading: とおい.',
    ],
    guide: {
      pos: 'i-adj',
      register: 'neutral',
      collocations: [
        { ja: '駅[えき]から遠[とお]い', translation: ['jauh dari stasiun', 'far from the station'] },
        { ja: '遠[とお]い町[まち]', translation: ['kota yang jauh', 'a distant town'] },
      ],
      kanjiLinks: [{ character: '遠', meaning: ['jauh', 'far'] }],
    },
    examples: [
      {
        context: ['Pulang kampung', 'Visiting hometown'],
        ja: '空港[くうこう]は町[まち]から少[すこ]し遠[とお]いです。',
        translation: ['Bandaranya agak jauh dari kota.', 'The airport is a bit far from town.'],
      },
      {
        context: ['Memilih transportasi', 'Choosing transport'],
        ja: '歩[ある]くには遠[とお]いので、バスに乗[の]りましょう。',
        translation: ['Terlalu jauh untuk jalan kaki, jadi mari naik bus.', 'It is too far to walk, so let us take the bus.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa arti kata 遠[とお]い?', 'What does 遠[とお]い mean?'],
        '遠[とお]い',
        [
          ['jauh', 'far'],
          ['dekat', 'near'],
          ['cepat', 'fast'],
          ['lurus', 'straight'],
        ],
        0,
        [
          ['Benar! 遠[とお]い berarti jauh.', 'Correct! 遠[とお]い means far.'],
          ['Dekat adalah 近[ちか]い.', 'Near is 近[ちか]い.'],
          ['Cepat adalah 速[はや]い.', 'Fast is 速[はや]い.'],
          ['Lurus adalah 真[ま]っ直[す]ぐ.', 'Straight is 真[ま]っ直[す]ぐ.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih kata sifat yang sesuai dengan alasan naik taksi berikut.', 'Choose the adjective that explains why they took a taxi.'],
        '病院[びょういん]まで（　　）ので、タクシーで行[い]きました。',
        [
          ['遠[とお]い', '遠[とお]い'],
          ['近[ちか]い', '近[ちか]い'],
          ['速[はや]い', '速[はや]い'],
          ['遅[おそ]い', '遅[おそ]い'],
        ],
        0,
        [
          ['Tepat! Karena jaraknya 遠[とお]い (jauh), mereka memilih naik taksi.', 'Right! Because it is 遠[とお]い (far), they took a taxi.'],
          ['Jika 近[ちか]い (dekat), biasanya cukup berjalan kaki.', 'If it were 近[ちか]い (near), walking would usually suffice.'],
          ['速[はや]い menerangkan kecepatan, bukan jarak lokasi.', '速[はや]い describes speed, not distance to a location.'],
          ['遅[おそ]い berarti lambat/terlambat, kurang tepat untuk 病院まで.', '遅[おそ]い means slow/late, which does not describe distance to a hospital.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V179',
    meaning: ['cepat (kecepatan)', 'fast; quick (speed)'],
    usage: [
      'Menyatakan kecepatan gerak kendaraan, lari, atau kerja mesin. Berbeda kanjinya dengan 早い yang berarti "awal / pagi-pagi" dalam konteks waktu.',
      'Describes the speed of vehicles, running, or motion. Uses a different kanji from 早い, which means "early" in time.',
    ],
    guide: {
      pos: 'i-adj',
      register: 'neutral',
      collocations: [
        { ja: '速[はや]く走[はし]る', translation: ['berlari dengan cepat', 'to run fast'] },
        { ja: '速[はや]い電車[でんしゃ]', translation: ['kereta yang cepat', 'a fast train'] },
      ],
      nuance: [
        {
          compareTerm: '早い',
          compareReading: 'はやい',
          diff: [
            '速い = cepat dalam hal kecepatan gerak; 早い = awal/dini dalam hal waktu (misalnya 早く起きる, bangun pagi-pagi).',
            '速い refers to physical speed, whereas 早い refers to being early in time (e.g. 早く起きる, wake up early).',
          ],
        },
      ],
      kanjiLinks: [{ character: '速', meaning: ['kecepatan; cepat', 'speed; fast'] }],
    },
    examples: [
      {
        context: ['Membandingkan transportasi', 'Comparing transport'],
        ja: '新幹線[しんかんせん]はとても速[はや]いです。',
        translation: ['Shinkansen sangat cepat.', 'The bullet train is very fast.'],
      },
      {
        context: ['Olahraga di taman', 'Exercising at the park'],
        ja: '弟[おとうと]はクラスで一番[いちばん]速[はや]く走[はし]ります。',
        translation: ['Adik laki-laki saya berlari paling cepat di kelas.', 'My younger brother runs the fastest in his class.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih perbedaan makna yang tepat untuk kanji 速[はや]い.', 'Choose the exact meaning of the kanji 速[はや]い.'],
        '速[はや]い',
        [
          ['cepat (kecepatan gerak)', 'fast (speed)'],
          ['lambat (kecepatan)', 'slow (speed)'],
          ['jauh (jarak)', 'far (distance)'],
          ['dekat (jarak)', 'near (distance)'],
        ],
        0,
        [
          ['Benar! 速[はや]い khusus menyatakan kecepatan gerak yang tinggi.', 'Correct! 速[はや]い specifically expresses high speed.'],
          ['Lambat adalah 遅[おそ]い.', 'Slow is 遅[おそ]い.'],
          ['Jauh adalah 遠[とお]い.', 'Far is 遠[とお]い.'],
          ['Dekat adalah 近[ちか]い.', 'Near is 近[ちか]い.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat perbandingan kereta dan bus ini.', 'Complete this comparison between trains and buses.'],
        'バスより地下鉄[ちかてつ]のほうがずっと（　　）です。',
        [
          ['速[はや]い', '速[はや]い'],
          ['遠[とお]い', '遠[とお]い'],
          ['近[ちか]い', '近[ちか]い'],
          ['右[みぎ]', '右[みぎ]'],
        ],
        0,
        [
          ['Tepat! Membandingkan waktu tempuh: kereta bawah tanah jauh lebih 速[はや]い (cepat) daripada bus.', 'Correct! Comparing travel speed: the subway is much 速[はや]い (faster) than the bus.'],
          ['遠[とお]い berarti jauh, tidak cocok membandingkan kecepatan moda transportasi.', '遠[とお]い means far, not how fast a vehicle is.'],
          ['近[ちか]い berarti dekat, bukan perbandingan kecepatan.', '近[ちか]い means near, not speed.'],
          ['右[みぎ] adalah kata benda (kanan).', '右[みぎ] is a noun (right).'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V180',
    meaning: ['lambat; terlambat', 'slow; late'],
    usage: [
      'Memiliki dua fungsi sekaligus: lawan kata dari 速い (lambat dalam kecepatan) dan lawan kata dari 早い (larut/terlambat dalam waktu).',
      'Serves as the opposite of both 速い (slow in speed) and 早い (late in time).',
    ],
    guide: {
      pos: 'i-adj',
      register: 'neutral',
      collocations: [
        { ja: '夜[よる]遅[おそ]く', translation: ['larut malam', 'late at night'] },
        { ja: '歩[ある]くのが遅[おそ]い', translation: ['jalannya lambat', 'to walk slowly'] },
      ],
    },
    examples: [
      {
        context: ['Lembur kantor', 'Working late'],
        ja: '昨日[きのう]は遅[おそ]くまで会社[かいしゃ]で仕事[しごと]をしました。',
        translation: ['Kemarin saya bekerja di kantor sampai larut.', 'Yesterday I worked at the office until late.'],
      },
      {
        context: ['Naik bus saat macet', 'Stuck in traffic'],
        ja: '道[みち]が込[こ]んでいて、バスがとても遅[おそ]いです。',
        translation: ['Jalannya macet sehingga bus melaju sangat lambat.', 'The road is congested, so the bus is very slow.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa dua makna utama kata 遅[おそ]い?', 'What are the two main meanings of 遅[おそ]い?'],
        '遅[おそ]い',
        [
          ['lambat; terlambat/larut', 'slow; late'],
          ['cepat; pagi-pagi', 'fast; early'],
          ['dekat; singkat', 'near; short'],
          ['jauh; panjang', 'far; long'],
        ],
        0,
        [
          ['Benar! 遅[おそ]い mencakup kecepatan (lambat) dan waktu (larut/terlambat).', 'Correct! 遅[おそ]い covers both speed (slow) and time (late).'],
          ['Cepat dan pagi-pagi adalah 速[はや]い dan 早[はや]い.', 'Fast and early are 速[はや]い and 早[はや]い.'],
          ['Dekat adalah 近[ちか]い.', 'Near is 近[ちか]い.'],
          ['Jauh adalah 遠[とお]い.', 'Far is 遠[とお]い.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih kata yang cocok saat melihat jam sudah tengah malam.', 'Pick the right word when noticing it is already late at night.'],
        'もう十一時[じゅういちじ]ですね。ずいぶん（　　）なりました。',
        [
          ['遅[おそ]く', '遅[おそ]く'],
          ['速[はや]く', '速[はや]く'],
          ['近[ちか]く', '近[ちか]く'],
          ['遠[とお]く', '遠[とお]く'],
        ],
        0,
        [
          ['Tepat! 遅[おそ]くなりました berarti hari sudah menjadi larut.', 'Correct! 遅[おそ]くなりました means it has gotten late.'],
          ['速[はや]く dipakai untuk kecepatan, bukan larutnya jam 11 malam.', '速[はや]く refers to speed, not getting late at 11 p.m.'],
          ['近[ちか]く berarti menjadi dekat.', '近[ちか]く refers to proximity.'],
          ['遠[とお]く berarti menjadi jauh.', '遠[とお]く refers to distance.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V181',
    meaning: ['naik (kendaraan)', 'to board; to ride'],
    usage: [
      'Menyatakan tindakan menaiki kendaraan umum maupun pribadi (kereta, bus, sepeda, pesawat). Kendaraan yang dinaiki WAJIB ditandai partikel に.',
      'Expresses boarding or riding public or private vehicles (trains, buses, bikes, planes). The vehicle MUST be marked with the particle に.',
    ],
    guide: {
      pos: 'verb-1',
      register: 'neutral',
      collocations: [
        { ja: '電車[でんしゃ]に乗[の]る', translation: ['naik kereta', 'to get on the train'] },
        { ja: '自転車[じてんしゃ]に乗[の]る', translation: ['mengendarai sepeda', 'to ride a bicycle'] },
      ],
      trap: {
        wrong: ['電車[でんしゃ]を乗[の]ります', '電車[でんしゃ]を乗[の]ります'],
        right: ['電車[でんしゃ]に乗[の]ります', '電車[でんしゃ]に乗[の]ります'],
        note: [
          '乗る selalu memakai partikel に untuk kendaraan, berbeda dengan 降りる (turun) yang memakai partikel を.',
          '乗る always takes the particle に for the vehicle, unlike 降りる (to get off), which takes を.',
        ],
      },
      kanjiLinks: [{ character: '乗', meaning: ['naik kendaraan', 'ride; board'] }],
    },
    examples: [
      {
        context: ['Berangkat ke kantor', 'Commuting'],
        ja: '七時[しちじ]半[はん]の電車[でんしゃ]に乗[の]ります。',
        translation: ['Saya naik kereta pukul setengah delapan.', 'I take the 7:30 train.'],
      },
      {
        context: ['Menuju bandara', 'Going to the airport'],
        ja: '駅[えき]から空港[くうこう]行[ゆ]きのバスに乗[の]りました。',
        translation: ['Dari stasiun saya naik bus jurusan bandara.', 'From the station I got on a bus bound for the airport.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 乗[の]る.', 'Choose the right meaning for 乗[の]る.'],
        '乗[の]る',
        [
          ['naik kendaraan', 'to board; to ride'],
          ['turun dari kendaraan', 'to get off a vehicle'],
          ['menyeberang jalan', 'to cross a street'],
          ['berbelok di tikungan', 'to turn at a corner'],
        ],
        0,
        [
          ['Benar! 乗[の]る berarti menaiki kendaraan.', 'Correct! 乗[の]る means to board or ride a vehicle.'],
          ['Turun dari kendaraan adalah 降[お]りる.', 'Getting off is 降[お]りる.'],
          ['Menyeberang adalah 渡[わた]る.', 'Crossing is 渡[わた]る.'],
          ['Berbelok adalah 曲[ま]がる.', 'Turning is 曲[ま]がる.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Partikel apa yang wajib dipakai bersama 乗ります?', 'Which particle must be used with 乗ります?'],
        '毎朝[まいあさ]、地下鉄[ちかてつ]（　　）乗[の]って学校[がっこう]へ行[い]きます。',
        [
          ['に', 'に'],
          ['を', 'を'],
          ['で', 'で'],
          ['が', 'が'],
        ],
        0,
        [
          ['Tepat! 地下鉄[ちかてつ]に乗[の]る selalu menggunakan partikel に.', 'Correct! 地下鉄[ちかてつ]に乗[の]る always uses に.'],
          ['Partikel を dipakai untuk 降[お]りる (turun), bukan 乗[の]る (naik).', 'を is used with 降[お]りる (get off), not 乗[の]る (board).'],
          ['で dipakai jika langsung diikuti 行く (地下鉄で行く), bukan 乗る.', 'で works with 行く (地下鉄で行く), not with 乗る.'],
          ['が menandai subjek, bukan kendaraan yang dinaiki.', 'が marks the subject, not the vehicle boarded.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V182',
    meaning: ['turun (dari kendaraan)', 'to get off (a vehicle)'],
    usage: [
      'Lawan kata dari 乗る, menyatakan keluar atau turun dari kereta, bus, taksi, maupun tangga. Kendaraan yang ditinggalkan ditandai partikel を, sedangkan stasiun tempat turun memakai で.',
      'Opposite of 乗る, expressing getting off a train, bus, taxi, or going down stairs. Mark the vehicle with を, and the station where you get off with で.',
    ],
    guide: {
      pos: 'verb-2',
      register: 'neutral',
      collocations: [
        { ja: '電車[でんしゃ]を降[お]りる', translation: ['turun dari kereta', 'to get off the train'] },
        { ja: '次[つぎ]の駅[えき]で降[お]りる', translation: ['turun di stasiun berikutnya', 'to get off at the next station'] },
      ],
      trap: {
        wrong: ['バスに降[お]ります', 'バスに降[お]ります'],
        right: ['バスを降[お]ります', 'バスを降[お]ります'],
        note: [
          'Turun dari kendaraan memakai partikel を (バスを降りる) dan termasuk verba Golongan 2: 降ります・降りて・降りない.',
          'Getting off a vehicle takes を (バスを降りる), and 降りる is a Group 2 (Ichidan) verb: 降ります, 降りて, 降りない.',
        ],
      },
    },
    examples: [
      {
        context: ['Di dalam kereta', 'Inside the train'],
        ja: '次[つぎ]の駅[えき]で電車[でんしゃ]を降[お]ります。',
        translation: ['Saya akan turun dari kereta di stasiun berikutnya.', 'I am getting off the train at the next station.'],
      },
      {
        context: ['Naik bus kota', 'Taking a city bus'],
        ja: '公園[こうえん]の前[まえ]でバスを降[お]りました。',
        translation: ['Saya turun dari bus di depan taman.', 'I got off the bus in front of the park.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 降[お]りる.', 'Choose the correct meaning of 降[お]りる.'],
        '降[お]りる',
        [
          ['turun dari kendaraan', 'to get off a vehicle'],
          ['naik kendaraan', 'to get on a vehicle'],
          ['tiba di tujuan', 'to arrive'],
          ['berhenti mendadak', 'to stop suddenly'],
        ],
        0,
        [
          ['Benar! 降[お]りる berarti turun dari kendaraan.', 'Correct! 降[お]りる means to get off a vehicle.'],
          ['Naik kendaraan adalah 乗[の]る.', 'Boarding is 乗[の]る.'],
          ['Tiba adalah 着[つ]く.', 'Arriving is 着[つ]く.'],
          ['Berhenti adalah 止[と]まる.', 'Stopping is 止[と]まる.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih bentuk kata kerja dan partikel yang tepat untuk turun di stasiun tujuan.', 'Choose the right verb phrase for getting off at your stop.'],
        '東京駅[とうきょうえき]で新幹線[しんかんせん]（　　）。',
        [
          ['を降[お]りました', 'を降[お]りました'],
          ['に乗[の]りました', 'に乗[の]りました'],
          ['に曲[ま]がりました', 'に曲[ま]がりました'],
          ['を歩[ある]きました', 'を歩[ある]きました'],
        ],
        0,
        [
          ['Tepat! で menandai tempat turun dan を降りました menandai kereta yang ditinggalkan.', 'Correct! で marks the station and を降りました marks getting off the train.'],
          ['Jika memakai 乗りました, stasiun keberangkatan biasanya diikuti から (東京駅から).', 'With 乗りました, the departure station typically uses から rather than で.'],
          ['曲がる dipakai untuk berbelok di jalan, bukan kereta.', '曲がる is for turning on a road, not trains.'],
          ['歩く berarti berjalan kaki.', '歩く means to walk.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V183',
    meaning: ['berjalan kaki', 'to walk'],
    usage: [
      'Menyatakan gerak berjalan kaki. Bentuk -て (歩いて) sangat sering dipakai sebagai keterangan cara tempuh, misalnya 駅まで歩いて十分 (10 menit jalan kaki ke stasiun).',
      'Expresses walking on foot. Its -te form (歩いて) is frequently used for travel method, as in 駅まで歩いて十分 (10 minutes on foot to the station).',
    ],
    guide: {
      pos: 'verb-1',
      register: 'neutral',
      collocations: [
        { ja: '歩[ある]いて行[い]く', translation: ['pergi dengan berjalan kaki', 'to go on foot'] },
        { ja: '公園[こうえん]を歩[ある]く', translation: ['jalan-jalan di taman', 'to walk through the park'] },
      ],
      kanjiLinks: [{ character: '歩', meaning: ['melangkah; jalan kaki', 'walk; step'] }],
    },
    examples: [
      {
        context: ['Berangkat ke sekolah', 'Going to school'],
        ja: '駅[えき]から学校[がっこう]まで歩[ある]いて行[い]きます。',
        translation: ['Dari stasiun ke sekolah saya pergi dengan berjalan kaki.', 'I walk from the station to school.'],
      },
      {
        context: ['Olahraga pagi', 'Morning exercise'],
        ja: '毎朝[まいあさ]、三十分[さんじゅっぷん]ぐらい公園[こうえん]を歩[ある]きます。',
        translation: ['Setiap pagi saya berjalan kaki di taman sekitar tiga puluh menit.', 'Every morning I walk in the park for about thirty minutes.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa arti kata kerja 歩[ある]く?', 'What does the verb 歩[ある]く mean?'],
        '歩[ある]く',
        [
          ['berjalan kaki', 'to walk'],
          ['berlari kencang', 'to run fast'],
          ['mengemudi mobil', 'to drive a car'],
          ['berhenti sejenak', 'to stop briefly'],
        ],
        0,
        [
          ['Benar! 歩[ある]く berarti berjalan kaki.', 'Correct! 歩[ある]く means to walk.'],
          ['Berlari adalah 走[はし]る.', 'To run is 走[はし]る.'],
          ['Mengemudi adalah 運転[うんてん]する.', 'To drive is 運転[うんてん]する.'],
          ['Berhenti adalah 止[と]まる.', 'To stop is 止[と]まる.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih bentuk -て yang tepat untuk menyatakan jarak jalan kaki.', 'Choose the right -te form for stating walking time.'],
        '家[いえ]から銀行[ぎんこう]まで（　　）五分[ごふん]です。',
        [
          ['歩[ある]いて', '歩[ある]いて'],
          ['歩[ある]って', '歩[ある]って'],
          ['乗[の]って', '乗[の]って'],
          ['着[つ]いて', '着[つ]いて'],
        ],
        0,
        [
          ['Tepat! Verba berakhiran く (歩く) berubah menjadi いて → 歩[ある]いて.', 'Correct! Verbs ending in く (歩く) change to いて → 歩[ある]いて.'],
          ['歩って adalah bentuk yang salah; akhiran く tidak berubah menjadi って.', '歩って is incorrect; く verbs conjugate to いて, not って.'],
          ['乗って memerlukan nama kendaraan (seperti バスに乗って).', '乗って needs a vehicle name (e.g. バスに乗って).'],
          ['着いて berarti tiba, bukan cara menempuh jarak.', '着いて means arriving, not the travel method.'],
        ],
        { skill: 'form' },
      ),
    ],
  },
  {
    id: 'V184',
    meaning: ['berlari; melaju', 'to run'],
    usage: [
      'Dipakai untuk manusia atau hewan yang berlari, serta kendaraan yang melaju di jalan. Meski berakhiran いる, kata ini adalah verba Golongan 1 (Godan)!',
      'Used for people or animals running, as well as vehicles moving along a road. Despite ending in いる, it is a Group 1 (Godan) verb!',
    ],
    guide: {
      pos: 'verb-1',
      register: 'neutral',
      collocations: [
        { ja: '速[はや]く走[はし]る', translation: ['berlari cepat', 'to run fast'] },
        { ja: '駅[えき]まで走[はし]る', translation: ['berlari sampai stasiun', 'to run to the station'] },
      ],
      trap: {
        wrong: ['走[はし]て / 走[はし]ない', '走[はし]て / 走[はし]ない'],
        right: ['走[はし]って / 走[はし]らない', '走[はし]って / 走[はし]らない'],
        note: [
          '走[はし]る adalah verba Golongan 1 pengecualian (seperti 帰る dan 入る), sehingga bentuknya 走ります・走って・走らない.',
          '走[はし]る is a deceptive Group 1 verb (like 帰る and 入る), so it conjugates as 走ります, 走って, 走らない.',
        ],
      },
      kanjiLinks: [{ character: '走', meaning: ['berlari', 'run'] }],
    },
    examples: [
      {
        context: ['Mengejar kereta', 'Catching a train'],
        ja: '電車[でんしゃ]に間[ま]に合[あ]うように、駅[えき]まで走[はし]りました。',
        translation: ['Saya berlari ke stasiun supaya sempat mengejar kereta.', 'I ran to the station so I would make the train in time.'],
      },
      {
        context: ['Kebiasaan olahraga', 'Jogging routine'],
        ja: '父[ちち]は日曜[にちよう]の朝[あさ]、川[かわ]のそばを走[はし]ります。',
        translation: ['Ayah berlari di tepi sungai setiap Minggu pagi.', 'My father runs along the river on Sunday mornings.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 走[はし]る.', 'Choose the correct meaning of 走[はし]る.'],
        '走[はし]る',
        [
          ['berlari; melaju', 'to run'],
          ['berjalan santai', 'to stroll'],
          ['masuk ke ruangan', 'to enter a room'],
          ['keluar dari rumah', 'to leave home'],
        ],
        0,
        [
          ['Benar! 走[はし]る berarti berlari (atau kendaraan melaju).', 'Correct! 走[はし]る means to run (or for a vehicle to drive along).'],
          ['Berjalan adalah 歩[ある]く.', 'To walk is 歩[ある]く.'],
          ['Masuk adalah 入[はい]る.', 'To enter is 入[はい]る.'],
          ['Keluar adalah 出[で]る.', 'To leave/exit is 出[で]る.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Manakah konjugasi bentuk -て yang benar untuk 走[はし]る?', 'Which is the correct -te form of 走[はし]る?'],
        '危[あぶ]ないから、廊下[ろうか]を（　　）はいけません。',
        [
          ['走[はし]って', '走[はし]って'],
          ['走[はし]て', '走[はし]て'],
          ['走[はし]いて', '走[はし]いて'],
          ['走[はし]んで', '走[はし]んで'],
        ],
        0,
        [
          ['Tepat! Karena 走[はし]る adalah verba Golongan 1, る berubah menjadi って → 走[はし]って.', 'Correct! Because 走[はし]る is Group 1, る changes to って → 走[はし]って.'],
          ['走て salah karena mengira 走る adalah verba Golongan 2.', '走て is wrong—it treats 走る as a Group 2 verb.'],
          ['Akhiran いて hanya untuk verba berakhiran く.', 'いて is only for verbs ending in く.'],
          ['Akhiran んで dipakai untuk verba berakhiran む・ぶ・ぬ.', 'んで is for verbs ending in む, ぶ, or ぬ.'],
        ],
        { skill: 'form' },
      ),
    ],
  },
  {
    id: 'V185',
    meaning: ['berbelok', 'to turn; to bend'],
    usage: [
      'Menyatakan perubahan arah di tikungan, lampu lalu lintas, atau persimpangan. Titik belok ditandai を (角を), sedangkan arah belok memakai へ atau に (右へ曲がる).',
      'Expresses turning at a corner, traffic light, or intersection. Mark the turning point with を (角を) and the direction with へ or に (右へ曲がる).',
    ],
    guide: {
      pos: 'verb-1',
      register: 'neutral',
      collocations: [
        { ja: '角[かど]を右[みぎ]へ曲[ま]がる', translation: ['belok kanan di tikungan', 'to turn right at the corner'] },
        { ja: '信号[しんごう]を左[ひだり]に曲[ま]がる', translation: ['belok kiri di lampu lalu lintas', 'to turn left at the traffic light'] },
      ],
    },
    examples: [
      {
        context: ['Menunjukkan alamat', 'Giving directions'],
        ja: '郵便局[ゆうびんきょく]の角[かど]を左[ひだり]へ曲[ま]がってください。',
        translation: ['Tolong belok kiri di tikungan kantor pos.', 'Please turn left at the post office corner.'],
      },
      {
        context: ['Di dalam taksi', 'In a taxi'],
        ja: '二[ふた]つ目[め]の信号[しんごう]を右[みぎ]に曲[ま]がると、ホテルがあります。',
        translation: ['Jika belok kanan di lampu merah kedua, ada hotel di sana.', 'If you turn right at the second traffic light, you will see the hotel.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 曲[ま]がる.', 'Choose the right meaning for 曲[ま]がる.'],
        '曲[ま]がる',
        [
          ['berbelok', 'to turn'],
          ['menyeberang', 'to cross'],
          ['berangkat', 'to depart'],
          ['tiba', 'to arrive'],
        ],
        0,
        [
          ['Benar! 曲[ま]がる berarti berbelok.', 'Correct! 曲[ま]がる means to turn.'],
          ['Menyeberang adalah 渡[わた]る.', 'To cross is 渡[わた]る.'],
          ['Berangkat adalah 出発[しゅっぱつ]する.', 'To depart is 出発[しゅっぱつ]する.'],
          ['Tiba adalah 着[つ]く.', 'To arrive is 着[つ]く.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih verba arah yang tepat untuk kalimat berikut.', 'Choose the direction verb that completes this sentence.'],
        'あの銀行[ぎんこう]の角[かど]を右[みぎ]へ（　　）ください。',
        [
          ['曲[ま]がって', '曲[ま]がって'],
          ['渡[わた]って', '渡[わた]って'],
          ['降[お]りて', '降[お]りて'],
          ['着[つ]いて', '着[つ]いて'],
        ],
        0,
        [
          ['Tepat! 角を右へ曲がる berarti belok kanan di tikungan.', 'Correct! 角を右へ曲がる means turning right at the corner.'],
          ['渡る berarti menyeberang (jalan/jembatan), bukan belok ke kanan.', '渡る means to cross (a road or bridge), not turn right.'],
          ['降りる berarti turun dari kendaraan.', '降りる means to get off a vehicle.'],
          ['着く berarti tiba di tujuan.', '着く means to arrive.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V186',
    meaning: ['menyeberang', 'to cross (a street, bridge, river)'],
    usage: [
      'Menyatakan perpindahan dari satu sisi ke sisi lain (jalan raya, zebra cross, jembatan, atau sungai). Hal yang diseberangi selalu memakai partikel を.',
      'Expresses going from one side to the other (a road, crosswalk, bridge, or river). Always marks the thing crossed with the particle を.',
    ],
    guide: {
      pos: 'verb-1',
      register: 'neutral',
      collocations: [
        { ja: '道[みち]を渡[わた]る', translation: ['menyeberang jalan', 'to cross the street'] },
        { ja: '橋[はし]を渡[わた]る', translation: ['menyeberangi jembatan', 'to cross the bridge'] },
      ],
    },
    examples: [
      {
        context: ['Aturan pejalan kaki', 'Pedestrian safety'],
        ja: '信号[しんごう]が青[あお]になってから、道[みち]を渡[わた]ります。',
        translation: ['Setelah lampu berubah hijau, barulah menyeberang jalan.', 'Wait until the light turns green before crossing the street.'],
      },
      {
        context: ['Mencari toko buku', 'Finding a bookstore'],
        ja: '大[おお]きい橋[はし]を渡[わた]ってすぐ左[ひだり]に店[みせ]があります。',
        translation: ['Tepat di kiri setelah menyeberangi jembatan besar ada toko itu.', 'Right on the left after crossing the big bridge is the shop.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa arti kata kerja 渡[わた]る?', 'What does the verb 渡[わた]る mean?'],
        '渡[わた]る',
        [
          ['menyeberang', 'to cross'],
          ['berbelok', 'to turn'],
          ['masuk', 'to enter'],
          ['berhenti', 'to stop'],
        ],
        0,
        [
          ['Benar! 渡[わた]る berarti menyeberang (jalan, jembatan, sungai).', 'Correct! 渡[わた]る means to cross (a street, bridge, or river).'],
          ['Berbelok adalah 曲[ま]がる.', 'To turn is 曲[ま]がる.'],
          ['Masuk adalah 入[はい]る.', 'To enter is 入[はい]る.'],
          ['Berhenti adalah 止[と]まる.', 'To stop is 止[と]まる.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih verba yang tepat untuk konteks lampu lalu lintas ini.', 'Choose the right verb for this traffic-light context.'],
        '車[くるま]が来[き]ていますから、今[いま]は道[みち]を（　　）ないでください。',
        [
          ['渡[わた]ら', '渡[わた]ら'],
          ['乗[の]ら', '乗[の]ら'],
          ['着[つ]か', '着[つ]か'],
          ['入[はい]ら', '入[はい]ら'],
        ],
        0,
        [
          ['Tepat! 道を渡らないでください = jangan menyeberang jalan sekarang.', 'Correct! 道を渡らないでください means please do not cross the street right now.'],
          ['乗る dipakai bersama partikel に untuk kendaraan, bukan 道.', '乗る uses に for vehicles, not 道.'],
          ['着く berarti tiba dan memakai partikel に.', '着く means to arrive and takes に.'],
          ['入る berarti masuk dan memakai partikel に.', '入る means to enter and takes に.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V187',
    meaning: ['berhenti (intransitif)', 'to stop; to come to a halt (intransitive)'],
    usage: [
      'Menyatakan kendaraan, mesin, atau hujan berhenti dengan sendirinya tanpa menyebut pelaku. Subjek yang berhenti ditandai partikel が (バスが止まる).',
      'Expresses a vehicle, machine, or rain coming to a stop on its own without mentioning an agent. Marks the thing stopping with が (バスが止まる).',
    ],
    guide: {
      pos: 'verb-1',
      register: 'neutral',
      transitivity: 'intransitive',
      pair: {
        term: '止める',
        reading: 'とめる',
        role: 'transitive',
        note: [
          '止まる (intransitif: kereta/mobil berhenti sendiri) ↔ 止める (transitif: seseorang menghentikan/memarkir kendaraan).',
          '止まる (intransitive: a vehicle stops) ↔ 止める (transitive: someone stops or parks a vehicle).',
        ],
      },
      collocations: [
        { ja: '電車[でんしゃ]が止[と]まる', translation: ['kereta berhenti', 'the train stops'] },
        { ja: '駅[えき]に止[と]まる', translation: ['berhenti di stasiun', 'to stop at a station'] },
      ],
      trap: {
        wrong: ['車[くるま]を止[と]まります', '車[くるま]を止[と]まります'],
        right: ['車[くるま]が止[と]まります / 車[くるま]を止[と]めます', '車[くるま]が止[と]まります / 車[くるま]を止[と]めます'],
        note: [
          '止まる adalah intransitif (pakai が). Jika ada objek yang dihentikan dengan を, gunakan 止める.',
          '止まる is intransitive (uses が). If an agent stops an object with を, use 止める instead.',
        ],
      },
      kanjiLinks: [{ character: '止', meaning: ['berhenti', 'stop'] }],
    },
    examples: [
      {
        context: ['Memeriksa rute kereta', 'Checking train stops'],
        ja: 'この電車[でんしゃ]は次の駅[えき]に止[と]まりますか。',
        translation: ['Apakah kereta ini berhenti di stasiun berikutnya?', 'Does this train stop at the next station?'],
      },
      {
        context: ['Gangguan cuaca', 'Weather delay'],
        ja: '大雪[おおゆき]で地下鉄[ちかてつ]以外[いがい]の電車[でんしゃ]が止[と]まりました。',
        translation: ['Karena salju lebat, kereta selain kereta bawah tanah berhenti beroperasi.', 'Because of heavy snow, trains other than the subway stopped running.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 止[と]まる.', 'Choose the right meaning for 止[と]まる.'],
        '止[と]まる',
        [
          ['berhenti (intransitif)', 'to stop (intransitive)'],
          ['berangkat', 'to depart'],
          ['berlari cepat', 'to run fast'],
          ['mengemudi', 'to drive'],
        ],
        0,
        [
          ['Benar! 止[と]まる menyatakan sesuatu berhenti (intransitif).', 'Correct! 止[と]まる means to come to a stop (intransitive).'],
          ['Berangkat adalah 出発[しゅっぱつ]する.', 'To depart is 出発[しゅっぱつ]する.'],
          ['Berlari adalah 走[はし]る.', 'To run is 走[はし]る.'],
          ['Mengemudi adalah 運転[うんてん]する.', 'To drive is 運転[うんてん]する.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih partikel yang tepat untuk verba intransitif 止まります.', 'Choose the correct particle for the intransitive verb 止まります.'],
        '信号[しんごう]が赤[あか]なので、車[くるま]（　　）止[と]まりました。',
        [
          ['が', 'が'],
          ['を', 'を'],
          ['で', 'で'],
          ['へ', 'へ'],
        ],
        0,
        [
          ['Tepat! 止まる adalah intransitif, sehingga subjek (車) ditandai が.', 'Correct! 止まる is intransitive, so its subject (車) takes が.'],
          ['Partikel を dipakai jika verbanya 止めました (menghentikan).', 'を would require the transitive verb 止めました.'],
          ['で menandai tempat aksi atau sarana, bukan subjek yang berhenti.', 'で marks location or means, not the subject stopping.'],
          ['へ menandai arah tujuan.', 'へ marks direction.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V188',
    meaning: ['tiba; sampai', 'to arrive'],
    usage: [
      'Menyatakan tibanya orang atau kendaraan di lokasi tujuan. Tempat tujuan selalu ditandai partikel に (空港に着く).',
      'Expresses a person or vehicle arriving at a destination. The arrival point always takes the particle に (空港に着く).',
    ],
    guide: {
      pos: 'verb-1',
      register: 'neutral',
      collocations: [
        { ja: '駅[えき]に着[つ]く', translation: ['tiba di stasiun', 'to arrive at the station'] },
        { ja: '空港[くうこう]に着[つ]く', translation: ['tiba di bandara', 'to arrive at the airport'] },
      ],
      kanjiLinks: [{ character: '着', meaning: ['tiba; mengenakan', 'arrive; wear'] }],
    },
    examples: [
      {
        context: ['Mengabari keluarga', 'Messaging family'],
        ja: 'さっき無事[ぶじ]に空港[くうこう]に着[つ]きました。',
        translation: ['Baru saja saya tiba dengan selamat di bandara.', 'I just arrived safely at the airport.'],
      },
      {
        context: ['Bertanya jadwal tiba', 'Asking arrival time'],
        ja: 'このバスは何時[なんじ]に京都[きょうと]に着[つ]きますか。',
        translation: ['Pukul berapa bus ini tiba di Kyoto?', 'What time does this bus arrive in Kyoto?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa arti verba 着[つ]く dalam konteks perjalanan?', 'What does 着[つ]く mean in a travel context?'],
        '着[つ]く',
        [
          ['tiba; sampai', 'to arrive'],
          ['berangkat', 'to depart'],
          ['menyeberang', 'to cross'],
          ['berbelok', 'to turn'],
        ],
        0,
        [
          ['Benar! 着[つ]く berarti tiba di tempat tujuan.', 'Correct! 着[つ]く means to arrive at a destination.'],
          ['Berangkat adalah 出発[しゅっぱつ]する.', 'To depart is 出発[しゅっぱつ]する.'],
          ['Menyeberang adalah 渡[わた]る.', 'To cross is 渡[わた]る.'],
          ['Berbelok adalah 曲[ま]がる.', 'To turn is 曲[ま]がる.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi pertanyaan tentang waktu kedatangan kereta berikut.', 'Complete this question about when the train arrives.'],
        '東京[とうきょう]に何時[なんじ]ごろ（　　）か。',
        [
          ['着[つ]きます', '着[つ]きます'],
          ['渡[わた]ります', '渡[わた]ります'],
          ['運転[うんてん]します', '運転[うんてん]します'],
          ['歩[ある]きます', '歩[ある]きます'],
        ],
        0,
        [
          ['Tepat! 東京に着きます berarti tiba di Tokyo.', 'Correct! 東京に着きます means to arrive in Tokyo.'],
          ['渡ります memerlukan objek berpartikel を (jalan/jembatan).', '渡ります takes を for something crossed.'],
          ['運転します berarti mengemudi (memakai を untuk kendaraan).', '運転します means to drive (using を for the vehicle).'],
          ['歩きます berarti berjalan kaki, tidak cocok dengan 東京に.', '歩きます means to walk and does not pair with 東京に here.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V189',
    meaning: ['berangkat', 'to depart; to leave'],
    usage: [
      'Menyatakan keberangkatan perjalanan, kereta, pesawat, atau rombongan wisata. Lebih resmi dan terencana dibanding 出る (keluar dari rumah/ruangan).',
      'Expresses the departure of a trip, train, flight, or tour group. Sounds more planned and formal than 出る (leaving a house or room).',
    ],
    guide: {
      pos: 'verb-3',
      register: 'neutral',
      collocations: [
        { ja: '朝[あさ]早[はや]く出発[しゅっぱつ]する', translation: ['berangkat pagi-pagi sekali', 'to depart early in the morning'] },
        { ja: '予定[よてい]通[どお]り出発[しゅっぱつ]する', translation: ['berangkat sesuai jadwal', 'to depart on schedule'] },
      ],
      kanjiLinks: [{ character: '出', meaning: ['keluar', 'exit; leave'] }],
    },
    examples: [
      {
        context: ['Jadwal penerbangan', 'Flight schedule'],
        ja: '飛行機[ひこうき]は午前[ごぜん]九時[くじ]に出発[しゅっぱつ]します。',
        translation: ['Pesawat berangkat pukul sembilan pagi.', 'The airplane departs at 9:00 a.m.'],
      },
      {
        context: ['Rencana liburan', 'Trip planning'],
        ja: '明日[あした]は七時[しちじ]にホテルを出発[しゅっぱつ]しましょう。',
        translation: ['Besok mari kita berangkat dari hotel pukul tujuh.', 'Tomorrow let us depart from the hotel at seven.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 出発[しゅっぱつ]する.', 'Choose the correct meaning of 出発[しゅっぱつ]する.'],
        '出発[しゅっぱつ]する',
        [
          ['berangkat', 'to depart'],
          ['tiba di tujuan', 'to arrive'],
          ['turun dari bus', 'to get off a bus'],
          ['berjalan kaki', 'to walk'],
        ],
        0,
        [
          ['Benar! 出発[しゅっぱつ]する berarti berangkat.', 'Correct! 出発[しゅっぱつ]する means to depart.'],
          ['Tiba adalah 着[つ]く (lawan katanya).', 'Arriving is 着[つ]く (its antonym).'],
          ['Turun dari bus adalah 降[お]りる.', 'Getting off a bus is 降[お]りる.'],
          ['Berjalan kaki adalah 歩[ある]く.', 'Walking is 歩[ある]く.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih verba yang tepat untuk pengumuman keberangkatan bus wisata ini.', 'Choose the right verb for this tour-bus departure announcement.'],
        'バスはあと五分[ごふん]で（　　）。早[はや]く乗[の]ってください。',
        [
          ['出発[しゅっぱつ]します', '出発[しゅっぱつ]します'],
          ['着[つ]きます', '着[つ]きます'],
          ['曲[ま]がります', '曲[ま]がります'],
          ['入[はい]ります', '入[はい]ります'],
        ],
        0,
        [
          ['Tepat! Penumpang diminta cepat naik karena bus akan 出発[しゅっぱつ]します dalam 5 menit.', 'Right! Passengers are asked to board quickly because the bus departs in 5 minutes.'],
          ['着きます (tiba) tidak cocok dengan ajakan cepat naik (早く乗ってください).', '着きます (arrive) does not fit asking people to board quickly.'],
          ['曲がります berarti berbelok.', '曲がります means to turn.'],
          ['入ります berarti masuk.', '入ります means to enter.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V190',
    meaning: ['keluar; meninggalkan', 'to leave; to go out; to exit'],
    usage: [
      'Menyatakan keluar dari ruangan, rumah, atau stasiun. Tempat yang ditinggalkan ditandai partikel を (家を出る, meninggalkan rumah).',
      'Expresses exiting a room, house, or station. Mark the place you leave with the particle を (家を出る, to leave home).',
    ],
    guide: {
      pos: 'verb-2',
      register: 'neutral',
      collocations: [
        { ja: '家[いえ]を出[で]る', translation: ['keluar / berangkat dari rumah', 'to leave home'] },
        { ja: '部屋[へや]を出[で]る', translation: ['keluar dari kamar', 'to leave the room'] },
      ],
      trap: {
        wrong: ['家[いえ]に出[で]ます', '家[いえ]に出[で]ます'],
        right: ['家[いえ]を出[で]ます', '家[いえ]を出[で]ます'],
        note: [
          'Tempat yang ditinggalkan dengan 出る memakai partikel を (seperti 電車を降りる), bukan に.',
          'The place you exit with 出る takes the particle を (just like 電車を降りる), not に.',
        ],
      },
      kanjiLinks: [{ character: '出', meaning: ['keluar', 'go out; exit'] }],
    },
    examples: [
      {
        context: ['Rutinitas berangkat', 'Leaving in the morning'],
        ja: '毎日[まいにち]七時[しちじ]半[はん]に家[いえ]を出[で]ます。',
        translation: ['Setiap hari saya berangkat meninggalkan rumah pukul 07.30.', 'Every day I leave home at 7:30.'],
      },
      {
        context: ['Di stasiun besar', 'At a big station'],
        ja: '駅[えき]を出[で]て、すぐ右[みぎ]に郵便局[ゆうびんきょく]があります。',
        translation: ['Begitu keluar dari stasiun, langsung di sebelah kanan ada kantor pos.', 'Right on the right after exiting the station is the post office.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 出[で]る.', 'Choose the right meaning for 出[で]る.'],
        '出[で]る',
        [
          ['keluar; meninggalkan', 'to leave; to exit'],
          ['masuk ke dalam', 'to enter'],
          ['naik kereta', 'to board a train'],
          ['mengemudi mobil', 'to drive a car'],
        ],
        0,
        [
          ['Benar! 出[で]る berarti keluar atau meninggalkan suatu tempat.', 'Correct! 出[で]る means to exit or leave a place.'],
          ['Masuk adalah 入[はい]る (lawan katanya).', 'To enter is 入[はい]る (its antonym).'],
          ['Naik kereta adalah 乗[の]る.', 'To board a train is 乗[の]る.'],
          ['Mengemudi adalah 運転[うんてん]する.', 'To drive is 運転[うんてん]する.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Partikel apa yang tepat untuk menyatakan keluar dari stasiun?', 'Which particle correctly marks the station you exit?'],
        '東口[ひがしぐち]から駅[えき]（　　）出[で]てください。',
        [
          ['を', 'を'],
          ['に', 'に'],
          ['で', 'で'],
          ['が', 'が'],
        ],
        0,
        [
          ['Tepat! 駅[えき]を出[で]る selalu memakai partikel を untuk tempat yang ditinggalkan.', 'Correct! 駅[えき]を出[で]る takes を for the place exited.'],
          ['に dipakai untuk masuk ke suatu tempat (駅に入る), bukan keluar.', 'に is used for entering a place (駅に入る), not exiting.'],
          ['で menandai lokasi kegiatan berlangsung, bukan titik keluar.', 'で marks where an action takes place, not the exit point.'],
          ['が menandai subjek, sedangkan 駅 adalah tempat yang ditinggalkan.', 'が marks the subject, whereas 駅 is the place left behind.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V191',
    meaning: ['masuk', 'to enter; to go into'],
    usage: [
      'Lawan kata dari 出る, menyatakan masuk ke gedung, ruangan, atau bak mandi. Tempat yang dimasuki memakai partikel に, dan meski berakhiran いる, kata ini adalah verba Golongan 1 (Godan)!',
      'Opposite of 出る, expressing entering a building, room, or bath. Marks the destination with に, and despite ending in いる, it is a Group 1 (Godan) verb!',
    ],
    guide: {
      pos: 'verb-1',
      register: 'neutral',
      collocations: [
        { ja: '部屋[へや]に入[はい]る', translation: ['masuk ke ruangan', 'to enter a room'] },
        { ja: 'お店[みせ]に入[はい]る', translation: ['masuk ke toko', 'to go into a shop'] },
      ],
      trap: {
        wrong: ['入[はい]て / 入[はい]ない', '入[はい]て / 入[はい]ない'],
        right: ['入[はい]って / 入[はい]らない', '入[はい]って / 入[はい]らない'],
        note: [
          '入[はい]る adalah verba Golongan 1 pengecualian (seperti 帰る dan 走る): bentuknya 入ります・入って・入らない.',
          '入[はい]る is a deceptive Group 1 verb (like 帰る and 走る): it conjugates as 入ります, 入って, 入らない.',
        ],
      },
      kanjiLinks: [{ character: '入', meaning: ['masuk', 'enter'] }],
    },
    examples: [
      {
        context: ['Berteduh dari hujan', 'Escaping the rain'],
        ja: '雨[あめ]が降[ふ]ってきたので、近[ちか]くの喫茶店[きっさてん]に入[はい]りました。',
        translation: ['Karena hujan mulai turun, saya masuk ke kafe terdekat.', 'It started raining, so I went into a nearby café.'],
      },
      {
        context: ['Mempersilakan tamu', 'Welcoming a visitor'],
        ja: 'どうぞ中[なか]に入[はい]ってください。',
        translation: ['Silakan masuk ke dalam.', 'Please come inside.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 入[はい]る.', 'Choose the correct meaning of 入[はい]る.'],
        '入[はい]る',
        [
          ['masuk', 'to enter'],
          ['keluar', 'to exit'],
          ['berhenti', 'to stop'],
          ['menyeberang', 'to cross'],
        ],
        0,
        [
          ['Benar! 入[はい]る berarti masuk ke suatu ruang atau tempat.', 'Correct! 入[はい]る means to enter a room or space.'],
          ['Keluar adalah 出[で]る.', 'To exit is 出[で]る.'],
          ['Berhenti adalah 止[と]まる.', 'To stop is 止[と]まる.'],
          ['Menyeberang adalah 渡[わた]る.', 'To cross is 渡[わた]る.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih bentuk -て yang tepat untuk 入[はい]る dalam kalimat izin ini.', 'Choose the right -te form of 入[はい]る in this permission sentence.'],
        'すみません、ここへ（　　）もいいですか。',
        [
          ['入[はい]って', '入[はい]って'],
          ['入[はい]て', '入[はい]て'],
          ['出[で]って', '出[で]って'],
          ['降[お]って', '降[お]って'],
        ],
        0,
        [
          ['Tepat! Karena 入[はい]る adalah verba Golongan 1, bentuk -て adalah 入[はい]って.', 'Correct! Since 入[はい]る is Group 1, its -te form is 入[はい]って.'],
          ['入て salah karena 入る bukan verba Golongan 2.', '入て is wrong because 入る is not Group 2.'],
          ['出る adalah Golongan 2 sehingga bentuk -て adalah 出て, bukan 出って.', '出る is Group 2 so its -te form is 出て, not 出って.'],
          ['降りる adalah Golongan 2 sehingga bentuk -て adalah 降りて.', '降りる is Group 2 so its -te form is 降りて.'],
        ],
        { skill: 'form' },
      ),
    ],
  },
  {
    id: 'V192',
    meaning: ['kota kecil; kawasan kota', 'town; neighborhood'],
    usage: [
      'Menyebut kota kecil, wilayah perkotaan yang ramai, maupun lingkungan tempat tinggal setempat. Berbeda skala dari 市 (kota administratif besar).',
      'Refers to a town, bustling downtown district, or local neighborhood. Smaller and more everyday in feel than 市 (administrative city).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '静[しず]かな町[まち]', translation: ['kota yang tenang', 'a quiet town'] },
        { ja: '町[まち]を歩[ある]く', translation: ['berjalan-jalan keliling kota', 'to walk around town'] },
      ],
    },
    examples: [
      {
        context: ['Menceritakan kampung halaman', 'Describing hometown'],
        ja: '私[わたし]が生[う]まれた町[まち]は海[うみ]の近[ちか]くにあります。',
        translation: ['Kota tempat saya lahir berada di dekat laut.', 'The town where I was born is near the sea.'],
      },
      {
        context: ['Suasana akhir pekan', 'Weekend atmosphere'],
        ja: '週末[しゅうまつ]は町[まち]がとてもにぎやかです。',
        translation: ['Saat akhir pekan kota ini sangat ramai.', 'On weekends the town is very lively.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa arti kata 町[まち]?', 'What does 町[まち] mean?'],
        '町[まち]',
        [
          ['kota kecil; kawasan kota', 'town; neighborhood'],
          ['jembatan panjang', 'long bridge'],
          ['bandara udara', 'airport'],
          ['stasiun kereta', 'train station'],
        ],
        0,
        [
          ['Benar! 町[まち] berarti kota kecil atau kawasan kota.', 'Correct! 町[まち] means town or neighborhood.'],
          ['Jembatan adalah 橋[はし].', 'Bridge is 橋[はし].'],
          ['Bandara adalah 空港[くうこう].', 'Airport is 空港[くうこう].'],
          ['Stasiun adalah 駅[えき].', 'Station is 駅[えき].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi deskripsi tempat tinggal berikut.', 'Complete this description of a place to live.'],
        'ここは緑[みどり]が多[おお]くて、住[す]みやすい（　　）です。',
        [
          ['町[まち]', '町[まち]'],
          ['橋[はし]', '橋[はし]'],
          ['電車[でんしゃ]', '電車[でんしゃ]'],
          ['東[ひがし]', '東[ひがし]'],
        ],
        0,
        [
          ['Tepat! 住みやすい町 berarti kota/kawasan yang nyaman ditinggali.', 'Correct! 住みやすい町 means a livable town.'],
          ['橋[はし] (jembatan) bukan tempat tinggal.', '橋[はし] (bridge) is not a place people live in.'],
          ['電車[でんしゃ] adalah kendaraan, bukan wilayah hunian.', '電車[でんしゃ] is a train, not a residential area.'],
          ['東[ひがし] hanya menyatakan arah timur.', '東[ひがし] only names a direction.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V193',
    meaning: ['taman', 'park'],
    usage: [
      'Taman kota atau ruang terbuka hijau tempat orang berjalan santai, olahraga, atau piknik melihat bunga sakura.',
      'Public city park or green space where people stroll, exercise, or picnic during cherry blossom season.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '公園[こうえん]を散歩[さんぽ]する', translation: ['jalan-jalan santai di taman', 'to take a walk in the park'] },
        { ja: '公園[こうえん]で遊[あそ]ぶ', translation: ['bermain di taman', 'to play in the park'] },
      ],
    },
    examples: [
      {
        context: ['Minggu sore', 'Sunday afternoon'],
        ja: '子供[こども]たちが公園[こうえん]でサッカーをしています。',
        translation: ['Anak-anak sedang bermain sepak bola di taman.', 'Children are playing soccer in the park.'],
      },
      {
        context: ['Istirahat siang', 'Lunch break'],
        ja: '天気[てんき]がいいので、公園[こうえん]のベンチで昼[ひる]ごはんを食[た]べました。',
        translation: ['Karena cuacanya cerah, saya makan siang di bangku taman.', 'Because the weather was nice, I ate lunch on a park bench.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 公園[こうえん].', 'Choose the right meaning for 公園[こうえん].'],
        '公園[こうえん]',
        [
          ['taman', 'park'],
          ['perpustakaan', 'library'],
          ['rumah sakit', 'hospital'],
          ['kantor pos', 'post office'],
        ],
        0,
        [
          ['Benar! 公園[こうえん] berarti taman umum.', 'Correct! 公園[こうえん] means public park.'],
          ['Perpustakaan adalah 図書館[としょかん].', 'Library is 図書館[としょかん].'],
          ['Rumah sakit adalah 病院[びょういん].', 'Hospital is 病院[びょういん].'],
          ['Kantor pos adalah 郵便局[ゆうびんきょく].', 'Post office is 郵便局[ゆうびんきょく].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Tempat mana yang paling cocok untuk membawa anjing jalan-jalan pagi?', 'Which place best fits walking a dog in the morning?'],
        '毎朝[まいあさ]、犬[いぬ]と近[ちか]くの（　　）を歩[ある]きます。',
        [
          ['公園[こうえん]', '公園[こうえん]'],
          ['銀行[ぎんこう]', '銀行[ぎんこう]'],
          ['病院[びょういん]', '病院[びょういん]'],
          ['図書館[としょかん]', '図書館[としょかん]'],
        ],
        0,
        [
          ['Tepat! 公園[こうえん] adalah ruang terbuka untuk berjalan bersama anjing.', 'Correct! 公園[こうえん] is an open park where you walk a dog.'],
          ['Anjing tidak dibawa berjalan-jalan di dalam 銀行[ぎんこう] (bank).', 'You do not walk a dog inside a 銀行[ぎんこう] (bank).'],
          ['病院[びょういん] adalah rumah sakit.', '病院[びょういん] is a hospital.'],
          ['図書館[としょかん] adalah perpustakaan tempat membaca dengan tenang.', '図書館[としょかん] is a quiet library.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V194',
    meaning: ['bank', 'bank'],
    usage: [
      'Lembaga keuangan tempat menabung, mengambil uang, atau menukar mata uang. Di Jepang, jam loket bank umumnya buka pukul 09.00 hingga 15.00 pada hari kerja.',
      'Financial institution for saving, withdrawing, or exchanging money. Bank counters in Japan typically open 9:00 a.m. to 3:00 p.m. on weekdays.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '銀行[ぎんこう]へ行[い]く', translation: ['pergi ke bank', 'to go to the bank'] },
        { ja: '銀行[ぎんこう]の前[まえ]', translation: ['di depan bank', 'in front of the bank'] },
      ],
      kanjiLinks: [{ character: '行', meaning: ['lembaga; pergi', 'institution; go'] }],
    },
    examples: [
      {
        context: ['Mengurus keuangan', 'Running errands'],
        ja: '三時[さんじ]までに銀行[ぎんこう]へ行[い]かなければなりません。',
        translation: ['Saya harus pergi ke bank sebelum pukul tiga.', 'I have to go to the bank by three o’clock.'],
      },
      {
        context: ['Menunjuk gedung', 'Pointing out a building'],
        ja: '駅[えき]の西口[にしぐち]を出[で]ると、大[おお]きい銀行[ぎんこう]があります。',
        translation: ['Begitu keluar dari pintu barat stasiun, ada bank besar.', 'As soon as you leave the station’s west exit, there is a big bank.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa arti kata 銀行[ぎんこう]?', 'What does 銀行[ぎんこう] mean?'],
        '銀行[ぎんこう]',
        [
          ['bank', 'bank'],
          ['kantor pos', 'post office'],
          ['rumah sakit', 'hospital'],
          ['bandara', 'airport'],
        ],
        0,
        [
          ['Benar! 銀行[ぎんこう] berarti bank.', 'Correct! 銀行[ぎんこう] means bank.'],
          ['Kantor pos adalah 郵便局[ゆうびんきょく].', 'Post office is 郵便局[ゆうびんきょく].'],
          ['Rumah sakit adalah 病院[びょういん].', 'Hospital is 病院[びょういん].'],
          ['Bandara adalah 空港[くうこう].', 'Airport is 空港[くうこう].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih tempat yang tepat untuk mengambil uang tunai.', 'Choose the right place to withdraw cash.'],
        'お金[かね]をおろすために、（　　）へ寄[よ]りました。',
        [
          ['銀行[ぎんこう]', '銀行[ぎんこう]'],
          ['図書館[としょかん]', '図書館[としょかん]'],
          ['公園[こうえん]', '公園[こうえん]'],
          ['橋[はし]', '橋[はし]'],
        ],
        0,
        [
          ['Tepat! Mengambil uang (お金をおろす) dilakukan di 銀行[ぎんこう].', 'Correct! Withdrawing cash (お金をおろす) is done at a 銀行[ぎんこう].'],
          ['図書館[としょかん] adalah tempat meminjam buku, bukan mengambil uang.', '図書館[としょかん] is for borrowing books, not withdrawing money.'],
          ['公園[こうえん] adalah taman.', '公園[こうえん] is a park.'],
          ['橋[はし] adalah jembatan.', '橋[はし] is a bridge.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V195',
    meaning: ['kantor pos', 'post office'],
    usage: [
      'Tempat mengirim surat, membeli prangko, dan mengirim paket. Di Jepang ditandai simbol merah 〒 dan juga menyediakan layanan perbankan pos.',
      'Place to mail letters, buy stamps, and send parcels. Marked by the red 〒 symbol in Japan and also offers postal banking services.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '郵便局[ゆうびんきょく]で切手[きって]を買[か]う', translation: ['membeli prangko di kantor pos', 'to buy stamps at the post office'] },
        { ja: '郵便局[ゆうびんきょく]から送[おく]る', translation: ['mengirim lewat kantor pos', 'to send from the post office'] },
      ],
    },
    examples: [
      {
        context: ['Mengirim paket', 'Mailing a package'],
        ja: '昼休[ひるやす]みに郵便局[ゆうびんきょく]で手紙[てがみ]を出[だ]しました。',
        translation: ['Saat istirahat siang saya mengirim surat di kantor pos.', 'During my lunch break I mailed a letter at the post office.'],
      },
      {
        context: ['Menanyakan lokasi', 'Asking location'],
        ja: 'すみません、この近[ちか]くに郵便局[ゆうびんきょく]はありますか。',
        translation: ['Permisi, apakah ada kantor pos di dekat sini?', 'Excuse me, is there a post office near here?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 郵便局[ゆうびんきょく].', 'Choose the correct meaning of 郵便局[ゆうびんきょく].'],
        '郵便局[ゆうびんきょく]',
        [
          ['kantor pos', 'post office'],
          ['bank', 'bank'],
          ['perpustakaan', 'library'],
          ['stasiun kereta', 'train station'],
        ],
        0,
        [
          ['Benar! 郵便局[ゆうびんきょく] berarti kantor pos.', 'Correct! 郵便局[ゆうびんきょく] means post office.'],
          ['Bank adalah 銀行[ぎんこう].', 'Bank is 銀行[ぎんこう].'],
          ['Perpustakaan adalah 図書館[としょかん].', 'Library is 図書館[としょかん].'],
          ['Stasiun kereta adalah 駅[えき].', 'Train station is 駅[えき].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Tempat mana yang dituju untuk mengirim paket ke luar negeri?', 'Which place do you go to send a parcel overseas?'],
        '国[くに]の家族[かぞく]へ荷物[にもつ]を送[おく]りに（　　）へ行[い]きます。',
        [
          ['郵便局[ゆうびんきょく]', '郵便局[ゆうびんきょく]'],
          ['病院[びょういん]', '病院[びょういん]'],
          ['公園[こうえん]', '公園[こうえん]'],
          ['空港[くうこう]', '空港[くうこう]'],
        ],
        0,
        [
          ['Tepat! Mengirim paket pos dilakukan di 郵便局[ゆうびんきょく].', 'Correct! Mailing parcels to family is done at the 郵便局[ゆうびんきょく].'],
          ['病院[びょういん] adalah tempat berobat.', '病院[びょういん] is for medical treatment.'],
          ['公園[こうえん] adalah taman.', '公園[こうえん] is a park.'],
          ['空港[くうこう] adalah bandara untuk penumpang pesawat.', '空港[くうこう] is an airport for flights.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V196',
    meaning: ['rumah sakit; klinik', 'hospital; clinic'],
    usage: [
      'Dalam bahasa sehari-hari di Jepang, 病院 dipakai luas baik untuk rumah sakit besar maupun klinik dokter. Perhatikan vokal panjang びょう agar tidak tertukar dengan salon!',
      'In everyday Japanese, 病院 covers both large hospitals and local medical clinics. Watch the long vowel びょう so it does not sound like beauty salon!',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '病院[びょういん]へ行[い]く', translation: ['pergi berobat ke rumah sakit/klinik', 'to go to the hospital/doctor'] },
        { ja: '病院[びょういん]の近[ちか]く', translation: ['dekat rumah sakit', 'near the hospital'] },
      ],
      trap: {
        wrong: ['びよういん (美容院 = salon kecantikan)', 'びよういん (美容院 = beauty salon)'],
        right: ['びょういん (病院 = rumah sakit)', 'びょういん (病院 = hospital)'],
        note: [
          'Beda satu mora saja mengubah arti total: びょういん (2 mora pertama びょ+う) = rumah sakit, sedangkan びよういん (び+よ+う) = salon rambut.',
          'One mora completely changes the meaning: びょういん = hospital, whereas びよういん = hair/beauty salon.',
        ],
      },
      nuance: [
        {
          compareTerm: '美容院',
          compareReading: 'びよういん',
          diff: [
            '病院 (びょういん) = rumah sakit/klinik medis; 美容院 (びよういん) = salon kecantikan/potong rambut.',
            '病院 (びょういん) is a hospital or clinic; 美容院 (びよういん) is a beauty salon.',
          ],
        },
      ],
    },
    examples: [
      {
        context: ['Sedang tidak enak badan', 'Feeling unwell'],
        ja: '熱[ねつ]があるので、今日[きょう]は病院[びょういん]へ行[い]きます。',
        translation: ['Karena demam, hari ini saya pergi ke rumah sakit.', 'I have a fever, so I am going to the hospital today.'],
      },
      {
        context: ['Menjenguk teman', 'Visiting a friend'],
        ja: '駅[えき]の北[きた]に大[おお]きい病院[びょういん]があります。',
        translation: ['Di sebelah utara stasiun ada rumah sakit besar.', 'There is a large hospital north of the station.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti dan bacaan yang tepat untuk 病院.', 'Choose the right meaning and reading for 病院.'],
        '病院',
        [
          ['びょういん — rumah sakit', 'びょういん — hospital'],
          ['びよういん — rumah sakit', 'びよういん — hospital'],
          ['びょういん — salon rambut', 'びょういん — beauty salon'],
          ['ゆうびんきょく — kantor pos', 'ゆうびんきょく — post office'],
        ],
        0,
        [
          ['Benar! 病院 dibaca びょういん dan berarti rumah sakit.', 'Correct! 病院 is read びょういん and means hospital.'],
          ['びよういん adalah bacaan untuk 美容院 (salon kecantikan).', 'びよういん is the reading for 美容院 (beauty salon).'],
          ['びょういん berarti rumah sakit, bukan salon rambut.', 'びょういん means hospital, not beauty salon.'],
          ['ゆうびんきょく adalah bacaan untuk 郵便局.', 'ゆうびんきょく is the reading for 郵便局.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih tujuan yang paling masuk akal saat sakit gigi.', 'Choose the most logical place to go for a toothache.'],
        '風邪[かぜ]をひいたので、午後[ごご]（　　）へ行[い]って薬[くすり]をもらいます。',
        [
          ['病院[びょういん]', '病院[びょういん]'],
          ['銀行[ぎんこう]', '銀行[ぎんこう]'],
          ['空港[くうこう]', '空港[くうこう]'],
          ['図書館[としょかん]', '図書館[としょかん]'],
        ],
        0,
        [
          ['Tepat! Saat masuk angin dan butuh resep obat, kita pergi ke 病院[びょういん].', 'Correct! When you catch a cold and need medicine, you go to the 病院[びょういん].'],
          ['銀行[ぎんこう] untuk urusan uang, bukan berobat.', '銀行[ぎんこう] is for banking, not medical care.'],
          ['空港[くうこう] adalah bandara.', '空港[くうこう] is an airport.'],
          ['図書館[としょかん] adalah perpustakaan.', '図書館[としょかん] is a library.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V197',
    meaning: ['perpustakaan', 'library'],
    usage: [
      'Tempat meminjam buku atau belajar dengan tenang. Perhatikan bacaan としょかん (bukan とうしょかん).',
      'Place to borrow books or study quietly. Watch the short first vowel in its reading: としょかん (not とうしょかん).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '図書館[としょかん]で本[ほん]を借[か]りる', translation: ['meminjam buku di perpustakaan', 'to borrow a book at the library'] },
        { ja: '図書館[としょかん]で勉強[べんきょう]する', translation: ['belajar di perpustakaan', 'to study at the library'] },
      ],
    },
    examples: [
      {
        context: ['Belajar ujian', 'Studying for exams'],
        ja: '週末[しゅうまつ]はよく図書館[としょかん]で日本語[にほんご]を勉強[べんきょう]します。',
        translation: ['Saat akhir pekan saya sering belajar bahasa Jepang di perpustakaan.', 'On weekends I often study Japanese at the library.'],
      },
      {
        context: ['Mengembalikan buku', 'Returning books'],
        ja: '昨日[きのう]図書館[としょかん]で小説[しょうせつ]を二冊[にさつ]借[か]りました。',
        translation: ['Kemarin saya meminjam dua buku novel di perpustakaan.', 'Yesterday I borrowed two novels from the library.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa arti kata 図書館[としょかん]?', 'What does 図書館[としょかん] mean?'],
        '図書館[としょかん]',
        [
          ['perpustakaan', 'library'],
          ['toko buku', 'bookstore'],
          ['rumah sakit', 'hospital'],
          ['kantor pos', 'post office'],
        ],
        0,
        [
          ['Benar! 図書館[としょかん] berarti perpustakaan.', 'Correct! 図書館[としょかん] means library.'],
          ['Toko buku adalah 本屋[ほんや], tempat membeli buku, bukan meminjam.', 'Bookstore is 本屋[ほんや], where you buy rather than borrow books.'],
          ['Rumah sakit adalah 病院[びょういん].', 'Hospital is 病院[びょういん].'],
          ['Kantor pos adalah 郵便局[ゆうびんきょく].', 'Post office is 郵便局[ゆうびんきょく].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih lokasi yang paling tepat untuk meminjam buku secara gratis.', 'Choose the right place for borrowing books.'],
        '静[しず]かな（　　）で本[ほん]を借[か]りて読[よ]みました。',
        [
          ['図書館[としょかん]', '図書館[としょかん]'],
          ['空港[くうこう]', '空港[くうこう]'],
          ['銀行[ぎんこう]', '銀行[ぎんこう]'],
          ['駅[えき]', '駅[えき]'],
        ],
        0,
        [
          ['Tepat! Meminjam dan membaca buku dengan tenang dilakukan di 図書館[としょかん].', 'Correct! Borrowing and reading books quietly happens at the 図書館[としょかん].'],
          ['空港[くうこう] adalah bandara yang ramai penumpang.', '空港[くうこう] is a busy airport.'],
          ['銀行[ぎんこう] adalah bank.', '銀行[ぎんこう] is a bank.'],
          ['駅[えき] adalah stasiun kereta.', '駅[えき] is a train station.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V198',
    meaning: ['bandara', 'airport'],
    usage: [
      'Bandar udara untuk keberangkatan dan kedatangan pesawat (空 = langit + 港 = pelabuhan). Sering dipasangkan dengan nama seperti 成田空港 atau 羽田空港.',
      'Airport for departing and arriving flights (literally 空 sky + 港 harbor). Often paired with names like 成田空港 or 羽田空港.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '空港[くうこう]へ迎[むか]えに行[い]く', translation: ['pergi menjemput ke bandara', 'to go pick someone up at the airport'] },
        { ja: '空港[くうこう]に着[つ]く', translation: ['tiba di bandara', 'to arrive at the airport'] },
      ],
      kanjiLinks: [{ character: '空', meaning: ['langit; udara', 'sky; air'] }],
    },
    examples: [
      {
        context: ['Menjemput teman', 'Picking up a friend'],
        ja: '明日[あした]、空港[くうこう]まで友達[ともだち]を迎[むか]えに行[い]きます。',
        translation: ['Besok saya pergi ke bandara untuk menjemput teman.', 'Tomorrow I am going to the airport to pick up my friend.'],
      },
      {
        context: ['Menanyakan akses', 'Asking about access'],
        ja: '東京駅[とうきょうえき]から空港[くうこう]までバスで一時間[いちじかん]です。',
        translation: ['Dari Stasiun Tokyo ke bandara satu jam naik bus.', 'It is one hour by bus from Tokyo Station to the airport.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 空港[くうこう].', 'Choose the correct meaning of 空港[くうこう].'],
        '空港[くうこう]',
        [
          ['bandara', 'airport'],
          ['stasiun kereta', 'train station'],
          ['taman kota', 'city park'],
          ['kota kecil', 'town'],
        ],
        0,
        [
          ['Benar! 空港[くうこう] berarti bandara (pelabuhan udara).', 'Correct! 空港[くうこう] means airport (sky harbor).'],
          ['Stasiun kereta adalah 駅[えき].', 'Train station is 駅[えき].'],
          ['Taman kota adalah 公園[こうえん].', 'City park is 公園[こうえん].'],
          ['Kota kecil adalah 町[まち].', 'Town is 町[まち].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat keberangkatan pesawat berikut.', 'Complete this sentence about catching a flight.'],
        '飛行機[ひこうき]が出発[しゅっぱつ]する二時間[にじかん]前[まえ]に（　　）へ着[つ]きました。',
        [
          ['空港[くうこう]', '空港[くうこう]'],
          ['郵便局[ゆうびんきょく]', '郵便局[ゆうびんきょく]'],
          ['図書館[としょかん]', '図書館[としょかん]'],
          ['公園[こうえん]', '公園[こうえん]'],
        ],
        0,
        [
          ['Tepat! Penumpang tiba di 空港[くうこう] dua jam sebelum pesawat berangkat.', 'Correct! Passengers arrive at the 空港[くうこう] two hours before departure.'],
          ['郵便局[ゆうびんきょく] adalah kantor pos.', '郵便局[ゆうびんきょく] is a post office.'],
          ['図書館[としょかん] adalah perpustakaan.', '図書館[としょかん] is a library.'],
          ['公園[こうえん] adalah taman.', '公園[こうえん] is a park.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V199',
    meaning: ['bagaimana caranya; dengan cara apa', 'how; by what means'],
    usage: [
      'Kata tanya khusus untuk menanyakan cara, metode, atau moda transportasi menuju suatu tempat (misalnya どうやって行きますか = naik apa / bagaimana cara ke sana?).',
      'Interrogative expression asking specifically for the method, steps, or means of transport (e.g. どうやって行きますか = how do you get there?).',
    ],
    guide: {
      pos: 'pronoun',
      register: 'neutral',
      collocations: [
        { ja: 'どうやって行[い]きますか', translation: ['bagaimana cara pergi ke sana?', 'how do you get there?'] },
        { ja: 'どうやって使[つか]いますか', translation: ['bagaimana cara memakainya?', 'how do you use this?'] },
      ],
      nuance: [
        {
          compareTerm: 'どう',
          diff: [
            'どうやって menanyakan cara atau langkah ("bagaimana caranya?"), sedangkan どう menanyakan kesan/keadaan ("bagaimana menurutmu?").',
            'どうやって asks for the method or steps ("how do you do it?"), whereas どう asks for an opinion or state ("how is it?").',
          ],
        },
      ],
    },
    examples: [
      {
        context: ['Bertanya rute', 'Asking how to commute'],
        ja: '駅[えき]から大学[だいがく]までどうやって行[い]きますか。',
        translation: ['Dari stasiun ke kampus pergi naik apa / bagaimana caranya?', 'How do you get from the station to the university?'],
      },
      {
        context: ['Mesin tiket stasiun', 'At a ticket machine'],
        ja: 'すみません、この切符[きっぷ]はどうやって買[か]いますか。',
        translation: ['Permisi, bagaimana cara membeli tiket ini?', 'Excuse me, how do you buy this ticket?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Kapan ungkapan どうやって paling tepat digunakan?', 'When is どうやって the right expression to use?'],
        'どうやって',
        [
          ['menanyakan cara atau sarana melakukan sesuatu', 'asking how or by what means to do something'],
          ['menanyakan jumlah orang', 'asking how many people'],
          ['menanyakan harga barang', 'asking how much something costs'],
          ['menanyakan hari dan tanggal', 'asking what day or date'],
        ],
        0,
        [
          ['Benar! どうやって menanyakan metode, langkah, atau sarana perjalanan.', 'Correct! どうやって asks about the method, steps, or means of transport.'],
          ['Jumlah orang ditanyakan dengan 何人[なんにん].', 'Number of people is asked with 何人[なんにん].'],
          ['Harga barang ditanyakan dengan いくら.', 'Price is asked with いくら.'],
          ['Waktu/tanggal ditanyakan dengan いつ atau 何日[なんにち].', 'Dates are asked with いつ or 何日[なんにち].'],
        ],
        { skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih kata tanya yang tepat untuk jawaban "Saya pergi naik bus".', 'Choose the question word that matches the answer "I go by bus."'],
        'A: 空港[くうこう]まで（　　）行[い]きますか。　B: バスで行[い]きます。',
        [
          ['どうやって', 'どうやって'],
          ['いつ', 'いつ'],
          ['どこ', 'どこ'],
          ['だれ', 'だれ'],
        ],
        0,
        [
          ['Tepat! Jawaban sarana transportasi (バスで) menjawab pertanyaan どうやって.', 'Correct! A means-of-transport answer (バスで) directly answers どうやって.'],
          ['いつ menanyakan kapan (waktu), bukan sarana transportasi.', 'いつ asks when (time), not the method of transport.'],
          ['どこ menanyakan tempat, padahal tujuannya (空港) sudah disebut.', 'どこ asks where, though the destination (空港) is already stated.'],
          ['だれ menanyakan siapa.', 'だれ asks who.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V200',
    meaning: ['mengemudi; menyetir', 'to drive (a vehicle)'],
    usage: [
      'Menyatakan tindakan mengemudikan mobil, bus, taksi, atau kereta. Kendaraan yang dikemudikan ditandai partikel を (車を運転する). Tidak dipakai untuk sepeda (pakai 自転車に乗る).',
      'Expresses driving a car, bus, taxi, or operating a train. Marks the vehicle with を (車を運転する). Not used for bicycles (use 自転車に乗る instead).',
    ],
    guide: {
      pos: 'verb-3',
      register: 'neutral',
      collocations: [
        { ja: '車[くるま]を運転[うんてん]する', translation: ['menyetir mobil', 'to drive a car'] },
        { ja: '安全[あんぜん]に運転[うんてん]する', translation: ['mengemudi dengan aman', 'to drive safely'] },
      ],
      trap: {
        wrong: ['自転車[じてんしゃ]を運転[うんてん]する', '自転車[じてんしゃ]を運転[うんてん]する'],
        right: ['自転車[じてんしゃ]に乗[の]る / 車[くるま]を運転[うんてん]する', '自転車[じてんしゃ]に乗[の]る / 車[くるま]を運転[うんてん]する'],
        note: [
          'Untuk sepeda sehari-hari cukup katakan 自転車に乗る; 運転する dipakai untuk kendaraan bermotor seperti mobil atau bus.',
          'For everyday cycling, say 自転車に乗る; 運転する is used for motorized vehicles like cars or buses.',
        ],
      },
    },
    examples: [
      {
        context: ['Liburan bersama teman', 'Road trip with friends'],
        ja: '父[ちち]は三時間[さんじかん]ずっと車[くるま]を運転[うんてん]しました。',
        translation: ['Ayah menyetir mobil terus-menerus selama tiga jam.', 'My father drove the car nonstop for three hours.'],
      },
      {
        context: ['Pekerjaan seseorang', 'Someone’s job'],
        ja: 'おじは毎日[まいにち]町[まち]のバスを運転[うんてん]しています。',
        translation: ['Paman mengemudikan bus kota setiap hari.', 'My uncle drives a city bus every day.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 運転[うんてん]する.', 'Choose the correct meaning of 運転[うんてん]する.'],
        '運転[うんてん]する',
        [
          ['mengemudi; menyetir', 'to drive'],
          ['berjalan kaki', 'to walk'],
          ['menyeberang jalan', 'to cross the street'],
          ['turun dari kendaraan', 'to get off a vehicle'],
        ],
        0,
        [
          ['Benar! 運転[うんてん]する berarti mengemudikan kendaraan.', 'Correct! 運転[うんてん]する means to drive a vehicle.'],
          ['Berjalan kaki adalah 歩[ある]く.', 'Walking is 歩[ある]く.'],
          ['Menyeberang jalan adalah 道[みち]を渡[わた]る.', 'Crossing the street is 道[みち]を渡[わた]る.'],
          ['Turun dari kendaraan adalah 降[お]りる.', 'Getting off a vehicle is 降[お]りる.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih verba yang paling tepat untuk kalimat tentang SIM berikut.', 'Choose the best verb for this sentence about having a driver’s license.'],
        '免許[めんきょ]があるので、レンタカーを（　　）ことができます。',
        [
          ['運転[うんてん]する', '運転[うんてん]する'],
          ['降[お]りる', '降[お]りる'],
          ['止[と]まる', '止[と]まる'],
          ['着[つ]く', '着[つ]く'],
        ],
        0,
        [
          ['Tepat! Dengan SIM (免許), seseorang bisa レンタカーを運転する (menyetir mobil sewaan).', 'Correct! With a license (免許), you can drive (運転する) a rental car.'],
          ['降りる (turun) tidak memerlukan SIM.', '降りる (to get off) does not require a driver’s license.'],
          ['止まる (berhenti, intransitif) tidak memakai objek berpartikel を.', '止まる is intransitive and does not take を.'],
          ['着く (tiba) tidak memakai objek mobil dengan を.', '着く (to arrive) does not take a car with を.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
];
