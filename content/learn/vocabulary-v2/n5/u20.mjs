// JLPT N5 Unit 20 — Sehari di Jepang (A Day in Japan)
// Single-source bilingual authored module (40 items: V761–V800).
import { bilingualQ } from '../bilingual-unit.mjs';

export default [
  {
    id: 'V761',
    meaning: ['pengumuman; pemberitahuan', 'announcement; notice'],
    usage: [
      'Bentuk sopan dari 知らせ untuk pengumuman resmi di stasiun, sekolah, papan informasi, atau situs web (重要なお知らせ = pengumuman penting).',
      'Polite noun for official notices at stations, schools, bulletin boards, or websites (重要なお知らせ = important notice).',
    ],
    guide: {
      pos: 'noun',
      register: 'polite',
      collocations: [
        { ja: '大切[たいせつ]なお知[し]らせ', translation: ['pengumuman penting', 'an important announcement'] },
        { ja: 'お知[し]らせを読[よ]む', translation: ['membaca pengumuman', 'to read a notice'] },
      ],
      kanjiLinks: [{ character: '知', meaning: ['mengetahui; memberi tahu', 'know; inform'] }],
    },
    examples: [
      {
        context: ['Di papan pengumuman kampus', 'Campus bulletin board'],
        ja: '掲示板[けいじばん]に休講[きゅうこう]のお知[し]らせが貼[は]ってありました。',
        translation: ['Di papan pengumuman tertempel pemberitahuan bahwa kelas diliburkan.', 'A notice about a canceled class was posted on the bulletin board.'],
      },
      {
        context: ['Pengumuman di situs web', 'Website banner'],
        ja: '営業時間[えいぎょうじかん]の変更[へんこう]について、ホームページでお知[し]らせが出[で]ています。',
        translation: ['Pengumuman mengenai perubahan jam operasional telah dimuat di situs web.', 'An announcement about the change in business hours is posted on the website.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk お知[し]らせ.', 'Choose the right meaning for お知[し]らせ.'],
        'お知[し]らせ',
        [
          ['pengumuman; pemberitahuan', 'announcement; notice'],
          ['pendaftaran', 'registration'],
          ['pembatalan', 'cancellation'],
          ['alamat', 'address'],
        ],
        0,
        [
          ['Benar! お知[し]らせ berarti pengumuman atau pemberitahuan.', 'Correct! お知[し]らせ means announcement or notice.'],
          ['Pendaftaran adalah 申[もう]し込[こ]み.', 'Registration is 申[もう]し込[こ]み.'],
          ['Pembatalan adalah 中止[ちゅうし].', 'Cancellation is 中止[ちゅうし].'],
          ['Alamat adalah 住所[じゅうしょ].', 'Address is 住所[じゅうしょ].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi judul surat edaran dari pengurus apartemen berikut.', 'Complete this heading on an apartment management flyer.'],
        '「水道[すいどう]工事[こうじ]の（　）」という紙[かみ]がポストに入[はい]っていました。',
        [
          ['お知[し]らせ', 'お知[し]らせ'],
          ['住所[じゅうしょ]', '住所[じゅうしょ]'],
          ['氏名[しめい]', '氏名[しめい]'],
          ['定休日[ていきゅうび]', '定休日[ていきゅうび]'],
        ],
        0,
        [
          ['Tepat! 水道工事のお知らせ berarti pemberitahuan pekerjaan saluran air.', 'Correct! 水道工事のお知らせ means a notice of water pipe work.'],
          ['住所 berarti alamat.', '住所 means address.'],
          ['氏名 berarti nama lengkap.', '氏名 means full name.'],
          ['定休日 berarti hari tutup rutin.', '定休日 means regular closing day.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V762',
    meaning: ['panduan; informasi; memandu', 'guide; guidance; information'],
    usage: [
      'Menyebut informasi arah/acara maupun tindakan memandu tamu (町を案内する = memandu berkeliling kota; ご案内します = saya antar/pandu).',
      'Refers both to visitor information/brochures and guiding someone around (町を案内する = to show someone around town; ご案内します = let me guide you).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '町[まち]を案内[あんない]する', translation: ['memandu berkeliling kota', 'to show someone around town'] },
        { ja: '席[せき]へご案内[あんない]します', translation: ['saya antar ke tempat duduk Anda', 'let me show you to your seat'] },
      ],
      kanjiLinks: [
        { character: '案', meaning: ['rencana; panduan', 'plan; guide'] },
        { character: '内', meaning: ['bagian dalam', 'inside'] },
      ],
    },
    examples: [
      {
        context: ['Menyambut teman dari luar negeri', 'Welcoming a visiting friend'],
        ja: '週末[しゅうまつ]に、日本[にほん]へ来[き]た友達[ともだち]を浅草[あさくさ]に案内[あんない]しました。',
        translation: ['Akhir pekan ini saya memandu teman yang datang ke Jepang berkeliling Asakusa.', 'Over the weekend I showed my visiting friend around Asakusa.'],
      },
      {
        context: ['Di restoran', 'At a restaurant'],
        ja: 'お待[ま]たせしました。こちらのテーブルへご案内[あんない]いたします。',
        translation: ['Maaf telah menunggu. Mari saya antar ke meja sebelah sini.', 'Thank you for waiting. Right this way to your table.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 案内[あんない].', 'Choose the right meaning for 案内[あんない].'],
        '案内[あんない]',
        [
          ['panduan; memandu', 'guide; guidance'],
          ['perubahan', 'change'],
          ['konfirmasi', 'confirmation'],
          ['berkumpul', 'gathering'],
        ],
        0,
        [
          ['Benar! 案内[あんない] berarti panduan, informasi, atau memandu.', 'Correct! 案内[あんない] means guide or guidance.'],
          ['Perubahan adalah 変更[へんこう].', 'Change is 変更[へんこう].'],
          ['Konfirmasi adalah 確認[かくにん].', 'Confirmation is 確認[かくにん].'],
          ['Berkumpul adalah 集合[しゅうごう].', 'Gathering is 集合[しゅうごう].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang petunjuk lantai di mal.', 'Complete this sentence about a shopping mall floor directory.'],
        '一階[いっかい]の入口[いりぐち]に、お店[みせ]のフロア（　）があります。',
        [
          ['案内[あんない]', '案内[あんない]'],
          ['中止[ちゅうし]', '中止[ちゅうし]'],
          ['記入[きにゅう]', '記入[きにゅう]'],
          ['無料[むりょう]', '無料[むりょう]'],
        ],
        0,
        [
          ['Tepat! フロア案内 berarti papan panduan lantai.', 'Correct! フロア案内 means floor guide/directory.'],
          ['中止 berarti pembatalan.', '中止 means cancellation.'],
          ['記入 berarti pengisian formulir.', '記入 means filling in a form.'],
          ['無料 berarti gratis.', '無料 means free of charge.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V763',
    meaning: ['pusat informasi', 'information desk; tourist information center'],
    usage: [
      'Konter atau kantor tempat bertanya peta, jadwal wisata, dan petunjuk arah di stasiun besar, bandara, atau tempat wisata (観光案内所 = pusat informasi wisata).',
      'Counter or office for maps, travel help, and directions at major stations, airports, or sightseeing areas (観光案内所 = tourist information center).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '観光[かんこう]案内所[あんないじょ]', translation: ['pusat informasi wisata', 'tourist information center'] },
        { ja: '駅[えき]の案内所[あんないじょ]', translation: ['konter informasi stasiun', 'station information desk'] },
      ],
      kanjiLinks: [
        { character: '案', meaning: ['panduan', 'guide'] },
        { character: '内', meaning: ['dalam', 'inside'] },
        { character: '所', meaning: ['tempat', 'place'] },
      ],
    },
    examples: [
      {
        context: ['Tiba di Kyoto', 'Arriving in Kyoto'],
        ja: '駅[えき]の観光[かんこう]案内所[あんないじょ]で、無料[むりょう]の地図[ちず]をもらいました。',
        translation: ['Saya mengambil peta gratis di pusat informasi wisata stasiun.', 'I picked up a free map at the station tourist information center.'],
      },
      {
        context: ['Mencari bus', 'Looking for a bus stop'],
        ja: 'バス乗[の]り場[ば]が分[わ]からなかったので、案内所[あんないじょ]で聞[き]きました。',
        translation: ['Karena tidak tahu halte busnya, saya bertanya di pusat informasi.', 'I did not know where the bus stop was, so I asked at the information desk.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 案内所[あんないじょ].', 'Choose the right meaning for 案内所[あんないじょ].'],
        '案内所[あんないじょ]',
        [
          ['pusat informasi', 'information center'],
          ['tempat berkumpul', 'meeting place'],
          ['formulir pendaftaran', 'application form'],
          ['penanggung jawab', 'person in charge'],
        ],
        0,
        [
          ['Benar! 案内所[あんないじょ] berarti pusat atau konter informasi.', 'Correct! 案内所[あんないじょ] means information center/desk.'],
          ['Tempat berkumpul adalah 集合場所[しゅうごうばしょ].', 'Meeting place is 集合場所[しゅうごうばしょ].'],
          ['Formulir pendaftaran adalah 申込書[もうしこみしょ].', 'Application form is 申込書[もうしこみしょ].'],
          ['Penanggung jawab adalah 担当者[たんとうしゃ].', 'Person in charge is 担当者[たんとうしゃ].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi saran untuk wisatawan yang baru tiba di bandara.', 'Complete this tip for a traveler arriving at the airport.'],
        'ホテルへの行[い]き方[かた]が分[わ]からなければ、一階[いっかい]の（　）で聞[き]いてみてください。',
        [
          ['案内所[あんないじょ]', '案内所[あんないじょ]'],
          ['予定表[よていひょう]', '予定表[よていひょう]'],
          ['日付[ひづけ]', '日付[ひづけ]'],
          ['期間[きかん]', '期間[きかん]'],
        ],
        0,
        [
          ['Tepat! Di bandara kita bertanya rute di 案内所 (konter informasi).', 'Correct! At an airport, you ask directions at the 案内所 (information desk).'],
          ['予定表 berarti tabel jadwal.', '予定表 means schedule table.'],
          ['日付 berarti tanggal.', '日付 means date.'],
          ['期間 berarti rentang waktu/periode.', '期間 means period/time frame.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V764',
    meaning: ['tempat; lokasi', 'place; location; spot'],
    usage: [
      'Menyebut lokasi atau tempat berlangsungnya acara, tempat duduk, maupun area tertentu (静かな場所 = tempat tenang; 待ち合わせの場所 = tempat janjian).',
      'Refers to a location, venue, spot, or space (静かな場所 = a quiet place; 待ち合わせの場所 = meeting spot).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '静[しず]かな場所[ばしょ]', translation: ['tempat yang tenang', 'a quiet place'] },
        { ja: '場所[ばしょ]を確認[かくにん]する', translation: ['memastikan lokasi', 'to check the location'] },
      ],
      kanjiLinks: [
        { character: '場', meaning: ['area; lapangan', 'place; ground'] },
        { character: '所', meaning: ['tempat', 'place'] },
      ],
    },
    examples: [
      {
        context: ['Mengirim detail acara', 'Sending event details'],
        ja: '明日[あした]のパーティーの場所[ばしょ]と時間[じかん]をメールで送[おく]りました。',
        translation: ['Saya sudah mengirim lokasi dan waktu pesta besok lewat email.', 'I emailed the location and time of tomorrow’s party.'],
      },
      {
        context: ['Mencari tempat duduk', 'Finding a spot'],
        ja: '駅[えき]の近[ちか]くで、勉強[べんきょう]しやすい場所[ばしょ]を探[さが]しています。',
        translation: ['Saya sedang mencari tempat yang nyaman untuk belajar di dekat stasiun.', 'I am looking for a good place to study near the station.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 場所[ばしょ].', 'Choose the right meaning for 場所[ばしょ].'],
        '場所[ばしょ]',
        [
          ['tempat; lokasi', 'place; location'],
          ['alamat', 'address'],
          ['nomor', 'number'],
          ['waktu', 'time'],
        ],
        0,
        [
          ['Benar! 場所[ばしょ] berarti tempat atau lokasi.', 'Correct! 場所[ばしょ] means place or location.'],
          ['Alamat adalah 住所[じゅうしょ].', 'Address is 住所[じゅうしょ].'],
          ['Nomor adalah 番号[ばんごう].', 'Number is 番号[ばんごう].'],
          ['Waktu adalah 時間[じかん].', 'Time is 時間[じかん].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang melihat peta sebelum berangkat.', 'Complete this sentence about checking a map before leaving.'],
        '道[みち]に迷[まよ]わないように、先[さき]にスマホで店の（　）を調[しら]べました。',
        [
          ['場所[ばしょ]', '場所[ばしょ]'],
          ['氏名[しめい]', '氏名[しめい]'],
          ['無料[むりょう]', '無料[むりょう]'],
          ['参加[さんか]', '参加[さんか]'],
        ],
        0,
        [
          ['Tepat! 店の場所を調べる berarti mencari tahu lokasi toko.', 'Correct! 店の場所を調べる means to look up the shop’s location.'],
          ['氏名 berarti nama lengkap.', '氏名 means full name.'],
          ['無料 berarti gratis.', '無料 means free of charge.'],
          ['参加 berarti keikutsertaan.', '参加 means participation.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V765',
    meaning: ['alamat', 'address'],
    usage: [
      'Alamat tempat tinggal atau kantor yang ditulis pada formulir, kartu pos, dan pengiriman paket (住所を書く = menulis alamat).',
      'Residential or office address written on forms, postcards, and deliveries (住所を書く = to write one’s address).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '住所[じゅうしょ]を記入[きにゅう]する', translation: ['mengisi alamat', 'to fill in one’s address'] },
        { ja: '新[あたら]しい住所[じゅうしょ]', translation: ['alamat baru', 'new address'] },
      ],
      kanjiLinks: [
        { character: '住', meaning: ['tinggal', 'live; reside'] },
        { character: '所', meaning: ['tempat', 'place'] },
      ],
    },
    examples: [
      {
        context: ['Mengisi formulir', 'Filling out a form'],
        ja: 'この申込書[もうしこみしょ]に、お名前[なまえ]とご住所[じゅうしょ]を書[か]いてください。',
        translation: ['Silakan tulis nama dan alamat Anda pada formulir pendaftaran ini.', 'Please write your name and address on this application form.'],
      },
      {
        context: ['Setelah pindah rumah', 'After moving'],
        ja: '来月[らいげつ]引[ひ]っ越[こ]すので、区役所[くやくしょ]で住所[じゅうしょ]を変更[へんこう]します。',
        translation: ['Karena bulan depan pindah rumah, saya akan mengubah alamat di kantor distrik.', 'I am moving next month, so I will update my address at the ward office.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 住所[じゅうしょ].', 'Choose the right meaning for 住所[じゅうしょ].'],
        '住所[じゅうしょ]',
        [
          ['alamat', 'address'],
          ['nama lengkap', 'full name'],
          ['nomor telepon', 'phone number'],
          ['tanggal', 'date'],
        ],
        0,
        [
          ['Benar! 住所[じゅうしょ] berarti alamat.', 'Correct! 住所[じゅうしょ] means address.'],
          ['Nama lengkap adalah 氏名[しめい].', 'Full name is 氏名[しめい].'],
          ['Nomor telepon adalah 電話番号[でんわばんごう].', 'Phone number is 電話番号[でんわばんごう].'],
          ['Tanggal adalah 日付[ひづけ].', 'Date is 日付[ひづけ].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat saat mengirim paket dari konbini.', 'Complete this sentence when shipping a parcel from a convenience store.'],
        '荷物[にもつ]を送[おく]る伝票[でんぴょう]に、友達[ともだち]の（　）を正[ただ]しく書[か]きました。',
        [
          ['住所[じゅうしょ]', '住所[じゅうしょ]'],
          ['営業時間[えいぎょうじかん]', '営業時間[えいぎょうじかん]'],
          ['定休日[ていきゅうび]', '定休日[ていきゅうび]'],
          ['中止[ちゅうし]', '中止[ちゅうし]'],
        ],
        0,
        [
          ['Benar! Pada resi pengiriman ditulis 住所 (alamat) penerima.', 'Correct! On a shipping slip you write the recipient’s 住所 (address).'],
          ['営業時間 berarti jam operasional.', '営業時間 means business hours.'],
          ['定休日 berarti hari tutup rutin.', '定休日 means regular closing day.'],
          ['中止 berarti pembatalan.', '中止 means cancellation.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V766',
    meaning: ['nomor', 'number'],
    usage: [
      'Menyebut nomor antrean, nomor kamar, nomor telepon, atau nomor peserta (番号を呼ぶ = memanggil nomor).',
      'Refers to queue numbers, room numbers, phone numbers, or ID numbers (番号を呼ぶ = to call out a number).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '番号[ばんごう]を呼[よ]ぶ', translation: ['memanggil nomor', 'to call a number'] },
        { ja: '部屋[へや]の番号[ばんごう]', translation: ['nomor kamar', 'room number'] },
      ],
      kanjiLinks: [
        { character: '番', meaning: ['urutan; giliran', 'number; turn'] },
        { character: '号', meaning: ['nomor; kode', 'number; sign'] },
      ],
    },
    examples: [
      {
        context: ['Di loket bank', 'At a bank counter'],
        ja: 'カードを取[と]って、番号[ばんごう]が呼[よ]ばれるまでこちらでお待[ま]ちください。',
        translation: ['Ambil kartu antrean lalu tunggu di sini sampai nomor Anda dipanggil.', 'Please take a ticket and wait here until your number is called.'],
      },
      {
        context: ['Check-in hotel', 'Hotel check-in'],
        ja: 'お部屋[へや]の番号[ばんごう]は五階[ごかい]の504番[ごひゃくよんばん]でございます。',
        translation: ['Nomor kamar Anda adalah 504 di lantai lima.', 'Your room number is 504 on the fifth floor.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 番号[ばんごう].', 'Choose the right meaning for 番号[ばんごう].'],
        '番号[ばんごう]',
        [
          ['nomor', 'number'],
          ['tanggal', 'date'],
          ['waktu', 'time'],
          ['alamat', 'address'],
        ],
        0,
        [
          ['Benar! 番号[ばんごう] berarti nomor.', 'Correct! 番号[ばんごう] means number.'],
          ['Tanggal adalah 日付[ひづけ].', 'Date is 日付[ひづけ].'],
          ['Waktu adalah 時間[じかん].', 'Time is 時間[じかん].'],
          ['Alamat adalah 住所[じゅうしょ].', 'Address is 住所[じゅうしょ].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi pertanyaan saat mencari kursi di Shinkansen.', 'Complete this question when finding a seat on the Shinkansen.'],
        '切符[きっぷ]に書[か]いてある座席[ざせき]の（　）を確認[かくにん]しましょう。',
        [
          ['番号[ばんごう]', '番号[ばんごう]'],
          ['連絡[れんらく]', '連絡[れんらく]'],
          ['案内[あんない]', '案内[あんない]'],
          ['有料[ゆうりょう]', '有料[ゆうりょう]'],
        ],
        0,
        [
          ['Tepat! 座席の番号 berarti nomor kursi.', 'Correct! 座席の番号 means seat number.'],
          ['連絡 berarti kontak/komunikasi.', '連絡 means contact.'],
          ['案内 berarti panduan.', '案内 means guide.'],
          ['有料 berarti berbayar.', '有料 means fee-based.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V767',
    meaning: ['nomor telepon', 'phone number; telephone number'],
    usage: [
      'Gabungan 電話 (telepon) + 番号 (nomor). Di Jepang, angka 0 dalam nomor telepon sering dibaca ゼロ atau れい, dan tanda hubung "-" dibaca の (contoh: 090-1234-... → ゼロきゅうゼロ の ...).',
      'Compound of 電話 (telephone) + 番号 (number). In Japan, hyphens "-" in phone numbers are spoken as の.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '電話番号[でんわばんごう]を教[おし]える', translation: ['memberi tahu nomor telepon', 'to give one’s phone number'] },
        { ja: '携帯[けいたい]の電話番号[でんわばんごう]', translation: ['nomor ponsel', 'mobile phone number'] },
      ],
      kanjiLinks: [
        { character: '電', meaning: ['listrik', 'electricity'] },
        { character: '話', meaning: ['bicara', 'talk'] },
        { character: '番', meaning: ['nomor', 'number'] },
        { character: '号', meaning: ['kode nomor', 'number'] },
      ],
    },
    examples: [
      {
        context: ['Reservasi restoran', 'Restaurant booking'],
        ja: '予約[よやく]の確認[かくにん]のため、お電話番号[でんわばんごう]をお願[ねが]いします。',
        translation: ['Untuk konfirmasi reservasi, boleh saya minta nomor telepon Anda?', 'For booking confirmation, may I have your phone number, please?'],
      },
      {
        context: ['Mencatat kontak darurat', 'Emergency contact'],
        ja: 'いざというときのために、大使館[たいしかん]の電話番号[でんわばんごう]をメモしておきました。',
        translation: ['Untuk berjaga-jaga, saya mencatat nomor telepon kedutaan.', 'Just in case, I jotted down the embassy’s phone number.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 電話番号[でんわばんごう].', 'Choose the right meaning for 電話番号[でんわばんごう].'],
        '電話番号[でんわばんごう]',
        [
          ['nomor telepon', 'phone number'],
          ['alamat rumah', 'home address'],
          ['nama lengkap', 'full name'],
          ['jam operasional', 'business hours'],
        ],
        0,
        [
          ['Benar! 電話番号[でんわばんごう] berarti nomor telepon.', 'Correct! 電話番号[でんわばんごう] means phone number.'],
          ['Alamat adalah 住所[じゅうしょ].', 'Address is 住所[じゅうしょ].'],
          ['Nama lengkap adalah 氏名[しめい].', 'Full name is 氏名[しめい].'],
          ['Jam operasional adalah 営業時間[えいぎょうじかん].', 'Business hours are 営業時間[えいぎょうじかん].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kolom formulir keanggotaan perpustakaan berikut.', 'Complete this library membership form prompt.'],
        '本[ほん]が届[とど]いたらご連絡[れんらく]しますので、こちらに（　）をご記入[きにゅう]ください。',
        [
          ['電話番号[でんわばんごう]', '電話番号[でんわばんごう]'],
          ['集合場所[しゅうごうばしょ]', '集合場所[しゅうごうばしょ]'],
          ['定休日[ていきゅうび]', '定休日[ていきゅうび]'],
          ['案内所[あんないじょ]', '案内所[あんないじょ]'],
        ],
        0,
        [
          ['Tepat! Untuk dihubungi (ご連絡), kita mengisi 電話番号 (nomor telepon).', 'Correct! To be contacted (ご連絡), you fill in your 電話番号 (phone number).'],
          ['集合場所 berarti tempat berkumpul.', '集合場所 means meeting place.'],
          ['定休日 berarti hari tutup rutin.', '定休日 means regular closing day.'],
          ['案内所 berarti pusat informasi.', '案内所 means information center.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V768',
    meaning: ['waktu; durasi; jam', 'time; duration; hour'],
    usage: [
      'Menyebut waktu secara umum (時間がある = ada waktu; 時間がかかる = memakan waktu) maupun penggolong durasi jam (二時間 = dua jam).',
      'Refers to time in general (時間がある = to have time; 時間がかかる = to take time) and also acts as the counter for hours of duration (二時間 = two hours).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '時間[じかん]がかかる', translation: ['memakan waktu', 'to take time'] },
        { ja: '時間[じかん]に間[ま]に合[あ]う', translation: ['sempat / tepat waktu', 'to be on time'] },
      ],
      kanjiLinks: [
        { character: '時', meaning: ['waktu; pukul', 'time; hour'] },
        { character: '間', meaning: ['rentang; durasi', 'interval'] },
      ],
    },
    examples: [
      {
        context: ['Berangkat kerja', 'Commuting'],
        ja: '家[いえ]から会社[かいしゃ]まで、電車[でんしゃ]で四十分[よんじゅっぷん]ぐらい時間[じかん]がかかります。',
        translation: ['Dari rumah ke kantor memakan waktu sekitar 40 menit dengan kereta.', 'It takes about 40 minutes by train from my home to the office.'],
      },
      {
        context: ['Mengajak ngopi', 'Inviting for coffee'],
        ja: 'もし時間[じかん]があったら、少[すこ]しお茶[ちゃ]でも飲[の]みませんか。',
        translation: ['Kalau ada waktu, mau minum teh/kopi sebentar?', 'If you have time, would you like to grab a cup of tea?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 時間[じかん].', 'Choose the right meaning for 時間[じかん].'],
        '時間[じかん]',
        [
          ['waktu; durasi', 'time; duration'],
          ['tanggal', 'date'],
          ['tempat', 'place'],
          ['periode panjang', 'time frame'],
        ],
        0,
        [
          ['Benar! 時間[じかん] berarti waktu atau durasi.', 'Correct! 時間[じかん] means time or duration.'],
          ['Tanggal adalah 日付[ひづけ].', 'Date is 日付[ひづけ].'],
          ['Tempat adalah 場所[ばしょ].', 'Place is 場所[ばしょ].'],
          ['Rentang periode adalah 期間[きかん].', 'Period/time frame is 期間[きかん].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat saat terburu-buru menuju bandara.', 'Complete this sentence when rushing to the airport.'],
        '出発[しゅっぱつ]の（　）が近[ちか]づいていますから、急[いそ]ぎましょう。',
        [
          ['時間[じかん]', '時間[じかん]'],
          ['住所[じゅうしょ]', '住所[じゅうしょ]'],
          ['氏名[しめい]', '氏名[しめい]'],
          ['受付[うけつけ]', '受付[うけつけ]'],
        ],
        0,
        [
          ['Tepat! 出発の時間 berarti waktu keberangkatan.', 'Correct! 出発の時間 means departure time.'],
          ['住所 berarti alamat.', '住所 means address.'],
          ['氏名 berarti nama lengkap.', '氏名 means full name.'],
          ['受付 berarti loket penerimaan.', '受付 means reception desk.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V769',
    meaning: ['rentang waktu; periode; masa berlaku', 'period; term; time frame'],
    usage: [
      'Menyebut jangka waktu dari tanggal mulai sampai tanggal berakhir, seperti periode pendaftaran (申込期間), masa pameran (開催期間), atau masa berlaku tiket (有効期間).',
      'Refers to a span of time from start to finish, such as an application period (申込期間), event run (開催期間), or validity period (有効期間).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '申[もう]し込[こ]み期間[きかん]', translation: ['periode pendaftaran', 'application period'] },
        { ja: '滞在[たいざい]期間[きかん]', translation: ['masa tinggal', 'length of stay'] },
      ],
      nuance: [
        {
          compareTerm: '時間',
          compareReading: 'じかん',
          diff: [
            '時間 merujuk pada waktu jam/menit atau durasi umum; 期間 merujuk pada rentang tanggal/minggu/bulan yang punya batas awal dan akhir.',
            '時間 refers to clock time or general duration; 期間 refers to a bounded period of days, weeks, or months.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '期', meaning: ['masa; periode', 'term; period'] },
        { character: '間', meaning: ['rentang', 'interval'] },
      ],
    },
    examples: [
      {
        context: ['Poster pameran museum', 'Museum exhibition poster'],
        ja: 'この展示[てんじ]の開催[かいさい]期間[きかん]は、五月[ごがつ]一日[ついたち]から三十一日[さんじゅういちにち]までです。',
        translation: ['Periode pameran ini berlangsung dari 1 Mei sampai 31 Mei.', 'This exhibition runs from May 1 through May 31.'],
      },
      {
        context: ['Di imigrasi / formulir', 'Travel form'],
        ja: '日本[にほん]の滞在[たいざい]期間[きかん]は二週間[にしゅうかん]の予定[よてい]です。',
        translation: ['Masa tinggal saya di Jepang direncanakan selama dua minggu.', 'My planned length of stay in Japan is two weeks.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 期間[きかん].', 'Choose the right meaning for 期間[きかん].'],
        '期間[きかん]',
        [
          ['rentang waktu; periode', 'period; time frame'],
          ['tanggal', 'date'],
          ['jadwal harian', 'schedule table'],
          ['hari tutup rutin', 'regular closing day'],
        ],
        0,
        [
          ['Benar! 期間[きかん] berarti rentang waktu atau periode tertentu.', 'Correct! 期間[きかん] means period or time frame.'],
          ['Tanggal adalah 日付[ひづけ].', 'Date is 日付[ひづけ].'],
          ['Tabel jadwal adalah 予定表[よていひょう].', 'Schedule table is 予定表[よていひょう].'],
          ['Hari tutup rutin adalah 定休日[ていきゅうび].', 'Regular closing day is 定休日[ていきゅうび].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi pengumuman batas masa pendaftaran kursus.', 'Complete this notice about a course registration window.'],
        '登録[とうろく]（　）を過[す]ぎると、申[もう]し込[こ]みができなくなります。',
        [
          ['期間[きかん]', '期間[きかん]'],
          ['番号[ばんごう]', '番号[ばんごう]'],
          ['担当者[たんとうしゃ]', '担当者[たんとうしゃ]'],
          ['案内所[あんないじょ]', '案内所[あんないじょ]'],
        ],
        0,
        [
          ['Tepat! 登録期間を過ぎる berarti melewati periode pendaftaran.', 'Correct! 登録期間を過ぎる means passing the registration period.'],
          ['番号 berarti nomor.', '番号 means number.'],
          ['担当者 berarti penanggung jawab.', '担当者 means person in charge.'],
          ['案内所 berarti pusat informasi.', '案内所 means information center.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V770',
    meaning: ['tanggal', 'date'],
    usage: [
      'Menyebut tanggal kalender yang tertera pada dokumen, formulir, atau tiket (日付を書く = menulis tanggal; 日付を確認する = mengecek tanggal).',
      'A calendar date printed or written on documents, forms, or tickets (日付を書く = to write the date; 日付を確認する = to check the date).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '日付[ひづけ]を書[か]く', translation: ['menulis tanggal', 'to write the date'] },
        { ja: '日付[ひづけ]を確認[かくにん]する', translation: ['memastikan tanggalnya', 'to verify the date'] },
      ],
      kanjiLinks: [
        { character: '日', meaning: ['hari; tanggal', 'day; date'] },
        { character: '付', meaning: ['membubuhkan; menempel', 'attach; affix'] },
      ],
    },
    examples: [
      {
        context: ['Membeli tiket kereta', 'Buying a train ticket'],
        ja: '切符[きっぷ]を買[か]ったら、日付[ひづけ]と時間[じかん]に間違[まちが]いがないか確認[かくにん]しましょう。',
        translation: ['Setelah membeli tiket, periksa apakah tanggal dan waktunya sudah benar.', 'Once you buy a ticket, double-check that the date and time are correct.'],
      },
      {
        context: ['Menyerahkan dokumen', 'Submitting a document'],
        ja: '書類[しょるい]の右上[みぎうえ]に、今日[きょう]の日付[ひづけ]をご記入[きにゅう]ください。',
        translation: ['Silakan tulis tanggal hari ini di pojok kanan atas dokumen.', 'Please write today’s date in the top-right corner of the document.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 日付[ひづけ].', 'Choose the right meaning for 日付[ひづけ].'],
        '日付[ひづけ]',
        [
          ['tanggal', 'date'],
          ['alamat', 'address'],
          ['nomor telepon', 'phone number'],
          ['nama lengkap', 'full name'],
        ],
        0,
        [
          ['Benar! 日付[ひづけ] berarti tanggal.', 'Correct! 日付[ひづけ] means date.'],
          ['Alamat adalah 住所[じゅうしょ].', 'Address is 住所[じゅうしょ].'],
          ['Nomor telepon adalah 電話番号[でんわばんごう].', 'Phone number is 電話番号[でんわばんごう].'],
          ['Nama lengkap adalah 氏名[しめい].', 'Full name is 氏名[しめい].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi pengingat saat mengisi formulir pendaftaran.', 'Complete this reminder when submitting an application form.'],
        'お名前[なまえ]は書[か]いてありますが、一番上[いちばんうえ]の（　）が抜[ぬ]けていますよ。',
        [
          ['日付[ひづけ]', '日付[ひづけ]'],
          ['集合[しゅうごう]', '集合[しゅうごう]'],
          ['無料[むりょう]', '無料[むりょう]'],
          ['中止[ちゅうし]', '中止[ちゅうし]'],
        ],
        0,
        [
          ['Tepat! Bagian atas formulir biasanya memiliki kolom 日付 (tanggal).', 'Correct! The top of a form typically has a 日付 (date) field.'],
          ['集合 berarti berkumpul.', '集合 means gathering.'],
          ['無料 berarti gratis.', '無料 means free of charge.'],
          ['中止 berarti pembatalan.', '中止 means cancellation.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V771',
    meaning: ['tabel jadwal; daftar agenda', 'schedule; timetable; itinerary'],
    usage: [
      'Jadwal tertulis untuk acara, tur wisata, atau kegiatan kantor (旅行の予定表 = itinerary perjalanan).',
      'A written schedule or itinerary for events, tours, or office work (旅行の予定表 = travel itinerary).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '旅行[りょこう]の予定表[よていひょう]', translation: ['daftar jadwal perjalanan', 'travel itinerary'] },
        { ja: '予定表[よていひょう]を作[つく]る', translation: ['membuat tabel jadwal', 'to make a schedule'] },
      ],
      kanjiLinks: [
        { character: '予', meaning: ['sebelumnya', 'beforehand'] },
        { character: '定', meaning: ['menetapkan', 'decide; fix'] },
        { character: '表', meaning: ['tabel; daftar', 'table; chart'] },
      ],
    },
    examples: [
      {
        context: ['Persiapan wisata', 'Trip preparation'],
        ja: '三日間[みっかかん]の京都[きょうと]旅行[りょこう]の予定表[よていひょう]をみんなに配[くば]りました。',
        translation: ['Saya membagikan tabel jadwal wisata Kyoto tiga hari kepada semuanya.', 'I handed out the itinerary for our three-day Kyoto trip to everyone.'],
      },
      {
        context: ['Di papan kantor', 'At the office'],
        ja: '今月[こんげつ]の予定表[よていひょう]を見[み]ると、来週[らいしゅう]はとても忙[いそが]しそうです。',
        translation: ['Melihat daftar jadwal bulan ini, minggu depan kelihatannya sangat sibuk.', 'Looking at this month’s schedule, next week looks really busy.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 予定表[よていひょう].', 'Choose the right meaning for 予定表[よていひょう].'],
        '予定表[よていひょう]',
        [
          ['tabel jadwal; daftar agenda', 'schedule; itinerary'],
          ['formulir pendaftaran', 'application form'],
          ['pengumuman', 'announcement'],
          ['data wajib', 'required details'],
        ],
        0,
        [
          ['Benar! 予定表[よていひょう] berarti tabel jadwal atau itinerary.', 'Correct! 予定表[よていひょう] means schedule table or itinerary.'],
          ['Formulir pendaftaran adalah 申込書[もうしこみしょ].', 'Application form is 申込書[もうしこみしょ].'],
          ['Pengumuman adalah お知[し]らせ.', 'Announcement is お知[し]らせ.'],
          ['Data wajib adalah 必要事項[ひつようじこう].', 'Required details are 必要事項[ひつようじこう].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat panitia saat memulai acara orientasi.', 'Complete the organizer’s remark at the start of orientation.'],
        '今日[きょう]の一日[いちにち]の流[なが]れは、こちらの（　）をごらんください。',
        [
          ['予定表[よていひょう]', '予定表[よていひょう]'],
          ['電話番号[でんわばんごう]', '電話番号[でんわばんごう]'],
          ['住所[じゅうしょ]', '住所[じゅうしょ]'],
          ['定休日[ていきゅうび]', '定休日[ていきゅうび]'],
        ],
        0,
        [
          ['Tepat! Alur acara seharian tercantum di 予定表 (tabel jadwal).', 'Correct! The flow of the day’s events is listed on the 予定表 (schedule).'],
          ['電話番号 berarti nomor telepon.', '電話番号 means phone number.'],
          ['住所 berarti alamat.', '住所 means address.'],
          ['定休日 berarti hari tutup rutin.', '定休日 means regular closing day.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V772',
    meaning: ['berkumpul; kumpul bersama', 'gathering; assembly; meeting up'],
    usage: [
      'Menyebut aktivitas berkumpulnya rombongan tur, kelas, atau peserta acara pada waktu dan tempat tertentu (九時に集合する = berkumpul pukul 9; 集合時間 = jam kumpul).',
      'Refers to a group, tour, or class assembling at a designated time and place (九時に集合する = to gather at 9; 集合時間 = meeting time).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '九時[くじ]に集合[しゅうごう]する', translation: ['berkumpul pukul sembilan', 'to gather at nine o’clock'] },
        { ja: '集合[しゅうごう]時間[じかん]', translation: ['waktu berkumpul', 'meeting time'] },
      ],
      kanjiLinks: [
        { character: '集', meaning: ['berkumpul', 'gather'] },
        { character: '合', meaning: ['bergabung; cocok', 'join; fit'] },
      ],
    },
    examples: [
      {
        context: ['Pengumuman karyawisata', 'Field trip notice'],
        ja: '明日[あした]は朝[あさ]八時[はちじ]に駅[えき]の北口[きたぐち]に集合[しゅうごう]してください。',
        translation: ['Besok silakan berkumpul di pintu utara stasiun pukul delapan pagi.', 'Tomorrow please gather at the north exit of the station at 8 a.m.'],
      },
      {
        context: ['Mengecek waktu', 'Checking timing'],
        ja: '集合[しゅうごう]時間[じかん]の十分前[じゅっぷんまえ]には着[つ]くようにしましょう。',
        translation: ['Usahakan tiba sepuluh menit sebelum waktu berkumpul.', 'Let us aim to arrive ten minutes before the meeting time.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 集合[しゅうごう].', 'Choose the right meaning for 集合[しゅうごう].'],
        '集合[しゅうごう]',
        [
          ['berkumpul', 'gathering; assembly'],
          ['pendaftaran', 'registration'],
          ['perubahan', 'change'],
          ['konfirmasi', 'confirmation'],
        ],
        0,
        [
          ['Benar! 集合[しゅうごう] berarti berkumpul bersama.', 'Correct! 集合[しゅうごう] means gathering or assembly.'],
          ['Pendaftaran adalah 申[もう]し込[こ]み.', 'Registration is 申[もう]し込[こ]み.'],
          ['Perubahan adalah 変更[へんこう].', 'Change is 変更[へんこう].'],
          ['Konfirmasi adalah 確認[かくにん].', 'Confirmation is 確認[かくにん].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi instruksi pemandu wisata sebelum waktu bebas.', 'Complete the tour guide’s instruction before free time.'],
        '二時間[にじかん]後[ご]の三時[さんじ]に、またバスの前[まえ]に（　）しましょう。',
        [
          ['集合[しゅうごう]', '集合[しゅうごう]'],
          ['記入[きにゅう]', '記入[きにゅう]'],
          ['中止[ちゅうし]', '中止[ちゅうし]'],
          ['有料[ゆうりょう]', '有料[ゆうりょう]'],
        ],
        0,
        [
          ['Tepat! バスの前に集合しましょう berarti mari berkumpul lagi di depan bus.', 'Correct! バスの前に集合しましょう means let us gather in front of the bus again.'],
          ['記入 berarti mengisi formulir.', '記入 means filling in a form.'],
          ['中止 berarti pembatalan.', '中止 means cancellation.'],
          ['有料 berarti berbayar.', '有料 means fee-based.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V773',
    meaning: ['tempat berkumpul; titik kumpul', 'meeting place; assembly point'],
    usage: [
      'Gabungan 集合 (berkumpul) + 場所 (tempat). Dipakai baik untuk titik temu wisata/acara maupun titik kumpul evakuasi darurat.',
      'Compound of 集合 (gathering) + 場所 (place). Used both for tour/event meeting spots and emergency assembly points.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '集合場所[しゅうごうばしょ]を確認[かくにん]する', translation: ['memastikan tempat berkumpul', 'to confirm the meeting place'] },
        { ja: '集合場所[しゅうごうばしょ]に着[つ]く', translation: ['tiba di titik kumpul', 'to arrive at the meeting spot'] },
      ],
      kanjiLinks: [
        { character: '集', meaning: ['berkumpul', 'gather'] },
        { character: '合', meaning: ['bergabung', 'join'] },
        { character: '場', meaning: ['area', 'place'] },
        { character: '所', meaning: ['tempat', 'spot'] },
      ],
    },
    examples: [
      {
        context: ['Koordinasi rombongan', 'Group coordination'],
        ja: '集合場所[しゅうごうばしょ]は新宿駅[しんじゅくえき]の西口[にしぐち]の時計[とけい]の前[まえ]です。',
        translation: ['Tempat berkumpulnya di depan jam di pintu barat Stasiun Shinjuku.', 'The meeting place is in front of the clock at the west exit of Shinjuku Station.'],
      },
      {
        context: ['Perubahan mendadak', 'Last-minute update'],
        ja: '雨[あめ]なので、集合場所[しゅうごうばしょ]が公園[こうえん]から駅[えき]の中[なか]に変更[へんこう]されました。',
        translation: ['Karena hujan, tempat berkumpul diubah dari taman ke dalam stasiun.', 'Because of the rain, the meeting place was changed from the park to inside the station.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 集合場所[しゅうごうばしょ].', 'Choose the right meaning for 集合場所[しゅうごうばしょ].'],
        '集合場所[しゅうごうばしょ]',
        [
          ['tempat berkumpul', 'meeting place; assembly point'],
          ['pusat informasi', 'information center'],
          ['loket penerimaan', 'reception desk'],
          ['jam operasional', 'business hours'],
        ],
        0,
        [
          ['Benar! 集合場所[しゅうごうばしょ] berarti tempat berkumpul atau titik kumpul.', 'Correct! 集合場所[しゅうごうばしょ] means meeting place or assembly point.'],
          ['Pusat informasi adalah 案内所[あんないじょ].', 'Information center is 案内所[あんないじょ].'],
          ['Loket penerimaan adalah 受付[うけつけ].', 'Reception desk is 受付[うけつけ].'],
          ['Jam operasional adalah 営業時間[えいぎょうじかん].', 'Business hours are 営業時間[えいぎょうじかん].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi pesan teman yang sedang menuju titik temu.', 'Complete a message from a friend heading to the meeting point.'],
        '今[いま]電車[でんしゃ]に乗[の]りました。あと十分[じゅっぷん]で（　）に着[つ]きます。',
        [
          ['集合場所[しゅうごうばしょ]', '集合場所[しゅうごうばしょ]'],
          ['申込書[もうしこみしょ]', '申込書[もうしこみしょ]'],
          ['注意事項[ちゅういじこう]', '注意事項[ちゅういじこう]'],
          ['必要事項[ひつようじこう]', '必要事項[ひつようじこう]'],
        ],
        0,
        [
          ['Tepat! あと十分で集合場所に着きます berarti saya tiba di tempat berkumpul 10 menit lagi.', 'Correct! あと十分で集合場所に着きます means I will reach the meeting place in ten minutes.'],
          ['申込書 berarti formulir pendaftaran.', '申込書 means application form.'],
          ['注意事項 berarti hal yang perlu diperhatikan.', '注意事項 means precautions/notes.'],
          ['必要事項 berarti data wajib.', '必要事項 means required details.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V774',
    meaning: ['loket penerimaan; meja resepsionis', 'reception desk; front desk'],
    usage: [
      'Meja resepsionis atau loket pendaftaran di rumah sakit, gedung perkantoran, acara seminar, maupun museum (受付で名前を言う = menyebutkan nama di resepsionis).',
      'Reception desk or registration counter at hospitals, office buildings, seminars, or museums (受付で名前を言う = to give your name at reception).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '受付[うけつけ]で手続[てつづ]きをする', translation: ['mengurus pendaftaran di loket', 'to check in at the reception desk'] },
        { ja: '受付[うけつけ]時間[じかん]', translation: ['jam pelayanan loket', 'reception hours'] },
      ],
      kanjiLinks: [
        { character: '受', meaning: ['menerima', 'receive'] },
        { character: '付', meaning: ['menangani; melayani', 'attach; handle'] },
      ],
    },
    examples: [
      {
        context: ['Datang ke seminar', 'Arriving at a seminar'],
        ja: '会場[かいじょう]に着[つ]いたら、まず一階[いっかい]の受付[うけつけ]でお名前[なまえ]を言[い]ってください。',
        translation: ['Sesampainya di lokasi acara, sebutkan nama Anda dulu di meja resepsionis lantai 1.', 'When you arrive at the venue, please give your name at the first-floor reception desk first.'],
      },
      {
        context: ['Di klinik', 'At a clinic'],
        ja: '病院[びょういん]の受付[うけつけ]で保険証[ほけんしょう]と診察券[しんさつけん]を出[だ]しました。',
        translation: ['Saya menyerahkan kartu asuransi dan kartu pasien di loket penerimaan rumah sakit.', 'I showed my insurance card and patient card at the hospital reception desk.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 受付[うけつけ].', 'Choose the right meaning for 受付[うけつけ].'],
        '受付[うけつけ]',
        [
          ['loket penerimaan; resepsionis', 'reception desk'],
          ['penanggung jawab', 'person in charge'],
          ['jadwal acara', 'schedule table'],
          ['pembatalan', 'cancellation'],
        ],
        0,
        [
          ['Benar! 受付[うけつけ] berarti loket penerimaan atau meja resepsionis.', 'Correct! 受付[うけつけ] means reception desk.'],
          ['Penanggung jawab adalah 担当者[たんとうしゃ].', 'Person in charge is 担当者[たんとうしゃ].'],
          ['Jadwal acara adalah 予定表[よていひょう].', 'Schedule table is 予定表[よていひょう].'],
          ['Pembatalan adalah 中止[ちゅうし].', 'Cancellation is 中止[ちゅうし].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi petunjuk masuk ke gedung perusahaan berikut.', 'Complete this instruction for entering an office building.'],
        '入館証[にゅうかんしょう]は、入口[いりぐち]の（　）でお渡[わた]しします。',
        [
          ['受付[うけつけ]', '受付[うけつけ]'],
          ['期間[きかん]', '期間[きかん]'],
          ['日付[ひづけ]', '日付[ひづけ]'],
          ['無料[むりょう]', '無料[むりょう]'],
        ],
        0,
        [
          ['Tepat! Kartu tamu diberikan di 受付 (meja resepsionis).', 'Correct! Visitor passes are handed out at 受付 (reception).'],
          ['期間 berarti periode.', '期間 means period.'],
          ['日付 berarti tanggal.', '日付 means date.'],
          ['無料 berarti gratis.', '無料 means free of charge.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V775',
    meaning: ['penanggung jawab; staf pengampu', 'person in charge; representative'],
    usage: [
      'Menyebut petugas atau staf yang menangani suatu urusan, proyek, atau layanan (担当者に連絡する = menghubungi penanggung jawab).',
      'Refers to the staff member or representative responsible for a task, account, or service (担当者に連絡する = to contact the person in charge).',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: '担当者[たんとうしゃ]に連絡[れんらく]する', translation: ['menghubungi penanggung jawab', 'to contact the person in charge'] },
        { ja: '担当者[たんとうしゃ]の名前[なまえ]', translation: ['nama penanggung jawab', 'name of the person in charge'] },
      ],
      kanjiLinks: [
        { character: '担', meaning: ['memikul; mengemban', 'carry; bear'] },
        { character: '当', meaning: ['bertugas; tepat', 'be assigned; hit'] },
        { character: '者', meaning: ['orang', 'person'] },
      ],
    },
    examples: [
      {
        context: ['Menelepon kantor', 'Calling an office'],
        ja: '詳[くわ]しいことは、担当者[たんとうしゃ]から後[あと]ほどご連絡[れんらく]いたします。',
        translation: ['Untuk rinciannya, penanggung jawab kami akan segera menghubungi Anda.', 'The person in charge will contact you shortly with the details.'],
      },
      {
        context: ['Bertanya di acara', 'Asking at an event'],
        ja: 'もし問題[もんだい]があれば、近[ちか]くの担当者[たんとうしゃ]に声[こえ]をかけてください。',
        translation: ['Jika ada kendala, silakan panggil petugas penanggung jawab terdekat.', 'If there is any issue, please speak to a nearby staff member in charge.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 担当者[たんとうしゃ].', 'Choose the right meaning for 担当者[たんとうしゃ].'],
        '担当者[たんとうしゃ]',
        [
          ['penanggung jawab', 'person in charge'],
          ['loket penerimaan', 'reception desk'],
          ['pusat informasi', 'information center'],
          ['keikutsertaan', 'participation'],
        ],
        0,
        [
          ['Benar! 担当者[たんとうしゃ] berarti penanggung jawab atau staf yang menangani.', 'Correct! 担当者[たんとうしゃ] means person in charge.'],
          ['Loket penerimaan adalah 受付[うけつけ].', 'Reception desk is 受付[うけつけ].'],
          ['Pusat informasi adalah 案内所[あんないじょ].', 'Information center is 案内所[あんないじょ].'],
          ['Keikutsertaan adalah 参加[さんか].', 'Participation is 参加[さんか].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat resepsionis saat tamu datang berkunjung.', 'Complete the receptionist’s line when a visitor arrives.'],
        'ただいま（　）を呼[よ]んでまいりますので、少[すこ]しお待[ま]ちください。',
        [
          ['担当者[たんとうしゃ]', '担当者[たんとうしゃ]'],
          ['予定表[よていひょう]', '予定表[よていひょう]'],
          ['申込書[もうしこみしょ]', '申込書[もうしこみしょ]'],
          ['定休日[ていきゅうび]', '定休日[ていきゅうび]'],
        ],
        0,
        [
          ['Tepat! 担当者を呼んでまいります berarti saya akan memanggilkan penanggung jawabnya.', 'Correct! 担当者を呼んでまいります means I will go call the person in charge.'],
          ['予定表 berarti tabel jadwal.', '予定表 means schedule table.'],
          ['申込書 berarti formulir pendaftaran.', '申込書 means application form.'],
          ['定休日 berarti hari tutup rutin.', '定休日 means regular closing day.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V776',
    meaning: ['keikutsertaan; partisipasi', 'participation; attendance'],
    usage: [
      'Kata benda untuk keikutsertaan dalam acara, rapat, tur, atau lomba (参加費 = biaya partisipasi; 自由参加 = keikutsertaan bebas/sukarela).',
      'Noun for taking part in an event, meeting, tour, or contest (参加費 = participation fee; 自由参加 = optional attendance).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '参加[さんか]費[ひ]', translation: ['biaya keikutsertaan', 'participation fee'] },
        { ja: '参加[さんか]の申[もう]し込[こ]み', translation: ['pendaftaran keikutsertaan', 'event registration'] },
      ],
      kanjiLinks: [
        { character: '参', meaning: ['ikut hadir', 'attend; participate'] },
        { character: '加', meaning: ['menambah; bergabung', 'add; join'] },
      ],
    },
    examples: [
      {
        context: ['Brosur lokakarya', 'Workshop flyer'],
        ja: 'このイベントへの参加[さんか]は無料[むりょう]ですが、事前[じぜん]の予約[よやく]が必要[ひつよう]です。',
        translation: ['Keikutsertaan dalam acara ini gratis, tetapi perlu reservasi sebelumnya.', 'Participation in this event is free, though advance booking is required.'],
      },
      {
        context: ['Undangan pesta kantor', 'Office party invite'],
        ja: '新人[しんじん]歓迎会[かんげいかい]のご参加[さんか]をお待[ま]ちしております。',
        translation: ['Kami menantikan kehadiran Anda di acara penyambutan anggota baru.', 'We look forward to your participation in the welcome party.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 参加[さんか].', 'Choose the right meaning for 参加[さんか].'],
        '参加[さんか]',
        [
          ['keikutsertaan; partisipasi', 'participation'],
          ['pembatalan', 'cancellation'],
          ['perubahan', 'change'],
          ['pengisian', 'filling in'],
        ],
        0,
        [
          ['Benar! 参加[さんか] berarti keikutsertaan atau partisipasi.', 'Correct! 参加[さんか] means participation.'],
          ['Pembatalan adalah 中止[ちゅうし].', 'Cancellation is 中止[ちゅうし].'],
          ['Perubahan adalah 変更[へんこう].', 'Change is 変更[へんこう].'],
          ['Pengisian formulir adalah 記入[きにゅう].', 'Filling in a form is 記入[きにゅう].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat pada poster lomba jalan sehat berikut.', 'Complete this line on a community walkathon poster.'],
        'お子[こ]さまから大人[おとな]まで、だれでも（　）できます。',
        [
          ['参加[さんか]', '参加[さんか]'],
          ['住所[じゅうしょ]', '住所[じゅうしょ]'],
          ['日付[ひづけ]', '日付[ひづけ]'],
          ['番号[ばんごう]', '番号[ばんごう]'],
        ],
        0,
        [
          ['Tepat! だれでも参加できます berarti siapa saja boleh ikut berpartisipasi.', 'Correct! だれでも参加できます means anyone can participate.'],
          ['住所 berarti alamat.', '住所 means address.'],
          ['日付 berarti tanggal.', '日付 means date.'],
          ['番号 berarti nomor.', '番号 means number.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V777',
    meaning: ['ikut serta; berpartisipasi', 'to participate; to join'],
    usage: [
      'Kata kerja suru (golongan 3). Acara atau kegiatan yang diikuti SELALU ditandai partikel に (パーティーに参加する), bukan を.',
      'Suru verb (Group 3). The event or activity joined is ALWAYS marked with the particle に (パーティーに参加する), not を.',
    ],
    guide: {
      pos: 'verb-3',
      register: 'neutral',
      conjugations: { masu: '参加[さんか]します', te: '参加[さんか]して', nai: '参加[さんか]しない' },
      collocations: [
        { ja: 'イベントに参加[さんか]する', translation: ['ikut serta dalam acara', 'to participate in an event'] },
        { ja: '会議[かいぎ]に参加[さんか]する', translation: ['menghadiri rapat', 'to join a meeting'] },
      ],
      trap: {
        wrong: 'イベントを参加する',
        right: 'イベントに参加する',
        note: [
          'Gunakan partikel に (bukan を) untuk menandai acara yang diikuti dengan 参加する.',
          'Always use に (never を) to mark the event you join with 参加する.',
        ],
      },
      kanjiLinks: [
        { character: '参', meaning: ['ikut hadir', 'attend'] },
        { character: '加', meaning: ['bergabung', 'join'] },
      ],
    },
    examples: [
      {
        context: ['Acara kampus', 'Campus activity'],
        ja: '今度[こんど]の日曜日[にちようび]の国際[こくさい]交流会[こうりゅうかい]に参加[さんか]します。',
        translation: ['Minggu ini saya akan ikut serta dalam acara pertukaran internasional.', 'I will participate in the international exchange event this Sunday.'],
      },
      {
        context: ['Menanyakan teman', 'Asking a friend'],
        ja: '来週[らいしゅう]のバーベキュー、アリさんも参加[さんか]しますか。',
        translation: ['Ari, apakah kamu juga ikut barbeku minggu depan?', 'Ari, are you joining next week’s barbecue too?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 参加[さんか]する.', 'Choose the right meaning for 参加[さんか]する.'],
        '参加[さんか]する',
        [
          ['ikut serta; berpartisipasi', 'to participate; to join'],
          ['membatalkan', 'to cancel'],
          ['mengubah', 'to change'],
          ['mengisi formulir', 'to fill in a form'],
        ],
        0,
        [
          ['Benar! 参加[さんか]する berarti ikut serta atau berpartisipasi.', 'Correct! 参加[さんか]する means to participate or join.'],
          ['Membatalkan adalah 中止[ちゅうし]する.', 'To cancel is 中止[ちゅうし]する.'],
          ['Mengubah adalah 変更[へんこう]する.', 'To change is 変更[へんこう]する.'],
          ['Mengisi formulir adalah 記入[きにゅう]する.', 'To fill in a form is 記入[きにゅう]する.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih partikel yang tepat untuk pasangan 参加[さんか]する.', 'Choose the correct particle to use with 参加[さんか]する.'],
        '今年[ことし]はボランティア活動[かつどう]（　）参加[さんか]したいと思[おも]っています。',
        [
          ['に', 'に'],
          ['を', 'を'],
          ['から', 'から'],
          ['より', 'より'],
        ],
        0,
        [
          ['Tepat! 〈kegiatan〉に参加する selalu memakai partikel に.', 'Correct! 〈activity〉に参加する always takes the particle に.'],
          ['Jangan gunakan を sebelum 参加する.', 'Do not use を before 参加する.'],
          ['から berarti dari.', 'から means from.'],
          ['より berarti daripada.', 'より means than.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V778',
    meaning: ['pendaftaran; permohonan', 'application; registration'],
    usage: [
      'Kata benda dari kata kerja 申し込む (mendaftar/mengajukan permohonan). Umum pada 申し込みの締め切り (batas akhir pendaftaran) dan オンライン申し込み (pendaftaran daring).',
      'Noun from the verb 申し込む (to apply/register). Common in 申し込みの締め切り (application deadline) and オンライン申し込み (online registration).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '申[もう]し込[こ]みの締[し]め切[き]り', translation: ['batas akhir pendaftaran', 'application deadline'] },
        { ja: '申[もう]し込[こ]みをする', translation: ['melakukan pendaftaran', 'to submit an application'] },
      ],
      kanjiLinks: [
        { character: '申', meaning: ['mengajukan; menyampaikan', 'state; apply'] },
        { character: '込', meaning: ['memasukkan', 'put into'] },
      ],
    },
    examples: [
      {
        context: ['Mendaftar ujian', 'Exam registration'],
        ja: 'JLPTの申[もう]し込[こ]みはインターネットからできます。',
        translation: ['Pendaftaran JLPT bisa dilakukan melalui internet.', 'JLPT registration can be completed online.'],
      },
      {
        context: ['Batas waktu', 'Deadline notice'],
        ja: 'ツアーの申[もう]し込[こ]みは、今週[こんしゅう]の金曜日[きんようび]までです。',
        translation: ['Pendaftaran tur dibuka sampai hari Jumat minggu ini.', 'Registration for the tour is open until this Friday.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 申[もう]し込[こ]み.', 'Choose the right meaning for 申[もう]し込[こ]み.'],
        '申[もう]し込[こ]み',
        [
          ['pendaftaran; permohonan', 'application; registration'],
          ['pengumuman', 'announcement'],
          ['pembatalan', 'cancellation'],
          ['konfirmasi', 'confirmation'],
        ],
        0,
        [
          ['Benar! 申[もう]し込[こ]み berarti pendaftaran atau permohonan.', 'Correct! 申[もう]し込[こ]み means application or registration.'],
          ['Pengumuman adalah お知[し]らせ.', 'Announcement is お知[し]らせ.'],
          ['Pembatalan adalah 中止[ちゅうし].', 'Cancellation is 中止[ちゅうし].'],
          ['Konfirmasi adalah 確認[かくにん].', 'Confirmation is 確認[かくにん].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi pengumuman kelas bahasa Jepang balai kota berikut.', 'Complete this city-hall Japanese class announcement.'],
        '定員[ていいん]は二十名[にじゅうめい]ですので、早[はや]めに（　）を済[す]ませてください。',
        [
          ['申[もう]し込[こ]み', '申[もう]し込[こ]み'],
          ['定休日[ていきゅうび]', '定休日[ていきゅうび]'],
          ['営業時間[えいぎょうじかん]', '営業時間[えいぎょうじかん]'],
          ['案内所[あんないじょ]', '案内所[あんないじょ]'],
        ],
        0,
        [
          ['Tepat! 早めに申し込みを済ませる berarti segera menyelesaikan pendaftaran.', 'Correct! 早めに申し込みを済ませる means to finish registering early.'],
          ['定休日 berarti hari tutup rutin.', '定休日 means regular closing day.'],
          ['営業時間 berarti jam operasional.', '営業時間 means business hours.'],
          ['案内所 berarti pusat informasi.', '案内所 means information center.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V779',
    meaning: ['formulir pendaftaran', 'application form'],
    usage: [
      'Lembar formulir resmi untuk mendaftar kursus, keanggotaan, kartu, atau acara (申込書に記入する = mengisi formulir pendaftaran). Akhiran 書 (しょ) menandakan dokumen tertulis.',
      'An official paper or digital form for applying to a course, membership, or event (申込書に記入する = to fill out an application form). The suffix 書 (しょ) marks a written document.',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: '申込書[もうしこみしょ]に記入[きにゅう]する', translation: ['mengisi formulir pendaftaran', 'to fill out an application form'] },
        { ja: '申込書[もうしこみしょ]を出[だ]す', translation: ['menyerahkan formulir pendaftaran', 'to submit an application form'] },
      ],
      kanjiLinks: [
        { character: '申', meaning: ['mengajukan', 'apply'] },
        { character: '込', meaning: ['memasukkan', 'put into'] },
        { character: '書', meaning: ['dokumen tertulis', 'document'] },
      ],
    },
    examples: [
      {
        context: ['Mendaftar gym', 'Joining a gym'],
        ja: '受付[うけつけ]で申込書[もうしこみしょ]をもらって、必要事項[ひつようじこう]を記入[きにゅう]しました。',
        translation: ['Saya mengambil formulir pendaftaran di resepsionis lalu mengisi data wajibnya.', 'I received an application form at reception and filled in the required details.'],
      },
      {
        context: ['Di loket layanan', 'At a service counter'],
        ja: 'こちらの申込書[もうしこみしょ]は、郵送[ゆうそう]でも受付[うけつけ]でも提出[ていしゅつ]できます。',
        translation: ['Formulir pendaftaran ini dapat diserahkan lewat pos maupun langsung di loket.', 'This application form can be submitted either by mail or at the counter.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 申込書[もうしこみしょ].', 'Choose the right meaning for 申込書[もうしこみしょ].'],
        '申込書[もうしこみしょ]',
        [
          ['formulir pendaftaran', 'application form'],
          ['tabel jadwal', 'schedule table'],
          ['pengumuman', 'announcement'],
          ['pusat informasi', 'information center'],
        ],
        0,
        [
          ['Benar! 申込書[もうしこみしょ] berarti formulir pendaftaran.', 'Correct! 申込書[もうしこみしょ] means application form.'],
          ['Tabel jadwal adalah 予定表[よていひょう].', 'Schedule table is 予定表[よていひょう].'],
          ['Pengumuman adalah お知[し]らせ.', 'Announcement is お知[し]らせ.'],
          ['Pusat informasi adalah 案内所[あんないじょ].', 'Information center is 案内所[あんないじょ].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi petunjuk pendaftaran kartu perpustakaan berikut.', 'Complete this library card sign-up instruction.'],
        'カードを作[つく]るには、まずこの（　）に氏名[しめい]と住所[じゅうしょ]を書[か]いてください。',
        [
          ['申込書[もうしこみしょ]', '申込書[もうしこみしょ]'],
          ['集合場所[しゅうごうばしょ]', '集合場所[しゅうごうばしょ]'],
          ['担当者[たんとうしゃ]', '担当者[たんとうしゃ]'],
          ['営業時間[えいぎょうじかん]', '営業時間[えいぎょうじかん]'],
        ],
        0,
        [
          ['Tepat! Nama dan alamat ditulis pada 申込書 (formulir pendaftaran).', 'Correct! You write your name and address on the 申込書 (application form).'],
          ['集合場所 berarti tempat berkumpul.', '集合場所 means meeting place.'],
          ['担当者 berarti penanggung jawab.', '担当者 means person in charge.'],
          ['営業時間 berarti jam operasional.', '営業時間 means business hours.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V780',
    meaning: ['nama lengkap (marga & nama depan)', 'full name'],
    usage: [
      'Istilah resmi yang hampir selalu muncul pada kolom formulir di Jepang (氏 = nama marga/keluarga + 名 = nama depan). Di percakapan sehari-hari digunakan 名前 / お名前.',
      'Formal term appearing on almost every Japanese form (氏 = family name + 名 = given name). In everyday speech, 名前 / お名前 is used instead.',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: '氏名[しめい]を記入[きにゅう]する', translation: ['mengisi nama lengkap', 'to fill in one’s full name'] },
        { ja: '氏名[しめい]と住所[じゅうしょ]', translation: ['nama lengkap dan alamat', 'full name and address'] },
      ],
      nuance: [
        {
          compareTerm: '名前',
          compareReading: 'なまえ',
          diff: [
            '氏名 dipakai dalam tulisan resmi dan kolom formulir (marga + nama depan); 名前 dipakai dalam percakapan sehari-hari.',
            '氏名 is formal and appears on printed forms (surname + given name); 名前 is used in everyday conversation.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '氏', meaning: ['marga; nama keluarga', 'surname; clan'] },
        { character: '名', meaning: ['nama', 'name'] },
      ],
    },
    examples: [
      {
        context: ['Lembar ujian', 'Exam answer sheet'],
        ja: 'テストが始[はじ]まる前[まえ]に、用紙[ようし]の上[うえ]に氏名[しめい]と番号[ばんごう]を書[か]いてください。',
        translation: ['Sebelum tes dimulai, tulis nama lengkap dan nomor peserta di bagian atas lembar.', 'Before the test starts, write your full name and number at the top of the sheet.'],
      },
      {
        context: ['Mengisi formulir bank', 'Bank form'],
        ja: '氏名[しめい]の上[うえ]に、カタカナでふりがなも記入[きにゅう]してください。',
        translation: ['Di atas nama lengkap, silakan tulis juga cara bacanya dengan katakana.', 'Please also write the reading in katakana above your full name.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 氏名[しめい].', 'Choose the right meaning for 氏名[しめい].'],
        '氏名[しめい]',
        [
          ['nama lengkap', 'full name'],
          ['alamat', 'address'],
          ['nomor telepon', 'phone number'],
          ['tanggal lahir', 'date of birth'],
        ],
        0,
        [
          ['Benar! 氏名[しめい] berarti nama lengkap (istilah resmi di formulir).', 'Correct! 氏名[しめい] means full name (formal).'],
          ['Alamat adalah 住所[じゅうしょ].', 'Address is 住所[じゅうしょ].'],
          ['Nomor telepon adalah 電話番号[でんわばんごう].', 'Phone number is 電話番号[でんわばんごう].'],
          ['Tanggal lahir adalah 生年月日[せいねんがっぴ].', 'Date of birth is 生年月日[せいねんがっぴ].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kolom wajib di formulir hotel Jepang.', 'Complete this required field on a Japanese hotel check-in card.'],
        'チェックインカードに、（　）・ご住所[じゅうしょ]・お電話番号[でんわばんごう]をご記入[きにゅう]ください。',
        [
          ['氏名[しめい]', '氏名[しめい]'],
          ['無料[むりょう]', '無料[むりょう]'],
          ['中止[ちゅうし]', '中止[ちゅうし]'],
          ['集合[しゅうごう]', '集合[しゅうごう]'],
        ],
        0,
        [
          ['Tepat! 氏名・住所・電話番号 adalah tiga data dasar pada kartu check-in.', 'Correct! 氏名 (full name), address, and phone number are the standard check-in trio.'],
          ['無料 berarti gratis.', '無料 means free of charge.'],
          ['中止 berarti pembatalan.', '中止 means cancellation.'],
          ['集合 berarti berkumpul.', '集合 means gathering.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V781',
    meaning: ['pengisian (formulir/data)', 'filling in (a form); entry'],
    usage: [
      'Kata benda resmi untuk menuliskan data pada kolom formulir, kuesioner, atau dokumen (記入例 = contoh pengisian; 記入漏れ = ada kolom yang terlewat diisi).',
      'Formal noun for writing information into a form, survey, or official document (記入例 = sample filled-in form; 記入漏れ = missing entry).',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: '記入[きにゅう]例[れい]', translation: ['contoh cara pengisian', 'example of how to fill in'] },
        { ja: '必要事項[ひつようじこう]の記入[きにゅう]', translation: ['pengisian data wajib', 'filling in required details'] },
      ],
      kanjiLinks: [
        { character: '記', meaning: ['mencatat; menulis', 'record; write down'] },
        { character: '入', meaning: ['memasukkan', 'enter; put in'] },
      ],
    },
    examples: [
      {
        context: ['Di balai kota', 'At city hall'],
        ja: '書[か]き方[かた]が分[わ]からないときは、机[つくえ]の上[うえ]の記入[きにゅう]例[れい]を見[み]てください。',
        translation: ['Kalau tidak tahu cara menulisnya, lihatlah contoh pengisian di atas meja.', 'If you are unsure how to fill it out, look at the sample entry on the desk.'],
      },
      {
        context: ['Mengecek formulir', 'Checking a form'],
        ja: '書類[しょるい]の記入[きにゅう]が終[お]わりましたら、二番[にばん]窓口[まどぐち]へお出[だ]しください。',
        translation: ['Jika pengisian dokumen sudah selesai, silakan serahkan ke loket nomor dua.', 'Once you finish filling out the form, please hand it in at window number two.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 記入[きにゅう].', 'Choose the right meaning for 記入[きにゅう].'],
        '記入[きにゅう]',
        [
          ['pengisian (formulir/data)', 'filling in (a form); entry'],
          ['konfirmasi', 'confirmation'],
          ['perubahan', 'change'],
          ['pembatalan', 'cancellation'],
        ],
        0,
        [
          ['Benar! 記入[きにゅう] berarti pengisian data pada formulir atau dokumen.', 'Correct! 記入[きにゅう] means filling in a form or entry.'],
          ['Konfirmasi adalah 確認[かくにん].', 'Confirmation is 確認[かくにん].'],
          ['Perubahan adalah 変更[へんこう].', 'Change is 変更[へんこう].'],
          ['Pembatalan adalah 中止[ちゅうし].', 'Cancellation is 中止[ちゅうし].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi peringatan agar tidak ada kolom formulir yang kosong.', 'Complete this reminder not to leave any form field blank.'],
        '出[だ]す前[まえ]に、（　）の忘[わす]れがないかもう一度[いちど]見[み]てください。',
        [
          ['記入[きにゅう]', '記入[きにゅう]'],
          ['案内所[あんないじょ]', '案内所[あんないじょ]'],
          ['定休日[ていきゅうび]', '定休日[ていきゅうび]'],
          ['集合場所[しゅうごうばしょ]', '集合場所[しゅうごうばしょ]'],
        ],
        0,
        [
          ['Tepat! 記入の忘れ berarti ada bagian yang lupa diisi.', 'Correct! 記入の忘れ means forgetting to fill something in.'],
          ['案内所 berarti pusat informasi.', '案内所 means information center.'],
          ['定休日 berarti hari tutup rutin.', '定休日 means regular closing day.'],
          ['集合場所 berarti tempat berkumpul.', '集合場所 means meeting place.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V782',
    meaning: ['mengisi (formulir); menuliskan data', 'to fill in (a form); to write down'],
    usage: [
      'Kata kerja suru (golongan 3). Formulir atau kolomnya ditandai に, sedangkan data yang ditulis ditandai を (申込書に名前を記入する).',
      'Suru verb (Group 3). The form or box takes に, and the information written takes を (申込書に名前を記入する).',
    ],
    guide: {
      pos: 'verb-3',
      register: 'formal',
      conjugations: { masu: '記入[きにゅう]します', te: '記入[きにゅう]して', nai: '記入[きにゅう]しない' },
      collocations: [
        { ja: '氏名[しめい]を記入[きにゅう]する', translation: ['menuliskan nama lengkap', 'to fill in one’s full name'] },
        { ja: '用紙[ようし]に記入[きにゅう]する', translation: ['mengisi pada lembar formulir', 'to fill in the sheet'] },
      ],
      kanjiLinks: [
        { character: '記', meaning: ['mencatat', 'write down'] },
        { character: '入', meaning: ['memasukkan', 'enter'] },
      ],
    },
    examples: [
      {
        context: ['Di pesawat menuju Jepang', 'On a flight to Japan'],
        ja: '着陸[ちゃくりく]する前[まえ]に、入国[にゅうこく]カードに必要事項[ひつようじこう]を記入[きにゅう]しました。',
        translation: ['Sebelum mendarat, saya mengisi data wajib di kartu kedatangan.', 'Before landing, I filled in the required details on the arrival card.'],
      },
      {
        context: ['Mengisi kuesioner', 'Completing a survey'],
        ja: 'アンケートにご意見[いけん]を記入[きにゅう]していただけますか。',
        translation: ['Bisakah Anda menuliskan pendapat Anda di kuesioner ini?', 'Could you please write your feedback on the survey?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 記入[きにゅう]する.', 'Choose the right meaning for 記入[きにゅう]する.'],
        '記入[きにゅう]する',
        [
          ['mengisi (formulir)', 'to fill in (a form)'],
          ['menghubungi', 'to contact'],
          ['membatalkan', 'to cancel'],
          ['memeriksa', 'to check'],
        ],
        0,
        [
          ['Benar! 記入[きにゅう]する berarti mengisi data pada formulir.', 'Correct! 記入[きにゅう]する means to fill in a form.'],
          ['Menghubungi adalah 連絡[れんらく]する.', 'To contact is 連絡[れんらく]する.'],
          ['Membatalkan adalah 中止[ちゅうし]する.', 'To cancel is 中止[ちゅうし]する.'],
          ['Memeriksa adalah 確認[かくにん]する.', 'To check is 確認[かくにん]する.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi petunjuk di loket pos berikut.', 'Complete this instruction at the post office counter.'],
        '黒[くろ]いペンで、こちらにお名前[なまえ]とご住所[じゅうしょ]を（　）。',
        [
          ['記入[きにゅう]してください', '記入[きにゅう]してください'],
          ['中止[ちゅうし]してください', '中止[ちゅうし]してください'],
          ['参加[さんか]してください', '参加[さんか]してください'],
          ['閉[しま]ってください', '閉[しま]ってください'],
        ],
        0,
        [
          ['Tepat! 名前と住所を記入してください berarti silakan isi nama dan alamat Anda.', 'Correct! 名前と住所を記入してください means please fill in your name and address.'],
          ['中止する berarti membatalkan.', '中止する means to cancel.'],
          ['参加する berarti ikut serta.', '参加する means to participate.'],
          ['閉まる adalah kata kerja intransitif (tertutup).', '閉まる is intransitive (to close by itself).'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V783',
    meaning: ['konfirmasi; pemeriksaan ulang', 'confirmation; verification; check'],
    usage: [
      'Tindakan mengecek kembali agar tidak keliru (確認のため = demi kepastian; 予約の確認 = konfirmasi reservasi).',
      'Double-checking to be sure everything is accurate (確認のため = to be sure; 予約の確認 = booking confirmation).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '確認[かくにん]のため', translation: ['demi konfirmasi / kepastian', 'for confirmation / to be sure'] },
        { ja: '予約[よやく]の確認[かくにん]', translation: ['konfirmasi reservasi', 'reservation confirmation'] },
      ],
      kanjiLinks: [
        { character: '確', meaning: ['pasti; yakin', 'certain; sure'] },
        { character: '認', meaning: ['mengakui; memeriksa', 'recognize; verify'] },
      ],
    },
    examples: [
      {
        context: ['Mengecek email', 'Checking email'],
        ja: 'ホテルから予約[よやく]の確認[かくにん]メールが届[とど]きました。',
        translation: ['Email konfirmasi reservasi dari hotel sudah masuk.', 'A reservation confirmation email arrived from the hotel.'],
      },
      {
        context: ['Sebelum presentasi', 'Before a presentation'],
        ja: '念[ねん]のため、資料[しりょう]の数字[すうじ]の確認[かくにん]をお願[ねが]いします。',
        translation: ['Untuk berjaga-jaga, mohon periksa kembali angka-angka pada materi.', 'Just to be safe, please double-check the figures in the handout.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 確認[かくにん].', 'Choose the right meaning for 確認[かくにん].'],
        '確認[かくにん]',
        [
          ['konfirmasi; pemeriksaan', 'confirmation; check'],
          ['kontak; komunikasi', 'contact'],
          ['perubahan', 'change'],
          ['pengisian', 'entry'],
        ],
        0,
        [
          ['Benar! 確認[かくにん] berarti konfirmasi atau pemeriksaan ulang.', 'Correct! 確認[かくにん] means confirmation or check.'],
          ['Kontak adalah 連絡[れんらく].', 'Contact is 連絡[れんらく].'],
          ['Perubahan adalah 変更[へんこう].', 'Change is 変更[へんこう].'],
          ['Pengisian adalah 記入[きにゅう].', 'Entry is 記入[きにゅう].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat staf loket saat mengecek paspor tamu.', 'Complete this line from a counter clerk verifying an ID.'],
        'ご本人[ほんにん]の（　）のため、パスポートを見[み]せていただけますか。',
        [
          ['確認[かくにん]', '確認[かくにん]'],
          ['中止[ちゅうし]', '中止[ちゅうし]'],
          ['有料[ゆうりょう]', '有料[ゆうりょう]'],
          ['集合[しゅうごう]', '集合[しゅうごう]'],
        ],
        0,
        [
          ['Tepat! ご本人の確認 berarti verifikasi/konfirmasi identitas diri.', 'Correct! ご本人の確認 means identity verification.'],
          ['中止 berarti pembatalan.', '中止 means cancellation.'],
          ['有料 berarti berbayar.', '有料 means paid.'],
          ['集合 berarti berkumpul.', '集合 means gathering.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V784',
    meaning: ['memeriksa; mengonfirmasi; memastikan', 'to check; to confirm; to verify'],
    usage: [
      'Kata kerja suru (golongan 3). Hal yang dicek ditandai partikel を (時間を確認する = memastikan waktu; メールを確認する = mengecek email).',
      'Suru verb (Group 3). Marks what is being checked with を (時間を確認する = to confirm the time; メールを確認する = to check email).',
    ],
    guide: {
      pos: 'verb-3',
      register: 'neutral',
      conjugations: { masu: '確認[かくにん]します', te: '確認[かくにん]して', nai: '確認[かくにん]しない' },
      collocations: [
        { ja: 'メールを確認[かくにん]する', translation: ['mengecek email', 'to check email'] },
        { ja: '時間[じかん]を確認[かくにん]する', translation: ['memastikan waktunya', 'to confirm the time'] },
      ],
      kanjiLinks: [
        { character: '確', meaning: ['pasti', 'certain'] },
        { character: '認', meaning: ['memeriksa; mengakui', 'verify'] },
      ],
    },
    examples: [
      {
        context: ['Sebelum berangkat', 'Before leaving'],
        ja: '家[いえ]を出[で]る前[まえ]に、パスポートと財布[さいふ]を持[も]ったか確認[かくにん]しました。',
        translation: ['Sebelum keluar rumah, saya memastikan apakah sudah membawa paspor dan dompet.', 'Before leaving home, I checked that I had my passport and wallet.'],
      },
      {
        context: ['Mengecek jadwal kereta', 'Checking train times'],
        ja: 'アプリで次[つぎ]の電車[でんしゃ]の時間[じかん]を確認[かくにん]しましょう。',
        translation: ['Mari cek jadwal kereta berikutnya lewat aplikasi.', 'Let us check the next train time on the app.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 確認[かくにん]する.', 'Choose the right meaning for 確認[かくにん]する.'],
        '確認[かくにん]する',
        [
          ['memeriksa; mengonfirmasi', 'to check; to confirm'],
          ['mengubah', 'to change'],
          ['membatalkan', 'to cancel'],
          ['ikut serta', 'to participate'],
        ],
        0,
        [
          ['Benar! 確認[かくにん]する berarti memeriksa atau memastikan.', 'Correct! 確認[かくにん]する means to check or confirm.'],
          ['Mengubah adalah 変更[へんこう]する.', 'To change is 変更[へんこう]する.'],
          ['Membatalkan adalah 中止[ちゅうし]する.', 'To cancel is 中止[ちゅうし]する.'],
          ['Ikut serta adalah 参加[さんか]する.', 'To participate is 参加[さんか]する.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi pesan kantor setelah mengirim dokumen lampiran.', 'Complete this workplace message after sending an attachment.'],
        '先[さき]ほどメールで予定表[よていひょう]を送[おく]りましたので、お時間[じかん]のあるときに（　）。',
        [
          ['確認[かくにん]してください', '確認[かくにん]してください'],
          ['中止[ちゅうし]してください', '中止[ちゅうし]してください'],
          ['開[あ]いてください', '開[あ]いてください'],
          ['間[ま]に合[あ]ってください', '間[ま]に合[あ]ってください'],
        ],
        0,
        [
          ['Tepat! 確認してください berarti silakan periksa/konfirmasi.', 'Correct! 確認してください means please check/confirm it.'],
          ['中止してください berarti tolong batalkan.', '中止してください means please cancel.'],
          ['開く adalah intransitif (terbuka), tidak dipakai untuk permintaan.', '開く is intransitive and not used for requests like this.'],
          ['間に合う berarti sempat/tepat waktu.', '間に合う means to make it in time.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V785',
    meaning: ['kontak; kabar; komunikasi', 'contact; getting in touch; notice'],
    usage: [
      'Menyebut komunikasi atau informasi kontak untuk memberi kabar (連絡先 = informasi kontak; 連絡を待つ = menunggu kabar).',
      'Refers to communication or contact information for keeping in touch (連絡先 = contact info; 連絡を待つ = to wait to hear back).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '連絡先[れんらくさき]', translation: ['info kontak (telepon/email)', 'contact information'] },
        { ja: '連絡[れんらく]を待[ま]つ', translation: ['menunggu kabar', 'to wait for word'] },
      ],
      kanjiLinks: [
        { character: '連', meaning: ['menghubungkan', 'link; connect'] },
        { character: '絡', meaning: ['mengaitkan; menjalin', 'entwine; contact'] },
      ],
    },
    examples: [
      {
        context: ['Bertukar kontak', 'Exchanging contacts'],
        ja: 'また会[あ]いたいので、よかったら連絡先[れんらくさき]を交換[こうかん]しませんか。',
        translation: ['Saya ingin bertemu lagi, kalau berkenan mau bertukar kontak?', 'I would love to meet again—shall we exchange contact info?'],
      },
      {
        context: ['Mengabari keterlambatan', 'Reporting lateness'],
        ja: '遅[おく]れるときは、必[かなら]ず事前[じぜん]に連絡[れんらく]を入[い]れてください。',
        translation: ['Kalau akan terlambat, pastikan selalu memberi kabar sebelumnya.', 'Whenever you will be late, always send word in advance.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 連絡[れんらく].', 'Choose the right meaning for 連絡[れんらく].'],
        '連絡[れんらく]',
        [
          ['kontak; kabar', 'contact; communication'],
          ['perubahan', 'change'],
          ['pembatalan', 'cancellation'],
          ['pengisian', 'entry'],
        ],
        0,
        [
          ['Benar! 連絡[れんらく] berarti kontak, kabar, atau komunikasi.', 'Correct! 連絡[れんらく] means contact or communication.'],
          ['Perubahan adalah 変更[へんこう].', 'Change is 変更[へんこう].'],
          ['Pembatalan adalah 中止[ちゅうし].', 'Cancellation is 中止[ちゅうし].'],
          ['Pengisian adalah 記入[きにゅう].', 'Entry is 記入[きにゅう].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat saat belum menerima balasan dari teman.', 'Complete this sentence when waiting to hear back from a friend.'],
        'ケンさんからまだ（　）がないので、少[すこ]し心配[しんぱい]しています。',
        [
          ['連絡[れんらく]', '連絡[れんらく]'],
          ['無料[むりょう]', '無料[むりょう]'],
          ['有料[ゆうりょう]', '有料[ゆうりょう]'],
          ['定休日[ていきゅうび]', '定休日[ていきゅうび]'],
        ],
        0,
        [
          ['Tepat! まだ連絡がない berarti belum ada kabar/kontak.', 'Correct! まだ連絡がない means there has been no word yet.'],
          ['無料 berarti gratis.', '無料 means free of charge.'],
          ['有料 berarti berbayar.', '有料 means fee-based.'],
          ['定休日 berarti hari tutup rutin.', '定休日 means regular closing day.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V786',
    meaning: ['menghubungi; memberi kabar', 'to contact; to get in touch'],
    usage: [
      'Kata kerja suru (golongan 3) mencakup menghubungi lewat telepon, pesan singkat, maupun email. Orang yang dihubungi ditandai partikel に (先生に連絡する).',
      'Suru verb (Group 3) covering phone calls, texts, or emails. The person contacted is marked with に (先生に連絡する).',
    ],
    guide: {
      pos: 'verb-3',
      register: 'neutral',
      conjugations: { masu: '連絡[れんらく]します', te: '連絡[れんらく]して', nai: '連絡[れんらく]しない' },
      collocations: [
        { ja: '学校[がっこう]に連絡[れんらく]する', translation: ['menghubungi pihak sekolah', 'to contact the school'] },
        { ja: 'あとで連絡[れんらく]します', translation: ['nanti saya hubungi', 'I will get in touch later'] },
      ],
      kanjiLinks: [
        { character: '連', meaning: ['menghubungkan', 'connect'] },
        { character: '絡', meaning: ['menjalin kontak', 'contact'] },
      ],
    },
    examples: [
      {
        context: ['Tiba dengan selamat', 'Safe arrival'],
        ja: '空港[くうこう]に着[つ]いたら、すぐメッセージで連絡[れんらく]しますね。',
        translation: ['Begitu sampai di bandara, saya akan langsung mengabari lewat pesan ya.', 'As soon as I reach the airport, I will message you right away.'],
      },
      {
        context: ['Tidak masuk kerja', 'Calling in absent'],
        ja: '体調[たいちょう]が悪[わる]くて休[やす]むときは、朝[あさ]九時[くじ]までに会社[かいしゃ]に連絡[れんらく]します。',
        translation: ['Kalau izin sakit tidak masuk, saya menghubungi kantor sebelum pukul sembilan pagi.', 'When taking a sick day, I contact the office by nine in the morning.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 連絡[れんらく]する.', 'Choose the right meaning for 連絡[れんらく]する.'],
        '連絡[れんらく]する',
        [
          ['menghubungi; memberi kabar', 'to contact; to get in touch'],
          ['mengonfirmasi', 'to confirm'],
          ['mengubah', 'to change'],
          ['ikut serta', 'to participate'],
        ],
        0,
        [
          ['Benar! 連絡[れんらく]する berarti menghubungi atau memberi kabar (telepon/pesan/email).', 'Correct! 連絡[れんらく]する means to contact or get in touch.'],
          ['Mengonfirmasi adalah 確認[かくにん]する.', 'To confirm is 確認[かくにん]する.'],
          ['Mengubah adalah 変更[へんこう]する.', 'To change is 変更[へんこう]する.'],
          ['Ikut serta adalah 参加[さんか]する.', 'To participate is 参加[さんか]する.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi pesan saat jadwal pertemuan sudah diputuskan.', 'Complete this message promising to reach out once plans are set.'],
        '新[あたら]しい予定[よてい]が決[き]まったら、またこちらから（　）。',
        [
          ['連絡[れんらく]します', '連絡[れんらく]します'],
          ['記入[きにゅう]します', '記入[きにゅう]します'],
          ['中止[ちゅうし]します', '中止[ちゅうし]します'],
          ['閉[しま]ります', '閉[しま]ります'],
        ],
        0,
        [
          ['Tepat! またこちらから連絡します berarti nanti saya akan menghubungi lagi.', 'Correct! またこちらから連絡します means I will get back in touch with you.'],
          ['記入します berarti mengisi formulir.', '記入します means to fill in a form.'],
          ['中止します berarti membatalkan.', '中止します means to cancel.'],
          ['閉まります berarti tertutup.', '閉まります means to close.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V787',
    meaning: ['perubahan', 'change; modification'],
    usage: [
      'Kata benda untuk perubahan resmi pada jadwal, reservasi, alamat, atau tempat acara (予定の変更 = perubahan jadwal; 住所の変更 = perubahan alamat).',
      'Noun for official changes to schedules, bookings, addresses, or venues (予定の変更 = schedule change; 住所の変更 = address change).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '予定[よてい]の変更[へんこう]', translation: ['perubahan jadwal', 'change of plans/schedule'] },
        { ja: '時間[じかん]の変更[へんこう]', translation: ['perubahan waktu', 'time change'] },
      ],
      kanjiLinks: [
        { character: '変', meaning: ['berubah', 'change'] },
        { character: '更', meaning: ['memperbarui; mengganti', 'renew; alter'] },
      ],
    },
    examples: [
      {
        context: ['Pengumuman sekolah', 'School notice'],
        ja: '来週[らいしゅう]の教室[きょうしつ]の変更[へんこう]について、お知[し]らせします。',
        translation: ['Kami mengumumkan mengenai perubahan ruang kelas untuk minggu depan.', 'Here is an announcement regarding next week’s classroom change.'],
      },
      {
        context: ['Memeriksa rencana', 'Double-checking plans'],
        ja: '明日[あした]のスケジュールに変更[へんこう]はありませんか。',
        translation: ['Apakah tidak ada perubahan pada jadwal besok?', 'Are there any changes to tomorrow’s schedule?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 変更[へんこう].', 'Choose the right meaning for 変更[へんこう].'],
        '変更[へんこう]',
        [
          ['perubahan', 'change; modification'],
          ['pembatalan', 'cancellation'],
          ['pendaftaran', 'registration'],
          ['keikutsertaan', 'participation'],
        ],
        0,
        [
          ['Benar! 変更[へんこう] berarti perubahan.', 'Correct! 変更[へんこう] means change or modification.'],
          ['Pembatalan adalah 中止[ちゅうし].', 'Cancellation is 中止[ちゅうし].'],
          ['Pendaftaran adalah 申[もう]し込[こ]み.', 'Registration is 申[もう]し込[こ]み.'],
          ['Keikutsertaan adalah 参加[さんか].', 'Participation is 参加[さんか].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat di loket tiket tentang mengganti jadwal kereta.', 'Complete this policy about modifying a train reservation.'],
        '出発[しゅっぱつ]の前[まえ]なら、一回[いっかい]まで乗車[じょうしゃ]時間[じかん]の（　）が無料[むりょう]です。',
        [
          ['変更[へんこう]', '変更[へんこう]'],
          ['氏名[しめい]', '氏名[しめい]'],
          ['受付[うけつけ]', '受付[うけつけ]'],
          ['担当者[たんとうしゃ]', '担当者[たんとうしゃ]'],
        ],
        0,
        [
          ['Tepat! 乗車時間の変更 berarti perubahan jam keberangkatan kereta.', 'Correct! 乗車時間の変更 means a change in boarding time.'],
          ['氏名 berarti nama lengkap.', '氏名 means full name.'],
          ['受付 berarti loket penerimaan.', '受付 means reception desk.'],
          ['担当者 berarti penanggung jawab.', '担当者 means person in charge.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V788',
    meaning: ['mengubah; mengganti', 'to change; to modify'],
    usage: [
      'Kata kerja suru (golongan 3) untuk mengubah jadwal, reservasi, kata sandi, atau pengaturan (予約の日時を変更する = mengubah tanggal dan jam reservasi).',
      'Suru verb (Group 3) for modifying schedules, bookings, passwords, or settings (予約の日時を変更する = to reschedule a reservation).',
    ],
    guide: {
      pos: 'verb-3',
      register: 'neutral',
      conjugations: { masu: '変更[へんこう]します', te: '変更[へんこう]して', nai: '変更[へんこう]しない' },
      collocations: [
        { ja: '予約[よやく]を変更[へんこう]する', translation: ['mengubah reservasi', 'to modify a reservation'] },
        { ja: 'パスワードを変更[へんこう]する', translation: ['mengganti kata sandi', 'to change a password'] },
      ],
      kanjiLinks: [
        { character: '変', meaning: ['mengubah', 'change'] },
        { character: '更', meaning: ['memperbarui', 'renew'] },
      ],
    },
    examples: [
      {
        context: ['Menelepon dokter gigi', 'Calling the dentist'],
        ja: 'すみません、明日[あした]の予約[よやく]を来週[らいしゅう]の火曜日[かようび]に変更[へんこう]できますか。',
        translation: ['Permisi, bisakah saya mengubah janji besok menjadi hari Selasa minggu depan?', 'Excuse me, could I reschedule tomorrow’s appointment to next Tuesday?'],
      },
      {
        context: ['Pemesanan restoran', 'Restaurant booking'],
        ja: '人数[にんずう]を三人[さんにん]から四人[よにん]に変更[へんこう]しました。',
        translation: ['Saya mengubah jumlah orang dari tiga menjadi empat orang.', 'I changed the party size from three to four people.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 変更[へんこう]する.', 'Choose the right meaning for 変更[へんこう]する.'],
        '変更[へんこう]する',
        [
          ['mengubah; mengganti', 'to change; to modify'],
          ['membatalkan', 'to cancel'],
          ['mengisi formulir', 'to fill in'],
          ['menghubungi', 'to contact'],
        ],
        0,
        [
          ['Benar! 変更[へんこう]する berarti mengubah atau mengganti.', 'Correct! 変更[へんこう]する means to change or modify.'],
          ['Membatalkan adalah 中止[ちゅうし]する.', 'To cancel is 中止[ちゅうし]する.'],
          ['Mengisi formulir adalah 記入[きにゅう]する.', 'To fill in is 記入[きにゅう]する.'],
          ['Menghubungi adalah 連絡[れんらく]する.', 'To contact is 連絡[れんらく]する.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang memindahkan rapat karena pembicara berhalangan.', 'Complete this sentence about shifting a meeting time.'],
        '都合[つごう]が悪[わる]くなったので、会議[かいぎ]の開始[かいし]時間[じかん]を三時[さんじ]に（　）。',
        [
          ['変更[へんこう]しました', '変更[へんこう]しました'],
          ['参加[さんか]しました', '参加[さんか]しました'],
          ['記入[きにゅう]しました', '記入[きにゅう]しました'],
          ['開[あ]きました', '開[あ]きました'],
        ],
        0,
        [
          ['Tepat! 開始時間を三時に変更しました berarti jam mulainya diubah menjadi pukul tiga.', 'Correct! 開始時間を三時に変更しました means we changed the start time to three o’clock.'],
          ['参加しました berarti ikut serta.', '参加しました means participated.'],
          ['記入しました berarti mengisi formulir.', '記入しました means filled in.'],
          ['開きました berarti terbuka.', '開きました means opened.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V789',
    meaning: ['pembatalan; penghentian acara', 'cancellation; calling off'],
    usage: [
      'Menyebut dibatalkannya acara, pertandingan, konser, atau proyek yang telah direncanakan (雨天中止 = batal bila hujan; 中止になる = dibatalkan).',
      'Refers to the cancellation of a planned event, match, concert, or project (雨天中止 = canceled in case of rain; 中止になる = to be called off).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '雨[あめ]のため中止[ちゅうし]', translation: ['batal karena hujan', 'canceled due to rain'] },
        { ja: '中止[ちゅうし]になる', translation: ['menjadi batal / dibatalkan', 'to be canceled'] },
      ],
      nuance: [
        {
          compareTerm: 'キャンセル',
          diff: [
            '中止 dipakai oleh penyelenggara saat membatalkan acara/kegiatan umum (konser, pertandingan, festival); キャンセル lebih umum saat individu membatalkan reservasi hotel, tiket, atau pesanan.',
            '中止 is used when organizers call off an event or match; キャンセル is usually used when an individual cancels a booking, ticket, or order.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '中', meaning: ['tengah', 'middle'] },
        { character: '止', meaning: ['berhenti; menghentikan', 'stop'] },
      ],
    },
    examples: [
      {
        context: ['Poster festival musim panas', 'Summer festival poster'],
        ja: '台風[たいふう]の影響[えいきょう]で、今夜[こんや]の花火大会[はなびたいかい]は中止[ちゅうし]になりました。',
        translation: ['Akibat pengaruh topan, festival kembang api malam ini dibatalkan.', 'Due to the typhoon, tonight’s fireworks festival has been canceled.'],
      },
      {
        context: ['Aturan wisata luar ruang', 'Outdoor tour notice'],
        ja: '強[つよ]い雨[あめ]が降[ふ]った場合[ばあい]は、ハイキングは中止[ちゅうし]です。',
        translation: ['Apabila turun hujan deras, acara mendaki dibatalkan.', 'In the event of heavy rain, the hike will be canceled.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 中止[ちゅうし].', 'Choose the right meaning for 中止[ちゅうし].'],
        '中止[ちゅうし]',
        [
          ['pembatalan (acara)', 'cancellation'],
          ['perubahan', 'change'],
          ['pendaftaran', 'registration'],
          ['keikutsertaan', 'participation'],
        ],
        0,
        [
          ['Benar! 中止[ちゅうし] berarti pembatalan atau penghentian acara.', 'Correct! 中止[ちゅうし] means cancellation.'],
          ['Perubahan adalah 変更[へんこう].', 'Change is 変更[へんこう].'],
          ['Pendaftaran adalah 申[もう]し込[こ]み.', 'Registration is 申[もう]し込[こ]み.'],
          ['Keikutsertaan adalah 参加[さんか].', 'Participation is 参加[さんか].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi pengumuman di papan sekolah saat turun hujan lebat.', 'Complete this school notice during a heavy storm.'],
        '大雪[おおゆき]のため、本日[ほんじつ]のイベントは（　）となりました。',
        [
          ['中止[ちゅうし]', '中止[ちゅうし]'],
          ['無料[むりょう]', '無料[むりょう]'],
          ['受付[うけつけ]', '受付[うけつけ]'],
          ['日時[にちじ]', '日時[にちじ]'],
        ],
        0,
        [
          ['Tepat! 中止となりました adalah ungkapan resmi bahwa acara dibatalkan.', 'Correct! 中止となりました is the formal phrasing for "has been canceled."'],
          ['無料 berarti gratis.', '無料 means free of charge.'],
          ['受付 berarti loket penerimaan.', '受付 means reception desk.'],
          ['日時 berarti tanggal dan waktu.', '日時 means date and time.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V790',
    meaning: ['membatalkan; menghentikan', 'to cancel; to call off'],
    usage: [
      'Kata kerja suru (golongan 3) untuk menghentikan atau membatalkan acara/rencana secara aktif (試合を中止する = membatalkan pertandingan).',
      'Suru verb (Group 3) for actively canceling or calling off an event or plan (試合を中止する = to call off a match).',
    ],
    guide: {
      pos: 'verb-3',
      register: 'neutral',
      conjugations: { masu: '中止[ちゅうし]します', te: '中止[ちゅうし]して', nai: '中止[ちゅうし]しない' },
      collocations: [
        { ja: 'イベントを中止[ちゅうし]する', translation: ['membatalkan acara', 'to cancel an event'] },
        { ja: '旅行[りょこう]を中止[ちゅうし]する', translation: ['membatalkan perjalanan', 'to call off a trip'] },
      ],
      kanjiLinks: [
        { character: '中', meaning: ['tengah', 'middle'] },
        { character: '止', meaning: ['menghentikan', 'stop'] },
      ],
    },
    examples: [
      {
        context: ['Cuaca buruk', 'Bad weather decision'],
        ja: '風[かぜ]が強[つよ]すぎるので、午後[ごご]の船[ふね]のツアーを中止[ちゅうし]することにしました。',
        translation: ['Karena anginnya terlalu kencang, kami memutuskan membatalkan tur kapal siang ini.', 'The wind is too strong, so we decided to call off this afternoon’s boat tour.'],
      },
      {
        context: ['Menjaga kesehatan', 'Health reason'],
        ja: '熱[ねつ]が出[で]てしまったので、今週[こんしゅう]の出張[しゅっちょう]を中止[ちゅうし]しました。',
        translation: ['Karena terkena demam, saya membatalkan perjalanan dinas minggu ini.', 'Since I came down with a fever, I canceled this week’s business trip.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 中止[ちゅうし]する.', 'Choose the right meaning for 中止[ちゅうし]する.'],
        '中止[ちゅうし]する',
        [
          ['membatalkan; menghentikan', 'to cancel; to call off'],
          ['mengubah', 'to change'],
          ['mengonfirmasi', 'to confirm'],
          ['menghubungi', 'to contact'],
        ],
        0,
        [
          ['Benar! 中止[ちゅうし]する berarti membatalkan atau menghentikan.', 'Correct! 中止[ちゅうし]する means to cancel or call off.'],
          ['Mengubah adalah 変更[へんこう]する.', 'To change is 変更[へんこう]する.'],
          ['Mengonfirmasi adalah 確認[かくにん]する.', 'To confirm is 確認[かくにん]する.'],
          ['Menghubungi adalah 連絡[れんらく]する.', 'To contact is 連絡[れんらく]する.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi keputusan panitia saat lapangan tergenang air.', 'Complete the committee’s decision when the field is flooded.'],
        '安全[あんぜん]のため、明日[あした]の運動会[うんどうかい]を（　）ことに決[き]まりました。',
        [
          ['中止[ちゅうし]する', '中止[ちゅうし]する'],
          ['記入[きにゅう]する', '記入[きにゅう]する'],
          ['参加[さんか]する', '参加[さんか]する'],
          ['確認[かくにん]する', '確認[かくにん]する'],
        ],
        0,
        [
          ['Tepat! 運動会を中止する berarti membatalkan festival olahraga demi keselamatan.', 'Correct! 運動会を中止する means to cancel the sports day for safety.'],
          ['記入する berarti mengisi formulir.', '記入する means to fill in a form.'],
          ['参加する berarti ikut serta.', '参加する means to participate.'],
          ['確認する berarti memastikan.', '確認する means to confirm.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V791',
    meaning: ['gratis; tanpa biaya', 'free of charge; complimentary'],
    usage: [
      'Menyatakan layanan, tiket masuk, atau Wi-Fi tanpa dipungut biaya (入場無料 = tiket masuk gratis; 無料Wi-Fi). Lawan katanya 有料 (berbayar).',
      'Indicates a service, admission, or Wi-Fi with no fee (入場無料 = free admission; 無料Wi-Fi). Opposite of 有料 (fee-based).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '入場[にゅうじょう]無料[むりょう]', translation: ['tiket masuk gratis', 'free admission'] },
        { ja: '無料[むりょう]のサービス', translation: ['layanan gratis', 'a free service'] },
      ],
      kanjiLinks: [
        { character: '無', meaning: ['tidak ada; tanpa', 'none; without'] },
        { character: '料', meaning: ['biaya; tarif', 'fee; charge'] },
      ],
    },
    examples: [
      {
        context: ['Di hotel', 'At a hotel'],
        ja: 'このホテルでは、朝[あさ]ごはんとWi-Fiが無料[むりょう]です。',
        translation: ['Di hotel ini sarapan dan Wi-Fi gratis.', 'Breakfast and Wi-Fi are free of charge at this hotel.'],
      },
      {
        context: ['Mengunjungi taman', 'Visiting a park'],
        ja: '小学生[しょうがくせい]以下[いか]のお子[こ]さまは入場[にゅうじょう]無料[むりょう]です。',
        translation: ['Anak-anak usia SD ke bawah gratis masuk.', 'Admission is free for elementary school children and younger.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 無料[むりょう].', 'Choose the right meaning for 無料[むりょう].'],
        '無料[むりょう]',
        [
          ['gratis; tanpa biaya', 'free of charge'],
          ['berbayar', 'fee-based; paid'],
          ['batal', 'canceled'],
          ['wajib diisi', 'mandatory'],
        ],
        0,
        [
          ['Benar! 無料[むりょう] berarti gratis atau tanpa biaya.', 'Correct! 無料[むりょう] means free of charge.'],
          ['Berbayar adalah 有料[ゆうりょう].', 'Fee-based is 有料[ゆうりょう].'],
          ['Batal adalah 中止[ちゅうし].', 'Canceled is 中止[ちゅうし].'],
          ['Data wajib adalah 必要事項[ひつようじこう].', 'Mandatory data is 必要事項[ひつようじこう].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi tanda di kafe tentang akses internet tanpa biaya.', 'Complete this café sign advertising complimentary internet.'],
        '店内[てんない]では、どなたでも（　）でWi-Fiをご利用[りよう]いただけます。',
        [
          ['無料[むりょう]', '無料[むりょう]'],
          ['有料[ゆうりょう]', '有料[ゆうりょう]'],
          ['中止[ちゅうし]', '中止[ちゅうし]'],
          ['変更[へんこう]', '変更[へんこう]'],
        ],
        0,
        [
          ['Tepat! 無料でご利用いただけます berarti dapat digunakan secara gratis.', 'Correct! 無料でご利用いただけます means you can use it free of charge.'],
          ['有料 berarti berbayar.', '有料 means fee-based.'],
          ['中止 berarti pembatalan.', '中止 means cancellation.'],
          ['変更 berarti perubahan.', '変更 means change.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V792',
    meaning: ['berbayar; dikenakan biaya', 'paid; fee-based; charged'],
    usage: [
      'Lawan kata 無料. Dipakai untuk tempat parkir berbayar (有料駐車場), kantong belanja berbayar (レジ袋は有料です), atau layanan tambahan yang dikenakan tarif.',
      'Opposite of 無料. Used for paid parking (有料駐車場), charged shopping bags (レジ袋は有料です), or fee-based extras.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '有料[ゆうりょう]の駐車場[ちゅうしゃじょう]', translation: ['tempat parkir berbayar', 'paid parking lot'] },
        { ja: 'レジ袋[ぶくろ]は有料[ゆうりょう]です', translation: ['kantong belanja berbayar', 'shopping bags cost extra'] },
      ],
      kanjiLinks: [
        { character: '有', meaning: ['ada; memiliki', 'exist; have'] },
        { character: '料', meaning: ['biaya; tarif', 'fee; charge'] },
      ],
    },
    examples: [
      {
        context: ['Di kasir minimarket', 'At a convenience store checkout'],
        ja: '日本[にほん]のコンビニでは、レジ袋[ぶくろ]が有料[ゆうりょう]になりました。',
        translation: ['Di minimarket Jepang, kantong plastik belanja kini berbayar.', 'At convenience stores in Japan, plastic shopping bags now cost extra.'],
      },
      {
        context: ['Di museum', 'At a museum'],
        ja: '音声[おんせい]ガイドの貸[か]し出[だ]しは有料[ゆうりょう]で、五百円[ごひゃくえん]です。',
        translation: ['Penyewaan panduan audio dikenakan biaya 500 yen.', 'Audio guide rental is fee-based and costs 500 yen.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 有料[ゆうりょう].', 'Choose the right meaning for 有料[ゆうりょう].'],
        '有料[ゆうりょう]',
        [
          ['berbayar', 'paid; fee-based'],
          ['gratis', 'free of charge'],
          ['berkumpul', 'gathering'],
          ['konfirmasi', 'confirmation'],
        ],
        0,
        [
          ['Benar! 有料[ゆうりょう] berarti berbayar atau dikenakan tarif.', 'Correct! 有料[ゆうりょう] means paid or fee-based.'],
          ['Gratis adalah 無料[むりょう].', 'Free of charge is 無料[むりょう].'],
          ['Berkumpul adalah 集合[しゅうごう].', 'Gathering is 集合[しゅうごう].'],
          ['Konfirmasi adalah 確認[かくにん].', 'Confirmation is 確認[かくにん].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi pemberitahuan tentang tambahan minuman berbayar di restoran.', 'Complete this note about extra paid drinks at a restaurant.'],
        'お水[みず]は無料[むりょう]ですが、コーヒーのお替[か]わりは（　）になります。',
        [
          ['有料[ゆうりょう]', '有料[ゆうりょう]'],
          ['無料[むりょう]', '無料[むりょう]'],
          ['連絡[れんらく]', '連絡[れんらく]'],
          ['案内[あんない]', '案内[あんない]'],
        ],
        0,
        [
          ['Tepat! Kontras dengan 無料 (gratis) adalah 有料 (berbayar).', 'Correct! The direct contrast to 無料 (free) is 有料 (fee-based).'],
          ['無料 tidak cocok karena ada partikel kontras が ("tetapi").', '無料 contradicts the contrastive が ("but").'],
          ['連絡 berarti kontak.', '連絡 means contact.'],
          ['案内 berarti panduan.', '案内 means guide.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V793',
    meaning: ['data wajib; informasi yang diperlukan', 'required information; necessary details'],
    usage: [
      'Istilah baku pada formulir kertas maupun online untuk menyebut kolom-kolom wajib diisi seperti nama, alamat, dan nomor telepon (必要事項をご記入ください).',
      'Standard wording on paper and online forms for mandatory fields such as name, address, and phone number (必要事項をご記入ください).',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: '必要事項[ひつようじこう]を記入[きにゅう]する', translation: ['mengisi data yang diperlukan', 'to fill in the required details'] },
        { ja: '必要事項[ひつようじこう]を入力[にゅうりょく]する', translation: ['memasukkan data wajib (online)', 'to enter required fields'] },
      ],
      kanjiLinks: [
        { character: '必', meaning: ['wajib; pasti', 'must'] },
        { character: '要', meaning: ['perlu', 'need'] },
        { character: '事', meaning: ['hal; perkara', 'matter'] },
        { character: '項', meaning: ['butir; item', 'item; clause'] },
      ],
    },
    examples: [
      {
        context: ['Mendaftar daring', 'Online sign-up'],
        ja: '予約[よやく]ページで必要事項[ひつようじこう]を入力[にゅうりょく]して、送信[そうしん]ボタンを押[お]してください。',
        translation: ['Masukkan data wajib pada halaman reservasi lalu tekan tombol kirim.', 'Enter the required information on the booking page and press the submit button.'],
      },
      {
        context: ['Di loket balai kota', 'At the municipal office'],
        ja: '申込書[もうしこみしょ]の必要事項[ひつようじこう]はすべて記入[きにゅう]しました。',
        translation: ['Saya sudah mengisi seluruh data wajib pada formulir pendaftaran.', 'I filled in all the required details on the application form.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 必要事項[ひつようじこう].', 'Choose the right meaning for 必要事項[ひつようじこう].'],
        '必要事項[ひつようじこう]',
        [
          ['data wajib; info yang diperlukan', 'required information'],
          ['hal yang perlu diperhatikan', 'precautions; important notes'],
          ['jam operasional', 'business hours'],
          ['hari tutup rutin', 'regular closing day'],
        ],
        0,
        [
          ['Benar! 必要事項[ひつようじこう] berarti data wajib atau butir informasi yang diperlukan.', 'Correct! 必要事項[ひつようじこう] means required information or necessary details.'],
          ['Hal yang perlu diperhatikan adalah 注意事項[ちゅういじこう].', 'Precautions/important notes are 注意事項[ちゅういじこう].'],
          ['Jam operasional adalah 営業時間[えいぎょうじかん].', 'Business hours are 営業時間[えいぎょうじかん].'],
          ['Hari tutup rutin adalah 定休日[ていきゅうび].', 'Regular closing day is 定休日[ていきゅうび].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi petunjuk pengisian formulir kartu anggota berikut.', 'Complete this membership form instruction.'],
        'こちらの用紙[ようし]の赤[あか]い枠[わく]の中[なか]に、（　）をご記入[きにゅう]ください。',
        [
          ['必要事項[ひつようじこう]', '必要事項[ひつようじこう]'],
          ['定休日[ていきゅうび]', '定休日[ていきゅうび]'],
          ['集合場所[しゅうごうばしょ]', '集合場所[しゅうごうばしょ]'],
          ['案内所[あんないじょ]', '案内所[あんないじょ]'],
        ],
        0,
        [
          ['Tepat! 必要事項をご記入ください adalah frasa baku pada formulir Jepang.', 'Correct! 必要事項をご記入ください is the standard phrase on Japanese forms.'],
          ['定休日 berarti hari tutup rutin.', '定休日 means regular closing day.'],
          ['集合場所 berarti tempat berkumpul.', '集合場所 means meeting place.'],
          ['案内所 berarti pusat informasi.', '案内所 means information center.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V794',
    meaning: ['hal yang perlu diperhatikan; catatan penting', 'important notes; precautions'],
    usage: [
      'Daftar aturan, peringatan keselamatan, atau syarat penting yang tertera di brosur, tiket, maupun formulir (注意事項をよく読む = membaca catatan penting dengan saksama).',
      'A list of rules, safety precautions, or key terms printed on brochures, tickets, or forms (注意事項をよく読む = to read the precautions carefully).',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: '注意事項[ちゅういじこう]をよく読[よ]む', translation: ['membaca catatan penting baik-baik', 'to read the important notes carefully'] },
        { ja: '利用[りよう]の注意事項[ちゅういじこう]', translation: ['ketentuan penggunaan', 'usage precautions'] },
      ],
      kanjiLinks: [
        { character: '注', meaning: ['mencurahkan perhatian', 'pour; note'] },
        { character: '意', meaning: ['pikiran; perhatian', 'mind; attention'] },
        { character: '事', meaning: ['hal', 'matter'] },
        { character: '項', meaning: ['butir; poin', 'item'] },
      ],
    },
    examples: [
      {
        context: ['Sebelum mengikuti ujian', 'Before an exam'],
        ja: '試験[しけん]の前[まえ]に、受験票[じゅけんひょう]の裏[うら]の注意事項[ちゅういじこう]をよく読[よ]んでおきましょう。',
        translation: ['Sebelum ujian, bacalah baik-baik catatan penting di balik kartu peserta.', 'Before the exam, read the important notes on the back of your test voucher carefully.'],
      },
      {
        context: ['Di pemandian onsen', 'At a hot spring'],
        ja: '温泉[おんせん]の入口[いりぐち]に、入浴[にゅうよく]の注意事項[ちゅういじこう]が四[よっ]つの言葉[ことば]で書[か]いてありました。',
        translation: ['Di pintu masuk onsen tertulis aturan penting berendam dalam empat bahasa.', 'At the hot spring entrance, bathing precautions were posted in four languages.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 注意事項[ちゅういじこう].', 'Choose the right meaning for 注意事項[ちゅういじこう].'],
        '注意事項[ちゅういじこう]',
        [
          ['hal yang perlu diperhatikan', 'important notes; precautions'],
          ['data wajib diisi', 'required details'],
          ['jadwal perjalanan', 'itinerary'],
          ['formulir pendaftaran', 'application form'],
        ],
        0,
        [
          ['Benar! 注意事項[ちゅういじこう] berarti catatan penting atau hal yang perlu diperhatikan.', 'Correct! 注意事項[ちゅういじこう] means important notes or precautions.'],
          ['Data wajib diisi adalah 必要事項[ひつようじこう].', 'Required details are 必要事項[ひつようじこう].'],
          ['Jadwal perjalanan adalah 予定表[よていひょう].', 'Itinerary is 予定表[よていひょう].'],
          ['Formulir pendaftaran adalah 申込書[もうしこみしょ].', 'Application form is 申込書[もうしこみしょ].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi peringatan di halaman pembelian tiket konser berikut.', 'Complete this reminder on a concert ticket checkout page.'],
        'チケットを買[か]う前[まえ]に、下[した]の（　）を必[かなら]ず確認[かくにん]してください。',
        [
          ['注意事項[ちゅういじこう]', '注意事項[ちゅういじこう]'],
          ['電話番号[でんわばんごう]', '電話番号[でんわばんごう]'],
          ['担当者[たんとうしゃ]', '担当者[たんとうしゃ]'],
          ['集合場所[しゅうごうばしょ]', '集合場所[しゅうごうばしょ]'],
        ],
        0,
        [
          ['Tepat! 注意事項を確認する berarti memastikan ketentuan/catatan penting sebelum membeli.', 'Correct! 注意事項を確認する means to review the important notes before buying.'],
          ['電話番号 berarti nomor telepon.', '電話番号 means phone number.'],
          ['担当者 berarti penanggung jawab.', '担当者 means person in charge.'],
          ['集合場所 berarti tempat berkumpul.', '集合場所 means meeting place.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V795',
    meaning: ['jam operasional; jam buka', 'business hours; opening hours'],
    usage: [
      'Jam buka toko, restoran, bank, atau fasilitas komersial di Jepang (営業時間：10:00〜21:00). Sangat sering berdampingan dengan 定休日 (hari tutup rutin).',
      'Opening hours of shops, restaurants, banks, or commercial facilities in Japan (営業時間：10:00〜21:00). Commonly paired with 定休日 (regular closing day).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '営業時間[えいぎょうじかん]を調[しら]べる', translation: ['mengecek jam buka', 'to check business hours'] },
        { ja: '営業時間[えいぎょうじかん]外[がい]', translation: ['di luar jam operasional', 'outside business hours'] },
      ],
      kanjiLinks: [
        { character: '営', meaning: ['menjalankan usaha', 'operate business'] },
        { character: '業', meaning: ['usaha; bisnis', 'business'] },
        { character: '時', meaning: ['waktu', 'time'] },
        { character: '間', meaning: ['rentang', 'interval'] },
      ],
    },
    examples: [
      {
        context: ['Mengecek toko sebelum berangkat', 'Checking a shop before going'],
        ja: 'このデパートの営業時間[えいぎょうじかん]は、朝[あさ]十時[じゅうじ]から夜[よる]八時[はちじ]までです。',
        translation: ['Jam operasional toserba ini dari pukul 10 pagi sampai pukul 8 malam.', 'This department store’s business hours are from 10 a.m. to 8 p.m.'],
      },
      {
        context: ['Hari libur nasional', 'Public holiday'],
        ja: '祝日[しゅくじつ]は営業時間[えいぎょうじかん]が少[すこ]し短[みじか]くなるので、気[き]をつけてください。',
        translation: ['Pada hari libur nasional jam bukanya sedikit lebih singkat, jadi perhatikan ya.', 'Business hours are slightly shorter on public holidays, so please keep that in mind.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 営業時間[えいぎょうじかん].', 'Choose the right meaning for 営業時間[えいぎょうじかん].'],
        '営業時間[えいぎょうじかん]',
        [
          ['jam operasional; jam buka', 'business hours'],
          ['hari tutup rutin', 'regular closing day'],
          ['masa pendaftaran', 'application period'],
          ['jam kumpul', 'meeting time'],
        ],
        0,
        [
          ['Benar! 営業時間[えいぎょうじかん] berarti jam operasional atau jam buka toko.', 'Correct! 営業時間[えいぎょうじかん] means business hours.'],
          ['Hari tutup rutin adalah 定休日[ていきゅうび].', 'Regular closing day is 定休日[ていきゅうび].'],
          ['Masa pendaftaran adalah 申[もう]し込[こ]み期間[きかん].', 'Application period is 申[もう]し込[こ]み期間[きかん].'],
          ['Jam kumpul adalah 集合[しゅうごう]時間[じかん].', 'Meeting time is 集合[しゅうごう]時間[じかん].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi percakapan saat hendak makan malam agak larut.', 'Complete this chat before heading out for a late dinner.'],
        'まだ開[あ]いているかな。行[い]く前[まえ]に、そのラーメン屋[や]の（　）をスマホで見[み]てみよう。',
        [
          ['営業時間[えいぎょうじかん]', '営業時間[えいぎょうじかん]'],
          ['申込書[もうしこみしょ]', '申込書[もうしこみしょ]'],
          ['氏名[しめい]', '氏名[しめい]'],
          ['必要事項[ひつようじこう]', '必要事項[ひつようじこう]'],
        ],
        0,
        [
          ['Tepat! Untuk tahu apakah kedai ramen masih buka, kita mengecek 営業時間 (jam operasional).', 'Correct! To see if the ramen shop is still open, you check its 営業時間 (business hours).'],
          ['申込書 berarti formulir pendaftaran.', '申込書 means application form.'],
          ['氏名 berarti nama lengkap.', '氏名 means full name.'],
          ['必要事項 berarti data wajib.', '必要事項 means required information.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V796',
    meaning: ['hari tutup rutin; hari libur tetap (toko)', 'regular closing day'],
    usage: [
      'Hari libur rutin setiap minggu bagi restoran, toko, atau museum di Jepang (misalnya 定休日：毎週水曜日 = tutup rutin setiap hari Rabu).',
      'The fixed weekly day off for a restaurant, shop, or museum in Japan (e.g., 定休日：毎週水曜日 = closed every Wednesday).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '毎週[まいしゅう]月曜日[げつようび]が定休日[ていきゅうび]', translation: ['hari tutup rutin setiap Senin', 'closed every Monday'] },
        { ja: '年中無休[ねんじゅうむきゅう]／定休日[ていきゅうび]なし', translation: ['buka tiap hari tanpa libur rutin', 'no regular closing day'] },
      ],
      kanjiLinks: [
        { character: '定', meaning: ['tetap; rutin', 'fixed; regular'] },
        { character: '休', meaning: ['libur; tutup', 'rest; closed'] },
        { character: '日', meaning: ['hari', 'day'] },
      ],
    },
    examples: [
      {
        context: ['Kecewa toko tutup', 'Shop was closed'],
        ja: 'せっかく人気[にんき]のパン屋[や]まで歩[ある]いたのに、今日[きょう]は定休日[ていきゅうび]でした。',
        translation: ['Sudah jauh-jauh jalan ke toko roti terkenal itu, ternyata hari ini hari tutup rutinnya.', 'I walked all the way to the popular bakery, only to find today is its regular closing day.'],
      },
      {
        context: ['Museum di Jepang', 'Japanese museums'],
        ja: '日本[にほん]の美術館[びじゅつかん]は、月曜日[げつようび]が定休日[ていきゅうび]のところが多[おお]いです。',
        translation: ['Banyak museum seni di Jepang yang hari tutup rutinnya hari Senin.', 'Many art museums in Japan have Monday as their regular closing day.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 定休日[ていきゅうび].', 'Choose the right meaning for 定休日[ていきゅうび].'],
        '定休日[ていきゅうび]',
        [
          ['hari tutup rutin', 'regular closing day'],
          ['jam operasional', 'business hours'],
          ['tanggal acara', 'event date'],
          ['hari keberangkatan', 'departure day'],
        ],
        0,
        [
          ['Benar! 定休日[ていきゅうび] berarti hari tutup rutin suatu toko/fasilitas.', 'Correct! 定休日[ていきゅうび] means regular closing day.'],
          ['Jam operasional adalah 営業時間[えいぎょうじかん].', 'Business hours are 営業時間[えいぎょうじかん].'],
          ['Tanggal adalah 日付[ひづけ].', 'Date is 日付[ひづけ].'],
          ['Periode adalah 期間[きかん].', 'Period is 期間[きかん].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi informasi yang biasa terpajang di pintu kafe Jepang.', 'Complete this info typically displayed on a Japanese café door.'],
        '営業時間[えいぎょうじかん]：11:00〜20:00　／　（　）：毎週[まいしゅう]火曜日[かようび]',
        [
          ['定休日[ていきゅうび]', '定休日[ていきゅうび]'],
          ['集合場所[しゅうごうばしょ]', '集合場所[しゅうごうばしょ]'],
          ['電話番号[でんわばんごう]', '電話番号[でんわばんごう]'],
          ['申込書[もうしこみしょ]', '申込書[もうしこみしょ]'],
        ],
        0,
        [
          ['Tepat! 毎週火曜日 (setiap hari Selasa) adalah isi kolom 定休日 (hari tutup rutin).', 'Correct! Every Tuesday fills in the 定休日 (regular closing day) line.'],
          ['集合場所 berarti tempat berkumpul.', '集合場所 means meeting place.'],
          ['電話番号 berarti nomor telepon.', '電話番号 means phone number.'],
          ['申込書 berarti formulir pendaftaran.', '申込書 means application form.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V797',
    meaning: ['terbuka; buka (intransitif)', 'to open (intransitive)'],
    usage: [
      'Kata kerja intransitif golongan 1 (godan): subjeknya adalah pintu, jendela, atau toko yang terbuka sendiri (ドアが開く, 店が開く) dengan partikel が. Pasangan transitifnya adalah 開ける (membuka sesuatu dengan を).',
      'Intransitive Godan verb: the door, window, or shop opens on its own (ドアが開く, 店が開く) using が. Transitive pair: 開ける (to open something with を).',
    ],
    guide: {
      pos: 'verb-1',
      register: 'neutral',
      transitivity: 'intransitive',
      pair: { term: '開ける', reading: 'あける', role: 'transitive', note: ['transitif: membuka (dengan を)', 'transitive: to open (something)'] },
      conjugations: { masu: '開[あ]きます', te: '開[あ]いて', nai: '開[あ]かない' },
      collocations: [
        { ja: 'ドアが開[あ]く', translation: ['pintunya terbuka', 'the door opens'] },
        { ja: '店[みせ]が開[あ]いている', translation: ['tokonya sedang buka', 'the shop is open'] },
      ],
      trap: {
        wrong: 'ドアを開きます',
        right: 'ドアが開きます / ドアを開けます',
        note: [
          '開く (あく) adalah intransitif sehingga selalu memakai が (ドアが開きます); bila ada pelaku yang membuka pintu, pakai transitif 開ける dengan を (ドアを開けます).',
          '開く (あく) is intransitive and takes が (ドアが開きます); when a person opens the door, use transitive 開ける with を (ドアを開けます).',
        ],
      },
      kanjiLinks: [{ character: '開', meaning: ['terbuka; membuka', 'open'] }],
    },
    examples: [
      {
        context: ['Di dalam kereta', 'On the train'],
        ja: '次[つぎ]の駅[えき]では、左側[ひだりがわ]のドアが開[あ]きます。',
        translation: ['Di stasiun berikutnya, pintu sebelah kiri akan terbuka.', 'At the next station, the doors on the left side will open.'],
      },
      {
        context: ['Menunggu kafe buka', 'Waiting for a café to open'],
        ja: 'あのカフェは朝[あさ]八時[はちじ]から開[あ]いていますよ。',
        translation: ['Kafe itu sudah buka sejak pukul delapan pagi lho.', 'That café is open from eight in the morning.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 開[あ]く.', 'Choose the right meaning for 開[あ]く.'],
        '開[あ]く',
        [
          ['terbuka; buka (intransitif)', 'to open (intransitive)'],
          ['tertutup; tutup (intransitif)', 'to close (intransitive)'],
          ['sempat; tepat waktu', 'to be on time'],
          ['membatalkan', 'to cancel'],
        ],
        0,
        [
          ['Benar! 開[あ]く berarti terbuka atau sedang buka (intransitif).', 'Correct! 開[あ]く means to open (intransitive).'],
          ['Tertutup/tutup adalah 閉[しま]る.', 'To close (intransitive) is 閉[しま]る.'],
          ['Sempat/tepat waktu adalah 間[ま]に合[あ]う.', 'To make it in time is 間[ま]に合[あ]う.'],
          ['Membatalkan adalah 中止[ちゅうし]する.', 'To cancel is 中止[ちゅうし]する.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih pasangan partikel dan kata kerja yang tepat untuk pintu otomatis.', 'Choose the correct verb for an automatic door opening.'],
        '前[まえ]に立[た]つと、自動[じどう]ドアがすっと（　）。',
        [
          ['開[あ]きます', '開[あ]きます'],
          ['開[あ]けます', '開[あ]けます'],
          ['閉[し]めます', '閉[し]めます'],
          ['記入[きにゅう]します', '記入[きにゅう]します'],
        ],
        0,
        [
          ['Tepat! Karena memakai partikel が (ドアが), kata kerja intransitif 開きます yang tepat.', 'Correct! With subject marker が (ドアが), intransitive 開きます is required.'],
          ['開けます adalah transitif (membutuhkan を).', '開けます is transitive (requires を).'],
          ['閉めます adalah transitif (menutup).', '閉めます is transitive (to close something).'],
          ['記入します berarti mengisi formulir.', '記入します means to fill in.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V798',
    meaning: ['tertutup; tutup (intransitif)', 'to close; to shut (intransitive)'],
    usage: [
      'Kata kerja intransitif golongan 1 (godan): pintu atau toko yang menutup (ドアが閉まります = pintu akan tertutup; 店が閉まっている = toko sedang tutup). Pasangan transitifnya adalah 閉める (menutup dengan を).',
      'Intransitive Godan verb: a door or shop closes (ドアが閉まります = the doors are closing; 店が閉まっている = the shop is closed). Transitive pair: 閉める (to close something with を).',
    ],
    guide: {
      pos: 'verb-1',
      register: 'neutral',
      transitivity: 'intransitive',
      pair: { term: '閉める', reading: 'しめる', role: 'transitive', note: ['transitif: menutup (dengan を)', 'transitive: to close (something)'] },
      conjugations: { masu: '閉[しま]ります', te: '閉[しま]って', nai: '閉[しま]らない' },
      collocations: [
        { ja: 'ドアが閉[しま]ります', translation: ['pintu akan tertutup (pengumuman kereta)', 'the doors are closing'] },
        { ja: '店[みせ]が閉[しま]る', translation: ['toko tutup', 'the shop closes'] },
      ],
      trap: {
        wrong: 'ドアを閉まります',
        right: 'ドアが閉まります / ドアを閉めます',
        note: [
          '閉まる (しまる) adalah intransitif dengan が (pengumuman kereta: ドアが閉まります、ご注意ください). Untuk menutup sendiri, gunakan 閉める dengan を.',
          '閉まる (しまる) is intransitive with が (train announcement: ドアが閉まります). To close something yourself, use 閉める with を.',
        ],
      },
      kanjiLinks: [{ character: '閉', meaning: ['tertutup; menutup', 'close; shut'] }],
    },
    examples: [
      {
        context: ['Pengumuman di peron stasiun', 'Train platform announcement'],
        ja: 'まもなくドアが閉[しま]ります。かけこみ乗車[じょうしゃ]はおやめください。',
        translation: ['Pintu akan segera tertutup. Mohon jangan berlari memaksakan naik.', 'The doors are closing shortly. Please do not rush onto the train.'],
      },
      {
        context: ['Datang terlalu malam', 'Arriving too late'],
        ja: '九時[くじ]に薬局[やっきょく]へ行[い]きましたが、もう閉[しま]っていました。',
        translation: ['Saya pergi ke apotek pukul sembilan, tetapi sudah tutup.', 'I went to the pharmacy at nine, but it was already closed.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 閉[しま]る.', 'Choose the right meaning for 閉[しま]る.'],
        '閉[しま]る',
        [
          ['tertutup; tutup (intransitif)', 'to close (intransitive)'],
          ['terbuka; buka (intransitif)', 'to open (intransitive)'],
          ['mengubah', 'to change'],
          ['memeriksa', 'to check'],
        ],
        0,
        [
          ['Benar! 閉[しま]る berarti tertutup atau tutup (intransitif).', 'Correct! 閉[しま]る means to close (intransitive).'],
          ['Terbuka adalah 開[あ]く.', 'To open (intransitive) is 開[あ]く.'],
          ['Mengubah adalah 変更[へんこう]する.', 'To change is 変更[へんこう]する.'],
          ['Memeriksa adalah 確認[かくにん]する.', 'To check is 確認[かくにん]する.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang jam tutup perpustakaan kampus.', 'Complete this sentence about the university library’s closing time.'],
        'この図書館[としょかん]は日曜日[にちようび]は夕方[ゆうがた]五時[ごじ]に（　）。',
        [
          ['閉[しま]ります', '閉[しま]ります'],
          ['閉[し]めます', '閉[し]めます'],
          ['開[あ]けます', '開[あ]けます'],
          ['連絡[れんらく]します', '連絡[れんらく]します'],
        ],
        0,
        [
          ['Tepat! 図書館は五時に閉まります berarti perpustakaan tutup pada pukul lima.', 'Correct! 図書館は五時に閉まります means the library closes at five.'],
          ['閉めます adalah transitif (memerlukan objek dengan を).', '閉めます is transitive (needs a direct object with を).'],
          ['開けます adalah transitif (membuka sesuatu).', '開けます is transitive (to open something).'],
          ['連絡します berarti menghubungi.', '連絡します means to contact.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V799',
    meaning: ['sempat; tepat waktu; mengejar waktu', 'to be on time; to make it in time'],
    usage: [
      'Kata kerja golongan 1 (godan). Jadwal, kereta, atau tenggat yang sempat dikejar ditandai partikel に (電車に間に合う = sempat naik kereta; 締め切りに間に合わない = tidak sempat mengejar batas waktu).',
      'Godan (Group 1) verb. The train, appointment, or deadline you make in time is marked with に (電車に間に合う = to catch the train in time; 締め切りに間に合わない = to miss the deadline).',
    ],
    guide: {
      pos: 'verb-1',
      register: 'neutral',
      conjugations: { masu: '間[ま]に合[あ]います', te: '間[ま]に合[あ]って', nai: '間[ま]に合[あ]わない' },
      collocations: [
        { ja: '電車[でんしゃ]に間[ま]に合[あ]う', translation: ['sempat mengejar kereta', 'to make the train in time'] },
        { ja: '時間[じかん]に間[ま]に合[あ]わない', translation: ['tidak sempat / terlambat', 'not to make it on time'] },
      ],
      trap: {
        wrong: '電車を間に合う',
        right: '電車に間に合う',
        note: [
          'Target waktu atau kendaraan yang dikejar dengan 間に合う wajib memakai partikel に (bukan を).',
          'The train, deadline, or event you make in time with 間に合う always takes に (never を).',
        ],
      },
      kanjiLinks: [
        { character: '間', meaning: ['waktu; celah', 'time; interval'] },
        { character: '合', meaning: ['pas; cocok', 'fit; meet'] },
      ],
    },
    examples: [
      {
        context: ['Mengejar Shinkansen', 'Catching a bullet train'],
        ja: '走[はし]ってホームへ行[い]ったので、ぎりぎり九時[くじ]の新幹線[しんかんせん]に間[ま]に合[あ]いました。',
        translation: ['Karena berlari ke peron, saya mepet sekali sempat naik Shinkansen pukul sembilan.', 'I ran to the platform and just barely made the nine o’clock Shinkansen.'],
      },
      {
        context: ['Terjebak macet', 'Stuck in traffic'],
        ja: '道[みち]がこんでいて、約束[やくそく]の時間[じかん]に間[ま]に合[あ]わないかもしれません。',
        translation: ['Jalannya macet, jadi mungkin saya tidak sempat tiba tepat waktu.', 'Traffic is heavy, so I might not make it by our meeting time.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 間[ま]に合[あ]う.', 'Choose the right meaning for 間[ま]に合[あ]う.'],
        '間[ま]に合[あ]う',
        [
          ['sempat; tepat waktu', 'to be on time; to make it'],
          ['tertutup', 'to close'],
          ['membatalkan', 'to cancel'],
          ['menghubungi', 'to contact'],
        ],
        0,
        [
          ['Benar! 間[ま]に合[あ]う berarti sempat atau tepat waktu.', 'Correct! 間[ま]に合[あ]う means to be on time or make it in time.'],
          ['Tertutup adalah 閉[しま]る.', 'To close is 閉[しま]る.'],
          ['Membatalkan adalah 中止[ちゅうし]する.', 'To cancel is 中止[ちゅうし]する.'],
          ['Menghubungi adalah 連絡[れんらく]する.', 'To contact is 連絡[れんらく]する.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih partikel yang tepat untuk melengkapi kalimat berikut.', 'Choose the right particle to complete this sentence.'],
        '今[いま]すぐ出[で]れば、映画[えいが]の始[はじ]まり（　）間[ま]に合[あ]いますよ。',
        [
          ['に', 'に'],
          ['を', 'を'],
          ['で', 'で'],
          ['から', 'から'],
        ],
        0,
        [
          ['Tepat! 〈target waktu〉に間に合う selalu memakai partikel に.', 'Correct! 〈target time〉に間に合う always uses に.'],
          ['Jangan pakai を sebelum 間に合う.', 'Do not use を before 間に合う.'],
          ['で tidak dipakai untuk target 間に合う.', 'で is not used for the target of 間に合う.'],
          ['から berarti dari.', 'から means from.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V800',
    meaning: ['silakan; ini dia; monggo', 'please; go ahead; here you are'],
    usage: [
      'Ungkapan sopan serbaguna saat mempersilakan orang (どうぞお入りください = silakan masuk; どうぞおかけください = silakan duduk) atau saat menyerahkan sesuatu (はい、どうぞ = ini, silakan).',
      'Versatile polite expression for inviting someone to go ahead (どうぞお入りください = please come in; どうぞおかけください = please have a seat) or handing something over (はい、どうぞ = here you are).',
    ],
    guide: {
      pos: 'expression',
      register: 'polite',
      collocations: [
        { ja: 'どうぞお入[はい]りください', translation: ['silakan masuk', 'please come in'] },
        { ja: 'はい、どうぞ', translation: ['ini dia, silakan', 'here you go'] },
      ],
    },
    examples: [
      {
        context: ['Menyerahkan dokumen', 'Handing over a ticket'],
        ja: 'お待[ま]たせいたしました。こちらが切符[きっぷ]です。どうぞ。',
        translation: ['Maaf telah menunggu. Ini tiketnya, silakan.', 'Thank you for waiting. Here is your ticket—please go ahead.'],
      },
      {
        context: ['Menyambut tamu di rumah', 'Welcoming a guest'],
        ja: 'ようこそいらっしゃいました。どうぞこちらへおかけください。',
        translation: ['Selamat datang. Silakan duduk di sebelah sini.', 'Welcome! Please have a seat right here.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk どうぞ.', 'Choose the right meaning for どうぞ.'],
        'どうぞ',
        [
          ['silakan; ini dia', 'please; go ahead; here you are'],
          ['terima kasih banyak', 'thank you very much'],
          ['maaf sekali', 'I am very sorry'],
          ['barangkali', 'probably'],
        ],
        0,
        [
          ['Benar! どうぞ dipakai untuk mempersilakan atau menyerahkan sesuatu dengan sopan.', 'Correct! どうぞ is used to invite someone to go ahead or hand something over politely.'],
          ['Terima kasih adalah ありがとうございます.', 'Thank you is ありがとうございます.'],
          ['Maaf adalah すみません / ごめんなさい.', 'Sorry is すみません / ごめんなさい.'],
          ['Barangkali adalah たぶん.', 'Probably is たぶん.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi ucapan sopan saat mempersilakan penumpang lain naik lift lebih dulu.', 'Complete this polite phrase when letting someone enter an elevator first.'],
        'お先[さき]に（　）。',
        [
          ['どうぞ', 'どうぞ'],
          ['中止[ちゅうし]', '中止[ちゅうし]'],
          ['有料[ゆうりょう]', '有料[ゆうりょう]'],
          ['変更[へんこう]', '変更[へんこう]'],
        ],
        0,
        [
          ['Tepat! お先にどうぞ berarti "Silakan duluan."', 'Correct! お先にどうぞ means "After you / please go ahead."'],
          ['中止 berarti pembatalan.', '中止 means cancellation.'],
          ['有料 berarti berbayar.', '有料 means fee-based.'],
          ['変更 berarti perubahan.', '変更 means change.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
];
