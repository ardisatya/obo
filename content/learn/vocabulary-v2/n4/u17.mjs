// JLPT N4 Unit 17 — Kejadian, masyarakat, budaya & bentuk pasif (Society, Culture & Passive Voice)
// Single-source bilingual authored module (35 items: V561–V595).
import { bilingualQ } from '../bilingual-unit.mjs';

export default [
  {
    id: 'V561',
    meaning: ['kerugian; kerusakan; dampak buruk (bencana / kejahatan)', 'damage; harm; injury; loss'],
    usage: [
      'Menyebut kerugian, kerusakan fisik, atau penderitaan yang dialami akibat bencana alam, kecelakaan, atau tindak kejahatan (被害を受ける = mengalami kerusakan/kerugian, 被害に遭う = menjadi korban, 被害者 = korban).',
      'Refers to physical damage, financial loss, or harm caused by natural disasters, accidents, or crime (被害を受ける = suffer damage, 被害に遭う = fall victim to, 被害者 = victim).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '大雨[おおあめ]で農作物[のうさくもつ]が大[おお]きな被害[ひがい]を受[う]ける', translation: ['tanaman pertanian mengalami kerusakan besar akibat hujan deras', 'crops suffer heavy damage from torrential rain'] },
        { ja: '詐欺[さぎ]の被害[ひがい]に遭[あ]わないよう注意[ちゅうい]する', translation: ['waspada agar tidak menjadi korban penipuan', 'to stay alert so as not to fall victim to a scam'] },
      ],
      kanjiLinks: [
        { character: '被', meaning: ['terkena; mengalami', 'incur; suffer'] },
        { character: '害', meaning: ['bahaya; kerugian', 'harm; injury'] },
      ],
    },
    examples: [
      {
        context: ['Berita bencana', 'Disaster news'],
        ja: '昨夜[さくや]の台風[たいふう]で、海岸[かいがん]沿[ぞ]いの地域[ちいき]は停電[ていでん]などの被害[ひがい]を受[う]けました。',
        translation: ['Akibat topan tadi malam, wilayah pesisir mengalami dampak seperti pemadaman listrik.', 'Coastal areas suffered power outages and other damage from last night’s typhoon.'],
      },
      {
        context: ['Laporan keamanan', 'Security report'],
        ja: '幸[さいわ]い早[はや]く気[き]づいたため、金銭[きんせん]的[てき]な被害[ひがい]は最小限[さいしょうげん]で済[す]みました。',
        translation: ['Untungnya cepat disadari sehingga kerugian finansial dapat ditekan seminimal mungkin.', 'Fortunately we noticed quickly, so the financial loss was kept to a minimum.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 被害[ひがい].', 'Choose the correct reading for 被害[ひがい].'],
        '被害[ひがい]',
        [
          ['ひがい', 'ひがい'],
          ['ひかい', 'ひかい'],
          ['ぴがい', 'ぴがい'],
          ['ひさい', 'ひさい'],
        ],
        0,
        [
          ['Benar! 被害 dibaca ひがい.', 'Correct! 被害 is read ひがい.'],
          ['害 dibaca bersuara がい, bukan かい.', '害 is voiced がい, not かい.'],
          ['被 dibaca ひ tanpa maru.', '被 is read ひ without a handakuten.'],
          ['ひさい adalah 被災 (terdampak bencana).', 'ひさい is 被災 (being hit by a disaster).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Setelah gempa mereda, pemerintah kota memeriksa jembatan dan rumah warga untuk memastikan seberapa besar kerusakannya. Lengkapi kalimatnya.', 'After the earthquake subsides, city officials inspect bridges and homes to assess the extent of the damage. Complete the sentence.'],
        '地震[じしん]のあと、市役所[しやくしょ]の職員[しょくいん]が建物[たてもの]の（　）状況[じょうきょう]を調[しら]べて回[まわ]りました。',
        [
          ['被害[ひがい]', '被害[ひがい]'],
          ['招待[しょうたい]', '招待[しょうたい]'],
          ['拍手[はくしゅ]', '拍手[はくしゅ]'],
          ['伝統[でんとう]', '伝統[でんとう]'],
        ],
        0,
        [
          ['Benar! 建物の被害状況 berarti kondisi kerusakan bangunan.', 'Correct! 建物の被害状況 means the state of building damage.'],
          ['招待 berarti undangan.', '招待 means invitation.'],
          ['拍手 berarti tepuk tangan.', '拍手 means applause.'],
          ['伝統 berarti tradisi.', '伝統 means tradition.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V562',
    meaning: ['pelaku kejahatan; penjahat; biang keladi', 'culprit; criminal; offender; perpetrator'],
    usage: [
      'Menyebut orang yang melakukan tindak kejahatan atau pelanggaran (犯人が捕まる = pelaku tertangkap, 犯人を捜す = mencari pelaku). Dalam percakapan santai juga kadang dipakai bercanda untuk mencari siapa yang menghabiskan kue atau membuat onar.',
      'Refers to the perpetrator of a crime (犯人が捕まる = the culprit is caught, 犯人を捜す = search for the culprit). Also used playfully in casual speech for whoever ate the last snack or caused a mess.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '防犯[ぼうはん]カメラの映像[えいぞう]から犯人[はんにん]が特定[とくてい]される', translation: ['pelaku teridentifikasi dari rekaman kamera keamanan', 'the culprit is identified from security camera footage'] },
        { ja: '事件[じけん]の犯人[はんにん]がついに逮捕[たいほ]される', translation: ['pelaku kasus akhirnya ditangkap', 'the perpetrator of the incident is finally arrested'] },
      ],
      kanjiLinks: [
        { character: '犯', meaning: ['melanggar; melakukan kejahatan', 'commit a crime; violate'] },
        { character: '人', meaning: ['orang', 'person'] },
      ],
    },
    examples: [
      {
        context: ['Novel misteri', 'Mystery novel'],
        ja: 'この推理[すいり]小説[しょうせつ]は、最後[さいご]のページまで誰[だれ]が犯人[はんにん]か分[わ]かりませんでした。',
        translation: ['Dalam novel detektif ini, siapa pelakunya tidak ketahuan sampai halaman terakhir.', 'In this mystery novel, I couldn’t tell who the culprit was until the very last page.'],
      },
      {
        context: ['Berita kriminal', 'Crime news'],
        ja: '警察[けいさつ]の捜査[そうさ]によって、自転車[じてんしゃ]を盗[ぬす]んだ犯人[はんにん]が翌朝[よくあさ]見[み]つかりました。',
        translation: ['Melalui penyelidikan polisi, pelaku pencurian sepeda ditemukan keesokan paginya.', 'Through the police investigation, the culprit who stole the bicycle was found the next morning.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 犯人[はんにん].', 'Choose the correct reading for 犯人[はんにん].'],
        '犯人[はんにん]',
        [
          ['はんにん', 'はんにん'],
          ['はんじん', 'はんじん'],
          ['ばんにん', 'ばんにん'],
          ['ぼんにん', 'ぼんにん'],
        ],
        0,
        [
          ['Benar! 犯人 dibaca はんにん.', 'Correct! 犯人 is read はんにん.'],
          ['人 di kata ini dibaca にん, bukan じん.', '人 is read にん here, not じん.'],
          ['ばんにん adalah 番人 (penjaga) atau 万人 (semua orang).', 'ばんにん is 番人 (watchman) or 万人 (everyone).'],
          ['ぼんにん adalah 凡人 (orang biasa).', 'ぼんにん is 凡人 (ordinary person).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Dalam drama detektif itu, polisi memeriksa jejak di lokasi kejadian untuk menemukan pelaku pencurian lukisan. Lengkapi kalimatnya.', 'In the detective drama, the police examine clues at the scene to track down who stole the painting. Complete the sentence.'],
        '美術館[びじゅつかん]から絵[え]が消[き]えた事件[じけん]で、探偵[たんてい]が（　）を追[お]っています。',
        [
          ['犯人[はんにん]', '犯人[はんにん]'],
          ['作者[さくしゃ]', '作者[さくしゃ]'],
          ['作家[さっか]', '作家[さっか]'],
          ['応援[おうえん]', '応援[おうえん]'],
        ],
        0,
        [
          ['Benar! 犯人を追う berarti memburu/mengejar pelaku kejahatan.', 'Correct! 犯人を追う means pursuing the culprit.'],
          ['作者 adalah pencipta karya.', '作者 means creator/author of a work.'],
          ['作家 adalah penulis profesional.', '作家 means novelist/writer.'],
          ['応援 berarti dukungan/sorakan.', '応援 means cheering/support.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V563',
    meaning: ['polisi; kepolisian', 'police; police force'],
    usage: [
      'Menyebut lembaga kepolisian maupun kantor polisi (警察に連絡する = menghubungi polisi, 警察に届ける = melapor/menyerahkan barang temuan ke polisi). Untuk individu petugas polisinya digunakan 警察官 (けいさつかん) atau お巡りさん.',
      'Refers to the police institution or station (警察に連絡する = contact the police, 警察に届ける = report/turn in a lost item to the police). Individual officers are 警察官.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '拾[ひろ]った財布[さいふ]を近[ちか]くの警察[けいさつ]に届[とど]ける', translation: ['menyerahkan dompet yang ditemukan ke polisi terdekat', 'to turn a found wallet in to the nearest police station'] },
        { ja: '事故[じこ]が起[お]きたらすぐ警察[けいさつ]を呼[よ]ぶ', translation: ['segera memanggil polisi jika terjadi kecelakaan', 'to call the police right away if an accident happens'] },
      ],
      kanjiLinks: [
        { character: '警', meaning: ['memperingatkan; menjaga', 'warn; guard'] },
        { character: '察', meaning: ['mengamati; menyelidiki', 'inspect; judge'] },
      ],
    },
    examples: [
      {
        context: ['Kehilangan barang', 'Losing an item'],
        ja: '駅[えき]のベンチで鍵[かぎ]を拾[ひろ]ったので、駅前[えきまえ]の警察[けいさつ]署[しょ]に届[とど]けました。',
        translation: ['Karena saya menemukan kunci di bangku stasiun, saya menyerahkannya ke kantor polisi depan stasiun.', 'I found a key on a station bench, so I turned it in at the police station in front of the station.'],
      },
      {
        context: ['Kecelakaan lalu lintas', 'Traffic accident'],
        ja: '交差点[こうさてん]で車[くるま]同士[どうし]がぶつかり、数分[すうふん]後[ご]に警察[けいさつ]が到着[とうちゃく]しました。',
        translation: ['Dua mobil bertabrakan di persimpangan, dan beberapa menit kemudian polisi tiba.', 'Two cars collided at the intersection, and the police arrived a few minutes later.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 警察[けいさつ].', 'Choose the correct reading for 警察[けいさつ].'],
        '警察[けいさつ]',
        [
          ['けいさつ', 'けいさつ'],
          ['けさつ', 'けさつ'],
          ['けいざつ', 'けいざつ'],
          ['せいさつ', 'せいさつ'],
        ],
        0,
        [
          ['Benar! 警察 dibaca けいさつ.', 'Correct! 警察 is read けいさつ.'],
          ['警 dibaca panjang けい, bukan け.', '警 has a long vowel けい, not け.'],
          ['察 dibaca さつ tanpa tenten.', '察 is unvoiced さつ.'],
          ['警 dibaca けい, bukan せい.', '警 is read けい, not せい.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Sepeda Anda hilang dari tempat parkir apartemen, jadi Anda segera melapor ke pihak berwajib. Lengkapi kalimatnya.', 'Your bicycle vanished from the apartment rack, so you immediately file a report with the authorities. Complete the sentence.'],
        '駐輪場[ちゅうりんじょう]から自転車[じてんしゃ]が盗[ぬす]まれたので、すぐ（　）に届[とど]け出[で]ました。',
        [
          ['警察[けいさつ]', '警察[けいさつ]'],
          ['文化[ぶんか]', '文化[ぶんか]'],
          ['出版[しゅっぱん]', '出版[しゅっぱん]'],
          ['翻訳[ほんやく]', '翻訳[ほんやく]'],
        ],
        0,
        [
          ['Benar! 警察に届け出る berarti melapor secara resmi ke polisi.', 'Correct! 警察に届け出る means officially reporting it to the police.'],
          ['文化 berarti budaya.', '文化 means culture.'],
          ['出版 berarti penerbitan.', '出版 means publication.'],
          ['翻訳 berarti penerjemahan.', '翻訳 means translation.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V564',
    meaning: ['pencuri; maling', 'thief; burglar; robber'],
    usage: [
      'Menyebut pencuri atau pembobol rumah/toko. Sangat sering muncul bersama kalimat pasif kerugian (迷惑の受け身) di JLPT N4: 泥棒に入られる (kemasukan maling) dan 泥棒に財布を盗まれる (dompet dicuri maling).',
      'Refers to a thief or burglar. Frequently appears in JLPT N4 adversity passive sentences: 泥棒に入られる (have a burglar break into one’s house) and 泥棒に財布を盗まれる (have one’s wallet stolen by a thief).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '留守[るす]の間[あいだ]に家[いえ]に泥棒[どろぼう]に入[はい]られる', translation: ['rumah kemasukan pencuri saat sedang tidak ada orang', 'to have a burglar break into the house while away'] },
        { ja: '泥棒[どろぼう]に自転車[じてんしゃ]を盗[ぬす]まれる', translation: ['sepeda dicuri oleh pencuri', 'to have one’s bicycle stolen by a thief'] },
      ],
      trap: {
        wrong: ['泥棒が入りました (tanpa nuansa kerugian pembicara)', '泥棒が入りました (active, lacks speaker-affected nuance)'],
        right: ['留守の間に泥棒に入られました', '留守の間に泥棒に入られました'],
        note: [
          'Perhatikan bentuk pasif khas N4: 家に泥棒に入られた (rumah saya kemasukan maling). Pelaku ditandai に dan verba 入る berubah ke pasif 入られる untuk mengekspresikan kerugian yang dialami pembicara!',
          'Note the classic N4 adversity passive: 泥棒に入られた ("a burglar broke into my place"). The agent takes に and even intransitive 入る becomes passive 入られる to show the speaker suffered from it.',
        ],
      },
      kanjiLinks: [
        { character: '泥', meaning: ['lumpur', 'mud'] },
        { character: '棒', meaning: ['tongkat; batang', 'rod; stick'] },
      ],
    },
    examples: [
      {
        context: ['Pengalaman buruk', 'Bad experience'],
        ja: '旅行[りょこう]から帰[かえ]ったら、留守[るす]の間[あいだ]に泥棒[どろぼう]に入[はい]られていて驚[おどろ]きました。',
        translation: ['Saat pulang dari berwisata, saya kaget ternyata rumah kemasukan pencuri selama ditinggal pergi.', 'When I got back from my trip, I was shocked to find a burglar had broken in while I was away.'],
      },
      {
        context: ['Keamanan rumah', 'Home security'],
        ja: '泥棒[どろぼう]に入[はい]られないように、少[すこ]しの外出[がいしゅつ]でも必[かなら]ず窓[まど]の鍵[かぎ]を閉[し]めます。',
        translation: ['Agar tidak kemasukan pencuri, meski keluar sebentar pun saya selalu mengunci jendela.', 'To keep burglars out, I always lock the windows even if I’m only stepping out briefly.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 泥棒[どろぼう].', 'Choose the correct reading for 泥棒[どろぼう].'],
        '泥棒[どろぼう]',
        [
          ['どろぼう', 'どろぼう'],
          ['どろぼ', 'どろぼ'],
          ['とろぼう', 'とろぼう'],
          ['でいぼう', 'でいぼう'],
        ],
        0,
        [
          ['Benar! 泥棒 dibaca どろぼう (dengan vokal panjang ぼう).', 'Correct! 泥棒 is read どろぼう (with long ぼう).'],
          ['棒 dibaca panjang ぼう, bukan ぼ.', '棒 has a long vowel ぼう, not ぼ.'],
          ['泥 dibaca bersuara どろ, bukan とろ.', '泥 is voiced どろ, not とろ.'],
          ['Kata 泥棒 memakai bacaan khusus どろぼう.', '泥棒 uses the established reading どろぼう.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Semalam toko roti di ujung jalan kemasukan pencuri sehingga mesin kasirnya dibobol. Lengkapi kalimat pasifnya.', 'Last night a burglar broke into the bakery down the street and emptied the cash register. Complete the passive sentence.'],
        'きのうの夜[よる]、近所[きんじょ]のパン屋[や]が（　）に入[はい]られたそうです。',
        [
          ['泥棒[どろぼう]', '泥棒[どろぼう]'],
          ['作者[さくしゃ]', '作者[さくしゃ]'],
          ['拍手[はくしゅ]', '拍手[はくしゅ]'],
          ['伝統[でんとう]', '伝統[でんとう]'],
        ],
        0,
        [
          ['Benar! 泥棒に入られた adalah pola pasif baku untuk "kemasukan pencuri".', 'Correct! 泥棒に入られた is the standard adversity passive for "was broken into by a burglar".'],
          ['作者 adalah pencipta karya.', '作者 means creator of a work.'],
          ['拍手 berarti tepuk tangan.', '拍手 means applause.'],
          ['伝統 berarti tradisi.', '伝統 means tradition.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V565',
    meaning: ['terdampak bencana; menjadi korban bencana alam', 'suffering from a disaster; being disaster-stricken'],
    usage: [
      'Menyatakan keadaan terkena dampak bencana alam seperti gempa bumi, banjir, atau topan (地震で被災する = terdampak gempa, 被災地 = wilayah terdampak bencana, 被災者 = korban bencana). Dapat ditambah する.',
      'Describes being hit by a natural disaster such as an earthquake, flood, or typhoon (地震で被災する = be hit by an earthquake, 被災地 = disaster-affected area, 被災者 = disaster victims). Pairs with する.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '被災[ひさい]地[ち]へ支援[しえん]物資[ぶっし]を送[おく]る', translation: ['mengirim barang bantuan ke wilayah terdampak bencana', 'to send relief supplies to the disaster-stricken area'] },
        { ja: '大雨[おおあめ]で被災[ひさい]した住民[じゅうみん]を支援[しえん]する', translation: ['membantu warga yang terdampak hujan deras', 'to support residents affected by the heavy rain'] },
      ],
      kanjiLinks: [
        { character: '被', meaning: ['terkena; mengalami', 'suffer; incur'] },
        { character: '災', meaning: ['bencana; musibah', 'disaster; calamity'] },
      ],
    },
    examples: [
      {
        context: ['Kegiatan relawan', 'Volunteer activity'],
        ja: '大学生[だいがくせい]のときにボランティアとして被災[ひさい]地[ち]を訪[おとず]れ、片付[かたづ]けを手伝[てつだ]いました。',
        translation: ['Waktu kuliah saya mengunjungi daerah terdampak bencana sebagai relawan dan membantu bersih-bersih.', 'In college I visited the disaster-stricken area as a volunteer and helped with cleanup.'],
      },
      {
        context: ['Penggalangan dana', 'Fundraising'],
        ja: '駅前[えきまえ]で、地震[じしん]で被災[ひさい]した方々[かたがた]のための募金[ぼきん]活動[かつどう]が行[おこな]われています。',
        translation: ['Di depan stasiun sedang diadakan penggalangan dana bagi para korban terdampak gempa.', 'A fundraising drive is underway outside the station for people affected by the earthquake.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 被災[ひさい].', 'Choose the correct reading for 被災[ひさい].'],
        '被災[ひさい]',
        [
          ['ひさい', 'ひさい'],
          ['ひがい', 'ひがい'],
          ['ひざい', 'ひざい'],
          ['びさい', 'びさい'],
        ],
        0,
        [
          ['Benar! 被災 dibaca ひさい.', 'Correct! 被災 is read ひさい.'],
          ['ひがい adalah 被害 (kerugian/kerusakan).', 'ひがい is 被害 (damage/harm).'],
          ['災 dibaca さ(い) tanpa tenten.', '災 is unvoiced さい.'],
          ['被 dibaca ひ tanpa tenten.', '被 is unvoiced ひ.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Sekolah mengumpulkan selimut dan air mineral untuk dikirim kepada warga yang daerahnya diterjang banjir besar. Lengkapi kalimatnya.', 'The school collects blankets and bottled water for residents whose town was hit by major flooding. Complete the sentence.'],
        '洪水[こうずい]で（　）した地域[ちいき]に送[おく]るため、学校[がっこう]で毛布[もうふ]や水[みず]を集[あつ]めました。',
        [
          ['被災[ひさい]', '被災[ひさい]'],
          ['受賞[じゅしょう]', '受賞[じゅしょう]'],
          ['開催[かいさい]', '開催[かいさい]'],
          ['招待[しょうたい]', '招待[しょうたい]'],
        ],
        0,
        [
          ['Benar! 洪水で被災した地域 berarti wilayah yang terdampak bencana banjir.', 'Correct! 洪水で被災した地域 means the area hit by the flood disaster.'],
          ['受賞 berarti menerima penghargaan.', '受賞 means winning an award.'],
          ['開催 berarti penyelenggaraan acara.', '開催 means holding an event.'],
          ['招待 berarti undangan.', '招待 means invitation.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V566',
    meaning: ['mencuri; mengambil tanpa izin', 'to steal; to rob'],
    usage: [
      'Verba transitif untuk mengambil barang, uang, atau data milik orang lain secara ilegal (財布を盗む = mencuri dompet). Di tingkat N4 sangat sering dijumpai dalam bentuk pasif 盗まれる (dicuri: 自転車を盗まれた = sepeda saya dicuri).',
      'Transitive verb meaning to steal money, belongings, or data (財布を盗む = steal a wallet). Very frequently used in the passive 盗まれる at N4 (自転車を盗まれた = had my bicycle stolen).',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'transitive',
      collocations: [
        { ja: '人混[ひとご]みの中[なか]でカバンから財布[さいふ]を盗[ぬす]まれる', translation: ['dompet dicuri dari tas di tengah keramaian', 'to have one’s wallet stolen from a bag in a crowd'] },
        { ja: '鍵[かぎ]をかけ忘[わす]れた自転車[じてんしゃ]を盗[ぬす]まれる', translation: ['sepeda yang lupa dikunci dicuri orang', 'to have an unlocked bicycle stolen'] },
      ],
      kanjiLinks: [
        { character: '盗', meaning: ['mencuri', 'steal'] },
      ],
    },
    examples: [
      {
        context: ['Wisata ke luar negeri', 'Traveling abroad'],
        ja: '海外[かいがい]旅行[りょこう]では、パスポートを盗[ぬす]まれないように前[まえ]かけのバッグに入[い]れています。',
        translation: ['Saat berwisata ke luar negeri, saya menyimpan paspor di tas selempang depan agar tidak dicuri.', 'When traveling abroad, I keep my passport in a front crossbody bag so it doesn’t get stolen.'],
      },
      {
        context: ['Di sekolah', 'At school'],
        ja: '傘立[かさた]てに置[お]いておいた新[あたら]しい傘[かさ]を誰[だれ]かに盗[ぬす]まれてしまいました。',
        translation: ['Payung baru yang saya taruh di rak payung dicuri seseorang.', 'Someone stole the new umbrella I left in the umbrella stand.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 盗[ぬす]む.', 'Choose the correct reading for 盗[ぬす]む.'],
        '盗[ぬす]む',
        [
          ['ぬすむ', 'ぬすむ'],
          ['とうむ', 'とうむ'],
          ['つつむ', 'つつむ'],
          ['すすむ', 'すすむ'],
        ],
        0,
        [
          ['Benar! 盗む dibaca ぬすむ.', 'Correct! 盗む is read ぬすむ.'],
          ['とう adalah bacaan on dalam kata seperti 窃盗 (せっとう), bukan verba 盗む.', 'とう is the on-reading in compounds like 窃盗, not the verb reading.'],
          ['つつむ adalah 包む (membungkus).', 'つつむ is 包む (to wrap).'],
          ['すすむ adalah 進む (maju).', 'すすむ is 進む (to advance).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Di kereta yang penuh sesak, teman Anda baru sadar ponsel di saku mantelnya telah dicuri orang. Lengkapi kalimat pasifnya.', 'On a packed train, your friend realizes someone stole the phone from their coat pocket. Complete the passive sentence.'],
        '満員[まんいん]電車[でんしゃ]の中[なか]で、コートのポケットからスマホを（　）しまいました。',
        [
          ['盗[ぬす]まれて', '盗[ぬす]まれて'],
          ['褒[ほ]められて', '褒[ほ]められて'],
          ['招[まね]かれて', '招[まね]かれて'],
          ['許[ゆる]されて', '許[ゆる]されて'],
        ],
        0,
        [
          ['Benar! スマホを盗まれてしまった adalah bentuk pasif "ponselnya dicuri".', 'Correct! スマホを盗まれてしまった is the passive form for "had their smartphone stolen".'],
          ['褒められる berarti dipuji.', '褒められる means to be praised.'],
          ['招かれる berarti diundang.', '招かれる means to be invited.'],
          ['許される berarti dimaafkan/diizinkan.', '許される means to be forgiven/permitted.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V567',
    meaning: ['memarahi; menegur keras (demi kebaikan / mendidik)', 'to scold; to reprimand; to tell off'],
    usage: [
      'Menyatakan tindakan menegur atau memarahi bawahan, murid, atau anak karena kesalahan/perilaku buruk dengan tujuan memperbaiki atau mendidik (子供を叱る, 先生に叱られる = dimarahi guru).',
      'Means scolding or reprimanding a child, student, or junior over a mistake or misbehavior, typically with the aim of guiding or correcting them (先生に叱られる = get scolded by the teacher).',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'transitive',
      collocations: [
        { ja: '危[あぶ]ないことをした子供[こども]を厳[きび]しく叱[しか]る', translation: ['menegur keras anak yang melakukan hal berbahaya', 'to firmly scold a child who did something dangerous'] },
        { ja: '遅刻[ちこく]して上司[じょうし]に叱[しか]られる', translation: ['dimarahi atasan karena terlambat', 'to get reprimanded by one’s boss for being late'] },
      ],
      nuance: [
        {
          compareTerm: '怒る',
          compareReading: 'おこる',
          diff: [
            '怒る mengekspresikan emosi marah dari dalam diri (bisa marah pada siapa saja atau keadaan). 叱る adalah tindakan lisan menegur pihak yang lebih muda/bawahan agar memperbaiki kesalahannya; karena itu jarang dipakai untuk menegur atasan atau orang tua sendiri.',
            '怒る expresses the emotion of anger itself. 叱る is the act of scolding a child, student, or subordinate to correct their behavior—so you would not normally use 叱る toward your own boss or parents.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '叱', meaning: ['memarahi; menegur', 'scold; reprove'] },
      ],
    },
    examples: [
      {
        context: ['Kenangan masa kecil', 'Childhood memory'],
        ja: '子供[こども]のころ、弟[おとうと]のおもちゃを壊[こわ]して母[はは]にひどく叱[しか]られました。',
        translation: ['Waktu kecil, saya pernah dimarahi habis-habisan oleh ibu karena merusak mainan adik.', 'When I was a kid, my mom scolded me severely for breaking my little brother’s toy.'],
      },
      {
        context: ['Pendidikan anak', 'Parenting'],
        ja: 'ただ感情[かんじょう]的[てき]に叱[しか]るのではなく、なぜ悪[わる]いのか理由[りゆう]を伝[つた]えるようにしています。',
        translation: ['Alih-alih memarahi secara emosional, saya berusaha menjelaskan mengapa perbuatannya salah.', 'Rather than scolding emotionally, I try to explain why what they did was wrong.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 叱[しか]る.', 'Choose the correct reading for 叱[しか]る.'],
        '叱[しか]る',
        [
          ['しかる', 'しかる'],
          ['おこる', 'おこる'],
          ['ほめる', 'ほめる'],
          ['ゆるす', 'ゆるす'],
        ],
        0,
        [
          ['Benar! 叱る dibaca しかる.', 'Correct! 叱る is read しかる.'],
          ['おこる adalah bacaan 怒る (marah).', 'おこる is the reading of 怒る (to get angry).'],
          ['ほめる adalah 褒める (memuji), lawan kata 叱る.', 'ほめる is 褒める (to praise), the antonym of 叱る.'],
          ['ゆるす adalah 許す (memaafkan).', 'ゆるす is 許す (to forgive).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Karena lupa mengerjakan tugas dan mengobrol di kelas, murid itu ditegur keras oleh wali kelasnya. Lengkapi kalimat pasifnya.', 'For forgetting homework and chatting in class, the student got sternly scolded by the homeroom teacher. Complete the passive sentence.'],
        '授業中[じゅぎょうちゅう]にスマホを見[み]ていて、先生[せんせい]に厳[きび]しく（　）しまいました。',
        [
          ['叱[しか]られて', '叱[しか]られて'],
          ['褒[ほ]められて', '褒[ほ]められて'],
          ['建[た]てられて', '建[た]てられて'],
          ['名[な]づけられて', '名[な]づけられて'],
        ],
        0,
        [
          ['Benar! 先生に厳しく叱られてしまった berarti dimarahi keras oleh guru.', 'Correct! 先生に厳しく叱られてしまった means got sternly scolded by the teacher.'],
          ['褒められる berarti dipuji.', '褒められる means to be praised.'],
          ['建てられる berarti dibangun.', '建てられる means to be built.'],
          ['名づけられる berarti diberi nama.', '名づけられる means to be named.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V568',
    meaning: ['memuji; mengapresiasi', 'to praise; to compliment; to commend'],
    usage: [
      'Lawan kata 叱る. Menyatakan tindakan memuji usaha, hasil karya, kemampuan, atau sikap baik seseorang (成績を褒める = memuji nilai, 上司に褒められる = dipuji atasan). Sangat sering muncul dalam bentuk pasif positif 褒められる.',
      'Antonym of 叱る. Means praising someone’s effort, work, skill, or character (成績を褒める, 上司に褒められる = be praised by one’s boss). Very common in the passive form 褒められる.',
    ],
    guide: {
      pos: 'verb-2',
      transitivity: 'transitive',
      collocations: [
        { ja: '発表[はっぴょう]が上手[じょうず]だったと先生[せんせい]に褒[ほ]められる', translation: ['dipuji guru karena presentasinya bagus', 'to be praised by the teacher for a good presentation'] },
        { ja: '相手[あいて]の良[よ]いところを見[み]つけて褒[ほ]める', translation: ['menemukan kelebihan orang lain lalu memujinya', 'to notice someone’s strengths and compliment them'] },
      ],
      kanjiLinks: [
        { character: '褒', meaning: ['memuji', 'praise'] },
      ],
    },
    examples: [
      {
        context: ['Di kantor', 'At the office'],
        ja: '丁寧[ていねい]にまとめた資料[しりょう]を部長[ぶちょう]に褒[ほ]められて、次[つぎ]の仕事[しごと]へのやる気[き]が出[で]ました。',
        translation: ['Dipuji kepala bagian atas materi yang saya susun rapi membuat saya bersemangat untuk pekerjaan berikutnya.', 'Being praised by the manager for my well-organized materials motivated me for the next task.'],
      },
      {
        context: ['Masak di rumah', 'Cooking at home'],
        ja: '初[はじ]めて作[つく]ったカレーを家族[かぞく]みんなが「おいしい」と褒[ほ]めてくれました。',
        translation: ['Seluruh keluarga memuji kari yang pertama kali saya buat dengan mengatakan rasanya enak.', 'My whole family complimented the first curry I ever made, saying it was delicious.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 褒[ほ]める.', 'Choose the correct reading for 褒[ほ]める.'],
        '褒[ほ]める',
        [
          ['ほめる', 'ほめる'],
          ['しかる', 'しかる'],
          ['とめる', 'とめる'],
          ['しめる', 'しめる'],
        ],
        0,
        [
          ['Benar! 褒める dibaca ほめる.', 'Correct! 褒める is read ほめる.'],
          ['しかる adalah 叱る (memarahi), lawan kata 褒める.', 'しかる is 叱る (to scold), the opposite of 褒める.'],
          ['とめる adalah 止める (menghentikan).', 'とめる is 止める (to stop).'],
          ['しめる adalah 閉める (menutup).', 'しめる is 閉める (to close).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Saat bertamu ke rumah rekan Jepang, Anda memuji penataan bunganya yang indah dan membuat tuan rumah tersenyum senang. Lengkapi kalimatnya.', 'Visiting a Japanese colleague’s home, you compliment their lovely flower arrangement, bringing a smile to their face. Complete the sentence.'],
        '玄関[げんかん]に飾[かざ]ってあった花[はな]がとてもきれいだったので、思[おも]わず（　）ました。',
        [
          ['褒[ほ]め', '褒[ほ]め'],
          ['叱[しか]り', '叱[しか]り'],
          ['盗[ぬす]み', '盗[ぬす]み'],
          ['許[ゆる]し', '許[ゆる]し'],
        ],
        0,
        [
          ['Benar! 思わず褒めました berarti spontan memujinya.', 'Correct! 思わず褒めました means couldn’t help complimenting it.'],
          ['叱る berarti memarahi.', '叱る means to scold.'],
          ['盗む berarti mencuri.', '盗む means to steal.'],
          ['許す berarti memaafkan.', '許す means to forgive.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V569',
    meaning: ['memberi nama; menamai', 'to name; to call; to christen'],
    usage: [
      'Menyatakan tindakan memberi nama pada bayi, hewan peliharaan, produk, tempat, atau karya seni (犬をポチと名づける = menamai anjing itu Pochi). Sering dipakai dalam bentuk pasif 〜と名づけられる (dinamai ...).',
      'Means giving a name to a baby, pet, product, place, or artwork (犬をポチと名づける). Frequently appears in the passive 〜と名づけられる ("is named ...").',
    ],
    guide: {
      pos: 'verb-2',
      transitivity: 'transitive',
      collocations: [
        { ja: '生[う]まれた子供[こども]に「春[はる]」と名[な]づける', translation: ['memberi nama "Haru" pada bayi yang baru lahir', 'to name a newborn child "Haru"'] },
        { ja: '発見者[はっけんしゃ]の名前[なまえ]にちなんで名[な]づけられる', translation: ['dinamai berdasarkan nama penemunya', 'to be named after its discoverer'] },
      ],
      trap: {
        wrong: ['なずける / なつける', 'なずける / なつける'],
        right: ['なづける (名づける / 名付ける)', 'なづける (名づける / 名付ける)'],
        note: [
          'Hati-hati pada rendaku づ: bacaannya adalah なづける (dengan づ, bukan ず maupun つ)! Bentuk kanjinya bisa ditulis 名づける atau 名付ける.',
          'Watch the kana spelling: 名づける is spelled with づ (なづける), not ず or つ. It can be written either 名づける or 名付ける.',
        ],
      },
      kanjiLinks: [
        { character: '名', meaning: ['nama', 'name'] },
      ],
    },
    examples: [
      {
        context: ['Memelihara hewan', 'Raising a pet'],
        ja: '雪[ゆき]のように毛[け]が真[ま]っ白[しろ]なので、その子犬[こいぬ]を「シロ」と名[な]づけました。',
        translation: ['Karena bulunya putih bersih seperti salju, kami menamai anak anjing itu "Shiro".', 'Because its fur was snow-white, we named the puppy "Shiro".'],
      },
      {
        context: ['Tur sejarah', 'History tour'],
        ja: 'この橋[はし]は、建設[けんせつ]された時代[じだい]の年号[ねんごう]から「明治橋[めいじばし]」と名[な]づけられました。',
        translation: ['Jembatan ini dinamai "Jembatan Meiji" berdasarkan nama era ketika dibangun.', 'This bridge was named "Meiji Bridge" after the era in which it was built.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 名[な]づける.', 'Choose the correct reading for 名[な]づける.'],
        '名[な]づける',
        [
          ['なづける', 'なづける'],
          ['めいづける', 'めいづける'],
          ['なつける', 'なつける'],
          ['なずける', 'なずける'],
        ],
        0,
        [
          ['Benar! 名づける dibaca なづける dengan rendaku づ.', 'Correct! 名づける is read なづける with voiced づ.'],
          ['名 di verba ini memakai bacaan kun な, bukan めい.', '名 takes the kun-reading な here, not めい.'],
          ['づける mengalami rendaku menjadi づ, bukan つ.', 'づける voices to づ, not つ.'],
          ['Ejaan kana baku memakai づ (dari 付ける), bukan ず.', 'Standard kana spelling uses づ (from 付ける), not ず.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Setelah menemukan spesies bunga baru di pegunungan, para peneliti memberinya nama berdasarkan lokasi ditemukannya. Lengkapi kalimat pasifnya.', 'After discovering a new mountain flower species, researchers named it after the place where it was found. Complete the passive sentence.'],
        'その珍[めずら]しい花[はな]は、見[み]つかった山[やま]の名前[なまえ]をとって「白山[はくさん]草[そう]」と（　）ました。',
        [
          ['名[な]づけられ', '名[な]づけられ'],
          ['盗[ぬす]まれ', '盗[ぬす]まれ'],
          ['叱[しか]られ', '叱[しか]られ'],
          ['建[た]てられ', '建[た]てられ'],
        ],
        0,
        [
          ['Benar! 〜と名づけられました berarti dinamai demikian.', 'Correct! 〜と名づけられました means was named that.'],
          ['盗まれる berarti dicuri.', '盗まれる means to be stolen.'],
          ['叱られる berarti dimarahi.', '叱られる means to be scolded.'],
          ['建てられる berarti dibangun.', '建てられる means to be built.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V570',
    meaning: ['undangan; mengundang (acara resmi / pesta / tamu kehormatan)', 'invitation; inviting (to an event or party)'],
    usage: [
      'Menyebut undangan ke pesta pernikahan, jamuan makan, konser, atau acara resmi (結婚式に招待する = mengundang ke pernikahan, 招待状 = kartu undangan). Biasanya menyiratkan pihak pengundang menanggung jamuan atau tiket tamu. Dapat ditambah する.',
      'Refers to inviting someone to a wedding, dinner party, concert, or formal event (結婚式に招待する, 招待状 = invitation card), often implying the host treats the guest. Pairs with する.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '親[した]しい友人[ゆうじん]を結婚式[けっこんしき]に招待[しょうたい]する', translation: ['mengundang sahabat dekat ke upacara pernikahan', 'to invite close friends to a wedding'] },
        { ja: '新[あたら]しい家[いえ]のホームパーティーに招待[しょうたい]される', translation: ['diundang ke pesta syukuran rumah baru', 'to be invited to a housewarming party'] },
      ],
      kanjiLinks: [
        { character: '招', meaning: ['mengundang; memanggil', 'invite; beckon'] },
        { character: '待', meaning: ['menjamu; menunggu', 'treat; wait'] },
      ],
    },
    examples: [
      {
        context: ['Kartu undangan', 'Invitation card'],
        ja: '大学[だいがく]時代[じだい]のゼミの先輩[せんぱい]から、結婚式[けっこんしき]の招待状[しょうたいじょう]が届[とど]きました。',
        translation: ['Surat undangan pernikahan tiba dari senior seminar saya semasa kuliah.', 'A wedding invitation arrived from a senior in my university seminar.'],
      },
      {
        context: ['Acara budaya', 'Cultural event'],
        ja: '地元[じもと]の音楽祭[おんがくさい]に海外[かいがい]のオーケストラが特別[とくべつ]ゲストとして招待[しょうたい]されました。',
        translation: ['Orkestra dari luar negeri diundang sebagai tamu istimewa dalam festival musik setempat.', 'An overseas orchestra was invited as a special guest to the local music festival.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 招待[しょうたい].', 'Choose the correct reading for 招待[しょうたい].'],
        '招待[しょうたい]',
        [
          ['しょうたい', 'しょうたい'],
          ['しょたい', 'しょたい'],
          ['しょうだい', 'しょうだい'],
          ['しょうかい', 'しょうかい'],
        ],
        0,
        [
          ['Benar! 招待 dibaca しょうたい.', 'Correct! 招待 is read しょうたい.'],
          ['招 dibaca panjang しょう, bukan しょ.', '招 has a long vowel しょう, not しょ.'],
          ['待 dibaca たい tanpa tenten.', '待 is unvoiced たい.'],
          ['しょうかい adalah 紹介 (perkenalan).', 'しょうかい is 紹介 (introduction).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Teman Anda baru pindah ke rumah baru dan mengundang Anda datang makan malam akhir pekan ini. Lengkapi kalimat pasifnya.', 'Your friend just moved into a new house and invited you over for dinner this weekend. Complete the passive sentence.'],
        '今度[こんど]の日曜日[にちようび]、新居[しんきょ]に引[ひ]っ越[こ]した友達[ともだち]の家[いえ]に（　）されました。',
        [
          ['招待[しょうたい]', '招待[しょうたい]'],
          ['批判[ひはん]', '批判[ひはん]'],
          ['裁判[さいばん]', '裁判[さいばん]'],
          ['被災[ひさい]', '被災[ひさい]'],
        ],
        0,
        [
          ['Benar! 友達の家に招待されました berarti diundang ke rumah teman.', 'Correct! 友達の家に招待されました means I was invited to my friend’s house.'],
          ['批判 berarti kritik.', '批判 means criticism.'],
          ['裁判 berarti persidangan.', '裁判 means court trial.'],
          ['被災 berarti terdampak bencana.', '被災 means hit by a disaster.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V571',
    meaning: ['mengundang (tamu / pembicara); mengundang / memicu (akibat)', 'to invite; to beckon; to cause / bring about'],
    usage: [
      'Memiliki dua makna penting di N4: (1) mengundang tamu atau pembicara dengan hormat (講師を招く = mengundang pembicara, 客を招く = mengundang tamu), dan (2) memicu hasil buruk secara kiasan (誤解を招く = mengundang salah paham, 事故を招く = memicu kecelakaan).',
      'Has two key N4 senses: (1) politely inviting a guest or speaker (講師を招く, 客を招く), and (2) figuratively bringing about an unwanted consequence (誤解を招く = invite misunderstanding, 事故を招く = cause an accident).',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'transitive',
      collocations: [
        { ja: '講演会[こうえんかい]に有名[ゆうめい]な研究者[けんきゅうしゃ]を招[まね]く', translation: ['mengundang peneliti terkenal ke acara kuliah umum', 'to invite a renowned researcher to a lecture'] },
        { ja: '説明[せつめい]不足[ぶそく]が誤解[ごかい]を招[まね]く', translation: ['kurangnya penjelasan mengundang kesalahpahaman', 'insufficient explanation invites misunderstanding'] },
      ],
      nuance: [
        {
          compareTerm: '招待する',
          compareReading: 'しょうたいする',
          diff: [
            '招待する khusus untuk mengundang orang ke pesta, jamuan, atau acara dengan menjamu tamu. 招く selain untuk mengundang tamu/pembicara dengan gaya lebih elegan, juga dapat dipakai untuk hal abstrak seperti 誤解を招く (mengundang salah paham) atau 幸運を招く (mendatangkan keberuntungan, seperti 招き猫).',
            '招待する is specifically for inviting people to a party or event as hosted guests. 招く sounds slightly more refined for guests/speakers and also works figuratively for bringing on abstract outcomes (誤解を招く, 幸運を招く).',
          ],
        },
      ],
      kanjiLinks: [
        { character: '招', meaning: ['mengundang; melambai', 'invite; beckon'] },
      ],
    },
    examples: [
      {
        context: ['Acara sekolah', 'School event'],
        ja: '創立[そうりつ]五十[ごじゅう]周年[しゅうねん]の式典[しきてん]に、卒業生[そつぎょうせい]の音楽家[おんがくか]を招[まね]いて演奏[えんそう]してもらいました。',
        translation: ['Untuk upacara ulang tahun ke-50 sekolah, kami mengundang musisi alumni untuk tampil.', 'For the school’s 50th anniversary ceremony, we invited an alumnus musician to perform.'],
      },
      {
        context: ['Peringatan keselamatan', 'Safety warning'],
        ja: '少[すこ]しの油断[ゆだん]が大[おお]きな事故[じこ]を招[まね]くことがあるので、確認[かくにん]を怠[おこた]らないでください。',
        translation: ['Kelengahan kecil bisa mengundang kecelakaan besar, jadi jangan pernah melewatkan pemeriksaan.', 'A moment of carelessness can lead to a major accident, so never skip your checks.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 招[まね]く.', 'Choose the correct reading for 招[まね]く.'],
        '招[まね]く',
        [
          ['まねく', 'まねく'],
          ['しょうく', 'しょうく'],
          ['とどく', 'とどく'],
          ['みちびく', 'みちびく'],
        ],
        0,
        [
          ['Benar! 招く dibaca まねく.', 'Correct! 招く is read まねく.'],
          ['しょう adalah bacaan on dalam 招待, bukan verba 招く.', 'しょう is the on-reading in 招待, not the verb reading.'],
          ['とどく adalah 届く (sampai/tiba).', 'とどく is 届く (to arrive).'],
          ['みちびく adalah 導く (membimbing).', 'みちびく is 導く (to guide).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Pada seminar lingkungan bulan depan, panitia mengundang seorang pakar iklim sebagai pembicara utama. Lengkapi kalimatnya.', 'For next month’s environmental seminar, the committee invites a climate expert as keynote speaker. Complete the sentence.'],
        '来月[らいげつ]のシンポジウムでは、海外[かいがい]から専門家[せんもんか]を（　）お話[はなし]を聞[き]きます。',
        [
          ['招[まね]いて', '招[まね]いて'],
          ['叱[しか]って', '叱[しか]って'],
          ['盗[ぬす]んで', '盗[ぬす]んで'],
          ['建[た]てて', '建[た]てて'],
        ],
        0,
        [
          ['Benar! 専門家を招いて berarti mengundang pakar sebagai narasumber.', 'Correct! 専門家を招いて means inviting an expert as a guest speaker.'],
          ['叱る berarti memarahi.', '叱る means to scold.'],
          ['盗む berarti mencuri.', '盗む means to steal.'],
          ['建てる berarti mendirikan bangunan.', '建てる means to build a structure.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V572',
    meaning: ['perkenalan; pengantar; rekomendasi', 'introduction; presentation; referral'],
    usage: [
      'Menyebut tindakan memperkenalkan seseorang kepada orang lain (友達を紹介する, 自己紹介 = perkenalan diri) maupun memperkenalkan tempat, buku, atau produk (おすすめの本を紹介する). Dapat ditambah する.',
      'Refers to introducing one person to another (友達を紹介する, 自己紹介 = self-introduction) as well as introducing or recommending a book, restaurant, or product (おすすめの本を紹介する). Pairs with する.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '新[あたら]しいメンバーをチームのみんなに紹介[しょうかい]する', translation: ['memperkenalkan anggota baru kepada seluruh tim', 'to introduce a new member to the whole team'] },
        { ja: '知人[ちじん]の紹介[しょうかい]でいい歯医者[はいしゃ]を見[み]つける', translation: ['menemukan dokter gigi yang bagus lewat rekomendasi kenalan', 'to find a good dentist through an acquaintance’s referral'] },
      ],
      kanjiLinks: [
        { character: '紹', meaning: ['memperkenalkan; meneruskan', 'introduce; inherit'] },
        { character: '介', meaning: ['menjadi perantara', 'mediate; assist'] },
      ],
    },
    examples: [
      {
        context: ['Acara majalah', 'Magazine feature'],
        ja: 'このテレビ番組[ばんぐみ]では、毎週[まいしゅう]日本[にほん]各地[かくち]の隠[かく]れた名店[めいてん]を紹介[しょうかい]しています。',
        translation: ['Acara televisi ini setiap minggu memperkenalkan restoran tersembunyi yang terkenal di berbagai penjuru Jepang.', 'This TV show introduces hidden culinary gems from across Japan every week.'],
      },
      {
        context: ['Mencari kerja paruh waktu', 'Finding a part-time job'],
        ja: '先輩[せんぱい]の紹介[しょうかい]で、大学[だいがく]の近[ちか]くの喫茶店[きっさてん]でアルバイトを始[はじ]めました。',
        translation: ['Atas rekomendasi senior, saya mulai kerja paruh waktu di kedai kopi dekat kampus.', 'Through a senior’s referral, I started a part-time job at a coffee shop near campus.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 紹介[しょうかい].', 'Choose the correct reading for 紹介[しょうかい].'],
        '紹介[しょうかい]',
        [
          ['しょうかい', 'しょうかい'],
          ['しょうたい', 'しょうたい'],
          ['しょかい', 'しょかい'],
          ['しょうがい', 'しょうがい'],
        ],
        0,
        [
          ['Benar! 紹介 dibaca しょうかい.', 'Correct! 紹介 is read しょうかい.'],
          ['しょうたい adalah 招待 (undangan).', 'しょうたい is 招待 (invitation).'],
          ['しょかい adalah 初回 (kali pertama).', 'しょかい is 初回 (first time).'],
          ['しょうがい adalah 生涯 (sepanjang hayat) atau 障害 (hambatan).', 'しょうがい is 生涯 (lifetime) or 障害 (obstacle).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Di kelas bahasa Jepang, setiap siswa bergiliran memperkenalkan makanan khas dari daerah asalnya. Lengkapi kalimatnya.', 'In Japanese class, each student takes a turn introducing a specialty dish from their hometown. Complete the sentence.'],
        'スピーチの時間[じかん]に、自分[じぶん]の故郷[ふるさと]の有名[ゆうめい]な料理[りょうり]をクラスのみんなに（　）しました。',
        [
          ['紹介[しょうかい]', '紹介[しょうかい]'],
          ['批判[ひはん]', '批判[ひはん]'],
          ['建設[けんせつ]', '建設[けんせつ]'],
          ['被災[ひさい]', '被災[ひさい]'],
        ],
        0,
        [
          ['Benar! 料理をクラスのみんなに紹介する berarti memperkenalkan masakan kepada teman sekelas.', 'Correct! 料理をクラスのみんなに紹介する means introducing the dish to classmates.'],
          ['批判 berarti mengkritik.', '批判 means criticizing.'],
          ['建設 berarti membangun infrastruktur/gedung.', '建設 means constructing buildings/infrastructure.'],
          ['被災 berarti terdampak bencana.', '被災 means suffering a disaster.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V573',
    meaning: ['penemuan (sesuatu yang sudah ada namun baru diketahui)', 'discovery; finding'],
    usage: [
      'Menyebut penemuan benda, fakta, hukum alam, bintang, atau peninggalan sejarah yang sebenarnya sudah ada sebelumnya tetapi baru pertama kali ditemukan manusia (新しい星を発見する, 遺跡が発見される). Dapat ditambah する.',
      'Refers to discovering something that already existed in nature or history—such as a star, ruin, fact, or species—for the first time (新しい星を発見する, 遺跡が発見される). Pairs with する.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '工事[こうじ]現場[げんば]から古[ふる]い土器[どき]が発見[はっけん]される', translation: ['tembikar kuno ditemukan di lokasi proyek konstruksi', 'ancient pottery is discovered at a construction site'] },
        { ja: '病気[びょうき]の早期[そうき]発見[はっけん]につなげる', translation: ['mendorong deteksi dini penyakit', 'to lead to early detection of illness'] },
      ],
      nuance: [
        {
          compareTerm: '発明',
          compareReading: 'はつめい',
          diff: [
            '発見 dipakai untuk menemukan hal yang memang sudah ada di alam atau masa lalu (bintang baru, fosil, hukum gravitasi). 発明 dipakai untuk menciptakan teknologi atau alat baru yang sebelumnya belum pernah ada (telepon, bola lampu, pesawat terbang).',
            '発見 is for discovering something that already existed (a new planet, fossil, or natural law). 発明 is for inventing a new device or technology that never existed before (the telephone or lightbulb).',
          ],
        },
      ],
      kanjiLinks: [
        { character: '発', meaning: ['muncul; membuka', 'emerge; reveal'] },
        { character: '見', meaning: ['melihat; menemukan', 'see; find'] },
      ],
    },
    examples: [
      {
        context: ['Berita sains', 'Science news'],
        ja: '深海[しんかい]の調査[ちょうさ]で、これまで知[し]られていなかった新[あたら]しい魚[さかな]が発見[はっけん]されました。',
        translation: ['Dalam ekspedisi laut dalam, ditemukan spesies ikan baru yang sebelumnya belum pernah diketahui.', 'A previously unknown species of fish was discovered during a deep-sea survey.'],
      },
      {
        context: ['Jalan-jalan di kota', 'Strolling through town'],
        ja: 'いつもと違[ちが]う道[みち]を歩[ある]いたら、雰囲気[ふんいき]のいい古本屋[ふるほんや]を発見[はっけん]しました。',
        translation: ['Saat berjalan lewat rute yang berbeda dari biasanya, saya menemukan toko buku bekas yang suasananya nyaman.', 'Taking a different route than usual, I discovered a cozy secondhand bookstore.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih pasangan kata yang tepat antara 発見 dan 発明 untuk "menemukan fosil dinosaurus di pegunungan".', 'Choose between 発見 and 発明 for "discovering dinosaur fossils in the mountains".'],
        'この山[やま]のふもとで、約[やく]一億[いちおく]年[ねん]前[まえ]の恐竜[きょうりゅう]の化石[かせき]が（　）されました。',
        [
          ['発見[はっけん]', '発見[はっけん]'],
          ['発明[はつめい]', '発明[はつめい]'],
          ['出版[しゅっぱん]', '出版[しゅっぱん]'],
          ['建設[けんせつ]', '建設[けんせつ]'],
        ],
        0,
        [
          ['Benar! Fosil sudah ada di dalam tanah sejak lama, jadi kata yang tepat adalah 発見 (penemuan).', 'Correct! Fossils already existed underground, so 発見 (discovery) is the right word.'],
          ['発明 adalah menciptakan alat/teknologi baru yang belum pernah ada.', '発明 means inventing a brand-new device or technology.'],
          ['出版 berarti penerbitan.', '出版 means publication.'],
          ['建設 berarti pembangunan gedung/jembatan.', '建設 means construction.'],
        ],
        { skill: 'form' },
      ),
      bilingualQ(
        ['Pemeriksaan kesehatan tahunan sangat penting agar gangguan kesehatan bisa dideteksi sejak tahap awal. Lengkapi kalimatnya.', 'Annual health checkups are essential so illnesses can be detected at an early stage. Complete the sentence.'],
        '毎年[まいとし]健康[けんこう]診断[しんだん]を受[う]けることは、病気[びょうき]の早期[そうき]（　）に役立[やくだ]ちます。',
        [
          ['発見[はっけん]', '発見[はっけん]'],
          ['翻訳[ほんやく]', '翻訳[ほんやく]'],
          ['拍手[はくしゅ]', '拍手[はくしゅ]'],
          ['裁判[さいばん]', '裁判[さいばん]'],
        ],
        0,
        [
          ['Benar! 病気の早期発見 berarti deteksi dini penyakit.', 'Correct! 病気の早期発見 means early detection of illness.'],
          ['翻訳 berarti penerjemahan.', '翻訳 means translation.'],
          ['拍手 berarti tepuk tangan.', '拍手 means applause.'],
          ['裁判 berarti persidangan.', '裁判 means court trial.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V574',
    meaning: ['invensi; penciptaan alat/teknologi baru', 'invention'],
    usage: [
      'Menyebut penciptaan benda, alat, mesin, atau metode baru yang sebelumnya belum ada di dunia (電球を発明する = menciptakan bola lampu, 発明家 = penemu/inventor). Sangat sering muncul dalam kalimat pasif sejarah 〜によって発明された. Dapat ditambah する.',
      'Refers to inventing a new tool, machine, or method that did not exist before (電球を発明する = invent the lightbulb, 発明家 = inventor). Often used in historical passive sentences with 〜によって発明された. Pairs with する.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '生活[せいかつ]を便利[べんり]にする新[あたら]しい道具[どうぐ]を発明[はつめい]する', translation: ['menciptakan alat baru yang memudahkan kehidupan', 'to invent a new tool that makes life easier'] },
        { ja: '印刷[いんさつ]技術[ぎじゅつ]の発明[はつめい]が世界[せかい]を変[か]える', translation: ['invensi teknologi cetak mengubah dunia', 'the invention of printing technology changes the world'] },
      ],
      kanjiLinks: [
        { character: '発', meaning: ['memunculkan; memulai', 'originate; emit'] },
        { character: '明', meaning: ['terang; jelas', 'bright; clear'] },
      ],
    },
    examples: [
      {
        context: ['Sejarah teknologi', 'History of technology'],
        ja: '飛行機[ひこうき]は二十世紀[にじっせいき]の初[はじ]めにライト兄弟[きょうだい]によって発明[はつめい]されました。',
        translation: ['Pesawat terbang diciptakan oleh Wright bersaudara pada awal abad ke-20.', 'The airplane was invented by the Wright brothers at the start of the 20th century.'],
      },
      {
        context: ['Museum sains', 'Science museum'],
        ja: 'この博物館[はくぶつかん]では、生活[せいかつ]を支[ささ]えてきたさまざまな発明[はつめい]品[ひん]を見[み]ることができます。',
        translation: ['Di museum ini kita bisa melihat berbagai barang hasil invensi yang telah menopang kehidupan.', 'At this museum, you can see various inventions that have supported everyday life.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 発明[はつめい].', 'Choose the correct reading for 発明[はつめい].'],
        '発明[はつめい]',
        [
          ['はつめい', 'はつめい'],
          ['はっめい', 'はっめい'],
          ['はつあき', 'はつあき'],
          ['はっけん', 'はっけん'],
        ],
        0,
        [
          ['Benar! 発明 dibaca はつめい (tanpa konsonan ganda っ).', 'Correct! 発明 is read はつめい (no doubled consonant っ).'],
          ['Di depan bunyi m (めい), 発 tetap dibaca はつ, bukan はっ.', 'Before m (めい), 発 stays はつ rather than contracting to はっ.'],
          ['明 memakai bacaan on めい, bukan あき.', '明 takes its on-reading めい here, not あき.'],
          ['はっけん adalah 発見 (penemuan).', 'はっけん is 発見 (discovery).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Mi instan merupakan produk praktis yang diciptakan di Jepang pada tahun 1958 dan kini dimakan di seluruh dunia. Lengkapi kalimat pasifnya.', 'Instant noodles were invented in Japan in 1958 and are now eaten worldwide. Complete the passive sentence.'],
        'インスタントラーメンは日本[にほん]で（　）され、今[いま]では世界[せかい]中[じゅう]で食[た]べられています。',
        [
          ['発明[はつめい]', '発明[はつめい]'],
          ['被災[ひさい]', '被災[ひさい]'],
          ['裁判[さいばん]', '裁判[さいばん]'],
          ['拍手[はくしゅ]', '拍手[はくしゅ]'],
        ],
        0,
        [
          ['Benar! 日本で発明された berarti diciptakan/diinvensi di Jepang.', 'Correct! 日本で発明された means was invented in Japan.'],
          ['被災 berarti terdampak bencana.', '被災 means hit by a disaster.'],
          ['裁判 berarti persidangan.', '裁判 means court trial.'],
          ['拍手 berarti tepuk tangan.', '拍手 means applause.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V575',
    meaning: ['penyelenggaraan; pelaksanaan (acara / pameran / turnamen / konferensi)', 'holding (an event, exhibition, tournament, or conference)'],
    usage: [
      'Menyatakan penyelenggaraan acara berskala resmi atau publik seperti konferensi, pameran, olimpiade, festival, atau konser (大会を開催する = menyelenggarakan turnamen, イベントが開催される = acara diselenggarakan). Lebih formal daripada 開く. Dapat ditambah する.',
      'Refers to holding an organized public event such as a conference, exhibition, tournament, or festival (大会を開催する, イベントが開催される). More formal than 開く. Pairs with する.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '四年[よねん]に一度[いちど]国際[こくさい]大会[たいかい]が開催[かいさい]される', translation: ['turnamen internasional diselenggarakan empat tahun sekali', 'an international tournament is held once every four years'] },
        { ja: '駅前[えきまえ]の広場[ひろば]で夏祭[なつまつ]りを開催[かいさい]する', translation: ['menyelenggarakan festival musim panas di alun-alun depan stasiun', 'to hold a summer festival in the plaza outside the station'] },
      ],
      kanjiLinks: [
        { character: '開', meaning: ['membuka; mengadakan', 'open; hold'] },
        { character: '催', meaning: ['menyelenggarakan', 'sponsor; host'] },
      ],
    },
    examples: [
      {
        context: ['Pengumuman kota', 'City announcement'],
        ja: '今週末[こんしゅうまつ]、市民[しみん]ホールで地域[ちいき]の伝統[でんとう]工芸[こうげい]展[てん]が開催[かいさい]されます。',
        translation: ['Akhir pekan ini, pameran kerajinan tradisional daerah akan diselenggarakan di balai warga.', 'A local traditional crafts exhibition will be held at the civic hall this weekend.'],
      },
      {
        context: ['Berita olahraga', 'Sports news'],
        ja: '悪天候[あくてんこう]のため、予定[よてい]していたマラソン大会[たいかい]の開催[かいさい]は来週[らいしゅう]へ延期[えんき]されました。',
        translation: ['Akibat cuaca buruk, penyelenggaraan lomba maraton yang direncanakan ditunda ke minggu depan.', 'Due to bad weather, the scheduled marathon has been postponed until next week.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 開催[かいさい].', 'Choose the correct reading for 開催[かいさい].'],
        '開催[かいさい]',
        [
          ['かいさい', 'かいさい'],
          ['かいざい', 'かいざい'],
          ['ひらさい', 'ひらさい'],
          ['かいせい', 'かいせい'],
        ],
        0,
        [
          ['Benar! 開催 dibaca かいさい.', 'Correct! 開催 is read かいさい.'],
          ['催 dibaca さい tanpa tenten.', '催 is unvoiced さい.'],
          ['開 di kata majemuk ini memakai bacaan on かい.', '開 takes its on-reading かい here.'],
          ['催 dibaca さい, bukan せい (改正 adalah revisi).', '催 is read さい, not せい (改正 means revision).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Konferensi lingkungan internasional tahun depan akan digelar di Kyoto dengan dihadiri utusan dari berbagai negara. Lengkapi kalimat pasifnya.', 'Next year’s international environmental conference will be held in Kyoto with delegates from many countries. Complete the passive sentence.'],
        '来年[らいねん]の秋[あき]、京都[きょうと]で環境[かんきょう]に関[かん]する国際[こくさい]会議[かいぎ]が（　）されます。',
        [
          ['開催[かいさい]', '開催[かいさい]'],
          ['出版[しゅっぱん]', '出版[しゅっぱん]'],
          ['翻訳[ほんやく]', '翻訳[ほんやく]'],
          ['受賞[じゅしょう]', '受賞[じゅしょう]'],
        ],
        0,
        [
          ['Benar! 国際会議が開催されます berarti konferensi internasional diselenggarakan.', 'Correct! 国際会議が開催されます means an international conference will be held.'],
          ['出版 berarti penerbitan buku.', '出版 means publishing a book.'],
          ['翻訳 berarti penerjemahan.', '翻訳 means translating.'],
          ['受賞 berarti menerima penghargaan.', '受賞 means winning an award.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V576',
    meaning: ['penerbitan; menerbitkan (buku / majalah)', 'publication; publishing'],
    usage: [
      'Menyebut kegiatan menerbitkan buku, majalah, atau karya cetak/digital ke publik (本を出版する = menerbitkan buku, 出版社 = perusahaan penerbit). Sangat sering dipakai dalam bentuk pasif 〜が出版される. Dapat ditambah する.',
      'Refers to publishing books, magazines, or digital editions for the public (本を出版する, 出版社 = publishing company). Frequently appears in the passive 〜が出版される. Pairs with する.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '初[はじ]めての旅行記[りょこうき]を出版[しゅっぱん]する', translation: ['menerbitkan buku catatan perjalanan pertama', 'to publish one’s first travelogue'] },
        { ja: 'この辞典[じてん]は十年[じゅうねん]前[まえ]に出版[しゅっぱん]された', translation: ['kamus ini diterbitkan sepuluh tahun lalu', 'this dictionary was published ten years ago'] },
      ],
      kanjiLinks: [
        { character: '出', meaning: ['mengeluarkan', 'put out'] },
        { character: '版', meaning: ['cetakan; edisi', 'printing plate; edition'] },
      ],
    },
    examples: [
      {
        context: ['Berita sastra', 'Book news'],
        ja: '人気[にんき]作家[さっか]の五年[ごねん]ぶりとなる長編[ちょうへん]小説[しょうせつ]が、来月[らいげつ]ついに出版[しゅっぱん]されます。',
        translation: ['Novel panjang pertama dari penulis populer itu dalam lima tahun akhirnya terbit bulan depan.', 'The popular author’s first full-length novel in five years will finally be published next month.'],
      },
      {
        context: ['Di perpustakaan', 'At the library'],
        ja: 'この本[ほん]は百[ひゃく]年[ねん]以上[いじょう]前[まえ]に出版[しゅっぱん]されましたが、今[いま]でも多[おお]くの人[ひと]に読[よ]まれています。',
        translation: ['Buku ini diterbitkan lebih dari seratus tahun lalu, tetapi masih banyak dibaca hingga kini.', 'This book was published over a century ago, yet it is still widely read today.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 出版[しゅっぱん].', 'Choose the correct reading for 出版[しゅっぱん].'],
        '出版[しゅっぱん]',
        [
          ['しゅっぱん', 'しゅっぱん'],
          ['しゅつはん', 'しゅつはん'],
          ['しゅっぱつ', 'しゅっぱつ'],
          ['しゅっばん', 'しゅっばん'],
        ],
        0,
        [
          ['Benar! 出版 dibaca しゅっぱん dengan っ dan ぱ.', 'Correct! 出版 is read しゅっぱん with っ and ぱ.'],
          ['出 + 版 mengalami asimilasi bunyi menjadi しゅっぱん, bukan しゅつはん.', '出 + 版 assimilates to しゅっぱん, not しゅつはん.'],
          ['しゅっぱつ adalah 出発 (keberangkatan)!', 'しゅっぱつ is 出発 (departure)!'],
          ['版 setelah っ memakai maru ぱん, bukan ばん.', 'After っ, 版 takes ぱん, not ばん.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Kumpulan resep masakan rumahan milik koki terkenal itu baru saja diterbitkan dan langsung laris di toko buku. Lengkapi kalimat pasifnya.', 'The famous chef’s collection of home recipes was just published and sold out fast at bookstores. Complete the passive sentence.'],
        '有名[ゆうめい]な料理[りょうり]研究家[けんきゅうか]のレシピ本[ぼん]が先月[せんげつ]（　）され、ベストセラーになりました。',
        [
          ['出版[しゅっぱん]', '出版[しゅっぱん]'],
          ['建設[けんせつ]', '建設[けんせつ]'],
          ['開催[かいさい]', '開催[かいさい]'],
          ['裁判[さいばん]', '裁判[さいばん]'],
        ],
        0,
        [
          ['Benar! レシピ本が出版された berarti buku resep itu diterbitkan.', 'Correct! レシピ本が出版された means the recipe book was published.'],
          ['建設 berarti pembangunan gedung/jembatan.', '建設 means construction.'],
          ['開催 berarti penyelenggaraan acara.', '開催 means holding an event.'],
          ['裁判 berarti persidangan.', '裁判 means trial.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V577',
    meaning: ['penerjemahan (teks / buku / dokumen tertulis)', 'translation (written text)'],
    usage: [
      'Menyebut kegiatan mengalihbahasakan tulisan seperti buku, artikel, dokumen, atau subtitle ke bahasa lain (日本語を英語に翻訳する = menerjemahkan bahasa Jepang ke Inggris, 翻訳家 = penerjemah buku). Dapat ditambah する.',
      'Refers to translating written material such as books, articles, documents, or subtitles into another language (日本語を英語に翻訳する, 翻訳家 = translator). Pairs with する.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '日本[にほん]のマンガが世界[せかい]各地[かくち]の言葉[ことば]に翻訳[ほんやく]される', translation: ['komik Jepang diterjemahkan ke berbagai bahasa di seluruh dunia', 'Japanese manga is translated into languages around the world'] },
        { ja: '契約書[けいやくしょ]を正確[せいかく]に翻訳[ほんやく]する', translation: ['menerjemahkan surat kontrak secara akurat', 'to translate a contract accurately'] },
      ],
      nuance: [
        {
          compareTerm: '通訳',
          compareReading: 'つうやく',
          diff: [
            '翻訳 khusus untuk penerjemahan teks tertulis (buku, artikel, kontrak, surel). Untuk penerjemahan lisan secara langsung dalam rapat, wawancara, atau wisata, bahasa Jepang memakai 通訳 (つうやく = juru bahasa / interpretasi).',
            '翻訳 is specifically for written translation (books, articles, documents). Oral interpreting in meetings or conversations uses 通訳 (つうやく).',
          ],
        },
      ],
      kanjiLinks: [
        { character: '翻', meaning: ['membalik; mengalihkan', 'turn over; flip'] },
        { character: '訳', meaning: ['menerjemahkan; arti', 'translate; reason'] },
      ],
    },
    examples: [
      {
        context: ['Sastra dunia', 'World literature'],
        ja: 'この児童[じどう]文学[ぶんがく]は四十[よんじゅう]以上[いじょう]の言語[げんご]に翻訳[ほんやく]され、長年[ながねん]愛[あい]されています。',
        translation: ['Buku sastra anak ini telah diterjemahkan ke lebih dari empat puluh bahasa dan dicintai bertahun-tahun.', 'This children’s book has been translated into over forty languages and loved for decades.'],
      },
      {
        context: ['Pekerjaan', 'Work'],
        ja: '海外[かいがい]のクライアント向[む]けに、製品[せいひん]マニュアルの翻訳[ほんやく]を担当[たんとう]しています。',
        translation: ['Saya menangani penerjemahan buku panduan produk untuk klien di luar negeri.', 'I am in charge of translating product manuals for overseas clients.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 翻訳[ほんやく].', 'Choose the correct reading for 翻訳[ほんやく].'],
        '翻訳[ほんやく]',
        [
          ['ほんやく', 'ほんやく'],
          ['はんやく', 'はんやく'],
          ['ほんわけ', 'ほんわけ'],
          ['つうやく', 'つうやく'],
        ],
        0,
        [
          ['Benar! 翻訳 dibaca ほんやく.', 'Correct! 翻訳 is read ほんやく.'],
          ['翻 dibaca ほん, bukan はん.', '翻 is read ほん, not はん.'],
          ['訳 di kata majemuk ini memakai bacaan on やく, bukan わけ.', '訳 takes its on-reading やく here, not わけ.'],
          ['つうやく adalah 通訳 (penerjemahan lisan / juru bahasa).', 'つうやく is 通訳 (oral interpretation).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Karya novelis Jepang itu kini dapat dibaca dalam bahasa Indonesia berkat penerjemahan yang mengalir alami. Lengkapi kalimat pasifnya.', 'The Japanese novelist’s work can now be read in Indonesian thanks to a natural translation. Complete the passive sentence.'],
        'その小説[しょうせつ]はインドネシア語[ご]にも（　）されているので、ぜひ読[よ]んでみてください。',
        [
          ['翻訳[ほんやく]', '翻訳[ほんやく]'],
          ['建設[けんせつ]', '建設[けんせつ]'],
          ['応援[おうえん]', '応援[おうえん]'],
          ['招待[しょうたい]', '招待[しょうたい]'],
        ],
        0,
        [
          ['Benar! インドネシア語にも翻訳されている berarti juga sudah diterjemahkan ke bahasa Indonesia.', 'Correct! インドネシア語にも翻訳されている means it has also been translated into Indonesian.'],
          ['建設 berarti pembangunan infrastruktur/bangunan.', '建設 means construction.'],
          ['応援 berarti dukungan/sorakan.', '応援 means cheering/support.'],
          ['招待 berarti undangan.', '招待 means invitation.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V578',
    meaning: ['pembangunan; konstruksi (bangunan besar / jembatan / jalan)', 'construction; building (large structures or infrastructure)'],
    usage: [
      'Menyebut pembangunan berskala besar seperti jembatan, gedung bertingkat, rumah sakit, stasiun, atau jalan tol (新しい駅を建設する = membangun stasiun baru, 建設中 = sedang dalam pembangunan). Dapat ditambah する.',
      'Refers to large-scale construction of buildings, bridges, hospitals, stations, or highways (新しい駅を建設する, 建設中 = under construction). Pairs with する.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '川[かわ]に新[あたら]しい橋[はし]を建設[けんせつ]する', translation: ['membangun jembatan baru melintasi sungai', 'to construct a new bridge across the river'] },
        { ja: '駅前[えきまえ]の複合[ふくごう]ビルは現在[げんざい]建設[けんせつ]中[ちゅう]だ', translation: ['gedung serbaguna di depan stasiun saat ini sedang dibangun', 'the multipurpose building in front of the station is currently under construction'] },
      ],
      kanjiLinks: [
        { character: '建', meaning: ['membangun', 'build'] },
        { character: '設', meaning: ['mendirikan; memasang', 'establish; set up'] },
      ],
    },
    examples: [
      {
        context: ['Perkembangan kota', 'Urban development'],
        ja: '駅[えき]の北口[きたぐち]に大[おお]きな図書館[としょかん]と市民[しみん]センターが建設[けんせつ]される予定[よてい]です。',
        translation: ['Di pintu utara stasiun rencananya akan dibangun perpustakaan besar dan pusat warga.', 'A large library and community center are slated to be built at the north exit of the station.'],
      },
      {
        context: ['Sejarah arsitektur', 'Architectural history'],
        ja: 'このスタジアムは国際[こくさい]大会[たいかい]に合[あ]わせて三年[さんねん]がかりで建設[けんせつ]されました。',
        translation: ['Stadion ini dibangun selama tiga tahun untuk menyambut turnamen internasional.', 'This stadium was constructed over three years in time for the international tournament.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 建設[けんせつ].', 'Choose the correct reading for 建設[けんせつ].'],
        '建設[けんせつ]',
        [
          ['けんせつ', 'けんせつ'],
          ['たてせつ', 'たてせつ'],
          ['けんぜつ', 'けんぜつ'],
          ['げんせつ', 'げんせつ'],
        ],
        0,
        [
          ['Benar! 建設 dibaca けんせつ.', 'Correct! 建設 is read けんせつ.'],
          ['建 di kata majemuk ini memakai bacaan on けん, bukan kun たて.', '建 takes its on-reading けん here, not たて.'],
          ['設 dibaca せつ tanpa tenten.', '設 is unvoiced せつ.'],
          ['建 dibaca けん tanpa tenten.', '建 is unvoiced けん.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Di lahan kosong dekat stasiun terlihat banyak derek tinggi karena mal baru sedang dalam tahap pembangunan. Lengkapi kalimatnya.', 'Tall cranes tower over the empty lot near the station as a new shopping mall is currently under construction. Complete the sentence.'],
        '駅[えき]の東側[ひがしがわ]では、来年[らいねん]オープン予定[よてい]のショッピングモールが（　）中[ちゅう]です。',
        [
          ['建設[けんせつ]', '建設[けんせつ]'],
          ['翻訳[ほんやく]', '翻訳[ほんやく]'],
          ['出版[しゅっぱん]', '出版[しゅっぱん]'],
          ['拍手[はくしゅ]', '拍手[はくしゅ]'],
        ],
        0,
        [
          ['Benar! 建設中 berarti sedang dalam tahap pembangunan.', 'Correct! 建設中 means under construction.'],
          ['翻訳 berarti penerjemahan.', '翻訳 means translation.'],
          ['出版 berarti penerbitan.', '出版 means publication.'],
          ['拍手 berarti tepuk tangan.', '拍手 means applause.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V579',
    meaning: ['mendirikan; membangun (rumah / gedung / jembatan)', 'to build; to erect; to construct (a building)'],
    usage: [
      'Verba transitif (他動詞) pasangan dari 建つ. Dipakai untuk membangun rumah, gedung, sekolah, atau kuil (家を建てる = membangun rumah). Sangat lazim dalam bentuk pasif sejarah 〜に建てられた (dibangun pada tahun ...).',
      'Transitive counterpart of 建つ. Used for building houses, schools, temples, or towers (家を建てる = build a house). Very common in historical passive sentences with 〜に建てられた ("was built in ...").',
    ],
    guide: {
      pos: 'verb-2',
      transitivity: 'transitive',
      pair: { term: '建つ', reading: 'たつ', role: 'intransitive' },
      collocations: [
        { ja: '郊外[こうがい]に庭[にわ]つきの一軒家[いっけんや]を建[た]てる', translation: ['membangun rumah tapak berhalaman di pinggiran kota', 'to build a detached house with a yard in the suburbs'] },
        { ja: 'このお寺[てら]は四百[よんひゃく]年[ねん]前[まえ]に建[た]てられた', translation: ['kuil ini didirikan empat ratus tahun lalu', 'this temple was built four hundred years ago'] },
      ],
      nuance: [
        {
          compareTerm: '立てる',
          compareReading: 'たてる',
          diff: [
            'Keduanya dibaca たてる! 建てる khusus untuk membangun gedung, rumah, menara, atau kuil (ビルを建てる, 家を建てる). 立てる dipakai untuk menegakkan benda (旗を立てる = mengibarkan/menegakkan bendera), menyusun rencana (計画を立てる), atau membuat suara (音を立てる).',
            'Both are read たてる! 建てる is strictly for constructing buildings and houses (家を建てる). 立てる means standing something upright (旗を立てる), making a plan (計画を立てる), or making a noise (音を立てる).',
          ],
        },
      ],
      kanjiLinks: [
        { character: '建', meaning: ['membangun', 'build; erect'] },
      ],
    },
    examples: [
      {
        context: ['Wisata sejarah', 'Historical sightseeing'],
        ja: 'このお城[しろ]は江戸[えど]時代[じだい]の初[はじ]めに建[た]てられ、今[いま]も大切[たいせつ]に保存[ほぞん]されています。',
        translation: ['Kastel ini didirikan pada awal zaman Edo dan hingga kini dijaga kelestariannya dengan baik.', 'This castle was built in the early Edo period and is still carefully preserved today.'],
      },
      {
        context: ['Rencana keluarga', 'Family plans'],
        ja: '両親[りょうしん]は定年[ていねん]退職[たいしょく]したあと、海[うみ]の近[ちか]くに小[ちい]さな家[いえ]を建[た]てました。',
        translation: ['Setelah pensiun, kedua orang tua saya membangun rumah kecil di dekat laut.', 'After retiring, my parents built a small house near the ocean.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih kanji yang tepat untuk たてる dalam konteks "membangun rumah sakit baru di pusat kota".', 'Choose the right kanji for たてる in the context of "building a new hospital downtown".'],
        '来年[らいねん]、この土地[とち]に新[あたら]しい病院[びょういん]を（　）計画[けいかく]があります。',
        [
          ['建[た]てる', '建[た]てる'],
          ['立[た]てる', '立[た]てる'],
          ['捨[す]てる', '捨[す]てる'],
          ['名[な]づける', '名[な]づける'],
        ],
        0,
        [
          ['Benar! 病院を建てる memakai kanji 建てる khusus untuk bangunan.', 'Correct! 病院を建てる uses 建てる specifically for constructing buildings.'],
          ['立てる dipakai untuk menegakkan benda atau menyusun rencana (計画を立てる), bukan membangun gedung.', '立てる is for standing things upright or making plans (計画を立てる), not constructing buildings.'],
          ['捨てる berarti membuang.', '捨てる means to throw away.'],
          ['名づける berarti memberi nama.', '名づける means to name.'],
        ],
        { skill: 'form' },
      ),
      bilingualQ(
        ['Pemandu wisata menjelaskan bahwa menara kayu tua itu didirikan lebih dari seribu tahun silam tanpa memakai paku besi. Lengkapi kalimat pasifnya.', 'The tour guide explains that the old wooden pagoda was built over a thousand years ago without iron nails. Complete the passive sentence.'],
        'この木造[もくぞう]の塔[とう]は、千年[せんねん]以上[いじょう]前[まえ]に釘[くぎ]を使[つか]わずに（　）ました。',
        [
          ['建[た]てられ', '建[た]てられ'],
          ['盗[ぬす]まれ', '盗[ぬす]まれ'],
          ['叱[しか]られ', '叱[しか]られ'],
          ['許[ゆる]され', '許[ゆる]され'],
        ],
        0,
        [
          ['Benar! 建てられました berarti didirikan/dibangun.', 'Correct! 建てられました means was built/erected.'],
          ['盗まれる berarti dicuri.', '盗まれる means to be stolen.'],
          ['叱られる berarti dimarahi.', '叱られる means to be scolded.'],
          ['許される berarti dimaafkan/diizinkan.', '許される means to be forgiven/permitted.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V580',
    meaning: ['memaafkan; mengizinkan / memperbolehkan', 'to forgive; to pardon; to permit / allow'],
    usage: [
      'Memiliki dua arti utama: (1) memaafkan kesalahan seseorang (失敗を許す, 許してください = maafkanlah saya), dan (2) mengizinkan atau memperbolehkan suatu tindakan (外出を許す = mengizinkan keluar, 時間が許す限り = selama waktu mengizinkan).',
      'Has two major senses: (1) forgiving someone’s fault (失敗を許す, 許してください = please forgive me), and (2) permitting or allowing something (外出を許す = allow going out, 時間が許す限り = as long as time permits).',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'transitive',
      collocations: [
        { ja: '相手[あいて]の過去[かこ]の失敗[しっぱい]を許[ゆる]す', translation: ['memaafkan kesalahan orang lain di masa lalu', 'to forgive someone’s past mistake'] },
        { ja: '危険[きけん]な行為[こうい]は決[けっ]して許[ゆる]されない', translation: ['tindakan berbahaya sama sekali tidak dapat ditoleransi', 'dangerous behavior is never permitted'] },
      ],
      kanjiLinks: [
        { character: '許', meaning: ['memaafkan; mengizinkan', 'forgive; permit'] },
      ],
    },
    examples: [
      {
        context: ['Berbaikan dengan teman', 'Making up with a friend'],
        ja: '心[こころ]から謝[あやま]ってくれたので、彼[かれ]の嘘[うそ]を今回[こんかい]だけは許[ゆる]すことにしました。',
        translation: ['Karena ia meminta maaf dengan tulus, kali ini saja saya memutuskan memaafkan kebohongannya.', 'He apologized sincerely, so I decided to forgive his lie just this once.'],
      },
      {
        context: ['Di area terlarang', 'In a restricted area'],
        ja: 'この研究室[けんきゅうしつ]には、関係者[かんけいしゃ]以外[いがい]の立入[たちい]りは許[ゆる]されていません。',
        translation: ['Selain pihak berkepentingan, tidak ada yang diizinkan masuk ke ruang laboratorium ini.', 'Entry to this laboratory is not permitted for anyone other than authorized personnel.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 許[ゆる]す.', 'Choose the correct reading for 許[ゆる]す.'],
        '許[ゆる]す',
        [
          ['ゆるす', 'ゆるす'],
          ['きょす', 'きょす'],
          ['こわす', 'こわす'],
          ['なおす', 'なおす'],
        ],
        0,
        [
          ['Benar! 許す dibaca ゆるす.', 'Correct! 許す is read ゆるす.'],
          ['きょ adalah bacaan on dalam 許可 (きょか = izin), bukan verba 許す.', 'きょ is the on-reading in 許可 (permission), not the verb reading.'],
          ['こわす adalah 壊す (merusak).', 'こわす is 壊す (to break).'],
          ['なおす adalah 直す (memperbaiki).', 'なおす is 直す (to fix).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda terlambat datang ke janji temu penting, lalu meminta maaf dengan sungguh-sungguh agar teman mau memaafkan. Lengkapi kalimatnya.', 'You arrive late to an important meetup and apologize earnestly, hoping your friend will forgive you. Complete the sentence.'],
        '約束[やくそく]を破[やぶ]って本当[ほんとう]にごめんなさい。どうか（　）ください。',
        [
          ['許[ゆる]して', '許[ゆる]して'],
          ['叱[しか]って', '叱[しか]って'],
          ['盗[ぬす]んで', '盗[ぬす]んで'],
          ['招[まね]いて', '招[まね]いて'],
        ],
        0,
        [
          ['Benar! どうか許してください berarti "tolong maafkan saya".', 'Correct! どうか許してください means "please forgive me".'],
          ['叱って berarti marahilah.', '叱って means scold.'],
          ['盗んで berarti curilah.', '盗んで means steal.'],
          ['招いて berarti undanglah.', '招いて means invite.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V581',
    meaning: ['kritik; kecaman', 'criticism; critique; blame'],
    usage: [
      'Menyebut penilaian kritis atau kecaman terhadap kebijakan, sikap, karya, atau keputusan (政策を批判する = mengkritik kebijakan, 強い批判を受ける = menerima kritik keras). Dapat ditambah する.',
      'Refers to criticizing or condemning a policy, decision, attitude, or work (政策を批判する = criticize a policy, 強い批判を受ける = face strong criticism). Pairs with する.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '一方的[いっぽうてき]な決定[けってい]に対[たい]して強[つよ]い批判[ひはん]が起[お]きる', translation: ['timbul kritik keras terhadap keputusan sepihak', 'strong criticism erupts over a one-sided decision'] },
        { ja: '他人[たにん]を批判[ひはん]する前に自分[じぶん]の行動[こうどう]を見直[みなお]す', translation: ['meninjau kembali tindakan sendiri sebelum mengkritik orang lain', 'to review one’s own actions before criticizing others'] },
      ],
      kanjiLinks: [
        { character: '批', meaning: ['mengkritik; menilai', 'criticize; strike'] },
        { character: '判', meaning: ['menilai; memutuskan', 'judge; decide'] },
      ],
    },
    examples: [
      {
        context: ['Berita masyarakat', 'Social news'],
        ja: '住民[じゅうみん]への説明[せつめい]なしに料金[りょうきん]を引[ひ]き上[あ]げたため、多[おお]くの批判[ひはん]を受[う]けました。',
        translation: ['Karena menaikkan tarif tanpa penjelasan kepada warga, kebijakan itu menuai banyak kritik.', 'Because they raised fees without explaining to residents, they drew heavy criticism.'],
      },
      {
        context: ['Diskusi kelompok', 'Group discussion'],
        ja: 'ただ相手[あいて]の案[あん]を批判[ひはん]するだけでなく、より良[よ]い代案[だいあん]も一緒[いっしょ]に考[かんが]えましょう。',
        translation: ['Jangan hanya mengkritik usulan orang lain, mari pikirkan pula alternatif yang lebih baik.', 'Instead of just criticizing others’ proposals, let’s think of better alternatives too.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 批判[ひはん].', 'Choose the correct reading for 批判[ひはん].'],
        '批判[ひはん]',
        [
          ['ひはん', 'ひはん'],
          ['ひばん', 'ひばん'],
          ['びはん', 'びはん'],
          ['ひほん', 'ひほん'],
        ],
        0,
        [
          ['Benar! 批判 dibaca ひはん.', 'Correct! 批判 is read ひはん.'],
          ['判 dibaca はん tanpa tenten.', '判 is unvoiced はん.'],
          ['批 dibaca ひ tanpa tenten.', '批 is unvoiced ひ.'],
          ['判 dibaca はん, bukan ほん.', '判 is read はん, not ほん.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Keputusan mendadak perusahaan memotong cuti karyawan langsung menuai kecaman luas di media sosial. Lengkapi kalimatnya.', 'The company’s sudden decision to cut employee leave immediately sparked widespread criticism online. Complete the sentence.'],
        '突然[とつぜん]のルール変更[へんこう]をめぐって、インターネット上[じょう]で多[おお]くの（　）が寄[よ]せられました。',
        [
          ['批判[ひはん]', '批判[ひはん]'],
          ['拍手[はくしゅ]', '拍手[はくしゅ]'],
          ['招待[しょうたい]', '招待[しょうたい]'],
          ['受賞[じゅしょう]', '受賞[じゅしょう]'],
        ],
        0,
        [
          ['Benar! 多くの批判が寄せられた berarti banyak kritik berdatangan.', 'Correct! 多くの批判が寄せられた means a great deal of criticism poured in.'],
          ['拍手 berarti tepuk tangan.', '拍手 means applause.'],
          ['招待 berarti undangan.', '招待 means invitation.'],
          ['受賞 berarti menerima penghargaan.', '受賞 means winning an award.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V582',
    meaning: ['penerimaan penghargaan; meraih hadiah/penghargaan', 'winning a prize; receiving an award'],
    usage: [
      'Menyatakan penerimaan penghargaan resmi di bidang sastra, film, sains, seni, maupun desain (ノーベル賞を受賞する = meraih Hadiah Nobel, 受賞作品 = karya pemenang penghargaan). Dapat ditambah する.',
      'Expresses winning or receiving an official award in literature, film, science, art, or design (ノーベル賞を受賞する = win a Nobel Prize, 受賞作品 = award-winning work). Pairs with する.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '国際[こくさい]映画祭[えいがさい]で最優秀[さいゆうしゅう]賞[しょう]を受賞[じゅしょう]する', translation: ['meraih penghargaan terbaik pada festival film internasional', 'to win the top prize at an international film festival'] },
        { ja: '受賞[じゅしょう]の喜[よろこ]びをスピーチで語[かた]る', translation: ['mengungkapkan kebahagiaan menerima penghargaan dalam pidato', 'to share one’s joy at winning the award in a speech'] },
      ],
      kanjiLinks: [
        { character: '受', meaning: ['menerima', 'receive'] },
        { character: '賞', meaning: ['penghargaan; hadiah', 'prize; award'] },
      ],
    },
    examples: [
      {
        context: ['Berita budaya', 'Culture news'],
        ja: '若手[わかて]監督[かんとく]のデビュー作[さく]が、ヨーロッパの映画祭[えいがさい]で新人[しんじん]賞[しょう]を受賞[じゅしょう]しました。',
        translation: ['Karya debut sutradara muda itu meraih penghargaan pendatang baru di festival film Eropa.', 'The young director’s debut film won the Best Newcomer Award at a European film festival.'],
      },
      {
        context: ['Pameran fotografi', 'Photo exhibition'],
        ja: '美術館[びじゅつかん]の二階[にかい]では、今年[ことし]のコンテストの受賞[じゅしょう]作品[さくひん]が展示[てんじ]されています。',
        translation: ['Di lantai dua museum seni dipamerkan karya-karya pemenang lomba tahun ini.', 'On the second floor of the art museum, this year’s award-winning contest entries are on display.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 受賞[じゅしょう].', 'Choose the correct reading for 受賞[じゅしょう].'],
        '受賞[じゅしょう]',
        [
          ['じゅしょう', 'じゅしょう'],
          ['じゅうしょう', 'じゅうしょう'],
          ['うけしょう', 'うけしょう'],
          ['しゅしょう', 'しゅしょう'],
        ],
        0,
        [
          ['Benar! 受賞 dibaca じゅしょう (じゅ pendek, しょう panjang).', 'Correct! 受賞 is read じゅしょう (short じゅ, long しょう).'],
          ['じゅうしょう adalah 重傷 (luka parah) atau 重症 (sakit berat)!', 'じゅうしょう means 重傷 (serious injury) or 重症 (severe illness)!'],
          ['受 di kata majemuk ini memakai bacaan on じゅ.', '受 takes its on-reading じゅ here.'],
          ['しゅしょう adalah 首相 (perdana menteri).', 'しゅしょう is 首相 (prime minister).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Peneliti dari universitas itu menerima penghargaan bergengsi dunia berkat penemuan obat barunya. Lengkapi kalimatnya.', 'A researcher from that university received a prestigious global prize for developing a new medicine. Complete the sentence.'],
        '長年[ながねん]の研究[けんきゅう]が評価[ひょうか]され、その博士[はかせ]は世界[せかい]的[てき]な科学[かがく]賞[しょう]を（　）しました。',
        [
          ['受賞[じゅしょう]', '受賞[じゅしょう]'],
          ['被災[ひさい]', '被災[ひさい]'],
          ['批判[ひはん]', '批判[ひはん]'],
          ['裁判[さいばん]', '裁判[さいばん]'],
        ],
        0,
        [
          ['Benar! 科学賞を受賞する berarti meraih penghargaan sains.', 'Correct! 科学賞を受賞する means winning a science award.'],
          ['被災 berarti terdampak bencana.', '被災 means being hit by a disaster.'],
          ['批判 berarti mengkritik.', '批判 means criticizing.'],
          ['裁判 berarti persidangan.', '裁判 means court trial.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V583',
    meaning: ['penghargaan; hadiah lomba / prestasi', 'prize; award'],
    usage: [
      'Menyebut hadiah atau gelar penghargaan dari kompetisi, sayembara, maupun kontribusi besar (賞を取る / 賞をもらう = mendapat penghargaan, ノーベル賞 = Hadiah Nobel, 賞金 = uang hadiah).',
      'Refers to an award or prize won in a contest or granted for distinguished achievement (賞を取る / 賞をもらう = win a prize, 賞金 = prize money).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '全国[ぜんこく]の作文[さくぶん]コンクールで賞[しょう]を取[と]る', translation: ['meraih penghargaan dalam lomba mengarang tingkat nasional', 'to win a prize in a national essay contest'] },
        { ja: '優秀[ゆうしゅう]な作品[さくひん]に特別[とくべつ]賞[しょう]が贈[おく]られる', translation: ['penghargaan khusus diberikan kepada karya unggul', 'a special prize is awarded to an outstanding work'] },
      ],
      kanjiLinks: [
        { character: '賞', meaning: ['penghargaan; hadiah', 'prize; praise'] },
      ],
    },
    examples: [
      {
        context: ['Lomba sekolah', 'School contest'],
        ja: '妹[いもうと]が描[か]いた風景[ふうけい]画[が]が、市[し]の絵画[かいが]コンクールで金[きん]賞[しょう]をもらいました。',
        translation: ['Lukisan pemandangan yang digambar adik perempuan saya meraih medali/penghargaan emas pada lomba melukis kota.', 'My younger sister’s landscape painting won the gold prize at the city art contest.'],
      },
      {
        context: ['Desain produk', 'Product design'],
        ja: '使[つか]いやすさと環境[かんきょう]への配慮[はいりょ]が認[みと]められ、この家具[かぐ]はデザイン賞[しょう]に選[えら]ばれました。',
        translation: ['Berkat kepraktisan dan kepeduliannya pada lingkungan, furnitur ini terpilih meraih penghargaan desain.', 'Recognized for usability and eco-friendliness, this piece of furniture was selected for a design award.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 賞[しょう].', 'Choose the correct reading for 賞[しょう].'],
        '賞[しょう]',
        [
          ['しょう', 'しょう'],
          ['しょ', 'しょ'],
          ['じょう', 'じょう'],
          ['そう', 'そう'],
        ],
        0,
        [
          ['Benar! 賞 dibaca しょう.', 'Correct! 賞 is read しょう.'],
          ['賞 memiliki vokal panjang しょう, bukan しょ.', '賞 has a long vowel しょう, not しょ.'],
          ['賞 dibaca tidak bersuara しょう, bukan じょう.', '賞 is unvoiced しょう, not じょう.'],
          ['賞 dibaca しょう, bukan そう.', '賞 is read しょう, not そう.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Meskipun tidak juara pertama, cerita pendek Anda berhasil membawa pulang hadiah khusus juri. Lengkapi kalimatnya.', 'Even though you did not place first, your short story took home a special judges’ prize. Complete the sentence.'],
        '優勝[ゆうしょう]は逃[のが]しましたが、審査員[しんさいん]特別[とくべつ]（　）を取[と]ることができました。',
        [
          ['賞[しょう]', '賞[しょう]'],
          ['犯人[はんにん]', '犯人[はんにん]'],
          ['被害[ひがい]', '被害[ひがい]'],
          ['泥棒[どろぼう]', '泥棒[どろぼう]'],
        ],
        0,
        [
          ['Benar! 審査員特別賞を取る berarti meraih penghargaan khusus juri.', 'Correct! 審査員特別賞を取る means winning the Special Jury Prize.'],
          ['犯人 adalah pelaku kejahatan.', '犯人 means culprit.'],
          ['被害 adalah kerugian/kerusakan.', '被害 means damage.'],
          ['泥棒 adalah pencuri.', '泥棒 means thief.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V584',
    meaning: ['tepuk tangan', 'applause; clapping hands'],
    usage: [
      'Menyebut tepuk tangan sebagai tanda sambutan, penghargaan, atau pujian terhadap penampilan, pidato, atau pencapaian seseorang (拍手をする / 拍手を送る = bertepuk tangan, 大きな拍手が起こる = tepuk tangan meriah pecah). Dapat ditambah する.',
      'Refers to clapping hands in applause to welcome or praise a performance, speech, or achievement (拍手する, 拍手を送る = give a round of applause, 大きな拍手が起こる = loud applause breaks out). Pairs with する.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '主役[しゅやく]の登場[とうじょう]を温[あたた]かい拍手[はくしゅ]で迎[むか]える', translation: ['menyambut kemunculan pemeran utama dengan tepuk tangan hangat', 'to welcome the lead actor’s entrance with warm applause'] },
        { ja: '全力[ぜんりょく]を尽[つ]くした選手[せんしゅ]たちに拍手[はくしゅ]を送[おく]る', translation: ['memberikan tepuk tangan bagi para atlet yang sudah berjuang maksimal', 'to give a round of applause to athletes who gave their all'] },
      ],
      kanjiLinks: [
        { character: '拍', meaning: ['menepuk; ketukan irama', 'clap; beat'] },
        { character: '手', meaning: ['tangan', 'hand'] },
      ],
    },
    examples: [
      {
        context: ['Di konser musik', 'At a concert'],
        ja: '最後[さいご]の曲[きょく]が弾[ひ]き終[お]わると、客席[きゃくせき]からしばらく拍手[はくしゅ]が鳴[な]りやみませんでした。',
        translation: ['Begitu lagu terakhir selesai dimainkan, tepuk tangan dari bangku penonton tak kunjung berhenti.', 'Once the final piece ended, applause from the audience went on without stopping.'],
      },
      {
        context: ['Upacara kelulusan', 'Graduation ceremony'],
        ja: '在校生[ざいこうせい]と保護者[ほごしゃ]の拍手[はくしゅ]に包[つつ]まれて、卒業生[そつぎょうせい]が会場[かいじょう]を後[あと]にしました。',
        translation: ['Diiringi tepuk tangan adik kelas dan orang tua, para lulusan meninggalkan aula.', 'Surrounded by applause from underclassmen and parents, the graduates left the hall.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 拍手[はくしゅ].', 'Choose the correct reading for 拍手[はくしゅ].'],
        '拍手[はくしゅ]',
        [
          ['はくしゅ', 'はくしゅ'],
          ['はくて', 'はくて'],
          ['ひょうしゅ', 'ひょうしゅ'],
          ['ばくしゅ', 'ばくしゅ'],
        ],
        0,
        [
          ['Benar! 拍手 dibaca はくしゅ.', 'Correct! 拍手 is read はくしゅ.'],
          ['手 di kata majemuk ini memakai bacaan on しゅ, bukan て.', '手 takes its on-reading しゅ here, not て.'],
          ['拍 dibaca はく dalam 拍手 (ひょう dipakai pada 拍子 = irama).', '拍 is はく in 拍手 (ひょう is used in 拍子 = rhythm).'],
          ['拍 dibaca tidak bersuara はく, bukan ばく.', '拍 is unvoiced はく, not ばく.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Saat pembicara tamu naik ke panggung, pembawa acara mengajak seluruh hadirin menyambutnya dengan tepuk tangan meriah. Lengkapi kalimatnya.', 'As the guest speaker walks onto the stage, the host invites the audience to welcome them with a warm round of applause. Complete the sentence.'],
        'ゲストの山田[やまだ]先生[せんせい]の登場[とうじょう]です。みなさま、大[おお]きな（　）でお迎[むか]えください。',
        [
          ['拍手[はくしゅ]', '拍手[はくしゅ]'],
          ['批判[ひはん]', '批判[ひはん]'],
          ['被害[ひがい]', '被害[ひがい]'],
          ['裁判[さいばん]', '裁判[さいばん]'],
        ],
        0,
        [
          ['Benar! 大きな拍手でお迎えください berarti "mohon sambut dengan tepuk tangan yang meriah".', 'Correct! 大きな拍手でお迎えください means "please welcome them with a big round of applause".'],
          ['批判 berarti kritik.', '批判 means criticism.'],
          ['被害 berarti kerugian/kerusakan.', '被害 means damage.'],
          ['裁判 berarti persidangan.', '裁判 means court trial.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V585',
    meaning: ['dukungan; sorakan penyemangat; menyemangati', 'cheering; rooting for; support; encouragement'],
    usage: [
      'Menyebut tindakan menyemangati tim olahraga di stadion maupun mendukung impian, ujian, atau usaha seseorang (チームを応援する = mendukung tim, 夢を応援する = mendukung impian, 応援歌 = lagu penyemangat). Dapat ditambah する.',
      'Refers to cheering on a sports team as well as supporting someone’s dream, exam, or endeavor (チームを応援する, 夢を応援する = support a dream). Pairs with する.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: 'スタジアムで地元[じもと]のチームを一生懸命[いっしょうけんめい]応援[おうえん]する', translation: ['menyemangati tim lokal sekuat tenaga di stadion', 'to cheer whole-heartedly for the hometown team at the stadium'] },
        { ja: '友達[ともだち]の新[あたら]しい挑戦[ちょうせん]を心[こころ]から応援[おうえん]する', translation: ['mendukung tantangan baru teman dengan sepenuh hati', 'to wholeheartedly support a friend’s new challenge'] },
      ],
      kanjiLinks: [
        { character: '応', meaning: ['menanggapi; menyahut', 'respond; answer'] },
        { character: '援', meaning: ['membantu; menopang', 'aid; support'] },
      ],
    },
    examples: [
      {
        context: ['Lomba olahraga', 'Sports match'],
        ja: '声[こえ]がかれるほど応援[おうえん]したおかげか、最後[さいご]の一分[いっぷん]で逆転[ぎゃくてん]しました。',
        translation: ['Mungkin berkat sorakan kami sampai suara serak, tim berhasil membalikkan keadaan di menit terakhir.', 'Maybe thanks to us cheering until our voices went hoarse, they pulled off a comeback in the final minute.'],
      },
      {
        context: ['Sebelum ujian', 'Before an exam'],
        ja: '試験[しけん]の前日[ぜんじつ]に家族[かぞく]から応援[おうえん]のメッセージが届[とど]いて、元気[げんき]が出[で]ました。',
        translation: ['Sehari sebelum ujian datang pesan penyemangat dari keluarga sehingga saya kembali bersemangat.', 'The day before the exam, encouraging messages from my family cheered me up.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 応援[おうえん].', 'Choose the correct reading for 応援[おうえん].'],
        '応援[おうえん]',
        [
          ['おうえん', 'おうえん'],
          ['おえん', 'おえん'],
          ['こうえん', 'こうえん'],
          ['おうあん', 'おうあん'],
        ],
        0,
        [
          ['Benar! 応援 dibaca おうえん.', 'Correct! 応援 is read おうえん.'],
          ['応 dibaca panjang おう, bukan お.', '応 has a long vowel おう, not お.'],
          ['こうえん adalah 公園 (taman) atau 講演 (kuliah umum).', 'こうえん is 公園 (park) or 講演 (lecture).'],
          ['援 dibaca えん, bukan あん.', '援 is read えん, not あん.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Walaupun Anda tidak bisa hadir langsung di stadion, Anda menonton lewat TV dan mendukung tim kesayangan dari rumah. Lengkapi kalimatnya.', 'Even though you cannot go to the stadium, you watch on TV and cheer for your favorite team from home. Complete the sentence.'],
        '会場[かいじょう]には行[い]けませんが、テレビの前[まえ]から日本代表[にほんだいひょう]を（　）しています。',
        [
          ['応援[おうえん]', '応援[おうえん]'],
          ['批判[ひはん]', '批判[ひはん]'],
          ['建設[けんせつ]', '建設[けんせつ]'],
          ['翻訳[ほんやく]', '翻訳[ほんやく]'],
        ],
        0,
        [
          ['Benar! 日本代表を応援しています berarti mendukung / menyemangati tim nasional Jepang.', 'Correct! 日本代表を応援しています means cheering on Team Japan.'],
          ['批判 berarti mengkritik.', '批判 means criticizing.'],
          ['建設 berarti membangun gedung/infrastruktur.', '建設 means constructing.'],
          ['翻訳 berarti menerjemahkan.', '翻訳 means translating.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V586',
    meaning: ['dunia; jagat; ranah / lingkungan tertentu', 'world; globe; realm'],
    usage: [
      'Menyebut seluruh bumi dan negara-negara di dunia (世界中 = seluruh dunia, 世界遺産 = warisan dunia) maupun dunia/ranah bidang tertentu (音楽の世界 = dunia musik, 物語の世界 = dunia cerita).',
      'Refers to the entire globe and its nations (世界中 = all over the world, 世界遺産 = World Heritage) as well as a specific sphere or realm (音楽の世界 = the world of music).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '世界[せかい]中[じゅう]から観光客[かんこうきゃく]が訪[おとず]れる', translation: ['wisatawan berkunjung dari seluruh dunia', 'tourists visit from all around the world'] },
        { ja: '世界[せかい]遺産[いさん]に登録[とうろく]された古[ふる]い町並[まちな]み', translation: ['kawasan kota tua yang terdaftar sebagai Situs Warisan Dunia', 'an old townscape registered as a World Heritage Site'] },
      ],
      kanjiLinks: [
        { character: '世', meaning: ['dunia; zaman', 'world; era'] },
        { character: '界', meaning: ['batas; wilayah', 'boundary; realm'] },
      ],
    },
    examples: [
      {
        context: ['Kuliner Jepang', 'Japanese food'],
        ja: '日本[にほん]のアニメや和食[わしょく]は、今[いま]や世界[せかい]各地[かくち]で親[した]しまれています。',
        translation: ['Anime dan kuliner tradisional Jepang kini digemari di berbagai penjuru dunia.', 'Japanese anime and traditional cuisine are now enjoyed in every corner of the world.'],
      },
      {
        context: ['Membaca buku', 'Reading'],
        ja: 'ページを開[ひら]いた瞬間[しゅんかん]、あっという間[ま]に物語[ものがたり]の世界[せかい]に引[ひ]き込[こ]まれました。',
        translation: ['Begitu membuka halaman buku, dalam sekejap saya langsung larut ke dalam dunia ceritanya.', 'The moment I opened the page, I was instantly drawn into the world of the story.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 世界[せかい].', 'Choose the correct reading for 世界[せかい].'],
        '世界[せかい]',
        [
          ['せかい', 'せかい'],
          ['せいがい', 'せいがい'],
          ['せがい', 'せがい'],
          ['しゃかい', 'しゃかい'],
        ],
        0,
        [
          ['Benar! 世界 dibaca せかい.', 'Correct! 世界 is read せかい.'],
          ['世 dibaca pendek せ dan 界 tidak bersuara かい.', '世 has a short vowel せ and 界 is unvoiced かい.'],
          ['界 dibaca かい tanpa tenten.', '界 is unvoiced かい.'],
          ['しゃかい adalah 社会 (masyarakat).', 'しゃかい is 社会 (society).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Gunung Fuji dan kuil-kuil kuno di Kyoto terkenal hingga mancanegara dan terdaftar sebagai situs warisan dunia. Lengkapi kalimatnya.', 'Mount Fuji and Kyoto’s ancient temples are renowned globally and registered as World Heritage Sites. Complete the sentence.'],
        '富士山[ふじさん]は二千十三年[にせんじゅうさんねん]に（　）文化[ぶんか]遺産[いさん]に登録[とうろく]されました。',
        [
          ['世界[せかい]', '世界[せかい]'],
          ['裁判[さいばん]', '裁判[さいばん]'],
          ['拍手[はくしゅ]', '拍手[はくしゅ]'],
          ['犯人[はんにん]', '犯人[はんにん]'],
        ],
        0,
        [
          ['Benar! 世界文化遺産 berarti Situs Warisan Budaya Dunia.', 'Correct! 世界文化遺産 means World Cultural Heritage Site.'],
          ['裁判 berarti persidangan.', '裁判 means court trial.'],
          ['拍手 berarti tepuk tangan.', '拍手 means applause.'],
          ['犯人 berarti pelaku kejahatan.', '犯人 means culprit.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V587',
    meaning: ['masyarakat; dunia kerja / publik', 'society; the public; the working world'],
    usage: [
      'Menyebut tatanan kehidupan bersama manusia (高齢社会 = masyarakat menua, 社会問題 = masalah sosial) serta dunia kerja dewasa setelah lulus sekolah (社会に出る = terjun ke dunia kerja/masyarakat, 社会人 = pekerja/warga dewasa mandiri).',
      'Refers to human society as a whole (高齢社会 = aging society, 社会問題 = social issue) and also the adult working world after school (社会に出る = enter the workforce, 社会人 = working adult).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '大学[だいがく]を卒業[そつぎょう]して社会[しゃかい]に出[で]る', translation: ['lulus kuliah lalu terjun ke dunia kerja/masyarakat', 'to graduate from university and enter the working world'] },
        { ja: '環境[かんきょう]問題[もんだい]は社会[しゃかい]全体[ぜんたい]で取[と]り組[く]むべきだ', translation: ['masalah lingkungan harus ditangani bersama oleh seluruh masyarakat', 'environmental issues should be tackled by society as a whole'] },
      ],
      kanjiLinks: [
        { character: '社', meaning: ['perkumpulan; komunitas', 'community; company'] },
        { character: '会', meaning: ['berkumpul; masyarakat', 'gather; society'] },
      ],
    },
    examples: [
      {
        context: ['Kehidupan setelah lulus', 'Life after graduation'],
        ja: '社会[しゃかい]に出[で]てから、時間[じかん]を守[まも]ることや丁寧[ていねい]な言葉遣[ことばづか]いの大切[たいせつ]さを実感[じっかん]しました。',
        translation: ['Setelah terjun ke dunia kerja, saya merasakan betul pentingnya disiplin waktu dan tutur kata yang sopan.', 'After entering the working world, I truly felt how important punctuality and polite language are.'],
      },
      {
        context: ['Pelajaran sekolah', 'School studies'],
        ja: '新聞[しんぶん]を毎日[まいにち]読[よ]むと、今[いま]の社会[しゃかい]でどんな課題[かだい]が議論[ぎろん]されているか分[わ]かります。',
        translation: ['Dengan membaca koran setiap hari, kita jadi tahu isu apa yang sedang dibahas di masyarakat saat ini.', 'Reading the newspaper daily helps you see what issues are being debated in society today.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 社会[しゃかい].', 'Choose the correct reading for 社会[しゃかい].'],
        '社会[しゃかい]',
        [
          ['しゃかい', 'しゃかい'],
          ['かいしゃ', 'かいしゃ'],
          ['じゃかい', 'じゃかい'],
          ['せかい', 'せかい'],
        ],
        0,
        [
          ['Benar! 社会 dibaca しゃかい.', 'Correct! 社会 is read しゃかい.'],
          ['かいしゃ adalah 会社 (perusahaan)—urutan kanjinya terbalik!', 'かいしゃ is 会社 (company)—the kanji are reversed!'],
          ['社 dibaca しゃ tanpa tenten.', '社 is unvoiced しゃ.'],
          ['せかい adalah 世界 (dunia).', 'せかい is 世界 (world).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Pada seminar mahasiswa tingkat akhir, pembicara membahas bagaimana agar siap berkontribusi bagi masyarakat setelah lulus. Lengkapi kalimatnya.', 'At a seminar for graduating seniors, the speaker talks about contributing to society after graduation. Complete the sentence.'],
        '大学[だいがく]で学[まな]んだ知識[ちしき]を生[い]かして、（　）の役[やく]に立[た]つ仕事[しごと]がしたいです。',
        [
          ['社会[しゃかい]', '社会[しゃかい]'],
          ['泥棒[どろぼう]', '泥棒[どろぼう]'],
          ['拍手[はくしゅ]', '拍手[はくしゅ]'],
          ['賞[しょう]', '賞[しょう]'],
        ],
        0,
        [
          ['Benar! 社会の役に立つ仕事 berarti pekerjaan yang bermanfaat bagi masyarakat.', 'Correct! 社会の役に立つ仕事 means work that contributes to society.'],
          ['泥棒 adalah pencuri.', '泥棒 means thief.'],
          ['拍手 adalah tepuk tangan.', '拍手 means applause.'],
          ['賞 adalah penghargaan.', '賞 means prize/award.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V588',
    meaning: ['budaya; kebudayaan', 'culture'],
    usage: [
      'Menyebut keseluruhan adat, seni, bahasa, kuliner, serta cara hidup suatu bangsa atau daerah (日本文化 = budaya Jepang, 食文化 = budaya kuliner, 文化祭 = festival budaya sekolah, 異文化交流 = pertukaran lintas budaya).',
      'Refers to the customs, arts, language, cuisine, and way of life of a people or region (日本文化 = Japanese culture, 食文化 = food culture, 文化祭 = school cultural festival).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '異[こと]なる国[くに]の文化[ぶんか]や習慣[しゅうかん]を尊重[そんちょう]する', translation: ['menghormati budaya dan kebiasaan negara lain', 'to respect the culture and customs of other countries'] },
        { ja: '地域[ちいき]の食[しょく]文化[ぶんか]を次[つぎ]の世代[せだい]へ伝[つた]える', translation: ['mewariskan budaya kuliner daerah ke generasi berikutnya', 'to pass down local food culture to the next generation'] },
      ],
      kanjiLinks: [
        { character: '文', meaning: ['tulisan; peradaban', 'writing; refinement'] },
        { character: '化', meaning: ['berubah; membentuk', 'change; cultivate'] },
      ],
    },
    examples: [
      {
        context: ['Belajar bahasa asing', 'Learning a foreign language'],
        ja: '言葉[ことば]を学[まな]ぶことは、その国[くに]の歴史[れきし]や文化[ぶんか]を深[ふか]く知[し]ることにもつながります。',
        translation: ['Mempelajari suatu bahasa juga terhubung dengan mengenal sejarah dan budaya negaranya lebih dalam.', 'Learning a language also leads to a deeper understanding of that country’s history and culture.'],
      },
      {
        context: ['Kehidupan SMA di Jepang', 'Japanese high school life'],
        ja: '秋[あき]の文化祭[ぶんかさい]では、クラスみんなで演劇[えんげき]を上演[じょうえん]することになりました。',
        translation: ['Pada festival budaya musim gugur, seluruh kelas memutuskan mementaskan drama bersama.', 'For the autumn cultural festival, our whole class decided to put on a play together.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 文化[ぶんか].', 'Choose the correct reading for 文化[ぶんか].'],
        '文化[ぶんか]',
        [
          ['ぶんか', 'ぶんか'],
          ['もんか', 'もんか'],
          ['ぶんが', 'ぶんが'],
          ['ふみか', 'ふみか'],
        ],
        0,
        [
          ['Benar! 文化 dibaca ぶんか.', 'Correct! 文化 is read ぶんか.'],
          ['文 di kata ini dibaca ぶん, bukan もん (もんか = 門下).', '文 is read ぶん here, not もん.'],
          ['化 dibaca か tanpa tenten.', '化 is unvoiced か.'],
          ['文 memakai bacaan on ぶん, bukan ふみ.', '文 takes its on-reading ぶん here.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Ketika tinggal di luar negeri, Anda merasakan kejutan kecil akibat perbedaan kebiasaan dan kebudayaan setempat. Lengkapi kalimatnya.', 'While living abroad, you experience mild surprises due to differences in local customs and culture. Complete the sentence.'],
        '海外[かいがい]で暮[く]らしてみて、国[くに]によって食事[しょくじ]のマナーや（　）がこんなに違[ちが]うのかと驚[おどろ]きました。',
        [
          ['文化[ぶんか]', '文化[ぶんか]'],
          ['犯人[はんにん]', '犯人[はんにん]'],
          ['被害[ひがい]', '被害[ひがい]'],
          ['裁判[さいばん]', '裁判[さいばん]'],
        ],
        0,
        [
          ['Benar! 食事のマナーや文化が違う berarti tata krama makan dan budayanya berbeda.', 'Correct! 食事のマナーや文化が違う means dining etiquette and culture differ.'],
          ['犯人 adalah pelaku kejahatan.', '犯人 means culprit.'],
          ['被害 adalah kerugian/kerusakan.', '被害 means damage.'],
          ['裁判 adalah persidangan.', '裁判 means court trial.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V589',
    meaning: ['tradisi; adat turun-temurun', 'tradition; heritage; convention'],
    usage: [
      'Menyebut kebiasaan, kesenian, kerajinan, atau upacara yang diwariskan dari generasi ke generasi sejak lama (伝統を守る = menjaga tradisi, 伝統を受け継ぐ = mewarisi tradisi, 伝統的な料理 = masakan tradisional).',
      'Refers to customs, crafts, arts, or rituals handed down across generations (伝統を守る = preserve tradition, 伝統を受け継ぐ = inherit a tradition, 伝統的な = traditional).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '何百[なんびゃく]年[ねん]も続[つづ]く地域[ちいき]の伝統[でんとう]を守[まも]る', translation: ['menjaga tradisi daerah yang telah berlangsung ratusan tahun', 'to preserve a local tradition going back hundreds of years'] },
        { ja: '日本[にほん]の伝統[でんとう]的[てき]な茶道[さどう]を体験[たいけん]する', translation: ['mencoba upacara minum teh tradisional Jepang', 'to experience the traditional Japanese tea ceremony'] },
      ],
      kanjiLinks: [
        { character: '伝', meaning: ['mewariskan; meneruskan', 'hand down; transmit'] },
        { character: '統', meaning: ['menyatukan; garis keturunan', 'unify; lineage'] },
      ],
    },
    examples: [
      {
        context: ['Kerajinan tangan', 'Traditional crafts'],
        ja: 'この町[まち]の陶器[とうき]づくりは、親子[おやこ]三代[さんだい]にわたって伝統[でんとう]の技術[ぎじゅつ]が受[う]け継[つ]がれています。',
        translation: ['Pembuatan keramik di kota ini mewariskan teknik tradisional selama tiga generasi orang tua dan anak.', 'Pottery making in this town has passed down traditional techniques across three generations.'],
      },
      {
        context: ['Perayaan Tahun Baru', 'New Year’s'],
        ja: 'お正月[しょうがつ]に家族[かぞく]全員[ぜんいん]でおせち料理[りょうり]を食[た]べるのは、昔[むかし]からの伝統[でんとう]です。',
        translation: ['Menyantap hidangan osechi bersama seluruh keluarga saat Tahun Baru adalah tradisi turun-temurun.', 'Eating osechi dishes together as a family on New Year’s Day is a time-honored tradition.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 伝統[でんとう].', 'Choose the correct reading for 伝統[でんとう].'],
        '伝統[でんとう]',
        [
          ['でんとう', 'でんとう'],
          ['でんどう', 'でんどう'],
          ['でんと', 'でんと'],
          ['てんとう', 'てんとう'],
        ],
        0,
        [
          ['Benar! 伝統 dibaca でんとう.', 'Correct! 伝統 is read でんとう.'],
          ['でんどう adalah 電動 (bertenaga listrik), bukan 伝統!', 'でんどう is 電動 (electric-powered), not 伝統!'],
          ['統 dibaca panjang とう, bukan と.', '統 has a long vowel とう, not と.'],
          ['伝 dibaca bersuara でん, bukan てん.', '伝 is voiced でん, not てん.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Para perajin muda di desa itu berusaha mempertahankan teknik tenun warisan leluhur sambil menyesuaikannya dengan selera modern. Lengkapi kalimatnya.', 'Young artisans in the village strive to preserve ancestral weaving traditions while adapting to modern tastes. Complete the sentence.'],
        '古[ふる]い（　）を大切[たいせつ]にしながら、現代[げんだい]の生活[せいかつ]に合[あ]う新[あたら]しい作品[さくひん]を作[つく]っています。',
        [
          ['伝統[でんとう]', '伝統[でんとう]'],
          ['警察[けいさつ]', '警察[けいさつ]'],
          ['批判[ひはん]', '批判[ひはん]'],
          ['法律違反[ほうりついはん]', '法律違反[ほうりついはん]'],
        ],
        0,
        [
          ['Benar! 古い伝統を大切にする berarti menghargai/menjaga tradisi lama.', 'Correct! 古い伝統を大切にする means cherishing old traditions.'],
          ['警察 berarti polisi.', '警察 means police.'],
          ['批判 berarti kritik.', '批判 means criticism.'],
          ['法律違反 berarti pelanggaran hukum.', '法律違反 means violation of the law.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V590',
    meaning: ['internasional; antarnegara', 'international'],
    usage: [
      'Menyatakan hal yang melintasi batas negara atau melibatkan berbagai bangsa. Sangat produktif membentuk kata majemuk seperti 国際線 (penerbangan internasional), 国際交流 (pertukaran internasional), 国際会議 (konferensi internasional), dan adjektiva-na 国際的 (bersifat internasional).',
      'Refers to matters crossing national borders or involving multiple nations. Widely used in compounds like 国際線 (international flight), 国際交流 (international exchange), 国際会議 (international conference), and the na-adjective 国際的.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '地域[ちいき]の国際[こくさい]交流[こうりゅう]イベントに参加[さんか]する', translation: ['mengikuti acara pertukaran budaya internasional setempat', 'to join a local international exchange event'] },
        { ja: '空港[くうこう]の国際[こくさい]線[せん]ターミナルへ向[む]かう', translation: ['menuju terminal penerbangan internasional bandara', 'to head to the airport’s international terminal'] },
      ],
      kanjiLinks: [
        { character: '国', meaning: ['negara', 'country'] },
        { character: '際', meaning: ['batas; antar-; kesempatan', 'border; inter-; occasion'] },
      ],
    },
    examples: [
      {
        context: ['Di bandara', 'At the airport'],
        ja: '国際[こくさい]線[せん]に乗[の]るときは、出発[しゅっぱつ]の二時間[にじかん]前[まえ]までに空港[くうこう]に着[つ]くと安心[あんしん]です。',
        translation: ['Saat naik penerbangan internasional, aman jika tiba di bandara paling lambat dua jam sebelum berangkat.', 'When taking an international flight, it’s safe to arrive at the airport at least two hours before departure.'],
      },
      {
        context: ['Kehidupan kampus', 'Campus life'],
        ja: '留学生[りゅうがくせい]と日本人[にほんじん]学生[がくせい]が一緒[いっしょ]に活動[かつどう]する国際[こくさい]交流[こうりゅう]サークルに入[はい]りました。',
        translation: ['Saya bergabung dengan klub pertukaran internasional tempat mahasiswa asing dan mahasiswa Jepang berkegiatan bersama.', 'I joined an international exchange club where international and Japanese students do activities together.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 国際[こくさい].', 'Choose the correct reading for 国際[こくさい].'],
        '国際[こくさい]',
        [
          ['こくさい', 'こくさい'],
          ['こくざい', 'こくざい'],
          ['くにさい', 'くにさい'],
          ['ごくさい', 'ごくさい'],
        ],
        0,
        [
          ['Benar! 国際 dibaca こくさい.', 'Correct! 国際 is read こくさい.'],
          ['際 dibaca さい tanpa tenten.', '際 is unvoiced さい.'],
          ['国 di kata majemuk ini memakai bacaan on こく, bukan くに.', '国 takes its on-reading こく here, not くに.'],
          ['国 dibaca tidak bersuara こく, bukan ごく.', '国 is unvoiced こく, not ごく.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Untuk mengirim paket ke luar negeri, Anda menanyakan tarif pengiriman pos antarnegara di loket kantor pos. Lengkapi kalimatnya.', 'To mail a parcel abroad, you ask about international postage rates at the post office counter. Complete the sentence.'],
        '郵便局[ゆうびんきょく]で、ヨーロッパへ荷物[にもつ]を送[おく]るための（　）郵便[ゆうびん]の料金[りょうきん]を聞[き]きました。',
        [
          ['国際[こくさい]', '国際[こくさい]'],
          ['泥棒[どろぼう]', '泥棒[どろぼう]'],
          ['拍手[はくしゅ]', '拍手[はくしゅ]'],
          ['作者[さくしゃ]', '作者[さくしゃ]'],
        ],
        0,
        [
          ['Benar! 国際郵便 berarti pos internasional.', 'Correct! 国際郵便 means international mail.'],
          ['泥棒 adalah pencuri.', '泥棒 means thief.'],
          ['拍手 adalah tepuk tangan.', '拍手 means applause.'],
          ['作者 adalah pencipta karya.', '作者 means creator of a work.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V591',
    meaning: ['persidangan; pengadilan (proses hukum)', 'trial; court judgment; lawsuit'],
    usage: [
      'Menyebut proses pemeriksaan dan pemutusan perkara di pengadilan (裁判を行う = menggelar persidangan, 裁判を受ける = menjalani persidangan, 裁判所 = gedung pengadilan, 裁判官 = hakim). Dapat ditambah する.',
      'Refers to a legal trial or judicial proceedings in court (裁判を行う = hold a trial, 裁判を受ける = stand trial, 裁判所 = courthouse, 裁判官 = judge). Pairs with する.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '弁護士[べんごし]と相談[そうだん]して裁判[さいばん]の準備[じゅんび]を進[すす]める', translation: ['berkonsultasi dengan pengacara untuk mempersiapkan persidangan', 'to consult a lawyer and prepare for a trial'] },
        { ja: '長[なが]い裁判[さいばん]の末[すえ]についに判決[はんけつ]が下[くだ]る', translation: ['putusan akhirnya dijatuhkan setelah persidangan yang panjang', 'a verdict is finally handed down after a long trial'] },
      ],
      kanjiLinks: [
        { character: '裁', meaning: ['mengadili; memutus', 'judge; tailor'] },
        { character: '判', meaning: ['keputusan; menilai', 'verdict; distinguish'] },
      ],
    },
    examples: [
      {
        context: ['Berita hukum', 'Legal news'],
        ja: '全国[ぜんこく]から注目[ちゅうもく]を集[あつ]めていた事件[じけん]の裁判[さいばん]が、今日[きょう]東京[とうきょう]地方[ちほう]裁判所[さいばんしょ]で開[ひら]かれました。',
        translation: ['Persidangan kasus yang menarik perhatian nasional digelar hari ini di Pengadilan Distrik Tokyo.', 'The trial for the case drawing nationwide attention opened today at the Tokyo District Court.'],
      },
      {
        context: ['Studi hukum', 'Law class'],
        ja: '法学部[ほうがくぶ]の授業[じゅぎょう]の一環[いっかん]で、実際[じっさい]の裁判[さいばん]を傍聴[ぼうちょう]しに行[い]きました。',
        translation: ['Sebagai bagian dari kuliah fakultas hukum, saya pergi menghadiri dan menyaksikan langsung persidangan sungguhan.', 'As part of a law school course, I went to observe an actual court trial.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 裁判[さいばん].', 'Choose the correct reading for 裁判[さいばん].'],
        '裁判[さいばん]',
        [
          ['さいばん', 'さいばん'],
          ['さいはん', 'さいはん'],
          ['ざいばん', 'ざいばん'],
          ['たいばん', 'たいばん'],
        ],
        0,
        [
          ['Benar! 裁判 dibaca さいばん (判 mengalami rendaku menjadi ばん).', 'Correct! 裁判 is read さいばん (判 voices to ばん).'],
          ['判 di kata 裁判 dibaca bersuara ばん, bukan はん (berbeda dengan 批判 ひはん).', '判 is voiced ばん in 裁判, unlike unvoiced はん in 批判 (ひはん).'],
          ['裁 dibaca tidak bersuara さい, bukan ざい.', '裁 is unvoiced さい, not ざい.'],
          ['裁 dibaca さい, bukan たい.', '裁 is read さい, not たい.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Sengketa kontrak antara dua perusahaan gagal diselesaikan lewat negosiasi sehingga akhirnya dibawa ke persidangan. Lengkapi kalimatnya.', 'A contract dispute between two companies could not be settled by negotiation and ended up going to court. Complete the sentence.'],
        '話[はな]し合[あ]いでは解決[かいけつ]できなかったので、弁護士[べんごし]を立[た]てて（　）で争[あらそ]うことになりました。',
        [
          ['裁判[さいばん]', '裁判[さいばん]'],
          ['招待[しょうたい]', '招待[しょうたい]'],
          ['拍手[はくしゅ]', '拍手[はくしゅ]'],
          ['応援[おうえん]', '応援[おうえん]'],
        ],
        0,
        [
          ['Benar! 裁判で争う berarti menyelesaikan sengketa melalui persidangan.', 'Correct! 裁判で争う means contesting a dispute in court.'],
          ['招待 berarti undangan.', '招待 means invitation.'],
          ['拍手 berarti tepuk tangan.', '拍手 means applause.'],
          ['応援 berarti dukungan/sorakan.', '応援 means cheering/support.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V592',
    meaning: ['karya (seni / sastra / film / kerajinan)', 'work (of art, literature, film, music, or craft)'],
    usage: [
      'Menyebut hasil ciptaan kreatif seperti novel, lukisan, film, patung, lagu, foto, atau kerajinan tangan (代表作品 = karya utama, 作品を展示する = memamerkan karya, 作品を応募する = mendaftarkan karya ke lomba).',
      'Refers to any creative work—a novel, painting, film, sculpture, piece of music, photo, or handmade craft (代表作品 = signature work, 作品を展示する = exhibit works).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '卒業[そつぎょう]制作[せいさく]の作品[さくひん]をギャラリーに展示[てんじ]する', translation: ['memamerkan karya tugas akhir di galeri', 'to exhibit graduation works at a gallery'] },
        { ja: 'この監督[かんとく]の最新[さいしん]作品[さくひん]を映画館[えいがかん]で観[み]る', translation: ['menonton karya terbaru sutradara ini di bioskop', 'to watch this director’s latest work at the theater'] },
      ],
      kanjiLinks: [
        { character: '作', meaning: ['membuat; mencipta', 'make; create'] },
        { character: '品', meaning: ['barang; karya', 'item; article'] },
      ],
    },
    examples: [
      {
        context: ['Di museum seni', 'At an art museum'],
        ja: 'この美術館[びじゅつかん]では、地元[じもと]の画家[がか]たちが描[えが]いた約[やく]百点[ひゃくてん]の作品[さくひん]が公開[こうかい]されています。',
        translation: ['Di museum seni ini dipamerkan sekitar seratus karya yang dilukis oleh para pelukis setempat.', 'Around a hundred works painted by local artists are on display at this museum.'],
      },
      {
        context: ['Lomba fotografi', 'Photo contest'],
        ja: '写真[しゃしん]コンテストには、全国[ぜんこく]から三千点[さんぜんてん]を超[こ]える作品[さくひん]が集[あつ]まりました。',
        translation: ['Lebih dari tiga ribu karya terkumpul dari seluruh penjuru negeri untuk lomba fotografi tersebut.', 'Over three thousand entries poured in from across the country for the photography contest.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 作品[さくひん].', 'Choose the correct reading for 作品[さくひん].'],
        '作品[さくひん]',
        [
          ['さくひん', 'さくひん'],
          ['さっぴん', 'さっぴん'],
          ['さくしな', 'さくしな'],
          ['ざくひん', 'ざくひん'],
        ],
        0,
        [
          ['Benar! 作品 dibaca さくひん.', 'Correct! 作品 is read さくひん.'],
          ['作 + 品 tidak menjadi konsonan ganda; bacaannya tetap さくひん.', '作 + 品 does not contract; it stays さくひん.'],
          ['品 di kata majemuk ini memakai bacaan on ひん, bukan しな.', '品 takes its on-reading ひん here, not しな.'],
          ['作 dibaca tidak bersuara さく, bukan ざく.', '作 is unvoiced さく, not ざく.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Di aula sekolah terpajang patung tanah liat dan lukisan hasil buatan para siswa selama satu semester. Lengkapi kalimatnya.', 'Clay sculptures and paintings created by students over the semester are displayed in the school hall. Complete the sentence.'],
        '体育館[たいいくかん]には、生徒[せいと]たちが美術[びじゅつ]の授業[じゅぎょう]で作[つく]った（　）が並[なら]んでいます。',
        [
          ['作品[さくひん]', '作品[さくひん]'],
          ['警察[けいさつ]', '警察[けいさつ]'],
          ['裁判[さいばん]', '裁判[さいばん]'],
          ['被災[ひさい]', '被災[ひさい]'],
        ],
        0,
        [
          ['Benar! 授業で作った作品 berarti karya yang dibuat di kelas seni.', 'Correct! 授業で作った作品 means works created in art class.'],
          ['警察 berarti polisi.', '警察 means police.'],
          ['裁判 berarti persidangan.', '裁判 means court trial.'],
          ['被災 berarti terdampak bencana.', '被災 means hit by a disaster.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V593',
    meaning: ['pencipta karya; pembuat / pengarang (suatu karya tertentu)', 'creator; author (of a specific work)'],
    usage: [
      'Menyebut siapa pembuat atau pencipta dari sebuah karya konkret—baik buku, komik, lukisan, puisi, maupun kerajinan (この絵の作者 = pelukis/pencipta lukisan ini, 作者不明 = penciptanya tidak diketahui).',
      'Refers to the creator or author of a specific piece—a book, manga, painting, poem, or craft (この絵の作者 = the creator of this painting, 作者不明 = author unknown).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: 'この絵本[えほん]の作者[さくしゃ]にサインをもらう', translation: ['mendapat tanda tangan dari pencipta buku bergambar ini', 'to get an autograph from the author of this picture book'] },
        { ja: '古[ふる]い掛[か]け軸[じく]は作者[さくしゃ]が不明[ふめい]だ', translation: ['pencipta gulungan lukisan kuno itu tidak diketahui', 'the creator of the old hanging scroll is unknown'] },
      ],
      nuance: [
        {
          compareTerm: '作家',
          compareReading: 'さっか',
          diff: [
            '作者 merujuk pada "siapa pembuat karya X" (bisa siswa, pelukis, komikus, atau penulis—selalu terkait karya tertentu, mis. この小説の作者). 作家 merujuk pada profesi/identitas seseorang sebagai penulis atau seniman kreatif profesional (有名な作家になる = menjadi penulis terkenal).',
            '作者 identifies the creator of a particular work (この絵の作者 = the creator of this painting, professional or amateur). 作家 denotes a profession—a novelist, author, or creative artist (有名な作家 = a famous writer).',
          ],
        },
      ],
      kanjiLinks: [
        { character: '作', meaning: ['membuat; mencipta', 'make; create'] },
        { character: '者', meaning: ['orang; pelaku', 'person'] },
      ],
    },
    examples: [
      {
        context: ['Di pameran buku', 'At a book fair'],
        ja: 'サイン会[かい]では、好[す]きなマンガの作者[さくしゃ]と直接[ちょくせつ]話[はな]すことができて感動[かんどう]しました。',
        translation: ['Di acara tanda tangan, saya terharu bisa berbicara langsung dengan pencipta komik favorit saya.', 'At the signing event, I was moved to speak in person with the creator of my favorite manga.'],
      },
      {
        context: ['Di kelas sastra', 'In literature class'],
        ja: 'この詩[し]が書[か]かれた背景[はいけい]を知[し]ると、作者[さくしゃ]の込[こ]めた思[おも]いがよく分[わ]かります。',
        translation: ['Jika mengetahui latar belakang penulisan puisi ini, kita jadi memahami perasaan yang dituangkan pengarangnya.', 'Learning the background of this poem helps you understand the feelings the author put into it.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 作者[さくしゃ].', 'Choose the correct reading for 作者[さくしゃ].'],
        '作者[さくしゃ]',
        [
          ['さくしゃ', 'さくしゃ'],
          ['さっしゃ', 'さっしゃ'],
          ['さっか', 'さっか'],
          ['さくじゃ', 'さくじゃ'],
        ],
        0,
        [
          ['Benar! 作者 dibaca さくしゃ.', 'Correct! 作者 is read さくしゃ.'],
          ['作 + 者 tidak mengalami kontraksi っ; tetap さくしゃ.', '作 + 者 does not contract to っ; it stays さくしゃ.'],
          ['さっか adalah bacaan 作家 (penulis profesional).', 'さっか is the reading of 作家 (novelist/writer).'],
          ['者 dibaca tidak bersuara しゃ, bukan じゃ.', '者 is unvoiced しゃ, not じゃ.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Di samping patung kayu tua di museum terpasang keterangan bahwa nama penciptanya tidak diketahui. Lengkapi kalimatnya.', 'Beside an ancient wooden statue at the museum, a placard states that the creator is unknown. Complete the sentence.'],
        'この木彫[きぼ]りの像[ぞう]は江戸[えど]時代[じだい]のものですが、（　）の名前[なまえ]は分[わ]かっていません。',
        [
          ['作者[さくしゃ]', '作者[さくしゃ]'],
          ['犯人[はんにん]', '犯人[はんにん]'],
          ['泥棒[どろぼう]', '泥棒[どろぼう]'],
          ['警察[けいさつ]', '警察[けいさつ]'],
        ],
        0,
        [
          ['Benar! 作者の名前は分かっていない berarti nama pencipta karya itu tidak diketahui.', 'Correct! 作者の名前は分かっていない means the creator’s name is unknown.'],
          ['犯人 adalah pelaku kejahatan.', '犯人 means culprit.'],
          ['泥棒 adalah pencuri.', '泥棒 means thief.'],
          ['警察 adalah polisi.', '警察 means police.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V594',
    meaning: ['penulis; pengarang (profesi); seniman kreatif', 'writer; novelist; author (by profession)'],
    usage: [
      'Menyebut seseorang yang berprofesi menciptakan karya tulis—terutama novelis atau pengarang sastra (人気作家 = penulis populer, 推理作家 = penulis misteri). Juga dipakai untuk seniman bidang tertentu seperti 陶芸作家 (seniman keramik) atau 放送作家 (penulis naskah siaran).',
      'Refers to a professional writer—especially a novelist or literary author (人気作家 = popular author, 推理作家 = mystery writer)—as well as professional creative artists (陶芸作家 = ceramic artist).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '海外[かいがい]でも人気[にんき]のある日本人[にほんじん]作家[さっか]', translation: ['penulis Jepang yang juga populer di luar negeri', 'a Japanese author popular overseas as well'] },
        { ja: '将来[しょうらい]は小説[しょうせつ]を書[か]く作家[さっか]になりたい', translation: ['kelak ingin menjadi penulis novel', 'to want to become a novelist in the future'] },
      ],
      kanjiLinks: [
        { character: '作', meaning: ['mencipta', 'create'] },
        { character: '家', meaning: ['ahli; profesi', 'specialist; expert'] },
      ],
    },
    examples: [
      {
        context: ['Hobi membaca', 'Reading hobby'],
        ja: '好[す]きな作家[さっか]の新刊[しんかん]が出[で]るたび、発売日[はつばいび]に本屋[ほんや]へ走[はし]ります。',
        translation: ['Setiap kali buku baru dari penulis favorit saya terbit, saya langsung bergegas ke toko buku pada hari rilisnya.', 'Whenever my favorite author releases a new book, I rush to the bookstore on release day.'],
      },
      {
        context: ['Acara bincang buku', 'Author talk'],
        ja: '図書館[としょかん]のイベントで、地元[じもと]出身[しゅっしん]の作家[さっか]が小説[しょうせつ]の書[か]き方[かた]について語[かた]りました。',
        translation: ['Di acara perpustakaan, penulis asal daerah tersebut bercerita tentang cara menulis novel.', 'At a library event, a locally born author talked about how to write novels.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 作家[さっか].', 'Choose the correct reading for 作家[さっか].'],
        '作家[さっか]',
        [
          ['さっか', 'さっか'],
          ['さくか', 'さくか'],
          ['さくしゃ', 'さくしゃ'],
          ['さっいえ', 'さっいえ'],
        ],
        0,
        [
          ['Benar! 作家 mengalami kontraksi bunyi menjadi さっか.', 'Correct! 作家 contracts to さっか.'],
          ['作 + 家 berubah menjadi konsonan ganda さっか, bukan さくか.', '作 + 家 assimilates to double consonant さっか, not さくか.'],
          ['さくしゃ adalah bacaan 作者 (pencipta suatu karya).', 'さくしゃ is the reading of 作者 (creator of a work).'],
          ['家 di kata majemuk profesi selalu dibaca か (画家, 音楽家, 作家).', '家 as a professional suffix is always read か (画家, 音楽家, 作家).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Sejak SMP ia gemar menulis cerpen dan bercita-cita suatu hari nanti berkarier sebagai novelis profesional. Lengkapi kalimatnya.', 'Since junior high she has loved writing stories and dreams of becoming a professional novelist one day. Complete the sentence.'],
        '物語[ものがたり]を書[か]くのが好[す]きで、いつかプロの小[しょう]説[せつ]（　）としてデビューしたいと思[おも]っています。',
        [
          ['作家[さっか]', '作家[さっか]'],
          ['犯人[はんにん]', '犯人[はんにん]'],
          ['警察[けいさつ]', '警察[けいさつ]'],
          ['泥棒[どろぼう]', '泥棒[どろぼう]'],
        ],
        0,
        [
          ['Benar! 小説作家 berarti penulis novel profesional.', 'Correct! 小説作家 means a novelist / fiction writer.'],
          ['犯人 adalah pelaku kejahatan.', '犯人 means culprit.'],
          ['警察 adalah polisi.', '警察 means police.'],
          ['泥棒 adalah pencuri.', '泥棒 means thief.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V595',
    meaning: ['pelanggaran hukum; tindakan melanggar undang-undang', 'violation of the law; illegal act'],
    usage: [
      'Menyatakan perbuatan yang melanggar peraturan perundang-undangan (法律違反になる = menjadi pelanggaran hukum, 法律違反を犯す = melakukan pelanggaran hukum). Penting dalam topik berita, aturan lalu lintas, dan etika kerja. Dapat ditambah する.',
      'Refers to breaking a law or statutory regulation (法律違反になる = constitute a violation of the law). Frequently used in news, traffic rules, and workplace compliance. Pairs with する.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: 'お酒[さけ]を飲[の]んで車[くるま]を運転[うんてん]するのは重大[じゅうだい]な法律違反[ほうりついはん]だ', translation: ['mengemudi mobil setelah minum alkohol adalah pelanggaran hukum berat', 'driving after drinking alcohol is a serious violation of the law'] },
        { ja: '著作権[ちょさくけん]の法律違反[ほうりついはん]にならないよう確認[かくにん]する', translation: ['memastikan agar tidak melanggar hukum hak cipta', 'to check so as not to violate copyright law'] },
      ],
      kanjiLinks: [
        { character: '法', meaning: ['hukum; aturan', 'law; method'] },
        { character: '律', meaning: ['peraturan; disiplin', 'regulation; rhythm'] },
        { character: '違', meaning: ['menyimpang; melanggar', 'differ; violate'] },
        { character: '反', meaning: ['melawan; bertentangan', 'oppose; go against'] },
      ],
    },
    examples: [
      {
        context: ['Aturan lalu lintas', 'Traffic regulations'],
        ja: '日本[にほん]では、自転車[じてんしゃ]に乗[の]りながらスマートフォンを操作[そうさ]することも法律違反[ほうりついはん]になります。',
        translation: ['Di Jepang, mengoperasikan ponsel sambil mengendarai sepeda juga termasuk pelanggaran hukum.', 'In Japan, using a smartphone while riding a bicycle is also a violation of the law.'],
      },
      {
        context: ['Pelatihan kepatuhan kerja', 'Workplace compliance training'],
        ja: '新入[しんにゅう]社員[しゃいん]研修[けんしゅう]では、個人[こじん]情報[じょうほう]の扱[あつか]いで法律違反[ほうりついはん]を起[お]こさないための注意点[ちゅういてん]を学[まな]びました。',
        translation: ['Dalam pelatihan karyawan baru, kami mempelajari hal-hal yang harus diperhatikan agar tidak melanggar hukum saat menangani data pribadi.', 'During new-hire training, we learned precautions to avoid legal violations when handling personal data.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 法律違反[ほうりついはん].', 'Choose the correct reading for 法律違反[ほうりついはん].'],
        '法律違反[ほうりついはん]',
        [
          ['ほうりついはん', 'ほうりついはん'],
          ['ほりついはん', 'ほりついはん'],
          ['ほうりついばん', 'ほうりついばん'],
          ['ほうりつちがはん', 'ほうりつちがはん'],
        ],
        0,
        [
          ['Benar! 法律違反 dibaca ほうりついはん.', 'Correct! 法律違反 is read ほうりついはん.'],
          ['法 dibaca panjang ほう, bukan ほ.', '法 has a long vowel ほう, not ほ.'],
          ['反 dibaca tidak bersuara はん, bukan ばん.', '反 is unvoiced はん, not ばん.'],
          ['違 di kata majemuk ini memakai bacaan on い, bukan kun ちが.', '違 takes its on-reading い here, not ちが.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Mengunggah film bioskop secara penuh ke internet tanpa izin pemilik hak cipta termasuk tindakan melanggar undang-undang. Lengkapi kalimatnya.', 'Uploading a full theatrical movie online without copyright permission is an illegal violation of the law. Complete the sentence.'],
        '許可[きょか]なく映画[えいが]をインターネットにアップロードすることは（　）にあたります。',
        [
          ['法律違反[ほうりついはん]', '法律違反[ほうりついはん]'],
          ['伝統[でんとう]', '伝統[でんとう]'],
          ['招待[しょうたい]', '招待[しょうたい]'],
          ['応援[おうえん]', '応援[おうえん]'],
        ],
        0,
        [
          ['Benar! 法律違反にあたる berarti termasuk pelanggaran hukum.', 'Correct! 法律違反にあたる means constitutes a violation of the law.'],
          ['伝統 berarti tradisi.', '伝統 means tradition.'],
          ['招待 berarti undangan.', '招待 means invitation.'],
          ['応援 berarti dukungan/sorakan.', '応援 means cheering/support.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
];
