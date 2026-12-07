// JLPT N5 Unit 11 — Persiapan perjalanan (Trip Preparation)
// Single-source bilingual authored module (40 items: V401–V440).
import { bilingualQ } from '../bilingual-unit.mjs';

export default [
  {
    id: 'V401',
    meaning: ['perjalanan; pengembaraan', 'journey; trip'],
    usage: [
      'Kata asli Jepang (wago) yang bernuansa sedikit lebih puitis dan pribadi dibanding 旅行, sering dipakai untuk perjalanan mandiri (一人旅 = solo trip) atau pengalaman selama di jalan.',
      'Native-Japanese word (wago) with a slightly more personal or poetic feel than 旅行; common in compounds like 一人旅 (solo journey).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '一人[ひとり]旅[たび]', translation: ['perjalanan seorang diri (solo trip)', 'a solo journey'] },
        { ja: '旅[たび]の思[おも]い出[で]', translation: ['kenangan perjalanan', 'memories of a journey'] },
      ],
      nuance: [
        {
          compareTerm: '旅行',
          compareReading: 'りょこう',
          diff: [
            '旅行 = istilah standar dan praktis untuk wisata/liburan (家族旅行); 旅 = bernuansa lebih emosional/eksploratif ("perjalanan hidup / petualangan").',
            '旅行 is the practical everyday word for a trip/vacation; 旅 carries a warmer, more exploratory feel ("journey").',
          ],
        },
      ],
      kanjiLinks: [{ character: '旅', meaning: ['perjalanan', 'journey'] }],
    },
    examples: [
      {
        context: ['Mengingat liburan', 'Recalling a trip'],
        ja: '去年[きょねん]の九州[きゅうしゅう]の一人[ひとり]旅[たび]は忘[わす]れられない思[おも]い出[で]です。',
        translation: ['Perjalanan solo ke Kyushu tahun lalu adalah kenangan yang tak terlupakan.', 'My solo journey to Kyushu last year is an unforgettable memory.'],
      },
      {
        context: ['Mendoakan teman berangkat', 'Wishing a safe trip'],
        ja: '気[き]をつけて、よい旅[たび]をしてきてくださいね。',
        translation: ['Hati-hati di jalan, semoga perjalanannya menyenangkan ya.', 'Take care and have a wonderful journey.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 旅[たび].', 'Choose the right meaning for 旅[たび].'],
        '旅[たび]',
        [
          ['perjalanan; pengembaraan', 'journey; trip'],
          ['penginapan tradisional', 'traditional inn'],
          ['tiket kereta', 'train ticket'],
          ['pemandangan', 'scenery'],
        ],
        0,
        [
          ['Benar! 旅[たび] berarti perjalanan.', 'Correct! 旅[たび] means journey.'],
          ['Penginapan tradisional adalah 旅館[りょかん].', 'Traditional inn is 旅館[りょかん].'],
          ['Tiket adalah 切符[きっぷ].', 'Ticket is 切符[きっぷ].'],
          ['Pemandangan adalah 景色[けしき].', 'Scenery is 景色[けしき].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang liburan ke seluruh penjuru Jepang berikut.', 'Complete this sentence about traveling across Japan by train.'],
        'いつか電車[でんしゃ]で日本[にほん]を一周[いっしゅう]する（　　）に出[で]たいです。',
        [
          ['旅[たび]', '旅[たび]'],
          ['財布[さいふ]', '財布[さいふ]'],
          ['切符[きっぷ]', '切符[きっぷ]'],
          ['空気[くうき]', '空気[くうき]'],
        ],
        0,
        [
          ['Tepat! 旅に出る adalah ungkapan alami yang berarti berangkat menempuh perjalanan.', 'Correct! 旅に出る is a natural idiom meaning to set off on a journey.'],
          ['財布 berarti dompet.', '財布 means wallet.'],
          ['切符 berarti tiket.', '切符 means ticket.'],
          ['空気 berarti udara.', '空気 means air.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V402',
    meaning: ['penginapan tradisional Jepang (ryokan)', 'traditional Japanese inn (ryokan)'],
    usage: [
      'Penginapan bergaya tradisional Jepang dengan lantai tatami, kasur futon, pintu geser shoji, dan umumnya dilengkapi pemandian air panas (温泉) serta makan malam khas setempat.',
      'Traditional Japanese-style inn featuring tatami floors, futon bedding, and often hot spring baths (温泉) and local multi-course meals.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '温泉[おんせん]旅館[りょかん]', translation: ['ryokan pemandian air panas', 'hot spring ryokan'] },
        { ja: '旅館[りょかん]に泊[と]まる', translation: ['menginap di ryokan', 'to stay at a ryokan'] },
      ],
      kanjiLinks: [
        { character: '旅', meaning: ['perjalanan', 'travel'] },
        { character: '館', meaning: ['gedung; penginapan', 'hall; inn'] },
      ],
    },
    examples: [
      {
        context: ['Merencanakan liburan', 'Planning a trip'],
        ja: '箱根[はこね]では畳[たたみ]の部屋[へや]がある古[ふる]い旅館[りょかん]を予約[よやく]しました。',
        translation: ['Di Hakone saya memesan ryokan tua yang memiliki kamar berlantai tatami.', 'In Hakone I booked an old ryokan with tatami rooms.'],
      },
      {
        context: ['Pengalaman menginap', 'Staying overnight'],
        ja: '旅館[りょかん]の晩[ばん]ごはんはとても豪華[ごうか]でおいしかったです。',
        translation: ['Makan malam di ryokan itu sangat mewah dan lezat.', 'Dinner at the ryokan was extravagant and delicious.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 旅館[りょかん].', 'Choose the right meaning for 旅館[りょかん].'],
        '旅館[りょかん]',
        [
          ['penginapan tradisional Jepang', 'traditional Japanese inn'],
          ['wisatawan', 'traveler'],
          ['tempat wisata', 'tourist spot'],
          ['bioskop', 'movie theater'],
        ],
        0,
        [
          ['Benar! 旅館[りょかん] adalah penginapan tradisional Jepang (ryokan).', 'Correct! 旅館[りょかん] means traditional Japanese inn.'],
          ['Wisatawan adalah 旅行者[りょこうしゃ].', 'Traveler is 旅行者[りょこうしゃ].'],
          ['Tempat wisata adalah 観光地[かんこうち].', 'Tourist spot is 観光地[かんこうち].'],
          ['Bioskop adalah 映画館[えいがかん].', 'Movie theater is 映画館[えいがかん].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang menginap di daerah pemandian air panas berikut.', 'Complete this sentence about staying in a hot spring town.'],
        '布団[ふとん]で寝[ね]てみたかったので、ホテルではなく（　　）に泊[と]まりました。',
        [
          ['旅館[りょかん]', '旅館[りょかん]'],
          ['湖[みずうみ]', '湖[みずうみ]'],
          ['切符[きっぷ]', '切符[きっぷ]'],
          ['予約[よやく]', '予約[よやく]'],
        ],
        0,
        [
          ['Tepat! Menginap di atas futon (bukan hotel bergaya Barat) adalah ciri khas 旅館[りょかん].', 'Correct! Sleeping on a futon instead of at a hotel is typical of a 旅館[りょかん].'],
          ['湖 berarti danau.', '湖 means lake.'],
          ['切符 berarti tiket.', '切符 means ticket.'],
          ['予約 berarti reservasi.', '予約 means reservation.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V403',
    meaning: ['hotel', 'hotel'],
    usage: [
      'Penginapan bergaya Barat dengan ranjang (ベッド). Kata kerja pasangannya adalah 泊[と]まる dengan partikel に (ホテルに泊まる = menginap di hotel).',
      'Western-style hotel with beds. Pairs with 泊[と]まる and the particle に (ホテルに泊まる = to stay at a hotel).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: 'ホテルを予約[よやく]する', translation: ['memesan hotel', 'to book a hotel'] },
        { ja: 'ホテルにチェックインする', translation: ['check-in di hotel', 'to check in at a hotel'] },
      ],
    },
    examples: [
      {
        context: ['Memilih penginapan', 'Choosing lodging'],
        ja: '駅[えき]から歩[ある]いて五分[ごふん]のホテルを予約[よやく]しました。',
        translation: ['Saya memesan hotel yang berjarak lima menit jalan kaki dari stasiun.', 'I booked a hotel five minutes on foot from the station.'],
      },
      {
        context: ['Tiba di kota tujuan', 'Arriving in the city'],
        ja: 'まずホテルに重[おも]い荷物[にもつ]を預[あず]けてから観光[かんこう]に行[い]きましょう。',
        translation: ['Mari titipkan koper berat di hotel dulu baru pergi berwisata.', 'Let us leave our heavy bags at the hotel first before going sightseeing.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk ホテル.', 'Choose the right meaning for ホテル.'],
        'ホテル',
        [
          ['hotel', 'hotel'],
          ['paspor', 'passport'],
          ['koper', 'suitcase'],
          ['pemandian air panas', 'hot spring'],
        ],
        0,
        [
          ['Benar! ホテル berarti hotel.', 'Correct! ホテル means hotel.'],
          ['Paspor adalah パスポート.', 'Passport is パスポート.'],
          ['Koper adalah スーツケース.', 'Suitcase is スーツケース.'],
          ['Pemandian air panas adalah 温泉[おんせん].', 'Hot spring is 温泉[おんせん].'],
        ],
        { skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat di resepsionis berikut.', 'Complete this sentence about staying near the airport.'],
        '朝[あさ]の飛行機[ひこうき]が早[はや]いので、空港[くうこう]の近[ちか]くの（　　）に泊[と]まります。',
        [
          ['ホテル', 'ホテル'],
          ['パスポート', 'パスポート'],
          ['スーツケース', 'スーツケース'],
          ['天気[てんき]', '天気[てんき]'],
        ],
        0,
        [
          ['Tepat! Menginap di dekat bandara memakai ホテルに泊まります.', 'Correct! Staying overnight near the airport uses ホテルに泊まります.'],
          ['パスポート berarti paspor.', 'パスポート means passport.'],
          ['スーツケース berarti koper.', 'スーツケース means suitcase.'],
          ['天気 berarti cuaca.', '天気 means weather.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V404',
    meaning: ['reservasi; pemesanan', 'reservation; booking'],
    usage: [
      'Menyatakan pemesanan tempat, kamar hotel, tiket, atau jadwal dokter sebelumnya. Dengan する menjadi kata kerja transitif (ホテルを予約する = memesan hotel).',
      'Refers to booking a room, seat, ticket, or appointment in advance. Used with する as a transitive verb (ホテルを予約する).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '席[せき]を予約[よやく]する', translation: ['memesan tempat duduk', 'to reserve a seat'] },
        { ja: '予約[よやく]を確認[かくにん]する', translation: ['memastikan reservasi', 'to confirm a reservation'] },
      ],
    },
    examples: [
      {
        context: ['Persiapan liburan', 'Trip planning'],
        ja: '連休[れんきゅう]は混[こ]むので、一か月[いっかげつ]前[まえ]に旅館[りょかん]の予約[よやく]をしました。',
        translation: ['Karena libur panjang ramai, saya memesan ryokan sebulan sebelumnya.', 'Long holidays get crowded, so I made a ryokan reservation a month ahead.'],
      },
      {
        context: ['Di restoran populer', 'At a popular restaurant'],
        ja: 'すみません、七時[しちじ]に予約[よやく]した田中[たなか]と申[もう]します。',
        translation: ['Permisi, saya Tanaka yang sudah memesan tempat untuk pukul tujuh.', 'Excuse me, I am Tanaka—I have a reservation for seven o’clock.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 予約[よやく].', 'Choose the right meaning for 予約[よやく].'],
        '予約[よやく]',
        [
          ['reservasi; pemesanan', 'reservation; booking'],
          ['persiapan', 'preparation'],
          ['wisata', 'sightseeing'],
          ['barang bawaan', 'luggage'],
        ],
        0,
        [
          ['Benar! 予約[よやく] berarti reservasi atau pemesanan di muka.', 'Correct! 予約[よやく] means reservation or booking.'],
          ['Persiapan adalah 準備[じゅんび].', 'Preparation is 準備[じゅんび].'],
          ['Wisata adalah 観光[かんこう].', 'Sightseeing is 観光[かんこう].'],
          ['Barang bawaan adalah 荷物[にもつ].', 'Luggage is 荷物[にもつ].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang memesan tiket kereta cepat berikut.', 'Complete this sentence about booking a Shinkansen seat.'],
        '新幹線[しんかんせん]の指定席[していせき]をインターネットで（　　）しました。',
        [
          ['予約[よやく]', '予約[よやく]'],
          ['観光[かんこう]', '観光[かんこう]'],
          ['景色[けしき]', '景色[けしき]'],
          ['財布[さいふ]', '財布[さいふ]'],
        ],
        0,
        [
          ['Tepat! Memesan kursi kereta secara daring adalah 予約[よやく]しました.', 'Correct! Booking a seat online is 予約[よやく]しました.'],
          ['観光 berarti berwisata.', '観光 means sightseeing.'],
          ['景色 berarti pemandangan.', '景色 means scenery.'],
          ['財布 berarti dompet.', '財布 means wallet.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V405',
    meaning: ['tiket; karcis (transportasi)', 'ticket (train/bus/ferry)'],
    usage: [
      'Menyebut tiket atau karcis, terutama untuk kereta api, bus, dan kapal feri (untuk konser, film, dan pesawat lebih sering dipakai チケット). Dihitung dengan satuan 枚[まい].',
      'Refers to a ticket, especially for trains, buses, and ferries (concerts, movies, and flights more often use チケット). Counted with 枚[まい].',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '切符[きっぷ]を買[か]う', translation: ['membeli karcis', 'to buy a ticket'] },
        { ja: '往復[おうふく]の切符[きっぷ]', translation: ['tiket pulang-pergi', 'a round-trip ticket'] },
      ],
      kanjiLinks: [{ character: '切', meaning: ['potong; tiket', 'cut; ticket'] }],
    },
    examples: [
      {
        context: ['Di stasiun kereta', 'At the train station'],
        ja: '券売機[けんばいき]で大阪[おおさか]までの切符[きっぷ]を一枚[いちまい]買[か]いました。',
        translation: ['Saya membeli selembar karcis menuju Osaka di mesin tiket.', 'I bought one ticket to Osaka at the ticket vending machine.'],
      },
      {
        context: ['Melewati gerbang tiket', 'Passing the ticket gate'],
        ja: '降[お]りる駅[えき]まで切符[きっぷ]をなくさないように財布[さいふ]に入[い]れました。',
        translation: ['Saya menyimpan karcis di dompet supaya tidak hilang sampai stasiun tujuan.', 'I put the ticket in my wallet so I would not lose it before my stop.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 切符[きっぷ].', 'Choose the right meaning for 切符[きっぷ].'],
        '切符[きっぷ]',
        [
          ['tiket; karcis', 'ticket'],
          ['paspor', 'passport'],
          ['dompet', 'wallet'],
          ['barang bawaan', 'luggage'],
        ],
        0,
        [
          ['Benar! 切符[きっぷ] berarti tiket atau karcis.', 'Correct! 切符[きっぷ] means ticket.'],
          ['Paspor adalah パスポート.', 'Passport is パスポート.'],
          ['Dompet adalah 財布[さいふ].', 'Wallet is 財布[さいふ].'],
          ['Barang bawaan adalah 荷物[にもつ].', 'Luggage is 荷物[にもつ].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat di gerbang kereta berikut.', 'Complete this sentence at a train station gate.'],
        '改札[かいさつ]を通[とお]るときに（　　）を入[い]れます。',
        [
          ['切符[きっぷ]', '切符[きっぷ]'],
          ['温泉[おんせん]', '温泉[おんせん]'],
          ['空気[くうき]', '空気[くうき]'],
          ['景色[けしき]', '景色[けしき]'],
        ],
        0,
        [
          ['Tepat! Saat melewati gerbang tiket (改札), kita memasukkan 切符[きっぷ] (karcis).', 'Correct! You insert your 切符[きっぷ] (ticket) when going through the gate.'],
          ['温泉 berarti pemandian air panas.', '温泉 means hot spring.'],
          ['空気 berarti udara.', '空気 means air.'],
          ['景色 berarti pemandangan.', '景色 means scenery.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V406',
    meaning: ['paspor', 'passport'],
    usage: [
      'Serapan dari bahasa Inggris "passport". Dokumen wajib perjalanan ke luar negeri, juga dipakai di Jepang untuk belanja bebas pajak (免税).',
      'Loanword from "passport." Required for international travel and also shown in Japan for tax-free shopping (免税).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: 'パスポートを見[み]せる', translation: ['menunjukkan paspor', 'to show one’s passport'] },
        { ja: 'パスポートを忘[わす]れる', translation: ['lupa membawa paspor', 'to forget one’s passport'] },
      ],
    },
    examples: [
      {
        context: ['Mengecek barang sebelum ke bandara', 'Checking items before the airport'],
        ja: '空港[くうこう]へ出[で]かける前[まえ]に、パスポートと財布[さいふ]を何度[なんど]も確認[かくにん]しました。',
        translation: ['Sebelum berangkat ke bandara saya berkali-kali memeriksa paspor dan dompet.', 'Before leaving for the airport, I double-checked my passport and wallet several times.'],
      },
      {
        context: ['Di konter hotel', 'At hotel check-in'],
        ja: 'チェックインのときにパスポートのコピーを取[と]られました。',
        translation: ['Saat check-in resepsionis memfotokopi paspor saya.', 'They took a copy of my passport at check-in.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk パスポート.', 'Choose the right meaning for パスポート.'],
        'パスポート',
        [
          ['paspor', 'passport'],
          ['koper', 'suitcase'],
          ['hotel', 'hotel'],
          ['tiket', 'ticket'],
        ],
        0,
        [
          ['Benar! パスポート berarti paspor.', 'Correct! パスポート means passport.'],
          ['Koper adalah スーツケース.', 'Suitcase is スーツケース.'],
          ['Hotel adalah ホテル.', 'Hotel is ホテル.'],
          ['Tiket adalah 切符[きっぷ] / チケット.', 'Ticket is 切符[きっぷ] or チケット.'],
        ],
        { skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi syarat perjalanan internasional berikut.', 'Complete this requirement for overseas travel.'],
        '海外[かいがい]旅行[りょこう]に行[い]くには、有効[ゆうこう]な（　　）が必要[ひつよう]です。',
        [
          ['パスポート', 'パスポート'],
          ['ホテル', 'ホテル'],
          ['温泉[おんせん]', '温泉[おんせん]'],
          ['景色[けしき]', '景色[けしき]'],
        ],
        0,
        [
          ['Tepat! Dokumen wajib yang harus masih berlaku (有効な) untuk ke luar negeri adalah パスポート.', 'Correct! A valid パスポート (passport) is required to travel abroad.'],
          ['ホテル adalah penginapan.', 'ホテル is a hotel.'],
          ['温泉 adalah pemandian air panas.', '温泉 is a hot spring.'],
          ['景色 adalah pemandangan.', '景色 is scenery.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V407',
    meaning: ['barang bawaan; bagasi; paket', 'luggage; baggage; parcel'],
    usage: [
      'Menyebut tas/koper yang dibawa bepergian maupun paket yang dikirim lewat kurir (荷物が届く = paket tiba).',
      'Covers both luggage/baggage carried on a trip and parcels sent by delivery (荷物が届く = a package arrives).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '荷物[にもつ]を持[も]つ', translation: ['membawa barang bawaan', 'to carry luggage'] },
        { ja: '重[おも]い荷物[にもつ]', translation: ['barang bawaan yang berat', 'heavy luggage'] },
      ],
      kanjiLinks: [{ character: '物', meaning: ['benda; barang', 'thing'] }],
    },
    examples: [
      {
        context: ['Menawarkan bantuan', 'Offering help'],
        ja: 'その荷物[にもつ]、重[おも]そうですね。半分[はんぶん]持[も]ちましょうか。',
        translation: ['Barang bawaan itu kelihatannya berat ya. Mau saya bantu bawa separuhnya?', 'That luggage looks heavy. Shall I carry half of it?'],
      },
      {
        context: ['Di stasiun wisata', 'At a sightseeing station'],
        ja: 'コインロッカーに大[おお]きい荷物[にもつ]を預[あず]けて歩[ある]きました。',
        translation: ['Saya menitipkan barang besar di loker koin lalu berjalan-jalan.', 'I stored my large luggage in a coin locker and walked around.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 荷物[にもつ].', 'Choose the right meaning for 荷物[にもつ].'],
        '荷物[にもつ]',
        [
          ['barang bawaan; bagasi', 'luggage; baggage'],
          ['dompet', 'wallet'],
          ['wisatawan', 'traveler'],
          ['pemandangan', 'scenery'],
        ],
        0,
        [
          ['Benar! 荷物[にもつ] berarti barang bawaan atau bagasi.', 'Correct! 荷物[にもつ] means luggage or parcel.'],
          ['Dompet adalah 財布[さいふ].', 'Wallet is 財布[さいふ].'],
          ['Wisatawan adalah 旅行者[りょこうしゃ].', 'Traveler is 旅行者[りょこうしゃ].'],
          ['Pemandangan adalah 景色[けしき].', 'Scenery is 景色[けしき].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat sebelum pulang liburan berikut.', 'Complete this sentence about packing souvenirs.'],
        'お土産[みやげ]をたくさん買[か]ったので、帰[かえ]りの（　　）がとても重[おも]くなりました。',
        [
          ['荷物[にもつ]', '荷物[にもつ]'],
          ['天気[てんき]', '天気[てんき]'],
          ['空気[くうき]', '空気[くうき]'],
          ['予約[よやく]', '予約[よやく]'],
        ],
        0,
        [
          ['Tepat! Belanja banyak oleh-oleh membuat 荷物[にもつ] (barang bawaan) menjadi sangat berat.', 'Correct! Buying many souvenirs makes your 荷物[にもつ] (luggage) heavy.'],
          ['天気 berarti cuaca.', '天気 means weather.'],
          ['空気 berarti udara.', '空気 means air.'],
          ['予約 berarti reservasi.', '予約 means reservation.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V408',
    meaning: ['koper', 'suitcase'],
    usage: [
      'Serapan dari bahasa Inggris "suitcase". Koper beroda besar yang biasa dipakai untuk perjalanan beberapa hari atau penerbangan.',
      'Loanword from "suitcase." A wheeled travel suitcase used for multi-day trips or flights.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: 'スーツケースに詰[つ]める', translation: ['memasukkan ke dalam koper', 'to pack into a suitcase'] },
        { ja: '大[おお]きいスーツケース', translation: ['koper besar', 'a large suitcase'] },
      ],
    },
    examples: [
      {
        context: ['Berkemas di rumah', 'Packing at home'],
        ja: '一週間[いっしゅうかん]の旅行[りょこう]なので、大[おお]きいスーツケースに服[ふく]を入[い]れました。',
        translation: ['Karena perjalanan selama seminggu, saya memasukkan pakaian ke koper besar.', 'It is a week-long trip, so I packed my clothes into a large suitcase.'],
      },
      {
        context: ['Di bandara', 'At the airport'],
        ja: 'カウンターでスーツケースを預[あず]けてから搭乗口[とうじょうぐち]へ向[む]かいました。',
        translation: ['Setelah mendaftarkan koper di konter, saya menuju gerbang keberangkatan.', 'After checking my suitcase at the counter, I headed to the boarding gate.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk スーツケース.', 'Choose the right meaning for スーツケース.'],
        'スーツケース',
        [
          ['koper', 'suitcase'],
          ['paspor', 'passport'],
          ['hotel', 'hotel'],
          ['dompet', 'wallet'],
        ],
        0,
        [
          ['Benar! スーツケース berarti koper.', 'Correct! スーツケース means suitcase.'],
          ['Paspor adalah パスポート.', 'Passport is パスポート.'],
          ['Hotel adalah ホテル.', 'Hotel is ホテル.'],
          ['Dompet adalah 財布[さいふ].', 'Wallet is 財布[さいふ].'],
        ],
        { skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang mengambil bagasi di bandara berikut.', 'Complete this sentence about claiming luggage at the airport.'],
        '飛行機[ひこうき]を降[お]りて、自分[じぶん]の青[あお]い（　　）を探[さが]しました。',
        [
          ['スーツケース', 'スーツケース'],
          ['温泉[おんせん]', '温泉[おんせん]'],
          ['天気[てんき]', '天気[てんき]'],
          ['予約[よやく]', '予約[よやく]'],
        ],
        0,
        [
          ['Tepat! Setelah turun dari pesawat, kita mencari スーツケース (koper) sendiri di sabuk bagasi.', 'Correct! After getting off a plane, you look for your blue スーツケース (suitcase).'],
          ['温泉 berarti pemandian air panas.', '温泉 means hot spring.'],
          ['天気 berarti cuaca.', '天気 means weather.'],
          ['予約 berarti reservasi.', '予約 means reservation.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V409',
    meaning: ['dompet', 'wallet; purse'],
    usage: [
      'Wadah penyimpan uang tunai, koin, dan kartu (財 "harta" + 布 "kain"). Di Jepang sangat sering dipakai dalam frasa 財布を落とす (menjatuhkan/kehilangan dompet).',
      'Wallet or purse for holding cash, coins, and cards (財 "wealth" + 布 "cloth"). Common phrase: 財布を落とす (to drop/lose one’s wallet).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '財布[さいふ]を出[だ]す', translation: ['mengeluarkan dompet', 'to take out one’s wallet'] },
        { ja: '財布[さいふ]を忘[わす]れる', translation: ['lupa membawa dompet', 'to forget one’s wallet'] },
      ],
    },
    examples: [
      {
        context: ['Di kasir toko', 'At the checkout'],
        ja: 'あ、大変[たいへん]！家[いえ]のテーブルの上[うえ]に財布[さいふ]を忘[わす]れてしまいました。',
        translation: ['Aduh, gawat! Saya lupa meninggalkan dompet di atas meja rumah.', 'Oh no! I left my wallet on the table at home.'],
      },
      {
        context: ['Mengambil kartu', 'Grabbing a card'],
        ja: '財布[さいふ]の中[なか]に現金[げんきん]と交通[こうつう]カードが入[はい]っています。',
        translation: ['Di dalam dompet ada uang tunai dan kartu transportasi.', 'There is cash and a transit card inside my wallet.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 財布[さいふ].', 'Choose the right meaning for 財布[さいふ].'],
        '財布[さいふ]',
        [
          ['dompet', 'wallet; purse'],
          ['tiket', 'ticket'],
          ['koper', 'suitcase'],
          ['barang bawaan', 'luggage'],
        ],
        0,
        [
          ['Benar! 財布[さいふ] berarti dompet.', 'Correct! 財布[さいふ] means wallet.'],
          ['Tiket adalah 切符[きっぷ].', 'Ticket is 切符[きっぷ].'],
          ['Koper adalah スーツケース.', 'Suitcase is スーツケース.'],
          ['Barang bawaan adalah 荷物[にもつ].', 'Luggage is 荷物[にもつ].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang barang hilang di pos polisi berikut.', 'Complete this sentence about a lost item at a police box.'],
        '電車[でんしゃ]で落[お]とした（　　）が、お金[かね]もそのままで見[み]つかりました。',
        [
          ['財布[さいふ]', '財布[さいふ]'],
          ['山[やま]', '山[やま]'],
          ['川[かわ]', '川[かわ]'],
          ['空[そら]', '空[そら]'],
        ],
        0,
        [
          ['Tepat! Benda berisi uang yang terjatuh di kereta adalah 財布[さいふ] (dompet).', 'Correct! The item containing money dropped on the train is a 財布[さいふ] (wallet).'],
          ['山 berarti gunung.', '山 means mountain.'],
          ['川 berarti sungai.', '川 means river.'],
          ['空 berarti langit.', '空 means sky.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V410',
    meaning: ['pelancong; wisatawan', 'traveler'],
    usage: [
      'Gabungan 旅行 ("perjalanan/wisata") + 者 ("orang/pelaku", seperti pada 医者). Menyatakan orang yang sedang melakukan perjalanan wisata.',
      'Combines 旅行 ("travel") + 者 ("person," as in 医者) to mean a traveler or tourist.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '外国[がいこく]人[じん]旅行者[りょこうしゃ]', translation: ['wisatawan asing', 'foreign travelers'] },
        { ja: '旅行者[りょこうしゃ]向[む]けの案内[あんない]', translation: ['panduan untuk wisatawan', 'guide for travelers'] },
      ],
      kanjiLinks: [
        { character: '旅', meaning: ['perjalanan', 'travel'] },
        { character: '者', meaning: ['orang; pelaku', 'person'] },
      ],
    },
    examples: [
      {
        context: ['Di distrik bersejarah', 'In a historic district'],
        ja: '桜[さくら]の季節[きせつ]になると、京都[きょうと]は世界中[せかいじゅう]からの旅行者[りょこうしゃ]で賑[にぎ]やかになります。',
        translation: ['Saat musim sakura tiba, Kyoto menjadi ramai oleh wisatawan dari seluruh dunia.', 'In cherry blossom season, Kyoto bustles with travelers from around the world.'],
      },
      {
        context: ['Pusat informasi stasiun', 'Station info desk'],
        ja: '駅[えき]の案内所[あんないじょ]では旅行者[りょこうしゃ]に無料[むりょう]の地図[ちず]を配[くば]っています。',
        translation: ['Di pusat informasi stasiun mereka membagikan peta gratis untuk pelancong.', 'The station information desk hands out free maps to travelers.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 旅行者[りょこうしゃ].', 'Choose the right meaning for 旅行者[りょこうしゃ].'],
        '旅行者[りょこうしゃ]',
        [
          ['pelancong; wisatawan', 'traveler'],
          ['tempat wisata', 'tourist spot'],
          ['agen perjalanan', 'travel agency'],
          ['penginapan', 'inn'],
        ],
        0,
        [
          ['Benar! 旅行 (perjalanan) + 者 (orang) = pelancong/wisatawan.', 'Correct! 旅行 (travel) + 者 (person) = traveler.'],
          ['Tempat wisata adalah 観光地[かんこうち].', 'Tourist spot is 観光地[かんこうち].'],
          ['Agen perjalanan adalah 旅行会社[りょこうがいしゃ].', 'Travel agency is 旅行会社[りょこうがいしゃ].'],
          ['Penginapan tradisional adalah 旅館[りょかん].', 'Traditional inn is 旅館[りょかん].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang petunjuk bahasa Inggris di stasiun berikut.', 'Complete this sentence about multilingual signs at stations.'],
        '最近[さいきん]、外国[がいこく]からの（　　）が増[ふ]えたので、英語[えいご]の案内[あんない]が多[おお]くなりました。',
        [
          ['旅行者[りょこうしゃ]', '旅行者[りょこうしゃ]'],
          ['切符[きっぷ]', '切符[きっぷ]'],
          ['湖[みずうみ]', '湖[みずうみ]'],
          ['森[もり]', '森[もり]'],
        ],
        0,
        [
          ['Tepat! Meningkatnya 旅行者[りょこうしゃ] (wisatawan) dari luar negeri mendorong makin banyaknya petunjuk berbahasa Inggris.', 'Correct! More foreign 旅行者[りょこうしゃ] (travelers) led to more English signage.'],
          ['切符 berarti tiket.', '切符 means ticket.'],
          ['湖 berarti danau.', '湖 means lake.'],
          ['森 berarti hutan.', '森 means forest.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V411',
    meaning: ['berwisata; jalan-jalan melihat objek wisata', 'sightseeing'],
    usage: [
      'Fokus pada aktivitas mengunjungi tempat-tempat terkenal, kuil, bangunan bersejarah, atau menikmati pemandangan lokal saat berada di kota lain. Dipakai dengan する (京都を観光する).',
      'Focuses on visiting famous sights, landmarks, and local attractions while away from home. Used with する (京都を観光する).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '町[まち]を観光[かんこう]する', translation: ['berkeliling wisata di kota', 'to go sightseeing in town'] },
        { ja: '観光[かんこう]バス', translation: ['bus wisata', 'sightseeing bus'] },
      ],
    },
    examples: [
      {
        context: ['Berlibur ke Nara', 'Visiting Nara'],
        ja: '午前中[ごぜんちゅう]は奈良[なら]の古[ふる]いお寺[てら]をゆっくり観光[かんこう]しました。',
        translation: ['Sepanjang pagi saya berwisata santai ke kuil-kuil tua di Nara.', 'I spent the morning sightseeing leisurely around old temples in Nara.'],
      },
      {
        context: ['Di kantor imigrasi', 'At airport immigration'],
        ja: '「日本[にほん]へ来[き]た目的[もくてき]は何[なん]ですか」「観光[かんこう]です。」',
        translation: ['"Apa tujuan kedatangan Anda ke Jepang?" "Berwisata."', '"What is the purpose of your visit to Japan?" "Sightseeing."'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 観光[かんこう].', 'Choose the right meaning for 観光[かんこう].'],
        '観光[かんこう]',
        [
          ['berwisata; melihat objek wisata', 'sightseeing'],
          ['memesan kamar', 'making a reservation'],
          ['berkemas', 'packing'],
          ['cuaca', 'weather'],
        ],
        0,
        [
          ['Benar! 観光[かんこう] berarti kegiatan berwisata / sightseeing.', 'Correct! 観光[かんこう] means sightseeing.'],
          ['Memesan adalah 予約[よやく].', 'Reservation is 予約[よやく].'],
          ['Persiapan adalah 準備[じゅんび].', 'Preparation is 準備[じゅんび].'],
          ['Cuaca adalah 天気[てんき].', 'Weather is 天気[てんき].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang memandu teman dari luar kota berikut.', 'Complete this sentence about showing a visitor around town.'],
        '友達[ともだち]が初[はじ]めて東京[とうきょう]へ来[き]たので、浅草[あさくさ]を（　　）しました。',
        [
          ['観光[かんこう]', '観光[かんこう]'],
          ['予約[よやく]', '予約[よやく]'],
          ['準備[じゅんび]', '準備[じゅんび]'],
          ['温泉[おんせん]', '温泉[おんせん]'],
        ],
        0,
        [
          ['Tepat! 浅草を観光しました berarti berkeliling wisata di Asakusa.', 'Correct! 浅草を観光しました means went sightseeing in Asakusa.'],
          ['予約 berarti reservasi.', '予約 means reservation.'],
          ['準備 berarti persiapan.', '準備 means preparation.'],
          ['温泉 berarti pemandian air panas.', '温泉 means hot spring.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V412',
    meaning: ['tempat wisata; destinasi wisata', 'tourist destination; sightseeing spot'],
    usage: [
      'Gabungan 観光 ("wisata") + 地 ("daerah/tempat"). Menyatakan kota, kawasan, atau lokasi yang terkenal dikunjungi wisatawan.',
      'Combines 観光 ("sightseeing") + 地 ("area/place") to refer to a tourist destination or popular sightseeing area.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '有名[ゆうめい]な観光地[かんこうち]', translation: ['destinasi wisata terkenal', 'a famous tourist spot'] },
        { ja: '人気[にんき]の観光地[かんこうち]', translation: ['tempat wisata populer', 'a popular tourist destination'] },
      ],
      kanjiLinks: [{ character: '地', meaning: ['tanah; daerah', 'land; area'] }],
    },
    examples: [
      {
        context: ['Rekomendasi tujuan', 'Recommending destinations'],
        ja: '京都[きょうと]や鎌倉[かまくら]は日本[にほん]を代表[だいひょう]する有名[ゆうめい]な観光地[かんこうち]です。',
        translation: ['Kyoto dan Kamakura adalah destinasi wisata terkenal kebanggaan Jepang.', 'Kyoto and Kamakura are famous tourist destinations representing Japan.'],
      },
      {
        context: ['Tips liburan', 'Travel tip'],
        ja: '週末[しゅうまつ]は人気[にんき]の観光地[かんこうち]がとても混[こ]みます。',
        translation: ['Pada akhir pekan tempat wisata populer menjadi sangat padat.', 'Popular tourist destinations get very crowded on weekends.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 観光地[かんこうち].', 'Choose the right meaning for 観光地[かんこうち].'],
        '観光地[かんこうち]',
        [
          ['tempat wisata; destinasi wisata', 'tourist destination'],
          ['wisatawan', 'traveler'],
          ['peta jalan', 'street map'],
          ['pemandangan langit', 'sky view'],
        ],
        0,
        [
          ['Benar! 観光 (wisata) + 地 (daerah) = tempat/destinasi wisata.', 'Correct! 観光 (sightseeing) + 地 (place) = tourist destination.'],
          ['Wisatawan adalah 旅行者[りょこうしゃ].', 'Traveler is 旅行者[りょこうしゃ].'],
          ['Peta adalah 地図[ちず].', 'Map is 地図[ちず].'],
          ['Pemandangan adalah 景色[けしき].', 'Scenery is 景色[けしき].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang pulau Bali berikut.', 'Complete this sentence about Bali as a famous destination.'],
        'バリ島[とう]はきれいな海[うみ]がある世界的[せかいてき]な（　　）です。',
        [
          ['観光地[かんこうち]', '観光地[かんこうち]'],
          ['旅行者[りょこうしゃ]', '旅行者[りょこうしゃ]'],
          ['荷物[にもつ]', '荷物[にもつ]'],
          ['財布[さいふ]', '財布[さいふ]'],
        ],
        0,
        [
          ['Tepat! Pulau Bali dikenal sebagai 観光地[かんこうち] (destinasi wisata) kelas dunia.', 'Correct! Bali is a world-famous 観光地[かんこうち] (tourist destination).'],
          ['旅行者 berarti wisatawan (orangnya).', '旅行者 means traveler (a person).'],
          ['荷物 berarti barang bawaan.', '荷物 means luggage.'],
          ['財布 berarti dompet.', '財布 means wallet.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V413',
    meaning: ['pemandian air panas alami (onsen)', 'hot spring (onsen)'],
    usage: [
      'Sumber air panas alami dari pegunungan vulkanik Jepang (温 "hangat" + 泉 "mata air"). Kata kerja pasangannya adalah 入る dengan partikel に (温泉に入る = berendam di onsen).',
      'Natural volcanic hot spring bath in Japan (温 "warm" + 泉 "spring"). Pairs with 入る and に (温泉に入る = to soak in a hot spring).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '温泉[おんせん]に入[はい]る', translation: ['berendam di pemandian air panas', 'to soak in a hot spring'] },
        { ja: '温泉[おんせん]旅行[りょこう]', translation: ['wisata pemandian air panas', 'a hot spring trip'] },
      ],
    },
    examples: [
      {
        context: ['Liburan musim dingin', 'Winter getaway'],
        ja: '雪[ゆき]を見[み]ながら外[そと]の温泉[おんせん]に入[はい]るのは最高[さいこう]です。',
        translation: ['Berendam di pemandian air panas terbuka sambil melihat salju rasanya luar biasa.', 'Soaking in an outdoor hot spring while watching snow fall is the best.'],
      },
      {
        context: ['Mengembalikan stamina', 'Relaxing after walking'],
        ja: 'たくさん歩[ある]いた後[あと]で温泉[おんせん]に入[はい]ったら、疲[つか]れが取[と]れました。',
        translation: ['Setelah banyak berjalan lalu berendam di onsen, rasa lelah saya hilang.', 'After walking all day, soaking in the hot spring took my fatigue away.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 温泉[おんせん].', 'Choose the right meaning for 温泉[おんせん].'],
        '温泉[おんせん]',
        [
          ['pemandian air panas (onsen)', 'hot spring (onsen)'],
          ['danau', 'lake'],
          ['sungai', 'river'],
          ['cuaca hangat', 'warm weather'],
        ],
        0,
        [
          ['Benar! 温泉[おんせん] adalah pemandian air panas alami.', 'Correct! 温泉[おんせん] means hot spring.'],
          ['Danau adalah 湖[みずうみ].', 'Lake is 湖[みずうみ].'],
          ['Sungai adalah 川[かわ].', 'River is 川[かわ].'],
          ['Cuaca adalah 天気[てんき].', 'Weather is 天気[てんき].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang bersantai di kota Hakone berikut.', 'Complete this sentence about relaxing in Hakone.'],
        '冬[ふゆ]休[やす]みに家族[かぞく]で箱根[はこね]の（　　）に入[はい]りに行[い]きます。',
        [
          ['温泉[おんせん]', '温泉[おんせん]'],
          ['切符[きっぷ]', '切符[きっぷ]'],
          ['空[そら]', '空[そら]'],
          ['森[もり]', '森[もり]'],
        ],
        0,
        [
          ['Tepat! 温泉に入る berarti berendam di pemandian air panas.', 'Correct! 温泉に入る means to soak in a hot spring.'],
          ['切符 berarti tiket.', '切符 means ticket.'],
          ['空 berarti langit.', '空 means sky.'],
          ['森 berarti hutan.', '森 means forest.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V414',
    meaning: ['laut; pantai', 'sea; ocean; beach'],
    usage: [
      'Menyebut lautan sekaligus kawasan pantai wisata (海へ行く = pergi ke pantai/laut, 海で泳ぐ = berenang di laut).',
      'Refers to both the sea/ocean and going to the beach (海へ行く = go to the beach, 海で泳ぐ = swim in the sea).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '青[あお]い海[うみ]', translation: ['laut yang biru', 'the blue sea'] },
        { ja: '海[うみ]の近[ちか]く', translation: ['dekat laut / pantai', 'near the sea'] },
      ],
      kanjiLinks: [{ character: '海', meaning: ['laut', 'sea; ocean'] }],
    },
    examples: [
      {
        context: ['Di kamar hotel', 'From a hotel room'],
        ja: 'このホテルの窓[まど]からきれいな海[うみ]が見[み]えます。',
        translation: ['Dari jendela hotel ini terlihat laut yang indah.', 'You can see the beautiful sea from this hotel window.'],
      },
      {
        context: ['Rencana musim panas', 'Summer plans'],
        ja: '八月[はちがつ]になったら、友達[ともだち]と海[うみ]へ泳[およ]ぎに行[い]きたいです。',
        translation: ['Begitu bulan Agustus tiba, saya ingin pergi berenang ke pantai bersama teman.', 'Once August comes, I want to go swimming at the beach with friends.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 海[うみ].', 'Choose the right meaning for 海[うみ].'],
        '海[うみ]',
        [
          ['laut; pantai', 'sea; ocean'],
          ['gunung', 'mountain'],
          ['danau', 'lake'],
          ['pulau', 'island'],
        ],
        0,
        [
          ['Benar! 海[うみ] berarti laut atau pantai.', 'Correct! 海[うみ] means sea or ocean.'],
          ['Gunung adalah 山[やま].', 'Mountain is 山[やま].'],
          ['Danau adalah 湖[みずうみ].', 'Lake is 湖[みずうみ].'],
          ['Pulau adalah 島[しま].', 'Island is 島[しま].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat kontras wisata alam berikut.', 'Complete this nature-preference contrast.'],
        '夏[なつ]は涼[すず]しい山[やま]より、波[なみ]の音[おと]が聞[き]こえる（　　）が好[す]きです。',
        [
          ['海[うみ]', '海[うみ]'],
          ['森[もり]', '森[もり]'],
          ['ホテル', 'ホテル'],
          ['財布[さいふ]', '財布[さいふ]'],
        ],
        0,
        [
          ['Tepat! Suara ombak (波の音) terdengar di 海[うみ] (laut/pantai).', 'Correct! The sound of waves (波の音) belongs to the 海[うみ] (sea).'],
          ['森 adalah hutan.', '森 is forest.'],
          ['ホテル adalah hotel.', 'ホテル is hotel.'],
          ['財布 adalah dompet.', '財布 is wallet.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V415',
    meaning: ['gunung', 'mountain'],
    usage: [
      'Menyebut gunung secara umum (山に登る = mendaki gunung). Pada nama gunung tertentu dibaca さん atau ざん sebagai akhiran, misalnya 富士山[ふじさん].',
      'General word for mountain (山に登る = to climb a mountain). In proper mountain names it becomes さん/ざん, as in 富士山[ふじさん].',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '山[やま]に登[のぼ]る', translation: ['mendaki gunung', 'to climb a mountain'] },
        { ja: '高[たか]い山[やま]', translation: ['gunung yang tinggi', 'a tall mountain'] },
      ],
      kanjiLinks: [{ character: '山', meaning: ['gunung', 'mountain'] }],
    },
    examples: [
      {
        context: ['Liburan musim gugur', 'Autumn hike'],
        ja: '秋[あき]は紅葉[こうよう]を見[み]に近[ちか]くの山[やま]へ登[のぼ]ります。',
        translation: ['Di musim gugur saya mendaki gunung terdekat untuk melihat dedaunan merah.', 'In autumn I climb a nearby mountain to see the red leaves.'],
      },
      {
        context: ['Melihat dari kereta', 'View from the train'],
        ja: '晴[は]れた日[ひ]には電車[でんしゃ]の窓[まど]から雪[ゆき]の積[つ]もった山[やま]が見[み]えます。',
        translation: ['Pada hari cerah, gunung berselimut salju tampak dari jendela kereta.', 'On clear days, snow-covered mountains are visible from the train window.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 山[やま].', 'Choose the right meaning for 山[やま].'],
        '山[やま]',
        [
          ['gunung', 'mountain'],
          ['sungai', 'river'],
          ['hutan', 'forest'],
          ['langit', 'sky'],
        ],
        0,
        [
          ['Benar! 山[やま] berarti gunung.', 'Correct! 山[やま] means mountain.'],
          ['Sungai adalah 川[かわ].', 'River is 川[かわ].'],
          ['Hutan adalah 森[もり].', 'Forest is 森[もり].'],
          ['Langit adalah 空[そら].', 'Sky is 空[そら].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang pendakian berikut.', 'Complete this sentence about hiking in the mountains.'],
        '空気[くうき]がおいしいので、休[やす]みの日[ひ]はよく（　　）に登[のぼ]ります。',
        [
          ['山[やま]', '山[やま]'],
          ['川[かわ]', '川[かわ]'],
          ['湖[みずうみ]', '湖[みずうみ]'],
          ['海[うみ]', '海[うみ]'],
        ],
        0,
        [
          ['Tepat! Kata kerja 登る (mendaki) berpasangan dengan 山[やま] (gunung).', 'Correct! The verb 登る (to climb) pairs with 山[やま] (mountain).'],
          ['川 adalah sungai.', '川 is river.'],
          ['湖 adalah danau.', '湖 is lake.'],
          ['海 adalah laut.', '海 is sea.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V416',
    meaning: ['sungai', 'river'],
    usage: [
      'Menyebut sungai secara umum (川のそば = tepi sungai, 川を渡る = menyeberangi sungai). Pada nama sungai tertentu mengalami penyuaraan menjadi がわ (鴨川[かもがわ]).',
      'General word for river (川のそば = riverside, 川を渡る = to cross a river). In river names it often voices to がわ (鴨川[かもがわ]).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '川[かわ]のそばを歩[ある]く', translation: ['berjalan di tepi sungai', 'to walk along the river'] },
        { ja: 'きれいな川[かわ]', translation: ['sungai yang jernih', 'a clean river'] },
      ],
      kanjiLinks: [{ character: '川', meaning: ['sungai', 'river'] }],
    },
    examples: [
      {
        context: ['Berjalan di Kyoto', 'Strolling in Kyoto'],
        ja: '夕方[ゆうがた]、風[かぜ]が気持[きも]ちいいので川[かわ]のそばを散歩[さんぽ]しました。',
        translation: ['Sore hari karena anginnya sejuk, saya jalan santai di tepi sungai.', 'In the evening the breeze felt nice, so I strolled along the river.'],
      },
      {
        context: ['Melihat jembatan', 'Crossing a bridge'],
        ja: 'この大[おお]きい川[かわ]の向[む]こうに私[わたし]の大学[だいがく]があります。',
        translation: ['Di seberang sungai besar ini terletak universitas saya.', 'My university is on the other side of this wide river.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 川[かわ].', 'Choose the right meaning for 川[かわ].'],
        '川[かわ]',
        [
          ['sungai', 'river'],
          ['gunung', 'mountain'],
          ['pulau', 'island'],
          ['hutan', 'forest'],
        ],
        0,
        [
          ['Benar! 川[かわ] berarti sungai.', 'Correct! 川[かわ] means river.'],
          ['Gunung adalah 山[やま].', 'Mountain is 山[やま].'],
          ['Pulau adalah 島[しま].', 'Island is 島[しま].'],
          ['Hutan adalah 森[もり].', 'Forest is 森[もり].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang jembatan penyeberangan berikut.', 'Complete this sentence about crossing a bridge over water.'],
        '橋[はし]を渡[わた]ると、下[した]を流[なが]れている（　　）に魚[さかな]が見[み]えました。',
        [
          ['川[かわ]', '川[かわ]'],
          ['空[そら]', '空[そら]'],
          ['森[もり]', '森[もり]'],
          ['切符[きっぷ]', '切符[きっぷ]'],
        ],
        0,
        [
          ['Tepat! Yang mengalir (流れている) di bawah jembatan adalah 川[かわ] (sungai).', 'Correct! What flows (流れている) beneath a bridge is a 川[かわ] (river).'],
          ['空 adalah langit.', '空 is sky.'],
          ['森 adalah hutan.', '森 is forest.'],
          ['切符 adalah tiket.', '切符 is ticket.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V417',
    meaning: ['danau', 'lake'],
    usage: [
      'Secara harfiah dibaca みずうみ ("laut air tawar"). Pada nama danau terkenal di Jepang, kanjinya dibaca こ sebagai akhiran (琵琶湖[びわこ] = Danau Biwa, 河口湖[かわぐちこ]).',
      'Literally read みずうみ ("freshwater sea"). In proper lake names, the kanji is read こ as a suffix (琵琶湖[びわこ] = Lake Biwa).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '静[しず]かな湖[みずうみ]', translation: ['danau yang tenang', 'a tranquil lake'] },
        { ja: '湖[みずうみ]の周[まわ]り', translation: ['sekeliling danau', 'around the lake'] },
      ],
    },
    examples: [
      {
        context: ['Wisata ke Gunung Fuji', 'Visiting Mt. Fuji'],
        ja: '朝[あさ]早[はや]く起[お]きたら、静[しず]かな湖[みずうみ]に富士山[ふじさん]が映[うつ]っていました。',
        translation: ['Saat bangun pagi-pagi, bayangan Gunung Fuji terpantul di danau yang tenang.', 'When I woke up early, Mt. Fuji was reflected on the calm lake.'],
      },
      {
        context: ['Bersepeda santai', 'Cycling trip'],
        ja: '自転車[じてんしゃ]を借[か]りて湖[みずうみ]の周[まわ]りを一周[いっしゅう]しました。',
        translation: ['Saya menyewa sepeda dan berkeliling satu putaran mengitari danau.', 'I rented a bicycle and rode all the way around the lake.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan dan arti yang tepat untuk 湖[みずうみ].', 'Choose the right reading and meaning of 湖[みずうみ].'],
        '湖[みずうみ]',
        [
          ['みずうみ · danau', 'みずうみ · lake'],
          ['うみ · laut', 'うみ · sea'],
          ['かわ · sungai', 'かわ · river'],
          ['しま · pulau', 'しま · island'],
        ],
        0,
        [
          ['Benar! 湖 dibaca みずうみ dan berarti danau.', 'Correct! 湖 is read みずうみ and means lake.'],
          ['うみ adalah 海 (laut).', 'うみ is 海 (sea).'],
          ['かわ adalah 川 (sungai).', 'かわ is 川 (river).'],
          ['しま adalah 島 (pulau).', 'しま is 島 (island).'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang berperahu di pegunungan berikut.', 'Complete this sentence about boating on calm mountain water.'],
        '山[やま]に囲[かこ]まれた広[ひろ]い（　　）でボートに乗[の]りました。',
        [
          ['湖[みずうみ]', '湖[みずうみ]'],
          ['空[そら]', '空[そら]'],
          ['財布[さいふ]', '財布[さいふ]'],
          ['旅館[りょかん]', '旅館[りょかん]'],
        ],
        0,
        [
          ['Tepat! Perairan luas yang dikelilingi gunung (山に囲まれた) adalah 湖[みずうみ] (danau).', 'Correct! A wide body of water surrounded by mountains is a 湖[みずうみ] (lake).'],
          ['空 adalah langit.', '空 is sky.'],
          ['財布 adalah dompet.', '財布 is wallet.'],
          ['旅館 adalah penginapan ryokan.', '旅館 is a traditional inn.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V418',
    meaning: ['pulau', 'island'],
    usage: [
      'Menyebut pulau secara umum (小さい島 = pulau kecil). Dalam nama pulau bisa dibaca じま atau とう (沖縄本島, 桜島, バリ島).',
      'General word for island (小さい島 = a small island). In proper names it can be read じま or とう (バリ島 = Bali Island).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '南[みなみ]の島[しま]', translation: ['pulau tropis / pulau selatan', 'a southern / tropical island'] },
        { ja: '船[ふね]で島[しま]へ行[い]く', translation: ['pergi ke pulau dengan kapal', 'to go to an island by boat'] },
      ],
    },
    examples: [
      {
        context: ['Mengenalkan Indonesia', 'Introducing Indonesia'],
        ja: 'インドネシアには大小[だいしょう]たくさんの島[しま]があります。',
        translation: ['Di Indonesia terdapat banyak sekali pulau besar dan kecil.', 'Indonesia has a great many islands both large and small.'],
      },
      {
        context: ['Wisata bahari', 'Island trip'],
        ja: 'フェリーに三十分[さんじゅっぷん]乗[の]って静[しず]かな島[しま]へ渡[わた]りました。',
        translation: ['Saya naik kapal feri selama 30 menit untuk menyeberang ke sebuah pulau yang tenang.', 'I took a 30-minute ferry ride across to a quiet island.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 島[しま].', 'Choose the right meaning for 島[しま].'],
        '島[しま]',
        [
          ['pulau', 'island'],
          ['hutan', 'forest'],
          ['danau', 'lake'],
          ['pemandangan', 'scenery'],
        ],
        0,
        [
          ['Benar! 島[しま] berarti pulau.', 'Correct! 島[しま] means island.'],
          ['Hutan adalah 森[もり].', 'Forest is 森[もり].'],
          ['Danau adalah 湖[みずうみ].', 'Lake is 湖[みずうみ].'],
          ['Pemandangan adalah 景色[けしき].', 'Scenery is 景色[けしき].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang naik kapal menyeberang laut berikut.', 'Complete this sentence about taking a ferry across the sea.'],
        '海[うみ]の向[む]こうに見[み]える小[ちい]さい（　　）へ船[ふね]で行[い]けます。',
        [
          ['島[しま]', '島[しま]'],
          ['空気[くうき]', '空気[くうき]'],
          ['天気[てんき]', '天気[てんき]'],
          ['予約[よやく]', '予約[よやく]'],
        ],
        0,
        [
          ['Tepat! Daratan kecil di seberang laut yang dicapai dengan kapal adalah 島[しま] (pulau).', 'Correct! A small landmass across the sea reached by boat is an 島[しま] (island).'],
          ['空気 berarti udara.', '空気 means air.'],
          ['天気 berarti cuaca.', '天気 means weather.'],
          ['予約 berarti reservasi.', '予約 means reservation.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V419',
    meaning: ['hutan; rimba', 'forest; woods'],
    usage: [
      'Hutan lebat yang terdiri dari banyak pepohonan besar (kanjinya tiga huruf 木 "pohon" berkumpul!). Lebih lebat dibanding 林[はやし] (hutan kecil / rumpun pohon).',
      'A dense forest of tall trees (the kanji literally stacks three 木 "tree" characters!). Larger and denser than 林[はやし] (woods/grove).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '静[しず]かな森[もり]', translation: ['hutan yang tenang', 'a quiet forest'] },
        { ja: '森[もり]の中[なか]を歩[ある]く', translation: ['berjalan di dalam hutan', 'to walk through the forest'] },
      ],
      kanjiLinks: [{ character: '森', meaning: ['hutan', 'forest'] }],
    },
    examples: [
      {
        context: ['Berjalan di alam', 'Nature walk'],
        ja: '森[もり]の中[なか]を歩[ある]いていると、鳥[とり]の声[こえ]がたくさん聞[き]こえます。',
        translation: ['Saat berjalan di dalam hutan, terdengar banyak sekali kicauan burung.', 'When walking through the forest, you can hear lots of birds singing.'],
      },
      {
        context: ['Di taman kota', 'At a shrine forest'],
        ja: '都会[とかい]の真ん中[まんなか]にも緑[みどり]豊[ゆた]かな森[もり]があります。',
        translation: ['Di tengah kota besar pun ada hutan yang rimbun dan hijau.', 'Even in the middle of the big city, there is a lush green forest.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 森[もり].', 'Choose the right meaning for 森[もり].'],
        '森[もり]',
        [
          ['hutan', 'forest'],
          ['gunung', 'mountain'],
          ['pulau', 'island'],
          ['langit', 'sky'],
        ],
        0,
        [
          ['Benar! Tiga kanji 木 (pohon) membentuk 森[もり] (hutan).', 'Correct! Three 木 (tree) radicals form 森[もり] (forest).'],
          ['Gunung adalah 山[やま].', 'Mountain is 山[やま].'],
          ['Pulau adalah 島[しま].', 'Island is 島[しま].'],
          ['Langit adalah 空[そら].', 'Sky is 空[そら].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang berjalan di bawah pepohonan rindang berikut.', 'Complete this sentence about walking under tall trees.'],
        '大[おお]きい木[き]がたくさん生[は]えている（　　）は、夏[なつ]でもとても涼[すず]しいです。',
        [
          ['森[もり]', '森[もり]'],
          ['海[うみ]', '海[うみ]'],
          ['切符[きっぷ]', '切符[きっぷ]'],
          ['ホテル', 'ホテル'],
        ],
        0,
        [
          ['Tepat! Tempat yang ditumbuhi banyak pohon besar adalah 森[もり] (hutan).', 'Correct! A place full of tall trees is a 森[もり] (forest).'],
          ['海 adalah laut.', '海 is sea.'],
          ['切符 adalah tiket.', '切符 is ticket.'],
          ['ホテル adalah hotel.', 'ホテル is hotel.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V420',
    meaning: ['pemandangan', 'scenery; view; landscape'],
    usage: [
      'Menyebut panorama alam atau pemandangan kota yang dilihat mata (景色がきれい = pemandangannya indah, 窓からの景色 = pemandangan dari jendela).',
      'Refers to natural scenery or a city view seen with the eyes (景色がきれい = beautiful scenery, 窓からの景色 = the view from the window).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: 'きれいな景色[けしき]', translation: ['pemandangan yang indah', 'beautiful scenery'] },
        { ja: '景色[けしき]を楽[たの]しむ', translation: ['menikmati pemandangan', 'to enjoy the view'] },
      ],
      kanjiLinks: [{ character: '色', meaning: ['warna; corak', 'color'] }],
    },
    examples: [
      {
        context: ['Di puncak gunung', 'At a mountain summit'],
        ja: '頂上[ちょうじょう]から見[み]る景色[けしき]は息[いき]をのむほどきれいでした。',
        translation: ['Pemandangan yang terlihat dari puncak begitu indah hingga membuat takjub.', 'The scenery from the summit was breathtakingly beautiful.'],
      },
      {
        context: ['Naik kereta wisata', 'Riding a scenic train'],
        ja: '窓側[まどがわ]の席[せき]に座[すわ]って、外[そと]の景色[けしき]をずっと眺[なが]めました。',
        translation: ['Saya duduk di kursi dekat jendela dan terus memandangi pemandangan di luar.', 'I sat in a window seat and gazed at the scenery outside the whole way.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 景色[けしき].', 'Choose the right meaning for 景色[けしき].'],
        '景色[けしき]',
        [
          ['pemandangan', 'scenery; view'],
          ['cuaca', 'weather'],
          ['udara', 'air'],
          ['warna', 'color'],
        ],
        0,
        [
          ['Benar! 景色[けしき] berarti pemandangan.', 'Correct! 景色[けしき] means scenery or view.'],
          ['Cuaca adalah 天気[てんき].', 'Weather is 天気[てんき].'],
          ['Udara adalah 空気[くうき].', 'Air is 空気[くうき].'],
          ['Warna saja adalah 色[いろ].', 'Color alone is 色[いろ].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi komentar wisatawan saat tiba di anjungan observasi berikut.', 'Complete this traveler’s remark at an observation deck.'],
        'ここから見[み]える海[うみ]と山[やま]の（　　）は本当[ほんとう]にすばらしいですね。',
        [
          ['景色[けしき]', '景色[けしき]'],
          ['荷物[にもつ]', '荷物[にもつ]'],
          ['財布[さいふ]', '財布[さいふ]'],
          ['パスポート', 'パスポート'],
        ],
        0,
        [
          ['Tepat! Laut dan gunung yang terlihat dari atas membentuk 景色[けしき] (pemandangan).', 'Correct! The sea and mountains visible from here form the 景色[けしき] (view).'],
          ['荷物 berarti barang bawaan.', '荷物 means luggage.'],
          ['財布 berarti dompet.', '財布 means wallet.'],
          ['パスポート berarti paspor.', 'パスポート means passport.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V421',
    meaning: ['langit', 'sky'],
    usage: [
      'Menyebut langit (青い空 = langit biru, 空を見上げる = menengadah ke langit). Perhatikan bahwa kanji 空 yang sama juga muncul pada kata 空気 (udara) dan 空港 (bandara) dengan bacaan くう.',
      'Refers to the sky (青い空 = blue sky). Note that the same kanji 空 is read くう in compounds like 空気 (air) and 空港 (airport).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '青[あお]い空[そら]', translation: ['langit biru', 'blue sky'] },
        { ja: '空[そら]が晴[は]れる', translation: ['langit menjadi cerah', 'the sky clears up'] },
      ],
      kanjiLinks: [{ character: '空', meaning: ['langit; kosong', 'sky; empty'] }],
    },
    examples: [
      {
        context: ['Hari yang cerah', 'Clear bright day'],
        ja: '今日[きょう]は雲[くも]が一[ひと]つもないきれいな青[あお]い空[そら]です。',
        translation: ['Hari ini langitnya biru cerah tanpa satu awan pun.', 'Today the sky is a clear blue without a single cloud.'],
      },
      {
        context: ['Melihat bintang', 'Stargazing'],
        ja: '田舎[いなか]へ行[い]くと、夜[よる]の空[そら]に星[ほし]がたくさん見[み]えます。',
        translation: ['Kalau pergi ke pedesaan, di langit malam terlihat sangat banyak bintang.', 'When you go to the countryside, you can see tons of stars in the night sky.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 空[そら].', 'Choose the right meaning for 空[そら].'],
        '空[そら]',
        [
          ['langit', 'sky'],
          ['udara', 'air'],
          ['cuaca', 'weather'],
          ['laut', 'sea'],
        ],
        0,
        [
          ['Benar! 空[そら] berarti langit.', 'Correct! 空[そら] means sky.'],
          ['Udara adalah 空気[くうき].', 'Air is 空気[くうき].'],
          ['Cuaca adalah 天気[てんき].', 'Weather is 天気[てんき].'],
          ['Laut adalah 海[うみ].', 'Sea is 海[うみ].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang melihat pelangi berikut.', 'Complete this sentence about seeing a rainbow.'],
        '雨[あめ]がやんで、（　　）に大[おお]きい虹[にじ]が出[で]ました。',
        [
          ['空[そら]', '空[そら]'],
          ['川[かわ]', '川[かわ]'],
          ['財布[さいふ]', '財布[さいふ]'],
          ['旅館[りょかん]', '旅館[りょかん]'],
        ],
        0,
        [
          ['Tepat! Pelangi muncul di 空[そら] (langit).', 'Correct! A rainbow appears in the 空[そら] (sky).'],
          ['川 berarti sungai.', '川 means river.'],
          ['財布 berarti dompet.', '財布 means wallet.'],
          ['旅館 berarti ryokan.', '旅館 means traditional inn.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V422',
    meaning: ['udara; suasana', 'air; atmosphere'],
    usage: [
      'Menyebut udara yang kita hirup (空気がおいしい = udaranya segar/bersih), sekaligus berarti "suasana ruangan/sosial" dalam ungkapan sehari-hari Jepang (空気を読む = membaca situasi).',
      'Means both the air we breathe (空気がきれい = clean air) and the social mood/atmosphere (空気を読む = to read the room).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '空気[くうき]がきれいだ', translation: ['udaranya bersih/segar', 'the air is clean'] },
        { ja: '新鮮[しんせん]な空気[くうき]', translation: ['udara segar', 'fresh air'] },
      ],
      kanjiLinks: [
        { character: '空', meaning: ['langit; ruang', 'sky; air'] },
        { character: '気', meaning: ['udara; semangat', 'air; spirit'] },
      ],
    },
    examples: [
      {
        context: ['Tiba di pegunungan', 'Arriving in the mountains'],
        ja: '朝[あさ]の山[やま]の空気[くうき]はとても涼[すず]しくておいしいです。',
        translation: ['Udara pagi di pegunungan sangat sejuk dan segar sekali.', 'The morning mountain air is so cool and fresh.'],
      },
      {
        context: ['Membuka jendela', 'Ventilating a room'],
        ja: '部屋[へや]の空気[くうき]を入[い]れ替[か]えるために窓[まど]を開[あ]けました。',
        translation: ['Saya membuka jendela untuk mengganti sirkulasi udara kamar.', 'I opened the window to air out the room.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 空気[くうき].', 'Choose the right meaning for 空気[くうき].'],
        '空気[くうき]',
        [
          ['udara; suasana', 'air; atmosphere'],
          ['cuaca', 'weather'],
          ['langit', 'sky'],
          ['sehat; bugar', 'healthy'],
        ],
        0,
        [
          ['Benar! 空気[くうき] berarti udara (atau suasana).', 'Correct! 空気[くうき] means air or atmosphere.'],
          ['Cuaca adalah 天気[てんき].', 'Weather is 天気[てんき].'],
          ['Langit saja adalah 空[そら].', 'Sky alone is 空[そら].'],
          ['Sehat/bugar adalah 元気[げんき].', 'Healthy is 元気[げんき].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang kelebihan tinggal di pedesaan berikut.', 'Complete this sentence about the fresh air in the countryside.'],
        '森[もり]に囲[かこ]まれたこの町[まち]は（　　）がとてもきれいです。',
        [
          ['空気[くうき]', '空気[くうき]'],
          ['切符[きっぷ]', '切符[きっぷ]'],
          ['予約[よやく]', '予約[よやく]'],
          ['スーツケース', 'スーツケース'],
        ],
        0,
        [
          ['Tepat! Kota yang dikelilingi hutan memiliki 空気[くうき] (udara) yang sangat bersih.', 'Correct! A town surrounded by forest has very clean 空気[くうき] (air).'],
          ['切符 berarti tiket.', '切符 means ticket.'],
          ['予約 berarti reservasi.', '予約 means reservation.'],
          ['スーツケース berarti koper.', 'スーツケース means suitcase.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V423',
    meaning: ['cuaca', 'weather'],
    usage: [
      'Menyebut kondisi cuaca harian (天気がいい = cuacanya cerah, 天気予報 = prakiraan cuaca). Sering ditambah awalan sopan お menjadi お天気.',
      'Refers to weather conditions (天気がいい = nice weather, 天気予報 = weather forecast). Often softened to お天気.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '天気[てんき]がいい', translation: ['cuacanya cerah/bagus', 'the weather is nice'] },
        { ja: '天気[てんき]予報[よほう]', translation: ['prakiraan cuaca', 'weather forecast'] },
      ],
      kanjiLinks: [
        { character: '天', meaning: ['langit; surga', 'heaven; sky'] },
        { character: '気', meaning: ['udara; hawa', 'air; spirit'] },
      ],
    },
    examples: [
      {
        context: ['Mengecek persiapan wisata', 'Checking trip weather'],
        ja: '出[で]かける前[まえ]に、スマートフォンで京都[きょうと]の天気[てんき]を調[しら]べました。',
        translation: ['Sebelum berangkat, saya mengecek cuaca Kyoto di ponsel.', 'Before heading out, I checked the weather in Kyoto on my smartphone.'],
      },
      {
        context: ['Obrolan pagi', 'Morning small talk'],
        ja: '今日[きょう]はいい天気[てんき]ですね。絶好[ぜっこう]の旅行[りょこう]日和[びより]です。',
        translation: ['Hari ini cuacanya cerah sekali ya. Waktu yang pas untuk bepergian.', 'What lovely weather today! Perfect for a trip.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 天気[てんき].', 'Choose the right meaning for 天気[てんき].'],
        '天気[てんき]',
        [
          ['cuaca', 'weather'],
          ['udara', 'air'],
          ['listrik; lampu', 'electricity; light'],
          ['sehat', 'healthy'],
        ],
        0,
        [
          ['Benar! 天気[てんき] berarti cuaca.', 'Correct! 天気[てんき] means weather.'],
          ['Udara adalah 空気[くうき].', 'Air is 空気[くうき].'],
          ['Listrik/lampu adalah 電気[でんき] (perhatikan bunyi て vs で).', 'Electricity/light is 電気[でんき].'],
          ['Sehat adalah 元気[げんき].', 'Healthy is 元気[げんき].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang melihat berita cuaca sebelum piknik berikut.', 'Complete this sentence about checking the forecast before a picnic.'],
        '明日[あした]の（　　）予報[よほう]によると、午後[ごご]から晴[は]れるそうです。',
        [
          ['天気[てんき]', '天気[てんき]'],
          ['温泉[おんせん]', '温泉[おんせん]'],
          ['旅館[りょかん]', '旅館[りょかん]'],
          ['荷物[にもつ]', '荷物[にもつ]'],
        ],
        0,
        [
          ['Tepat! 天気予報 berarti prakiraan cuaca.', 'Correct! 天気予報 means weather forecast.'],
          ['温泉 berarti pemandian air panas.', '温泉 means hot spring.'],
          ['旅館 berarti ryokan.', '旅館 means traditional inn.'],
          ['荷物 berarti barang bawaan.', '荷物 means luggage.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V424',
    meaning: ['pergi keluar; berangkat dari rumah', 'to go out; to leave home'],
    usage: [
      'Menyatakan keluar meninggalkan rumah atau kantor untuk suatu urusan, wisata, atau belanja (biasanya dengan niat akan kembali lagi). Kata kerja ichidan intransitif.',
      'Means to go out / leave home or the office for errands, leisure, or a trip (implying you will return later). Intransitive ichidan verb.',
    ],
    guide: {
      pos: 'verb-2',
      register: 'neutral',
      transitivity: 'intransitive',
      collocations: [
        { ja: '家族[かぞく]と出[で]かける', translation: ['pergi jalan-jalan bersama keluarga', 'to go out with family'] },
        { ja: '出[で]かける準備[じゅんび]', translation: ['persiapan untuk berangkat keluar', 'getting ready to go out'] },
      ],
      kanjiLinks: [{ character: '出', meaning: ['keluar', 'exit; go out'] }],
    },
    examples: [
      {
        context: ['Mengecek kunci', 'Checking locks'],
        ja: '出[で]かける前[まえ]に、電気[でんき]を消[け]して鍵[かぎ]をかけました。',
        translation: ['Sebelum keluar rumah, saya mematikan lampu dan mengunci pintu.', 'Before going out, I turned off the lights and locked the door.'],
      },
      {
        context: ['Akhir pekan cerah', 'Sunny weekend'],
        ja: 'せっかくだから、今日[きょう]は海[うみ]のほうへ出[で]かけましょう。',
        translation: ['Mumpung cerah, mari hari ini kita pergi jalan-jalan ke arah pantai.', 'Since it is such a nice day, let us head out toward the beach today.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 出[で]かける.', 'Choose the right meaning for 出[で]かける.'],
        '出[で]かける',
        [
          ['pergi keluar (dari rumah)', 'to go out'],
          ['lupa', 'to forget'],
          ['mencari', 'to search for'],
          ['menyelidiki', 'to look up'],
        ],
        0,
        [
          ['Benar! 出[で]かける berarti pergi keluar rumah.', 'Correct! 出[で]かける means to go out.'],
          ['Lupa adalah 忘[わす]れる.', 'To forget is 忘[わす]れる.'],
          ['Mencari adalah 探[さが]す.', 'To search for is 探[さが]す.'],
          ['Menyelidiki adalah 調[しら]べる.', 'To look up is 調[しら]べる.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi pengumuman sebelum meninggalkan hotel berikut.', 'Complete this sentence about leaving the hotel in the morning.'],
        '朝[あさ]ごはんを食[た]べてから、すぐ観光[かんこう]に（　　）。',
        [
          ['出[で]かけました', '出[で]かけました'],
          ['忘[わす]れました', '忘[わす]れました'],
          ['覚[おぼ]えました', '覚[おぼ]えました'],
          ['要[い]りました', '要[い]りました'],
        ],
        0,
        [
          ['Tepat! 観光に出かけました berarti pergi keluar untuk berwisata.', 'Correct! 観光に出かけました means went out for sightseeing.'],
          ['忘れました berarti lupa.', '忘れました means forgot.'],
          ['覚えました berarti menghafal/mengingat.', '覚えました means memorized.'],
          ['要りました berarti membutuhkan.', '要りました means needed.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V425',
    meaning: ['memegang; membawa; memiliki', 'to hold; to carry; to own'],
    usage: [
      'Menyatakan tindakan memegang/membawa di tangan (かばんを持つ), sedangkan bentuk keadaan 持っている berarti "memiliki / sedang membawa di badan" (パスポートを持っています).',
      'Means to hold or carry in one’s hand (かばんを持つ), while the state form 持っている means "to own / to have on one" (パスポートを持っています).',
    ],
    guide: {
      pos: 'verb-1',
      register: 'neutral',
      transitivity: 'transitive',
      collocations: [
        { ja: '荷物[にもつ]を持[も]つ', translation: ['membawa barang bawaan', 'to carry luggage'] },
        { ja: 'カメラを持[も]っている', translation: ['punya / sedang membawa kamera', 'to have a camera'] },
      ],
      kanjiLinks: [{ character: '持', meaning: ['memegang; membawa', 'hold; have'] }],
    },
    examples: [
      {
        context: ['Mengecek perlengkapan', 'Checking gear'],
        ja: '雨[あめ]が降[ふ]りそうなので、折[お]りたたみ傘[がさ]を持[も]っています。',
        translation: ['Karena sepertinya akan hujan, saya membawa payung lipat.', 'It looks like rain, so I have a folding umbrella with me.'],
      },
      {
        context: ['Membantu ibu', 'Helping mom'],
        ja: '両手[りょうて]に重[おも]い袋[ふくろ]を持[も]って階段[かいだん]を上[のぼ]りました。',
        translation: ['Saya naik tangga sambil membawa kantong berat di kedua tangan.', 'I climbed the stairs holding heavy bags in both hands.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 持[も]つ.', 'Choose the right meaning for 持[も]つ.'],
        '持[も]つ',
        [
          ['memegang; membawa; memiliki', 'to hold; to carry; to own'],
          ['menunggu', 'to wait'],
          ['lupa', 'to forget'],
          ['mencari', 'to look for'],
        ],
        0,
        [
          ['Benar! 持[も]つ berarti memegang atau membawa (dan 持っている = memiliki).', 'Correct! 持[も]つ means to hold or carry (持っている = to have).'],
          ['Menunggu adalah 待[ま]つ (perhatikan kanji 待 vs 持).', 'To wait is 待[ま]つ (watch 待 vs 持).'],
          ['Lupa adalah 忘[わす]れる.', 'To forget is 忘[わす]れる.'],
          ['Mencari adalah 探[さが]す.', 'To look for is 探[さが]す.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih bentuk keadaan yang tepat untuk "Apakah Anda memiliki paspor?"', 'Choose the right form for "Do you have a passport?"'],
        '海外[かいがい]旅行[りょこう]のパスポートを（　　）か。',
        [
          ['持[も]っています', '持[も]っています'],
          ['持[も]ちます', '持[も]ちます'],
          ['持[も]いてます', '持[も]いてます'],
          ['待[ま]っています', '待[ま]っています'],
        ],
        0,
        [
          ['Tepat! Kepemilikan dinyatakan dengan bentuk 〜ている → 持[も]っています.', 'Correct! Possession uses the 〜ている state form → 持[も]っています.'],
          ['持ちます berarti "akan memegang/mengangkat".', '持ちます means "will hold/carry."'],
          ['Bentuk-te dari 持つ adalah 持って, bukan 持いて.', 'The te-form of 持つ is 持って, not 持いて.'],
          ['待っています berarti sedang menunggu.', '待っています means waiting.'],
        ],
        { skill: 'form' },
      ),
    ],
  },
  {
    id: 'V426',
    meaning: ['membawa pergi (ikut dibawa)', 'to take along; to bring (away from here)'],
    usage: [
      'Gabungan 持って ("memegang") + 行く ("pergi") = membawa sesuatu pergi menuju tempat tujuan. Lawan arahnya adalah 持って来る (membawa datang ke sini).',
      'Combines 持って ("holding") + 行く ("to go") = to take something along to a destination. Its opposite direction is 持って来る (to bring here).',
    ],
    guide: {
      pos: 'verb-1',
      register: 'neutral',
      transitivity: 'transitive',
      conjugations: {
        masu: '持[も]って行[い]きます',
        te: '持[も]って行[い]って',
        nai: '持[も]って行[い]かない',
      },
      collocations: [
        { ja: 'カメラを持[も]って行[い]く', translation: ['membawa serta kamera', 'to take a camera along'] },
        { ja: 'お弁当[べんとう]を持[も]って行[い]く', translation: ['membawa bekal makan siang', 'to take a bento along'] },
      ],
      nuance: [
        {
          compareTerm: '持って来る',
          compareReading: 'もってくる',
          diff: [
            '持って行く = membawa barang menjauh dari tempat sekarang ke tujuan; 持って来る = membawa barang datang menuju tempat pembicara.',
            '持って行く = take something away from here to a destination; 持って来る = bring something here toward the speaker.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '持', meaning: ['membawa', 'hold; carry'] },
        { character: '行', meaning: ['pergi', 'go'] },
      ],
    },
    examples: [
      {
        context: ['Berkemas untuk gunung', 'Packing for a mountain trip'],
        ja: '夜[よる]は冷[ひ]えるので、厚[あつ]いジャケットを持[も]って行[い]きましょう。',
        translation: ['Karena malam hari udara dingin, mari kita bawa serta jaket tebal.', 'It gets chilly at night, so let us take a thick jacket along.'],
      },
      {
        context: ['Mempersiapkan perjalanan', 'Packing essentials'],
        ja: '海外[かいがい]へは常備薬[じょうびやく]も少[すこ]し持[も]って行[い]くと安心[あんしん]です。',
        translation: ['Membawa sedikit obat pribadi saat bepergian ke luar negeri membuat hati lebih tenang.', 'Taking along a little personal medicine abroad gives peace of mind.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 持[も]って行[い]く.', 'Choose the right meaning for 持[も]って行[い]く.'],
        '持[も]って行[い]く',
        [
          ['membawa pergi (ikut dibawa)', 'to take along'],
          ['membawa datang kemari', 'to bring here'],
          ['melupakan di rumah', 'to leave behind'],
          ['mencari barang', 'to look for something'],
        ],
        0,
        [
          ['Benar! 持[も]って行[い]く berarti membawa pergi menuju tujuan.', 'Correct! 持[も]って行[い]く means to take something along.'],
          ['Membawa datang adalah 持[も]って来[く]る.', 'To bring here is 持[も]って来[く]る.'],
          ['Melupakan adalah 忘[わす]れる.', 'To forget is 忘[わす]れる.'],
          ['Mencari adalah 探[さが]す.', 'To look for is 探[さが]す.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang barang yang dibawa ke pantai berikut.', 'Complete this sentence about what to take to the beach.'],
        '海[うみ]へ行[い]くので、水着[みずぎ]とタオルを（　　）。',
        [
          ['持[も]って行[い]きます', '持[も]って行[い]きます'],
          ['調[しら]べます', '調[しら]べます'],
          ['覚[おぼ]えます', '覚[おぼ]えます'],
          ['忘[わす]れます', '忘[わす]れます'],
        ],
        0,
        [
          ['Tepat! Membawa baju renang dan handuk pergi ke pantai memakai 持[も]って行[い]きます.', 'Correct! Taking a swimsuit and towel to the beach uses 持[も]って行[い]きます.'],
          ['調べます berarti mengecek/mencari tahu.', '調べます means to look up.'],
          ['覚えます berarti menghafal.', '覚えます means to memorize.'],
          ['忘れます berarti lupa.', '忘れます means to forget.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V427',
    meaning: ['mempersiapkan; bersiap-siap', 'to prepare; to get ready'],
    usage: [
      'Kata kerja-suru (グループ3) untuk menyiapkan perlengkapan, rencana, makanan, atau acara sebelum waktunya tiba (旅行の準備をする / 持ち物を準備する).',
      'Suru-verb (Group 3) meaning to prepare gear, plans, meals, or arrangements ahead of time (旅行の準備をする / 持ち物を準備する).',
    ],
    guide: {
      pos: 'verb-3',
      register: 'neutral',
      transitivity: 'transitive',
      collocations: [
        { ja: '旅行[りょこう]を準備[じゅんび]する', translation: ['mempersiapkan perjalanan', 'to prepare for a trip'] },
        { ja: '早[はや]めに準備[じゅんび]する', translation: ['bersiap lebih awal', 'to prepare early'] },
      ],
    },
    examples: [
      {
        context: ['Malam sebelum berangkat', 'Night before departure'],
        ja: '明日[あした]の朝[あさ]は早[はや]いので、今夜[こんや]のうちに荷物[にもつ]を準備[じゅんび]します。',
        translation: ['Karena besok pagi berangkat awal, saya menyiapkan barang bawaan malam ini.', 'Tomorrow morning is early, so I am preparing my luggage tonight.'],
      },
      {
        context: ['Menyiapkan kebutuhan', 'Preparing essentials'],
        ja: '雨[あめ]が降[ふ]っても大丈夫[だいじょうぶ]なように、レインコートも準備[じゅんび]しました。',
        translation: ['Saya menyiapkan jas hujan juga supaya tetap aman meski hujan turun.', 'I prepared a raincoat too so we will be fine even if it rains.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 準備[じゅんび]する.', 'Choose the right meaning for 準備[じゅんび]する.'],
        '準備[じゅんび]する',
        [
          ['mempersiapkan', 'to prepare'],
          ['melupakan', 'to forget'],
          ['memesan kamar', 'to reserve'],
          ['berwisata', 'to go sightseeing'],
        ],
        0,
        [
          ['Benar! 準備[じゅんび]する berarti mempersiapkan.', 'Correct! 準備[じゅんび]する means to prepare.'],
          ['Melupakan adalah 忘[わす]れる.', 'To forget is 忘[わす]れる.'],
          ['Memesan adalah 予約[よやく]する.', 'To reserve is 予約[よやく]する.'],
          ['Berwisata adalah 観光[かんこう]する.', 'To go sightseeing is 観光[かんこう]する.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang bersiap sebelum presentasi berikut.', 'Complete this sentence about preparing materials in advance.'],
        '会議[かいぎ]が始[はじ]まる前[まえ]に、必要[ひつよう]な資料[しりょう]をすべて（　　）。',
        [
          ['準備[じゅんび]しました', '準備[じゅんび]しました'],
          ['出[で]かけました', '出[で]かけました'],
          ['忘[わす]れました', '忘[わす]れました'],
          ['要[い]りました', '要[い]りました'],
        ],
        0,
        [
          ['Tepat! Menyiapkan seluruh dokumen sebelum rapat dimulai memakai 準備[じゅんび]しました.', 'Correct! Getting all necessary materials ready before a meeting uses 準備[じゅんび]しました.'],
          ['出かけました berarti pergi keluar.', '出かけました means went out.'],
          ['忘れました berarti lupa.', '忘れました means forgot.'],
          ['要りました berarti membutuhkan.', '要りました means needed.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V428',
    meaning: ['lupa; tertinggal', 'to forget; to leave behind'],
    usage: [
      'Memiliki dua pemakaian sangat penting: lupa akan informasi/nama (名前を忘れる) DAN lupa membawa/meninggalkan barang di suatu tempat (電車に傘を忘れる). Kata kerja ichidan.',
      'Has two essential uses: forgetting information (名前を忘れる) AND leaving an item behind (電車に傘を忘れる). Ichidan verb.',
    ],
    guide: {
      pos: 'verb-2',
      register: 'neutral',
      transitivity: 'transitive',
      collocations: [
        { ja: '傘[かさ]を忘[わす]れる', translation: ['lupa membawa / meninggalkan payung', 'to forget one’s umbrella'] },
        { ja: '忘[わす]れないでください', translation: ['jangan sampai lupa', 'please do not forget'] },
      ],
      kanjiLinks: [{ character: '忘', meaning: ['lupa', 'forget'] }],
    },
    examples: [
      {
        context: ['Di gerbang bandara', 'At the airport'],
        ja: 'パスポートだけは絶対[ぜったい]に忘[わす]れないでくださいね。',
        translation: ['Khusus paspor, jangan sekali-kali sampai lupa membawanya ya.', 'Whatever you do, please do not forget your passport.'],
      },
      {
        context: ['Meninggalkan barang', 'Leaving something behind'],
        ja: 'ホテルの部屋[へや]に充電器[じゅうでんき]を忘[わす]れてしまいました。',
        translation: ['Pengisi daya saya tertinggal di kamar hotel.', 'I accidentally left my charger in the hotel room.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 忘[わす]れる.', 'Choose the right meaning for 忘[わす]れる.'],
        '忘[わす]れる',
        [
          ['lupa; tertinggal', 'to forget; to leave behind'],
          ['mengingat; menghafal', 'to remember; to memorize'],
          ['mencari', 'to search for'],
          ['mempersiapkan', 'to prepare'],
        ],
        0,
        [
          ['Benar! 忘[わす]れる berarti lupa atau tertinggal.', 'Correct! 忘[わす]れる means to forget or leave behind.'],
          ['Mengingat/menghafal adalah 覚[おぼ]える.', 'To remember/memorize is 覚[おぼ]える.'],
          ['Mencari adalah 探[さが]す.', 'To search for is 探[さが]す.'],
          ['Mempersiapkan adalah 準備[じゅんび]する.', 'To prepare is 準備[じゅんび]する.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi peringatan sebelum turun dari kereta berikut.', 'Complete this train reminder about not leaving items behind.'],
        '電車[でんしゃ]を降[お]りるとき、棚[たな]の上[うえ]に荷物[にもつ]を（　　）ように気[き]をつけてください。',
        [
          ['忘[わす]れない', '忘[わす]れない'],
          ['覚[おぼ]えない', '覚[おぼ]えない'],
          ['探[さが]さない', '探[さが]さない'],
          ['調[しら]べない', '調[しら]べない'],
        ],
        0,
        [
          ['Tepat! 忘れないように berarti "agar tidak tertinggal / tidak lupa".', 'Correct! 忘れないように means "so that you do not leave it behind."'],
          ['覚えない berarti tidak menghafal.', '覚えない means not memorize.'],
          ['探さない berarti tidak mencari.', '探さない means not search.'],
          ['調べない berarti tidak memeriksa.', '調べない means not look up.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V429',
    meaning: ['menghafal; mengingat', 'to memorize; to remember; to learn'],
    usage: [
      'Menyatakan proses memasukkan informasi ke ingatan ("menghafal / mempelajari": 漢字を覚える). Untuk mengatakan "Saya masih ingat", gunakan bentuk keadaan 覚えています.',
      'Describes committing something to memory ("to memorize / learn": 漢字を覚える). To say "I remember," use the state form 覚えています.',
    ],
    guide: {
      pos: 'verb-2',
      register: 'neutral',
      transitivity: 'transitive',
      collocations: [
        { ja: '道[みち]を覚[おぼ]える', translation: ['menghafal jalan/rute', 'to memorize the way'] },
        { ja: 'よく覚[おぼ]えている', translation: ['ingat dengan jelas', 'to remember clearly'] },
      ],
      kanjiLinks: [{ character: '覚', meaning: ['ingat; hafal', 'memorize; awaken'] }],
    },
    examples: [
      {
        context: ['Belajar sebelum ke Jepang', 'Studying before a trip'],
        ja: '旅行[りょこう]の前[まえ]に、よく使[つか]う日本語[にほんご]のフレーズを十[とお]覚[おぼ]えました。',
        translation: ['Sebelum berangkat wisata, saya menghafal sepuluh ungkapan bahasa Jepang yang sering dipakai.', 'Before the trip, I memorized ten useful Japanese phrases.'],
      },
      {
        context: ['Mengingat kenangan', 'Recalling a memory'],
        ja: '初[はじ]めて見[み]た富士山[ふじさん]の景色[けしき]を今[いま]でもはっきり覚[おぼ]えています。',
        translation: ['Sampai sekarang pun saya masih ingat jelas pemandangan Gunung Fuji pertama kali.', 'I still clearly remember the first time I saw Mt. Fuji.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 覚[おぼ]える.', 'Choose the right meaning for 覚[おぼ]える.'],
        '覚[おぼ]える',
        [
          ['menghafal; mengingat', 'to memorize; to remember'],
          ['melupakan', 'to forget'],
          ['mencari barang', 'to search for'],
          ['membutuhkan', 'to need'],
        ],
        0,
        [
          ['Benar! 覚[おぼ]える berarti menghafal atau mengingat.', 'Correct! 覚[おぼ]える means to memorize or remember.'],
          ['Melupakan adalah 忘[わす]れる.', 'To forget is 忘[わす]れる.'],
          ['Mencari adalah 探[さが]す.', 'To search for is 探[さが]す.'],
          ['Membutuhkan adalah 要[い]る.', 'To need is 要[い]る.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang menghafal kosakata baru berikut.', 'Complete this sentence about memorizing new words.'],
        '毎日[まいにち]十個[じゅっこ]ずつ新[あたら]しい単語[たんご]を（　　）ようにしています。',
        [
          ['覚[おぼ]える', '覚[おぼ]える'],
          ['忘[わす]れる', '忘[わす]れる'],
          ['出[で]かける', '出[で]かける'],
          ['要[い]る', '要[い]る'],
        ],
        0,
        [
          ['Tepat! 単語を覚える berarti menghafal kosakata.', 'Correct! 単語を覚える means to memorize vocabulary.'],
          ['忘れる berarti melupakan.', '忘れる means to forget.'],
          ['出かける berarti pergi keluar.', '出かける means to go out.'],
          ['要る berarti membutuhkan.', '要る means to need.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V430',
    meaning: ['mencari', 'to look for; to search for'],
    usage: [
      'Menyatakan tindakan mencari benda yang hilang, lokasi, hotel, atau pekerjaan (ホテルを探す, 鍵を探す). Kata kerja godan berakhiran す → 探して.',
      'Means to look or search for a lost item, hotel, place, or job (ホテルを探す, 鍵を探す). Godan -su verb → 探して.',
    ],
    guide: {
      pos: 'verb-1',
      register: 'neutral',
      transitivity: 'transitive',
      collocations: [
        { ja: 'ホテルを探[さが]す', translation: ['mencari hotel', 'to look for a hotel'] },
        { ja: '鍵[かぎ]を探[さが]す', translation: ['mencari kunci', 'to look for one’s keys'] },
      ],
      nuance: [
        {
          compareTerm: '調べる',
          compareReading: 'しらべる',
          diff: [
            '探す = mencari benda/tempat/orang yang belum ketemu (財布を探す); 調べる = memeriksa atau mencari tahu informasi/fakta (電車の時間を調べる).',
            '探す = to search for a missing thing/place/person; 調べる = to look up information, facts, or schedules.',
          ],
        },
      ],
    },
    examples: [
      {
        context: ['Merencanakan liburan', 'Planning lodging'],
        ja: '駅[えき]の近[ちか]くで安[やす]いホテルを探[さが]しています。',
        translation: ['Saya sedang mencari hotel murah di dekat stasiun.', 'I am looking for an affordable hotel near the station.'],
      },
      {
        context: ['Kehilangan tiket', 'Misplacing a ticket'],
        ja: 'カバンの中[なか]を探[さが]しましたが、切符[きっぷ]が見[み]つかりません。',
        translation: ['Saya sudah mencari di dalam tas, tetapi tiketnya tidak ketemu.', 'I searched inside my bag, but I cannot find my ticket.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 探[さが]す.', 'Choose the right meaning for 探[さが]す.'],
        '探[さが]す',
        [
          ['mencari', 'to look for; to search for'],
          ['memeriksa data', 'to investigate'],
          ['memegang', 'to hold'],
          ['lupa', 'to forget'],
        ],
        0,
        [
          ['Benar! 探[さが]す berarti mencari.', 'Correct! 探[さが]す means to look for or search for.'],
          ['Memeriksa/mencari tahu informasi adalah 調[しら]べる.', 'To look up information is 調[しら]べる.'],
          ['Memegang adalah 持[も]つ.', 'To hold is 持[も]つ.'],
          ['Lupa adalah 忘[わす]れる.', 'To forget is 忘[わす]れる.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang mencari restoran di kota baru berikut.', 'Complete this sentence about looking for a place to eat.'],
        'お腹[なか]が空[す]いたので、この辺[あた]りでおいしいラーメン屋[や]を（　　）ましょう。',
        [
          ['探[さが]し', '探[さが]し'],
          ['忘[わす]れ', '忘[わす]れ'],
          ['覚[おぼ]え', '覚[おぼ]え'],
          ['持[も]ち', '持[も]ち'],
        ],
        0,
        [
          ['Tepat! ラーメン屋を探しましょう berarti "mari kita cari kedai ramen".', 'Correct! ラーメン屋を探しましょう means "let us look for a ramen shop."'],
          ['忘れ berarti lupa.', '忘れ means forget.'],
          ['覚え berarti menghafal.', '覚え means memorize.'],
          ['持ち berarti memegang.', '持ち means hold.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V431',
    meaning: ['memeriksa; mencari tahu (informasi)', 'to look up; to check; to investigate'],
    usage: [
      'Menyatakan mencari tahu informasi di kamus, internet, atau buku panduan (意味を調べる, ルートを調べる). Kata kerja ichidan.',
      'Means to look up or verify information in a dictionary, online, or in a guidebook (意味を調べる, ルートを調べる). Ichidan verb.',
    ],
    guide: {
      pos: 'verb-2',
      register: 'neutral',
      transitivity: 'transitive',
      collocations: [
        { ja: '辞書[じしょ]で調[しら]べる', translation: ['mencari arti di kamus', 'to look up in a dictionary'] },
        { ja: '時間[じかん]を調[しら]べる', translation: ['mengecek jadwal waktu', 'to check the schedule'] },
      ],
    },
    examples: [
      {
        context: ['Merencanakan rute', 'Checking transit routes'],
        ja: '乗[の]り換[か]えアプリで空港[くうこう]までの行[い]き方[かた]を調[しら]べました。',
        translation: ['Saya mengecek cara menuju bandara memakai aplikasi rute kereta.', 'I looked up how to get to the airport using a transit app.'],
      },
      {
        context: ['Belajar membaca', 'Reading practice'],
        ja: '分[わ]からない言葉[ことば]があったら、すぐ辞書[じしょ]で調[しら]べます。',
        translation: ['Kalau ada kata yang tidak saya pahami, saya langsung mencarinya di kamus.', 'Whenever I hit an unknown word, I look it up in the dictionary right away.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 調[しら]べる.', 'Choose the right meaning for 調[しら]べる.'],
        '調[しら]べる',
        [
          ['mencari tahu; memeriksa', 'to look up; to check'],
          ['membawa pergi', 'to take along'],
          ['pergi keluar', 'to go out'],
          ['membutuhkan', 'to need'],
        ],
        0,
        [
          ['Benar! 調[しら]べる berarti memeriksa atau mencari tahu informasi.', 'Correct! 調[しら]べる means to look up or check.'],
          ['Membawa pergi adalah 持[も]って行[い]く.', 'To take along is 持[も]って行[い]く.'],
          ['Pergi keluar adalah 出[で]かける.', 'To go out is 出[で]かける.'],
          ['Membutuhkan adalah 要[い]る.', 'To need is 要[い]る.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang mengecek jam buka museum berikut.', 'Complete this sentence about checking museum opening hours.'],
        '出[で]かける前[まえ]に、博物館[はくぶつかん]の開館[かいかん]時間[じかん]をネットで（　　）おきました。',
        [
          ['調[しら]べて', '調[しら]べて'],
          ['探[さが]して', '探[さが]して'],
          ['忘[わす]れて', '忘[わす]れて'],
          ['出[で]かけて', '出[で]かけて'],
        ],
        0,
        [
          ['Tepat! Mengecek data/informasi jam buka di internet memakai 調[しら]べて.', 'Correct! Looking up opening hours online uses 調[しら]べて.'],
          ['探して lebih cocok untuk mencari benda atau tempat yang hilang.', '探して is for looking for an item or place rather than verifying hours.'],
          ['忘れて berarti lupa.', '忘れて means forgetting.'],
          ['出かけて berarti pergi keluar.', '出かけて means going out.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V432',
    meaning: ['membutuhkan; perlu', 'to need; to be necessary'],
    usage: [
      'Kata kerja intransitif yang berarti "diperlukan / butuh" (hal yang dibutuhkan memakai partikel が, BUKAN を: ビザが要ります = butuh visa). Sangat sering dipakai dalam bentuk negatif sopan 要りません ("tidak perlu / terima kasih").',
      'Intransitive verb meaning "to be needed" (takes が, NOT を: ビザが要ります = a visa is needed). Very common in polite refusals: 要りません ("I do not need it, thanks").',
    ],
    guide: {
      pos: 'verb-1',
      register: 'neutral',
      transitivity: 'intransitive',
      conjugations: {
        masu: '要[い]ります',
        te: '要[い]って',
        nai: '要[い]らない',
      },
      collocations: [
        { ja: '予約[よやく]が要[い]る', translation: ['memerlukan reservasi', 'to require a reservation'] },
        { ja: '袋[ふくろ]は要[い]りません', translation: ['tidak perlu kantong belanja', 'I do not need a bag'] },
      ],
      trap: {
        note: [
          'Dua jebakan penting: (1) 要る ("butuh") adalah kata kerja GODAN (要ります・要らない), BUKAN ichidan seperti 居る ("ada": います・いない)! (2) Partikel objeknya wajib が (パスポートが要ります), bukan を.',
          'Two critical traps: (1) 要る ("to need") is a GODAN verb (要ります / 要らない), NOT ichidan like 居る ("to exist": います / いない); (2) It takes が (パスポートが要ります), never を.',
        ],
        wrong: '袋[ふくろ]をいません',
        right: '袋[ふくろ]は要[い]りません',
      },
    },
    examples: [
      {
        context: ['Di kasir minimarket', 'At a convenience store register'],
        ja: 'エコバッグを持[も]っていますから、レジ袋[ぶくろ]は要[い]りません。',
        translation: ['Karena saya membawa tas belanja sendiri, saya tidak perlu kantong plastik.', 'I have my own reusable bag, so I do not need a plastic bag.'],
      },
      {
        context: ['Syarat masuk', 'Entry requirement'],
        ja: 'この国[くに]へ旅行[りょこう]するにはビザが要[い]りますか。',
        translation: ['Apakah perlu visa untuk berwisata ke negara ini?', 'Do I need a visa to travel to this country?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 要[い]る.', 'Choose the right meaning for 要[い]る.'],
        '要[い]る',
        [
          ['membutuhkan; perlu', 'to need; to be needed'],
          ['ada (makhluk hidup)', 'to exist (animate)'],
          ['masuk', 'to enter'],
          ['lupa', 'to forget'],
        ],
        0,
        [
          ['Benar! 要[い]る berarti butuh atau diperlukan.', 'Correct! 要[い]る means to need.'],
          ['Ada (makhluk hidup) adalah 居[い]る (ichidan: います).', 'To exist (animate) is 居[い]る (ichidan: います).'],
          ['Masuk adalah 入[はい]る.', 'To enter is 入[はい]る.'],
          ['Lupa adalah 忘[わす]れる.', 'To forget is 忘[わす]れる.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih bentuk negatif sopan yang tepat untuk 要[い]る ("tidak perlu").', 'Choose the right polite negative of 要[い]る ("do not need").'],
        'レシートは（　　）。大丈夫[だいじょうぶ]です。',
        [
          ['要[い]りません', '要[い]りません'],
          ['いません', 'いません'],
          ['要[い]れせん', '要[い]れせん'],
          ['要[い]きません', '要[い]きません'],
        ],
        0,
        [
          ['Tepat! 要る adalah kata kerja godan pengecualian sehingga menjadi 要[い]りません.', 'Correct! 要る is an exceptional godan verb, conjugating to 要[い]りません.'],
          ['いません adalah bentuk negatif dari いる ("ada" makhluk hidup).', 'いません is the negative of いる ("to exist").'],
          ['要れせん bukan bentuk yang valid.', '要れせん is not a valid form.'],
          ['要きません salah konjugasi.', '要きません is an invalid conjugation.'],
        ],
        { skill: 'form' },
      ),
    ],
  },
  {
    id: 'V433',
    meaning: ['perlu; penting; dibutuhkan', 'necessary; essential'],
    usage: [
      'Kata sifat-na yang menyatakan sesuatu yang diperlukan atau wajib ada (必要な物 = barang yang diperlukan, 予約が必要です = diperlukan reservasi). Sedikit lebih jelas dan terstruktur dibanding 要る.',
      'Na-adjective meaning necessary or required (必要な物 = essentials, 予約が必要です = a reservation is necessary). Slightly more formal/clear than 要る.',
    ],
    guide: {
      pos: 'na-adj',
      register: 'neutral',
      collocations: [
        { ja: '必要[ひつよう]な物[もの]', translation: ['barang yang dibutuhkan', 'necessary items'] },
        { ja: '準備[じゅんび]が必要[ひつよう]だ', translation: ['diperlukan persiapan', 'preparation is needed'] },
      ],
    },
    examples: [
      {
        context: ['Daftar barang bawaan', 'Packing checklist'],
        ja: '旅行[りょこう]に必要[ひつよう]な物[もの]を紙[かみ]に書[か]き出[だ]しました。',
        translation: ['Saya menuliskan daftar barang-barang yang diperlukan untuk perjalanan di kertas.', 'I wrote down a list of items needed for the trip on paper.'],
      },
      {
        context: ['Info objek wisata', 'Attraction info'],
        ja: 'この美術館[びじゅつかん]に入[はい]るには事前[じぜん]の予約[よやく]が必要[ひつよう]です。',
        translation: ['Untuk masuk ke museum seni ini diperlukan reservasi sebelumnya.', 'An advance reservation is necessary to enter this art museum.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 必要[ひつよう].', 'Choose the right meaning for 必要[ひつよう].'],
        '必要[ひつよう]',
        [
          ['perlu; dibutuhkan', 'necessary; needed'],
          ['tidak apa-apa', 'all right; okay'],
          ['tentu saja', 'of course'],
          ['terakhir', 'last'],
        ],
        0,
        [
          ['Benar! 必要[ひつよう] berarti perlu atau dibutuhkan.', 'Correct! 必要[ひつよう] means necessary.'],
          ['Tidak apa-apa adalah 大丈夫[だいじょうぶ].', 'All right is 大丈夫[だいじょうぶ].'],
          ['Tentu saja adalah もちろん.', 'Of course is もちろん.'],
          ['Terakhir adalah 最後[さいご].', 'Last is 最後[さいご].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih sambungan kata sifat-na yang benar untuk 必要[ひつよう] di depan kata benda.', 'Choose the right na-adjective link for 必要[ひつよう] before a noun.'],
        '出発[しゅっぱつ]の前[まえ]に（　　）書類[しょるい]を全部[ぜんぶ]そろえました。',
        [
          ['必要[ひつよう]な', '必要[ひつよう]な'],
          ['必要[ひつよう]い', '必要[ひつよう]い'],
          ['必要[ひつよう]く', '必要[ひつよう]く'],
          ['必要[ひつよう]を', '必要[ひつよう]を'],
        ],
        0,
        [
          ['Tepat! 必要 adalah kata sifat-na, sehingga memakai な di depan benda → 必要[ひつよう]な書類.', 'Correct! 必要 is a na-adjective, taking な before a noun → 必要[ひつよう]な書類.'],
          ['必要 bukan kata sifat-i.', '必要 is not an i-adjective.'],
          ['必要く tidak ada.', '必要く does not exist.'],
          ['Partikel を tidak dipakai untuk menerangkan kata benda.', 'を does not link an adjective to a noun.'],
        ],
        { skill: 'form' },
      ),
    ],
  },
  {
    id: 'V434',
    meaning: ['tidak apa-apa; aman; baik-baik saja', 'all right; okay; safe'],
    usage: [
      'Kata sifat-na serbaguna untuk memastikan keadaan baik-baik saja (大丈夫ですか = apakah kamu baik-baik saja?), meyakinkan (大丈夫ですよ = tenang saja), atau menolak tawaran secara sopan ("tidak usah, terima kasih").',
      'Versatile na-adjective used to check if someone is okay (大丈夫ですか), reassure (大丈夫ですよ), or politely decline an offer ("I am fine, thanks").',
    ],
    guide: {
      pos: 'na-adj',
      register: 'neutral',
      collocations: [
        { ja: '大丈夫[だいじょうぶ]ですか', translation: ['apakah tidak apa-apa / baik-baik saja?', 'are you all right?'] },
        { ja: '時間[じかん]、大丈夫[だいじょうぶ]？', translation: ['waktunya aman/cukup?', 'are we okay on time?'] },
      ],
      trap: {
        note: [
          'Di toko atau restoran Jepang, saat ditanya "レジ袋はいりますか？" (perlu kantong?) atau "おかわりいかがですか？", menjawab "大丈夫です" sering berarti MENOLAK secara halus ("tidak usah, terima kasih"), bukan "iya"!',
          'In Japanese shops/restaurants, replying "大丈夫です" to an offer (like a bag or refill) usually means a polite "No thank you, I am fine"—not "yes"!',
        ],
        wrong: '袋[ふくろ]がほしいときに「大丈夫[だいじょうぶ]です」と言[い]う',
        right: '袋[ふくろ]がほしいときは「お願[ねが]いします」と言[い]う',
      },
      kanjiLinks: [{ character: '大', meaning: ['besar', 'big'] }],
    },
    examples: [
      {
        context: ['Menenangkan teman', 'Reassuring a travel partner'],
        ja: '駅[えき]までまだ二十分[にじゅっぷん]あるから、歩[ある]いても大丈夫[だいじょうぶ]ですよ。',
        translation: ['Masih ada 20 menit lagi, jadi jalan kaki ke stasiun pun aman kok.', 'We still have 20 minutes, so walking to the station is totally fine.'],
      },
      {
        context: ['Menolak kantong plastik', 'Declining a shopping bag'],
        ja: '「レシートはご入用[いりよう]ですか」「いえ、大丈夫[だいじょうぶ]です。」',
        translation: ['"Apakah perlu struk belanja?" "Tidak usah, terima kasih."', '"Would you like your receipt?" "No, I am fine, thank you."'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 大丈夫[だいじょうぶ].', 'Choose the right meaning for 大丈夫[だいじょうぶ].'],
        '大丈夫[だいじょうぶ]',
        [
          ['tidak apa-apa; aman; cukup', 'all right; okay; fine'],
          ['sangat penting', 'very important'],
          ['masih belum', 'not yet'],
          ['pertama-tama', 'first of all'],
        ],
        0,
        [
          ['Benar! 大丈夫[だいじょうぶ] berarti tidak apa-apa atau aman.', 'Correct! 大丈夫[だいじょうぶ] means all right or fine.'],
          ['Penting adalah 大切[たいせつ].', 'Important is 大切[たいせつ].'],
          ['Masih belum adalah まだ.', 'Not yet is まだ.'],
          ['Pertama-tama adalah まず.', 'First of all is まず.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi respons menenangkan saat teman khawatir terlambat berikut.', 'Complete this reassuring reply when a friend worries about being late.'],
        '少[すこ]し道[みち]が混[こ]んでいますが、飛行機[ひこうき]には間[ま]に合[あ]うので（　　）です。',
        [
          ['大丈夫[だいじょうぶ]', '大丈夫[だいじょうぶ]'],
          ['必要[ひつよう]', '必要[ひつよう]'],
          ['最後[さいご]', '最後[さいご]'],
          ['次[つぎ]', '次[つぎ]'],
        ],
        0,
        [
          ['Tepat! Karena masih sempat mengejar pesawat, jawabannya 大丈夫[だいじょうぶ]です (aman/tidak apa-apa).', 'Correct! Since you will still make the flight, 大丈夫[だいじょうぶ]です ("it is okay") fits naturally.'],
          ['必要 berarti perlu.', '必要 means necessary.'],
          ['最後 berarti terakhir.', '最後 means last.'],
          ['次 berarti berikutnya.', '次 means next.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V435',
    meaning: ['tentu saja; pastinya', 'of course; naturally'],
    usage: [
      'Kata keterangan untuk menyetujui atau mengiyakan sesuatu dengan penuh semangat dan tanpa ragu (もちろんです = tentu saja!).',
      'Adverb used to agree warmly or state something obvious without hesitation (もちろんです = of course!).',
    ],
    guide: {
      pos: 'adverb',
      register: 'neutral',
      collocations: [
        { ja: 'もちろんです', translation: ['tentu saja!', 'of course!'] },
        { ja: 'もちろん大丈夫[だいじょうぶ]', translation: ['tentu saja tidak apa-apa', 'of course it is fine'] },
      ],
    },
    examples: [
      {
        context: ['Menjawab permintaan foto', 'Agreeing to take a photo'],
        ja: '「写真[しゃしん]を撮[と]っていただけますか」「はい、もちろんです！」',
        translation: ['"Bisakah Anda mengambilkan foto kami?" "Ya, tentu saja!"', '"Could you take a photo for us?" "Yes, of course!"'],
      },
      {
        context: ['Rencana wisata', 'Trip expectations'],
        ja: '日本[にほん]へ行[い]ったら、東京[とうきょう]はもちろん京都[きょうと]にも行[い]きたいです。',
        translation: ['Kalau ke Jepang, tentu saja Tokyo, tetapi saya juga ingin pergi ke Kyoto.', 'When I go to Japan, I want to visit Kyoto as well as Tokyo, of course.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk もちろん.', 'Choose the right meaning for もちろん.'],
        'もちろん',
        [
          ['tentu saja', 'of course'],
          ['belum; masih', 'not yet; still'],
          ['sudah', 'already'],
          ['pertama-tama', 'first of all'],
        ],
        0,
        [
          ['Benar! もちろん berarti tentu saja.', 'Correct! もちろん means of course.'],
          ['Belum/masih adalah まだ.', 'Not yet/still is まだ.'],
          ['Sudah adalah もう.', 'Already is もう.'],
          ['Pertama-tama adalah まず.', 'First of all is まず.'],
        ],
        { skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi jawaban antusias saat ditanya apakah mau ikut berlibur.', 'Complete this enthusiastic reply to a travel invitation.'],
        '「来月[らいげつ]の温泉[おんせん]旅行[りょこう]、一緒[いっしょ]に行[い]きますか」「（　　）！ぜひ行[い]きたいです。」',
        [
          ['もちろんです', 'もちろんです'],
          ['まだです', 'まだです'],
          ['最後[さいご]です', '最後[さいご]です'],
          ['まずです', 'まずです'],
        ],
        0,
        [
          ['Tepat! もちろんです ("Tentu saja!") selaras dengan ぜひ行きたいです.', 'Correct! もちろんです ("Of course!") matches ぜひ行きたいです.'],
          ['まだです berarti "belum".', 'まだです means "not yet."'],
          ['最後です berarti "terakhir".', '最後です means "it is the last."'],
          ['まず tidak diikuti です.', 'まず does not pair with です.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V436',
    meaning: ['masih; belum (dengan negatif)', 'still; not yet (with negative)'],
    usage: [
      'Artinya bergantung pada akhir kalimat: dengan kalimat POSITIF berarti "masih" (まだ雨が降っています = masih hujan); dengan kalimat NEGATIF berarti "belum" (まだ食べていません = belum makan).',
      'Meaning depends on polarity: with an AFFIRMATIVE verb it means "still" (まだ雨が降っています = still raining); with a NEGATIVE verb it means "not yet" (まだ食べていません = have not eaten yet).',
    ],
    guide: {
      pos: 'adverb',
      register: 'neutral',
      collocations: [
        { ja: 'まだ時間[じかん]がある', translation: ['masih ada waktu', 'there is still time'] },
        { ja: 'まだ決[き]まっていません', translation: ['belum diputuskan', 'it is not decided yet'] },
      ],
      trap: {
        note: [
          'Untuk berkata "belum selesai", pasangannya adalah まだ〜ていません (bukan まだ〜ませんでした!). Contoh: 準備はまだ終わっていません (Persiapan belum selesai).',
          'For "have not done X yet," pair まだ with 〜ていません (NOT 〜ませんでした!): 準備はまだ終わっていません.',
        ],
        wrong: 'まだ予約[よやく]しませんでした',
        right: 'まだ予約[よやく]していません',
      },
    },
    examples: [
      {
        context: ['Persiapan berkemas', 'Packing status'],
        ja: 'ホテルは予約[よやく]しましたが、切符[きっぷ]はまだ買[か]っていません。',
        translation: ['Hotelnya sudah saya pesan, tetapi tiketnya belum saya beli.', 'I have booked the hotel, but I have not bought the tickets yet.'],
      },
      {
        context: ['Melihat jam', 'Checking the clock'],
        ja: '出発[しゅっぱつ]までまだ一時間[いちじかん]ありますから、コーヒーを飲[の]みましょう。',
        translation: ['Masih ada satu jam sampai keberangkatan, jadi mari minum kopi dulu.', 'We still have an hour until departure, so let us have a coffee.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa arti まだ dalam kalimat negatif まだ着[つ]いていません?', 'What does まだ mean in the negative sentence まだ着[つ]いていません?'],
        'まだ着[つ]いていません',
        [
          ['belum tiba', 'have not arrived yet'],
          ['sudah tiba', 'have already arrived'],
          ['tentu saja tiba', 'of course arrived'],
          ['pertama-tama tiba', 'arrived first'],
        ],
        0,
        [
          ['Benar! まだ + 〜ていません berarti "belum ...".', 'Correct! まだ + 〜ていません means "not yet."'],
          ['Sudah tiba adalah もう着きました.', 'Already arrived is もう着きました.'],
          ['Tentu saja adalah もちろん.', 'Of course is もちろん.'],
          ['Pertama-tama adalah まず.', 'First of all is まず.'],
        ],
        { skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat yang menyatakan rencana yang belum selesai berikut.', 'Complete this sentence expressing something not done yet.'],
        'スーツケースの準備[じゅんび]は（　　）終[お]わっていません。',
        [
          ['まだ', 'まだ'],
          ['もう', 'もう'],
          ['まず', 'まず'],
          ['もちろん', 'もちろん'],
        ],
        0,
        [
          ['Tepat! まだ + 終わっていません berarti "belum selesai".', 'Correct! まだ + 終わっていません means "not finished yet."'],
          ['もう + 終わっていません tidak alami; もう berpasangan dengan 終わりました ("sudah selesai").', 'もう pairs with 終わりました ("already finished"), not 終わっていません.'],
          ['まず berarti pertama-tama.', 'まず means first of all.'],
          ['もちろん berarti tentu saja.', 'もちろん means of course.'],
        ],
        { skill: 'form' },
      ),
    ],
  },
  {
    id: 'V437',
    meaning: ['sudah; tidak lagi (dengan negatif)', 'already; no longer (with negative)'],
    usage: [
      'Pasangan kontras dari まだ: dengan bentuk lampau berarti "sudah" (もう買いました = sudah membeli), dengan negatif berarti "tidak lagi" (もう雨が降りません = sudah tidak hujan lagi), dan dengan jumlah berarti "lagi" (もう一つ = satu lagi).',
      'Counterpart to まだ: with past tense = "already" (もう買いました); with negative = "no longer" (もう要りません); with a quantity = "one more" (もう一つ).',
    ],
    guide: {
      pos: 'adverb',
      register: 'neutral',
      collocations: [
        { ja: 'もう準備[じゅんび]できた', translation: ['sudah siap', 'already ready'] },
        { ja: 'もうすぐ着[つ]く', translation: ['sebentar lagi tiba', 'arriving soon'] },
      ],
      nuance: [
        {
          compareTerm: 'まだ',
          compareReading: 'まだ',
          diff: [
            'もう + lampau = "sudah" (もう出発しました); まだ + 〜ていません = "belum" (まだ出発していません).',
            'もう + past = "already" (もう出発しました); まだ + 〜ていません = "not yet" (まだ出発していません).',
          ],
        },
      ],
    },
    examples: [
      {
        context: ['Mengecek persiapan', 'Confirming readiness'],
        ja: '「荷造[にづく]りは終[お]わりましたか」「はい、もう全部[ぜんぶ]準備[じゅんび]できました。」',
        translation: ['"Apakah berkemasnya sudah selesai?" "Ya, semuanya sudah siap."', '"Have you finished packing?" "Yes, everything is already ready."'],
      },
      {
        context: ['Melihat hujan reda', 'Rain stopping'],
        ja: '雨[あめ]はもうやんだので、傘[かさ]は要[い]りませんよ。',
        translation: ['Hujannya sudah berhenti, jadi tidak perlu payung kok.', 'The rain has already stopped, so you will not need an umbrella.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk もう dalam kalimat もう予約[よやく]しました.', 'Choose the right meaning of もう in もう予約[よやく]しました.'],
        'もう予約[よやく]しました',
        [
          ['sudah memesan', 'already booked'],
          ['belum memesan', 'have not booked yet'],
          ['akan segera memesan', 'about to book'],
          ['tentu saja memesan', 'of course booked'],
        ],
        0,
        [
          ['Benar! もう + bentuk lampau berarti "sudah".', 'Correct! もう + past tense means "already."'],
          ['Belum memesan adalah まだ予約していません.', 'Have not booked yet is まだ予約していません.'],
          ['Akan segera adalah もうすぐ.', 'Soon is もうすぐ.'],
          ['Tentu saja adalah もちろん.', 'Of course is もちろん.'],
        ],
        { skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi pertanyaan apakah teman sudah membeli tiket berikut.', 'Complete this question asking if a friend has already bought tickets.'],
        '新幹線[しんかんせん]の切符[きっぷ]は（　　）買[か]いましたか。',
        [
          ['もう', 'もう'],
          ['まだ', 'まだ'],
          ['まず', 'まず'],
          ['次[つぎ]', '次[つぎ]'],
        ],
        0,
        [
          ['Tepat! Menanyakan "apakah sudah membeli?" memakai もう買いましたか.', 'Correct! Asking "have you already bought it?" uses もう買いましたか.'],
          ['まだ tidak dipakai bersama bentuk lampau positif 買いましたか.', 'まだ does not pair with affirmative past 買いましたか.'],
          ['まず berarti pertama-tama.', 'まず means first of all.'],
          ['次 adalah kata benda (berikutnya).', '次 is a noun ("next").'],
        ],
        { skill: 'form' },
      ),
    ],
  },
  {
    id: 'V438',
    meaning: ['pertama-tama; mula-mula', 'first; first of all'],
    usage: [
      'Kata keterangan untuk memperkenalkan langkah pertama dalam suatu urutan kegiatan (まず〜て、次に〜、最後に〜).',
      'Adverb introducing the very first step in a sequence of actions (まず〜, 次に〜, 最後に〜).',
    ],
    guide: {
      pos: 'adverb',
      register: 'neutral',
      collocations: [
        { ja: 'まずホテルへ行[い]く', translation: ['pertama-tama pergi ke hotel', 'go to the hotel first'] },
        { ja: 'まず確認[かくにん]する', translation: ['pertama-tama memeriksa', 'check first of all'] },
      ],
    },
    examples: [
      {
        context: ['Menyusun rencana wisata', 'Planning an itinerary'],
        ja: '京都[きょうと]に着[つ]いたら、まずホテルへ荷物[にもつ]を置[お]きに行[い]きましょう。',
        translation: ['Begitu tiba di Kyoto, pertama-tama mari kita taruh barang ke hotel dulu.', 'Once we arrive in Kyoto, first let us drop off our luggage at the hotel.'],
      },
      {
        context: ['Berkemas', 'Packing steps'],
        ja: '旅行[りょこう]の準備[じゅんび]をするとき、まずパスポートを確認[かくにん]します。',
        translation: ['Saat bersiap bepergian, pertama-tama saya mengecek paspor.', 'When preparing for a trip, the first thing I check is my passport.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk まず.', 'Choose the right meaning for まず.'],
        'まず',
        [
          ['pertama-tama', 'first; first of all'],
          ['berikutnya', 'next'],
          ['terakhir', 'last'],
          ['tentu saja', 'of course'],
        ],
        0,
        [
          ['Benar! まず berarti pertama-tama.', 'Correct! まず means first of all.'],
          ['Berikutnya adalah 次[つぎ]に.', 'Next is 次[つぎ]に.'],
          ['Terakhir adalah 最後[さいご]に.', 'Lastly is 最後[さいご]に.'],
          ['Tentu saja adalah もちろん.', 'Of course is もちろん.'],
        ],
        { skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi urutan langkah perjalanan berikut.', 'Complete this travel sequence starting with step one.'],
        '（　　）地図[ちず]を見[み]て、次[つぎ]にバス停[てい]を探[さが]しましょう。',
        [
          ['まず', 'まず'],
          ['最後[さいご]に', '最後[さいご]に'],
          ['まだ', 'まだ'],
          ['もちろん', 'もちろん'],
        ],
        0,
        [
          ['Tepat! Pasangan alami sebelum 次に ("berikutnya") adalah まず ("pertama-tama").', 'Correct! The natural opener before 次に ("next") is まず ("first").'],
          ['最後に dipakai di penutup urutan, bukan di awal.', '最後に comes at the end of a sequence, not the start.'],
          ['まだ berarti masih/belum.', 'まだ means still/not yet.'],
          ['もちろん berarti tentu saja.', 'もちろん means of course.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V439',
    meaning: ['berikutnya; selanjutnya', 'next; following'],
    usage: [
      'Menyatakan urutan tepat setelah yang sekarang (次の駅 = stasiun berikutnya, 次の休み = libur berikutnya). Dengan partikel に menjadi kata hubung urutan "selanjutnya" (次に).',
      'Refers to what comes immediately after (次の駅 = next station, 次の休み = next holiday). With に it links steps ("next": 次に).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '次[つぎ]の駅[えき]', translation: ['stasiun berikutnya', 'the next station'] },
        { ja: '次[つぎ]に〜をする', translation: ['selanjutnya melakukan ...', 'next, do ...'] },
      ],
      kanjiLinks: [{ character: '次', meaning: ['berikutnya; urutan', 'next'] }],
    },
    examples: [
      {
        context: ['Di dalam kereta', 'On the train'],
        ja: '次[つぎ]の駅[えき]で降[お]りて、地下鉄[ちかてつ]に乗[の]り換[か]えます。',
        translation: ['Kita turun di stasiun berikutnya lalu berganti ke kereta bawah tanah.', 'We get off at the next station and transfer to the subway.'],
      },
      {
        context: ['Rencana wisata', 'Next trip'],
        ja: '次[つぎ]の旅行[りょこう]は温泉[おんせん]のある島[しま]へ行[い]きたいです。',
        translation: ['Perjalanan berikutnya saya ingin pergi ke pulau yang punya pemandian air panas.', 'For my next trip, I want to visit an island with hot springs.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 次[つぎ].', 'Choose the right meaning for 次[つぎ].'],
        '次[つぎ]',
        [
          ['berikutnya; selanjutnya', 'next'],
          ['terakhir', 'last'],
          ['pertama-tama', 'first'],
          ['kemarin lusa', 'day before yesterday'],
        ],
        0,
        [
          ['Benar! 次[つぎ] berarti berikutnya.', 'Correct! 次[つぎ] means next.'],
          ['Terakhir adalah 最後[さいご].', 'Last is 最後[さいご].'],
          ['Pertama-tama adalah まず.', 'First of all is まず.'],
          ['Kemarin lusa adalah 一昨日[おととい].', 'Day before yesterday is 一昨日[おととい].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi pengumuman kereta berikut.', 'Complete this train announcement.'],
        'まもなく終点[しゅうてん]の一[ひと]つ手前[てまえ]、（　　）の駅[えき]で降[お]ります。',
        [
          ['次[つぎ]', '次[つぎ]'],
          ['まず', 'まず'],
          ['もう', 'もう'],
          ['まだ', 'まだ'],
        ],
        0,
        [
          ['Tepat! 次の駅 berarti "stasiun berikutnya".', 'Correct! 次の駅 means "the next station."'],
          ['まず adalah kata keterangan, tidak memakai の.', 'まず is an adverb and does not take の.'],
          ['もう tidak diikuti の駅.', 'もう does not link with の駅.'],
          ['まだ tidak diikuti の駅.', 'まだ does not link with の駅.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V440',
    meaning: ['terakhir; penghabisan; akhir', 'last; final; end'],
    usage: [
      'Menyatakan bagian penutup atau urutan paling belakang (最後の日 = hari terakhir, 最後まで = sampai akhir, 最後に = akhirnya / sebagai penutup). Lawan katanya adalah 最初[さいしょ] (awal/pertama).',
      'Refers to the final item or closing part (最後の日 = the last day, 最後まで = until the end, 最後に = finally). Antonym is 最初[さいしょ] (beginning/first).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '最後[さいご]まで', translation: ['sampai akhir', 'until the very end'] },
        { ja: '旅行[りょこう]の最後[さいご]の日[ひ]', translation: ['hari terakhir liburan', 'the last day of the trip'] },
      ],
      kanjiLinks: [{ character: '後', meaning: ['belakang; akhir', 'after; behind'] }],
    },
    examples: [
      {
        context: ['Mengakhiri liburan', 'Last day of a trip'],
        ja: '旅行[りょこう]の最後[さいご]の日[ひ]に空港[くうこう]でお土産[みやげ]をたくさん買[か]いました。',
        translation: ['Di hari terakhir liburan saya membeli banyak oleh-oleh di bandara.', 'On the last day of the trip, I bought lots of souvenirs at the airport.'],
      },
      {
        context: ['Menyelesaikan bacaan', 'Finishing a book'],
        ja: '面白[おもしろ]い小説[しょうせつ]だったので、最後[さいご]まで一気[いっき]に読[よ]みました。',
        translation: ['Karena novelnya menarik, saya membacanya sekali duduk sampai akhir.', 'It was an engaging novel, so I read it straight through to the end.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 最後[さいご].', 'Choose the right meaning for 最後[さいご].'],
        '最後[さいご]',
        [
          ['terakhir; penghabisan', 'last; final; end'],
          ['berikutnya', 'next'],
          ['pertama-tama', 'first'],
          ['perlu', 'necessary'],
        ],
        0,
        [
          ['Benar! 最後[さいご] berarti terakhir atau penghabisan.', 'Correct! 最後[さいご] means last or end.'],
          ['Berikutnya adalah 次[つぎ].', 'Next is 次[つぎ].'],
          ['Pertama-tama adalah まず.', 'First is まず.'],
          ['Perlu adalah 必要[ひつよう].', 'Necessary is 必要[ひつよう].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat penutup urutan kegiatan berikut.', 'Complete the closing step of this sequence.'],
        'まずお寺[てら]を見[み]て、次[つぎ]に昼[ひる]ごはんを食[た]べて、（　　）に温泉[おんせん]へ入[はい]りました。',
        [
          ['最後[さいご]', '最後[さいご]'],
          ['次[つぎ]', '次[つぎ]'],
          ['まず', 'まず'],
          ['まだ', 'まだ'],
        ],
        0,
        [
          ['Tepat! Urutan lengkapnya adalah まず → 次に → 最後[さいご]に (terakhir).', 'Correct! The full sequence is まず → 次に → 最後[さいご]に (finally).'],
          ['次に sudah dipakai pada langkah kedua.', '次に was already used for the second step.'],
          ['まず dipakai di langkah pertama.', 'まず is for the first step.'],
          ['まだ berarti masih/belum.', 'まだ means still/not yet.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
];
