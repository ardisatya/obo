// JLPT N4 Unit 14 — Perjalanan dan transportasi (Travel, Transit & Movement)
// Single-source bilingual authored module (35 items: V456–V490).
import { bilingualQ } from '../bilingual-unit.mjs';

export default [
  {
    id: 'V456',
    meaning: ['keberangkatan; berangkat (perjalanan / kendaraan)', 'departure; to depart (trip / vehicle)'],
    usage: [
      'Menyatakan keberangkatan kendaraan (kereta, pesawat, bus) maupun rombongan perjalanan dari titik awal. Dapat ditambah する menjadi verba (八時に出発する = berangkat pukul 8).',
      'Refers to the departure of a vehicle or travelers from a starting point. Takes する as a verb (八時に出発する = to depart at 8:00).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '予定[よてい]どおりに出発[しゅっぱつ]する', translation: ['berangkat sesuai jadwal', 'to depart on schedule'] },
        { ja: '出発[しゅっぱつ]の時刻[じこく]を確認[かくにん]する', translation: ['memastikan waktu keberangkatan', 'to check the departure time'] },
      ],
      nuance: [
        {
          compareTerm: '出かける',
          compareReading: 'でかける',
          diff: [
            '出かける dipakai untuk pergi keluar rumah sehari-hari (belanja, bekerja, jalan-jalan singkat), sedangkan 出発[しゅっぱつ] menekankan dimulainya perjalanan, keberangkatan kereta/pesawat, atau tur dengan jadwal tertentu.',
            '出かける is used for everyday outings from home, whereas 出発[しゅっぱつ] emphasizes setting off on a scheduled trip or a train/flight departing.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '出', meaning: ['keluar', 'go out'] },
        { character: '発', meaning: ['berangkat; luncur', 'depart; emit'] },
      ],
    },
    examples: [
      {
        context: ['Di stasiun kereta', 'At the train station'],
        ja: '特急[とっきゅう]列車[れっしゃ]は九時[くじ]ちょうどに三番線[さんばんせん]から出発[しゅっぱつ]します。',
        translation: ['Kereta ekspres terbatas berangkat tepat pukul sembilan dari peron tiga.', 'The limited express train departs promptly at nine o’clock from platform three.'],
      },
      {
        context: ['Persiapan wisata', 'Trip preparation'],
        ja: '渋滞[じゅうたい]を避[さ]けるため、明日[あした]は朝[あさ]六時[ろくじ]に家[いえ]を出発[しゅっぱつ]する予定[よてい]です。',
        translation: ['Agar terhindar dari macet, besok kami berencana berangkat dari rumah pukul enam pagi.', 'To avoid traffic jams, we plan to leave home at six in the morning tomorrow.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 出発[しゅっぱつ].', 'Choose the correct reading for 出発[しゅっぱつ].'],
        '出発[しゅっぱつ]',
        [
          ['しゅっぱつ', 'しゅっぱつ'],
          ['しゅつはつ', 'しゅつはつ'],
          ['でぱつ', 'でぱつ'],
          ['しゅっぱち', 'しゅっぱち'],
        ],
        0,
        [
          ['Benar! 出発 mengalami asimilasi bunyi menjadi しゅっぱつ.', 'Correct! 出発 undergoes sound assimilation to しゅっぱつ.'],
          ['しゅつ + はつ berubah menjadi konsonan ganda + p: しゅっぱつ.', 'しゅつ + はつ assimilates to しゅっぱつ.'],
          ['Kata majemuk ini memakai bacaan on しゅっ・ぱつ, bukan で.', 'This compound uses on-readings, not kun-reading で.'],
          ['発 dibaca ぱつ, bukan ぱち.', '発 is read ぱつ, not ぱち.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Pesawat yang akan Anda naiki dijadwalkan lepas landas pukul 10.15. Lengkapi pengumumannya.', 'Your flight is scheduled to leave at 10:15. Complete the announcement.'],
        '福岡[ふくおか]行[ゆ]きの便[びん]は、十時[じゅうじ]十五分[じゅうごふん]に（　）いたします。',
        [
          ['出発[しゅっぱつ]', '出発[しゅっぱつ]'],
          ['到着[とうちゃく]', '到着[とうちゃく]'],
          ['観光[かんこう]', '観光[かんこう]'],
          ['改札[かいさつ]', '改札[かいさつ]'],
        ],
        0,
        [
          ['Benar! 出発いたします berarti akan berangkat (sopan/pengumuman).', 'Correct! 出発いたします means will depart (polite announcement).'],
          ['到着 berarti kedatangan, kebalikan dari keberangkatan.', '到着 means arrival, the opposite of departure.'],
          ['観光 berarti wisata, bukan jadwal lepas landas.', '観光 means sightseeing, not departing.'],
          ['改札 adalah gerbang tiket stasiun.', '改札 is a station ticket gate.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V457',
    meaning: ['kedatangan; tiba (di tujuan / bandara / stasiun)', 'arrival; to arrive (at a destination / station / airport)'],
    usage: [
      'Menyatakan kedatangan kendaraan, penumpang, atau paket kiriman di tujuan akhir. Memakai する sebagai verba dengan partikel に untuk tujuan (空港に到着する = tiba di bandara).',
      'Refers to the arrival of a vehicle, passenger, or shipment at its destination. Takes する with に for the destination (空港に到着する = arrive at the airport).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '空港[くうこう]に到着[とうちゃく]する', translation: ['tiba di bandara', 'to arrive at the airport'] },
        { ja: '到着[とうちゃく]が遅[おく]れる', translation: ['kedatangan terlambat', 'arrival is delayed'] },
      ],
      nuance: [
        {
          compareTerm: '着く',
          compareReading: 'つく',
          diff: [
            '着[つ]く lebih santai dan umum dipakai dalam percakapan sehari-hari (家に着いた = sudah sampai rumah), sedangkan 到着[とうちゃく] terdengar lebih resmi dan lazim pada jadwal transportasi, pengumuman, serta laporan pengiriman barang.',
            '着[つ]く is natural in everyday conversation (I got home), whereas 到着[とうちゃく] sounds more formal and is standard in timetables, travel announcements, and delivery notices.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '到', meaning: ['sampai', 'reach'] },
        { character: '着', meaning: ['tiba', 'arrive'] },
      ],
    },
    examples: [
      {
        context: ['Pengumuman bandara', 'Airport announcement'],
        ja: '大雨[おおあめ]の影響[えいきょう]で、飛行機[ひこうき]の到着[とうちゃく]が二十分[にじゅっぷん]ほど遅[おく]れています。',
        translation: ['Akibat hujan deras, kedatangan pesawat terlambat sekitar dua puluh menit.', 'Due to heavy rain, the flight’s arrival is delayed by about twenty minutes.'],
      },
      {
        context: ['Pesan kepada keluarga', 'Texting family'],
        ja: '夕方[ゆうがた]五時[ごじ]に無事[ぶじ]ホテルに到着[とうちゃく]しましたので、安心[あんしん]してください。',
        translation: ['Saya tiba di hotel dengan selamat pukul lima sore, jadi jangan khawatir.', 'I arrived safely at the hotel at five in the evening, so please don’t worry.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 到着[とうちゃく].', 'Choose the correct reading for 到着[とうちゃく].'],
        '到着[とうちゃく]',
        [
          ['とちゃく', 'とちゃく'],
          ['とうちゃく', 'とうちゃく'],
          ['とうじゃく', 'とうじゃく'],
          ['どうちゃく', 'どうちゃく'],
        ],
        1,
        [
          ['到 dibaca vokal panjang とう, bukan と.', '到 has a long vowel とう, not と.'],
          ['Benar! 到着 dibaca とうちゃく.', 'Correct! 到着 is read とうちゃく.'],
          ['着 dibaca ちゃく tanpa tenten.', '着 is unvoiced ちゃく.'],
          ['到 dibaca とう tanpa tenten.', '到 is unvoiced とう.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda menunggu paket dari toko daring sampai di rumah besok pagi. Lengkapi kalimatnya.', 'You expect an online package to reach your home tomorrow morning. Complete the sentence.'],
        '注文[ちゅうもん]した荷物[にもつ]は、明日[あした]の午前中[ごぜんちゅう]に（　）する予定[よてい]です。',
        [
          ['出発[しゅっぱつ]', '出発[しゅっぱつ]'],
          ['到着[とうちゃく]', '到着[とうちゃく]'],
          ['移動[いどう]', '移動[いどう]'],
          ['運賃[うんちん]', '運賃[うんちん]'],
        ],
        1,
        [
          ['出発 berarti berangkat dari pengirim.', '出発 means departing, not arriving.'],
          ['Benar! 到着する dipakai juga untuk paket yang tiba di alamat tujuan.', 'Correct! 到着する also applies to parcels arriving at their destination.'],
          ['移動 berarti berpindah tempat secara umum.', '移動 means moving between places, not arriving.'],
          ['運賃 adalah ongkos transportasi.', '運賃 means transport fare.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V458',
    meaning: ['perpindahan; berpindah tempat / lokasi', 'movement; transfer; to move from one place to another'],
    usage: [
      'Menyatakan perpindahan fisik orang, kendaraan, atau benda dari satu tempat ke tempat lain (電車で移動する = berpindah naik kereta, 席を移動する = pindah kursi). Memakai する sebagai verba.',
      'Describes moving people, vehicles, or objects from one location to another (電車で移動する = travel by train, 席を移動する = change seats). Takes する as a verb.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '徒歩[とほ]で移動[いどう]する', translation: ['berpindah dengan berjalan kaki', 'to move / travel on foot'] },
        { ja: '移動[いどう]時間[じかん]を短縮[たんしゅく]する', translation: ['mempersingkat waktu tempuh', 'to shorten travel time'] },
      ],
      kanjiLinks: [
        { character: '移', meaning: ['pindah', 'shift; move'] },
        { character: '動', meaning: ['gerak', 'move'] },
      ],
    },
    examples: [
      {
        context: ['Perjalanan dinas', 'Business trip'],
        ja: '東京[とうきょう]から大阪[おおさか]までの移動[いどう]は、新幹線[しんかんせん]を使[つか]うのが一番[いちばん]便利[べんり]です。',
        translation: ['Untuk berpindah dari Tokyo ke Osaka, naik Shinkansen adalah cara yang paling praktis.', 'Taking the Shinkansen is the most convenient way to travel between Tokyo and Osaka.'],
      },
      {
        context: ['Di ruang kelas', 'In the classroom'],
        ja: '次[つぎ]の授業[じゅぎょう]は音楽室[おんがくしつ]なので、教科書[きょうかしょ]を持[も]って移動[いどう]してください。',
        translation: ['Pelajaran berikutnya di ruang musik, jadi silakan pindah sambil membawa buku teks.', 'The next class is in the music room, so please bring your textbooks and move over there.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 移動[いどう].', 'Choose the correct reading for 移動[いどう].'],
        '移動[いどう]',
        [
          ['いど', 'いど'],
          ['いとう', 'いとう'],
          ['いどう', 'いどう'],
          ['うつどう', 'うつどう'],
        ],
        2,
        [
          ['動 memakai vokal panjang どう.', '動 has the long vowel どう.'],
          ['動 bersuara どう, bukan とう.', '動 is voiced どう, not とう.'],
          ['Benar! 移動 dibaca いどう.', 'Correct! 移動 is read いどう.'],
          ['Kata majemuk ini memakai bacaan on い・どう.', 'This compound uses the on-readings い and どう.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Karena angin terasa dingin di dekat jendela, Anda ingin pindah ke kursi bagian dalam. Lengkapi kalimatnya.', 'It is chilly by the window, so you want to move to an inner seat. Complete the sentence.'],
        '窓際[まどぎわ]は少[すこ]し寒[さむ]いので、あちらの席[せき]へ（　）してもいいですか。',
        [
          ['到着[とうちゃく]', '到着[とうちゃく]'],
          ['観光[かんこう]', '観光[かんこう]'],
          ['移動[いどう]', '移動[いどう]'],
          ['乗[の]り換[か]え', '乗[の]り換[か]え'],
        ],
        2,
        [
          ['到着 berarti tiba di tujuan perjalanan.', '到着 means arriving at a destination.'],
          ['観光 berarti berwisata.', '観光 means sightseeing.'],
          ['Benar! 席へ移動する berarti berpindah ke kursi lain.', 'Correct! 席へ移動する means to move to another seat.'],
          ['乗り換え dipakai khusus untuk ganti kendaraan/jalur transportasi.', '乗り換え is specifically for transferring vehicles or transit lines.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V459',
    meaning: ['transit; perpindahan jalur / kendaraan', 'transfer; changing trains or buses'],
    usage: [
      'Bentuk kata benda dari 乗[の]り換[か]える yang sangat sering muncul pada papan petunjuk stasiun (乗り換え案内 = panduan transit, 乗り換えなし = langsung tanpa transit).',
      'Noun form of 乗[の]り換[か]える, ubiquitous on station signs and transit apps (乗り換え案内 = transfer guide, 乗り換えなし = direct, no transfers).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '乗[の]り換[か]えなしで行[い]ける', translation: ['bisa pergi langsung tanpa transit', 'can get there directly without transferring'] },
        { ja: '乗[の]り換[か]え案内[あんない]を見[み]る', translation: ['melihat petunjuk transit', 'to check the transfer guide'] },
      ],
      kanjiLinks: [
        { character: '乗', meaning: ['naik (kendaraan)', 'ride'] },
        { character: '換', meaning: ['tukar; ganti', 'exchange; switch'] },
      ],
    },
    examples: [
      {
        context: ['Mencari rute kereta', 'Checking a train route'],
        ja: '新宿[しんじゅく]駅[えき]はとても広[ひろ]いので、乗[の]り換[か]えに十分[じゅっぷん]くらいかかります。',
        translation: ['Stasiun Shinjuku sangat luas, jadi transit di sana memakan waktu sekitar sepuluh menit.', 'Shinjuku Station is huge, so transferring there takes about ten minutes.'],
      },
      {
        context: ['Memilih tempat tinggal', 'Choosing an apartment'],
        ja: '会社[かいしゃ]まで乗[の]り換[か]えなしで通[かよ]える駅[えき]の近[ちか]くに住[す]みたいです。',
        translation: ['Saya ingin tinggal dekat stasiun yang bisa pulang-pergi ke kantor tanpa transit.', 'I want to live near a station with a direct commute to the office without any transfers.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 乗[の]り換[か]え.', 'Choose the correct reading for 乗[の]り換[か]え.'],
        '乗[の]り換[か]え',
        [
          ['のりかえ', 'のりかえ'],
          ['じょうかん', 'じょうかん'],
          ['のりかわ', 'のりかわ'],
          ['のりがえ', 'のりがえ'],
        ],
        0,
        [
          ['Benar! 乗り換え dibaca のりかえ (tanpa rendaku pada か).', 'Correct! 乗り換え is read のりかえ (no voicing on か).'],
          ['Kata ini memakai bacaan kun のり・かえ, bukan bacaan on.', 'This word uses kun-readings のり and かえ.'],
          ['換える menjadi かえ, bukan かわ.', '換える yields かえ, not かわ.'],
          ['かえ tidak berubah menjadi がえ.', 'かえ is not voiced to がえ here.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda menanyakan berapa kali harus pindah kereta untuk sampai ke bandara. Lengkapi kalimatnya.', 'You ask how many transfers are needed to reach the airport. Complete the sentence.'],
        'ここから空港[くうこう]まで、（　）は何回[なんかい]ありますか。',
        [
          ['乗[の]り換[か]え', '乗[の]り換[か]え'],
          ['停留所[ていりゅうじょ]', '停留所[ていりゅうじょ]'],
          ['乗車券[じょうしゃけん]', '乗車券[じょうしゃけん]'],
          ['路線図[ろせんず]', '路線図[ろせんず]'],
        ],
        0,
        [
          ['Benar! 乗り換えは何回ありますか berarti ada berapa kali transit.', 'Correct! 乗り換えは何回ありますか asks how many transfers there are.'],
          ['停留所 adalah halte bus.', '停留所 means bus stop.'],
          ['乗車券 adalah tiket penumpang.', '乗車券 means passenger ticket.'],
          ['路線図 adalah peta jalur.', '路線図 means route map.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V460',
    meaning: ['berganti kendaraan; pindah jalur kereta / bus', 'to transfer; to change trains / buses'],
    usage: [
      'Menyatakan tindakan turun dari satu kendaraan lalu naik kendaraan lain. Partikel に menandai jalur/kendaraan tujuan (地下鉄に乗り換える = pindah ke kereta bawah tanah), sedangkan で menandai stasiun tempat transit (渋谷で乗り換える = transit di Shibuya).',
      'Means getting off one vehicle and boarding another. Use に for the new line/vehicle (地下鉄に乗り換える = transfer to the subway) and で for the transfer station (渋谷で乗り換える = transfer at Shibuya).',
    ],
    guide: {
      pos: 'verb-2',
      transitivity: 'both',
      collocations: [
        { ja: '次[つぎ]の駅[えき]でバスに乗[の]り換[か]える', translation: ['berganti ke bus di stasiun berikutnya', 'to transfer to a bus at the next station'] },
        { ja: '地下鉄[ちかてつ]に乗[の]り換[か]える', translation: ['pindah ke kereta bawah tanah', 'to change to the subway'] },
      ],
      trap: {
        wrong: ['京都[きょうと]に新幹線[しんかんせん]に乗[の]り換[か]えます', '京都[きょうと]に新幹線[しんかんせん]に乗[の]り換[か]えます'],
        right: ['京都[きょうと]で新幹線[しんかんせん]に乗[の]り換[か]えます', '京都[きょうと]で新幹線[しんかんせん]に乗[の]り換[か]えます'],
        note: [
          'Tempat terjadinya aksi transit memakai partikel で (京都で), sedangkan kendaraan tujuan memakai に (新幹線に).',
          'Use で for the station where you transfer (京都で) and に for the train/bus you switch onto (新幹線に).',
        ],
      },
      kanjiLinks: [
        { character: '乗', meaning: ['naik', 'ride'] },
        { character: '換', meaning: ['ganti', 'change'] },
      ],
    },
    examples: [
      {
        context: ['Memberi petunjuk jalan', 'Giving transit directions'],
        ja: 'この電車[でんしゃ]に乗[の]って、東京[とうきょう]駅[えき]で山手線[やまのてせん]に乗[の]り換[か]えてください。',
        translation: ['Naik kereta ini, lalu pindah ke Jalur Yamanote di Stasiun Tokyo.', 'Take this train and transfer to the Yamanote Line at Tokyo Station.'],
      },
      {
        context: ['Pulang dari bandara', 'Returning from the airport'],
        ja: '駅[えき]に着[つ]いたら、自宅[じたく]の近[ちか]くまで行[い]くバスに乗[の]り換[か]えるつもりです。',
        translation: ['Setelah tiba di stasiun, saya berencana berganti ke bus yang menuju dekat rumah.', 'Once I get to the station, I plan to switch to a bus going near my house.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bentuk sopan yang tepat untuk 乗[の]り換[か]える.', 'Choose the correct polite form of 乗[の]り換[か]える.'],
        '乗[の]り換[か]える（ます形[けい]）',
        [
          ['乗[の]り換[か]えます', '乗[の]り換[か]えます'],
          ['乗[の]り換[か]えります', '乗[の]り換[か]えります'],
          ['乗[の]り換[か]います', '乗[の]り換[か]います'],
          ['乗[の]り換[か]わります', '乗[の]り換[か]わります'],
        ],
        0,
        [
          ['Benar! 乗り換える adalah verba Gol. 2 (一段), sehingga る langsung diganti ます.', 'Correct! 乗り換える is a Group 2 (Ichidan) verb, so drop る and add ます.'],
          ['Verba ini bukan Gol. 1, sehingga tidak menjadi えります.', 'This is not a Group 1 verb, so it does not become えります.'],
          ['Bentuk dasarnya 換える (かえ), bukan 買う (かい).', 'The stem is かえ, not かい.'],
          ['乗り換わる tidak dipakai untuk penumpang yang transit.', '乗り換わる is not used for passengers transferring.'],
        ],
        { skill: 'form' },
      ),
      bilingualQ(
        ['Untuk mencapai museum, Anda harus berpindah dari kereta ke bus di stasiun besar. Lengkapi kalimatnya.', 'To reach the museum, you need to switch from the train to a bus at the main station. Complete the sentence.'],
        '美術館[びじゅつかん]へ行[い]くには、大宮[おおみや]駅[えき]でバスに（　）必要[ひつよう]があります。',
        [
          ['乗[の]り換[か]える', '乗[の]り換[か]える'],
          ['乗[の]り遅[おく]れる', '乗[の]り遅[おく]れる'],
          ['通[とお]す', '通[とお]す'],
          ['訪[おとず]れる', '訪[おとず]れる'],
        ],
        0,
        [
          ['Benar! バスに乗り換える berarti berganti kendaraan ke bus.', 'Correct! バスに乗り換える means to transfer to a bus.'],
          ['乗り遅れる berarti ketinggalan kendaraan.', '乗り遅れる means to miss a bus or train.'],
          ['通す berarti mempersilakan lewat.', '通す means to let pass through.'],
          ['訪れる berarti mengunjungi suatu tempat.', '訪れる means to visit a place.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V461',
    meaning: ['ketinggalan (kereta / bus / pesawat)', 'to miss (a train / bus / flight)'],
    usage: [
      'Menyatakan terlambat sehingga gagal menaiki kendaraan yang dijadwalkan. Selalu memakai partikel に untuk kendaraan yang terlewat (最終電車に乗り遅れる = ketinggalan kereta terakhir).',
      'Means failing to board a scheduled train, bus, or flight because you were late. Always takes に for the missed vehicle (最終電車に乗り遅れる = miss the last train).',
    ],
    guide: {
      pos: 'verb-2',
      transitivity: 'intransitive',
      collocations: [
        { ja: '最終[さいしゅう]電車[でんしゃ]に乗[の]り遅[おく]れる', translation: ['ketinggalan kereta terakhir', 'to miss the last train'] },
        { ja: '飛行機[ひこうき]に乗[の]り遅[おく]れないようにする', translation: ['berusaha agar tidak ketinggalan pesawat', 'to make sure not to miss the flight'] },
      ],
      trap: {
        wrong: ['朝[あさ]のバスを乗[の]り遅[おく]れました', '朝[あさ]のバスを乗[の]り遅[おく]れました'],
        right: ['朝[あさ]のバスに乗[の]り遅[おく]れました', '朝[あさ]のバスに乗[の]り遅[おく]れました'],
        note: [
          '乗り遅れる adalah verba intransitif sehingga kendaraannya ditandai dengan partikel に, BUKAN を.',
          '乗り遅れる is intransitive, so the missed vehicle takes the particle に, NOT を.',
        ],
      },
      kanjiLinks: [
        { character: '乗', meaning: ['naik', 'ride'] },
        { character: '遅', meaning: ['terlambat', 'late'] },
      ],
    },
    examples: [
      {
        context: ['Terlambat di pagi hari', 'Running late in the morning'],
        ja: '寝坊[ねぼう]してしまい、いつもの通勤[つうきん]電車[でんしゃ]に乗[の]り遅[おく]れてしまいました。',
        translation: ['Saya kesiangan dan akhirnya ketinggalan kereta komuter yang biasa saya naiki.', 'I overslept and ended up missing my usual commuter train.'],
      },
      {
        context: ['Menuju bandara', 'Heading to the airport'],
        ja: '飛行機[ひこうき]に乗[の]り遅[おく]れないよう、二時間[にじかん]前[まえ]には空港[くうこう]に着[つ]くつもりです。',
        translation: ['Supaya tidak ketinggalan pesawat, saya berencana tiba di bandara dua jam sebelumnya.', 'So I don’t miss my flight, I plan to arrive at the airport two hours ahead.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 乗[の]り遅[おく]れる.', 'Choose the correct reading for 乗[の]り遅[おく]れる.'],
        '乗[の]り遅[おく]れる',
        [
          ['のりおそい', 'のりおそい'],
          ['のりおくれる', 'のりおくれる'],
          ['のりちれる', 'のりちれる'],
          ['じょうちれる', 'じょうちれる'],
        ],
        1,
        [
          ['おそい adalah kata sifat 遅い, sedangkan verba majemuk ini memakai 遅れる (おくれる).', 'おそい is the adjective 遅い; this compound verb uses 遅れる (おくれる).'],
          ['Benar! 乗り遅れる dibaca のりおくれる.', 'Correct! 乗り遅れる is read のりおくれる.'],
          ['ち adalah bacaan on 遅, tidak dipakai di verba ini.', 'ち is the on-reading, not used in this verb.'],
          ['Kedua kanji memakai bacaan kun のり dan おく.', 'Both kanji use kun-readings のり and おく.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Karena antrean loket terlalu panjang, Anda tidak sempat naik bus pukul tiga. Lengkapi kalimatnya.', 'Because the ticket line was too long, you missed the three o’clock bus. Complete the sentence.'],
        '切符[きっぷ]を買[か]うのに時間[じかん]がかかり、三時[さんじ]のバスに（　）しまいました。',
        [
          ['乗[の]り遅[おく]れて', '乗[の]り遅[おく]れて'],
          ['乗[の]り換[か]えて', '乗[の]り換[か]えて'],
          ['向[む]かって', '向[む]かって'],
          ['戻[もど]って', '戻[もど]って'],
        ],
        0,
        [
          ['Benar! バスに乗り遅れてしまいました berarti jadi ketinggalan bus.', 'Correct! バスに乗り遅れてしまいました means ended up missing the bus.'],
          ['乗り換えて berarti berganti kendaraan.', '乗り換えて means transferring vehicles.'],
          ['向かって berarti menuju ke suatu arah.', '向かって means heading toward.'],
          ['戻って berarti kembali ke tempat asal.', '戻って means returning.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V462',
    meaning: ['halte (bus / trem)', 'bus stop; tram stop'],
    usage: [
      'Menyebut tempat perhentian bus atau trem (バス停留所). Dalam percakapan sehari-hari sering disingkat バス停[てい], sedangkan 停留所[ていりゅうじょ] lebih umum dalam pengumuman resmi dan peta.',
      'Refers to a bus or tram stop. Everyday speech often shortens it to バス停[てい], while 停留所[ていりゅうじょ] is standard in formal announcements, signs, and maps.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '次[つぎ]の停留所[ていりゅうじょ]で降[お]りる', translation: ['turun di halte berikutnya', 'to get off at the next stop'] },
        { ja: 'バス停留所[ていりゅうじょ]の前[まえ]で待[ま]つ', translation: ['menunggu di depan halte bus', 'to wait in front of the bus stop'] },
      ],
      kanjiLinks: [
        { character: '停', meaning: ['berhenti', 'halt; stop'] },
        { character: '留', meaning: ['singgah; tahan', 'stay; detain'] },
        { character: '所', meaning: ['tempat', 'place'] },
      ],
    },
    examples: [
      {
        context: ['Pengumuman di dalam bus', 'Bus announcement'],
        ja: '次[つぎ]の停留所[ていりゅうじょ]は市民[しみん]病院[びょういん]前[まえ]です。お降[お]りの方[かた]はボタンを押[お]してください。',
        translation: ['Halte berikutnya adalah Depan RS Umum Kota. Penumpang yang hendak turun harap menekan tombol.', 'The next stop is City Hospital Front. Passengers getting off, please press the button.'],
      },
      {
        context: ['Menunggu bus pagi', 'Waiting for the morning bus'],
        ja: '雨[あめ]の日[ひ]は、停留所[ていりゅうじょ]に長[なが]い列[れつ]ができることが多[おお]いです。',
        translation: ['Pada hari hujan, sering terbentuk antrean panjang di halte.', 'On rainy days, a long line often forms at the bus stop.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 停留所[ていりゅうじょ].', 'Choose the correct reading for 停留所[ていりゅうじょ].'],
        '停留所[ていりゅうじょ]',
        [
          ['ていりゅうしょ', 'ていりゅうしょ'],
          ['ていりゅうじょ', 'ていりゅうじょ'],
          ['ていりゅじょ', 'ていりゅじょ'],
          ['とめりゅうじょ', 'とめりゅうじょ'],
        ],
        1,
        [
          ['所 di sini bersuara じょ, bukan しょ.', '所 is voiced じょ here, not しょ.'],
          ['Benar! 停留所 dibaca ていりゅうじょ.', 'Correct! 停留所 is read ていりゅうじょ.'],
          ['留 dibaca vokal panjang りゅう.', '留 has a long vowel りゅう.'],
          ['停 memakai bacaan on てい.', '停 uses the on-reading てい.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda memberi tahu teman bahwa rumah Anda hanya berjarak dua menit jalan kaki dari halte bus. Lengkapi kalimatnya.', 'You tell a friend your house is a two-minute walk from the bus stop. Complete the sentence.'],
        '私[わたし]の家[いえ]は、バスの（　）から歩[ある]いて二分[にふん]のところにあります。',
        [
          ['停留所[ていりゅうじょ]', '停留所[ていりゅうじょ]'],
          ['改札[かいさつ]', '改札[かいさつ]'],
          ['港[みなと]', '港[みなと]'],
          ['車掌[しゃしょう]', '車掌[しゃしょう]'],
        ],
        0,
        [
          ['Benar! バスの停留所 berarti halte bus.', 'Correct! バスの停留所 means bus stop.'],
          ['改札 adalah gerbang tiket stasiun kereta.', '改札 is a train station ticket gate.'],
          ['港 adalah pelabuhan kapal.', '港 means port / harbor.'],
          ['車掌 adalah kondektur kereta.', '車掌 means train conductor.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V463',
    meaning: ['gerbang tiket stasiun; pemeriksaan tiket', 'ticket gate; ticket barrier'],
    usage: [
      'Menyebut pintu masuk/keluar stasiun tempat penumpang menempelkan kartu IC atau memasukkan tiket (改札を通る = melewati gerbang tiket, 改札を出る = keluar gerbang tiket). Sering juga disebut 改札口[かいさつぐち].',
      'Refers to the station ticket gate where passengers tap an IC card or insert a ticket (改札を通る = pass through the ticket gate, 改札を出る = exit the gate). Also called 改札口[かいさつぐち].',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '改札[かいさつ]を通[とお]る', translation: ['melewati gerbang tiket', 'to pass through the ticket gate'] },
        { ja: '北口[きたぐち]の改札[かいさつ]の前[まえ]で待[ま]ち合[あ]わせる', translation: ['bertemu di depan gerbang tiket pintu utara', 'to meet in front of the north ticket gate'] },
      ],
      kanjiLinks: [
        { character: '改', meaning: ['periksa; ubah', 'inspect; reform'] },
        { character: '札', meaning: ['tiket; kartu', 'ticket; tag'] },
      ],
    },
    examples: [
      {
        context: ['Janji bertemu di stasiun', 'Meeting up at a station'],
        ja: '駅[えき]に着[つ]いたら、中央[ちゅうおう]の改札[かいさつ]を出[で]たところで待[ま]っていますね。',
        translation: ['Kalau sudah sampai stasiun, saya akan menunggu tepat di luar gerbang tiket tengah ya.', 'Once you reach the station, I’ll wait right outside the central ticket gate.'],
      },
      {
        context: ['Menggunakan kartu IC', 'Using an IC card'],
        ja: 'ICカードの残高[ざんだか]が足[た]りなくて、改札[かいさつ]が閉[し]まってしまいました。',
        translation: ['Karena saldo kartu IC tidak cukup, pintu gerbang tiket jadi tertutup.', 'My IC card balance was too low, so the ticket gate closed on me.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 改札[かいさつ].', 'Choose the correct reading for 改札[かいさつ].'],
        '改札[かいさつ]',
        [
          ['かいさつ', 'かいさつ'],
          ['かいざつ', 'かいざつ'],
          ['あらためさつ', 'あらためさつ'],
          ['がいさつ', 'がいさつ'],
        ],
        0,
        [
          ['Benar! 改札 dibaca かいさつ (tanpa tenten pada kedua kanji).', 'Correct! 改札 is read かいさつ (both kanji unvoiced).'],
          ['札 dibaca さつ tanpa tenten.', '札 is unvoiced さつ.'],
          ['Kata ini memakai bacaan on かい・さつ.', 'This compound uses the on-readings かい and さつ.'],
          ['改 dibaca かい tanpa tenten.', '改 is unvoiced かい.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda mengingatkan teman agar tidak membuang tiket sebelum keluar dari area pemeriksaan tiket stasiun. Lengkapi kalimatnya.', 'You remind a friend not to lose their ticket before exiting the station gate. Complete the sentence.'],
        '（　）を出[で]るまで、切符[きっぷ]をなくさないように持[も]っていてください。',
        [
          ['改札[かいさつ]', '改札[かいさつ]'],
          ['道路[どうろ]', '道路[どうろ]'],
          ['景色[けしき]', '景色[けしき]'],
          ['経路[けいろ]', '経路[けいろ]'],
        ],
        0,
        [
          ['Benar! 改札を出る berarti keluar melewati gerbang tiket stasiun.', 'Correct! 改札を出る means to exit the ticket gate.'],
          ['道路 adalah jalan raya.', '道路 means road / street.'],
          ['景色 berarti pemandangan.', '景色 means scenery.'],
          ['経路 berarti rute perjalanan.', '経路 means route / path.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V464',
    meaning: ['tiket penumpang; karcis naik kereta / bus', 'passenger ticket; base fare ticket'],
    usage: [
      'Istilah resmi untuk karcis dasar guna menaiki kereta atau bus (lebih formal dibanding 切符[きっぷ]). Pada Shinkansen dan kereta ekspres terbatas (特急), penumpang memerlukan 乗車券[じょうしゃけん] (tiket dasar) PLUS 特急券[とっきゅうけん] (tiket ekspres).',
      'Formal term for a passenger/base fare ticket (more formal than 切符[きっぷ]). On Shinkansen and limited express trains, you need both a 乗車券[じょうしゃけん] (base fare ticket) and a 特急券[とっきゅうけん] (express ticket).',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: '乗車券[じょうしゃけん]を券売機[けんばいき]で買[か]う', translation: ['membeli tiket penumpang di mesin tiket', 'to buy a passenger ticket at a ticket machine'] },
        { ja: '乗車券[じょうしゃけん]と特急券[とっきゅうけん]', translation: ['tiket dasar dan tiket ekspres terbatas', 'base fare ticket and limited express ticket'] },
      ],
      nuance: [
        {
          compareTerm: '切符',
          compareReading: 'きっぷ',
          diff: [
            '切符[きっぷ] dipakai luas dalam percakapan sehari-hari untuk berbagai tiket kertas, sedangkan 乗車券[じょうしゃけん] adalah istilah resmi di mesin tiket/pengumuman yang khusus menunjuk tiket tarif dasar perjalanan.',
            '切符[きっぷ] is the everyday word for paper tickets, while 乗車券[じょうしゃけん] is the official term on vending machines and announcements specifically meaning the base fare ticket.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '乗', meaning: ['naik', 'ride'] },
        { character: '車', meaning: ['kendaraan', 'vehicle'] },
        { character: '券', meaning: ['tiket; kupon', 'ticket; voucher'] },
      ],
    },
    examples: [
      {
        context: ['Di dalam kereta', 'On the train'],
        ja: '車掌[しゃしょう]が回[まわ]ってきたら、乗車券[じょうしゃけん]を見[み]せることになっています。',
        translation: ['Ketika kondektur berkeliling, penumpang diminta menunjukkan tiket perjalanan.', 'When the conductor comes around, passengers are expected to show their tickets.'],
      },
      {
        context: ['Membeli tiket Shinkansen', 'Buying Shinkansen tickets'],
        ja: '新幹線[しんかんせん]に乗[の]るには、乗車券[じょうしゃけん]のほかに特急券[とっきゅうけん]も必要[ひつよう]です。',
        translation: ['Untuk naik Shinkansen, selain tiket dasar diperlukan juga tiket ekspres terbatas.', 'To ride the Shinkansen, you need a limited express ticket in addition to a base fare ticket.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 乗車券[じょうしゃけん].', 'Choose the correct reading for 乗車券[じょうしゃけん].'],
        '乗車券[じょうしゃけん]',
        [
          ['じょしゃけん', 'じょしゃけん'],
          ['じょうしゃけん', 'じょうしゃけん'],
          ['のるしゃけん', 'のるしゃけん'],
          ['じょうしゃげん', 'じょうしゃげん'],
        ],
        1,
        [
          ['乗 memakai vokal panjang じょう.', '乗 has a long vowel じょう.'],
          ['Benar! 乗車券 dibaca じょうしゃけん.', 'Correct! 乗車券 is read じょうしゃけん.'],
          ['Kata ini memakai bacaan on penuh じょう・しゃ・けん.', 'This compound uses all on-readings: じょう・しゃ・けん.'],
          ['券 dibaca けん tanpa tenten.', '券 is unvoiced けん.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Petugas loket menjelaskan bahwa tiket kereta ini berlaku selama dua hari. Lengkapi kalimatnya.', 'The clerk explains that this train fare ticket is valid for two days. Complete the sentence.'],
        'こちらの（　）は、発売[はつばい]日[び]から二日間[ふつかかん]有効[ゆうこう]です。',
        [
          ['乗車券[じょうしゃけん]', '乗車券[じょうしゃけん]'],
          ['運転免許[うんてんめんきょ]', '運転免許[うんてんめんきょ]'],
          ['路線図[ろせんず]', '路線図[ろせんず]'],
          ['交通[こうつう]', '交通[こうつう]'],
        ],
        0,
        [
          ['Benar! 乗車券 adalah tiket penumpang kereta/bus.', 'Correct! 乗車券 is a passenger fare ticket.'],
          ['運転免許 adalah surat izin mengemudi (SIM).', '運転免許 is a driver’s license.'],
          ['路線図 adalah peta jalur.', '路線図 is a route map.'],
          ['交通 berarti lalu lintas/transportasi.', '交通 means traffic / transportation.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V465',
    meaning: ['tiket sekali jalan', 'one-way ticket'],
    usage: [
      'Menyebut tiket yang hanya berlaku untuk satu arah perjalanan (berangkat saja, tanpa pulang). Lawan katanya adalah 往復券[おうふくけん] / 往復切符[おうふくきっぷ] (tiket pulang-pergi).',
      'A ticket valid for a single direction only. Its antonym is 往復券[おうふくけん] / 往復切符[おうふくきっぷ] (round-trip ticket).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '片道切符[かたみちきっぷ]を二枚[にまい]買[か]う', translation: ['membeli dua lembar tiket sekali jalan', 'to buy two one-way tickets'] },
        { ja: '片道切符[かたみちきっぷ]の料金[りょうきん]', translation: ['tarif tiket sekali jalan', 'the price of a one-way ticket'] },
      ],
      kanjiLinks: [
        { character: '片', meaning: ['satu sisi; sebelah', 'one-sided'] },
        { character: '道', meaning: ['jalan; arah', 'way; road'] },
        { character: '切', meaning: ['potong', 'cut'] },
        { character: '符', meaning: ['tanda; tiket', 'token; ticket'] },
      ],
    },
    examples: [
      {
        context: ['Di loket tiket', 'At the ticket counter'],
        ja: '帰[かえ]りは友達[ともだち]の車[くるま]に乗[の]せてもらうので、片道切符[かたみちきっぷ]だけ買[か]いました。',
        translation: ['Karena saat pulang akan menumpang mobil teman, saya hanya membeli tiket sekali jalan.', 'A friend is giving me a ride back, so I only bought a one-way ticket.'],
      },
      {
        context: ['Memesan tiket kapal', 'Booking a ferry ticket'],
        ja: '島[しま]で何日[なんにち]泊[と]まるか決[き]めていないため、まず片道切符[かたみちきっぷ]を予約[よやく]しました。',
        translation: ['Karena belum menentukan berapa malam menginap di pulau, saya memesan tiket sekali jalan dulu.', 'Since I haven’t decided how many nights to stay on the island, I booked a one-way ticket first.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 片道切符[かたみちきっぷ].', 'Choose the correct reading for 片道切符[かたみちきっぷ].'],
        '片道切符[かたみちきっぷ]',
        [
          ['かたみちきっぷ', 'かたみちきっぷ'],
          ['かたどうきっぷ', 'かたどうきっぷ'],
          ['へんみちきっぷ', 'へんみちきっぷ'],
          ['かたみちきりふ', 'かたみちきりふ'],
        ],
        0,
        [
          ['Benar! 片道 (かたみち) + 切符 (きっぷ) = かたみちきっぷ.', 'Correct! 片道 (かたみち) + 切符 (きっぷ) = かたみちきっぷ.'],
          ['道 di sini dibaca みち, bukan どう.', '道 is read みち here, not どう.'],
          ['片 dibaca かた (kun), bukan へん.', '片 takes the kun-reading かた, not へん.'],
          ['切符 selalu dibaca きっぷ.', '切符 is always read きっぷ.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda akan pulang lewat jalur berbeda dari saat berangkat, jadi hanya membeli tiket satu arah. Lengkapi kalimatnya.', 'You are returning by a different route, so you only buy a single-direction ticket. Complete the sentence.'],
        '帰[かえ]りは別[べつ]の路線[ろせん]を使[つか]う予定[よてい]なので、京都[きょうと]までの（　）を買[か]いました。',
        [
          ['片道切符[かたみちきっぷ]', '片道切符[かたみちきっぷ]'],
          ['往復券[おうふくけん]', '往復券[おうふくけん]'],
          ['停留所[ていりゅうじょ]', '停留所[ていりゅうじょ]'],
          ['航空機[こうくうき]', '航空機[こうくうき]'],
        ],
        0,
        [
          ['Benar! 片道切符 adalah tiket sekali jalan untuk satu arah saja.', 'Correct! 片道切符 is a one-way ticket for a single direction.'],
          ['往復券 adalah tiket pulang-pergi.', '往復券 is a round-trip ticket.'],
          ['停留所 adalah halte bus.', '停留所 means bus stop.'],
          ['航空機 adalah pesawat udara.', '航空機 means aircraft.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V466',
    meaning: ['tiket pulang-pergi', 'round-trip ticket; return ticket'],
    usage: [
      'Menyebut tiket yang mencakup perjalanan pergi sekaligus pulang pada rute yang sama. Sering memberikan potongan harga dibandingkan membeli dua tiket sekali jalan (片道切符[かたみちきっぷ]).',
      'A ticket covering both the outbound and return journeys on the same route, often slightly cheaper than buying two one-way tickets.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '往復券[おうふくけん]のほうが安[やす]い', translation: ['tiket pulang-pergi lebih murah', 'a round-trip ticket is cheaper'] },
        { ja: '窓口[まどぐち]で往復券[おうふくけん]を買[か]う', translation: ['membeli tiket pulang-pergi di loket', 'to buy a round-trip ticket at the counter'] },
      ],
      kanjiLinks: [
        { character: '往', meaning: ['pergi', 'go; outbound'] },
        { character: '復', meaning: ['kembali', 'return'] },
        { character: '券', meaning: ['tiket', 'ticket'] },
      ],
    },
    examples: [
      {
        context: ['Membeli tiket bus wisata', 'Buying sightseeing bus tickets'],
        ja: '往復券[おうふくけん]を買[か]うと、片道[かたみち]ずつ買[か]うより二百円[にひゃくえん]ほどお得[とく]になります。',
        translation: ['Jika membeli tiket pulang-pergi, harganya lebih hemat sekitar dua ratus yen daripada beli sekali jalan dua kali.', 'Buying a round-trip ticket saves about two hundred yen compared to buying two one-way tickets.'],
      },
      {
        context: ['Menuju pelabuhan feri', 'At a ferry terminal'],
        ja: '当日[とうじつ]中[じゅう]に戻[もど]るつもりなので、フェリーの往復券[おうふくけん]を申[もう]し込[こ]みました。',
        translation: ['Karena berencana pulang di hari yang sama, saya memesan tiket pulang-pergi kapal feri.', 'Since I plan to return the same day, I booked a round-trip ferry ticket.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 往復券[おうふくけん].', 'Choose the correct reading for 往復券[おうふくけん].'],
        '往復券[おうふくけん]',
        [
          ['おふくけん', 'おふくけん'],
          ['おうふくけん', 'おうふくけん'],
          ['おうぶくけん', 'おうぶくけん'],
          ['おうふっけん', 'おうふっけん'],
        ],
        1,
        [
          ['往 dibaca vokal panjang おう.', '往 has the long vowel おう.'],
          ['Benar! 往復券 dibaca おうふくけん.', 'Correct! 往復券 is read おうふくけん.'],
          ['復 dibaca ふく tanpa tenten.', '復 is unvoiced ふく.'],
          ['ふく tidak disingkat menjadi ふっ di sini.', 'ふく is not contracted to ふっ here.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda berangkat pagi dan kembali sore lewat jalur yang sama sehingga membeli tiket pergi-pulang sekaligus. Lengkapi kalimatnya.', 'You leave in the morning and return by the same line that evening, so you buy a return ticket. Complete the sentence.'],
        '同[おな]じ日[ひ]に帰[かえ]ってくるので、空港[くうこう]バスの（　）を買[か]っておきました。',
        [
          ['片道切符[かたみちきっぷ]', '片道切符[かたみちきっぷ]'],
          ['往復券[おうふくけん]', '往復券[おうふくけん]'],
          ['運賃[うんちん]', '運賃[うんちん]'],
          ['運転免許[うんてんめんきょ]', '運転免許[うんてんめんきょ]'],
        ],
        1,
        [
          ['片道切符 hanya berlaku untuk satu arah.', '片道切符 is only for one direction.'],
          ['Benar! 往復券 mencakup perjalanan berangkat dan pulang sekaligus.', 'Correct! 往復券 covers both outbound and return trips.'],
          ['運賃 adalah ongkos/tarif perjalanan, bukan tiket fisik.', '運賃 is the fare amount, not the round-trip ticket itself.'],
          ['運転免許 adalah surat izin mengemudi.', '運転免許 is a driver’s license.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V467',
    meaning: ['ongkos perjalanan; tarif angkutan / pengiriman', 'fare; freight charge'],
    usage: [
      'Menyebut biaya atau ongkos untuk mengangkut penumpang maupun barang dengan kereta, bus, taksi, kapal, atau pesawat (運賃表 = daftar tarif, 運賃を払う = membayar ongkos).',
      'Refers specifically to transport fares for passengers or freight charges for shipping goods by train, bus, taxi, ship, or plane.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: 'バスを降[お]りる時[とき]に運賃[うんちん]を払[はら]う', translation: ['membayar ongkos saat turun bus', 'to pay the fare when getting off the bus'] },
        { ja: '運賃[うんちん]表[ひょう]で金額[きんがく]を確[たし]かめる', translation: ['memastikan nominal pada daftar tarif', 'to check the amount on the fare chart'] },
      ],
      nuance: [
        {
          compareTerm: '料金',
          compareReading: 'りょうきん',
          diff: [
            '運賃[うんちん] khusus untuk ongkos transportasi penumpang/barang (kereta, bus, ongkir), sedangkan 料金[りょうきん] lebih luas untuk berbagai biaya layanan (listrik, telepon, tiket masuk museum, biaya tambahan kursi khusus).',
            '運賃[うんちん] is specifically for passenger or freight transport fares, whereas 料金[りょうきん] covers general service charges (utilities, admission fees, express seat surcharges).',
          ],
        },
      ],
      kanjiLinks: [
        { character: '運', meaning: ['angkut; bawa', 'carry; transport'] },
        { character: '賃', meaning: ['biaya; upah', 'fare; wage'] },
      ],
    },
    examples: [
      {
        context: ['Naik bus kota', 'Riding a local bus'],
        ja: 'このバスは後[あと]払[ばら]いなので、降[お]りる時[とき]に運賃[うんちん]箱[ばこ]へお金[かね]を入[い]れます。',
        translation: ['Bus ini sistem bayar di akhir, jadi masukkan uang ke kotak ongkos saat turun.', 'This bus is pay-on-exit, so you put your fare into the fare box when getting off.'],
      },
      {
        context: ['Berita kenaikan tarif', 'News on fare revision'],
        ja: '来月[らいげつ]から私鉄[してつ]の運賃[うんちん]が少[すこ]し値上[ねあ]がりするそうです。',
        translation: ['Kabarnya mulai bulan depan tarif kereta swasta akan naik sedikit.', 'I heard private railway fares will go up slightly starting next month.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 運賃[うんちん].', 'Choose the correct reading for 運賃[うんちん].'],
        '運賃[うんちん]',
        [
          ['うんちん', 'うんちん'],
          ['うんじん', 'うんじん'],
          ['はこちん', 'はこちん'],
          ['うんせん', 'うんせん'],
        ],
        0,
        [
          ['Benar! 運賃 dibaca うんちん (tanpa tenten pada ちん).', 'Correct! 運賃 is read うんちん (unvoiced ちん).'],
          ['賃 dibaca ちん tanpa tenten.', '賃 is unvoiced ちん.'],
          ['運 memakai bacaan on うん, bukan はこ.', '運 uses the on-reading うん, not はこ.'],
          ['賃 dibaca ちん, bukan せん.', '賃 is read ちん, not せん.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Di atas mesin tiket terdapat papan yang menampilkan besaran ongkos ke tiap stasiun. Lengkapi kalimatnya.', 'Above the ticket machine is a chart showing the fare to each station. Complete the sentence.'],
        '券売機[けんばいき]の上[うえ]にある（　）表[ひょう]を見[み]て、目的地[もくてきち]までの金額[きんがく]を調[しら]べました。',
        [
          ['運賃[うんちん]', '運賃[うんちん]'],
          ['交通[こうつう]', '交通[こうつう]'],
          ['観光[かんこう]', '観光[かんこう]'],
          ['移動[いどう]', '移動[いどう]'],
        ],
        0,
        [
          ['Benar! 運賃表 adalah papan daftar tarif/ongkos perjalanan.', 'Correct! 運賃表 means fare chart.'],
          ['交通 berarti lalu lintas/transportasi.', '交通 means traffic / transport.'],
          ['観光 berarti wisata.', '観光 means sightseeing.'],
          ['移動 berarti perpindahan.', '移動 means movement / travel.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V468',
    meaning: ['kereta ekspres terbatas (singkatan 特別急行)', 'limited express train'],
    usage: [
      'Singkatan dari 特別急行[とくべつきゅうこう], kereta jarak menengah-jauh yang hanya berhenti di stasiun-stasiun utama. Pada jalur JR, naik 特急[とっきゅう] memerlukan tiket tambahan 特急券[とっきゅうけん] di luar tiket dasar.',
      'Short for 特別急行[とくべつきゅうこう], a fast train stopping only at major stations. On JR lines, riding a 特急[とっきゅう] requires a limited express surcharge ticket (特急券) in addition to the base fare.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '特急[とっきゅう]の指定席[していせき]を予約[よやく]する', translation: ['memesan kursi bernomor kereta ekspres terbatas', 'to reserve a seat on a limited express train'] },
        { ja: '特急[とっきゅう]券[けん]を買[か]う', translation: ['membeli tiket tambahan ekspres terbatas', 'to buy a limited express ticket'] },
      ],
      trap: {
        wrong: ['JRの特急[とっきゅう]は普通[ふつう]の乗車券[じょうしゃけん]だけで乗[の]れます', 'JRの特急[とっきゅう]は普通[ふつう]の乗車券[じょうしゃけん]だけで乗[の]れます'],
        right: ['JRの特急[とっきゅう]には乗車券[じょうしゃけん]と特急券[とっきゅうけん]が必要[ひつよう]です', 'JRの特急[とっきゅう]には乗車券[じょうしゃけん]と特急券[とっきゅうけん]が必要[ひつよう]です'],
        note: [
          'Berbeda dari 快速[かいそく], kereta 特急[とっきゅう] JR mewajibkan pembelian 特急券[とっきゅうけん] (tiket ekspres tambahan) selain tiket dasar (meski di beberapa kereta swasta seperti Keio/Hankyu, 特急 tanpa biaya tambahan).',
          'Unlike 快速[かいそく], JR limited express trains require a 特急券 surcharge ticket on top of the base fare (though some private railways run surcharge-free 特急 trains).',
        ],
      },
      kanjiLinks: [
        { character: '特', meaning: ['khusus', 'special'] },
        { character: '急', meaning: ['cepat; mendesak', 'express; urgent'] },
      ],
    },
    examples: [
      {
        context: ['Merencanakan perjalanan', 'Planning a trip'],
        ja: '普通列車[ふつうれっしゃ]だと三時間[さんじかん]かかりますが、特急[とっきゅう]なら一時間[いちじかん]半[はん]で着[つ]きます。',
        translation: ['Kalau naik kereta lokal butuh tiga jam, tetapi dengan ekspres terbatas sampai dalam satu setengah jam.', 'It takes three hours by local train, but only an hour and a half by limited express.'],
      },
      {
        context: ['Membeli tiket', 'Buying a ticket'],
        ja: '連休[れんきゅう]で混[こ]みそうなので、早[はや]めに特急[とっきゅう]の指定席[していせき]を取[と]っておきました。',
        translation: ['Karena liburan panjang tampaknya akan ramai, saya memesan kursi bernomor kereta ekspres terbatas lebih awal.', 'It looks busy for the holiday weekend, so I reserved a limited express seat early.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 特急[とっきゅう].', 'Choose the correct reading for 特急[とっきゅう].'],
        '特急[とっきゅう]',
        [
          ['とくきゅう', 'とくきゅう'],
          ['とっきゅう', 'とっきゅう'],
          ['とっきゅ', 'とっきゅ'],
          ['どっきゅう', 'どっきゅう'],
        ],
        1,
        [
          ['とく + きゅう berasimilasi menjadi konsonan ganda とっきゅう.', 'とく + きゅう assimilates to とっきゅう.'],
          ['Benar! 特急 dibaca とっきゅう.', 'Correct! 特急 is read とっきゅう.'],
          ['急 memiliki vokal panjang きゅう.', '急 has a long vowel きゅう.'],
          ['特 dibaca と tanpa tenten.', '特 is unvoiced と.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda sedang terburu-buru menuju kota wisata dan memilih kereta tercepat yang perlu tiket ekspres tambahan. Lengkapi kalimatnya.', 'You are in a hurry to a resort town and choose the fastest train requiring an express surcharge. Complete the sentence.'],
        '時間[じかん]を節約[せつやく]したかったので、追加[ついか]料金[りょうきん]を払[はら]って（　）に乗[の]りました。',
        [
          ['特急[とっきゅう]', '特急[とっきゅう]'],
          ['普通列車[ふつうれっしゃ]', '普通列車[ふつうれっしゃ]'],
          ['停留所[ていりゅうじょ]', '停留所[ていりゅうじょ]'],
          ['港[みなと]', '港[みなと]'],
        ],
        0,
        [
          ['Benar! 特急 adalah kereta ekspres terbatas yang lebih cepat dengan biaya tambahan (pada JR).', 'Correct! 特急 is a limited express train requiring an express surcharge (on JR).'],
          ['普通列車 adalah kereta lokal yang berhenti di setiap stasiun tanpa biaya tambahan.', '普通列車 is a local train stopping everywhere with no surcharge.'],
          ['停留所 adalah halte bus.', '停留所 means bus stop.'],
          ['港 adalah pelabuhan.', '港 means port.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V469',
    meaning: ['kereta cepat (tanpa tarif tambahan)', 'rapid train'],
    usage: [
      'Kereta yang melewati beberapa stasiun kecil sehingga lebih cepat dari 普通列車[ふつうれっしゃ] (kereta lokal), namun biasanya bisa dinaiki hanya dengan tiket dasar/kartu IC tanpa biaya ekspres tambahan.',
      'A train that skips smaller stops and runs faster than a 普通列車[ふつうれっしゃ] (local train), yet can normally be ridden with just a regular base fare / IC card and no surcharge.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '快速[かいそく]に乗[の]り換[か]える', translation: ['pindah ke kereta cepat', 'to transfer to a rapid train'] },
        { ja: '快速[かいそく]はあの駅[えき]に止[と]まらない', translation: ['kereta cepat tidak berhenti di stasiun itu', 'the rapid train does not stop at that station'] },
      ],
      nuance: [
        {
          compareTerm: '普通列車',
          compareReading: 'ふつうれっしゃ',
          diff: [
            '普通列車[ふつうれっしゃ] (atau 各駅停車[かくえきていしゃ]) berhenti di setiap stasiun, sedangkan 快速[かいそく] melewati stasiun kecil untuk menghemat waktu tanpa memerlukan tiket ekspres tambahan seperti 特急[とっきゅう].',
            '普通列車[ふつうれっしゃ] stops at every station, whereas 快速[かいそく] skips minor stops to save time without requiring a 特急[とっきゅう] surcharge ticket.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '快', meaning: ['lancar; nyaman', 'pleasant; brisk'] },
        { character: '速', meaning: ['cepat', 'fast; speed'] },
      ],
    },
    examples: [
      {
        context: ['Memeriksa jadwal peron', 'Checking the platform board'],
        ja: '次[つぎ]の快速[かいそく]は私[わたし]の降[お]りたい駅[えき]を通過[つうか]するので、その次[つぎ]の電車[でんしゃ]を待[ま]ちます。',
        translation: ['Kereta cepat berikutnya melewati stasiun tujuan saya, jadi saya menunggu kereta setelahnya.', 'The next rapid train skips my station, so I’ll wait for the train after it.'],
      },
      {
        context: ['Pulang kantor', 'Commuting home'],
        ja: '快速[かいそく]は追加[ついか]料金[りょうきん]がかからないのに、普通[ふつう]より十五分[じゅうごふん]も早[はや]く着[つ]きます。',
        translation: ['Kereta cepat tidak kena biaya tambahan, tetapi sampai lima belas menit lebih cepat daripada kereta lokal.', 'The rapid train has no extra fare, yet arrives fifteen minutes faster than the local train.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 快速[かいそく].', 'Choose the correct reading for 快速[かいそく].'],
        '快速[かいそく]',
        [
          ['かいそく', 'かいそく'],
          ['がいそく', 'がいそく'],
          ['かいぞく', 'かいぞく'],
          ['はやそく', 'はやそく'],
        ],
        0,
        [
          ['Benar! 快速 dibaca かいそく.', 'Correct! 快速 is read かいそく.'],
          ['快 dibaca かい tanpa tenten.', '快 is unvoiced かい.'],
          ['かいぞく adalah 海賊 (bajak laut), bukan 快速!', 'かいぞく means 海賊 (pirate), not 快速!'],
          ['速 memakai bacaan on そく bersama かい.', 'Both kanji take on-readings: かい・そく.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda mengingatkan teman agar tidak naik kereta yang langsung melewati stasiun kecil tujuan kalian. Lengkapi kalimatnya.', 'You warn a friend not to board the rapid train because it skips your small station. Complete the sentence.'],
        'この（　）は最寄[もよ]り駅[えき]に止[と]まらないので、普通[ふつう]電車[でんしゃ]に乗[の]りましょう。',
        [
          ['快速[かいそく]', '快速[かいそく]'],
          ['改札[かいさつ]', '改札[かいさつ]'],
          ['乗車券[じょうしゃけん]', '乗車券[じょうしゃけん]'],
          ['道路[どうろ]', '道路[どうろ]'],
        ],
        0,
        [
          ['Benar! 快速 adalah kereta cepat yang melewati stasiun-stasiun kecil.', 'Correct! 快速 is a rapid train that skips smaller stops.'],
          ['改札 adalah gerbang tiket.', '改札 is a ticket gate.'],
          ['乗車券 adalah tiket penumpang.', '乗車券 is a passenger ticket.'],
          ['道路 adalah jalan raya.', '道路 is a road.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V470',
    meaning: ['kereta lokal (berhenti di semua stasiun)', 'local train (all-stops train)'],
    usage: [
      'Menyebut kereta penumpang reguler yang berhenti di semua stasiun sepanjang jalur (juga disebut 各駅停車[かくえきていしゃ]). Hanya memerlukan tiket dasar tanpa biaya tambahan.',
      'Refers to a standard local train that stops at every station along the line (also called 各駅停車[かくえきていしゃ]). Requires only the base fare.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '普通列車[ふつうれっしゃ]でのんびり旅[たび]をする', translation: ['berwisata santai naik kereta lokal', 'to travel leisurely by local train'] },
        { ja: '普通列車[ふつうれっしゃ]に乗[の]り換[か]える', translation: ['pindah ke kereta lokal', 'to transfer to a local train'] },
      ],
      kanjiLinks: [
        { character: '普', meaning: ['umum; biasa', 'universal; ordinary'] },
        { character: '通', meaning: ['lalu; biasa', 'pass through'] },
        { character: '列', meaning: ['baris; rangkaian', 'row; line'] },
        { character: '車', meaning: ['gerbong; kendaraan', 'car; vehicle'] },
      ],
    },
    examples: [
      {
        context: ['Menuju stasiun kecil', 'Going to a small station'],
        ja: '次[つぎ]の駅[えき]は特急[とっきゅう]が止[と]まらないので、ここで普通列車[ふつうれっしゃ]に乗[の]り換[か]えます。',
        translation: ['Karena kereta ekspres terbatas tidak berhenti di stasiun berikutnya, kita pindah ke kereta lokal di sini.', 'The limited express doesn’t stop at the next station, so we’ll switch to a local train here.'],
      },
      {
        context: ['Liburan santai', 'Leisurely travel'],
        ja: '海辺[うみべ]の景色[けしき]をゆっくり楽[たの]しみたくて、あえて普通列車[ふつうれっしゃ]を選[えら]びました。',
        translation: ['Karena ingin menikmati pemandangan pesisir dengan santai, saya sengaja memilih kereta lokal.', 'Wanting to take in the coastal scenery slowly, I deliberately chose a local train.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 普通列車[ふつうれっしゃ].', 'Choose the correct reading for 普通列車[ふつうれっしゃ].'],
        '普通列車[ふつうれっしゃ]',
        [
          ['ふつれっしゃ', 'ふつれっしゃ'],
          ['ふつうれっしゃ', 'ふつうれっしゃ'],
          ['ふつうりっしゃ', 'ふつうりっしゃ'],
          ['ぶつうれっしゃ', 'ぶつうれっしゃ'],
        ],
        1,
        [
          ['通 dibaca vokal panjang つう.', '通 has a long vowel つう.'],
          ['Benar! 普通列車 dibaca ふつうれっしゃ.', 'Correct! 普通列車 is read ふつうれっしゃ.'],
          ['列 dalam 列車 dibaca れっ, bukan りっ.', '列 in 列車 is read れっ, not りっ.'],
          ['普 dibaca ふ tanpa tenten.', '普 is unvoiced ふ.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda turun dari Shinkansen lalu melanjutkan perjalanan ke kota kecil dengan kereta yang berhenti di tiap stasiun. Lengkapi kalimatnya.', 'After getting off the Shinkansen, you continue to a small town on an all-stops train. Complete the sentence.'],
        '新幹線[しんかんせん]を降[お]りてから、各駅[かくえき]に止[と]まる（　）で三十分[さんじゅっぷん]ほど乗[の]りました。',
        [
          ['普通列車[ふつうれっしゃ]', '普通列車[ふつうれっしゃ]'],
          ['航空便[こうくうびん]', '航空便[こうくうびん]'],
          ['空港[くうこう]バス', '空港[くうこう]バス'],
          ['往復券[おうふくけん]', '往復券[おうふくけん]'],
        ],
        0,
        [
          ['Benar! 普通列車 adalah kereta lokal yang berhenti di setiap stasiun.', 'Correct! 普通列車 is a local train stopping at every station.'],
          ['航空便 berarti penerbangan pesawat.', '航空便 means air flight.'],
          ['空港バス adalah bus bandara.', '空港バス means airport bus.'],
          ['往復券 adalah tiket pulang-pergi.', '往復券 means round-trip ticket.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V471',
    meaning: ['Shinkansen; kereta peluru berkecepatan tinggi Jepang', 'Shinkansen; bullet train'],
    usage: [
      'Menyebut jaringan kereta berkecepatan tinggi di Jepang yang menghubungkan kota-kota besar (misalnya Tokaido, Tohoku, Kyushu Shinkansen). Selalu memerlukan tiket dasar + tiket ekspres Shinkansen.',
      'Refers to Japan’s high-speed bullet train network connecting major cities. Requires both a base fare ticket and a Shinkansen express ticket.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '新幹線[しんかんせん]の指定席[していせき]を取[と]る', translation: ['memesan kursi bernomor Shinkansen', 'to book a reserved Shinkansen seat'] },
        { ja: '新幹線[しんかんせん]のホームへ向[む]かう', translation: ['menuju peron Shinkansen', 'to head to the Shinkansen platform'] },
      ],
      kanjiLinks: [
        { character: '新', meaning: ['baru', 'new'] },
        { character: '幹', meaning: ['batang; jalur utama', 'trunk; main line'] },
        { character: '線', meaning: ['jalur; garis', 'line'] },
      ],
    },
    examples: [
      {
        context: ['Wisata antar-kota', 'Intercity travel'],
        ja: '新幹線[しんかんせん]を使[つか]えば、東京[とうきょう]から京都[きょうと]まで二時間[にじかん]あまりで到着[とうちゃく]します。',
        translation: ['Kalau naik Shinkansen, dari Tokyo ke Kyoto tiba dalam dua jam lebih sedikit.', 'If you take the Shinkansen, you reach Kyoto from Tokyo in just over two hours.'],
      },
      {
        context: ['Di dalam gerbong', 'Aboard the train'],
        ja: '天気[てんき]がいい日[ひ]は、新幹線[しんかんせん]の車窓[しゃそう]から富士山[ふじさん]がきれいに見[み]えます。',
        translation: ['Pada hari yang cerah, Gunung Fuji terlihat indah dari jendela Shinkansen.', 'On a clear day, Mt. Fuji is beautifully visible from the Shinkansen window.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 新幹線[しんかんせん].', 'Choose the correct reading for 新幹線[しんかんせん].'],
        '新幹線[しんかんせん]',
        [
          ['しんかんせん', 'しんかんせん'],
          ['しんがんせん', 'しんがんせん'],
          ['しんみきせん', 'しんみきせん'],
          ['じんかんせん', 'じんかんせん'],
        ],
        0,
        [
          ['Benar! 新幹線 dibaca しんかんせん.', 'Correct! 新幹線 is read しんかんせん.'],
          ['幹 dibaca かん tanpa tenten.', '幹 is unvoiced かん.'],
          ['みき adalah bacaan kun 幹, tidak dipakai di kata majemuk ini.', 'みき is the kun-reading of 幹, not used here.'],
          ['新 dibaca しん tanpa tenten.', '新 is unvoiced しん.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda berangkat dinas dari Tokyo ke Nagoya hanya dalam waktu sekitar 1,5 jam naik kereta berkecepatan tinggi. Lengkapi kalimatnya.', 'You travel on business from Tokyo to Nagoya in about 1.5 hours by bullet train. Complete the sentence.'],
        '日帰[ひがえ]り出張[しゅっちょう]なので、東京[とうきょう]から名古屋[なごや]まで（　）で往復[おうふく]しました。',
        [
          ['新幹線[しんかんせん]', '新幹線[しんかんせん]'],
          ['船[ふね]', '船[ふね]'],
          ['停留所[ていりゅうじょ]', '停留所[ていりゅうじょ]'],
          ['道路[どうろ]', '道路[どうろ]'],
        ],
        0,
        [
          ['Benar! 新幹線 memungkinkan perjalanan dinas pulang-hari antar kota besar dengan cepat.', 'Correct! 新幹線 makes same-day intercity business trips fast and practical.'],
          ['船 adalah kapal laut, tidak menghubungkan Tokyo-Nagoya untuk dinas singkat.', '船 is a ship, not used for a quick Tokyo–Nagoya day trip.'],
          ['停留所 adalah halte bus.', '停留所 means bus stop.'],
          ['道路 adalah jalan raya.', '道路 means road.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V472',
    meaning: ['kereta api swasta (non-JR)', 'private railway'],
    usage: [
      'Singkatan dari 私有鉄道[しゆうてつどう] / 民営鉄道[みんえいてつどう], menyebut perusahaan dan jalur kereta api swasta di Jepang (seperti Odakyu, Tokyu, Hankyu, Kintetsu) di luar grup JR dan kereta bawah tanah kota.',
      'Refers to private railway companies and lines in Japan (such as Odakyu, Tokyu, Hankyu, Kintetsu), distinct from JR lines and municipal subways.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: 'JRから私鉄[してつ]に乗[の]り換[か]える', translation: ['pindah dari JR ke kereta swasta', 'to transfer from JR to a private railway'] },
        { ja: '私鉄[してつ]の沿線[えんせん]に住[す]む', translation: ['tinggal di sepanjang jalur kereta swasta', 'to live along a private railway line'] },
      ],
      kanjiLinks: [
        { character: '私', meaning: ['pribadi; swasta', 'private'] },
        { character: '鉄', meaning: ['besi; rel kereta', 'iron; railway'] },
      ],
    },
    examples: [
      {
        context: ['Membandingkan rute', 'Comparing routes'],
        ja: 'JRより私鉄[してつ]を使[つか]ったほうが、運賃[うんちん]が少[すこ]し安[やす]くて駅[えき]も近[ちか]いです。',
        translation: ['Memakai kereta swasta daripada JR ongkosnya sedikit lebih murah dan stasiunnya juga lebih dekat.', 'Taking the private railway instead of JR is slightly cheaper and the station is closer.'],
      },
      {
        context: ['Di stasiun besar', 'At a terminal station'],
        ja: 'この駅[えき]はJRと私鉄[してつ]の改札[かいさつ]が別[べつ]なので、案内[あんない]表示[ひょうじ]をよく見[み]てください。',
        translation: ['Di stasiun ini gerbang tiket JR dan kereta swasta terpisah, jadi perhatikan papan petunjuk dengan baik.', 'The JR and private railway ticket gates are separate at this station, so watch the signs carefully.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 私鉄[してつ].', 'Choose the correct reading for 私鉄[してつ].'],
        '私鉄[してつ]',
        [
          ['わたくしてつ', 'わたくしてつ'],
          ['してつ', 'してつ'],
          ['しでつ', 'しでつ'],
          ['ちてつ', 'ちてつ'],
        ],
        1,
        [
          ['私 dalam kata majemuk ini memakai bacaan on し, bukan わたくし.', '私 takes the on-reading し here, not わたくし.'],
          ['Benar! 私鉄 dibaca してつ.', 'Correct! 私鉄 is read してつ.'],
          ['鉄 dibaca てつ tanpa tenten.', '鉄 is unvoiced てつ.'],
          ['ちてつ adalah bentuk tidak tepat; 地下鉄 dibaca ちかてつ.', 'ちてつ is incorrect; subway is 地下鉄 (ちかてつ).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Untuk sampai ke kampus di pinggiran kota, Anda harus berganti dari JR ke jalur kereta milik perusahaan swasta. Lengkapi kalimatnya.', 'To reach the suburban campus, you switch from JR to a privately operated rail line. Complete the sentence.'],
        '大学[だいがく]は郊外[こうがい]にあるので、新宿[しんじゅく]でJRから（　）に乗[の]り換[か]えます。',
        [
          ['私鉄[してつ]', '私鉄[してつ]'],
          ['航空便[こうくうびん]', '航空便[こうくうびん]'],
          ['船[ふね]', '船[ふね]'],
          ['経路[けいろ]', '経路[けいろ]'],
        ],
        0,
        [
          ['Benar! JRから私鉄に乗り換える berarti pindah dari jalur JR ke kereta swasta.', 'Correct! JRから私鉄に乗り換える means transferring from JR to a private railway.'],
          ['航空便 adalah penerbangan pesawat.', '航空便 means air flight.'],
          ['船 adalah kapal.', '船 means ship.'],
          ['経路 berarti rute.', '経路 means route.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V473',
    meaning: ['penerbangan (jadwal / layanan udara); pos udara', 'flight; airmail'],
    usage: [
      'Menyebut jadwal layanan penerbangan penumpang (国内航空便 = penerbangan domestik) maupun pengiriman pos udara (航空便で送る = mengirim lewat pos udara).',
      'Refers either to scheduled air passenger flights (国内航空便 = domestic flight) or airmail postal service (航空便で送る = send by airmail).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '航空便[こうくうびん]を予約[よやく]する', translation: ['memesan penerbangan', 'to book a flight'] },
        { ja: '海外[かいがい]へ航空便[こうくうびん]で荷物[にもつ]を送[おく]る', translation: ['mengirim paket ke luar negeri lewat pos udara', 'to send a parcel overseas by airmail'] },
      ],
      kanjiLinks: [
        { character: '航', meaning: ['navigasi; layar/terbang', 'navigate; sail/fly'] },
        { character: '空', meaning: ['langit; udara', 'sky; air'] },
        { character: '便', meaning: ['penerbangan; pos', 'flight; mail service'] },
      ],
    },
    examples: [
      {
        context: ['Merencanakan liburan', 'Planning a vacation'],
        ja: '連休[れんきゅう]中[ちゅう]の航空便[こうくうびん]はすぐ満席[まんせき]になるので、二[に]か月[げつ]前[まえ]に予約[よやく]しました。',
        translation: ['Penerbangan saat libur panjang cepat penuh, jadi saya memesannya dua bulan sebelumnya.', 'Flights during the long holiday fill up quickly, so I booked two months in advance.'],
      },
      {
        context: ['Di kantor pos', 'At the post office'],
        ja: '急[いそ]ぎの書類[しょるい]だったので、船便[ふなびん]ではなく航空便[こうくうびん]で送[おく]ることにしました。',
        translation: ['Karena dokumennya mendesak, saya memutuskan mengirimnya lewat pos udara, bukan kapal laut.', 'Since the documents were urgent, I decided to send them by airmail rather than surface mail.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 航空便[こうくうびん].', 'Choose the correct reading for 航空便[こうくうびん].'],
        '航空便[こうくうびん]',
        [
          ['こうくうびん', 'こうくうびん'],
          ['こうくうべん', 'こうくうべん'],
          ['こくうびん', 'こくうびん'],
          ['こうそらびん', 'こうそらびん'],
        ],
        0,
        [
          ['Benar! 航空便 dibaca こうくうびん (便 untuk jadwal/pos dibaca びん).', 'Correct! 航空便 is read こうくうびん (便 for flights/mail is びん).'],
          ['べん dipakai dalam 便利 (べんり), sedangkan untuk pos/penerbangan dibaca びん.', 'べん appears in 便利; for flights/mail 便 is read びん.'],
          ['航 memiliki vokal panjang こう.', '航 has a long vowel こう.'],
          ['空 di sini memakai bacaan on くう.', '空 uses the on-reading くう here.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Akibat topan mendekat, beberapa jadwal penerbangan domestik hari ini dibatalkan. Lengkapi kalimatnya.', 'Because a typhoon is approaching, several domestic flights today have been canceled. Complete the sentence.'],
        '台風[たいふう]の接近[せっきん]により、本日[ほんじつ]の（　）の一部[いちぶ]が欠航[けっこう]となりました。',
        [
          ['航空便[こうくうびん]', '航空便[こうくうびん]'],
          ['私鉄[してつ]', '私鉄[してつ]'],
          ['普通列車[ふつうれっしゃ]', '普通列車[ふつうれっしゃ]'],
          ['乗車券[じょうしゃけん]', '乗車券[じょうしゃけん]'],
        ],
        0,
        [
          ['Benar! 欠航 (pembatalan jadwal terbang/berlayar) berpasangan alami dengan 航空便.', 'Correct! 欠航 (flight/sail cancellation) naturally pairs with 航空便.'],
          ['私鉄 adalah kereta api swasta (pembatalannya 運休, bukan 欠航).', '私鉄 is a private railway (cancellations use 運休, not 欠航).'],
          ['普通列車 adalah kereta lokal.', '普通列車 is a local train.'],
          ['乗車券 adalah tiket penumpang.', '乗車券 is a passenger ticket.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V474',
    meaning: ['bus bandara (limousine bus bandara)', 'airport bus; airport shuttle bus'],
    usage: [
      'Menyebut bus langsung yang menghubungkan bandara dengan pusat kota, stasiun besar, atau hotel (juga sering disebut リムジンバス). Sangat praktis saat membawa koper besar karena tidak perlu transit.',
      'Refers to a direct bus linking an airport with city centers, major stations, or hotels (also called リムジンバス). Very handy with large suitcases since no transfers are needed.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '空港[くうこう]バスの乗[の]り場[ば]', translation: ['tempat naik bus bandara', 'airport bus boarding area'] },
        { ja: 'ホテル前[まえ]から空港[くうこう]バスに乗[の]る', translation: ['naik bus bandara dari depan hotel', 'to board the airport bus in front of the hotel'] },
      ],
      kanjiLinks: [
        { character: '空', meaning: ['udara', 'air'] },
        { character: '港', meaning: ['pelabuhan; bandara', 'port'] },
      ],
    },
    examples: [
      {
        context: ['Membawa koper berat', 'Carrying heavy luggage'],
        ja: 'スーツケースが二[ふた]つあったので、電車[でんしゃ]ではなく空港[くうこう]バスで市内[しない]へ向[む]かいました。',
        translation: ['Karena membawa dua koper, saya menuju pusat kota naik bus bandara, bukan kereta.', 'Since I had two suitcases, I took the airport bus into the city instead of the train.'],
      },
      {
        context: ['Di terminal kedatangan', 'At the arrival terminal'],
        ja: '空港[くうこう]バスは三十分[さんじゅっぷん]おきに出[で]ていますが、渋滞[じゅうたい]すると遅[おく]れることがあります。',
        translation: ['Bus bandara berangkat setiap tiga puluh menit, tetapi bisa terlambat jika jalanan macet.', 'The airport bus departs every thirty minutes, though it can be delayed in traffic.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 空港[くうこう]バス.', 'Choose the correct reading for 空港[くうこう]バス.'],
        '空港[くうこう]バス',
        [
          ['くうこうバス', 'くうこうバス'],
          ['くうみなとバス', 'くうみなとバス'],
          ['そらこうバス', 'そらこうバス'],
          ['くこうバス', 'くこうバス'],
        ],
        0,
        [
          ['Benar! 空港 (くうこう) + バス = くうこうバス.', 'Correct! 空港 (くうこう) + バス = くうこうバス.'],
          ['港 dalam 空港 memakai bacaan on こう, bukan みなと.', '港 in 空港 uses the on-reading こう, not みなと.'],
          ['空 memakai bacaan on くう.', '空 uses the on-reading くう.'],
          ['空 memiliki vokal panjang くう.', '空 has a long vowel くう.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda berangkat ke bandara langsung dari depan hotel tanpa harus naik-turun tangga stasiun. Lengkapi kalimatnya.', 'You head straight to the airport from in front of your hotel without carrying bags through train stations. Complete the sentence.'],
        '大[おお]きい荷物[にもつ]を運[はこ]ぶのが大変[たいへん]なので、ホテルの前[まえ]から（　）を利用[りよう]しました。',
        [
          ['空港[くうこう]バス', '空港[くうこう]バス'],
          ['私鉄[してつ]', '私鉄[してつ]'],
          ['普通列車[ふつうれっしゃ]', '普通列車[ふつうれっしゃ]'],
          ['車掌[しゃしょう]', '車掌[しゃしょう]'],
        ],
        0,
        [
          ['Benar! 空港バス sering berhenti langsung di depan hotel besar menuju bandara.', 'Correct! 空港バス often picks up right in front of major hotels for the airport.'],
          ['私鉄 adalah kereta swasta yang berangkat dari stasiun, bukan depan hotel.', '私鉄 is a private railway departing from stations, not hotel fronts.'],
          ['普通列車 adalah kereta lokal.', '普通列車 is a local train.'],
          ['車掌 adalah kondektur kereta.', '車掌 is a train conductor.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V475',
    meaning: ['pelabuhan', 'port; harbor'],
    usage: [
      'Menyebut pelabuhan laut atau sungai tempat kapal penumpang, kapal feri, dan kapal barang berlabuh (港町 = kota pelabuhan, 港に着く = tiba di pelabuhan).',
      'Refers to a seaport or harbor where passenger ships, ferries, and cargo vessels dock (港町 = port town, 港に着く = arrive at the port).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '朝[あさ]早[はや]く港[みなと]に着[つ]く', translation: ['tiba di pelabuhan pagi-pagi', 'to arrive at the port early in the morning'] },
        { ja: '港[みなと]の近[ちか]くで新鮮[しんせん]な魚[さかな]を食[た]べる', translation: ['makan ikan segar di dekat pelabuhan', 'to eat fresh fish near the harbor'] },
      ],
      kanjiLinks: [
        { character: '港', meaning: ['pelabuhan', 'harbor; port'] },
      ],
    },
    examples: [
      {
        context: ['Wisata ke pulau', 'Island trip'],
        ja: '駅[えき]からバスで十五分[じゅうごふん]ほど走[はし]ると、島[しま]行[ゆ]きの船[ふね]が出[で]る港[みなと]に着[つ]きます。',
        translation: ['Setelah naik bus sekitar lima belas menit dari stasiun, Anda tiba di pelabuhan tempat kapal ke pulau berangkat.', 'A fifteen-minute bus ride from the station brings you to the port where the island ferry departs.'],
      },
      {
        context: ['Jalan sore', 'Evening walk'],
        ja: '夕方[ゆうがた]に港[みなと]を散歩[さんぽ]しながら、海[うみ]に沈[しず]む夕日[ゆうひ]を眺[なが]めました。',
        translation: ['Sambil berjalan-jalan di pelabuhan pada sore hari, saya memandang matahari terbenam di laut.', 'While strolling along the harbor in the evening, I watched the sun set over the sea.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 港[みなと].', 'Choose the correct reading for 港[みなと].'],
        '港[みなと]',
        [
          ['みなと', 'みなと'],
          ['こう', 'こう'],
          ['うみと', 'うみと'],
          ['はま', 'はま'],
        ],
        0,
        [
          ['Benar! Berdiri sendiri sebagai kata benda, 港 dibaca みなと.', 'Correct! Standing alone as a noun, 港 is read みなと.'],
          ['こう adalah bacaan on dalam kata majemuk seperti 空港 (くうこう).', 'こう is the on-reading used in compounds like 空港 (くうこう).'],
          ['うみ adalah 海, bukan bacaan 港.', 'うみ is 海, not the reading of 港.'],
          ['はま adalah 浜 (pantai).', 'はま is 浜 (beach).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Di kota pesisir ini banyak kapal dagang besar berlabuh setiap hari. Lengkapi kalimatnya.', 'Many large cargo ships dock at this coastal city’s harbor every day. Complete the sentence.'],
        '横浜[よこはま]は大[おお]きな（　）がある国際[こくさい]都市[とし]として知[し]られています。',
        [
          ['港[みなと]', '港[みなと]'],
          ['改札[かいさつ]', '改札[かいさつ]'],
          ['停留所[ていりゅうじょ]', '停留所[ていりゅうじょ]'],
          ['路線図[ろせんず]', '路線図[ろせんず]'],
        ],
        0,
        [
          ['Benar! 横浜 dikenal sebagai kota internasional dengan pelabuhan besar (大きな港).', 'Correct! Yokohama is known as an international city with a major port (大きな港).'],
          ['改札 adalah gerbang tiket stasiun.', '改札 is a station ticket gate.'],
          ['停留所 adalah halte bus.', '停留所 is a bus stop.'],
          ['路線図 adalah peta jalur.', '路線図 is a route map.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V476',
    meaning: ['kapal; perahu', 'ship; boat; ferry'],
    usage: [
      'Menyebut kapal air secara umum, mulai dari perahu kecil, feri penyeberangan, hingga kapal pesiar dan kapal kargo. Dalam kata majemuk sering berubah bunyi menjadi ふな (船便[ふなびん] = pos laut, 船酔[ふなよ]い = mabuk laut).',
      'General word for watercraft from boats and ferries to large ships. In compounds it often takes the combining form ふな (船便 = surface mail, 船酔い = seasickness).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '船[ふね]に酔[よ]う', translation: ['mabuk laut', 'to get seasick'] },
        { ja: '島[しま]まで船[ふね]で渡[わた]る', translation: ['menyeberang ke pulau naik kapal', 'to cross over to the island by boat'] },
      ],
      kanjiLinks: [
        { character: '船', meaning: ['kapal', 'ship; boat'] },
      ],
    },
    examples: [
      {
        context: ['Menyeberang ke pulau', 'Crossing to an island'],
        ja: '波[なみ]が高[たか]かったせいで、船[ふね]がだいぶ揺[ゆ]れて少[すこ]し酔[よ]ってしまいました。',
        translation: ['Karena ombak tinggi, kapalnya bergoyang cukup keras hingga saya sedikit mabuk laut.', 'Because the waves were high, the boat rocked quite a bit and I got a little seasick.'],
      },
      {
        context: ['Wisata sungai', 'River cruise'],
        ja: '桜[さくら]の季節[きせつ]に、川[かわ]を下[くだ]る観光[かんこう]の船[ふね]に乗[の]りました。',
        translation: ['Pada musim sakura, saya naik kapal wisata menyusuri sungai.', 'During cherry-blossom season, I rode a sightseeing boat down the river.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 船[ふね].', 'Choose the correct reading for 船[ふね].'],
        '船[ふね]',
        [
          ['ふね', 'ふね'],
          ['せん', 'せん'],
          ['ふな', 'ふな'],
          ['ほね', 'ほね'],
        ],
        0,
        [
          ['Benar! Berdiri sendiri, 船 dibaca ふね.', 'Correct! On its own, 船 is read ふね.'],
          ['せん adalah bacaan on dalam kata majemuk seperti 客船 (きゃくせん).', 'せん is the on-reading used in compounds like 客船.'],
          ['ふな dipakai dalam kata majemuk seperti 船便 (ふなびん).', 'ふな appears in compounds such as 船便.'],
          ['ほね adalah 骨 (tulang).', 'ほね is 骨 (bone).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda menyeberangi selat menuju pulau kecil menggunakan angkutan laut. Lengkapi kalimatnya.', 'You cross the strait to a small island by ferry boat. Complete the sentence.'],
        'この島[しま]へは橋[はし]がかかっていないので、港[みなと]から（　）で行[い]くしかありません。',
        [
          ['船[ふね]', '船[ふね]'],
          ['新幹線[しんかんせん]', '新幹線[しんかんせん]'],
          ['道路[どうろ]', '道路[どうろ]'],
          ['特急[とっきゅう]', '特急[とっきゅう]'],
        ],
        0,
        [
          ['Benar! Tanpa jembatan, pulau itu hanya bisa dicapai dengan 船 (kapal) dari pelabuhan.', 'Correct! Without a bridge, the island is only reachable by 船 (boat/ferry) from the port.'],
          ['新幹線 adalah kereta cepat darat.', '新幹線 is a land bullet train.'],
          ['道路 adalah jalan raya.', '道路 is a road.'],
          ['特急 adalah kereta ekspres terbatas.', '特急 is a limited express train.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V477',
    meaning: ['pesawat udara (istilah resmi / teknis)', 'aircraft (formal / technical term)'],
    usage: [
      'Istilah formal dan teknis untuk pesawat udara yang lazim muncul dalam berita, pengumuman keselamatan penerbangan, dan peraturan bandara.',
      'Formal and technical word for aircraft, common in news reports, aviation safety announcements, and airport regulations.',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: '航空機[こうくうき]の安全[あんぜん]点検[てんけん]', translation: ['pemeriksaan keselamatan pesawat udara', 'aircraft safety inspection'] },
        { ja: '航空機[こうくうき]の模型[もけい]を展示[てんじ]する', translation: ['memamerkan model pesawat udara', 'to display an aircraft model'] },
      ],
      nuance: [
        {
          compareTerm: '飛行機',
          compareReading: 'ひこうき',
          diff: [
            '飛行機[ひこうき] adalah kata umum sehari-hari (“naik pesawat”, “melihat pesawat”), sedangkan 航空機[こうくうき] lebih resmi/teknis dan dipakai dalam berita, panduan keselamatan, atau konteks industri penerbangan.',
            '飛行機[ひこうき] is the everyday word for airplane, whereas 航空機[こうくうき] is formal/technical and appears in news, safety briefings, and aviation industry contexts.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '航', meaning: ['navigasi', 'navigate'] },
        { character: '空', meaning: ['udara', 'air'] },
        { character: '機', meaning: ['mesin; pesawat', 'machine; craft'] },
      ],
    },
    examples: [
      {
        context: ['Pengumuman di pesawat', 'In-flight announcement'],
        ja: '航空機[こうくうき]の安全[あんぜん]運航[うんこう]のため、離陸[りりく]前[まえ]に電子[でんし]機器[きき]を機内[きない]モードにしてください。',
        translation: ['Demi keselamatan operasional pesawat udara, harap aktifkan mode pesawat pada perangkat elektronik sebelum lepas landas.', 'For safe aircraft operation, please switch electronic devices to airplane mode before takeoff.'],
      },
      {
        context: ['Museum penerbangan', 'Aviation museum'],
        ja: '展示室[てんじしつ]には、昔[むかし]の航空機[こうくうき]のエンジンや設計図[せっけいず]が並[なら]んでいます。',
        translation: ['Di ruang pameran terpajang mesin dan cetak biru pesawat udara zaman dahulu.', 'In the exhibition hall, engines and blueprints of vintage aircraft are on display.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 航空機[こうくうき].', 'Choose the correct reading for 航空機[こうくうき].'],
        '航空機[こうくうき]',
        [
          ['こうくうき', 'こうくうき'],
          ['こうくうぎ', 'こうくうぎ'],
          ['ひこうき', 'ひこうき'],
          ['こくうき', 'こくうき'],
        ],
        0,
        [
          ['Benar! 航空機 dibaca こうくうき.', 'Correct! 航空機 is read こうくうき.'],
          ['機 dibaca き tanpa tenten.', '機 is unvoiced き.'],
          ['ひこうき adalah bacaan 飛行機, bukan 航空機.', 'ひこうき is the reading of 飛行機, not 航空機.'],
          ['航 memiliki vokal panjang こう.', '航 has a long vowel こう.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Berita melaporkan keterlambatan keberangkatan karena pemeriksaan teknis pada badan pesawat udara. Lengkapi kalimatnya.', 'The news reports a departure delay due to a technical inspection of the aircraft. Complete the sentence.'],
        '（　）の整備[せいび]に時間[じかん]がかかり、出発[しゅっぱつ]が三十分[さんじゅっぷん]遅[おく]れました。',
        [
          ['航空機[こうくうき]', '航空機[こうくうき]'],
          ['停留所[ていりゅうじょ]', '停留所[ていりゅうじょ]'],
          ['車掌[しゃしょう]', '車掌[しゃしょう]'],
          ['片道切符[かたみちきっぷ]', '片道切符[かたみちきっぷ]'],
        ],
        0,
        [
          ['Benar! 航空機の整備 berarti pemeliharaan/servis teknis pesawat udara.', 'Correct! 航空機の整備 means aircraft maintenance.'],
          ['停留所 adalah halte bus.', '停留所 is a bus stop.'],
          ['車掌 adalah kondektur kereta.', '車掌 is a train conductor.'],
          ['片道切符 adalah tiket sekali jalan.', '片道切符 is a one-way ticket.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V478',
    meaning: ['surat izin mengemudi (SIM)', 'driver’s license'],
    usage: [
      'Menyebut izin resmi untuk mengemudikan kendaraan bermotor (lengkapnya 運転免許証[うんてんめんきょしょう] untuk kartu fisiknya). Kata kerja lazimnya adalah 運転免許を取る (mengambil/mendapatkan SIM) dan 更新する (memperpanjang).',
      'Refers to a driver’s license (運転免許証 for the physical card). Common verbs are 取る (to obtain a license) and 更新する (to renew).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '運転免許[うんてんめんきょ]を取[と]る', translation: ['mendapatkan SIM', 'to get a driver’s license'] },
        { ja: '運転免許[うんてんめんきょ]を更新[こうしん]する', translation: ['memperpanjang masa berlaku SIM', 'to renew a driver’s license'] },
      ],
      kanjiLinks: [
        { character: '運', meaning: ['gerakkan; kendalikan', 'operate'] },
        { character: '転', meaning: ['putar; kemudi', 'turn; drive'] },
        { character: '免', meaning: ['bebas; izin', 'exempt; license'] },
        { character: '許', meaning: ['izinkan', 'permit'] },
      ],
    },
    examples: [
      {
        context: ['Liburan kuliah', 'University break'],
        ja: '春休[はるやす]みに教習所[きょうしゅうじょ]へ通[かよ]って、ようやく運転免許[うんてんめんきょ]を取[と]りました。',
        translation: ['Selama libur musim semi saya ikut kursus mengemudi dan akhirnya berhasil mendapatkan SIM.', 'I attended driving school over spring break and finally got my driver’s license.'],
      },
      {
        context: ['Administrasi pribadi', 'Personal paperwork'],
        ja: '引[ひ]っ越[こ]したら、運転免許[うんてんめんきょ]の住所[じゅうしょ]変更[へんこう]も忘[わす]れずに手続[てつづ]きします。',
        translation: ['Setelah pindah rumah, saya juga tidak lupa mengurus perubahan alamat pada SIM.', 'After moving house, I’ll make sure to update the address on my driver’s license too.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 運転免許[うんてんめんきょ].', 'Choose the correct reading for 運転免許[うんてんめんきょ].'],
        '運転免許[うんてんめんきょ]',
        [
          ['うんてんめんきょ', 'うんてんめんきょ'],
          ['うんでんめんきょ', 'うんでんめんきょ'],
          ['うんてんめんきょう', 'うんてんめんきょう'],
          ['うんてんべんきょ', 'うんてんべんきょ'],
        ],
        0,
        [
          ['Benar! 運転免許 dibaca うんてんめんきょ (きょ vokal pendek).', 'Correct! 運転免許 is read うんてんめんきょ (short きょ).'],
          ['転 dibaca てん tanpa tenten.', '転 is unvoiced てん.'],
          ['許 dibaca pendek きょ, bukan きょう.', '許 has a short vowel きょ, not きょう.'],
          ['免 dibaca めん, bukan べん.', '免 is read めん, not べん.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Untuk menyewa mobil saat berwisata di Hokkaido, Anda wajib menunjukkan SIM di konter rental. Lengkapi kalimatnya.', 'To rent a car for a Hokkaido road trip, you must present your driver’s license at the rental desk. Complete the sentence.'],
        'レンタカーを借[か]りるには、窓口[まどぐち]で（　）を提示[ていじ]する必要[ひつよう]があります。',
        [
          ['運転免許[うんてんめんきょ]', '運転免許[うんてんめんきょ]'],
          ['往復券[おうふくけん]', '往復券[おうふくけん]'],
          ['路線図[ろせんず]', '路線図[ろせんず]'],
          ['景色[けしき]', '景色[けしき]'],
        ],
        0,
        [
          ['Benar! 運転免許 wajib ditunjukkan saat menyewa mobil.', 'Correct! A 運転免許 (driver’s license) must be shown when renting a car.'],
          ['往復券 adalah tiket pulang-pergi angkutan umum.', '往復券 is a round-trip transit ticket.'],
          ['路線図 adalah peta jalur.', '路線図 is a route map.'],
          ['景色 berarti pemandangan.', '景色 means scenery.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V479',
    meaning: ['kondektur (kereta / bus)', 'train conductor; bus conductor'],
    usage: [
      'Menyebut petugas di dalam kereta (atau bus) yang memeriksa tiket, mengawasi buka-tutup pintu, dan menyampaikan pengumuman di dalam gerbong. Berbeda dari 運転士[うんてんし] / 運転手[うんてんしゅ] (masinis/pengemudi).',
      'Refers to the conductor aboard a train (or bus) who checks tickets, operates doors, and makes onboard announcements — distinct from 運転士 / 運転手 (the driver).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '車掌[しゃしょう]に切符[きっぷ]を見[み]せる', translation: ['menunjukkan tiket kepada kondektur', 'to show one’s ticket to the conductor'] },
        { ja: '車掌[しゃしょう]のアナウンスを聞[き]く', translation: ['mendengarkan pengumuman kondektur', 'to listen to the conductor’s announcement'] },
      ],
      kanjiLinks: [
        { character: '車', meaning: ['kereta; kendaraan', 'train; vehicle'] },
        { character: '掌', meaning: ['kelola; telapak', 'manage; palm'] },
      ],
    },
    examples: [
      {
        context: ['Di gerbong ekspres', 'On an express train'],
        ja: '降[お]りる駅[えき]を乗[の]り過[す]ごしたことに気[き]づき、すぐ車掌[しゃしょう]に相談[そうだん]しました。',
        translation: ['Saat sadar sudah terlewat stasiun tujuan, saya langsung berkonsultasi dengan kondektur.', 'Realizing I had ridden past my stop, I immediately consulted the train conductor.'],
      },
      {
        context: ['Pengumuman kereta', 'Train announcement'],
        ja: '車掌[しゃしょう]が次[つぎ]の停車駅[ていしゃえき]と乗[の]り換[か]え路線[ろせん]を丁寧[ていねい]に案内[あんない]してくれました。',
        translation: ['Kondektur menjelaskan stasiun perhentian berikutnya dan jalur transit dengan ramah.', 'The conductor clearly announced the next stop and transfer lines.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 車掌[しゃしょう].', 'Choose the correct reading for 車掌[しゃしょう].'],
        '車掌[しゃしょう]',
        [
          ['しゃしょう', 'しゃしょう'],
          ['くるましょう', 'くるましょう'],
          ['しゃしょ', 'しゃしょ'],
          ['しゃじょう', 'しゃじょう'],
        ],
        0,
        [
          ['Benar! 車掌 dibaca しゃしょう.', 'Correct! 車掌 is read しゃしょう.'],
          ['車 memakai bacaan on しゃ, bukan くるま.', '車 uses the on-reading しゃ, not くるま.'],
          ['掌 memiliki vokal panjang しょう.', '掌 has a long vowel しょう.'],
          ['掌 dibaca しょう tanpa tenten.', '掌 is unvoiced しょう.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Saat naik kereta ekspres tanpa tiket kursi cadangan, Anda membelinya dari petugas yang berjalan memeriksa penumpang di gerbong. Lengkapi kalimatnya.', 'Boarding an express train without a seat ticket, you buy one from the onboard conductor walking through the car. Complete the sentence.'],
        '急[いそ]いで乗[の]って特急券[とっきゅうけん]がなかったので、車内[しゃない]を回[まわ]ってきた（　）から買[か]いました。',
        [
          ['車掌[しゃしょう]', '車掌[しゃしょう]'],
          ['改札[かいさつ]', '改札[かいさつ]'],
          ['交通[こうつう]', '交通[こうつう]'],
          ['航空機[こうくうき]', '航空機[こうくうき]'],
        ],
        0,
        [
          ['Benar! 車掌 adalah kondektur yang berkeliling di dalam kereta.', 'Correct! 車掌 is the conductor who walks through the train cars.'],
          ['改札 adalah gerbang tiket stasiun.', '改札 is a station ticket gate.'],
          ['交通 berarti lalu lintas/transportasi.', '交通 means traffic / transportation.'],
          ['航空機 adalah pesawat udara.', '航空機 is an aircraft.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V480',
    meaning: ['lalu lintas; akses transportasi', 'traffic; transportation'],
    usage: [
      'Menyebut sistem angkutan umum maupun arus lalu lintas di jalan (交通の便がいい = akses transportasinya bagus, 交通費 = biaya transportasi, 交通ルール = aturan lalu lintas).',
      'Covers both public transit access and road traffic (交通の便がいい = convenient transit access, 交通費 = commuting expenses, 交通ルール = traffic rules).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '交通[こうつう]の便[べん]がいい', translation: ['akses transportasinya sangat mudah', 'to have convenient transport access'] },
        { ja: '交通[こうつう]ルールを守[まも]る', translation: ['mematuhi aturan lalu lintas', 'to obey traffic rules'] },
      ],
      kanjiLinks: [
        { character: '交', meaning: ['silang; hubung', 'intersect; exchange'] },
        { character: '通', meaning: ['lalu; tembus', 'pass through'] },
      ],
    },
    examples: [
      {
        context: ['Mencari tempat tinggal', 'Apartment hunting'],
        ja: 'この町[まち]は電車[でんしゃ]もバスも本数[ほんすう]が多[おお]くて、交通[こうつう]の便[べん]がとてもいいです。',
        translation: ['Kota ini punya jadwal kereta dan bus yang sering, sehingga akses transportasinya sangat baik.', 'This town has frequent trains and buses, so transportation access is very convenient.'],
      },
      {
        context: ['Keselamatan jalan', 'Road safety'],
        ja: '朝[あさ]の駅[えき]前[まえ]は交通[こうつう]量[りょう]が多[おお]いので、自転車[じてんしゃ]に乗[の]る時[とき]は気[き]をつけてください。',
        translation: ['Pagi hari volume lalu lintas di depan stasiun padat, jadi berhati-hatilah saat bersepeda.', 'Traffic volume in front of the station is heavy in the morning, so be careful when cycling.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 交通[こうつう].', 'Choose the correct reading for 交通[こうつう].'],
        '交通[こうつう]',
        [
          ['こうつう', 'こうつう'],
          ['こつう', 'こつう'],
          ['こうづう', 'こうづう'],
          ['こうとお', 'こうとお'],
        ],
        0,
        [
          ['Benar! 交通 dibaca こうつう (kedua kanji vokal panjang).', 'Correct! 交通 is read こうつう (both vowels long).'],
          ['交 memiliki vokal panjang こう.', '交 has a long vowel こう.'],
          ['通 dibaca つう tanpa tenten.', '通 is unvoiced つう.'],
          ['通 di sini memakai bacaan on つう, bukan とお.', '通 takes the on-reading つう here, not とお.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Kantor Anda menanggung biaya ongkos pulang-pergi karyawan setiap bulan. Lengkapi kalimatnya.', 'Your company reimburses employees’ monthly commuting costs. Complete the sentence.'],
        'この会社[かいしゃ]では、自宅[じたく]から職場[しょくば]までの（　）費[ひ]が全額[ぜんがく]支給[しきゅう]されます。',
        [
          ['交通[こうつう]', '交通[こうつう]'],
          ['観光[かんこう]', '観光[かんこう]'],
          ['景色[けしき]', '景色[けしき]'],
          ['港[みなと]', '港[みなと]'],
        ],
        0,
        [
          ['Benar! 交通費 berarti biaya transportasi/ongkos pulang-pergi kerja.', 'Correct! 交通費 means transportation / commuting allowance.'],
          ['観光費 adalah biaya wisata, bukan ongkos kerja.', '観光費 would mean sightseeing costs, not commuting costs.'],
          ['景色 berarti pemandangan.', '景色 means scenery.'],
          ['港 adalah pelabuhan.', '港 means port.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V481',
    meaning: ['jalan raya; jalan umum (untuk kendaraan / pejalan)', 'road; highway; public street'],
    usage: [
      'Menyebut jalan fisik yang dibangun untuk lalu lintas kendaraan dan pejalan kaki (高速道路 = jalan tol, 道路工事 = perbaikan jalan, 道路を渡る = menyeberang jalan).',
      'Refers specifically to constructed physical roads for traffic (高速道路 = expressway, 道路工事 = roadwork, 道路を渡る = cross the road).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '道路[どうろ]が渋滞[じゅうたい]している', translation: ['jalan raya sedang macet', 'the road is congested with traffic'] },
        { ja: '道路[どうろ]工事[こうじ]のため通行止[つうこうど]め', translation: ['ditutup karena perbaikan jalan', 'closed due to road construction'] },
      ],
      nuance: [
        {
          compareTerm: '道',
          compareReading: 'みち',
          diff: [
            '道[みち] lebih luas: mencakup jalan setapak, rute arah (“tanya jalan”), hingga kiasan (“jalan hidup”). 道路[どうろ] selalu merujuk pada infrastruktur jalan raya/jalan umum yang nyata.',
            '道[みち] is broad (footpaths, directions, or metaphorical paths), whereas 道路[どうろ] always refers specifically to physical public road infrastructure.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '道', meaning: ['jalan', 'road; way'] },
        { character: '路', meaning: ['jalur; jalan', 'route; road'] },
      ],
    },
    examples: [
      {
        context: ['Info lalu lintas', 'Traffic report'],
        ja: '雪[ゆき]で道路[どうろ]が滑[すべ]りやすくなっているので、ゆっくり運転[うんてん]してください。',
        translation: ['Karena jalan raya licin tertutup salju, mengemudilah perlahan.', 'The roads are slippery with snow, so please drive slowly.'],
      },
      {
        context: ['Lingkungan sekitar', 'Around the neighborhood'],
        ja: '駅[えき]の前[まえ]の道路[どうろ]は広[ひろ]く整備[せいび]されて、とても歩[ある]きやすくなりました。',
        translation: ['Jalan raya di depan stasiun sudah diperlebar dan ditata rapi sehingga sangat nyaman dilewati pejalan kaki.', 'The road in front of the station was widened and improved, making it much easier to walk along.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 道路[どうろ].', 'Choose the correct reading for 道路[どうろ].'],
        '道路[どうろ]',
        [
          ['どろ', 'どろ'],
          ['どうろ', 'どうろ'],
          ['みちろ', 'みちろ'],
          ['とうろ', 'とうろ'],
        ],
        1,
        [
          ['どろ adalah 泥 (lumpur)! 道 memiliki vokal panjang どう.', 'どろ means 泥 (mud)! 道 has a long vowel どう.'],
          ['Benar! 道路 dibaca どうろ.', 'Correct! 道路 is read どうろ.'],
          ['Kata majemuk ini memakai bacaan on どう・ろ.', 'This compound uses the on-readings どう and ろ.'],
          ['道 bersuara どう, bukan とう.', '道 is voiced どう, not とう.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Karena perbaikan jalan di jalur utama, bus harus memutar lewat rute lain. Lengkapi kalimatnya.', 'Because of construction on the main road, buses are taking a detour. Complete the sentence.'],
        '大通[おおどお]りで（　）工事[こうじ]が行[おこな]われているため、バスが迂回[うかい]しています。',
        [
          ['道路[どうろ]', '道路[どうろ]'],
          ['改札[かいさつ]', '改札[かいさつ]'],
          ['船[ふね]', '船[ふね]'],
          ['車掌[しゃしょう]', '車掌[しゃしょう]'],
        ],
        0,
        [
          ['Benar! 道路工事 berarti pengerjaan/perbaikan jalan raya.', 'Correct! 道路工事 means road construction / roadwork.'],
          ['改札 adalah gerbang tiket stasiun.', '改札 is a station ticket gate.'],
          ['船 adalah kapal.', '船 means ship.'],
          ['車掌 adalah kondektur.', '車掌 means conductor.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V482',
    meaning: ['melalui; melewati; melintasi (jalan / gerbang / jembatan)', 'to pass through; to go along; to go past'],
    usage: [
      'Menyatakan seseorang atau kendaraan melintasi jalan, jembatan, terowongan, atau gerbang tiket. Meskipun merupakan verba intransitif (自動詞), ruang/jalur yang dilintasi ditandai partikel を (橋を通る = melewati jembatan). Pasangan transitifnya adalah 通[とお]す.',
      'Means moving along or passing through a street, bridge, tunnel, or gate. Even though it is intransitive, the space traversed takes を (橋を通る = cross a bridge). Its transitive partner is 通[とお]す.',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'intransitive',
      pair: {
        itemId: 'V483',
        term: '通す',
        reading: 'とおす',
        role: 'transitive',
        note: [
          '通[とお]る = melintasi sendiri (intransitif: 改札を通る); 通[とお]す = melewatkan / mempersilakan masuk sesuatu atau seseorang (transitif: 客を部屋に通す).',
          '通[とお]る = pass through by oneself (intransitive); 通[とお]す = let/put someone or something through (transitive).',
        ],
      },
      collocations: [
        { ja: '公園[こうえん]の中[なか]を通[とお]って駅[えき]へ行[い]く', translation: ['pergi ke stasiun melewati dalam taman', 'to go to the station through the park'] },
        { ja: '風[かぜ]がよく通[とお]る部屋[へや]', translation: ['ruangan yang sirkulasi anginnya lancar', 'a well-ventilated room'] },
      ],
      trap: {
        wrong: ['この道[みち]に通[とお]ると近道[ちかみち]です', 'この道[みち]に通[とお]ると近道[ちかみち]です'],
        right: ['この道[みち]を通[とお]ると近道[ちかみち]です', 'この道[みち]を通[とお]ると近道[ちかみち]です'],
        note: [
          'Jalur atau ruang yang dilintasi verba gerak seperti 通る, 歩く, 渡る memakai partikel を (この道を通る), bukan に.',
          'The path or space traversed by motion verbs like 通る, 歩く, and 渡る takes the particle を (この道を通る), not に.',
        ],
      },
      kanjiLinks: [
        { character: '通', meaning: ['lalu; tembus', 'pass through'] },
      ],
    },
    examples: [
      {
        context: ['Memberi petunjuk jalan', 'Giving walking directions'],
        ja: 'この細[ほそ]い路地[ろじ]を通[とお]ると、駅[えき]まで五分[ごふん]ほど早[はや]く着[つ]きますよ。',
        translation: ['Kalau melewati gang sempit ini, Anda akan sampai stasiun sekitar lima menit lebih cepat.', 'If you go through this narrow alley, you’ll reach the station about five minutes faster.'],
      },
      {
        context: ['Di stasiun kereta', 'At the train station'],
        ja: '自動[じどう]改札[かいさつ]を通[とお]る時[とき]は、カードをしっかりと読[よ]み取[と]り部[ぶ]に当[あ]ててください。',
        translation: ['Saat melewati gerbang tiket otomatis, tempelkan kartu dengan mantap pada pemindainya.', 'When passing through the automatic ticket gate, tap your card firmly on the reader.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bentuk-て yang tepat untuk 通[とお]る.', 'Choose the correct te-form of 通[とお]る.'],
        '通[とお]る（て形[けい]）',
        [
          ['通[とお]って', '通[とお]って'],
          ['通[とお]て', '通[とお]て'],
          ['通[とお]いて', '通[とお]いて'],
          ['通[とお]して', '通[とお]して'],
        ],
        0,
        [
          ['Benar! 通る adalah verba Gol. 1 berakhiran る, sehingga bentuk-て-nya adalah 通って.', 'Correct! 通る is a Group 1 る-verb, so its te-form is 通って.'],
          ['Jangan hilangkan っ pada verba Gol. 1 berakhiran る.', 'Do not drop the small っ for Group 1 る-verbs.'],
          ['いて dipakai untuk verba berakhiran く, bukan る.', 'いて is for く-verbs, not る-verbs.'],
          ['通して adalah bentuk-て dari verba transitif 通す.', '通して is the te-form of the transitive verb 通す.'],
        ],
        { skill: 'form' },
      ),
      bilingualQ(
        ['Bus tujuan bandara ini melintasi jembatan panjang sebelum memasuki jalan tol. Lengkapi kalimatnya.', 'This airport bus crosses a long bridge before entering the expressway. Complete the sentence.'],
        '空港[くうこう]行[ゆ]きのバスは、海[うみ]にかかった長[なが]い橋[はし]を（　）走[はし]ります。',
        [
          ['通[とお]って', '通[とお]って'],
          ['通[とお]して', '通[とお]して'],
          ['戻[もど]って', '戻[もど]って'],
          ['乗[の]り遅[おく]れて', '乗[の]り遅[おく]れて'],
        ],
        0,
        [
          ['Benar! 橋を通って berarti melintasi jembatan (intransitif gerak + を).', 'Correct! 橋を通って means passing over/through the bridge.'],
          ['通して adalah transitif (mempersilakan masuk / meloloskan sesuatu).', '通して is transitive (to let/put something through).'],
          ['戻って berarti kembali ke tempat semula.', '戻って means returning.'],
          ['乗り遅れて berarti ketinggalan kendaraan.', '乗り遅れて means missing a vehicle.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V483',
    meaning: ['membiarkan lewat; mempersilakan masuk (tamu); memasukkan (benang)', 'to let pass; to show (a guest) in; to thread / pass through'],
    usage: [
      'Pasangan transitif dari 通[とお]る: membuat seseorang/sesuatu melewati suatu tempat (客を応接室に通す = mempersilakan tamu masuk ke ruang tamu, 針に糸を通す = memasukkan benang ke jarum). Juga dipakai dalam ungkapan 目を通す (membaca sekilas) dan 〜を通して (melalui ~).',
      'Transitive counterpart of 通[とお]る: letting or putting someone/something through (客を部屋に通す = show a guest into a room, 針に糸を通す = thread a needle). Also forms idioms like 目を通す (glance over) and 〜を通して (through ~).',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'transitive',
      pair: {
        itemId: 'V482',
        term: '通る',
        reading: 'とおる',
        role: 'intransitive',
        note: [
          '通[とお]す = melewatkan / mempersilakan masuk sesuatu atau seseorang (transitif); 通[とお]る = melintas sendiri (intransitif).',
          '通[とお]す = let/put something or someone through (transitive); 通[とお]る = pass through by oneself (intransitive).',
        ],
      },
      collocations: [
        { ja: 'お客様[きゃくさま]を会議室[かいぎしつ]に通[とお]す', translation: ['mempersilakan tamu masuk ke ruang rapat', 'to show a guest into the meeting room'] },
        { ja: '提出[ていしゅつ]前[まえ]に資料[しりょう]に目[め]を通[とお]す', translation: ['membaca sekilas materi sebelum diserahkan', 'to look over the documents before submitting'] },
      ],
      kanjiLinks: [
        { character: '通', meaning: ['lalu; tembus', 'pass through'] },
      ],
    },
    examples: [
      {
        context: ['Menerima tamu kantor', 'Receiving office visitors'],
        ja: 'お客様[きゃくさま]がお見[み]えになりましたら、二階[にかい]の応接室[おうせつしつ]へお通[とお]ししてください。',
        translation: ['Apabila tamu sudah tiba, silakan persilakan beliau masuk ke ruang tamu di lantai dua.', 'When the visitor arrives, please show them into the reception room on the second floor.'],
      },
      {
        context: ['Memeriksa laporan', 'Checking a report'],
        ja: '会議[かいぎ]が始[はじ]まる前[まえ]に、配[くば]られた資料[しりょう]にざっと目[め]を通[とお]しておきました。',
        translation: ['Sebelum rapat dimulai, saya sempat membaca sekilas materi yang dibagikan.', 'Before the meeting started, I quickly looked over the distributed handouts.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih pasangan intransitif–transitif yang tepat untuk 通[とお]す.', 'Choose the correct intransitive–transitive match for 通[とお]す.'],
        'お客様[きゃくさま]を部屋[へや]に（　）。',
        [
          ['通[とお]しました', '通[とお]しました'],
          ['通[とお]りました', '通[とお]りました'],
          ['通[とお]れました', '通[とお]れました'],
          ['向[む]かいました', '向[む]かいました'],
        ],
        0,
        [
          ['Benar! Karena ada objek お客様を, gunakan verba transitif 通しました (mempersilakan masuk).', 'Correct! With the direct object お客様を, use transitive 通しました (showed in).'],
          ['通りました intransitif dan berarti melintasi jalan/gerbang sendiri.', '通りました is intransitive (passed through oneself).'],
          ['通れました adalah bentuk potensial 通る (bisa lewat).', '通れました is the potential of 通る (could pass through).'],
          ['向かいました berarti menuju ke suatu tempat.', '向かいました means headed toward.'],
        ],
        { skill: 'application' },
      ),
      bilingualQ(
        ['Anda meminta bantuan teman untuk memasukkan benang ke lubang jarum yang kecil. Lengkapi kalimatnya.', 'You ask a friend to help put thread through a tiny needle eye. Complete the sentence.'],
        '針[はり]の穴[あな]が小[ちい]さくて見[み]えにくいので、代[か]わりに糸[いと]を（　）くれませんか。',
        [
          ['通[とお]して', '通[とお]して'],
          ['通[とお]って', '通[とお]って'],
          ['訪[おとず]れて', '訪[おとず]れて'],
          ['戻[もど]って', '戻[もど]って'],
        ],
        0,
        [
          ['Benar! 糸を通す adalah kolokasi tetap yang berarti memasukkan benang ke lubang jarum.', 'Correct! 糸を通す is the standard collocation for threading a needle.'],
          ['通って adalah bentuk intransitif.', '通って is intransitive.'],
          ['訪れて berarti mengunjungi.', '訪れて means visiting.'],
          ['戻って berarti kembali.', '戻って means returning.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V484',
    meaning: ['menuju (ke suatu tempat); menghadap (ke arah)', 'to head toward; to face'],
    usage: [
      'Menyatakan bergerak menuju suatu tujuan (空港へ向かう = berangkat menuju bandara) atau posisi menghadap ke sesuatu (机に向かう = duduk menghadap meja belajar). Memakai partikel に atau へ.',
      'Means heading toward a destination (空港へ向かう = head for the airport) or facing something (机に向かう = sit at one’s desk). Uses the particle に or へ.',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'intransitive',
      collocations: [
        { ja: '今[いま]から駅[えき]へ向[む]かう', translation: ['berangkat menuju stasiun sekarang', 'to head toward the station now'] },
        { ja: '机[つくえ]に向[む]かって勉強[べんきょう]する', translation: ['duduk menghadap meja dan belajar', 'to sit at one’s desk and study'] },
      ],
      kanjiLinks: [
        { character: '向', meaning: ['arah; hadap', 'direction; face'] },
      ],
    },
    examples: [
      {
        context: ['Mengabari teman lewat pesan', 'Messaging a friend'],
        ja: '仕事[しごと]が終[お]わったので、これからレストランへ向[む]かいますね。',
        translation: ['Pekerjaan saya sudah selesai, sekarang saya sedang menuju ke restoran ya.', 'I’ve finished work, so I’m heading to the restaurant now.'],
      },
      {
        context: ['Laporan cuaca', 'Weather forecast'],
        ja: '大型[おおがた]の台風[たいふう]がゆっくりと日本[にほん]の南[みなみ]から北[きた]へ向[む]かっています。',
        translation: ['Topan besar bergerak perlahan menuju utara dari selatan Jepang.', 'A large typhoon is moving slowly north from southern Japan.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 向[む]かう.', 'Choose the correct reading for 向[む]かう.'],
        '向[む]かう',
        [
          ['むかう', 'むかう'],
          ['こうかう', 'こうかう'],
          ['むくう', 'むくう'],
          ['むかえる', 'むかえる'],
        ],
        0,
        [
          ['Benar! 向かう dibaca むかう (verba Gol. 1).', 'Correct! 向かう is read むかう (Group 1 verb).'],
          ['こう adalah bacaan on 向 dalam kata majemuk seperti 方向 (ほうこう).', 'こう is the on-reading in compounds like 方向.'],
          ['Okurigana-nya かう, sehingga dibaca むかう.', 'The okurigana is かう, giving むかう.'],
          ['むかえる adalah 迎える (menjemput/menyambut).', 'むかえる is 迎える (to welcome/meet).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda baru saja check-out dari hotel dan sekarang sedang dalam perjalanan menuju bandara. Lengkapi kalimatnya.', 'You just checked out of your hotel and are now on your way to the airport. Complete the sentence.'],
        'ホテルを出[で]て、ただいまタクシーで空港[くうこう]へ（　）いるところです。',
        [
          ['向[む]かって', '向[む]かって'],
          ['戻[もど]って', '戻[もど]って'],
          ['通[とお]して', '通[とお]して'],
          ['乗[の]り遅[おく]れて', '乗[の]り遅[おく]れて'],
        ],
        0,
        [
          ['Benar! 空港へ向かっているところです berarti sedang menuju ke bandara.', 'Correct! 空港へ向かっているところです means currently heading to the airport.'],
          ['戻って berarti kembali ke tempat semula.', '戻って means returning.'],
          ['通して berarti mempersilakan masuk / melewatkan.', '通して means letting through.'],
          ['乗り遅れて berarti ketinggalan kendaraan.', '乗り遅れて means missing a vehicle.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V485',
    meaning: ['kembali (ke tempat / keadaan semula)', 'to return; to go back (to a previous place or state)'],
    usage: [
      'Menyatakan kembali ke posisi, tempat, atau keadaan sebelumnya (席に戻る = kembali ke kursi, 元の状態に戻る = kembali ke keadaan semula). Pasangan transitifnya adalah 戻[もど]す (mengembalikan).',
      'Means returning to an earlier spot, location, or state (席に戻る = return to one’s seat, 元の状態に戻る = return to the original state). Its transitive counterpart is 戻[もど]す.',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'intransitive',
      pair: {
        term: '戻す',
        reading: 'もどす',
        role: 'transitive',
        note: [
          '戻[もど]る = kembali sendiri (intransitif: 席に戻る); 戻[もど]す = mengembalikan sesuatu ke tempat semula (transitif: 本を棚に戻す).',
          '戻[もど]る = go back oneself (intransitive); 戻[もど]す = put something back (transitive).',
        ],
      },
      collocations: [
        { ja: '忘[わす]れ物[もの]を取[と]りに家[いえ]に戻[もど]る', translation: ['kembali ke rumah mengambil barang tertinggal', 'to go back home to fetch a forgotten item'] },
        { ja: '元[もと]の場所[ばしょ]に戻[もど]る', translation: ['kembali ke tempat semula', 'to return to the original spot'] },
      ],
      nuance: [
        {
          compareTerm: '帰る',
          compareReading: 'かえる',
          diff: [
            '帰[かえ]る dipakai untuk pulang ke rumah, kampung halaman, atau negara asal, sedangkan 戻[もど]る dipakai untuk kembali ke tempat/posisi sebelumnya mana pun (kembali ke kursi, kembali ke kantor setelah makan siang, atau kembali ke rumah karena kunci tertinggal).',
            '帰[かえ]る means returning home/to one’s home base, whereas 戻[もど]る means going back to any previous spot or state (returning to your seat, going back to the office after lunch, or turning back home for forgotten keys).',
          ],
        },
      ],
      kanjiLinks: [
        { character: '戻', meaning: ['kembali', 'return; revert'] },
      ],
    },
    examples: [
      {
        context: ['Barang tertinggal', 'Forgotten item'],
        ja: '駅[えき]の途中[とちゅう]で財布[さいふ]を忘[わす]れたことに気[き]づき、急[いそ]いで部屋[へや]に戻[もど]りました。',
        translation: ['Di tengah jalan ke stasiun saya sadar dompet tertinggal, lalu bergegas kembali ke kamar.', 'Halfway to the station I realized I forgot my wallet and hurried back to my room.'],
      },
      {
        context: ['Setelah rapat luar', 'After an off-site meeting'],
        ja: '取引先[とりひきさき]での打[う]ち合[あ]わせが終[お]わったら、一度[いちど]会社[かいしゃ]に戻[もど]ります。',
        translation: ['Setelah rapat di kantor klien selesai, saya akan kembali ke kantor dulu sekali.', 'Once the meeting at the client’s office is over, I’ll return to our office first.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 戻[もど]る.', 'Choose the correct reading for 戻[もど]る.'],
        '戻[もど]る',
        [
          ['もどる', 'もどる'],
          ['かえる', 'かえる'],
          ['もとる', 'もとる'],
          ['とまる', 'とまる'],
        ],
        0,
        [
          ['Benar! 戻る dibaca もどる (dengan tenten pada ど).', 'Correct! 戻る is read もどる (voiced ど).'],
          ['かえる adalah 帰る (pulang ke rumah).', 'かえる is 帰る (to go home).'],
          ['Suku kata kedua bersuara ど: もどる.', 'The second syllable is voiced ど: もどる.'],
          ['とまる adalah 止まる / 泊まる.', 'とまる is 止まる / 泊まる.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Setelah jam istirahat selesai, para peserta diminta kembali ke kursi masing-masing. Lengkapi kalimatnya.', 'After the break ends, attendees are asked to return to their seats. Complete the sentence.'],
        '休[やす]み時間[じかん]が終[お]わりますので、皆[みな]さんご自分[じぶん]の席[せき]にお（　）ください。',
        [
          ['戻[もど]り', '戻[もど]り'],
          ['帰[かえ]り', '帰[かえ]り'],
          ['通[とお]り', '通[とお]り'],
          ['訪[おとず]れ', '訪[おとず]れ'],
        ],
        0,
        [
          ['Benar! 席にお戻りください berarti silakan kembali ke kursi masing-masing.', 'Correct! 席にお戻りください means please return to your seats.'],
          ['お帰りください berarti silakan pulang ke rumah, bukan kembali ke kursi.', 'お帰りください means please go home, not return to your seat.'],
          ['お通りください berarti silakan lewat.', 'お通りください means please pass through.'],
          ['訪れ berarti berkunjung ke suatu tempat.', '訪れ means visiting a place.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V486',
    meaning: ['mengunjungi (tempat wisata / kota); datang (musim / kesempatan)', 'to visit (a place / town); to arrive (a season / occasion)'],
    usage: [
      'Verba bernuansa agak resmi dan halus untuk mengunjungi suatu tempat wisata, kota, atau negeri (京都を訪れる = mengunjungi Kyoto). Juga dipakai secara puitis untuk datangnya musim (春が訪れる = musim semi tiba).',
      'A slightly formal/refined verb for visiting a destination, city, or country (京都を訪れる = visit Kyoto). Also used figuratively for seasons or moments arriving (春が訪れる = spring arrives).',
    ],
    guide: {
      pos: 'verb-2',
      transitivity: 'transitive',
      register: 'formal',
      collocations: [
        { ja: '古[ふる]いお寺[てら]を訪[おとず]れる', translation: ['mengunjungi kuil tua', 'to visit an old temple'] },
        { ja: '多[おお]くの観光客[かんこうきゃく]が訪[おとず]れる町[まち]', translation: ['kota yang dikunjungi banyak wisatawan', 'a town visited by many tourists'] },
      ],
      nuance: [
        {
          compareTerm: '訪ねる',
          compareReading: 'たずねる',
          diff: [
            '訪[たず]ねる umumnya dipakai saat berkunjung menemui seseorang atau ke rumah/kantor seseorang (友達の家を訪ねる), sedangkan 訪[おとず]れる dipakai untuk mengunjungi tempat/daerah/objek wisata (atau datangnya musim/peluang) dan tidak langsung diikuti orang sebagai objek.',
            '訪[たず]ねる is used when visiting a person or someone’s home/office, whereas 訪[おとず]れる is used for visiting places/landmarks (or a season arriving) and does not take a person directly as its object.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '訪', meaning: ['kunjung', 'visit'] },
      ],
    },
    examples: [
      {
        context: ['Artikel wisata', 'Travel article'],
        ja: '紅葉[こうよう]の季節[きせつ]になると、毎年[まいとし]世界中[せかいじゅう]から多[おお]くの人[ひと]が京都[きょうと]を訪[おとず]れます。',
        translation: ['Setiap musim daun merah tiba, banyak orang dari seluruh dunia mengunjungi Kyoto.', 'When autumn foliage season arrives, people from all over the world visit Kyoto every year.'],
      },
      {
        context: ['Tulisan esai', 'Essay writing'],
        ja: '長[なが]い冬[ふゆ]が終[お]わり、ようやく暖[あたた]かい春[はる]がこの町[まち]にも訪[おとず]れました。',
        translation: ['Musim dingin yang panjang berakhir, dan akhirnya musim semi yang hangat pun tiba di kota ini.', 'The long winter ended, and warm spring has finally arrived in this town too.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 訪[おとず]れる.', 'Choose the correct reading for 訪[おとず]れる.'],
        '訪[おとず]れる',
        [
          ['おとずれる', 'おとずれる'],
          ['たずねる', 'たずねる'],
          ['ほうれる', 'ほうれる'],
          ['おとづれる', 'おとづれる'],
        ],
        0,
        [
          ['Benar! 訪れる dibaca おとずれる (dalam ejaan modern ditulis dengan ず).', 'Correct! 訪れる is read おとずれる (written with ず in modern kana).'],
          ['たずねる adalah bacaan 訪ねる (mengunjungi orang/rumah).', 'たずねる is the reading of 訪ねる.'],
          ['ほう adalah bacaan on dalam 訪問 (ほうもん).', 'ほう is the on-reading in 訪問.'],
          ['Ejaan kana modern memakai ず, bukan づ.', 'Modern kana orthography uses ず, not づ.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Kota bersejarah ini menjadi tujuan favorit pelancong dari dalam maupun luar negeri setiap tahun. Lengkapi kalimatnya.', 'This historic town is a favorite destination for domestic and foreign travelers every year. Complete the sentence.'],
        'この歴史[れきし]ある港町[みなとまち]には、年間[ねんかん]百万人[ひゃくまんにん]以上[いじょう]の観光客[かんこうきゃく]が（　）。',
        [
          ['訪[おとず]れます', '訪[おとず]れます'],
          ['通[とお]します', '通[とお]します'],
          ['乗[の]り遅[おく]れます', '乗[の]り遅[おく]れます'],
          ['戻[もど]します', '戻[もど]します'],
        ],
        0,
        [
          ['Benar! 観光客が訪れます sangat alami dalam berita dan artikel pariwisata.', 'Correct! 観光客が訪れます is completely natural in travel articles and news.'],
          ['通します berarti mempersilakan masuk / melewatkan sesuatu.', '通します means to let/put through.'],
          ['乗り遅れます berarti ketinggalan kendaraan.', '乗り遅れます means to miss a train/bus.'],
          ['戻します berarti mengembalikan benda ke tempat semula.', '戻します means to put something back.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V487',
    meaning: ['wisata; tamasya; berwisata', 'sightseeing; tourism; to go sightseeing'],
    usage: [
      'Menyatakan kegiatan jalan-jalan melihat tempat menarik, budaya, atau pemandangan di suatu daerah (観光地 = destinasi wisata, 観光客 = wisatawan, 市内を観光する = berwisata keliling kota). Memakai する sebagai verba.',
      'Refers to touring sights, landmarks, and local scenery (観光地 = tourist spot, 観光客 = tourist, 市内を観光する = go sightseeing around the city). Takes する as a verb.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '有名[ゆうめい]な観光[かんこう]地[ち]を巡[めぐ]る', translation: ['berkeliling tempat wisata terkenal', 'to tour famous sightseeing spots'] },
        { ja: '市内[しない]をゆっくり観光[かんこう]する', translation: ['berwisata santai keliling kota', 'to sightsee leisurely around the city'] },
      ],
      kanjiLinks: [
        { character: '観', meaning: ['lihat; pandang', 'view; observe'] },
        { character: '光', meaning: ['cahaya; keindahan', 'light; splendor'] },
      ],
    },
    examples: [
      {
        context: ['Liburan ke luar kota', 'City getaway'],
        ja: '午前中[ごぜんちゅう]は会議[かいぎ]に出[で]て、午後[ごご]は少[すこ]しだけ街[まち]を観光[かんこう]してから帰[かえ]りました。',
        translation: ['Pagi hari saya ikut rapat, lalu siangnya sempat berwisata sebentar keliling kota sebelum pulang.', 'I attended a meeting in the morning, did a bit of sightseeing around town in the afternoon, and then headed home.'],
      },
      {
        context: ['Panduan wisata', 'Travel guide'],
        ja: '駅[えき]の案内所[あんないじょ]で、無料[むりょう]の観光[かんこう]マップをもらうことができます。',
        translation: ['Di pusat informasi stasiun, Anda bisa mendapatkan peta wisata secara gratis.', 'You can pick up a free sightseeing map at the station information desk.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 観光[かんこう].', 'Choose the correct reading for 観光[かんこう].'],
        '観光[かんこう]',
        [
          ['かんこう', 'かんこう'],
          ['かんこ', 'かんこ'],
          ['かんひかり', 'かんひかり'],
          ['がんこう', 'がんこう'],
        ],
        0,
        [
          ['Benar! 観光 dibaca かんこう.', 'Correct! 観光 is read かんこう.'],
          ['光 memiliki vokal panjang こう.', '光 has a long vowel こう.'],
          ['ひかり adalah bacaan kun 光, tidak dipakai di kata majemuk ini.', 'ひかり is the kun-reading of 光, not used here.'],
          ['観 dibaca かん tanpa tenten.', '観 is unvoiced かん.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Petugas imigrasi menanyakan tujuan kedatangan Anda ke Jepang (wisata atau bisnis). Lengkapi jawabannya.', 'An immigration officer asks the purpose of your visit to Japan (sightseeing or business). Complete the reply.'],
        '今回[こんかい]の日本[にほん]旅行[りょこう]の目的[もくてき]は、仕事[しごと]ではなく（　）です。',
        [
          ['観光[かんこう]', '観光[かんこう]'],
          ['交通[こうつう]', '交通[こうつう]'],
          ['到着[とうちゃく]', '到着[とうちゃく]'],
          ['移動[いどう]', '移動[いどう]'],
        ],
        0,
        [
          ['Benar! 目的は観光です berarti tujuan perjalanannya adalah wisata.', 'Correct! 目的は観光です means the purpose of the trip is sightseeing.'],
          ['交通 berarti lalu lintas/transportasi.', '交通 means traffic / transport.'],
          ['到着 berarti kedatangan.', '到着 means arrival.'],
          ['移動 berarti perpindahan.', '移動 means movement.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V488',
    meaning: ['pemandangan (alam / kota)', 'scenery; landscape; view'],
    usage: [
      'Menyebut pemandangan yang terbentang di depan mata, baik alam (gunung, laut) maupun panorama kota dari jendela kereta atau dek observasi (景色がいい = pemandangannya indah, 景色を眺める = memandang pemandangan).',
      'Refers to a scenic view of nature or a cityscape seen from a lookout or train window (景色がいい = great view, 景色を眺める = gaze at the scenery).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '窓[まど]から景色[けしき]を眺[なが]める', translation: ['memandang pemandangan dari jendela', 'to gaze at the scenery from the window'] },
        { ja: '展望台[てんぼうだい]からの景色[けしき]が素晴[すば]らしい', translation: ['pemandangan dari dek observasi luar biasa', 'the view from the observation deck is wonderful'] },
      ],
      kanjiLinks: [
        { character: '景', meaning: ['pemandangan', 'view; scene'] },
        { character: '色', meaning: ['warna; suasana', 'color; appearance'] },
      ],
    },
    examples: [
      {
        context: ['Mendaki gunung', 'Hiking a mountain'],
        ja: '山頂[さんちょう]まで登[のぼ]るのは大変[たいへん]でしたが、上[うえ]から見[み]た景色[けしき]は忘[わす]れられません。',
        translation: ['Mendaki sampai puncak memang melelahkan, tetapi pemandangan dari atas tak terlupakan.', 'Climbing to the summit was tough, but I’ll never forget the view from the top.'],
      },
      {
        context: ['Di dalam kereta', 'On a train'],
        ja: '季節[きせつ]ごとに車窓[しゃそう]の景色[けしき]が変[か]わるので、何度[なんど]乗[の]っても飽[あ]きません。',
        translation: ['Pemandangan dari jendela kereta berubah setiap musim, jadi tidak bosan meski dinaiki berkali-kali.', 'The scenery outside the train window changes with every season, so you never tire of the ride.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 景色[けしき].', 'Choose the correct reading for 景色[けしき].'],
        '景色[けしき]',
        [
          ['けしき', 'けしき'],
          ['けいしき', 'けいしき'],
          ['けいろ', 'けいろ'],
          ['きしき', 'きしき'],
        ],
        0,
        [
          ['Benar! 景色 adalah bacaan khusus yang dibaca けしき (pendek, bukan けいしき).', 'Correct! 景色 is read けしき (short け, not けいしき).'],
          ['けいしき adalah 形式 (format/formalitas), bukan 景色!', 'けいしき means 形式 (form/format), not 景色!'],
          ['けいろ adalah 経路 (rute).', 'けいろ means 経路 (route).'],
          ['景 di sini dibaca け, bukan き.', '景 is read け here, not き.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda memesan kamar hotel di lantai tinggi supaya bisa melihat panorama laut yang indah. Lengkapi kalimatnya.', 'You book a high-floor hotel room so you can enjoy a great ocean view. Complete the sentence.'],
        '少[すこ]し高[たか]くても、海[うみ]の（　）がきれいに見[み]える部屋[へや]を選[えら]びました。',
        [
          ['景色[けしき]', '景色[けしき]'],
          ['運賃[うんちん]', '運賃[うんちん]'],
          ['経路[けいろ]', '経路[けいろ]'],
          ['路線図[ろせんず]', '路線図[ろせんず]'],
        ],
        0,
        [
          ['Benar! 海の景色 berarti pemandangan laut.', 'Correct! 海の景色 means ocean view / coastal scenery.'],
          ['運賃 adalah ongkos transportasi.', '運賃 means fare.'],
          ['経路 adalah rute perjalanan.', '経路 means route.'],
          ['路線図 adalah peta jalur.', '路線図 means transit route map.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V489',
    meaning: ['peta jalur (kereta / kereta bawah tanah / bus)', 'route map; transit map'],
    usage: [
      'Menyebut diagram jaringan jalur kereta, kereta bawah tanah, atau bus yang menampilkan nama-nama stasiun serta titik transit (地下鉄の路線図 = peta jalur subway). Biasanya terpampang di atas pintu gerbong dan di stasiun.',
      'Refers to a rail, subway, or bus network map showing stations and transfer points (地下鉄の路線図 = subway map), typically displayed above train doors and in stations.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '地下鉄[ちかてつ]の路線図[ろせんず]を見[み]る', translation: ['melihat peta jalur kereta bawah tanah', 'to look at the subway map'] },
        { ja: '路線図[ろせんず]で乗[の]り換[か]え駅[えき]を確[たし]かめる', translation: ['memastikan stasiun transit pada peta jalur', 'to check the transfer station on the route map'] },
      ],
      kanjiLinks: [
        { character: '路', meaning: ['jalur', 'route'] },
        { character: '線', meaning: ['garis; jalur rel', 'line'] },
        { character: '図', meaning: ['gambar; peta', 'diagram; map'] },
      ],
    },
    examples: [
      {
        context: ['Naik kereta di Tokyo', 'Riding trains in Tokyo'],
        ja: '東京[とうきょう]の地下鉄[ちかてつ]は複雑[ふくざつ]なので、スマホに路線図[ろせんず]を保存[ほぞん]しておくと安心[あんしん]です。',
        translation: ['Kereta bawah tanah Tokyo rumit, jadi tenang kalau menyimpan peta jalur di ponsel.', 'Tokyo’s subway is complex, so saving a route map on your phone gives peace of mind.'],
      },
      {
        context: ['Di dalam gerbong', 'Inside the train'],
        ja: 'ドアの上[うえ]にある路線図[ろせんず]を見[み]ながら、あと何駅[なんえき]で着[つ]くか数[かぞ]えました。',
        translation: ['Sambil melihat peta jalur di atas pintu, saya menghitung berapa stasiun lagi sampai tujuan.', 'Looking at the route map above the door, I counted how many stops were left.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 路線図[ろせんず].', 'Choose the correct reading for 路線図[ろせんず].'],
        '路線図[ろせんず]',
        [
          ['ろせんず', 'ろせんず'],
          ['ろせんす', 'ろせんす'],
          ['どうせんず', 'どうせんず'],
          ['ろぜんず', 'ろぜんず'],
        ],
        0,
        [
          ['Benar! 路線図 dibaca ろせんず.', 'Correct! 路線図 is read ろせんず.'],
          ['図 dibaca ず (bersuara), bukan す.', '図 is voiced ず, not す.'],
          ['路 dibaca ろ, bukan どう.', '路 is read ろ, not どう.'],
          ['線 dibaca せん tanpa tenten.', '線 is unvoiced せん.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda mengambil brosur diagram jaringan jalur kereta bawah tanah gratis di loket informasi stasiun. Lengkapi kalimatnya.', 'You pick up a free subway network diagram at the station information booth. Complete the sentence.'],
        '案内所[あんないじょ]で英語[えいご]版[ばん]の地下鉄[ちかてつ]（　）をもらいました。',
        [
          ['路線図[ろせんず]', '路線図[ろせんず]'],
          ['乗車券[じょうしゃけん]', '乗車券[じょうしゃけん]'],
          ['運転免許[うんてんめんきょ]', '運転免許[うんてんめんきょ]'],
          ['停留所[ていりゅうじょ]', '停留所[ていりゅうじょ]'],
        ],
        0,
        [
          ['Benar! 地下鉄路線図 adalah peta jalur kereta bawah tanah.', 'Correct! 地下鉄路線図 means subway route map.'],
          ['乗車券 adalah tiket penumpang.', '乗車券 is a passenger ticket.'],
          ['運転免許 adalah SIM.', '運転免許 is a driver’s license.'],
          ['停留所 adalah halte bus.', '停留所 is a bus stop.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V490',
    meaning: ['rute; jalur tempuh; lintasan', 'route; path; course'],
    usage: [
      'Menyebut urutan jalan atau lintasan perjalanan dari titik awal ke tujuan (最短経路 = rute terpendek, 避難経路 = jalur evakuasi, 経路を検索する = mencari rute di aplikasi peta).',
      'Refers to the specific path or sequence of transit legs from start to destination (最短経路 = shortest route, 避難経路 = evacuation route, 経路を検索する = search for a route).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: 'アプリで最短[さいたん]の経路[けいろ]を調[しら]べる', translation: ['mencari rute terpendek lewat aplikasi', 'to look up the shortest route on an app'] },
        { ja: '避難[ひなん]経路[けいろ]を確[たし]かめる', translation: ['memastikan jalur evakuasi', 'to check the evacuation route'] },
      ],
      kanjiLinks: [
        { character: '経', meaning: ['lalui', 'pass through'] },
        { character: '路', meaning: ['jalan; jalur', 'path; road'] },
      ],
    },
    examples: [
      {
        context: ['Mencari rute di ponsel', 'Searching routes on a phone'],
        ja: '地図[ちず]アプリで検索[けんさく]すると、一番[いちばん]運賃[うんちん]が安[やす]い経路[けいろ]がすぐ表示[ひょうじ]されます。',
        translation: ['Jika mencari lewat aplikasi peta, rute dengan ongkos termurah langsung ditampilkan.', 'When you search on a map app, the cheapest route is displayed right away.'],
      },
      {
        context: ['Keselamatan gedung', 'Building safety'],
        ja: 'ホテルに入[はい]ったら、まずドアの裏[うら]にある非常口[ひじょうぐち]までの避難[ひなん]経路[けいろ]を確認[かくにん]します。',
        translation: ['Begitu masuk kamar hotel, saya selalu memeriksa jalur evakuasi menuju pintu darurat di balik pintu dulu.', 'Upon entering a hotel room, I first check the evacuation route to the emergency exit on the back of the door.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 経路[けいろ].', 'Choose the correct reading for 経路[けいろ].'],
        '経路[けいろ]',
        [
          ['けいろ', 'けいろ'],
          ['けろ', 'けろ'],
          ['けいみち', 'けいみち'],
          ['ぎょうろ', 'ぎょうろ'],
        ],
        0,
        [
          ['Benar! 経路 dibaca けいろ.', 'Correct! 経路 is read けいろ.'],
          ['経 dibaca vokal panjang けい.', '経 has a long vowel けい.'],
          ['路 memakai bacaan on ろ, bukan みち.', '路 takes the on-reading ろ, not みち.'],
          ['経 di sini dibaca けい, bukan ぎょう.', '経 is read けい here, not ぎょう.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda membandingkan beberapa pilihan jalur menuju bandara berdasarkan waktu tempuh dan jumlah transit. Lengkapi kalimatnya.', 'You compare several transit paths to the airport by travel time and number of transfers. Complete the sentence.'],
        '乗[の]り換[か]えが少[すく]なくて楽[らく]な（　）を選[えら]んで空港[くうこう]へ向[む]かいました。',
        [
          ['経路[けいろ]', '経路[けいろ]'],
          ['景色[けしき]', '景色[けしき]'],
          ['観光[かんこう]', '観光[かんこう]'],
          ['港[みなと]', '港[みなと]'],
        ],
        0,
        [
          ['Benar! 乗り換えが少なくて楽な経路 berarti rute yang mudah dengan sedikit transit.', 'Correct! 乗り換えが少なくて楽な経路 means an easy route with few transfers.'],
          ['景色 berarti pemandangan.', '景色 means scenery.'],
          ['観光 berarti wisata.', '観光 means sightseeing.'],
          ['港 adalah pelabuhan.', '港 means port.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
];

