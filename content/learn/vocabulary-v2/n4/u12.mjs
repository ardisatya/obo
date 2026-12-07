// JLPT N4 Unit 12 — Dugaan dan kabar (Inference, News & Impressions)
// Single-source bilingual authored module (35 items: V386–V420).
import { bilingualQ } from '../bilingual-unit.mjs';

export default [
  {
    id: 'V386',
    meaning: ['rumor; gosip; desas-desus', 'rumor; gossip; hearsay'],
    usage: [
      'Menyatakan kabar angin yang beredar dari mulut ke mulut dan belum tentu benar (噂が広がる = rumor menyebar, 噂によると = menurut desas-desus, 噂をする = menggunjingkan / membicarakan).',
      'Refers to word-of-mouth talk or unverified hearsay (噂が広がる = a rumor spreads, 噂によると = according to rumor, 噂をする = gossip about).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '噂[うわさ]が広[ひろ]がる', translation: ['rumor menyebar luas', 'a rumor spreads'] },
        { ja: '噂[うわさ]によると', translation: ['menurut desas-desus / kabar angin', 'according to rumor'] },
      ],
      kanjiLinks: [{ character: '噂', meaning: ['rumor; desas-desus', 'rumor; gossip'] }],
    },
    examples: [
      {
        context: ['Obrolan di kantor', 'Office chatter'],
        ja: '噂[うわさ]によると、来月[らいげつ]駅前[えきまえ]に大[おお]きなパン屋[や]さんがオープンするらしいですよ。',
        translation: ['Menurut kabar yang beredar, bulan depan katanya akan buka toko roti besar di depan stasiun.', 'Rumor has it a large bakery is opening in front of the station next month.'],
      },
      {
        context: ['Menjaga etika', 'Being careful with hearsay'],
        ja: '根拠[こんきょ]のない噂[うわさ]をうのみにして、人[ひと]に広[ひろ]めるのは避[さ]けたほうがいいです。',
        translation: ['Sebaiknya hindari menelan mentah-mentah rumor tanpa dasar lalu menyebarkannya ke orang lain.', 'It is best to avoid swallowing baseless rumors whole and passing them along.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 噂[うわさ].', 'Choose the correct reading for 噂[うわさ].'],
        '噂[うわさ]',
        [
          ['うわさ', 'うわさ'],
          ['そんさ', 'そんさ'],
          ['はなし', 'はなし'],
          ['しらせ', 'しらせ'],
        ],
        0,
        [
          ['Benar! 噂 dibaca うわさ.', 'Correct! 噂 is read うわさ.'],
          ['そん bukan bacaan untuk 噂 dalam kosakata sehari-hari.', 'そん is not the reading for 噂 in everyday use.'],
          ['はなし adalah 話 (cerita/pembicaraan).', 'はなし is 話 (story/talk).'],
          ['しらせ adalah 知らせ (pemberitahuan/kabar).', 'しらせ is 知らせ (notice/news).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Kabar angin yang belum jelas kebenarannya cepat sekali menyebar di sekolah. Lengkapi kalimatnya.', 'An unverified rumor spread rapidly around school. Complete the sentence.'],
        '誰[だれ]かが言[い]い出[だ]した（　）が、あっという間[ま]に学校[がっこう]じゅうに広[ひろ]まってしまいました。',
        [
          ['噂[うわさ]', '噂[うわさ]'],
          ['連絡先[れんらくさき]', '連絡先[れんらくさき]'],
          ['聞[き]き取[と]り', '聞[き]き取[と]り'],
          ['見[み]た目[め]', '見[み]た目[め]'],
        ],
        0,
        [
          ['Tepat! 噂が広がる berarti rumor menyebar luas.', 'Spot on! 噂が広がる means a rumor spreads.'],
          ['連絡先 berarti informasi kontak.', '連絡先 means contact details.'],
          ['聞き取り berarti latihan/kemampuan menyimak.', '聞き取り means listening comprehension.'],
          ['見た目 berarti penampilan luar.', '見た目 means outward appearance.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V387',
    meaning: ['berita kilat; breaking news; laporan cepat', 'breaking news; news flash; rapid update'],
    usage: [
      'Gabungan 速 (cepat) + 報 (laporan). Dipakai untuk pemberitahuan darurat atau hasil terkini yang diumumkan segera di televisi, ponsel, atau situs berita (地震速報 = peringatan/berita kilat gempa, 選挙速報 = hitung cepat pemilu).',
      'Combines 速 (fast) + 報 (report). Used for urgent alerts or live updates broadcast immediately on TV, phones, or news sites (地震速報 = earthquake bulletin, 選挙速報 = election flash results).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: 'ニュース速報[そくほう]', translation: ['breaking news / berita kilat', 'breaking news alert'] },
        { ja: '地震[じしん]速報[そくほう]が届[とど]く', translation: ['notifikasi berita kilat gempa masuk', 'an earthquake alert arrives'] },
      ],
      kanjiLinks: [
        { character: '速', meaning: ['cepat', 'fast; rapid'] },
        { character: '報', meaning: ['laporan; kabar', 'report; inform'] },
      ],
    },
    examples: [
      {
        context: ['Menonton televisi', 'Watching television'],
        ja: 'ドラマを見[み]ていたら、画面[がめん]の上[うえ]に大雨[おおあめ]のニュース速報[そくほう]が流[なが]れました。',
        translation: ['Saat sedang menonton drama, di bagian atas layar muncul berita kilat tentang hujan deras.', 'While watching a drama, a breaking news ticker about heavy rain ran across the top of the screen.'],
      },
      {
        context: ['Mengikuti pertandingan', 'Following a match'],
        ja: '通勤[つうきん]電車[でんしゃ]の中[なか]で、スマホでサッカーの試合[しあい]結果[けっか]の速報[そくほう]をチェックしました。',
        translation: ['Di dalam kereta komuter, saya mengecek laporan cepat hasil pertandingan sepak bola lewat ponsel.', 'On the commuter train, I checked the live flash update of the soccer match on my phone.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 速報[そくほう].', 'Choose the correct reading for 速報[そくほう].'],
        '速報[そくほう]',
        [
          ['そくほう', 'そくほう'],
          ['はやほう', 'はやほう'],
          ['そっぽう', 'そっぽう'],
          ['ぞくほう', 'ぞくほう'],
        ],
        0,
        [
          ['Benar! 速報 dibaca そくほう (tanpa tenten pada そ dan ほ).', 'Correct! 速報 is read そくほう.'],
          ['Memakai on-yomi そく, bukan kun はや.', 'Uses on-yomi そく, not kun はや.'],
          ['Tidak terjadi asimilasi bunyi; tetap そくほう.', 'No sound assimilation here; it stays そくほう.'],
          ['ぞくほう adalah 続報 (laporan lanjutan / follow-up news).', 'ぞくほう is 続報 (follow-up report).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Aplikasi berita di ponsel berbunyi nyaring mengirimkan kabar kilat hasil pertandingan final. Lengkapi kalimatnya.', 'Your news app chimes with a breaking alert of the finals result. Complete the sentence.'],
        'スマホのニュースアプリから、決勝[けっしょう]戦[せん]の結果[けっか]を伝[つた]える（　）が届[とど]きました。',
        [
          ['速報[そくほう]', '速報[そくほう]'],
          ['週刊誌[しゅうかんし]', '週刊誌[しゅうかんし]'],
          ['印象[いんしょう]', '印象[いんしょう]'],
          ['状態[じょうたい]', '状態[じょうたい]'],
        ],
        0,
        [
          ['Tepat! 速報が届く berarti berita kilat / notifikasi cepat masuk.', 'Spot on! 速報が届く means a breaking update arrives.'],
          ['週刊誌 berarti majalah mingguan.', '週刊誌 means weekly magazine.'],
          ['印象 berarti kesan.', '印象 means impression.'],
          ['状態 berarti keadaan/kondisi.', '状態 means condition/state.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V388',
    meaning: ['majalah mingguan', 'weekly magazine'],
    usage: [
      'Majalah cetak maupun digital yang terbit setiap minggu (週刊誌を読む = membaca majalah mingguan, 週刊誌の記事 = artikel majalah mingguan). Di Jepang sering memuat berita terkini, hiburan, hingga komik.',
      'A print or digital magazine published every week (週刊誌を読む = read a weekly magazine). In Japan, weeklies commonly cover current affairs, entertainment, or manga.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '週刊誌[しゅうかんし]を買[か]う', translation: ['membeli majalah mingguan', 'to buy a weekly magazine'] },
        { ja: '週刊誌[しゅうかんし]に載[の]る', translation: ['dimuat di majalah mingguan', 'to be featured in a weekly magazine'] },
      ],
      kanjiLinks: [
        { character: '週', meaning: ['minggu', 'week'] },
        { character: '刊', meaning: ['terbitan', 'publish'] },
        { character: '誌', meaning: ['majalah; catatan', 'magazine; journal'] },
      ],
    },
    examples: [
      {
        context: ['Di ruang tunggu dokter', 'In a waiting room'],
        ja: '歯医者[はいしゃ]の待合室[まちあいしつ]で、順番[じゅんばん]を待[ま]ちながら週刊誌[しゅうかんし]をぱらぱらめくりました。',
        translation: ['Di ruang tunggu dokter gigi, saya membolak-balik majalah mingguan sambil menunggu giliran.', 'In the dentist’s waiting room, I flipped through a weekly magazine while waiting my turn.'],
      },
      {
        context: ['Rekomendasi kuliner', 'Food recommendation'],
        ja: 'このカフェは先週[せんしゅう]の週刊誌[しゅうかんし]で紹介[しょうかい]されたので、今[いま]とても人気[にんき]があります。',
        translation: ['Karena kafe ini diliput di majalah mingguan pekan lalu, sekarang sangat populer.', 'This café was featured in last week’s weekly magazine, so it is really popular right now.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 週刊誌[しゅうかんし].', 'Choose the correct reading for 週刊誌[しゅうかんし].'],
        '週刊誌[しゅうかんし]',
        [
          ['しゅうかんし', 'しゅうかんし'],
          ['しゅかんし', 'しゅかんし'],
          ['しゅうかんじ', 'しゅうかんじ'],
          ['しゅうげつし', 'しゅうげつし'],
        ],
        0,
        [
          ['Benar! 週刊誌 dibaca しゅうかんし (vokal panjang しゅう + かん + し).', 'Correct! 週刊誌 is read しゅうかんし (long しゅう).'],
          ['週 memiliki bunyi panjang しゅう.', '週 has a long vowel しゅう.'],
          ['誌 dibaca し tanpa tenten.', '誌 is unvoiced し.'],
          ['刊 dibaca かん (terbitan).', '刊 is read かん (publication).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Di kios stasiun, ayah membeli majalah terbitan mingguan untuk dibaca selama perjalanan kereta. Lengkapi kalimatnya.', 'At the station kiosk, Dad buys a weekly magazine to read on the train. Complete the sentence.'],
        '父[ちち]は新幹線[しんかんせん]に乗[の]る前[まえ]に、売店[ばいてん]で（　）を一冊[いっさつ]買[か]いました。',
        [
          ['週刊誌[しゅうかんし]', '週刊誌[しゅうかんし]'],
          ['速報[そくほう]', '速報[そくほう]'],
          ['連絡先[れんらくさき]', '連絡先[れんらくさき]'],
          ['様子[ようす]', '様子[ようす]'],
        ],
        0,
        [
          ['Tepat! Satu eksemplar (一冊) majalah mingguan cocok dengan 週刊誌.', 'Spot on! A copy (一冊) of a weekly magazine matches 週刊誌.'],
          ['速報 adalah berita kilat, tidak dihitung dengan 一冊.', '速報 is a news flash, not counted with 一冊.'],
          ['連絡先 berarti informasi kontak.', '連絡先 means contact info.'],
          ['様子 berarti keadaan/gerak-gerik.', '様子 means appearance/situation.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V389',
    meaning: ['artikel; tulisan berita / majalah / blog', 'article; news story; post'],
    usage: [
      'Menyatakan satu tulisan berita atau feature di koran, majalah, maupun situs web (新聞の記事 = artikel koran, 記事を書く = menulis artikel, 記事に目を通す = membaca sekilas artikel).',
      'Refers to an article or story in a newspaper, magazine, or online media (新聞の記事 = newspaper article, 記事を書く = write an article).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '新聞[しんぶん]の記事[きじ]を読[よ]む', translation: ['membaca artikel koran', 'to read a newspaper article'] },
        { ja: 'ネットの記事[きじ]を共有[きょうゆう]する', translation: ['membagikan artikel daring', 'to share an online article'] },
      ],
      kanjiLinks: [
        { character: '記', meaning: ['catat; tulis', 'record; write down'] },
        { character: '事', meaning: ['perkara; hal', 'matter; affair'] },
      ],
    },
    examples: [
      {
        context: ['Sarapan pagi', 'Over breakfast'],
        ja: '今朝[けさ]の新聞[しんぶん]に、地元[じもと]の伝統[でんとう]工芸[こうげい]を紹介[しょうかい]する記事[きじ]が載[の]っていました。',
        translation: ['Di koran pagi ini dimuat artikel yang memperkenalkan kerajinan tradisional daerah setempat.', 'This morning’s paper ran an article introducing local traditional crafts.'],
      },
      {
        context: ['Menulis blog perjalanan', 'Writing a travel blog'],
        ja: '京都[きょうと]旅行[りょこう]の感想[かんそう]をまとめて、ブログに新[あたら]しい記事[きじ]を投稿[とうこう]しました。',
        translation: ['Saya merangkum kesan perjalanan ke Kyoto lalu mengunggah artikel baru di blog.', 'I put together my impressions of the Kyoto trip and posted a new article on my blog.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 記事[きじ].', 'Choose the correct reading for 記事[きじ].'],
        '記事[きじ]',
        [
          ['きじ', 'きじ'],
          ['きごと', 'きごと'],
          ['ぎじ', 'ぎじ'],
          ['きし', 'きし'],
        ],
        0,
        [
          ['Benar! 記事 dibaca きじ (hati-hati homofon dengan 生地 = bahan kain/adonan!).', 'Correct! 記事 is read きじ (homophone of 生地 = fabric/dough!).'],
          ['Memakai on-yomi じ, bukan kun ごと.', 'Uses on-yomi じ, not kun ごと.'],
          ['ぎじ adalah 議事 (agenda rapat) atau 擬似 (semu).', 'ぎじ is 議事 (proceedings) or 擬似 (pseudo).'],
          ['きし adalah 岸 (tepi sungai/pantai) atau 騎士 (ksatria).', 'きし is 岸 (shore) or 騎士 (knight).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Teman Anda mengirimkan tautan artikel daring yang sangat informatif tentang cara belajar kanji. Lengkapi kalimatnya.', 'Your friend sent a link to an informative online article about kanji study. Complete the sentence.'],
        '漢字[かんじ]の覚[おぼ]え方[かた]について詳[くわ]しく書[か]かれた（　）をインターネットで見[み]つけました。',
        [
          ['記事[きじ]', '記事[きじ]'],
          ['噂[うわさ]', '噂[うわさ]'],
          ['見[み]た目[め]', '見[み]た目[め]'],
          ['印象[いんしょう]', '印象[いんしょう]'],
        ],
        0,
        [
          ['Tepat! 詳しく書かれた記事 berarti artikel yang ditulis secara rinci.', 'Spot on! 詳しく書かれた記事 means a thoroughly written article.'],
          ['噂 berarti rumor/gosip.', '噂 means rumor.'],
          ['見た目 berarti penampilan luar.', '見た目 means outward appearance.'],
          ['印象 berarti kesan.', '印象 means impression.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V390',
    meaning: ['pemberitaan; peliputan berita; melaporkan (media massa)', 'news reporting; press coverage; to report (media)'],
    usage: [
      'Menyatakan kegiatan peliputan dan penyiaran berita resmi oleh pers, TV, radio, atau media massa (テレビで報道される = diberitakan di TV, 報道番組 = program berita). Lebih resmi daripada ニュース.',
      'Refers to official news coverage and reporting by press, TV, or broadcast media (テレビで報道される = reported on TV, 報道番組 = news program). More formal than ニュース.',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: 'テレビで報道[ほうどう]される', translation: ['diberitakan di televisi', 'to be reported on television'] },
        { ja: '報道[ほうどう]番組[ばんぐみ]', translation: ['program berita / liputan pers', 'news program'] },
      ],
      nuance: [
        {
          compareTerm: '噂',
          compareReading: 'うわさ',
          diff: [
            '報道[ほうどう] adalah pemberitaan resmi oleh media massa berdasarkan liputan jurnalistik, sedangkan 噂[うわさ] adalah kabar angin pribadi yang beredar dari mulut ke mulut tanpa verifikasi.',
            '報道[ほうどう] is official media reporting grounded in journalism, whereas 噂[うわさ] is unverified word-of-mouth gossip.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '報', meaning: ['laporan; berita', 'report; news'] },
        { character: '道', meaning: ['jalur; penyampaian', 'way; convey'] },
      ],
    },
    examples: [
      {
        context: ['Menonton berita malam', 'Evening news'],
        ja: 'その大[おお]きな事故[じこ]は、翌日[よくじつ]の朝[あさ]すべてのテレビ局[きょく]で一斉[いっせい]に報道[ほうどう]されました。',
        translation: ['Kecelakaan besar itu diberitakan serentak oleh seluruh stasiun televisi pada keesokan paginya.', 'That major accident was reported simultaneously by every TV station the next morning.'],
      },
      {
        context: ['Kejadian internasional', 'International event'],
        ja: 'この大会[たいかい]の決勝[けっしょう]戦[せん]は世界中[せかいじゅう]で報道[ほうどう]され、大[おお]きな話題[わだい]になりました。',
        translation: ['Pertandingan final turnamen ini diliput di seluruh dunia dan menjadi perbincangan hangat.', 'The finals of this tournament were covered around the world and became a huge talking point.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 報道[ほうどう].', 'Choose the correct reading for 報道[ほうどう].'],
        '報道[ほうどう]',
        [
          ['ほうどう', 'ほうどう'],
          ['ほどう', 'ほどう'],
          ['ほうみち', 'ほうみち'],
          ['ぼうどう', 'ぼうどう'],
        ],
        0,
        [
          ['Benar! 報道 dibaca ほうどう (kedua suku kata vokal panjang).', 'Correct! 報道 is read ほうどう (both long vowels).'],
          ['ほどう adalah 歩道 (trotoar / jalur pejalan kaki)!', 'ほどう is 歩道 (sidewalk)!'],
          ['Memakai on-yomi どう, bukan kun みち.', 'Uses on-yomi どう, not kun みち.'],
          ['ぼうどう adalah 暴動 (kerusuhan).', 'ぼうどう is 暴動 (riot).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Penemuan spesies baru oleh tim peneliti langsung diberitakan secara luas oleh media massa. Lengkapi kalimatnya.', 'The research team’s discovery of a new species was widely reported by the press. Complete the sentence.'],
        '新[あたら]しい星[ほし]の発見[はっけん]が、今朝[けさ]のニュースで大[おお]きく（　）されました。',
        [
          ['報道[ほうどう]', '報道[ほうどう]'],
          ['想像[そうぞう]', '想像[そうぞう]'],
          ['判断[はんだん]', '判断[はんだん]'],
          ['聞[き]き取[と]り', '聞[き]き取[と]り'],
        ],
        0,
        [
          ['Tepat! ニュースで大きく報道された berarti diberitakan secara besar-besaran di berita.', 'Spot on! ニュースで大きく報道された means widely reported in the news.'],
          ['想像 berarti membayangkan.', '想像 means imagination.'],
          ['判断 berarti menilai/memutuskan.', '判断 means judgment.'],
          ['聞き取り berarti menyimak.', '聞き取り means listening comprehension.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V391',
    meaning: ['informasi; keterangan; data', 'information; data; intel'],
    usage: [
      'Menyatakan informasi atau keterangan berguna tentang tempat, acara, cuaca, maupun data pribadi (情報を集める = mengumpulkan informasi, 個人情報 = data pribadi, 最新の情報 = informasi terbaru).',
      'Covers useful facts, details, or data on places, events, weather, or personal records (情報を集める = gather information, 個人情報 = personal data, 最新の情報 = latest info).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '最新[さいしん]の情報[じょうほう]を集[あつ]める', translation: ['mengumpulkan informasi terbaru', 'to gather the latest information'] },
        { ja: '個人[こじん]情報[じょうほう]を守[まも]る', translation: ['melindungi data pribadi', 'to protect personal information'] },
      ],
      kanjiLinks: [
        { character: '情', meaning: ['keadaan; fakta', 'condition; circumstance'] },
        { character: '報', meaning: ['laporan; kabar', 'report; inform'] },
      ],
    },
    examples: [
      {
        context: ['Persiapan wisata', 'Trip planning'],
        ja: '出発[しゅっぱつ]する前[まえ]に、現地[げんち]の天気[てんき]や交通[こうつう]の情報[じょうほう]をしっかり調[しら]べておきました。',
        translation: ['Sebelum berangkat, saya sudah mencari tahu dengan baik informasi cuaca dan transportasi di sana.', 'Before departing, I thoroughly researched local weather and transit information.'],
      },
      {
        context: ['Keamanan daring', 'Online safety'],
        ja: 'SNSに住所[じゅうしょ]や電話番号[でんわばんごう]などの個人[こじん]情報[じょうほう]を書[か]き込[こ]まないよう注意[ちゅうい]しましょう。',
        translation: ['Berhati-hatilah agar tidak menuliskan data pribadi seperti alamat atau nomor telepon di media sosial.', 'Be careful not to post personal information such as your address or phone number on social media.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 情報[じょうほう].', 'Choose the correct reading for 情報[じょうほう].'],
        '情報[じょうほう]',
        [
          ['じょうほう', 'じょうほう'],
          ['せいほう', 'せいほう'],
          ['しょうほう', 'しょうほう'],
          ['じょうぼう', 'じょうぼう'],
        ],
        0,
        [
          ['Benar! 情報 dibaca じょうほう.', 'Correct! 情報 is read じょうほう.'],
          ['せいほう adalah 製法 (metode pembuatan).', 'せいほう is 製法 (manufacturing method).'],
          ['しょうほう adalah 商法 (hukum dagang).', 'しょうほう is 商法 (commercial law).'],
          ['報 dibaca ほう tanpa tenten.', '報 is unvoiced ほう.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Sebelum membeli laptop baru, Anda mengumpulkan berbagai keterangan dan ulasan produk di internet. Lengkapi kalimatnya.', 'Before buying a laptop, you gather product information and reviews online. Complete the sentence.'],
        '高[たか]い買[か]い物[もの]をする前[まえ]は、いろいろなサイトで（　）を集[あつ]めて比[くら]べます。',
        [
          ['情報[じょうほう]', '情報[じょうほう]'],
          ['表情[ひょうじょう]', '表情[ひょうじょう]'],
          ['見[み]た目[め]', '見[み]た目[め]'],
          ['噂[うわさ]', '噂[うわさ]'],
        ],
        0,
        [
          ['Tepat! 情報を集める berarti mengumpulkan informasi.', 'Spot on! 情報を集める means gathering information.'],
          ['表情 berarti ekspresi wajah.', '表情 means facial expression.'],
          ['見た目 berarti penampilan luar.', '見た目 means outward looks.'],
          ['噂 berarti rumor/desas-desus.', '噂 means rumor.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V392',
    meaning: ['pengumuman; presentasi; mengumumkan / memaparkan', 'announcement; presentation; to announce / present'],
    usage: [
      'Menyatakan tindakan menyampaikan sesuatu secara resmi kepada khalayak: baik pengumuman hasil (合格発表 = pengumuman kelulusan, 新製品の発表 = peluncuran produk baru) maupun presentasi di kelas/seminar (研究を発表する = mempresentasikan riset).',
      'Used for publicly delivering information: official announcements (合格発表 = exam results announcement) and presentations in class or conferences (研究を発表する = present research).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '合格[ごうかく]発表[はっぴょう]を見[み]る', translation: ['melihat pengumuman kelulusan', 'to check the exam pass list'] },
        { ja: 'みんなの前[まえ]で発表[はっぴょう]する', translation: ['melakukan presentasi di depan semua orang', 'to give a presentation in front of everyone'] },
      ],
      kanjiLinks: [
        { character: '発', meaning: ['terbit; keluarkan', 'emit; launch'] },
        { character: '表', meaning: ['tampak; umumkan', 'surface; express'] },
      ],
    },
    examples: [
      {
        context: ['Tugas kuliah', 'University class'],
        ja: '来週[らいしゅう]のゼミでは、調[しら]べた調査[ちょうさ]結果[けっか]をパワーポイントで発表[はっぴょう]する予定[よてい]です。',
        translation: ['Di seminar minggu depan, saya berencana mempresentasikan hasil survei yang sudah diteliti memakai PowerPoint.', 'At next week’s seminar, I plan to present our survey findings with PowerPoint.'],
      },
      {
        context: ['Pengumuman resmi', 'Official release'],
        ja: '試験[しけん]の結果[けっか]は、来月[らいげつ]の十日[とおか]にウェブサイトで発表[はっぴょう]されます。',
        translation: ['Hasil ujian akan diumumkan di situs web pada tanggal sepuluh bulan depan.', 'The exam results will be announced on the website on the tenth of next month.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 発表[はっぴょう].', 'Choose the correct reading for 発表[はっぴょう].'],
        '発表[はっぴょう]',
        [
          ['はっぴょう', 'はっぴょう'],
          ['はつひょう', 'はつひょう'],
          ['はっひょう', 'はっひょう'],
          ['はっびょう', 'はっびょう'],
        ],
        0,
        [
          ['Benar! 発表 mengalami perubahan bunyi menjadi はっぴょう (っ + ぴょう).', 'Correct! 発表 assimilates to はっぴょう (っ + ぴょう).'],
          ['発 + 表 berubah menjadi っぴょう, bukan つひょう.', '発 + 表 becomes っぴょう, not つひょう.'],
          ['ひょう setelah っ menjadi ぴょう (handakuten).', 'ひょう becomes ぴょう after っ.'],
          ['Memakai ぴ (maru), bukan び (tenten).', 'Uses ぴ (maru), not び (tenten).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Kelompok Anda sedang berlatih keras agar presentasi di depan kelas besok berjalan lancar. Lengkapi kalimatnya.', 'Your group is rehearsing hard so tomorrow’s class presentation goes smoothly. Complete the sentence.'],
        '明日[あした]のクラスで上手[じょうず]に（　）できるように、何度[なんど]も声[こえ]に出[だ]して練習[れんしゅう]しました。',
        [
          ['発表[はっぴょう]', '発表[はっぴょう]'],
          ['報道[ほうどう]', '報道[ほうどう]'],
          ['想像[そうぞう]', '想像[そうぞう]'],
          ['判断[はんだん]', '判断[はんだん]'],
        ],
        0,
        [
          ['Tepat! クラスで発表する berarti melakukan presentasi di kelas.', 'Spot on! クラスで発表する means giving a presentation in class.'],
          ['報道 dipakai untuk media massa, bukan presentasi kelas.', '報道 is for press/broadcast news, not class presentations.'],
          ['想像 berarti membayangkan.', '想像 means imagining.'],
          ['判断 berarti menilai/memutuskan.', '判断 means judging.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V393',
    meaning: ['informasi kontak; nomor / alamat yang bisa dihubungi', 'contact details; contact information'],
    usage: [
      'Gabungan 連絡 (menghubungi) + 〜先 (tujuan/pihak). Merujuk pada nomor telepon, email, atau akun pesan tempat seseorang bisa dihubungi (連絡先を交換する = bertukar kontak, 緊急連絡先 = kontak darurat).',
      'Combines 連絡 (contact) + 〜先 (destination). Refers to a phone number, email, or messaging handle (連絡先を交換する = exchange contact info, 緊急連絡先 = emergency contact).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '連絡先[れんらくさき]を交換[こうかん]する', translation: ['bertukar kontak (nomor/akun)', 'to exchange contact details'] },
        { ja: '緊急[きんきゅう]連絡先[れんらくさき]を記入[きにゅう]する', translation: ['mengisi kontak darurat', 'to fill in an emergency contact'] },
      ],
      kanjiLinks: [
        { character: '連', meaning: ['sambung', 'connect'] },
        { character: '絡', meaning: ['jalin; hubung', 'entwine; link'] },
        { character: '先', meaning: ['tujuan; pihak', 'destination'] },
      ],
    },
    examples: [
      {
        context: ['Kenalan baru di seminar', 'New acquaintance'],
        ja: 'またいつかご飯[はん]に行[い]きましょうね。よかったら連絡先[れんらくさき]を交換[こうかん]しませんか。',
        translation: ['Kapan-kapan ayo makan bareng lagi ya. Kalau berkenan, mau bertukar kontak?', 'Let’s grab a meal again sometime. If you don’t mind, shall we exchange contact info?'],
      },
      {
        context: ['Mengisi formulir pendaftaran', 'Filling out a form'],
        ja: '申込書[もうしこみしょ]の一番[いちばん]下[した]に、日中[にっちゅう]つながりやすい連絡先[れんらくさき]をご記入[きにゅう]ください。',
        translation: ['Di bagian paling bawah formulir pendaftaran, mohon tulis kontak yang mudah dihubungi pada siang hari.', 'At the bottom of the application form, please write a daytime contact number.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 連絡先[れんらくさき].', 'Choose the correct reading for 連絡先[れんらくさき].'],
        '連絡先[れんらくさき]',
        [
          ['れんらくさき', 'れんらくさき'],
          ['れんらくせん', 'れんらくせん'],
          ['れんごうさき', 'れんごうさき'],
          ['れんらくまえ', 'れんらくまえ'],
        ],
        0,
        [
          ['Benar! 連絡先 dibaca れんらくさき (akhiran 先 = さき berarti pihak/alamat tujuan).', 'Correct! 連絡先 is read れんらくさき (suffix 先 = さき means destination/party).'],
          ['れんらくせん adalah 連絡船 (kapal feri penghubung).', 'れんらくせん is 連絡船 (ferry boat).'],
          ['絡 dibaca らく, bukan ごう.', '絡 is read らく, not ごう.'],
          ['先 di akhir kata tujuan dibaca さき, bukan まえ.', 'Suffix 先 for destination is read さき, not まえ.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Di bagian bawah poster acara, tercantum nomor telepon dan alamat email panitia untuk pertanyaan. Lengkapi kalimatnya.', 'At the bottom of the event poster, the organizers’ phone and email are listed for inquiries. Complete the sentence.'],
        '何[なに]か質問[しつもん]があれば、チラシの下[した]に書[か]いてある（　）までお問[と]い合[あ]わせください。',
        [
          ['連絡先[れんらくさき]', '連絡先[れんらくさき]'],
          ['週刊誌[しゅうかんし]', '週刊誌[しゅうかんし]'],
          ['聞[き]き取[と]り', '聞[き]き取[と]り'],
          ['印象[いんしょう]', '印象[いんしょう]'],
        ],
        0,
        [
          ['Tepat! 連絡先までお問い合わせください berarti silakan hubungi kontak yang tertera.', 'Spot on! 連絡先までお問い合わせください means please reach out to the contact listed.'],
          ['週刊誌 berarti majalah mingguan.', '週刊誌 means weekly magazine.'],
          ['聞き取り berarti kemampuan menyimak.', '聞き取り means listening comprehension.'],
          ['印象 berarti kesan.', '印象 means impression.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V394',
    meaning: ['pemberitahuan; pengumuman; kabar', 'notice; announcement; news'],
    usage: [
      'Kata benda dari verba 知らせる (memberi tahu). Sangat sering dipakai dengan awalan sopan お menjadi お知らせ pada papan pengumuman, email toko, atau situs web (重要なお知らせ = pengumuman penting, うれしい知らせ = kabar gembira).',
      'Noun derived from 知らせる (to inform). Very commonly prefixed with polite お as お知らせ on signs, shop emails, and websites (重要なお知らせ = important notice, うれしい知らせ = good news).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '重要[じゅうよう]なお知[し]らせ', translation: ['pengumuman / pemberitahuan penting', 'important notice'] },
        { ja: 'うれしい知[し]らせが届[とど]く', translation: ['kabar gembira datang', 'good news arrives'] },
      ],
      kanjiLinks: [{ character: '知', meaning: ['tahu', 'know'] }],
    },
    examples: [
      {
        context: ['Papan pengumuman apartemen', 'Apartment notice board'],
        ja: 'エントランスの掲示板[けいじばん]に、来週[らいしゅう]の水道[すいどう]工事[こうじ]についてのお知[し]らせが貼[は]ってありました。',
        translation: ['Di papan pengumuman lobi tertempel pemberitahuan mengenai perbaikan saluran air minggu depan.', 'A notice about next week’s water-pipe work was posted on the lobby bulletin board.'],
      },
      {
        context: ['Kabar dari keluarga', 'Family news'],
        ja: '実家[じっか]から「姉[あね]に赤[あか]ちゃんが生[う]まれたよ」といううれしい知[し]らせが届[とど]きました。',
        translation: ['Datang kabar gembira dari kampung halaman bahwa kakak perempuan saya baru melahirkan bayi.', 'Happy news arrived from home that my older sister had a baby.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk お知[し]らせ.', 'Choose the correct reading for お知[し]らせ.'],
        'お知[し]らせ',
        [
          ['おしらせ', 'おしらせ'],
          ['おちらせ', 'おちらせ'],
          ['おしりせ', 'おしりせ'],
          ['おつたえ', 'おつたえ'],
        ],
        0,
        [
          ['Benar! お知らせ dibaca おしらせ (dari verba 知らせる).', 'Correct! お知らせ is read おしらせ (from 知らせる).'],
          ['知 memakai bacaan kun し, bukan on ち.', '知 uses kun reading し, not on ち.'],
          ['Dari 知らせる → 知らせ (しらせ).', 'From 知らせる → 知らせ (しらせ).'],
          ['おつたえ adalah お伝え (penyampaian).', 'おつたえ is お伝え (conveying a message).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Di halaman depan situs toko buku terdapat pemberitahuan perubahan jam buka. Lengkapi kalimatnya.', 'The bookstore homepage displays a notice about changed opening hours. Complete the sentence.'],
        'ホームページに「営業時間[えいぎょうじかん]変更[へんこう]のお（　）」が掲載[けいさい]されています。',
        [
          ['知[し]らせ', '知[し]らせ'],
          ['噂[うわさ]', '噂[うわさ]'],
          ['見[み]た目[め]', '見[み]た目[め]'],
          ['記事[きじ]', '記事[きじ]'],
        ],
        0,
        [
          ['Tepat! 営業時間変更のお知らせ adalah frasa pengumuman baku di Jepang.', 'Spot on! 営業時間変更のお知らせ is the standard Japanese notice phrasing.'],
          ['噂 berarti rumor/gosip.', '噂 means rumor.'],
          ['見た目 berarti penampilan luar.', '見た目 means looks.'],
          ['記事 tidak biasa memakai awalan お.', '記事 does not take the prefix お.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V395',
    meaning: ['menyampaikan (pesan / perasaan / informasi); meneruskan kabar', 'to convey; to pass along; to tell (a message / feeling)'],
    usage: [
      'Verba transitif Golongan 2 untuk menyampaikan pesan, rasa terima kasih, atau informasi kepada pihak lain (気持ちを伝える = menyampaikan perasaan, 田中さんに伝えてください = tolong sampaikan kepada Tanaka). Pasangan intransitifnya adalah 伝わる (tersampaikan).',
      'Group 2 transitive verb for conveying a message, gratitude, or information to someone (気持ちを伝える = convey one’s feelings, 田中さんに伝えてください = please tell Tanaka). Intransitive pair: 伝わる.',
    ],
    guide: {
      pos: 'verb-2',
      collocations: [
        { ja: '感謝[かんしゃ]の気持[きも]ちを伝[つた]える', translation: ['menyampaikan rasa terima kasih', 'to convey one’s gratitude'] },
        { ja: '田中[たなか]さんによろしくとお伝[つた]えください', translation: ['tolong sampaikan salam saya kepada Tanaka', 'please give my regards to Tanaka'] },
      ],
      pair: {
        term: '伝わる',
        reading: 'つたわる',
        role: 'transitive',
        summary: [
          '伝[つた]える (transitif): seseorang sengaja menyampaikan pesan/rasa (感謝を伝える). 伝[つた]わる (intransitif): pesan, kehangatan, atau tradisi sampai dengan sendirinya (気持ちが伝わる).',
          '伝[つた]える (transitive): someone actively conveys a message or feeling (感謝を伝える). 伝[つた]わる (intransitive): the message, warmth, or tradition gets across (気持ちが伝わる).',
        ],
      },
      kanjiLinks: [{ character: '伝', meaning: ['sampaikan; wariskan', 'transmit; convey'] }],
    },
    examples: [
      {
        context: ['Menerima telepon kantor', 'Taking an office call'],
        ja: '山田[やまだ]はただいま席[せき]を外[はず]しております。戻[もど]り次第[しだい]、お電話[でんわ]があったことを伝[つた]えます。',
        translation: ['Yamada sedang tidak di tempat saat ini. Begitu ia kembali, saya akan menyampaikan bahwa Anda tadi menelepon.', 'Yamada is away from his desk right now. As soon as he returns, I will let him know you called.'],
      },
      {
        context: ['Berterima kasih kepada guru', 'Thanking a teacher'],
        ja: '卒業[そつぎょう]の前[まえ]に、お世話[せわ]になった先生[せんせい]へ直接[ちょくせつ]感謝[かんしゃ]の気持[きも]ちを伝[つた]えました。',
        translation: ['Sebelum lulus, saya menyampaikan rasa terima kasih secara langsung kepada guru yang banyak membimbing saya.', 'Before graduating, I conveyed my gratitude in person to the teacher who had helped me so much.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bentuk sopan yang tepat dari 伝[つた]える.', 'Choose the correct polite form of 伝[つた]える.'],
        '伝[つた]える → （　）',
        [
          ['伝[つた]えます', '伝[つた]えます'],
          ['伝[つた]えります', '伝[つた]えります'],
          ['伝[つた]います', '伝[つた]います'],
          ['伝[つた]われます', '伝[つた]われます'],
        ],
        0,
        [
          ['Benar! 伝える adalah Verba Gol. 2 (〜える → 〜えます: 伝えます).', 'Correct! 伝える is a Group 2 verb (〜える → 〜えます: 伝えます).'],
          ['Jangan menambahkan り pada verba Gol. 2.', 'Do not add り to a Group 2 verb.'],
          ['Bukan 伝います.', 'Not 伝います.'],
          ['伝われます berasal dari pasangan intransitif 伝わる.', '伝われます comes from the intransitive pair 伝わる.'],
        ],
        { skill: 'form' },
      ),
      bilingualQ(
        ['Rekan kerja sedang rapat sehingga Anda berjanji meneruskan pesan penelepon nanti. Lengkapi kalimatnya.', 'A coworker is in a meeting, so you promise to pass the caller’s message along. Complete the sentence.'],
        '佐藤[さとう]が会議[かいぎ]から戻[もど]りましたら、ご伝言[でんごん]を必[かなら]ず（　）。',
        [
          ['伝[つた]えます', '伝[つた]えます'],
          ['似[に]ています', '似[に]ています'],
          ['疑[うたが]います', '疑[うたが]います'],
          ['信[しん]じます', '信[しん]じます'],
        ],
        0,
        [
          ['Tepat! 伝言を伝えます berarti menyampaikan pesan titipan.', 'Spot on! 伝言を伝えます means passing along a message.'],
          ['似ています berarti mirip.', '似ています means resembles.'],
          ['疑います berarti meragukan.', '疑います means doubts.'],
          ['信じます berarti mempercayai.', '信じます means believes.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V396',
    meaning: ['menyimak; pemahaman audio (listening); wawancara pengumpulan keterangan', 'listening comprehension; hearing; interviewing'],
    usage: [
      'Kata benda dari verba 聞き取る (menangkap bunyi/ucapan). Sangat akrab bagi pembelajar bahasa untuk sesi menyimak (聞き取りの練習 = latihan listening, 聞き取りテスト = tes menyimak), dan juga dipakai di kantor/riset untuk wawancara (聞き取り調査 = survei wawancara).',
      'Noun from 聞き取る (to catch what is spoken). Familiar to language learners as listening practice/tests (聞き取りの練習), and used in work/research for interviews (聞き取り調査 = interview survey).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '日本語[にほんご]の聞[き]き取[と]り練習[れんしゅう]', translation: ['latihan menyimak bahasa Jepang', 'Japanese listening practice'] },
        { ja: '聞[き]き取[と]り調査[ちょうさ]', translation: ['survei wawancara / penggalian keterangan', 'interview survey / hearing'] },
      ],
      kanjiLinks: [
        { character: '聞', meaning: ['dengar', 'hear; listen'] },
        { character: '取', meaning: ['tangkap; ambil', 'take; catch'] },
      ],
    },
    examples: [
      {
        context: ['Belajar bahasa Jepang', 'Studying Japanese'],
        ja: '毎日[まいにち]ポッドキャストを聴[き]くようになってから、日本語[にほんご]の聞[き]き取[と]りが前[まえ]よりずっと楽[らく]になりました。',
        translation: ['Sejak mulai mendengarkan podcast setiap hari, menyimak bahasa Jepang jadi jauh lebih mudah daripada sebelumnya.', 'Since I started listening to podcasts every day, Japanese listening comprehension has gotten much easier.'],
      },
      {
        context: ['Riset lapangan', 'Field research'],
        ja: '地域[ちいき]のお年寄[としよ]りに昔[むかし]の暮[く]らしについて聞[き]き取[と]り調査[ちょうさ]を行[おこな]いました。',
        translation: ['Kami mengadakan wawancara penggalian keterangan kepada para lansia setempat mengenai kehidupan tempo dulu.', 'We conducted an interview survey with local seniors about life in the old days.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 聞[き]き取[と]り.', 'Choose the correct reading for 聞[き]き取[と]り.'],
        '聞[き]き取[と]り',
        [
          ['ききとり', 'ききとり'],
          ['ぶんしゅり', 'ぶんしゅり'],
          ['ききどり', 'ききどり'],
          ['みきとり', 'みきとり'],
        ],
        0,
        [
          ['Benar! 聞き取り dibaca ききとり (tanpa tenten pada と).', 'Correct! 聞き取り is read ききとり (unvoiced と).'],
          ['Memakai bacaan kun きき + とり.', 'Uses kun readings きき + とり.'],
          ['取り tetap とり tanpa tenten.', '取り stays unvoiced とり.'],
          ['聞 dibaca き, bukan み.', '聞 is read き, not み.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda merasa kecepatan percakapan penutur asli masih agak sulit ditangkap, jadi Anda memperbanyak latihan menyimak. Lengkapi kalimatnya.', 'Native speech still feels fast to catch, so you increase listening practice. Complete the sentence.'],
        '速[はや]い会話[かいわ]に慣[な]れるために、毎朝[まいあさ]ニュースで（　）の練習[れんしゅう]をしています。',
        [
          ['聞[き]き取[と]り', '聞[き]き取[と]り'],
          ['見[み]た目[め]', '見[み]た目[め]'],
          ['連絡先[れんらくさき]', '連絡先[れんらくさき]'],
          ['週刊誌[しゅうかんし]', '週刊誌[しゅうかんし]'],
        ],
        0,
        [
          ['Tepat! 聞き取りの練習 berarti latihan menyimak (listening).', 'Spot on! 聞き取りの練習 means listening comprehension practice.'],
          ['見た目 berarti penampilan luar.', '見た目 means outward appearance.'],
          ['連絡先 berarti informasi kontak.', '連絡先 means contact details.'],
          ['週刊誌 berarti majalah mingguan.', '週刊誌 means weekly magazine.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V397',
    meaning: ['kesan; impresi', 'impression'],
    usage: [
      'Menyatakan kesan yang tertinggal di benak setelah melihat seseorang, tempat, atau karya (第一印象 = kesan pertama, 印象に残る = membekas di ingatan, 良い印象を与える = memberi kesan baik).',
      'Refers to the impression left in one’s mind after meeting someone or seeing a place/work (第一印象 = first impression, 印象に残る = leave a lasting impression, 良い印象を与える = give a good impression).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '第一[だいいち]印象[いんしょう]がいい', translation: ['kesan pertamanya baik', 'to make a good first impression'] },
        { ja: '強[つよ]く印象[いんしょう]に残[のこ]る', translation: ['sangat membekas di ingatan', 'to leave a strong impression'] },
      ],
      kanjiLinks: [
        { character: '印', meaning: ['cap; jejak', 'stamp; mark'] },
        { character: '象', meaning: ['wujud; gambaran', 'image; form'] },
      ],
    },
    examples: [
      {
        context: ['Persiapan wawancara kerja', 'Job interview prep'],
        ja: '面接[めんせつ]では、明[あか]るいあいさつと笑顔[えがお]が第一[だいいち]印象[いんしょう]をよくします。',
        translation: ['Dalam wawancara, sapaan ceria dan senyuman akan membuat kesan pertama menjadi sangat baik.', 'In an interview, a bright greeting and a smile create a great first impression.'],
      },
      {
        context: ['Pulang dari pameran seni', 'After an art exhibit'],
        ja: '今日[きょう]見[み]た写真[しゃしん]展[てん]の中[なか]で、雪山[ゆきやま]の朝焼[あさや]けの絵[え]が一番[いちばん]印象[いんしょう]に残[のこ]っています。',
        translation: ['Di antara karya di pameran hari ini, pemandangan fajar di gunung bersalju yang paling membekas di ingatan saya.', 'Among all the works at today’s exhibition, the sunrise over snowy peaks left the strongest impression on me.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 印象[いんしょう].', 'Choose the correct reading for 印象[いんしょう].'],
        '印象[いんしょう]',
        [
          ['いんしょう', 'いんしょう'],
          ['いんぞう', 'いんぞう'],
          ['しるしょう', 'しるしょう'],
          ['いんじょう', 'いんじょう'],
        ],
        0,
        [
          ['Benar! 印象 dibaca いんしょう (象 menjadi しょう tanpa tenten).', 'Correct! 印象 is read いんしょう (unvoiced しょう).'],
          ['ぞう dipakai pada kata seperti 動物 象 (gajah) atau 現象 tidak memakai ぞう.', 'ぞう is used for “elephant”, not in 印象.'],
          ['Memakai on-yomi いん, bukan kun しるし.', 'Uses on-yomi いん, not kun しるし.'],
          ['象 di sini dibaca しょう tanpa tenten.', '象 is unvoiced しょう here.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Walaupun awalnya tampak pendiam, setelah mengobrol kesan Anda terhadap rekan baru itu berubah menjadi sangat ramah. Lengkapi kalimatnya.', 'Though quiet at first, talking to the new colleague changed your impression to very friendly. Complete the sentence.'],
        '話[はな]してみるととても気[き]さくな人[ひと]で、最初[さいしょ]に持[も]っていた（　）ががらっと変[か]わりました。',
        [
          ['印象[いんしょう]', '印象[いんしょう]'],
          ['速報[そくほう]', '速報[そくほう]'],
          ['記事[きじ]', '記事[きじ]'],
          ['発表[はっぴょう]', '発表[はっぴょう]'],
        ],
        0,
        [
          ['Tepat! 最初に持っていた印象が変わる berarti kesan awal berubah.', 'Spot on! 最初に持っていた印象が変わる means one’s initial impression changed.'],
          ['速報 berarti berita kilat.', '速報 means breaking news.'],
          ['記事 berarti artikel.', '記事 means article.'],
          ['発表 berarti pengumuman/presentasi.', '発表 means announcement/presentation.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V398',
    meaning: ['keadaan; situasi yang tampak; gerak-gerik', 'appearance; situation; how things look'],
    usage: [
      'Menyatakan keadaan luar atau gerak-gerik seseorang/suatu tempat yang dapat diamati dengan mata (様子を見る = melihat situasi / memantau dulu, 様子がおかしい = gerak-geriknya / keadaannya agak aneh).',
      'Refers to the observable look, behavior, or unfolding situation of a person or place (様子を見る = wait and see / check how things look, 様子がおかしい = seems off / acting strangely).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: 'しばらく様子[ようす]を見[み]る', translation: ['memantau situasi dulu untuk sementara', 'to wait and see how things go'] },
        { ja: '今日[きょう]は様子[ようす]がおかしい', translation: ['hari ini gelagatnya / keadaannya agak aneh', 'acting strange / something looks off today'] },
      ],
      nuance: [
        {
          compareTerm: '状態',
          compareReading: 'じょうたい',
          diff: [
            '様子[ようす] berfokus pada gelagat, suasana, atau tampilan yang langsung terlihat oleh pengamat (子どもの様子を見る = menengok keadaan anak), sedangkan 状態[じょうたい] lebih objektif dan teknis untuk kondisi fisik/mesin/kesehatan/sistem (健康状態 = kondisi kesehatan, 保存状態 = kondisi penyimpanan).',
            '様子[ようす] focuses on visible demeanor or how a situation looks to an observer (子どもの様子を見る), whereas 状態[じょうたい] is a more objective or technical term for physical, mechanical, or medical state (健康状態, 保存状態).',
          ],
        },
      ],
      kanjiLinks: [
        { character: '様', meaning: ['rupa; cara', 'manner; appearance'] },
        { character: '子', meaning: ['bentuk; hal', 'state; form'] },
      ],
    },
    examples: [
      {
        context: ['Merawat anak demam', 'Caring for a sick child'],
        ja: '熱[ねつ]は少[すこ]し下[さ]がりましたが、念[ねん]のため今日[きょう]一日[いちにち]は家[いえ]で様子[ようす]を見[み]ます。',
        translation: ['Demamnya sudah sedikit turun, tetapi untuk jaga-jaga hari ini saya pantau dulu kondisinya di rumah.', 'The fever has come down a bit, but just to be safe I will keep an eye on how things go at home today.'],
      },
      {
        context: ['Mengamati rekan kerja', 'Noticing a coworker'],
        ja: '鈴木[すずき]さん、さっきから何[なに]か悩[なや]んでいるような様子[ようす]ですが、大丈夫[だいじょうぶ]でしょうか。',
        translation: ['Suzuki sejak tadi tampak seperti sedang memikirkan suatu masalah, kira-kira tidak apa-apa ya?', 'Suzuki has looked like something is bothering him for a while—I wonder if he is okay.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 様子[ようす].', 'Choose the correct reading for 様子[ようす].'],
        '様子[ようす]',
        [
          ['ようす', 'ようす'],
          ['ようこ', 'ようこ'],
          ['さまこ', 'さまこ'],
          ['ようし', 'ようし'],
        ],
        0,
        [
          ['Benar! 様子 dibaca ようす (子 dibaca す, bacaan spesial!).', 'Correct! 様子 is read ようす (special reading す for 子!).'],
          ['子 di kata ini bukan こ, melainkan す.', '子 is read す here, not こ.'],
          ['Bukan さまこ.', 'Not さまこ.'],
          ['ようし adalah 用紙 (lembar kertas/formulir) atau 養子 (anak angkat).', 'ようし is 用紙 (form/sheet) or 養子 (adopted child).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Cuaca mendung tetapi belum hujan, jadi Anda memutuskan melihat situasi sebentar sebelum keluar. Lengkapi kalimatnya.', 'It is cloudy but not raining yet, so you decide to wait and see before heading out. Complete the sentence.'],
        '雨[あめ]が降[ふ]りそうなので、もう少[すこ]し部屋[へや]で（　）を見[み]てから出[で]かけましょう。',
        [
          ['様子[ようす]', '様子[ようす]'],
          ['発表[はっぴょう]', '発表[はっぴょう]'],
          ['報道[ほうどう]', '報道[ほうどう]'],
          ['記事[きじ]', '記事[きじ]'],
        ],
        0,
        [
          ['Tepat! 様子を見る adalah ungkapan baku untuk memantau situasi dulu.', 'Spot on! 様子を見る is the set expression for waiting and seeing how things develop.'],
          ['発表 berarti pengumuman/presentasi.', '発表 means announcement.'],
          ['報道 berarti pemberitaan.', '報道 means news reporting.'],
          ['記事 berarti artikel.', '記事 means article.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V399',
    meaning: ['kondisi; keadaan; status (objektif / teknis)', 'state; condition; status'],
    usage: [
      'Menyatakan kondisi objektif suatu benda, sistem, kesehatan, atau situasi (健康状態 = kondisi kesehatan, 良い状態を保つ = menjaga kondisi tetap baik, 満員の状態 = kondisi penuh sesak).',
      'Denotes the objective condition or status of a thing, health, system, or situation (健康状態 = state of health, 良い状態を保つ = keep in good condition).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '健康[けんこう]状態[じょうたい]を確認[かくにん]する', translation: ['memeriksa kondisi kesehatan', 'to check one’s state of health'] },
        { ja: '良[よ]い状態[じょうたい]を保[たも]つ', translation: ['menjaga kondisi tetap baik', 'to maintain a good condition'] },
      ],
      kanjiLinks: [
        { character: '状', meaning: ['kondisi; rupa', 'condition; form'] },
        { character: '態', meaning: ['sikap; keadaan', 'state; attitude'] },
      ],
    },
    examples: [
      {
        context: ['Membeli barang bekas', 'Buying secondhand goods'],
        ja: 'フリマアプリで買[か]ったカメラは中古[ちゅうこ]でしたが、傷[きず]もなくとてもきれいな状態[じょうたい]でした。',
        translation: ['Kamera yang saya beli di aplikasi barang bekas memang seken, tetapi kondisinya sangat mulus tanpa goresan.', 'The camera I bought on a flea-market app was used, yet it was in spotless condition with no scratches.'],
      },
      {
        context: ['Kondisi lalu lintas', 'Traffic update'],
        ja: '大雪[おおゆき]の影響[えいきょう]で、高速[こうそく]道路[どうろ]は朝[あさ]からずっと渋滞[じゅうたい]した状態[じょうたい]が続[つづ]いています。',
        translation: ['Akibat salju lebat, jalan tol sejak pagi terus berada dalam kondisi macet.', 'Due to heavy snow, the expressway has remained in a state of congestion since morning.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 状態[じょうたい].', 'Choose the correct reading for 状態[じょうたい].'],
        '状態[じょうたい]',
        [
          ['じょうたい', 'じょうたい'],
          ['しょうたい', 'しょうたい'],
          ['じょうだい', 'じょうだい'],
          ['じょたい', 'じょたい'],
        ],
        0,
        [
          ['Benar! 状態 dibaca じょうたい.', 'Correct! 状態 is read じょうたい.'],
          ['しょうたい adalah 招待 (undangan) atau 正体 (identitas asli).', 'しょうたい is 招待 (invitation) or 正体 (true identity).'],
          ['態 dibaca たい tanpa tenten.', '態 is unvoiced たい.'],
          ['状 memakai vokal panjang じょう.', '状 has a long vowel じょう.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Buku tua di perpustakaan ini disimpan dengan sangat baik sehingga kondisinya masih utuh. Lengkapi kalimatnya.', 'The old book at this library was stored carefully so its condition remains intact. Complete the sentence.'],
        '百年[ひゃくねん]以上[いじょう]前[まえ]の本[ほん]なのに、保存[ほぞん]（　）がとても良[よ]く、文字[もじ]もはっきり読[よ]めます。',
        [
          ['状態[じょうたい]', '状態[じょうたい]'],
          ['噂[うわさ]', '噂[うわさ]'],
          ['速報[そくほう]', '速報[そくほう]'],
          ['連絡先[れんらくさき]', '連絡先[れんらくさき]'],
        ],
        0,
        [
          ['Tepat! 保存状態が良い berarti kondisi penyimpanannya sangat baik.', 'Spot on! 保存状態が良い means it is in great state of preservation.'],
          ['噂 berarti rumor.', '噂 means rumor.'],
          ['速報 berarti berita kilat.', '速報 means breaking news.'],
          ['連絡先 berarti informasi kontak.', '連絡先 means contact details.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V400',
    meaning: ['penampilan luar; tampilan fisik', 'outward appearance; looks'],
    usage: [
      'Menyatakan tampilan luar seseorang, makanan, atau barang sekilas pandang—sering dikontraskan dengan isi atau sifat sebenarnya (見た目で判断する = menilai dari penampilan luar, 見た目は辛そうだが甘い = tampilannya tampak pedas padahal manis).',
      'Refers to the surface look of a person, dish, or object—often contrasted with its real nature or taste (見た目で判断する = judge by appearances, 見た目は怖いが優しい = looks scary but is kind).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '見[み]た目[め]で判断[はんだん]する', translation: ['menilai hanya dari penampilan luar', 'to judge by appearances'] },
        { ja: '見[み]た目[め]も味[あじ]もいい', translation: ['tampilan maupun rasanya sama-sama enak', 'looks as good as it tastes'] },
      ],
      kanjiLinks: [
        { character: '見', meaning: ['lihat', 'see; look'] },
        { character: '目', meaning: ['mata; pandangan', 'eye'] },
      ],
    },
    examples: [
      {
        context: ['Mencicipi buah unik', 'Trying a new fruit'],
        ja: 'この果物[くだもの]は見[み]た目[め]はちょっと変[へん]ですが、食[た]べてみるとすごく甘[あま]くておいしいですよ。',
        translation: ['Buah ini tampilannya memang agak aneh, tetapi begitu dimakan ternyata sangat manis dan lezat.', 'This fruit looks a little odd on the outside, but once you taste it, it is super sweet and delicious.'],
      },
      {
        context: ['Nasihat bijak', 'Wise advice'],
        ja: '人[ひと]を見[み]た目[め]だけで判断[はんだん]してはいけないと、よく母[はは]に言[い]われました。',
        translation: ['Ibu saya sering berpesan agar tidak menilai orang hanya dari penampilan luarnya saja.', 'My mother often told me never to judge people by appearances alone.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 見[み]た目[め].', 'Choose the correct reading for 見[み]た目[め].'],
        '見[み]た目[め]',
        [
          ['みため', 'みため'],
          ['けんもく', 'けんもく'],
          ['みたもく', 'みたもく'],
          ['みだめ', 'みだめ'],
        ],
        0,
        [
          ['Benar! 見た目 dibaca みため.', 'Correct! 見た目 is read みため.'],
          ['Memakai bacaan kun み + め.', 'Uses kun readings み + め.'],
          ['目 dibaca め, bukan もく.', '目 is read め here, not もく.'],
          ['た tetap tanpa tenten: みため.', 'た is unvoiced: みため.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Kue buatan sendiri ini bentuknya agak miring, tetapi rasanya tidak kalah dari toko kue. Lengkapi kalimatnya.', 'This homemade cake looks a bit lopsided, yet tastes bakery-grade. Complete the sentence.'],
        '初[はじ]めて焼[や]いたケーキなので（　）は少[すこ]し不格好[ぶかっこう]ですが、味[あじ]は自信[じしん]があります。',
        [
          ['見[み]た目[め]', '見[み]た目[め]'],
          ['報道[ほうどう]', '報道[ほうどう]'],
          ['情報[じょうほう]', '情報[じょうほう]'],
          ['聞[き]き取[と]り', '聞[き]き取[と]り'],
        ],
        0,
        [
          ['Tepat! 見た目は少し不格好ですが berarti tampilannya agak kurang rapi.', 'Spot on! 見た目は少し不格好ですが means its appearance is a bit rough.'],
          ['報道 berarti pemberitaan.', '報道 means news reporting.'],
          ['情報 berarti informasi.', '情報 means information.'],
          ['聞き取り berarti menyimak.', '聞き取り means listening comprehension.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V401',
    meaning: ['mirip; menyerupai; meniru/menjadi serupa', 'to resemble; to become similar to'],
    usage: [
      'Termasuk verba Gol. 2 (似る → 似ます / 似て / 似ない). Untuk menyatakan kondisi “mirip” saat ini, bahasa Jepang hampir selalu memakai bentuk 似ている (lihat V402) atau bentuk lampau 似た saat menerangkan kata benda (似たような服 = baju yang mirip).',
      'Group 2 verb (似る → 似ます / 似て / 似ない). To describe a current resemblance, Japanese almost always uses 似ている (see V402), or past modifier 似た before nouns (似たような服 = similar clothes).',
    ],
    guide: {
      pos: 'verb-2',
      collocations: [
        { ja: '似[に]たような意見[いけん]', translation: ['pendapat yang mirip-mirip', 'similar opinions'] },
        { ja: '顔[かお]がよく似[に]てきた', translation: ['wajahnya makin lama makin mirip', 'has come to resemble closely'] },
      ],
      trap: {
        wrong: ['弟[おとうと]は父[ちち]に似[に]ます', '弟[おとうと]は父[ちち]に似[に]ます'],
        right: ['弟[おとうと]は父[ちち]に似[に]ています', '弟[おとうと]は父[ちち]に似[に]ています'],
        note: [
          'Untuk menyatakan kemiripan sebagai keadaan sekarang, jangan pakai bentuk polos 似ます—wajib pakai bentuk keadaan 似[に]ています! (Di depan kata benda, pakai 似[に]た seperti 似た色 = warna yang mirip.)',
          'For an ongoing resemblance, do not use plain 似ます—always use the stative form 似[に]ています! (Before a noun, use 似[に]た, e.g., 似た色 = a similar color.)',
        ],
      },
      kanjiLinks: [{ character: '似', meaning: ['mirip; serupa', 'resemble'] }],
    },
    examples: [
      {
        context: ['Membandingkan dua kata', 'Comparing two words'],
        ja: 'この二[ふた]つの単語[たんご]は意味[いみ]がよく似[に]た表現[ひょうげん]なので、使[つか]い分[わ]けに気[き]をつけましょう。',
        translation: ['Kedua kosakata ini ungkapan yang artinya sangat mirip, jadi mari perhatikan cara membedakannya.', 'These two words are very similar in meaning, so pay attention to how to tell them apart.'],
      },
      {
        context: ['Melihat foto masa kecil', 'Looking at old photos'],
        ja: '年[とし]をとるにつれて、自分[じぶん]の話[はな]し方[かた]がだんだん母[はは]に似[に]てきました。',
        translation: ['Seiring bertambahnya usia, cara bicara saya perlahan-lahan semakin mirip ibu saya.', 'As I get older, my way of speaking has gradually come to resemble my mother’s.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bentuk pengubah kata benda (modifier) yang tepat dari 似[に]る untuk “warna yang mirip”.', 'Choose the correct noun-modifying form of 似[に]る for “a similar color”.'],
        'きのうお店[みせ]で、あなたのかばんとよく（　）色[いろ]のコートを見[み]かけました。',
        [
          ['似[に]た', '似[に]た'],
          ['似[に]る', '似[に]る'],
          ['似[に]って', '似[に]って'],
          ['似[に]った', '似[に]った'],
        ],
        0,
        [
          ['Benar! 似る adalah Verba Gol. 2 sehingga bentuk lampau pengubah kata bendanya adalah 似た (似た色).', 'Correct! 似る is a Group 2 verb, so its noun-modifying form is 似た (似た色).'],
          ['Di depan kata benda, bahasa Jepang memakai 似た atau 似ている, bukan 似る.', 'Before a noun, Japanese uses 似た or 似ている, not 似る.'],
          ['似る adalah Gol. 2: bentuk て adalah 似て, bukan 似って.', '似る is Group 2: て-form is 似て, not 似って.'],
          ['Bentuk た adalah 似た, bukan 似った.', 'Past form is 似た, not 似った.'],
        ],
        { skill: 'form' },
      ),
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 似[に]る.', 'Choose the correct reading for 似[に]る.'],
        '似[に]る',
        [
          ['にる', 'にる'],
          ['じる', 'じる'],
          ['みる', 'みる'],
          ['きる', 'きる'],
        ],
        0,
        [
          ['Benar! 似る dibaca にる (hati-hati homofon dengan 煮る = merebus!).', 'Correct! 似る is read にる (homophone of 煮る = to simmer/boil!).'],
          ['じ adalah bacaan on-yomi (seperti 類似 るいじ).', 'じ is the on-yomi (as in 類似).'],
          ['みる adalah 見る (melihat).', 'みる is 見る (to see).'],
          ['きる adalah 着る (memakai) atau 切る (memotong).', 'きる is 着る (wear) or 切る (cut).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
    ],
  },
  {
    id: 'V402',
    meaning: ['mirip (keadaan sekarang); serupa dengan', 'to look like; to resemble (state)'],
    usage: [
      'Bentuk keadaan baku untuk menyatakan kemiripan wajah, suara, sifat, atau hal lain (AはBに似ている = A mirip dengan B, AとBは似ている = A dan B mirip). Perhatikan bahwa pembandingnya ditandai partikel に (atau と), BUKAN を.',
      'The standard stative form for saying two people or things resemble each other (AはBに似ている = A looks like B, AとBは似ている = A and B are alike). Marks the target with に (or と), never を.',
    ],
    guide: {
      pos: 'verb-2',
      conjugations: {
        masu: '似[に]ています',
        te: '似[に]ていて',
        nai: '似[に]ていない',
      },
      collocations: [
        { ja: 'お母[かあ]さんに似[に]ている', translation: ['mirip dengan ibunya', 'to take after / look like one’s mother'] },
        { ja: '声[こえ]がよく似[に]ている', translation: ['suaranya sangat mirip', 'their voices sound very alike'] },
      ],
      trap: {
        wrong: ['彼[かれ]はお父[とう]さんを似[に]ています', '彼[かれ]はお父[とう]さんを似[に]ています'],
        right: ['彼[かれ]はお父[とう]さんに似[に]ています', '彼[かれ]はお父[とう]さんに似[に]ています'],
        note: [
          '“Mirip dengan seseorang” memakai partikel に (お父さんに似ている), bukan を! Jika membandingkan dua pihak sejajar, pakai と (姉と妹は似ている).',
          '“To resemble someone” uses the particle に (お父さんに似ている), never を! When comparing two subjects together, use と (姉と妹は似ている).',
        ],
      },
      kanjiLinks: [{ character: '似', meaning: ['mirip; serupa', 'resemble'] }],
    },
    examples: [
      {
        context: ['Menelepon ke rumah teman', 'Calling a friend’s house'],
        ja: 'お姉[ねえ]さんと声[こえ]がとてもよく似[に]ているので、電話[でんわ]だと一瞬[いっしゅん]どちらかわかりませんでした。',
        translation: ['Karena suara Anda dan kakak perempuan sangat mirip, lewat telepon sempat sesaat tidak tahu siapa yang bicara.', 'Your voice sounds so much like your older sister’s that for a second on the phone I couldn’t tell who it was.'],
      },
      {
        context: ['Membandingkan dua kota', 'Comparing two cities'],
        ja: 'この町[まち]の静[しず]かな雰囲気[ふんいき]は、私[わたし]の故郷[ふるさと]によく似[に]ています。',
        translation: ['Suasana tenang kota ini sangat mirip dengan kampung halaman saya.', 'The quiet atmosphere of this town closely resembles my hometown.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih partikel yang tepat untuk pola “A mirip dengan B”.', 'Choose the right particle for “A resembles B”.'],
        '生[う]まれたばかりの赤[あか]ちゃんは、目[め]元[もと]がお父[とう]さん（　）よく似[に]ていますね。',
        [
          ['に', 'に'],
          ['を', 'を'],
          ['で', 'で'],
          ['から', 'から'],
        ],
        0,
        [
          ['Benar! Pola bakunya adalah 「〜に似ている」 dengan partikel に.', 'Correct! The set pattern is 「〜に似ている」 with に.'],
          ['似ている adalah intransitif dan tidak memakai を.', '似ている is intransitive and never takes を.'],
          ['で bukan penanda pembanding untuk 似ている.', 'で does not mark the target of resemblance.'],
          ['から berarti “dari”, bukan penanda pembanding di sini.', 'から means “from”, not the comparison marker here.'],
        ],
        { skill: 'form' },
      ),
      bilingualQ(
        ['Teman Anda bilang bahwa hidangan soto di kedai ini sangat mirip rasanya dengan masakan neneknya. Lengkapi kalimatnya.', 'Your friend says this shop’s soup tastes just like their grandmother’s cooking. Complete the sentence.'],
        'このスープの味[あじ]は、おばあちゃんが作[つく]ってくれた味[あじ]にとてもよく（　）。',
        [
          ['似[に]ています', '似[に]ています'],
          ['伝[つた]えます', '伝[つた]えます'],
          ['信[しん]じます', '信[しん]じます'],
          ['疑[うたが]います', '疑[うたが]います'],
        ],
        0,
        [
          ['Tepat! 味にとてもよく似ています berarti rasanya sangat mirip.', 'Spot on! 味にとてもよく似ています means the flavor closely resembles it.'],
          ['伝えます berarti menyampaikan.', '伝えます means conveys.'],
          ['信じます berarti mempercayai.', '信じます means believes.'],
          ['疑います berarti meragukan.', '疑います means doubts.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V403',
    meaning: ['persis sekali; bagai pinang dibelah dua; kembar identik', 'spitting image; identical; just like'],
    usage: [
      'Menyatakan kemiripan luar biasa sampai nyaris tak bisa dibedakan—jauh lebih kuat dari 似ている (母親にそっくりだ = persis sekali dengan ibunya, そっくりな双子 = kembar yang identik). Memakai partikel に untuk pembanding.',
      'Expresses an uncanny, near-identical resemblance—much stronger than 似ている (母親にそっくりだ = the spitting image of one’s mother, そっくりな双子 = identical twins). Pairs with に.',
    ],
    guide: {
      pos: 'na-adj',
      collocations: [
        { ja: 'お母[かあ]さんにそっくりだ', translation: ['persis sekali seperti ibunya', 'the spitting image of one’s mother'] },
        { ja: '顔[かお]がそっくりな双子[ふたご]', translation: ['anak kembar yang wajahnya persis sama', 'twins with identical faces'] },
      ],
    },
    examples: [
      {
        context: ['Melihat foto lama orang tua', 'Looking at old parent photos'],
        ja: '父[ちち]の若[わか]いころの写真[しゃしん]を見[み]たら、今[いま]の兄[あに]とそっくりでびっくりしました。',
        translation: ['Begitu melihat foto masa muda ayah, saya kaget karena persis sekali dengan kakak laki-laki saya sekarang.', 'When I saw a photo of my father when he was young, I was stunned at how identical he looked to my older brother today.'],
      },
      {
        context: ['Salah menyapa di jalan', 'Mistaking someone on the street'],
        ja: '駅[えき]で佐藤[さとう]さんにそっくりな人[ひと]を見[み]かけて、思[おも]わず声[こえ]をかけそうになりました。',
        translation: ['Di stasiun saya melihat orang yang persis sekali seperti Sato sampai hampir refleks menyapanya.', 'At the station I spotted someone who was the spitting image of Sato and almost called out to them.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa nuansa そっくり dibandingkan 似[に]ている?', 'How does そっくり differ in strength from 似[に]ている?'],
        'そっくり',
        [
          ['persis sekali sampai nyaris tak bisa dibedakan', 'virtually identical / the spitting image'],
          ['sedikit berbeda dan tidak ada kesamaan', 'slightly different with no similarity'],
          ['sama sekali palsu atau buatan', 'completely fake or artificial'],
          ['hanya mirip di dalam cerita fiksi', 'only similar in fictional stories'],
        ],
        0,
        [
          ['Benar! そっくり berarti persis sekali (kemiripan ekstrem, lebih kuat dari 似ている).', 'Correct! そっくり means practically identical (stronger than 似ている).'],
          ['Justru kebalikannya: そっくり berarti sangat persis.', 'Quite the opposite: そっくり means strikingly alike.'],
          ['Palsu adalah 偽物 (にせもの).', 'Fake is 偽物.'],
          ['そっくり dipakai luas untuk orang, suara, maupun benda nyata.', 'そっくり is used widely for real people, voices, and objects.'],
        ],
      ),
      bilingualQ(
        ['Anak kembar itu bukan cuma wajahnya, cara tertawa mereka pun persis sekali. Lengkapi kalimatnya.', 'Not only the twins’ faces, even their laughs are identical. Complete the sentence.'],
        'あの双子[ふたご]は顔[かお]だけでなく、笑[わら]い方[かた]まで本当[ほんとう]に（　）ですね。',
        [
          ['そっくり', 'そっくり'],
          ['珍[めずら]しい', '珍[めずら]しい'],
          ['確実[かくじつ]', '確実[かくじつ]'],
          ['一般的[いっぱんてき]', '一般的[いっぱんてき]'],
        ],
        0,
        [
          ['Tepat! 本当にそっくりですね berarti benar-benar persis sekali.', 'Spot on! 本当にそっくりですね means truly identical.'],
          ['珍しい berarti langka/jarang.', '珍しい means rare.'],
          ['確実 berarti pasti/terjamin.', '確実 means certain/reliable.'],
          ['一般的 berarti umum/lazim.', '一般的 means general/common.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V404',
    meaning: ['katanya / tampaknya (berdasarkan info/bukti); khas (seperti layaknya)', 'apparently; it seems (hearsay/evidence); typical of'],
    usage: [
      'Memiliki dua pemakaian utama di N4: (1) dugaan berdasarkan kabar/bukti tak langsung di akhir klausa (明日は雨らしい = katanya besok hujan), dan (2) menempel pada kata benda untuk makna “khas/layaknya” (今日は春らしい天気だ = hari ini cuaca khas musim semi).',
      'Has two key N4 uses: (1) hearsay or evidence-based conjecture (明日は雨らしい = apparently it will rain tomorrow), and (2) attached to a noun meaning “typical of” (春らしい天気 = spring-like weather).',
    ],
    guide: {
      pos: 'expression',
      collocations: [
        { ja: '明日[あした]は雨[あめ]が降[ふ]るらしい', translation: ['katanya besok akan turun hujan', 'apparently it will rain tomorrow'] },
        { ja: '春[はる]らしい暖[あたた]かい日[ひ]', translation: ['hari hangat khas musim semi', 'a warm, spring-like day'] },
      ],
      nuance: [
        {
          compareTerm: 'そうだ (伝聞)',
          compareReading: 'そうだ',
          diff: [
            '「〜そうだ」 (katanya) meneruskan informasi secara langsung dari sumber jelas (天気予報によると雨だそうです), sedangkan 「〜らしい」 bernuansa lebih tidak langsung atau berupa kesimpulan pembicara dari berbagai kabar/tanda.',
            '「〜そうだ」 relays information directly from a stated source, whereas 「〜らしい」 sounds more indirect or reflects the speaker’s own inference from rumors or clues.',
          ],
        },
      ],
    },
    examples: [
      {
        context: ['Meneruskan kabar tentang kafe', 'Passing on news about a café'],
        ja: '駅前[えきまえ]の新[あたら]しいラーメン屋[や]さんは、すごくおいしいらしいですよ。今度[こんど]行[い]ってみませんか。',
        translation: ['Kedai ramen baru di depan stasiun katanya enak sekali lho. Mau coba ke sana lain kali?', 'I heard the new ramen shop by the station is super delicious. Want to try it sometime?'],
      },
      {
        context: ['Memuji gaya teman', 'Complimenting a friend'],
        ja: '自分[じぶん]らしい表現[ひょうげん]を大切[たいせつ]にして、のびのびと絵[え]を描[か]いています。',
        translation: ['Ia melukis dengan bebas sambil menghargai gaya ekspresi yang khas dirinya sendiri.', 'She paints freely while cherishing an expressive style that is uniquely her own.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Dalam kalimat 「今日[きょう]は夏[なつ]らしい暑[あつ]さですね」, apa makna らしい?', 'In 「今日[きょう]は夏[なつ]らしい暑[あつ]さですね」, what does らしい mean?'],
        '今日[きょう]は夏[なつ]らしい暑[あつ]さですね。',
        [
          ['panas yang khas / benar-benar terasa seperti musim panas', 'heat that is truly typical of / feels just like summer'],
          ['katanya kemarin tidak ada musim panas', 'apparently there was no summer yesterday'],
          ['panas yang aneh dan mencurigakan', 'weird and suspicious heat'],
          ['sama sekali bukan musim panas', 'not summer at all'],
        ],
        0,
        [
          ['Benar! Kata benda + らしい di sini berarti “khas / layaknya (musim panas)”.', 'Correct! Noun + らしい here means “typical of / truly like (summer)”.'],
          ['Kalimat ini membicarakan cuaca hari ini, bukan kemarin.', 'This sentence is about today’s weather, not yesterday.'],
          ['らしい di sini bernuansa khas, bukan aneh (変).', 'らしい means characteristic here, not weird (変).'],
          ['Justru menegaskan ciri khas musim panas.', 'It emphasizes authentic summer-like heat.'],
        ],
        { skill: 'meaning' },
      ),
      bilingualQ(
        ['Anda mendengar kabar bahwa Tanaka bulan depan pindah dinas ke Osaka. Lengkapi kalimatnya.', 'You heard that Tanaka is transferring to Osaka next month. Complete the sentence.'],
        '田中[たなか]さん、来月[らいげつ]大阪[おおさか]へ転勤[てんきん]になる（　）ですよ。',
        [
          ['らしい', 'らしい'],
          ['そっくり', 'そっくり'],
          ['変[へん]', '変[へん]'],
          ['確実[かくじつ]', '確実[かくじつ]'],
        ],
        0,
        [
          ['Tepat! 転勤になるらしいですよ berarti “katanya akan dipindahtugaskan”.', 'Spot on! 転勤になるらしいですよ means “apparently he is being transferred”.'],
          ['そっくり berarti persis sekali.', 'そっくり means identical.'],
          ['変 berarti aneh.', '変 means strange.'],
          ['確実 berarti pasti (tanpa nada kabar/dugaan tak langsung).', '確実 means certain rather than hearsay.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V405',
    meaning: ['jangan-jangan; barangkali; mungkin saja', 'perhaps; possibly; maybe (speculating)'],
    usage: [
      'Adverbia untuk mengutarakan kemungkinan yang tiba-tiba terpikir atau dikhawatirkan—hampir selalu berpasangan dengan 「〜かもしれない」 di akhir kalimat (もしかすると道に迷ったのかもしれない = jangan-jangan ia tersesat). Varian lebih santai: もしかしたら.',
      'Adverb introducing a sudden hunch or possibility—almost always paired with 「〜かもしれない」 at the end (もしかすると忘れたのかもしれない = maybe they forgot). Casual variant: もしかしたら.',
    ],
    guide: {
      pos: 'adverb',
      collocations: [
        { ja: 'もしかすると遅[おく]れるかもしれない', translation: ['jangan-jangan bisa terlambat', 'might possibly be late'] },
        { ja: 'もしかすると誰[だれ]かの忘[わす]れ物[もの]かも', translation: ['jangan-jangan barang tertinggal milik seseorang', 'maybe this belongs to someone who left it behind'] },
      ],
    },
    examples: [
      {
        context: ['Menunggu teman yang belum datang', 'Waiting for a friend'],
        ja: '約束[やくそく]の時間[じかん]を十五分[じゅうごふん]過[す]ぎても来[こ]ないので、もしかすると電車[でんしゃ]が止[と]まっているのかもしれません。',
        translation: ['Sudah lewat lima belas menit dari janji ia belum tiba—jangan-jangan keretanya sedang berhenti.', 'It is fifteen minutes past our meeting time and they are not here—maybe the train is delayed.'],
      },
      {
        context: ['Melihat langit mendung', 'Looking at dark clouds'],
        ja: '風[かぜ]が冷[つめ]たくなってきましたね。もしかすると夕方[ゆうがた]から雪[ゆき]に変[か]わるかもしれません。',
        translation: ['Anginnya mulai terasa dingin ya. Barangkali mulai sore nanti bisa berubah menjadi salju.', 'The wind has turned chilly. Possibly it could turn to snow by evening.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Akhiran kalimat manakah yang paling alami berpasangan dengan もしかすると?', 'Which sentence ending pairs most naturally with もしかすると?'],
        'もしかすると、かぎを会社[かいしゃ]に忘[わす]れてきた（　）。',
        [
          ['かもしれません', 'かもしれません'],
          ['に違[ちが]いありません', 'に違[ちが]いありません'],
          ['はずです', 'はずです'],
          ['ことにしました', 'ことにしました'],
        ],
        0,
        [
          ['Benar! もしかすると berpasangan erat dengan 〜かもしれません (kemungkinan tak pasti).', 'Correct! もしかすると pairs closely with 〜かもしれません (uncertain possibility).'],
          ['に違いありません terlalu yakin—lebih cocok dengan きっと.', 'に違いありません is too certain—better paired with きっと.'],
          ['はずです menunjukkan keyakinan logis, kurang pas untuk もしかすると.', 'はずです signals logical expectation rather than a tentative hunch.'],
          ['ことにしました berarti memutuskan sendiri.', 'ことにしました means decided to.'],
        ],
        { skill: 'form' },
      ),
      bilingualQ(
        ['Anda menebak jangan-jangan orang yang berdiri di seberang jalan adalah teman SD Anda. Lengkapi kalimatnya.', 'You wonder if the person across the street might be your elementary school classmate. Complete the sentence.'],
        'あそこに立[た]っている人[ひと]、（　）小学校[しょうがっこう]の同級生[どうきゅうせい]の佐藤[さとう]くんかもしれません。',
        [
          ['もしかすると', 'もしかすると'],
          ['確実[かくじつ]に', '確実[かくじつ]に'],
          ['一般的[いっぱんてき]に', '一般的[いっぱんてき]に'],
          ['そっくりに', 'そっくりに'],
        ],
        0,
        [
          ['Tepat! もしかすると…かもしれません mengungkapkan dugaan “jangan-jangan”.', 'Spot on! もしかすると…かもしれません expresses a tentative “could it be”.'],
          ['確実に berarti secara pasti.', '確実に means with certainty.'],
          ['一般的に berarti secara umum.', '一般的に means generally.'],
          ['そっくり tidak dipakai sebagai adverbia dugaan.', 'そっくり is not an adverb of speculation.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V406',
    meaning: ['pasti; tentu saja (keyakinan kuat pembicara)', 'surely; certainly; without a doubt (speaker’s conviction)'],
    usage: [
      'Menyatakan keyakinan pribadi pembicara yang sangat kuat atas sesuatu yang belum terjadi atau sedang diduga—sering berpasangan dengan 〜だろう, 〜と思う, 〜はずだ, atau 〜に違いない (きっと合格できるよ = kamu pasti bisa lulus!, 明日はきっと晴れる = besok pasti cerah).',
      'Expresses strong personal conviction or encouragement about an outcome—often paired with 〜だろう, 〜と思う, 〜はずだ, or 〜に違いない (きっと合格できるよ = I am sure you will pass!).',
    ],
    guide: {
      pos: 'adverb',
      collocations: [
        { ja: 'きっと大丈夫[だいじょうぶ]だよ', translation: ['pasti tidak apa-apa kok', 'I am sure it will be fine'] },
        { ja: 'きっとうまくいくと思[おも]う', translation: ['saya yakin pasti akan berjalan lancar', 'I am sure it will go well'] },
      ],
      nuance: [
        {
          compareTerm: 'おそらく',
          compareReading: 'おそらく',
          diff: [
            'Skala keyakinan dugaan: きっと (pasti, keyakinan emosional/pribadi tinggi, hangat dan sering untuk menyemangati) lebih yakin dari おそらく (kemungkinan besar, objektif/formal) dan jauh lebih yakin dari もしかすると (barangkali/jangan-jangan).',
            'Scale of certainty: きっと (surely—strong personal/warm conviction, great for encouragement) is stronger than おそらく (probably—objective/formal) and much stronger than もしかすると (possibly/maybe).',
          ],
        },
      ],
    },
    examples: [
      {
        context: ['Menyemangati teman sebelum ujian', 'Cheering up a friend'],
        ja: 'これまで毎日[まいにち]コツコツ勉強[べんきょう]してきたんだから、明日[あした]の試験[しけん]はきっと合格[ごうかく]できるよ。',
        translation: ['Selama ini kamu sudah tekun belajar setiap hari, jadi ujian besok kamu pasti bisa lulus!', 'You have studied steadily every single day, so you are bound to pass tomorrow’s exam!'],
      },
      {
        context: ['Menebak alasan rekan belum membalas', 'Guessing why a colleague hasn’t replied'],
        ja: 'まだ返事[へんじ]が来[き]ませんね。今[いま]は会議[かいぎ]中[ちゅう]できっと忙[いそが]しいんでしょう。',
        translation: ['Belum ada balasan ya. Pasti sekarang ia sedang sibuk rapat.', 'No reply yet. They must be busy in a meeting right now.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih adverbia yang paling hangat dan meyakinkan saat menyemangati sahabat sebelum wawancara.', 'Choose the warmest, most reassuring adverb when encouraging a friend before an interview.'],
        '準備[じゅんび]はバッチリなんだから、面接[めんせつ]は（　）うまくいくよ！',
        [
          ['きっと', 'きっと'],
          ['もしかすると', 'もしかすると'],
          ['どうやら', 'どうやら'],
          ['確[たし]か', '確[たし]か'],
        ],
        0,
        [
          ['Benar! きっと menyampaikan keyakinan hangat “pasti berhasil!”.', 'Correct! きっと conveys warm confidence: “it will surely go well!”.'],
          ['もしかすると bernuansa ragu “barangkali”, kurang cocok untuk menyemangati.', 'もしかすると sounds hesitant (“maybe”), not encouraging.'],
          ['どうやら adalah kesimpulan berdasarkan petunjuk yang sudah terlihat.', 'どうやら draws an inference from observed clues.'],
          ['確か dipakai untuk mengingat-ingat fakta lampau (“kalau tidak salah ingat”).', '確か is for recalling a past fact (“if I remember right”).'],
        ],
        { skill: 'application' },
      ),
      bilingualQ(
        ['Urutan tingkat keyakinan dari yang PALING RENDAH hingga PALING TINGGI yang benar adalah…', 'Which order correctly ranks certainty from LOWEST to HIGHEST?'],
        'もしかすると ／ おそらく ／ きっと',
        [
          ['もしかすると → おそらく → きっと', 'もしかすると → おそらく → きっと'],
          ['きっと → もしかすると → おそらく', 'きっと → もしかすると → おそらく'],
          ['おそらく → きっと → もしかすると', 'おそらく → きっと → もしかすると'],
          ['きっと → おそらく → もしかすると', 'きっと → おそらく → もしかすると'],
        ],
        0,
        [
          ['Tepat! もしかすると (mungkin saja) paling rendah, lalu おそらく (kemungkinan besar), dan きっと (pasti/sangat yakin).', 'Spot on! もしかすると (possibly) is lowest, then おそらく (probably), then きっと (surely).'],
          ['きっと adalah yang paling yakin, bukan paling rendah.', 'きっと is the highest certainty, not the lowest.'],
          ['もしかすると paling rendah, bukan paling tinggi.', 'もしかすると is lowest, not highest.'],
          ['Urutan ini terbalik (dari tinggi ke rendah).', 'This order is reversed (high to low).'],
        ],
        { skill: 'meaning' },
      ),
    ],
  },
  {
    id: 'V407',
    meaning: ['kemungkinan besar; barangkali; agaknya (agak formal)', 'probably; in all likelihood (somewhat formal)'],
    usage: [
      'Adverbia perkiraan yang lebih formal dan objektif dibanding たぶん (おそらく明日には届くでしょう = kemungkinan besar akan tiba besok). Sering dipakai dalam berita, email bisnis, laporan, maupun presentasi.',
      'A more formal, objective adverb of probability than たぶん (おそらく明日には届くでしょう = it will likely arrive tomorrow). Common in news, business emails, and presentations.',
    ],
    guide: {
      pos: 'adverb',
      register: 'formal',
      collocations: [
        { ja: 'おそらく問題[もんだい]ないでしょう', translation: ['kemungkinan besar tidak ada masalah', 'there will probably be no issue'] },
        { ja: 'おそらく台風[たいふう]の影響[えいきょう]だと思[おも]います', translation: ['agaknya karena pengaruh topan', 'it is likely due to the typhoon'] },
      ],
    },
    examples: [
      {
        context: ['Email kantor', 'Business email'],
        ja: '渋滞[じゅうたい]しているため、到着[とうちゃく]はおそらく午後[ごご]三時[さんじ]ごろになる見込[みこ]みです。',
        translation: ['Karena lalu lintas macet, kedatangan kemungkinan besar diperkirakan sekitar pukul tiga sore.', 'Due to traffic congestion, arrival will probably be around three in the afternoon.'],
      },
      {
        context: ['Analisis pakar di berita', 'News commentary'],
        ja: 'この傾向[けいこう]は、おそらく来年[らいねん]も続[つづ]くと見[み]られています。',
        translation: ['Tren ini diperkirakan kemungkinan besar akan berlanjut hingga tahun depan.', 'This trend is widely expected to continue into next year as well.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Dalam email kerja resmi, kata mana yang paling tepat menggantikan たぶん agar terdengar lebih profesional?', 'In a formal work email, which word best replaces たぶん for a more professional tone?'],
        '資料[しりょう]の修正[しゅうせい]は、（　）今週[こんしゅう]中[ちゅう]に完了[かんりょう]する予定[よてい]です。',
        [
          ['おそらく', 'おそらく'],
          ['そっくり', 'そっくり'],
          ['がっかり', 'がっかり'],
          ['びっくり', 'びっくり'],
        ],
        0,
        [
          ['Benar! おそらく adalah padanan formal/objektif untuk “kemungkinan besar”.', 'Correct! おそらく is the formal, objective equivalent of “probably”.'],
          ['そっくり berarti persis sekali.', 'そっくり means identical.'],
          ['がっかり berarti kecewa.', 'がっかり means disappointed.'],
          ['びっくり berarti terkejut.', 'びっくり means surprised.'],
        ],
        { skill: 'application' },
      ),
      bilingualQ(
        ['Apa arti おそらく?', 'What does おそらく mean?'],
        'おそらく',
        [
          ['kemungkinan besar / barangkali (berdasarkan pertimbangan)', 'probably / in all likelihood'],
          ['sama sekali tidak mungkin', 'not possible at all'],
          ['dengan tergesa-gesa', 'in a rush / hurriedly'],
          ['dengan sangat takut', 'in sheer terror'],
        ],
        0,
        [
          ['Tepat! Meski akarnya terkait 恐れる, dalam bahasa modern おそらく berarti “kemungkinan besar”.', 'Spot on! Despite its historical root, modern おそらく simply means “probably”.'],
          ['Tidak mungkin adalah ありえない / まさか.', 'Impossible is ありえない / まさか.'],
          ['Tergesa-gesa adalah 急いで / 慌てて.', 'Hurriedly is 急いで / 慌てて.'],
          ['Jangan terkecoh dengan 恐れる (takut); おそらく berarti “kemungkinan besar”.', 'Do not confuse it with 恐れる (fear); おそらく means “probably”.'],
        ],
        { skill: 'meaning' },
      ),
    ],
  },
  {
    id: 'V408',
    meaning: ['rupanya; agaknya; tampaknya (berdasarkan petunjuk)', 'apparently; it seems; judging from appearances'],
    usage: [
      'Menyatakan kesimpulan sementara setelah mengamati bukti atau petunjuk di sekitar (どうやら雨はやんだようだ = rupanya hujannya sudah berhenti, どうやら間違えたらしい = agaknya saya keliru). Hampir selalu ditutup 〜ようだ atau 〜らしい.',
      'Expresses a conclusion drawn from surrounding clues or signs (どうやら雨はやんだようだ = it looks like the rain has stopped). Almost always closes with 〜ようだ or 〜らしい.',
    ],
    guide: {
      pos: 'adverb',
      collocations: [
        { ja: 'どうやら雨[あめ]はやんだようだ', translation: ['rupanya hujannya sudah reda', 'it seems the rain has stopped'] },
        { ja: 'どうやら風邪[かぜ]をひいたらしい', translation: ['tampaknya saya masuk angin', 'apparently I have caught a cold'] },
      ],
    },
    examples: [
      {
        context: ['Melihat orang menutup payung di luar', 'Seeing people fold umbrellas'],
        ja: '外[そと]の人[ひと]たちが傘[かさ]を閉[と]じて歩[ある]いているので、どうやら雨[あめ]は止[や]んだようです。',
        translation: ['Orang-orang di luar berjalan sambil menutup payung, jadi rupanya hujannya sudah berhenti.', 'People outside are walking with their umbrellas folded, so it seems the rain has stopped.'],
      },
      {
        context: ['Melihat lampu rumah padam', 'Seeing house lights off'],
        ja: '玄関[げんかん]の電気[でんき]が消[き]えているから、どうやらみんなもう寝[ね]たらしい。',
        translation: ['Karena lampu teras sudah padam, agaknya semua orang sudah tidur.', 'The porch light is off, so apparently everyone has gone to bed already.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih pasangan akhiran yang paling alami untuk どうやら.', 'Choose the most natural sentence ending to pair with どうやら.'],
        '空[そら]がだんだん明[あか]るくなってきました。どうやら午後[ごご]からは晴[は]れる（　）。',
        [
          ['ようです', 'ようです'],
          ['つもりです', 'つもりです'],
          ['ばかりです', 'ばかりです'],
          ['ところです', 'ところです'],
        ],
        0,
        [
          ['Benar! どうやら berpasangan alami dengan 〜ようです atau 〜らしいです.', 'Correct! どうやら pairs naturally with 〜ようです or 〜らしいです.'],
          ['つもりです menyatakan niat pembicara sendiri.', 'つもりです expresses the speaker’s own intention.'],
          ['ばかりです berarti baru saja atau melulu.', 'ばかりです means just did or nothing but.'],
          ['ところです menandai titik waktu tindakan.', 'ところです marks a stage in an action.'],
        ],
        { skill: 'form' },
      ),
      bilingualQ(
        ['Melihat gedung ramai dan antrean panjang di depan toko baru, Anda menyimpulkan rupanya hari ini pembukaan perdana. Lengkapi kalimatnya.', 'Seeing crowds and a long line at the new shop, you infer today must be opening day. Complete the sentence.'],
        'お店[みせ]の前[まえ]に長[なが]い行列[ぎょうれつ]ができています。（　）今日[きょう]がオープン初日[しょにち]らしいですね。',
        [
          ['どうやら', 'どうやら'],
          ['確実[かくじつ]に', '確実[かくじつ]に'],
          ['本当[ほんとう]に', '本当[ほんとう]に'],
          ['そっくり', 'そっくり'],
        ],
        0,
        [
          ['Tepat! どうやら…らしい menarik kesimpulan dari petunjuk yang terlihat langsung.', 'Spot on! どうやら…らしい draws an inference from visible clues.'],
          ['確実に berarti secara pasti (bukan kesimpulan dari tanda samar).', '確実に means for certain rather than inferring from clues.'],
          ['本当に berarti sungguh-sungguh.', '本当に means truly.'],
          ['そっくり berarti persis sekali.', 'そっくり means identical.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V409',
    meaning: ['pasti / dapat dipercaya (kata sifat-な); kalau tidak salah ingat (adverbia)', 'certain / reliable (na-adj); if I recall correctly (adverb)'],
    usage: [
      'Punya dua fungsi penting di N4: (1) Kata sifat-な berarti pasti/akurat/dapat diandalkan (確かな情報 = informasi akurat, 確かな技術 = keahlian mumpuni); (2) Adverbia di awal kalimat berarti “kalau tidak salah ingat” (確か来週の水曜日だったと思います = kalau tidak salah ingat hari Rabu minggu depan).',
      'Two key N4 roles: (1) na-adjective meaning certain/reliable (確かな情報 = reliable info); (2) sentence-initial adverb meaning “if I remember correctly” (確か去年だったと思います = if I recall right, it was last year).',
    ],
    guide: {
      pos: 'na-adj',
      collocations: [
        { ja: '確[たし]かな情報[じょうほう]', translation: ['informasi yang akurat / dapat dipercaya', 'reliable / verified information'] },
        { ja: '確[たし]か来週[らいしゅう]だったと思[おも]います', translation: ['kalau tidak salah ingat, minggu depan', 'if I remember right, it is next week'] },
      ],
      trap: {
        wrong: ['確[たし]か、明日[あした]の会議[かいぎ]は絶対[ぜったい]中止[ちゅうし]です', '確[たし]か、明日[あした]の会議[かいぎ]は絶対[ぜったい]中止[ちゅうし]です'],
        right: ['確[たし]か、明日[あした]の会議[かいぎ]は中止[ちゅうし]だったと思[おも]います', '確[たし]か、明日[あした]の会議[かいぎ]は中止[ちゅうし]だったと思[おも]います'],
        note: [
          'Saat 確[たし]か berdiri sebagai adverbia di awal kalimat, artinya justru “kalau tidak salah ingat” (ingatan tidak 100% pasti!) sehingga hampir selalu diakhiri 「〜と思う / 〜はずだ」, bukan pernyataan mutlak!',
          'When 確[たし]か acts as an adverb at the start of a sentence, it means “if I recall correctly” (slightly uncertain memory!), so close with 「〜と思う / 〜はずだ」 rather than an absolute statement.',
        ],
      },
      kanjiLinks: [{ character: '確', meaning: ['pasti; akurat', 'certain; firm'] }],
    },
    examples: [
      {
        context: ['Mengingat jadwal teman', 'Recalling a friend’s schedule'],
        ja: '山田[やまだ]さんの誕生日[たんじょうび]は、確[たし]か十月[じゅうがつ]の半[なか]ばだったと思[おも]います。',
        translation: ['Ulang tahun Yamada, kalau tidak salah ingat, sekitar pertengahan Oktober.', 'If I remember correctly, Yamada’s birthday is around mid-October.'],
      },
      {
        context: ['Memverifikasi berita', 'Checking news accuracy'],
        ja: 'SNSで見[み]た話[はなし]は、まず確[たし]かな情報[じょうほう]源[げん]かどうか確認[かくにん]することが大切[たいせつ]です。',
        translation: ['Untuk kabar yang dilihat di media sosial, penting memastikan dulu apakah sumber informasinya akurat.', 'When you see a story on social media, it is important to check first whether it comes from a reliable source.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Dalam kalimat 「確[たし]か、あの店[みせ]は火曜日[かようび]が休[やす]みだったはずです」, apa arti 確か?', 'In 「確[たし]か、あの店[みせ]は火曜日[かようび]が休[やす]みだったはずです」, what does 確か mean?'],
        '確[たし]か、あの店[みせ]は火曜日[かようび]が休[やす]みだったはずです。',
        [
          ['kalau saya tidak salah ingat', 'if I remember correctly'],
          ['hanya gosip yang sama sekali tidak jelas', 'completely baseless gossip'],
          ['secara tiba-tiba tanpa peringatan', 'suddenly without warning'],
          ['sangat jarang sekali terjadi', 'very rarely happening'],
        ],
        0,
        [
          ['Benar! Adverbia 確か di awal kalimat berarti “kalau tidak salah ingat”.', 'Correct! Sentence-initial adverb 確か means “if I recall correctly”.'],
          ['Gosip tak berdasar adalah 根拠のない噂.', 'Baseless gossip is 根拠のない噂.'],
          ['Tiba-tiba adalah 急に / 突然.', 'Suddenly is 急に / 突然.'],
          ['Jarang adalah めったに / 珍しい.', 'Rarely is めったに / 珍しい.'],
        ],
        { skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 確[たし]か.', 'Choose the correct reading for 確[たし]か.'],
        '確[たし]か',
        [
          ['たしか', 'たしか'],
          ['かくか', 'かくか'],
          ['だしか', 'だしか'],
          ['あきらか', 'あきらか'],
        ],
        0,
        [
          ['Benar! 確か dibaca たしか (on-yomi かく dipakai pada 確実 かくじつ).', 'Correct! 確か is read たしか (on-yomi かく appears in 確実).'],
          ['かく adalah bacaan on-yomi, bukan untuk 確か.', 'かく is the on-yomi, not for 確か.'],
          ['た tanpa tenten: たしか.', 'Unvoiced た: たしか.'],
          ['あきらか adalah 明らか (jelas/terang-terangan).', 'あきらか is 明らか (clear/obvious).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
    ],
  },
  {
    id: 'V410',
    meaning: ['pasti; terjamin; dapat dipastikan tanpa gagal', 'certain; sure; guaranteed; reliable'],
    usage: [
      'Menyatakan kepastian tinggi yang objektif dan dapat diandalkan (合格は確実だ = kelulusannya sudah pasti, 確実に届ける = mengantar dengan pasti sampai tujuan, 確実な方法 = cara yang terjamin berhasil).',
      'Expresses high objective certainty or guaranteed reliability (合格は確実だ = passing is assured, 確実に届ける = deliver reliably, 確実な方法 = a surefire method).',
    ],
    guide: {
      pos: 'na-adj',
      collocations: [
        { ja: '確実[かくじつ]に届[とど]ける', translation: ['mengantarkan dengan pasti tanpa gagal', 'to deliver reliably / for sure'] },
        { ja: '確実[かくじつ]な方法[ほうほう]を選[えら]ぶ', translation: ['memilih cara yang pasti dan aman', 'to choose a surefire method'] },
      ],
      kanjiLinks: [
        { character: '確', meaning: ['pasti; kokoh', 'certain; firm'] },
        { character: '実', meaning: ['nyata; benar', 'reality; truth'] },
      ],
    },
    examples: [
      {
        context: ['Mengirim dokumen penting', 'Mailing important documents'],
        ja: '大切[たいせつ]な書類[しょるい]なので、確実[かくじつ]に届[とど]くように書留[かきとめ]で送[おく]りました。',
        translation: ['Karena ini dokumen penting, saya mengirimkannya lewat pos tercatat agar pasti sampai.', 'Since these are important documents, I sent them by registered mail so they are guaranteed to arrive.'],
      },
      {
        context: ['Berlatih konsisten', 'Consistent practice'],
        ja: '毎日[まいにち]十五分[じゅうごふん]でも復習[ふくしゅう]を続[つづ]ければ、語彙[ごい]力[りょく]は確実[かくじつ]に伸[の]びます。',
        translation: ['Jika terus mengulang pelajaran meski lima belas menit setiap hari, penguasaan kosakata pasti akan meningkat.', 'If you keep reviewing even fifteen minutes a day, your vocabulary will steadily and surely grow.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 確実[かくじつ].', 'Choose the correct reading for 確実[かくじつ].'],
        '確実[かくじつ]',
        [
          ['かくじつ', 'かくじつ'],
          ['たしかじつ', 'たしかじつ'],
          ['かくみ', 'かくみ'],
          ['がくじつ', 'がくじつ'],
        ],
        0,
        [
          ['Benar! 確実 dibaca かくじつ.', 'Correct! 確実 is read かくじつ.'],
          ['Memakai on-yomi かく, bukan kun たしか.', 'Uses on-yomi かく, not kun たしか.'],
          ['Memakai on-yomi じつ, bukan kun み.', 'Uses on-yomi じつ, not kun み.'],
          ['確 dibaca かく tanpa tenten.', '確 is unvoiced かく.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Agar tidak ketinggalan pesawat, lebih baik naik kereta bandara yang waktu tempuhnya terjamin tepat daripada bus yang rawan macet. Lengkapi kalimatnya.', 'To avoid missing your flight, take the reliable airport train rather than a bus stuck in traffic. Complete the sentence.'],
        '道[みち]が混[こ]むかもしれないので、空港[くうこう]へは電車[でんしゃ]で行[い]くほうが（　）です。',
        [
          ['確実[かくじつ]', '確実[かくじつ]'],
          ['不思議[ふしぎ]', '不思議[ふしぎ]'],
          ['変[へん]', '変[へん]'],
          ['珍[めずら]しい', '珍[めずら]しい'],
        ],
        0,
        [
          ['Tepat! 電車で行くほうが確実です berarti naik kereta lebih terjamin tepat waktu.', 'Spot on! 電車で行くほうが確実です means going by train is the safer, surer choice.'],
          ['不思議 berarti misterius/menakjubkan.', '不思議 means mysterious.'],
          ['変 berarti aneh.', '変 means strange.'],
          ['珍しい berarti langka.', '珍しい means rare.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V411',
    meaning: ['umum; lazim; secara umum berlaku luas', 'general; common; widespread; standard'],
    usage: [
      'Menyatakan kebiasaan, pandangan, atau aturan yang berlaku luas di masyarakat (一般的には = secara umum, 一般的な考え方 = pola pikir yang lazim). Sangat sering muncul dalam esai dan soal bacaan JLPT.',
      'Describes customs, views, or standards widely held across society (一般的には = generally speaking, 一般的な考え方 = common way of thinking). Frequent in essays and JLPT reading.',
    ],
    guide: {
      pos: 'na-adj',
      register: 'formal',
      collocations: [
        { ja: '一般的[いっぱんてき]に言[い]うと', translation: ['secara umum bisa dikatakan…', 'generally speaking'] },
        { ja: '一般的[いっぱんてき]な考[かんが]え方[かた]', translation: ['pola pikir yang umum / lazim', 'a common way of thinking'] },
      ],
      kanjiLinks: [
        { character: '一', meaning: ['satu; menyeluruh', 'one; whole'] },
        { character: '般', meaning: ['umum; golongan', 'general; sort'] },
        { character: '的', meaning: ['bersifat (sufiks -na)', '-like; -al'] },
      ],
    },
    examples: [
      {
        context: ['Menjelaskan kebiasaan di Jepang', 'Explaining Japanese customs'],
        ja: '日本[にほん]では、家[いえ]の中[なか]に入[はい]るときに靴[くつ]を脱[ぬ]ぐのが一般的[いっぱんてき]です。',
        translation: ['Di Jepang, melepas sepatu saat masuk ke dalam rumah adalah hal yang umum/lazim.', 'In Japan, taking off one’s shoes when entering a home is the general custom.'],
      },
      {
        context: ['Diskusi tren kerja', 'Discussing work trends'],
        ja: '以前[いぜん]は珍[めずら]しかったリモートワークも、今[いま]ではすっかり一般的[いっぱんてき]になりました。',
        translation: ['Kerja jarak jauh yang dulu langka, kini sudah menjadi sangat umum.', 'Remote work, which used to be rare, has now become completely commonplace.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 一般的[いっぱんてき].', 'Choose the correct reading for 一般的[いっぱんてき].'],
        '一般的[いっぱんてき]',
        [
          ['いっぱんてき', 'いっぱんてき'],
          ['いちはんてき', 'いちはんてき'],
          ['いっばんてき', 'いっばんてき'],
          ['いっぱんでぎ', 'いっぱんでぎ'],
        ],
        0,
        [
          ['Benar! 一般的 dibaca いっぱんてき (一 + 般 → いっぱん).', 'Correct! 一般的 is read いっぱんてき (一 + 般 → いっぱん).'],
          ['Terjadi perubahan bunyi menjadi っぱん, bukan ちはん.', 'Assimilates to っぱん, not ちはん.'],
          ['Memakai ぱ (maru), bukan ば (tenten).', 'Uses ぱ (maru), not ば (tenten).'],
          ['的 dibaca てき tanpa tenten.', '的 is unvoiced てき.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Secara umum, pembayaran nontunai kini sudah sangat lazim digunakan bahkan di warung kecil. Lengkapi kalimatnya.', 'Cashless payments have become widespread even at small shops. Complete the sentence.'],
        'キャッシュレス決済[けっさい]は、今[いま]では世代[せだい]を問[と]わず（　）に広[ひろ]まっています。',
        [
          ['一般的[いっぱんてき]', '一般的[いっぱんてき]'],
          ['珍[めずら]しく', '珍[めずら]しく'],
          ['変[へん]', '変[へん]'],
          ['不思議[ふしぎ]', '不思議[ふしぎ]'],
        ],
        0,
        [
          ['Tepat! 一般的に広まっている berarti tersebar luas dan menjadi umum.', 'Spot on! 一般的に広まっている means spread widely into general use.'],
          ['珍しく berarti secara langka.', '珍しく means rarely.'],
          ['変 berarti aneh.', '変 means strange.'],
          ['不思議 berarti misterius.', '不思議 means mysterious.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V412',
    meaning: ['langka; jarang; tidak biasa (menarik perhatian)', 'rare; unusual; uncommon'],
    usage: [
      'Menyatakan sesuatu yang jarang dijumpai sehingga menarik perhatian—baik benda/hewan langka (珍しい花 = bunga langka) maupun perilaku tak biasa seseorang (今日は早起きなんて珍しいね = tumben sekali hari ini bangun pagi!).',
      'Describes something seldom seen and noteworthy—rare items/flora (珍しい花 = rare flower) or unusual behavior from someone (早起きなんて珍しいね = rare for you to wake up early!).',
    ],
    guide: {
      pos: 'i-adj',
      collocations: [
        { ja: '珍[めずら]しいお土産[みやげ]', translation: ['oleh-oleh yang unik / jarang ditemui', 'an unusual / rare souvenir'] },
        { ja: '遅刻[ちこく]するなんて珍[めずら]しい', translation: ['tumben sekali sampai terlambat', 'rare for them to be late'] },
      ],
      kanjiLinks: [{ character: '珍', meaning: ['langka; berharga', 'rare; precious'] }],
    },
    examples: [
      {
        context: ['Melihat tingkah teman yang tidak biasa', 'Noticing unusual behavior'],
        ja: 'いつもコーヒーばかりの田中[たなか]さんが紅茶[こうちゃ]を飲[の]んでいるなんて、珍[めずら]しいですね。',
        translation: ['Tumben sekali ya, Tanaka yang biasanya selalu minum kopi hari ini minum teh hitam.', 'How unusual—Tanaka, who always drinks coffee, is having black tea today.'],
      },
      {
        context: ['Mengunjungi kebun raya', 'Visiting a botanical garden'],
        ja: 'この植物園[しょくぶつえん]では、普段[ふだん]なかなか見[み]られない珍[めずら]しい熱帯[ねったい]の植物[しょくぶつ]を見[み]ることができます。',
        translation: ['Di kebun raya ini, kita bisa melihat tanaman tropis langka yang biasanya jarang ditemui.', 'At this botanical garden you can see rare tropical plants that are seldom seen elsewhere.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 珍[めずら]しい.', 'Choose the correct reading for 珍[めずら]しい.'],
        '珍[めずら]しい',
        [
          ['めずらしい', 'めずらしい'],
          ['ちんらしい', 'ちんらしい'],
          ['めすらしい', 'めすらしい'],
          ['みずらしい', 'みずらしい'],
        ],
        0,
        [
          ['Benar! 珍しい dibaca めずらしい (ず bersuara).', 'Correct! 珍しい is read めずらしい (voiced ず).'],
          ['ちん adalah on-yomi (seperti 珍味 ちんみ).', 'ちん is the on-yomi (as in 珍味).'],
          ['Memakai ず dengan tenten: めずらしい.', 'Uses voiced ず: めずらしい.'],
          ['Huruf pertama め, bukan み.', 'Starts with め, not み.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Kota bersalju tipis itu mengalami hujan salju lebat di bulan April, kejadian yang sangat jarang terjadi. Lengkapi kalimatnya.', 'Heavy snow fell in April, an extremely rare occurrence. Complete the sentence.'],
        '四月[しがつ]に入[はい]ってからこんなに雪[ゆき]が積[つ]もるのは、この地域[ちいき]でもとても（　）ことです。',
        [
          ['珍[めずら]しい', '珍[めずら]しい'],
          ['一般的[いっぱんてき]な', '一般的[いっぱんてき]な'],
          ['そっくりな', 'そっくりな'],
          ['確実[かくじつ]な', '確実[かくじつ]な'],
        ],
        0,
        [
          ['Tepat! とても珍しいことです berarti kejadian yang sangat langka.', 'Spot on! とても珍しいことです means a very rare occurrence.'],
          ['一般的な berarti lazim/umum (kebalikannya).', '一般的な means common (the opposite).'],
          ['そっくりな berarti persis sekali.', 'そっくりな means identical.'],
          ['確実な berarti pasti/terjamin.', '確実な means certain.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V413',
    meaning: ['aneh; ganjil; janggal (cenderung negatif / curiga)', 'strange; weird; odd (often negative / off)'],
    usage: [
      'Menyatakan keanehan yang terasa janggal, salah, mencurigakan, atau tidak semestinya (変な音がする = terdengar bunyi aneh pada mesin, 変なにおい = bau aneh/basi, 変なことを言う = bicara yang aneh-aneh).',
      'Describes something odd, off, broken, or suspicious—typically with a negative slant (変な音 = weird noise, 変なにおい = funny smell, 変なことを言う = say something weird).',
    ],
    guide: {
      pos: 'na-adj',
      collocations: [
        { ja: '変[へん]な音[おと]がする', translation: ['terdengar bunyi yang aneh / janggal', 'making a strange noise'] },
        { ja: '変[へん]な気持[きも]ちになる', translation: ['merasa aneh / canggung', 'to feel weird / awkward'] },
      ],
      nuance: [
        {
          compareTerm: '不思議',
          compareReading: 'ふしぎ',
          diff: [
            '変[へん] bernuansa janggal, aneh, atau ada yang tidak beres (mesin berbunyi aneh, makanan berbau aneh), sedangkan 不思議[ふしぎ] bernuansa misterius, ajaib, atau mengundang rasa ingin tahu tanpa kesan buruk (不思議な夢 = mimpi yang ajaib/penuh teka-teki).',
            '変[へん] implies something feels off, awkward, or wrong (a weird noise or smell), whereas 不思議[ふしぎ] carries wonder, mystery, or curiosity without a negative ring (不思議な話 = a mysterious/wondrous tale).',
          ],
        },
      ],
      kanjiLinks: [{ character: '変', meaning: ['berubah; aneh', 'change; strange'] }],
    },
    examples: [
      {
        context: ['Mengecek kulkas', 'Checking the refrigerator'],
        ja: '冷蔵庫[れいぞうこ]からさっきから変[へん]な音[おと]がしているのですが、故障[こしょう]でしょうか。',
        translation: ['Dari tadi kulkas mengeluarkan bunyi yang aneh, apa jangan-jangan rusak ya?', 'The fridge has been making a strange noise for a while—I wonder if it is broken.'],
      },
      {
        context: ['Memeriksa tulisan bahasa Jepang', 'Proofreading Japanese'],
        ja: 'このメールの敬語[けいご]、どこか変[へん]なところはありませんか。一度[いちど]見[み]てもらえますか。',
        translation: ['Apakah ada bagian yang terasa janggal pada bahasa sopan email ini? Bisakah Anda memeriksanya sebentar?', 'Does any part of the polite language in this email sound odd? Could you take a quick look?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih kata yang paling tepat untuk bau susu yang sudah mulai basi (janggal/tidak beres).', 'Choose the best word for milk that has started to smell funny/spoiled.'],
        'この牛乳[ぎゅうにゅう]、賞味[しょうみ]期限[きげん]が切[き]れて（　）においがしますよ。',
        [
          ['変[へん]な', '変[へん]な'],
          ['不思議[ふしぎ]な', '不思議[ふしぎ]な'],
          ['確実[かくじつ]な', '確実[かくじつ]な'],
          ['一般的[いっぱんてき]な', '一般的[いっぱんてき]な'],
        ],
        0,
        [
          ['Benar! 変なにおいがする adalah ungkapan baku untuk bau aneh/basi.', 'Correct! 変なにおいがする is the standard phrasing for a funny/off smell.'],
          ['不思議な terlalu bernuansa ajaib/misterius untuk susu basi.', '不思議な sounds wondrous/mysterious, unfit for spoiled milk.'],
          ['確実な berarti pasti.', '確実な means certain.'],
          ['一般的な berarti umum/lazim.', '一般的な means common.'],
        ],
        { skill: 'application' },
      ),
      bilingualQ(
        ['Pilih bentuk penghubung yang benar sebelum kata benda untuk 変[へん].', 'Choose the correct form of 変[へん] before a noun.'],
        'パソコンの画面[がめん]に（　）メッセージが出[で]ました。',
        [
          ['変[へん]な', '変[へん]な'],
          ['変[へん]い', '変[へん]い'],
          ['変[へん]の', '変[へん]の'],
          ['変[へん]に', '変[へん]に'],
        ],
        0,
        [
          ['Benar! 変 adalah kata sifat-な, jadi memakai な sebelum kata benda (変なメッセージ).', 'Correct! 変 is a na-adjective, taking な before a noun (変なメッセージ).'],
          ['変 bukan kata sifat-い.', '変 is not an i-adjective.'],
          ['Tidak memakai の di depan kata benda.', 'Does not take の before a noun.'],
          ['変に dipakai di depan verba/adjektiva, bukan kata benda.', '変に modifies verbs/adjectives, not nouns.'],
        ],
        { skill: 'form' },
      ),
    ],
  },
  {
    id: 'V414',
    meaning: ['unik; tak biasa; nyentrik (pengubah kata benda)', 'unusual; distinctive; eccentric (pre-noun modifier)'],
    usage: [
      'Bentuk lampau 変わる yang memfosil sebagai pengubah sebelum kata benda untuk menyebut sesuatu yang berbeda dari umumnya (変わった名前 = nama yang unik/tak biasa, 変わった趣味 = hobi yang tidak biasa, 変わった人 = orang yang nyentrik).',
      'Fossilized past form of 変わる used before nouns to describe something out of the ordinary (変わった名前 = an unusual name, 変わった趣味 = an uncommon hobby, 変わった人 = an eccentric person).',
    ],
    guide: {
      pos: 'expression',
      collocations: [
        { ja: '変[か]わった名前[なまえ]の店[みせ]', translation: ['toko dengan nama yang unik / tak biasa', 'a shop with an unusual name'] },
        { ja: '少[すこ]し変[か]わった趣味[しゅみ]', translation: ['hobi yang agak unik / tidak biasa', 'a somewhat unusual hobby'] },
      ],
      kanjiLinks: [{ character: '変', meaning: ['berubah; berbeda', 'change; different'] }],
    },
    examples: [
      {
        context: ['Menjelajahi kafe unik', 'Exploring a quirky café'],
        ja: '路地裏[ろじうら]を歩[ある]いていたら、とても変[か]わった形[かたち]の建[たて]物[もの]を見[み]つけました。',
        translation: ['Saat berjalan di gang kecil, saya menemukan bangunan berbentuk sangat unik dan tak biasa.', 'While walking down a back alley, I found a building with a very unusual shape.'],
      },
      {
        context: ['Berkenalan dengan kolektor', 'Meeting a collector'],
        ja: '世界中[せかいじゅう]の切手[きって]や駅[えき]のスタンプを集[あつ]めるという、ちょっと変[か]わった趣味[しゅみ]を持[も]っています。',
        translation: ['Ia punya hobi yang agak unik, yaitu mengoleksi prangko dan stempel stasiun dari seluruh dunia.', 'He has a somewhat unusual hobby of collecting postage stamps and station stamps from around the world.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 変[か]わった.', 'Choose the correct reading for 変[か]わった.'],
        '変[か]わった',
        [
          ['かわった', 'かわった'],
          ['へんわった', 'へんわった'],
          ['かかった', 'かかった'],
          ['まわった', 'まわった'],
        ],
        0,
        [
          ['Benar! 変わった dibaca かわった (dari verba 変わる).', 'Correct! 変わった is read かわった (from 変わる).'],
          ['へん adalah bacaan on-yomi untuk 変 (seperti 変な), bukan 変わった.', 'へん is the on-yomi for 変な, not 変わった.'],
          ['かかった adalah 掛かった (memakan waktu/biaya).', 'かかった is 掛かった (took time/cost).'],
          ['まわった adalah 回った (berputar/berkeliling).', 'まわった is 回った (went around).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Di menu restoran ada nama hidangan yang unik dan jarang terdengar sehingga membuat Anda penasaran. Lengkapi kalimatnya.', 'A menu lists a uniquely named dish that sparks your curiosity. Complete the sentence.'],
        'メニューにとても（　）名前[なまえ]のデザートがあったので、思[おも]わず注文[ちゅうもん]してみました。',
        [
          ['変[か]わった', '変[か]わった'],
          ['確実[かくじつ]な', '確実[かくじつ]な'],
          ['一般的[いっぱんてき]な', '一般的[いっぱんてき]な'],
          ['本当[ほんとう]の', '本当[ほんとう]の'],
        ],
        0,
        [
          ['Tepat! 変わった名前 berarti nama yang unik / tidak biasa.', 'Spot on! 変わった名前 means an unusual/distinctive name.'],
          ['確実な berarti pasti.', '確実な means certain.'],
          ['一般的な berarti umum/biasa saja.', '一般的な means ordinary/common.'],
          ['本当の berarti asli/sebenarnya.', '本当の means real/true.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V415',
    meaning: ['misterius; ajaib; aneh namun menarik / sulit dijelaskan akal', 'mysterious; wondrous; strange; curious'],
    usage: [
      'Menyatakan rasa heran, takjub, atau teka-teki atas hal yang sulit dijelaskan secara logis—biasanya bernuansa positif atau netral (不思議な体験 = pengalaman misterius/ajaib, 不思議に思う = merasa heran/penasaran).',
      'Expresses wonder, mystery, or puzzlement over something hard to explain logically—usually neutral or positive (不思議な体験 = a mysterious experience, 不思議に思う = wonder at).',
    ],
    guide: {
      pos: 'na-adj',
      collocations: [
        { ja: '不思議[ふしぎ]な体験[たいけん]', translation: ['pengalaman misterius / ajaib', 'a mysterious experience'] },
        { ja: '不思議[ふしぎ]に思[おも]う', translation: ['merasa heran / bertanya-tanya', 'to wonder / find it curious'] },
      ],
      kanjiLinks: [
        { character: '不', meaning: ['tidak', 'not'] },
        { character: '思', meaning: ['pikir', 'think'] },
        { character: '議', meaning: ['nalar; bahas', 'deliberate; reason'] },
      ],
    },
    examples: [
      {
        context: ['Menceritakan kebetulan unik', 'Sharing an uncanny coincidence'],
        ja: '昔[むかし]の友達[ともだち]のことをちょうど思[おも]い出[だ]した瞬間[しゅんかん]に、その人[ひと]から電話[でんわ]が来[き]て不思議[ふしぎ]でした。',
        translation: ['Tepat di saat saya teringat teman lama, ia langsung menelepon—rasanya sungguh ajaib/kebetulan yang misterius.', 'The very moment an old friend crossed my mind, they called me—it felt uncannily mysterious.'],
      },
      {
        context: ['Mengunjungi kuil tua di hutan', 'Visiting a forest shrine'],
        ja: '霧[きり]に包[つつ]まれた古[ふる]い森[もり]の中[なか]は、どこか別[べつ]の世界[せかい]のような不思議[ふしぎ]な雰囲気[ふんいき]でした。',
        translation: ['Di dalam hutan tua yang diselimuti kabut, suasananya terasa misterius seakan berada di dunia lain.', 'Inside the mist-shrouded ancient forest, there was a mysterious, otherworldly atmosphere.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 不思議[ふしぎ].', 'Choose the correct reading for 不思議[ふしぎ].'],
        '不思議[ふしぎ]',
        [
          ['ふしぎ', 'ふしぎ'],
          ['ぶしぎ', 'ぶしぎ'],
          ['ふしき', 'ふしき'],
          ['ふおもぎ', 'ふおもぎ'],
        ],
        0,
        [
          ['Benar! 不思議 dibaca ふしぎ.', 'Correct! 不思議 is read ふしぎ.'],
          ['不 dibaca ふ tanpa tenten.', '不 is unvoiced ふ.'],
          ['議 dibaca ぎ dengan tenten.', '議 is voiced ぎ.'],
          ['思 memakai on-yomi し, bukan kun おも.', '思 uses on-yomi し, not kun おも.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Novel fantasi itu berkisah tentang seorang anak yang tersesat ke kota ajaib di atas awan. Lengkapi kalimatnya.', 'The fantasy novel follows a child who wanders into a magical city above the clouds. Complete the sentence.'],
        'この小説[しょうせつ]は、雲[くも]の上[うえ]にある（　）な町[まち]へ迷[まよ]い込[こ]んだ少女[しょうじょ]の物語[ものがたり]です。',
        [
          ['不思議[ふしぎ]', '不思議[ふしぎ]'],
          ['確実[かくじつ]', '確実[かくじつ]'],
          ['一般的[いっぱんてき]', '一般的[いっぱんてき]'],
          ['そっくり', 'そっくり'],
        ],
        0,
        [
          ['Tepat! 不思議な町 berarti kota yang ajaib/penuh misteri.', 'Spot on! 不思議な町 means a wondrous/mysterious town.'],
          ['確実 berarti pasti.', '確実 means certain.'],
          ['一般的 berarti umum/biasa.', '一般的 means ordinary/general.'],
          ['そっくり berarti persis sekali.', 'そっくり means identical.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V416',
    meaning: ['percaya; mempercayai; meyakini', 'to believe; to trust'],
    usage: [
      'Termasuk verba Gol. 2 (信じる → 信じます / 信じて / 信じない). Dipakai baik untuk mempercayai kebenaran suatu cerita/berita (本当だと信じる = percaya itu benar) maupun menaruh kepercayaan pada seseorang atau diri sendiri (自分を信じる = percaya pada diri sendiri). Lawan katanya 疑う.',
      'Group 2 verb (信じる → 信じます / 信じて / 信じない). Used for believing facts or stories (本当だと信じる) and trusting people or oneself (自分を信じる = believe in yourself). Antonym: 疑う.',
    ],
    guide: {
      pos: 'verb-2',
      collocations: [
        { ja: '自分[じぶん]の力[ちから]を信[しん]じる', translation: ['percaya pada kemampuan diri sendiri', 'to believe in one’s own ability'] },
        { ja: '信[しん]じられないほど美[うつく]しい', translation: ['indah luar biasa sampai tak bisa dipercaya', 'unbelievably beautiful'] },
      ],
      kanjiLinks: [{ character: '信', meaning: ['percaya; yakin', 'trust; believe'] }],
    },
    examples: [
      {
        context: ['Menyemangati diri sendiri', 'Self-encouragement'],
        ja: 'どんなに難[むずか]しく見[み]えても、自分[じぶん]の可能性[かのうせい]を信[しん]じて挑戦[ちょうせん]し続[つづ]けたいです。',
        translation: ['Seberapa pun sulitnya terlihat, saya ingin terus mencoba dengan percaya pada potensi diri sendiri.', 'No matter how difficult it looks, I want to believe in my own potential and keep trying.'],
      },
      {
        context: ['Mendengar berita mengejutkan', 'Hearing shocking news'],
        ja: 'あの穏[おだ]やかな田中[たなか]さんが大声[おおごえ]で怒[おこ]ったなんて、すぐには信[しん]じられませんでした。',
        translation: ['Tanaka yang setenang itu sampai marah bersuara keras—awalnya saya tidak bisa mempercayainya.', 'I could hardly believe at first that calm, gentle Tanaka shouted in anger.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bentuk negatif-sopan (ません) yang tepat dari 信[しん]じる.', 'Choose the correct polite negative form of 信[しん]じる.'],
        '信[しん]じる → （　）',
        [
          ['信[しん]じません', '信[しん]じません'],
          ['信[しん]じりません', '信[しん]じりません'],
          ['信[しん]じりない', '信[しん]じりない'],
          ['信[しん]じゃません', '信[しん]じゃません'],
        ],
        0,
        [
          ['Benar! 信じる adalah Verba Gol. 2 (〜じる → 〜じません: 信じません).', 'Correct! 信じる is a Group 2 verb (〜じる → 〜じません: 信じません).'],
          ['Jangan menambahkan り pada verba Gol. 2.', 'Do not add り to a Group 2 verb.'],
          ['Bentuk negatif kasualnya 信じない, bukan 信じりない.', 'Plain negative is 信じない, not 信じりない.'],
          ['Bukan 信じゃません.', 'Not 信じゃません.'],
        ],
        { skill: 'form' },
      ),
      bilingualQ(
        ['Walaupun banyak rumor beredar, Anda tetap mempercayai ucapan sahabat Anda sendiri. Lengkapi kalimatnya.', 'Despite circulating rumors, you trust your close friend’s word. Complete the sentence.'],
        '周[まわ]りが何[なん]と言[い]っても、私[わたし]は親友[しんゆう]の言葉[ことば]を（　）います。',
        [
          ['信[しん]じて', '信[しん]じて'],
          ['疑[うたが]って', '疑[うたが]って'],
          ['似[に]て', '似[に]て'],
          ['伝[つた]えて', '伝[つた]えて'],
        ],
        0,
        [
          ['Tepat! 親友の言葉を信じています berarti mempercayai perkataan sahabat.', 'Spot on! 親友の言葉を信じています means trusting my best friend’s words.'],
          ['疑って berarti meragukan/mencurigai (lawan kata).', '疑って means doubting (the opposite).'],
          ['似て berarti mirip.', '似て means resembling.'],
          ['伝えて berarti menyampaikan.', '伝えて means conveying.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V417',
    meaning: ['meragukan; mencurigai; menyangsikan', 'to doubt; to suspect; to question'],
    usage: [
      'Lawan kata 信じる. Menyatakan keraguan terhadap kebenaran ucapan/informasi (本当かどうか疑う = meragukan apakah benar) atau rasa curiga terhadap seseorang (相手を疑う = mencurigai lawan bicara, 耳を疑う = tidak percaya pada pendengaran sendiri).',
      'Antonym of 信じる. Expresses doubting the truth of information (本当かどうか疑う) or suspecting someone (相手を疑う, 耳を疑う = can’t believe one’s ears).',
    ],
    guide: {
      pos: 'verb-1',
      collocations: [
        { ja: '自分[じぶん]の耳[みみ]を疑[うたが]う', translation: ['tidak percaya pada pendengaran sendiri', 'to be unable to believe one’s ears'] },
        { ja: '情報[じょうほう]の正[ただ]しさを疑[うたが]う', translation: ['meragukan kebenaran informasi', 'to doubt the accuracy of information'] },
      ],
      kanjiLinks: [{ character: '疑', meaning: ['ragu; curiga', 'doubt; suspect'] }],
    },
    examples: [
      {
        context: ['Mewaspadai penipuan', 'Guarding against scams'],
        ja: '「必[かなら]ず儲[もう]かる」といったうまい話[はなし]は、まず本当[ほんとう]かどうか疑[うたが]ってかかるべきです。',
        translation: ['Tawaran manis seperti “pasti untung” sebaiknya diragukan dulu kebenarannya.', 'Too-good-to-be-true offers like “guaranteed profit” should first be met with doubt.'],
      },
      {
        context: ['Mendengar kabar sangat mengejutkan', 'Hearing unbelievable news'],
        ja: '宝[たから]くじで一等[いっとう]が当[あ]たったと聞[き]いたときは、一瞬[いっしゅん]自分[じぶん]の耳[みみ]を疑[うたが]いました。',
        translation: ['Saat mendengar saya menang hadiah utama undian, sesaat saya tidak percaya pada pendengaran sendiri.', 'When I heard I won first prize in the lottery, for a moment I could not believe my ears.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 疑[うたが]う.', 'Choose the correct reading for 疑[うたが]う.'],
        '疑[うたが]う',
        [
          ['うたがう', 'うたがう'],
          ['うたかう', 'うたかう'],
          ['ぎう', 'ぎう'],
          ['うかがう', 'うかがう'],
        ],
        0,
        [
          ['Benar! 疑う dibaca うたがう (memakai が dengan tenten).', 'Correct! 疑う is read うたがう (voiced が).'],
          ['Memakai が bersuara: うたがう.', 'Uses voiced が: うたがう.'],
          ['ぎ adalah bacaan on-yomi (seperti 疑問 ぎもん).', 'ぎ is the on-yomi (as in 疑問).'],
          ['うかがう adalah 伺う (bertanya/berkunjung — bahasa merendah!).', 'うかがう is 伺う (humble: to ask/visit!).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Bukti sudah sangat jelas sehingga tidak ada lagi yang menyangsikan kejujurannya. Lengkapi kalimatnya.', 'The proof is so clear that nobody doubts their honesty anymore. Complete the sentence.'],
        'これだけはっきりした証拠[しょうこ]があれば、彼[かれ]の言葉[ことば]を（　）人[ひと]はもういません。',
        [
          ['疑[うたが]う', '疑[うたが]う'],
          ['信[しん]じる', '信[しん]じる'],
          ['伝[つた]える', '伝[つた]える'],
          ['似[に]る', '似[に]る'],
        ],
        0,
        [
          ['Tepat! 彼の言葉を疑う人はいない berarti tak ada yang meragukan ucapannya.', 'Spot on! 彼の言葉を疑う人はいない means nobody doubts his words.'],
          ['信じる adalah lawan katanya (percaya).', '信じる is the opposite (believe).'],
          ['伝える berarti menyampaikan.', '伝える means convey.'],
          ['似る berarti mirip.', '似る means resemble.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V418',
    meaning: ['imajinasi; bayangan; membayangkan', 'imagination; to imagine; to picture'],
    usage: [
      'Menyatakan kegiatan membayangkan sesuatu yang belum dialami atau tidak terlihat di depan mata (想像する = membayangkan, 想像以上に大変だった = jauh lebih berat dari bayangan, 想像がつく = bisa dibayangkan).',
      'Refers to picturing or imagining something unseen or not yet experienced (想像する = imagine, 想像以上に = more than imagined, 想像がつく = can imagine).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '想像[そうぞう]以上[いじょう]においしい', translation: ['lebih enak dari yang dibayangkan', 'even more delicious than imagined'] },
        { ja: '将来[しょうらい]の生活[せいかつ]を想像[そうぞう]する', translation: ['membayangkan kehidupan masa depan', 'to picture one’s future life'] },
      ],
      kanjiLinks: [
        { character: '想', meaning: ['bayang; renung', 'concept; think'] },
        { character: '像', meaning: ['citra; gambar', 'image; figure'] },
      ],
    },
    examples: [
      {
        context: ['Mendaki Gunung Fuji', 'Climbing Mt. Fuji'],
        ja: '山頂[さんちょう]から見[み]たご来光[らいこう]は、想像[そうぞう]していた以上[いじょう]に感動的[かんどうてき]でした。',
        translation: ['Matahari terbit yang terlihat dari puncak gunung jauh lebih mengharukan daripada yang saya bayangkan.', 'The sunrise viewed from the summit was even more moving than I had imagined.'],
      },
      {
        context: ['Empati kepada orang lain', 'Empathizing with others'],
        ja: '相手[あいて]がどんな気持[きも]ちか想像[そうぞう]しながら言葉[ことば]を選[えら]ぶようにしています。',
        translation: ['Saya berusaha memilih kata-kata sambil membayangkan bagaimana perasaan lawan bicara.', 'I try to choose my words while imagining how the other person feels.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 想像[そうぞう].', 'Choose the correct reading for 想像[そうぞう].'],
        '想像[そうぞう]',
        [
          ['そうぞう', 'そうぞう'],
          ['そうしょう', 'そうしょう'],
          ['そぞう', 'そぞう'],
          ['おもぞう', 'おもぞう'],
        ],
        0,
        [
          ['Benar! 想像 dibaca そうぞう (hati-hati: 像 di sini ぞう, sedangkan 印象 いんしょう = しょう!).', 'Correct! 想像 is read そうぞう (note: ぞう here vs. しょう in 印象!).'],
          ['像 dibaca ぞう dalam 想像, bukan しょう.', '像 is voiced ぞう in 想像, not しょう.'],
          ['Kedua suku kata memakai vokal panjang: そうぞう.', 'Both syllables have long vowels: そうぞう.'],
          ['Memakai on-yomi そう, bukan kun おも.', 'Uses on-yomi そう, not kun おも.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Setelah mencobanya sendiri, ternyata membuat keramik jauh lebih sulit daripada bayangan awal Anda. Lengkapi kalimatnya.', 'Trying pottery yourself turned out much harder than you had imagined. Complete the sentence.'],
        '陶芸[とうげい]は難[むずか]しそうだと思[おも]っていましたが、実際[じっさい]にやってみると（　）以上[いじょう]に大変[たいへん]でした。',
        [
          ['想像[そうぞう]', '想像[そうぞう]'],
          ['報道[ほうどう]', '報道[ほうどう]'],
          ['発表[はっぴょう]', '発表[はっぴょう]'],
          ['連絡先[れんらくさき]', '連絡先[れんらくさき]'],
        ],
        0,
        [
          ['Tepat! 想像以上に berarti melebihi bayangan / lebih dari yang dibayangkan.', 'Spot on! 想像以上に means even more than imagined.'],
          ['報道 berarti pemberitaan.', '報道 means news reporting.'],
          ['発表 berarti pengumuman/presentasi.', '発表 means announcement.'],
          ['連絡先 berarti kontak.', '連絡先 means contact details.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V419',
    meaning: ['penilaian; pertimbangan; menilai / memutuskan berdasarkan evaluasi', 'judgment; decision; to judge / assess'],
    usage: [
      'Menyatakan proses menilai situasi, fakta, atau baik-buruknya sesuatu lalu menarik keputusan rasional (状況を見て判断する = menilai berdasarkan situasi, 正しい判断 = keputusan/penilaian yang tepat, 自分で判断する = memutuskan sendiri).',
      'Refers to evaluating facts or circumstances to reach a rational decision (状況を見て判断する = judge based on the situation, 正しい判断 = sound judgment).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '状況[じょうきょう]を見[み]て判断[はんだん]する', translation: ['menilai dan memutuskan sesuai situasi', 'to judge based on the situation'] },
        { ja: '正[ただ]しい判断[はんだん]を下[くだ]す', translation: ['mengambil penilaian / keputusan yang tepat', 'to make the right judgment'] },
      ],
      kanjiLinks: [
        { character: '判', meaning: ['timbang; nilai', 'judge; distinguish'] },
        { character: '断', meaning: ['putuskan; tegas', 'decide; cut'] },
      ],
    },
    examples: [
      {
        context: ['Cuaca buruk saat mendaki', 'Bad weather while hiking'],
        ja: '山頂[さんちょう]付近[ふきん]の風[かぜ]が強[つよ]くなってきたので、危険[きけん]と判断[はんだん]して引[ひ]き返[かえ]しました。',
        translation: ['Karena angin di dekat puncak semakin kencang, kami menilai berbahaya lalu memutuskan putar balik.', 'Since the wind near the summit grew fierce, we judged it unsafe and turned back.'],
      },
      {
        context: ['Meminta saran atasan', 'Consulting a manager'],
        ja: '私[わたし]一人[ひとり]では判断[はんだん]が難[むずか]しいので、部長[ぶちょう]のご意見[いけん]をお聞[き]かせいただけますか。',
        translation: ['Sulit bagi saya menilainya seorang diri, bolehkah saya mendengar pendapat Bapak Kepala Bagian?', 'It is hard for me to make the call alone—could I hear your opinion, Manager?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 判断[はんだん].', 'Choose the correct reading for 判断[はんだん].'],
        '判断[はんだん]',
        [
          ['はんだん', 'はんだん'],
          ['はんたん', 'はんたん'],
          ['ばんだん', 'ばんだん'],
          ['はんたい', 'はんたい'],
        ],
        0,
        [
          ['Benar! 判断 dibaca はんだん (は tanpa tenten, だ dengan tenten).', 'Correct! 判断 is read はんだん (unvoiced は, voiced だ).'],
          ['断 dibaca だん dengan tenten.', '断 is voiced だん.'],
          ['判 dibaca はん tanpa tenten.', '判 is unvoiced はん.'],
          ['はんたい adalah 反対 (lawan/menolak).', 'はんたい is 反対 (opposite/oppose).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Karena belum semua data terkumpul, sebaiknya jangan terburu-buru mengambil penilaian. Lengkapi kalimatnya.', 'Since not all data is in yet, do not rush to judgment. Complete the sentence.'],
        'まだ情報[じょうほう]が十分[じゅうぶん]に集[あつ]まっていないので、急[いそ]いで（　）しないほうがいいです。',
        [
          ['判断[はんだん]', '判断[はんだん]'],
          ['発表[はっぴょう]', '発表[はっぴょう]'],
          ['報道[ほうどう]', '報道[ほうどう]'],
          ['印象[いんしょう]', '印象[いんしょう]'],
        ],
        0,
        [
          ['Tepat! 急いで判断しない berarti tidak terburu-buru menilai/memutuskan.', 'Spot on! 急いで判断しない means not jumping to conclusions.'],
          ['発表 berarti mengumumkan/presentasi.', '発表 means announce/present.'],
          ['報道 berarti memberitakan.', '報道 means report news.'],
          ['印象 bukan verba する untuk mengambil keputusan.', '印象 is not a decision-making verb.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V420',
    meaning: ['kebenaran; sungguh; benar-benar nyata', 'truth; reality; true; really'],
    usage: [
      'Menyatakan fakta yang sejati atau sungguhan (本当のことを言う = mengatakan yang sebenarnya, 本当ですか = benarkah?, 本当にありがとう = terima kasih banyak sungguh). Sebelum kata benda selalu memakai の (本当の話), bukan な!',
      'Denotes what is true or genuine (本当のことを言う = tell the truth, 本当ですか = really?, 本当にありがとう = thank you so much). Always takes の before a noun (本当の話), never な!',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '本当[ほんとう]のことを話[はな]す', translation: ['mengatakan yang sebenarnya', 'to tell the truth'] },
        { ja: '本当[ほんとう]に助[たす]かりました', translation: ['sungguh sangat terbantu', 'that really helped me out'] },
      ],
      trap: {
        wrong: ['本当[ほんとう]な理由[りゆう]を教[おし]えてください', '本当[ほんとう]な理由[りゆう]を教[おし]えてください'],
        right: ['本当[ほんとう]の理由[りゆう]を教[おし]えてください', '本当[ほんとう]の理由[りゆう]を教[おし]えてください'],
        note: [
          '本当[ほんとう] adalah kata benda (の-adjective), jadi di depan kata benda wajib memakai の (本当の理由 / 本当の話), bukan な!',
          '本当[ほんとう] is a の-noun, so before another noun it always takes の (本当の理由 / 本当の話), never な!',
        ],
      },
      kanjiLinks: [
        { character: '本', meaning: ['asal; asli', 'origin; true'] },
        { character: '当', meaning: ['tepat; cocok', 'hit; right'] },
      ],
    },
    examples: [
      {
        context: ['Mengecek kebenaran kabar', 'Fact-checking news'],
        ja: 'そのニュース、ちょっと驚[おどろ]いたんですが、本当[ほんとう]の話[はなし]なんですか。',
        translation: ['Berita itu agak mengejutkan saya, apakah itu benar-benar kisah nyata?', 'That news surprised me a bit—is it actually a true story?'],
      },
      {
        context: ['Mengucapkan terima kasih', 'Expressing sincere thanks'],
        ja: 'お忙[いそが]しい中[なか]わざわざ手伝[てつだ]いに来[き]てくださって、本当[ほんとう]にありがとうございました。',
        translation: ['Di tengah kesibukan Anda sampai repot-repot datang membantu, sungguh terima kasih banyak.', 'Thank you so very much for going out of your way to help despite your busy schedule.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih partikel penghubung yang tepat antara 本当[ほんとう] dan kata benda 気持[きも]ち.', 'Choose the correct linking particle between 本当[ほんとう] and the noun 気持[きも]ち.'],
        '遠慮[えんりょ]しないで、あなたの本当[ほんとう]（　）気持[きも]ちを教[おし]えてください。',
        [
          ['の', 'の'],
          ['な', 'な'],
          ['い', 'い'],
          ['を', 'を'],
        ],
        0,
        [
          ['Benar! 本当 memakai の sebelum kata benda: 本当の気持ち.', 'Correct! 本当 takes の before a noun: 本当の気持ち.'],
          ['本当 bukan kata sifat-な reguler; jangan pakai 本当な.', '本当 does not take な before nouns.'],
          ['本当 bukan kata sifat-い.', '本当 is not an i-adjective.'],
          ['を tidak menghubungkan dua kata benda.', 'を does not link two nouns.'],
        ],
        { skill: 'form' },
      ),
      bilingualQ(
        ['Anda ragu apakah kabar penutupan toko favorit itu sungguhan atau sekadar gosip. Lengkapi kalimatnya.', 'You wonder whether the rumor about your favorite shop closing is true or just gossip. Complete the sentence.'],
        '駅前[えきまえ]の本屋[ほんや]さんが閉店[へいてん]するって聞[き]いたけど、（　）ですか。',
        [
          ['本当[ほんとう]', '本当[ほんとう]'],
          ['噂[うわさ]', '噂[うわさ]'],
          ['様子[ようす]', '様子[ようす]'],
          ['状態[じょうたい]', '状態[じょうたい]'],
        ],
        0,
        [
          ['Tepat! 本当ですか adalah ungkapan alami untuk menanyakan “benarkah?”.', 'Spot on! 本当ですか naturally asks “is that really true?”.'],
          ['噂ですか berarti “apakah itu rumor?” (kurang pas jika ingin menanyakan kebenarannya).', '噂ですか asks if it is a rumor rather than confirming truth.'],
          ['様子 berarti keadaan/gelagat.', '様子 means situation/demeanor.'],
          ['状態 berarti kondisi.', '状態 means state/condition.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
];
