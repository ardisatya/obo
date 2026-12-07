// JLPT N4 Unit 20 — Pengumuman, fasilitas umum, layanan & administrasi (Notices, Public Facilities & Administration)
// Single-source bilingual authored module (35 items: V666–V700).
import { bilingualQ } from '../bilingual-unit.mjs';

export default [
  {
    id: 'V666',
    meaning: ['pemasangan pengumuman; penempelan pemberitahuan', 'posting (a notice); display on a bulletin board'],
    usage: [
      'Menyebut pemasangan informasi di papan pengumuman, dinding stasiun, atau situs resmi agar dibaca orang banyak (掲示する, 掲示板 = papan pengumuman).',
      'Refers to putting up public notices on a bulletin board, station wall, or website for everyone to read (掲示する, 掲示板 = bulletin board).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '合格[ごうかく]者[しゃ]の番号[ばんごう]を掲示板[けいじばん]に掲示[けいじ]する', translation: ['memasang nomor peserta yang lulus di papan pengumuman', 'to post the exam numbers of successful candidates on the bulletin board'] },
        { ja: 'ロビーの掲示[けいじ]を確認[かくにん]する', translation: ['mengecek pengumuman yang terpasang di lobi', 'to check the notices posted in the lobby'] },
      ],
      kanjiLinks: [
        { character: '掲', meaning: ['memasang; memajang', 'put up; display'] },
        { character: '示', meaning: ['menunjukkan', 'show; indicate'] },
      ],
    },
    examples: [
      {
        context: ['Di kampus', 'On campus'],
        ja: '休講[きゅうこう]や教室[きょうしつ]変更[へんこう]の案内[あんない]は、毎朝[まいあさ]掲示板[けいじばん]に掲示[けいじ]されます。',
        translation: ['Informasi kelas libur atau pindah ruangan dipasang setiap pagi di papan pengumuman.', 'Notices of canceled classes or room changes are posted on the bulletin board every morning.'],
      },
      {
        context: ['Di apartemen', 'In an apartment building'],
        ja: 'エレベーターの中[なか]に、来週[らいしゅう]の断水[だんすい]作業[さぎょう]についての掲示[けいじ]が出ていました。',
        translation: ['Di dalam lift terpasang pengumuman mengenai pekerjaan pemadaman air pekan depan.', 'A notice about next week’s water shutoff work was posted inside the elevator.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 掲示[けいじ].', 'Choose the correct reading for 掲示[けいじ].'],
        '掲示[けいじ]',
        [
          ['けいじ', 'けいじ'],
          ['けいし', 'けいし'],
          ['げいじ', 'げいじ'],
          ['かいじ', 'かいじ'],
        ],
        0,
        [
          ['Benar! 掲示 dibaca けいじ.', 'Correct! 掲示 is read けいじ.'],
          ['示 dibaca bersuara じ, bukan し.', '示 is voiced じ, not し.'],
          ['掲 dibaca tanpa dakuten けい.', '掲 is unvoiced けい.'],
          ['かいじ adalah 開示 (pengungkapan informasi).', 'かいじ is 開示 (disclosure).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Hasil seleksi beasiswa akan ditempel di dinding aula utama universitas tepat tengah hari. Lengkapi kalimatnya.', 'Scholarship results will be posted on the main hall wall at noon. Complete the sentence.'],
        '選考[せんこう]結果[けっか]は正午[しょうご]から本館[ほんかん]入口[いりぐち]に（　）されます。',
        [
          ['掲示[けいじ]', '掲示[けいじ]'],
          ['避難[ひなん]', '避難[ひなん]'],
          ['退場[たいじょう]', '退場[たいじょう]'],
          ['閉鎖[へいさ]', '閉鎖[へいさ]'],
        ],
        0,
        [
          ['Benar! 掲示されます berarti dipasang sebagai pengumuman publik.', 'Correct! 掲示されます means “will be posted publicly.”'],
          ['避難 berarti evakuasi.', '避難 means evacuation.'],
          ['退場 berarti keluar dari tempat acara.', '退場 means leaving a venue.'],
          ['閉鎖 berarti penutupan akses.', '閉鎖 means closure/shutdown.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V667',
    meaning: ['pengumuman; pemberitahuan (ramah & sopan)', 'notice; announcement'],
    usage: [
      'Istilah sopan dan ramah yang paling sering dipakai sebagai judul pemberitahuan di toko, sekolah, stasiun, maupun situs web (〜のお知らせ).',
      'Polite, approachable word used as the standard heading for notices at shops, schools, stations, and websites (〜のお知らせ).',
    ],
    guide: {
      pos: 'noun',
      register: 'polite',
      collocations: [
        { ja: '年末年始[ねんまつねんし]の営業[えいぎょう]についてのお知[し]らせ', translation: ['pengumuman mengenai jam operasional libur akhir dan awal tahun', 'notice regarding year-end and New Year business hours'] },
        { ja: '重要[じゅうよう]なお知[し]らせが届[とど]く', translation: ['menerima pemberitahuan penting', 'to receive an important announcement'] },
      ],
      kanjiLinks: [
        { character: '知', meaning: ['mengetahui; memberi tahu', 'know; inform'] },
      ],
    },
    examples: [
      {
        context: ['Di toko swalayan', 'At a supermarket'],
        ja: '店内[てんない]放送[ほうそう]で、タイムセール開始[かいし]のお知[し]らせが流[なが]れました。',
        translation: ['Pengumuman dimulainya obral waktu terbatas terdengar lewat pengeras suara toko.', 'An announcement that the flash sale was starting played over the store intercom.'],
      },
      {
        context: ['Aplikasi bank', 'Banking app'],
        ja: 'システム点検[てんけん]のお知[し]らせがアプリの上部[じょうぶ]に表示[ひょうじ]されています。',
        translation: ['Pemberitahuan pemeliharaan sistem ditampilkan di bagian atas aplikasi.', 'A system maintenance notice is displayed at the top of the app.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk お知[し]らせ.', 'Choose the correct reading for お知[し]らせ.'],
        'お知[し]らせ',
        [
          ['おしらせ', 'おしらせ'],
          ['おちせ', 'おちせ'],
          ['ごしらせ', 'ごしらせ'],
          ['おしれせ', 'おしれせ'],
        ],
        0,
        [
          ['Benar! お知らせ dibaca おしらせ (dari 知る → 知らせる).', 'Correct! お知らせ is read おしらせ (from 知る → 知らせる).'],
          ['知 memakai bacaan kun-yomi し(らせ).', '知 uses the kun-yomi し(らせ).'],
          ['Kata asli Jepang memakai awalan お, bukan ご.', 'Native Japanese words take お, not ご.'],
          ['Bentuk kausatif 知る adalah 知らせる, sehingga menjadi おしらせ.', 'The causative of 知る is 知らせる, forming おしらせ.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Papan di pintu masuk perpustakaan memuat judul pemberitahuan mengenai hari libur bulanan. Lengkapi judulnya.', 'A sign at the library entrance displays the heading for the monthly closing notice. Complete the title.'],
        '来月[らいげつ]の休館[きゅうかん]日[び]についての（　）',
        [
          ['お知[し]らせ', 'お知[し]らせ'],
          ['非常口[ひじょうぐち]', '非常口[ひじょうぐち]'],
          ['申込書[もうしこみしょ]', '申込書[もうしこみしょ]'],
          ['窓口[まどぐち]', '窓口[まどぐち]'],
        ],
        0,
        [
          ['Benar! 〜についてのお知らせ adalah judul pengumuman standar di Jepang.', 'Correct! 〜についてのお知らせ is the standard Japanese notice heading.'],
          ['非常口 berarti pintu darurat.', '非常口 means emergency exit.'],
          ['申込書 berarti formulir pendaftaran.', '申込書 means application form.'],
          ['窓口 berarti loket layanan.', '窓口 means service counter.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V668',
    meaning: ['catatan peringatan tertulis; aturan pemakaian', 'written warning; cautionary note; printed notice'],
    usage: [
      'Menyebut tulisan singkat berisi peringatan, larangan, atau hal yang harus diperhatikan pada kemasan produk, mesin, maupun fasilitas umum.',
      'Refers to printed cautions, restrictions, or safety instructions on product packaging, machines, or public facilities.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '薬[くすり]の箱[はこ]の注意書[ちゅういが]きをよく読[よ]む', translation: ['membaca catatan peringatan pada kotak obat dengan saksama', 'to read the cautionary notes on the medicine box carefully'] },
        { ja: '壁[かべ]に撮影[さつえい]禁止[きんし]の注意書[ちゅういが]きを貼[は]る', translation: ['menempel peringatan tertulis dilarang memotret di dinding', 'to post a written “no photography” notice on the wall'] },
      ],
      kanjiLinks: [
        { character: '注', meaning: ['mencurahkan perhatian', 'pour; focus'] },
        { character: '意', meaning: ['perhatian; pikiran', 'mind; attention'] },
        { character: '書', meaning: ['tulisan', 'writing'] },
      ],
    },
    examples: [
      {
        context: ['Peralatan rumah tangga', 'Home appliance'],
        ja: '電子[でんし]レンジに入[い]れる前[まえ]に、容器[ようき]の底[そこ]にある注意書[ちゅういが]きを確[たし]かめました。',
        translation: ['Sebelum memasukkan ke microwave, saya mengecek catatan peringatan di bagian bawah wadah.', 'Before putting it in the microwave, I checked the cautionary note on the bottom of the container.'],
      },
      {
        context: ['Di pemandian air panas', 'At a hot spring'],
        ja: '脱衣所[だついじょ]には、タオルを湯船[ゆぶね]に入[い]れないよう注意書[ちゅういが]きが置[お]いてあります。',
        translation: ['Di ruang ganti diletakkan peringatan tertulis agar tidak memasukkan handuk ke kolam air panas.', 'In the changing room there is a printed reminder not to put towels in the bathwater.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 注意書[ちゅういが]き.', 'Choose the correct reading for 注意書[ちゅういが]き.'],
        '注意書[ちゅういが]き',
        [
          ['ちゅういがき', 'ちゅういがき'],
          ['ちゅういかき', 'ちゅういかき'],
          ['ちゅいがき', 'ちゅいがき'],
          ['ちゅういしょき', 'ちゅういしょき'],
        ],
        0,
        [
          ['Benar! 書 mengalami rendaku menjadi がき: ちゅういがき.', 'Correct! 書 undergoes rendaku to がき: ちゅういがき.'],
          ['がき bersuara dengan dakuten, bukan かき.', 'がき is voiced with dakuten, not かき.'],
          ['注 memakai vokal panjang ちゅう.', '注 has a long vowel ちゅう.'],
          ['Akhiran 書き dibaca がき, bukan しょき.', 'The suffix 書き is read がき, not しょき.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Pada kemasan deterjen terdapat tulisan kecil berisi peringatan agar dijauhkan dari jangkauan anak-anak. Lengkapi kalimatnya.', 'On the detergent bottle is fine print warning to keep it away from children. Complete the sentence.'],
        '洗剤[せんざい]を使[つか]う前[まえ]に、ボトルの裏[うら]の（　）に目[め]を通[とお]してください。',
        [
          ['注意書[ちゅういが]き', '注意書[ちゅういが]き'],
          ['案内板[あんないばん]', '案内板[あんないばん]'],
          ['営業時間[えいぎょうじかん]', '営業時間[えいぎょうじかん]'],
          ['集合[しゅうごう]', '集合[しゅうごう]'],
        ],
        0,
        [
          ['Benar! 注意書き adalah catatan peringatan tertulis pada produk atau mesin.', 'Correct! 注意書き means printed cautionary notes on a product or machine.'],
          ['案内板 berarti papan petunjuk arah/lokasi.', '案内板 means direction/information sign.'],
          ['営業時間 berarti jam operasional.', '営業時間 means business hours.'],
          ['集合 berarti berkumpul.', '集合 means gathering.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V669',
    meaning: ['papan petunjuk arah / informasi', 'information board; directional sign'],
    usage: [
      'Menyebut papan peta lantai, penunjuk arah jalur kereta, atau papan informasi tempat wisata yang dipasang di stasiun, mal, dan taman.',
      'Refers to floor directories, transit direction signs, or tourist maps installed at stations, malls, and parks.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '駅[えき]の案内板[あんないばん]で乗[の]り換[か]え路線[ろせん]を確[たし]かめる', translation: ['mengecek jalur transit pada papan petunjuk stasiun', 'to check transfer lines on the station sign'] },
        { ja: '多言語[たげんご]対応[たいおう]の案内板[あんないばん]を設置[せっち]する', translation: ['memasang papan petunjuk multibahasa', 'to install multilingual information boards'] },
      ],
      kanjiLinks: [
        { character: '案', meaning: ['rencana; panduan', 'guide; plan'] },
        { character: '内', meaning: ['dalam', 'inside'] },
        { character: '板', meaning: ['papan', 'board; sign'] },
      ],
    },
    examples: [
      {
        context: ['Di stasiun besar', 'At a major station'],
        ja: '天井[てんじょう]からつり下[さ]げられた案内板[あんないばん]を見[み]ながら、新幹線[しんかんせん]の改札[かいさつ]へ向[む]かいました。',
        translation: ['Sambil melihat papan petunjuk yang menggantung di langit-langit, saya menuju gerbang Shinkansen.', 'Following the overhead signs, I headed toward the Shinkansen ticket gates.'],
      },
      {
        context: ['Taman nasional', 'National park'],
        ja: 'ハイキングコースの分岐点[ぶんきてん]には、所要[しょよう]時間[じかん]を書[か]いた木[き]の案内板[あんないばん]が立[た]っています。',
        translation: ['Di persimpangan jalur pendakian berdiri papan petunjuk kayu bertuliskan estimasi waktu tempuh.', 'At the trail fork stands a wooden signpost showing the walking times.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 案内板[あんないばん].', 'Choose the correct reading for 案内板[あんないばん].'],
        '案内板[あんないばん]',
        [
          ['あんないばん', 'あんないばん'],
          ['あんないいた', 'あんないいた'],
          ['あんないはん', 'あんないはん'],
          ['あないばん', 'あないばん'],
        ],
        0,
        [
          ['Benar! 案内板 dibaca あんないばん.', 'Correct! 案内板 is read あんないばん.'],
          ['板 pada kata majemuk ini memakai on-yomi ばん, bukan いた.', '板 takes the on-yomi ばん here, not いた.'],
          ['板 dibaca bersuara ばん, bukan はん.', '板 is voiced ばん, not はん.'],
          ['案 dibaca あん sehingga ada dua huruf ん/な: あんないばん.', '案 is あん, yielding あんないばん.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Di pusat perbelanjaan baru yang sangat luas, pengunjung memeriksa letak toilet dan toko buku pada papan peta lantai. Lengkapi kalimatnya.', 'In a sprawling new mall, visitors check the floor directory for restrooms and the bookstore. Complete the sentence.'],
        'フロアの地図[ちず]を見[み]たいので、エスカレーター横[よこ]の（　）を確認[かくにん]しました。',
        [
          ['案内板[あんないばん]', '案内板[あんないばん]'],
          ['申込書[もうしこみしょ]', '申込書[もうしこみしょ]'],
          ['休館[きゅうかん]', '休館[きゅうかん]'],
          ['取[と]り消[け]し', '取[と]り消[け]し'],
        ],
        0,
        [
          ['Benar! 案内板 adalah papan petunjuk/peta informasi di fasilitas umum.', 'Correct! 案内板 is an information or directory board in public facilities.'],
          ['申込書 berarti formulir pendaftaran.', '申込書 means application form.'],
          ['休館 berarti penutupan sementara gedung.', '休館 means temporary facility closure.'],
          ['取り消し berarti pembatalan.', '取り消し means cancellation.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V670',
    meaning: ['formulir pendaftaran / permohonan', 'application form; registration form'],
    usage: [
      'Menyebut lembaran kertas atau berkas resmi yang diisi untuk mendaftar kursus, acara, atau layanan (申込書に記入する / 申込書を提出する).',
      'Refers specifically to the paper or digital form filled out to register for a course, event, or service (申込書に記入する / 申込書を提出する).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '申込書[もうしこみしょ]に必要[ひつよう]事項[じこう]を記入[きにゅう]する', translation: ['mengisi butir-butir yang diperlukan pada formulir pendaftaran', 'to fill in the required items on the application form'] },
        { ja: '申込書[もうしこみしょ]を受付[うけつけ]窓口[まどぐち]へ提出[ていしゅつ]する', translation: ['menyerahkan formulir pendaftaran ke loket resepsionis', 'to submit the application form at the reception counter'] },
      ],
      nuance: [
        {
          compareTerm: '申し込み',
          diff: [
            '申し込み adalah tindakan/proses pendaftarannya, sedangkan 申込書 (ditambah 書) adalah lembaran formulir fisiknya.',
            '申し込み is the act or process of applying, whereas 申込書 (with 書) is the application form document itself.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '申', meaning: ['mengajukan', 'apply; state'] },
        { character: '込', meaning: ['memasukkan', 'put into'] },
        { character: '書', meaning: ['dokumen; surat', 'document; form'] },
      ],
    },
    examples: [
      {
        context: ['Mendaftar kartu perpustakaan', 'Library card registration'],
        ja: '利用者[りようしゃ]カードを作[つく]るには、申込書[もうしこみしょ]と身分[みぶん]証明書[しょうめいしょ]を窓口[まどぐち]へお持[も]ちください。',
        translation: ['Untuk membuat kartu anggota, harap bawa formulir pendaftaran dan kartu identitas ke loket.', 'To get a library card, please bring the application form and your ID to the counter.'],
      },
      {
        context: ['Kursus bahasa', 'Language class'],
        ja: '申込書[もうしこみしょ]はウェブサイトからダウンロードして印刷[いんさつ]することもできます。',
        translation: ['Formulir pendaftaran juga bisa diunduh dan dicetak dari situs web.', 'You can also download and print the application form from the website.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 申込書[もうしこみしょ].', 'Choose the correct reading for 申込書[もうしこみしょ].'],
        '申込書[もうしこみしょ]',
        [
          ['もうしこみしょ', 'もうしこみしょ'],
          ['しんこみしょ', 'しんこみしょ'],
          ['もうしこみかき', 'もうしこみかき'],
          ['もしこみしょ', 'もしこみしょ'],
        ],
        0,
        [
          ['Benar! 申込書 dibaca もうしこみしょ.', 'Correct! 申込書 is read もうしこみしょ.'],
          ['申込 memakai kun-yomi もうしこみ.', '申込 uses the kun-yomi もうしこみ.'],
          ['書 sebagai akhiran dokumen resmi dibaca しょ.', '書 as a formal document suffix is read しょ.'],
          ['Vokal panjang もう diperlukan: もうしこみしょ.', 'The long vowel もう is required: もうしこみしょ.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Calon anggota klub olahraga menulis nama, alamat, dan nomor telepon di selembar formulir kertas. Lengkapi kalimatnya.', 'A prospective gym member writes their name, address, and phone number on a paper form. Complete the sentence.'],
        '黒[くろ]のボールペンで（　）に名前[なまえ]と住所[じゅうしょ]を書[か]いてください。',
        [
          ['申込書[もうしこみしょ]', '申込書[もうしこみしょ]'],
          ['非常口[ひじょうぐち]', '非常口[ひじょうぐち]'],
          ['案内板[あんないばん]', '案内板[あんないばん]'],
          ['開場[かいじょう]', '開場[かいじょう]'],
        ],
        0,
        [
          ['Benar! 申込書に書く berarti menuliskan data pada formulir pendaftaran.', 'Correct! 申込書に書く means to write on the application form.'],
          ['非常口 berarti pintu darurat.', '非常口 means emergency exit.'],
          ['案内板 berarti papan petunjuk.', '案内板 means information board.'],
          ['開場 berarti pintu dibuka.', '開場 means doors opening.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V671',
    meaning: ['pendaftaran; pengajuan permohonan', 'application; registration; subscription'],
    usage: [
      'Bentuk nomina dari verba 申し込む (mendaftar/mengajukan). Dipakai untuk batas waktu pendaftaran (申し込み締め切り), pendaftaran daring, atau loket pendaftaran.',
      'Noun form of 申し込む (to apply/register). Used for deadlines (申し込み締め切り), online sign-ups, and application acceptance.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: 'イベントの申[もう]し込[こ]みを受[う]け付[つ]ける', translation: ['menerima pendaftaran acara', 'to accept applications for an event'] },
        { ja: '定員[ていいん]に達[たっ]し次第[しだい]、申[もう]し込[こ]みを締[し]め切[き]る', translation: ['menutup pendaftaran begitu kuota terpenuhi', 'to close registration as soon as capacity is reached'] },
      ],
      kanjiLinks: [
        { character: '申', meaning: ['mengajukan', 'apply'] },
        { character: '込', meaning: ['memasukkan', 'put into'] },
      ],
    },
    examples: [
      {
        context: ['Seminar daring', 'Online seminar'],
        ja: '講演会[こうえんかい]の事前[じぜん]申[もう]し込[こ]みは、今週[こんしゅう]の日曜日[にちようび]までとなっております。',
        translation: ['Pendaftaran awal seminar dibuka hingga hari Minggu pekan ini.', 'Advance registration for the lecture is open through this Sunday.'],
      },
      {
        context: ['Lomba lari', 'Marathon'],
        ja: '人気[にんき]の大会[たいかい]なので、申[もう]し込[こ]みが始[はじ]まって三十分[さんじゅっぷん]で満員[まんいん]になりました。',
        translation: ['Karena lombanya populer, kuota langsung penuh 30 menit setelah pendaftaran dibuka.', 'Because it’s a popular race, it filled up thirty minutes after registration opened.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 申[もう]し込[こ]み.', 'Choose the correct reading for 申[もう]し込[こ]み.'],
        '申[もう]し込[こ]み',
        [
          ['もうしこみ', 'もうしこみ'],
          ['もしこみ', 'もしこみ'],
          ['もうしごみ', 'もうしごみ'],
          ['しんこみ', 'しんこみ'],
        ],
        0,
        [
          ['Benar! 申し込み dibaca もうしこみ.', 'Correct! 申し込み is read もうしこみ.'],
          ['Vokal panjang もう diperlukan: もうしこみ.', 'The long vowel もう is required: もうしこみ.'],
          ['込 dibaca tanpa dakuten こみ.', '込 is unvoiced こみ.'],
          ['申 memakai kun-yomi もう(し).', '申 uses the kun-yomi もう(し).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Karena peminat kelas memasak sangat banyak, pendaftaran ditutup lebih awal dari jadwal. Lengkapi kalimatnya.', 'Because so many people wanted to join the cooking class, registration closed ahead of schedule. Complete the sentence.'],
        '定員[ていいん]を超[こ]えたため、料理[りょうり]教室[きょうしつ]の（　）は終了[しゅうりょう]いたしました。',
        [
          ['申[もう]し込[こ]み', '申[もう]し込[こ]み'],
          ['非常口[ひじょうぐち]', '非常口[ひじょうぐち]'],
          ['閉館[へいかん]', '閉館[へいかん]'],
          ['避難[ひなん]', '避難[ひなん]'],
        ],
        0,
        [
          ['Benar! 申し込みは終了いたしました berarti pendaftaran telah ditutup.', 'Correct! 申し込みは終了いたしました means registration has closed.'],
          ['非常口 berarti pintu darurat.', '非常口 means emergency exit.'],
          ['閉館 berarti gedung tutup.', '閉館 means closing of a building.'],
          ['避難 berarti evakuasi.', '避難 means evacuation.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V672',
    meaning: ['masuk ke lokasi acara / area berbayar', 'admission; entrance (to a venue / event)'],
    usage: [
      'Menyebut masuknya penonton atau pengunjung ke stadion, gedung konser, pameran, atau taman hiburan (入場無料 = tiket masuk gratis, 入場料 = biaya masuk, 入場する).',
      'Refers to entering a stadium, concert hall, exhibition, or theme park (入場無料 = free admission, 入場料 = admission fee, 入場する).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '小学生[しょうがくせい]以下[いか]は入場[にゅうじょう]無料[むりょう]だ', translation: ['gratis masuk bagi anak SD ke bawah', 'admission is free for elementary school age and younger'] },
        { ja: 'チケットを提示[ていじ]して入場[にゅうじょう]する', translation: ['masuk lokasi dengan menunjukkan tiket', 'to enter the venue by showing a ticket'] },
      ],
      kanjiLinks: [
        { character: '入', meaning: ['masuk', 'enter'] },
        { character: '場', meaning: ['tempat; arena', 'venue; grounds'] },
      ],
    },
    examples: [
      {
        context: ['Pameran seni', 'Art show'],
        ja: 'この市民[しみん]写真展[しゃしんてん]はどなたでも入場[にゅうじょう]無料[むりょう]でご覧[らん]いただけます。',
        translation: ['Pameran foto warga ini dapat dinikmati siapa saja dengan tiket masuk gratis.', 'Anyone can view this community photo exhibition with free admission.'],
      },
      {
        context: ['Pembukaan olahraga', 'Sports opening'],
        ja: '音楽[おんがく]に合[あ]わせて、各国[かっこく]の選手[せんしゅ]団[だん]がスタジアムへ入場[にゅうじょう]しました。',
        translation: ['Diiringi musik, kontingen atlet dari berbagai negara memasuki stadion.', 'To the accompaniment of music, the athletes from each country marched into the stadium.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 入場[にゅうじょう].', 'Choose the correct reading for 入場[にゅうじょう].'],
        '入場[にゅうじょう]',
        [
          ['にゅうじょう', 'にゅうじょう'],
          ['いりば', 'いりば'],
          ['にゅじょう', 'にゅじょう'],
          ['にゅうしょう', 'にゅうしょう'],
        ],
        0,
        [
          ['Benar! 入場 dibaca にゅうじょう.', 'Correct! 入場 is read にゅうじょう.'],
          ['Kata majemuk ini memakai on-yomi にゅうじょう.', 'This compound uses the on-yomi reading にゅうじょう.'],
          ['入 memakai vokal panjang にゅう.', '入 has a long vowel にゅう.'],
          ['場 dibaca bersuara じょう, bukan しょう.', '場 is voiced じょう, not しょう.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Papan di gerbang festival menyatakan bahwa pengunjung tidak dipungut biaya masuk. Lengkapi kalimatnya.', 'A sign at the festival gate announces that entry is free of charge. Complete the sentence.'],
        '本日[ほんじつ]の地域[ちいき]フェスティバルは（　）無料[むりょう]ですので、お気軽[きがる]にお立[た]ち寄[よ]りください。',
        [
          ['入場[にゅうじょう]', '入場[にゅうじょう]'],
          ['退場[たいじょう]', '退場[たいじょう]'],
          ['閉鎖[へいさ]', '閉鎖[へいさ]'],
          ['延期[えんき]', '延期[えんき]'],
        ],
        0,
        [
          ['Benar! 入場無料 berarti masuk gratis.', 'Correct! 入場無料 means free admission.'],
          ['退場 berarti keluar dari tempat acara.', '退場 means exit/leaving the venue.'],
          ['閉鎖 berarti penutupan akses.', '閉鎖 means closure.'],
          ['延期 berarti penundaan.', '延期 means postponement.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V673',
    meaning: ['keluar dari lokasi acara / arena; kartu merah (olahraga)', 'leaving a venue; exit; ejection (sports)'],
    usage: [
      'Lawan kata dari 入場: keluar dari aula konser, ruang ujian, atau stadion (途中退場 = keluar di tengah acara). Dalam olahraga seperti sepak bola, juga berarti dikeluarkan wasit (退場処分).',
      'Antonym of 入場: exiting a concert hall, exam room, or stadium (途中退場 = leaving partway through). In sports like soccer, also means being sent off / ejected.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '係員[かかりいん]の誘導[ゆうどう]に従[したが]って順番[じゅんばん]に退場[たいじょう]する', translation: ['keluar secara bergiliran mengikuti arahan petugas', 'to exit in order following staff guidance'] },
        { ja: '試験[しけん]の途中[とちゅう]退場[たいじょう]は認[みと]められていない', translation: ['keluar di tengah ujian tidak diperbolehkan', 'leaving midway through the exam is not permitted'] },
      ],
      kanjiLinks: [
        { character: '退', meaning: ['mundur; keluar', 'retreat; leave'] },
        { character: '場', meaning: ['tempat; arena', 'venue'] },
      ],
    },
    examples: [
      {
        context: ['Seusai konser', 'After a concert'],
        ja: '終演[しゅうえん]後[ご]は出口[でぐち]の混雑[こんざつ]を防[ふせ]ぐため、ブロックごとの規制[きせい]退場[たいじょう]を行[おこな]います。',
        translation: ['Seusai pertunjukan, kami menerapkan keluar bertahap per blok untuk mencegah desak-desakan di pintu keluar.', 'After the show, we will conduct staggered exits by section to prevent crowding at the doors.'],
      },
      {
        context: ['Pertandingan sepak bola', 'Soccer match'],
        ja: '二枚[にまい]目[め]のイエローカードを出[だ]された選手[せんしゅ]が、ピッチから退場[たいじょう]になりました。',
        translation: ['Pemain yang menerima kartu kuning kedua dikeluarkan dari lapangan.', 'The player shown a second yellow card was sent off the pitch.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 退場[たいじょう].', 'Choose the correct reading for 退場[たいじょう].'],
        '退場[たいじょう]',
        [
          ['たいじょう', 'たいじょう'],
          ['だいじょう', 'だいじょう'],
          ['たいば', 'たいば'],
          ['しりぞじょう', 'しりぞじょう'],
        ],
        0,
        [
          ['Benar! 退場 dibaca たいじょう.', 'Correct! 退場 is read たいじょう.'],
          ['退 dibaca tanpa dakuten たい.', '退 is unvoiced たい.'],
          ['場 pada kata majemuk ini memakai on-yomi じょう.', '場 takes the on-yomi じょう here.'],
          ['Kata ini memakai bacaan on-yomi たいじょう.', 'This compound uses the on-yomi reading たいじょう.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Dalam peraturan ujian bahasa Jepang tertulis bahwa peserta tidak boleh meninggalkan ruangan sebelum bel selesai berbunyi. Lengkapi kalimatnya.', 'Exam rules state that test-takers may not leave the room before the final bell. Complete the sentence.'],
        '終了[しゅうりょう]の合図[あいず]があるまで、試験[しけん]室[しつ]からの途中[とちゅう]（　）はできません。',
        [
          ['退場[たいじょう]', '退場[たいじょう]'],
          ['開場[かいじょう]', '開場[かいじょう]'],
          ['配布[はいふ]', '配布[はいふ]'],
          ['記入[きにゅう]', '記入[きにゅう]'],
        ],
        0,
        [
          ['Benar! 途中退場 berarti keluar dari ruangan/acara sebelum selesai.', 'Correct! 途中退場 means leaving a room or event partway through.'],
          ['開場 berarti pintu lokasi dibuka.', '開場 means doors opening.'],
          ['配布 berarti pembagian.', '配布 means distribution.'],
          ['記入 berarti pengisian formulir.', '記入 means filling in a form.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V674',
    meaning: ['pintu lokasi dibuka (untuk penonton masuk)', 'opening of doors (to a venue)'],
    usage: [
      'Menyebut waktu pintu gedung konser, teater, atau stadion dibuka agar penonton dapat masuk dan duduk sebelum pertunjukan dimulai (開演 = acara dimulai).',
      'Refers to the time doors open so audiences can enter and take seats before the show begins (開演 = curtain/start time).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '開場[かいじょう]は十七時[じゅうしちじ]、開演[かいえん]は十八時[じゅうはちじ]だ', translation: ['pintu dibuka pukul 17.00, pertunjukan mulai pukul 18.00', 'doors open at 5:00 p.m., show starts at 6:00 p.m.'] },
        { ja: '開場[かいじょう]前[まえ]から長[なが]い列[れつ]ができる', translation: ['antrean panjang sudah terbentuk sebelum pintu dibuka', 'a long line forms before doors open'] },
      ],
      trap: {
        wrong: ['コンサートの開場は駅前のホールです。', 'コンサートの開場は駅前のホールです。'],
        right: ['コンサートの会場は駅前のホールです。', 'コンサートの会場は駅前のホールです。'],
        note: [
          'Hati-hati homofon かいじょう! 会場 (会 = berkumpul) berarti “lokasi/tempat acara”, sedangkan 開場 (開 = buka) berarti “pintu lokasi dibuka”.',
          'Watch out for the homophone かいじょう! 会場 (会 = meet) means “venue/location,” while 開場 (開 = open) means “doors opening.”',
        ],
      },
      kanjiLinks: [
        { character: '開', meaning: ['membuka', 'open'] },
        { character: '場', meaning: ['tempat; arena', 'venue'] },
      ],
    },
    examples: [
      {
        context: ['Tiket konser', 'Concert ticket'],
        ja: '開演[かいえん]の三十分[さんじゅっぷん]前[まえ]に開場[かいじょう]しますので、余裕[よゆう]を持[も]ってお越[こ]しください。',
        translation: ['Pintu dibuka tiga puluh menit sebelum pertunjukan dimulai, jadi silakan datang dengan waktu luang.', 'Doors open thirty minutes before the show begins, so please arrive with time to spare.'],
      },
      {
        context: ['Pameran teknologi', 'Tech expo'],
        ja: '午前[ごぜん]九時[くじ]の開場[かいじょう]と同時[どうじ]に、多[おお]くの来場者[らいじょうしゃ]が展示[てんじ]ブースへ向[む]かいました。',
        translation: ['Begitu pintu dibuka pukul sembilan pagi, banyak pengunjung langsung menuju stan pameran.', 'As soon as the doors opened at 9 a.m., crowds of visitors headed for the exhibition booths.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih kanji yang tepat untuk “pintu lokasi dibuka” (かいじょう).', 'Choose the right kanji for “doors opening” (かいじょう).'],
        'かいじょう (pintu lokasi dibuka / doors opening)',
        [
          ['開場[かいじょう]', '開場[かいじょう]'],
          ['会場[かいじょう]', '会場[かいじょう]'],
          ['海上[かいじょう]', '海上[かいじょう]'],
          ['開講[かいこう]', '開講[かいこう]'],
        ],
        0,
        [
          ['Benar! 開場 memakai kanji 開 (membuka) + 場 (arena/tempat).', 'Correct! 開場 uses 開 (open) + 場 (venue).'],
          ['会場 berarti lokasi/tempat acara.', '会場 means the event venue itself.'],
          ['海上 berarti di atas laut.', '海上 means at sea.'],
          ['開講 dibaca かいこう (dimulainya kursus).', '開講 is read かいこう (opening of a course).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Pada tiket resital piano tertulis dua waktu: pukul 18.30 pintu dibuka dan pukul 19.00 pertunjukan dimulai. Lengkapi teks tiketnya.', 'A piano recital ticket lists two times: doors at 6:30 p.m. and performance at 7:00 p.m. Complete the ticket line.'],
        '十八時[じゅうはちじ]三十分[さんじゅっぷん]（　） ／ 十九時[じゅうくじ]開演[かいえん]',
        [
          ['開場[かいじょう]', '開場[かいじょう]'],
          ['閉館[へいかん]', '閉館[へいかん]'],
          ['中止[ちゅうし]', '中止[ちゅうし]'],
          ['避難[ひなん]', '避難[ひなん]'],
        ],
        0,
        [
          ['Benar! 開場 (pintu dibuka) selalu berpasangan dengan 開演 (pertunjukan dimulai) pada tiket.', 'Correct! 開場 (doors open) regularly pairs with 開演 (curtain/start) on tickets.'],
          ['閉館 berarti gedung tutup.', '閉館 means building closing.'],
          ['中止 berarti pembatalan.', '中止 means cancellation.'],
          ['避難 berarti evakuasi.', '避難 means evacuation.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V675',
    meaning: ['gedung fasilitas umum tutup (jam tutup / tutup permanen)', 'closing of a public building (museum, library, hall)'],
    usage: [
      'Menyebut waktu tutup harian (atau penutupan permanen) bagi bangunan fasilitas umum berakhiran 館 seperti perpustakaan (図書館), museum (博物館・美術館), atau akuarium (水族館).',
      'Refers to daily closing time (or permanent closure) of public buildings ending in 館 such as libraries, museums, or aquariums.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '閉館[へいかん]の十五分[じゅうごふん]前[まえ]に音楽[おんがく]が流[なが]れる', translation: ['musik penutup diputar 15 menit sebelum gedung tutup', 'closing music plays 15 minutes before the building closes'] },
        { ja: '午後[ごご]五時[ごじ]に閉館[へいかん]する', translation: ['tutup pada pukul lima sore', 'to close at 5:00 p.m.'] },
      ],
      nuance: [
        {
          compareTerm: '閉店',
          diff: [
            '閉館 dipakai untuk gedung umum (museum, perpustakaan, balai), sedangkan 閉店 untuk toko/restoran (店). Untuk libur sementara seharian pada fasilitas 館, pakai 休館.',
            '閉館 is for public halls/museums/libraries (館), while 閉店 is for shops/restaurants (店). For a temporary day-off closure of a hall, use 休館.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '閉', meaning: ['menutup', 'close'] },
        { character: '館', meaning: ['gedung umum', 'hall; public building'] },
      ],
    },
    examples: [
      {
        context: ['Di museum seni', 'At an art museum'],
        ja: '金曜日[きんようび]だけは夜間[やかん]開館[かいかん]をしており、午後[ごご]八時[はちじ]まで閉館[へいかん]時間が延[の]びます。',
        translation: ['Khusus hari Jumat buka hingga malam, sehingga jam tutup museum diperpanjang sampai pukul delapan malam.', 'On Fridays only, the museum has evening hours and extends closing time until 8 p.m.'],
      },
      {
        context: ['Di perpustakaan', 'At the library'],
        ja: 'まもなく閉館[へいかん]の時間[じかん]ですので、貸[か]し出[だ]しの手続[てつづ]きをお済[す]ませください。',
        translation: ['Sebentar lagi waktu tutup perpustakaan, harap segera selesaikan peminjaman buku Anda.', 'Closing time is approaching, so please complete your book checkouts.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 閉館[へいかん].', 'Choose the correct reading for 閉館[へいかん].'],
        '閉館[へいかん]',
        [
          ['へいかん', 'へいかん'],
          ['べいかん', 'べいかん'],
          ['へいがん', 'へいがん'],
          ['とじかん', 'とじかん'],
        ],
        0,
        [
          ['Benar! 閉館 dibaca へいかん.', 'Correct! 閉館 is read へいかん.'],
          ['閉 dibaca tanpa dakuten へい.', '閉 is unvoiced へい.'],
          ['館 dibaca tanpa dakuten かん.', '館 is unvoiced かん.'],
          ['Kata majemuk ini memakai on-yomi へいかん.', 'This compound uses the on-yomi reading へいかん.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Pengumuman pengeras suara di akuarium mengingatkan pengunjung bahwa gedung tutup pukul 18.00. Lengkapi kalimatnya.', 'An aquarium loudspeaker reminds visitors that the building closes at 6 p.m. Complete the sentence.'],
        '本日[ほんじつ]の水族館[すいぞくかん]は午後[ごご]六時[ろくじ]をもちまして（　）いたします。',
        [
          ['閉館[へいかん]', '閉館[へいかん]'],
          ['閉店[へいてん]', '閉店[へいてん]'],
          ['開講[かいこう]', '開講[かいこう]'],
          ['公表[こうひょう]', '公表[こうひょう]'],
        ],
        0,
        [
          ['Benar! Untuk 水族館 (berakhiran 館), gunakan 閉館.', 'Correct! For 水族館 (ending in 館), use 閉館.'],
          ['閉店 dipakai untuk toko/restoran (店), bukan 館.', '閉店 is for shops/restaurants (店), not 館.'],
          ['開講 berarti dimulainya kursus.', '開講 means opening of a course.'],
          ['公表 berarti pengumuman publik.', '公表 means public announcement.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V676',
    meaning: ['tutup sementara / libur operasional (gedung umum)', 'temporary closure; closed day (public building)'],
    usage: [
      'Menyebut hari libur rutin atau penutupan sementara perpustakaan, museum, atau pusat olahraga karena perawatan/renovasi (休館日 = hari tutup rutin).',
      'Refers to regular closed days or temporary closure of a library, museum, or civic hall for maintenance or renovations (休館日 = closed day).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '毎週[まいしゅう]月曜日[げつようび]は定例[ていれい]の休館[きゅうかん]日[び]だ', translation: ['setiap hari Senin adalah hari libur rutin gedung', 'every Monday is a regular closed day'] },
        { ja: '改修[かいしゅう]工事[こうじ]のため一か月[いっかげつ]休館[きゅうかん]する', translation: ['tutup sementara selama satu bulan karena renovasi', 'to close for one month for renovation work'] },
      ],
      kanjiLinks: [
        { character: '休', meaning: ['libur; istirahat', 'rest; closed'] },
        { character: '館', meaning: ['gedung umum', 'public hall'] },
      ],
    },
    examples: [
      {
        context: ['Rencana jalan-jalan', 'Weekend outing'],
        ja: '美術館[びじゅつかん]へ出[で]かける前[まえ]に、ウェブサイトで休館[きゅうかん]日[び]でないか調[しら]べておきました。',
        translation: ['Sebelum berangkat ke museum seni, saya mengecek di situs web apakah hari itu bukan hari tutup.', 'Before heading to the art museum, I checked the website to make sure it wasn’t a closed day.'],
      },
      {
        context: ['Pengumuman perpustakaan', 'Library notice'],
        ja: '蔵書[ぞうしょ]点検[てんけん]のため、来週[らいしゅう]の火曜日[かようび]から木曜日[もくようび]まで臨時[りんじ]休館[きゅうかん]となります。',
        translation: ['Karena inventarisasi buku, perpustakaan tutup sementara dari Selasa hingga Kamis pekan depan.', 'Due to book inventory inspection, the library will be temporarily closed from Tuesday to Thursday next week.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 休館[きゅうかん].', 'Choose the correct reading for 休館[きゅうかん].'],
        '休館[きゅうかん]',
        [
          ['きゅうかん', 'きゅうかん'],
          ['きゅかん', 'きゅかん'],
          ['やすみかん', 'やすみかん'],
          ['ぎゅうかん', 'ぎゅうかん'],
        ],
        0,
        [
          ['Benar! 休館 dibaca きゅうかん.', 'Correct! 休館 is read きゅうかん.'],
          ['休 memakai vokal panjang きゅう.', '休 has a long vowel きゅう.'],
          ['Kata majemuk ini memakai on-yomi きゅうかん.', 'This compound uses the on-yomi きゅうかん.'],
          ['休 dibaca tanpa dakuten きゅう.', '休 is unvoiced きゅう.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Gedung olahraga kota libur sepanjang hari setiap hari Rabu untuk pembersihan rutin. Lengkapi kalimatnya.', 'The municipal gym is closed all day every Wednesday for routine cleaning. Complete the sentence.'],
        '市民[しみん]体育館[たいいくかん]は毎週[まいしゅう]水曜日[すいようび]が（　）日[び]となっております。',
        [
          ['休館[きゅうかん]', '休館[きゅうかん]'],
          ['開店[かいてん]', '開店[かいてん]'],
          ['入館[にゅうかん]', '入館[にゅうかん]'],
          ['開場[かいじょう]', '開場[かいじょう]'],
        ],
        0,
        [
          ['Benar! 休館日 berarti hari tutup/libur operasional fasilitas umum.', 'Correct! 休館日 means a scheduled closed day for a public hall/building.'],
          ['開店 berarti toko buka.', '開店 means shop opening.'],
          ['入館 berarti masuk gedung.', '入館 means entering a building.'],
          ['開場 berarti pintu dibuka.', '開場 means doors opening.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V677',
    meaning: ['jam operasional; jam buka usaha', 'business hours; opening hours'],
    usage: [
      'Menyebut rentang waktu buka toko, restoran, bank, atau layanan komersial (営業時間外 = di luar jam operasional).',
      'Refers to the daily operating hours of shops, restaurants, banks, or businesses (営業時間外 = outside business hours).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '土日[どにち]祝日[しゅくじつ]の営業時間[えいぎょうじかん]を確認[かくにん]する', translation: ['mengecek jam buka akhir pekan dan hari libur nasional', 'to check business hours on weekends and holidays'] },
        { ja: '営業時間[えいぎょうじかん]を延長[えんちょう]する', translation: ['memperpanjang jam operasional', 'to extend business hours'] },
      ],
      kanjiLinks: [
        { character: '営', meaning: ['menjalankan usaha', 'operate; manage'] },
        { character: '業', meaning: ['bisnis; usaha', 'business'] },
        { character: '時', meaning: ['waktu', 'time'] },
        { character: '間', meaning: ['rentang', 'interval'] },
      ],
    },
    examples: [
      {
        context: ['Di restoran', 'At a restaurant'],
        ja: 'こちらのラーメン屋[や]は、営業時間[えいぎょうじかん]が深夜[しんや]二時[にじ]までなので仕事[しごと]帰[かえ]りによく寄[よ]ります。',
        translation: ['Kedai ramen ini buka sampai pukul dua dini hari, jadi saya sering mampir sepulang kerja.', 'This ramen shop’s business hours run until 2 a.m., so I often stop by after work.'],
      },
      {
        context: ['Pesan telepon otomatis', 'Automated phone message'],
        ja: 'ただいま営業時間[えいぎょうじかん]外[がい]のため、明日[あした]の午前[ごぜん]九時[くじ]以降[いこう]におかけ直[なお]しください。',
        translation: ['Saat ini di luar jam operasional; silakan hubungi kembali besok mulai pukul sembilan pagi.', 'We are currently outside business hours; please call back after 9 a.m. tomorrow.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 営業時間[えいぎょうじかん].', 'Choose the correct reading for 営業時間[えいぎょうじかん].'],
        '営業時間[えいぎょうじかん]',
        [
          ['えいぎょうじかん', 'えいぎょうじかん'],
          ['えいきょうじかん', 'えいきょうじかん'],
          ['えぎょうじかん', 'えぎょうじかん'],
          ['えいごうじかん', 'えいごうじかん'],
        ],
        0,
        [
          ['Benar! 営業時間 dibaca えいぎょうじかん.', 'Correct! 営業時間 is read えいぎょうじかん.'],
          ['えいきょう adalah 影響 (pengaruh)! 営業 memakai ぎょう.', 'えいきょう is 影響 (influence)! 営業 uses voiced ぎょう.'],
          ['営 memakai vokal panjang えい.', '営 has the long vowel えい.'],
          ['業 di sini dibaca ぎょう, bukan ごう.', '業 is read ぎょう here, not ごう.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Sebuah kafe mengubah jam bukanya selama musim dingin sehingga tutup satu jam lebih awal. Lengkapi kalimatnya.', 'A café adjusts its winter hours so that it closes an hour earlier. Complete the sentence.'],
        '冬季[とうき]の間[あいだ]は（　）が短縮[たんしゅく]され、夕方[ゆうがた]六時[ろくじ]までの営業[えいぎょう]となります。',
        [
          ['営業時間[えいぎょうじかん]', '営業時間[えいぎょうじかん]'],
          ['非常口[ひじょうぐち]', '非常口[ひじょうぐち]'],
          ['注意書[ちゅういが]き', '注意書[ちゅういが]き'],
          ['申込書[もうしこみしょ]', '申込書[もうしこみしょ]'],
        ],
        0,
        [
          ['Benar! 営業時間が短縮される berarti jam operasional diperpendek.', 'Correct! 営業時間が短縮される means business hours are shortened.'],
          ['非常口 berarti pintu darurat.', '非常口 means emergency exit.'],
          ['注意書き berarti peringatan tertulis.', '注意書き means cautionary note.'],
          ['申込書 berarti formulir pendaftaran.', '申込書 means application form.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V678',
    meaning: ['toko buka (harian maupun pembukaan toko baru)', 'opening of a shop (daily or grand opening)'],
    usage: [
      'Menyatakan toko/restoran mulai buka setiap hari (朝十時に開店する) atau baru pertama kali diresmikan/dibuka untuk usaha (新規開店 = grand opening).',
      'Refers both to a shop opening for the day (朝十時に開店する) and to a brand-new shop launching for business (新規開店 = grand opening).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '開店[かいてん]記念[きねん]セールを開催[かいさい]する', translation: ['mengadakan obral perayaan pembukaan toko', 'to hold a grand-opening sale'] },
        { ja: '開店[かいてん]と同時[どうじ]に客[きゃく]が押[お]し寄[よ]せる', translation: ['pembeli berbondong-bondong datang begitu toko buka', 'customers rush in the moment the shop opens'] },
      ],
      kanjiLinks: [
        { character: '開', meaning: ['membuka', 'open'] },
        { character: '店', meaning: ['toko', 'shop; store'] },
      ],
    },
    examples: [
      {
        context: ['Toko baru', 'New shop'],
        ja: '駅[えき]の近[ちか]くに評判[ひょうばん]のベーカリーが開店[かいてん]したので、さっそく行[い]ってみました。',
        translation: ['Karena toko roti terkenal baru buka di dekat stasiun, saya langsung mampir mencobanya.', 'A popular bakery just opened near the station, so I went to check it out right away.'],
      },
      {
        context: ['Toserba', 'Department store'],
        ja: '福袋[ふくぶくろ]を買[か]うために、元日[がんじつ]の朝[あさ]は開店[かいてん]の一時間[いちじかん]前[まえ]から並[なら]びました。',
        translation: ['Demi membeli tas kejutan Tahun Baru, saya mengantre sejak sejam sebelum toko buka.', 'To buy a New Year’s lucky bag, I lined up an hour before the store opened.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 開店[かいてん].', 'Choose the correct reading for 開店[かいてん].'],
        '開店[かいてん]',
        [
          ['かいてん', 'かいてん'],
          ['あきみせ', 'あきみせ'],
          ['がいてん', 'がいてん'],
          ['かいでん', 'かいでん'],
        ],
        0,
        [
          ['Benar! 開店 dibaca かいてん.', 'Correct! 開店 is read かいてん.'],
          ['Kata majemuk ini memakai on-yomi かいてん.', 'This compound uses the on-yomi reading かいてん.'],
          ['開 dibaca tanpa dakuten かい.', '開 is unvoiced かい.'],
          ['店 dibaca tanpa dakuten てん.', '店 is unvoiced てん.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Sebuah kedai kopi baru memasang karangan bunga ucapan selamat di depan pintunya pada hari pertama buka. Lengkapi kalimatnya.', 'A new coffee shop displays congratulatory flowers outside its door on opening day. Complete the sentence.'],
        '商店街[しょうてんがい]の角[かど]に、自家[じか]焙煎[ばいせん]のカフェが今週[こんしゅう]（　）しました。',
        [
          ['開店[かいてん]', '開店[かいてん]'],
          ['閉館[へいかん]', '閉館[へいかん]'],
          ['休館[きゅうかん]', '休館[きゅうかん]'],
          ['避難[ひなん]', '避難[ひなん]'],
        ],
        0,
        [
          ['Benar! カフェが開店しました berarti kafe baru buka/resmi beroperasi.', 'Correct! カフェが開店しました means the café opened for business.'],
          ['閉館 berarti gedung umum tutup.', '閉館 means closing of a public hall.'],
          ['休館 berarti gedung libur sementara.', '休館 means temporary hall closure.'],
          ['避難 berarti evakuasi.', '避難 means evacuation.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V679',
    meaning: ['toko tutup (jam tutup harian / tutup usaha permanen)', 'closing of a shop (daily or permanently)'],
    usage: [
      'Lawan kata dari 開店: bisa berarti jam tutup harian toko/restoran (閉店時間) maupun penutupan usaha secara permanen (閉店セール = obral cuci gudang tutup toko).',
      'Antonym of 開店: means either daily closing time for a shop (閉店時間) or going out of business permanently (閉店セール = closing-down sale).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '閉店[へいてん]セールで全品[ぜんぴん]半額[はんがく]になる', translation: ['semua barang diskon setengah harga pada obral tutup toko', 'everything is half off at the closing-down sale'] },
        { ja: '閉店[へいてん]ギリギリに店[みせ]へ駆[か]け込[こ]む', translation: ['berlari masuk tepat sebelum toko tutup', 'to dash into the shop just before closing time'] },
      ],
      kanjiLinks: [
        { character: '閉', meaning: ['menutup', 'close'] },
        { character: '店', meaning: ['toko', 'shop; store'] },
      ],
    },
    examples: [
      {
        context: ['Kabar sedih lokal', 'Local news'],
        ja: '子供[こども]のころから通[かよ]っていた昔[むかし]ながらの本屋[ほんや]さんが、今月末[こんげつまつ]で閉店[へいてん]するそうです。',
        translation: ['Kabarnya toko buku lama langganan sejak kecil akan tutup permanen akhir bulan ini.', 'I heard the old neighborhood bookstore I’ve visited since childhood is closing for good at the end of this month.'],
      },
      {
        context: ['Supermarket malam', 'Evening grocery'],
        ja: '閉店[へいてん]の一時間[いちじかん]前[まえ]になると、お総菜[そうざい]コーナーに割引[わりびき]シールが貼[は]られます。',
        translation: ['Satu jam sebelum toko tutup, stiker diskon ditempel di bagian lauk siap saji.', 'An hour before closing, discount stickers go on the prepared-food section.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 閉店[へいてん].', 'Choose the correct reading for 閉店[へいてん].'],
        '閉店[へいてん]',
        [
          ['へいてん', 'へいてん'],
          ['かいてん', 'かいてん'],
          ['べいてん', 'べいてん'],
          ['へいでん', 'へいでん'],
        ],
        0,
        [
          ['Benar! 閉店 dibaca へいてん.', 'Correct! 閉店 is read へいてん.'],
          ['かいてん adalah 開店 (toko buka).', 'かいてん is 開店 (shop opening).'],
          ['閉 dibaca tanpa dakuten へい.', '閉 is unvoiced へい.'],
          ['店 dibaca tanpa dakuten てん.', '店 is unvoiced てん.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda tiba di toko elektronik pukul 20.55 padahal jam tutupnya pukul 21.00. Lengkapi kalimatnya.', 'You reach the electronics store at 8:55 p.m. when it closes at 9:00 p.m. Complete the sentence.'],
        '（　）まであと五分[ごふん]しかなかったので、急[いそ]いで電池[でんち]だけ買[か]いました。',
        [
          ['閉店[へいてん]', '閉店[へいてん]'],
          ['開講[かいこう]', '開講[かいこう]'],
          ['入館[にゅうかん]', '入館[にゅうかん]'],
          ['配布[はいふ]', '配布[はいふ]'],
        ],
        0,
        [
          ['Benar! 閉店まであと五分 berarti tinggal lima menit lagi sebelum toko tutup.', 'Correct! 閉店まであと五分 means only five minutes left until the store closes.'],
          ['開講 berarti dimulainya kursus.', '開講 means start of a course.'],
          ['入館 berarti masuk gedung umum.', '入館 means entering a public building.'],
          ['配布 berarti pembagian.', '配布 means distribution.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V680',
    meaning: ['loket layanan; meja pelayanan; titik kontak', 'service counter; ticket window; point of contact'],
    usage: [
      'Menyebut loket fisik di stasiun, kantor pos, bank, atau balai kota (みどりの窓口 = loket tiket JR), maupun saluran layanan konsumen (お問い合わせ窓口).',
      'Refers to a service counter/window at a station, post office, bank, or city hall, as well as a customer contact desk (お問い合わせ窓口).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '市役所[しやくしょ]の住民[じゅうみん]登録[とうろく]窓口[まどぐち]で手続[てつづ]きする', translation: ['mengurus administrasi di loket kependudukan balai kota', 'to complete paperwork at the city hall resident counter'] },
        { ja: 'お客様[きゃくさま]相談[そうだん]窓口[まどぐち]へ連絡[れんらく]する', translation: ['menghubungi meja layanan konsultasi pelanggan', 'to contact the customer support desk'] },
      ],
      kanjiLinks: [
        { character: '窓', meaning: ['jendela; loket', 'window'] },
        { character: '口', meaning: ['pintu; saluran', 'opening; entrance'] },
      ],
    },
    examples: [
      {
        context: ['Di stasiun kereta', 'At the train station'],
        ja: '券売機[けんばいき]の操作[そうさ]がわからなかったので、駅[えき]の窓口[まどぐち]で特急券[とっきゅうけん]を買[か]いました。',
        translation: ['Karena bingung memakai mesin tiket, saya membeli tiket kereta ekspres di loket stasiun.', 'I wasn’t sure how to operate the ticket machine, so I bought the express ticket at the station counter.'],
      },
      {
        context: ['Di balai kota', 'At city hall'],
        ja: '番号札[ばんごうふだ]を取[と]って、ご自身[じしん]の番号[ばんごう]が呼[よ]ばれたら三番[さんばん]窓口[まどぐち]へお越[こ]しください。',
        translation: ['Silakan ambil nomor antrean, lalu datang ke loket tiga saat nomor Anda dipanggil.', 'Please take a number ticket and come to Counter 3 when your number is called.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 窓口[まどぐち].', 'Choose the correct reading for 窓口[まどぐち].'],
        '窓口[まどぐち]',
        [
          ['まどぐち', 'まどぐち'],
          ['まどくち', 'まどくち'],
          ['そうこう', 'そうこう'],
          ['まとぐち', 'まとぐち'],
        ],
        0,
        [
          ['Benar! 口 mengalami rendaku menjadi ぐち: まどぐち.', 'Correct! 口 undergoes rendaku to ぐち: まどぐち.'],
          ['口 pada kata majemuk ini bersuara ぐち, bukan くち.', '口 is voiced ぐち here, not くち.'],
          ['Kata ini memakai bacaan kun-yomi まどぐち.', 'This compound uses the kun-yomi まどぐち.'],
          ['窓 dibaca まど, bukan まと.', '窓 is read まど, not まと.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Di kantor pos, Anda ingin mengirim paket ke luar negeri sehingga mengantre di meja pelayanan pos internasional. Lengkapi kalimatnya.', 'At the post office, you line up at the service counter to mail a package overseas. Complete the sentence.'],
        '国際[こくさい]郵便[ゆうびん]を送[おく]るため、郵便局[ゆうびんきょく]の（　）に並[なら]びました。',
        [
          ['窓口[まどぐち]', '窓口[まどぐち]'],
          ['非常口[ひじょうぐち]', '非常口[ひじょうぐち]'],
          ['注意書[ちゅういが]き', '注意書[ちゅういが]き'],
          ['詳細[しょうさい]', '詳細[しょうさい]'],
        ],
        0,
        [
          ['Benar! 郵便局の窓口 berarti loket pelayanan kantor pos.', 'Correct! 郵便局の窓口 means the post office service counter.'],
          ['非常口 berarti pintu darurat.', '非常口 means emergency exit.'],
          ['注意書き berarti catatan peringatan.', '注意書き means cautionary note.'],
          ['詳細 berarti perincian.', '詳細 means details.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V681',
    meaning: ['sasaran; target peserta; yang memenuhi syarat', 'target; subject; eligible group'],
    usage: [
      'Menyebut kelompok orang, usia, atau barang yang menjadi sasaran suatu program, diskon, atau aturan (対象者 = pihak yang berhak/menjadi sasaran, 対象外 = di luar cakupan/tidak termasuk).',
      'Refers to the people, age group, or items covered by a program, discount, or rule (対象者 = eligible person, 対象外 = excluded / not eligible).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '二十歳[はたち]以上[いじょう]を対象[たいしょう]とした講座[こうざ]', translation: ['kursus yang ditujukan bagi usia 20 tahun ke atas', 'a course aimed at people aged twenty and over'] },
        { ja: '一部[いちぶ]の商品[しょうひん]は割引[わりびき]の対象[たいしょう]外[がい]です', translation: ['sebagian produk tidak termasuk dalam diskon', 'certain items are excluded from the discount'] },
      ],
      kanjiLinks: [
        { character: '対', meaning: ['menghadap; terhadap', 'toward; opposite'] },
        { character: '象', meaning: ['wujud; sasaran', 'object; figure'] },
      ],
    },
    examples: [
      {
        context: ['Syarat beasiswa', 'Scholarship eligibility'],
        ja: 'この奨学金[しょうがくきん]は、市内[しない]の大学[だいがく]に通[かよ]う留学生[りゅうがくせい]が対象[たいしょう]です。',
        translation: ['Beasiswa ini ditujukan bagi mahasiswa internasional yang berkuliah di universitas dalam kota.', 'This scholarship is for international students attending universities in the city.'],
      },
      {
        context: ['Aturan kupon', 'Coupon terms'],
        ja: 'レジでクーポンを出[だ]したら、セール品[ひん]はポイント付与[ふよ]の対象[たいしょう]外[がい]だと説明[せつめい]されました。',
        translation: ['Saat menunjukkan kupon di kasir, saya dijelaskan bahwa barang obral tidak termasuk penerima poin.', 'When I showed my coupon at checkout, the clerk explained that sale items are excluded from earning points.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 対象[たいしょう].', 'Choose the correct reading for 対象[たいしょう].'],
        '対象[たいしょう]',
        [
          ['たいしょう', 'たいしょう'],
          ['だいしょう', 'だいしょう'],
          ['たいぞう', 'たいぞう'],
          ['たいしょ', 'たいしょ'],
        ],
        0,
        [
          ['Benar! 対象 dibaca たいしょう.', 'Correct! 対象 is read たいしょう.'],
          ['対 dibaca tanpa dakuten たい.', '対 is unvoiced たい.'],
          ['ぞう adalah bacaan 象 saat berarti gajah; di sini dibaca しょう.', 'ぞう is the reading for elephant (象); here it is しょう.'],
          ['たいしょ adalah 対処 (penanganan masalah).', 'たいしょ is 対処 (dealing with a problem).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Pada brosur kelas melukis tertulis bahwa pesertanya khusus untuk anak SD hingga SMP. Lengkapi kalimatnya.', 'A painting workshop flyer specifies that it is open to elementary and junior high students. Complete the sentence.'],
        'このワークショップは小学生[しょうがくせい]から中学生[ちゅうがくせい]までを（　）としています。',
        [
          ['対象[たいしょう]', '対象[たいしょう]'],
          ['実施[じっし]', '実施[じっし]'],
          ['延期[えんき]', '延期[えんき]'],
          ['緊急[きんきゅう]', '緊急[きんきゅう]'],
        ],
        0,
        [
          ['Benar! 〜を対象とする berarti menetapkan ... sebagai sasaran/peserta.', 'Correct! 〜を対象とする means to target or make ... eligible.'],
          ['実施 berarti pelaksanaan.', '実施 means implementation.'],
          ['延期 berarti penundaan.', '延期 means postponement.'],
          ['緊急 berarti darurat.', '緊急 means emergency.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V682',
    meaning: ['pertanyaan layanan; permintaan informasi', 'inquiry; question (to a company / office)'],
    usage: [
      'Menyebut pertanyaan yang diajukan kepada perusahaan, instansi, atau panitia lewat telepon, surel, atau formulir kontak (お問い合わせ = kontak / hubungi kami).',
      'Refers to an inquiry made to a business, office, or organizer by phone, email, or web form (お問い合わせ = Contact Us / Inquiries).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: 'メールフォームから問[と]い合[あ]わせを送[おく]る', translation: ['mengirim pertanyaan melalui formulir surel', 'to send an inquiry via the online form'] },
        { ja: '多[おお]くの問[と]い合[あ]わせが寄[よ]せられる', translation: ['menerima banyak pertanyaan masuk', 'to receive a large number of inquiries'] },
      ],
      kanjiLinks: [
        { character: '問', meaning: ['bertanya', 'ask; question'] },
        { character: '合', meaning: ['mencocokkan', 'match; check'] },
      ],
    },
    examples: [
      {
        context: ['Situs web', 'Website'],
        ja: 'ご不明[ふめい]な点[てん]がございましたら、ページ下部[かぶ]のお問[と]い合[あ]わせ窓口[まどぐち]までご連絡[れんらく]ください。',
        translation: ['Jika ada hal yang kurang jelas, silakan hubungi layanan pertanyaan di bagian bawah halaman.', 'If you have any questions, please reach out through the inquiry desk at the bottom of the page.'],
      },
      {
        context: ['Barang tertinggal', 'Lost and found'],
        ja: '電車[でんしゃ]に傘[かさ]を忘[わす]れたので、駅[えき]の案内[あんない]センターへ電話[でんわ]で問[と]い合[あ]わせをしました。',
        translation: ['Karena payung saya tertinggal di kereta, saya menelepon pusat informasi stasiun untuk menanyakannya.', 'I left my umbrella on the train, so I called the station information center to inquire about it.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 問[と]い合[あ]わせ.', 'Choose the correct reading for 問[と]い合[あ]わせ.'],
        '問[と]い合[あ]わせ',
        [
          ['といあわせ', 'といあわせ'],
          ['もんあわせ', 'もんあわせ'],
          ['といごうわせ', 'といごうわせ'],
          ['とあわせ', 'とあわせ'],
        ],
        0,
        [
          ['Benar! 問い合わせ dibaca といあわせ.', 'Correct! 問い合わせ is read といあわせ.'],
          ['問 memakai kun-yomi とい, bukan もん.', '問 uses the kun-yomi とい, not もん.'],
          ['合 memakai kun-yomi あ(わせ).', '合 uses the kun-yomi あ(わせ).'],
          ['Huruf い tetap ada: といあわせ.', 'The い is retained: といあわせ.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Setelah pengumuman konser dirilis, banyak penggemar menelepon panitia untuk menanyakan cara membeli tiket. Lengkapi kalimatnya.', 'After the concert announcement, many fans call the organizers asking how to buy tickets. Complete the sentence.'],
        'チケットの購入[こうにゅう]方法[ほうほう]について、朝[あさ]からたくさんのお（　）をいただいています。',
        [
          ['問[と]い合[あ]わせ', '問[と]い合[あ]わせ'],
          ['閉鎖[へいさ]', '閉鎖[へいさ]'],
          ['避難[ひなん]', '避難[ひなん]'],
          ['退場[たいじょう]', '退場[たいじょう]'],
        ],
        0,
        [
          ['Benar! お問い合わせをいただく berarti menerima pertanyaan dari pelanggan/masyarakat.', 'Correct! お問い合わせをいただく means to receive inquiries from the public.'],
          ['閉鎖 berarti penutupan akses.', '閉鎖 means closure.'],
          ['避難 berarti evakuasi.', '避難 means evacuation.'],
          ['退場 berarti keluar dari lokasi.', '退場 means exit.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V683',
    meaning: ['darurat; mendesak', 'emergency; urgent'],
    usage: [
      'Menyatakan keadaan mendesak yang perlu penanganan segera seperti gempa, kecelakaan, atau gangguan sistem (緊急連絡先 = kontak darurat, 緊急地震速報 = peringatan dini gempa).',
      'Describes an urgent situation requiring immediate action such as an earthquake, accident, or outage (緊急連絡先 = emergency contact, 緊急地震速報 = earthquake early warning).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '申込書[もうしこみしょ]に緊急[きんきゅう]連絡先[れんらくさき]を記入[きにゅう]する', translation: ['mengisi nomor kontak darurat di formulir pendaftaran', 'to write an emergency contact number on the form'] },
        { ja: '安全[あんぜん]確認[かくにん]のため電車[でんしゃ]が緊急[きんきゅう]停車[ていしゃ]する', translation: ['kereta berhenti darurat demi pemeriksaan keselamatan', 'the train makes an emergency stop for a safety check'] },
      ],
      kanjiLinks: [
        { character: '緊', meaning: ['genting; tegang', 'tense; urgent'] },
        { character: '急', meaning: ['mendesak; cepat', 'urgent; sudden'] },
      ],
    },
    examples: [
      {
        context: ['Pendaftaran asrama', 'Dorm registration'],
        ja: '万が一[まんがいち]のときのために、日本[にほん]国内[こくない]の緊急[きんきゅう]連絡先[れんらくさき]を登録[とうろく]しておいてください。',
        translation: ['Untuk berjaga-jaga jika terjadi sesuatu, daftarkan nomor kontak darurat di Jepang.', 'Just in case of an emergency, please register an emergency contact inside Japan.'],
      },
      {
        context: ['Peringatan ponsel', 'Phone alert'],
        ja: 'スマホから緊急[きんきゅう]地震[じしん]速報[そくほう]の音[おと]が鳴[な]ったので、すぐ机[つくえ]の下[した]に隠[かく]れました。',
        translation: ['Saat alarm peringatan dini gempa berbunyi dari ponsel, saya langsung berlindung di bawah meja.', 'When the earthquake early warning sounded on my phone, I immediately ducked under the desk.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 緊急[きんきゅう].', 'Choose the correct reading for 緊急[きんきゅう].'],
        '緊急[きんきゅう]',
        [
          ['きんきゅう', 'きんきゅう'],
          ['ぎんきゅう', 'ぎんきゅう'],
          ['きんきゅ', 'きんきゅ'],
          ['きんいそぎ', 'きんいそぎ'],
        ],
        0,
        [
          ['Benar! 緊急 dibaca きんきゅう.', 'Correct! 緊急 is read きんきゅう.'],
          ['緊 dibaca tanpa dakuten きん.', '緊 is unvoiced きん.'],
          ['急 memakai vokal panjang きゅう.', '急 has a long vowel きゅう.'],
          ['Kata majemuk ini memakai on-yomi きゅう.', 'This compound uses the on-yomi きゅう.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Sebelum berpartisipasi dalam pendakian gunung, peserta diminta menuliskan nomor keluarga yang bisa dihubungi saat terjadi keadaan mendesak. Lengkapi kalimatnya.', 'Before a mountain hike, participants write down a family phone number to call in case of an urgent situation. Complete the sentence.'],
        'けがや病気[びょうき]に備[そな]えて、（　）連絡先[れんらくさき]をカードに書[か]いておきます。',
        [
          ['緊急[きんきゅう]', '緊急[きんきゅう]'],
          ['詳細[しょうさい]', '詳細[しょうさい]'],
          ['開店[かいてん]', '開店[かいてん]'],
          ['配布[はいふ]', '配布[はいふ]'],
        ],
        0,
        [
          ['Benar! 緊急連絡先 berarti kontak darurat.', 'Correct! 緊急連絡先 means emergency contact.'],
          ['詳細 berarti perincian.', '詳細 means details.'],
          ['開店 berarti toko buka.', '開店 means shop opening.'],
          ['配布 berarti pembagian.', '配布 means distribution.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V684',
    meaning: ['pintu darurat; jalan keluar darurat', 'emergency exit'],
    usage: [
      'Menyebut pintu keluar khusus dalam keadaan kebakaran atau gempa yang ditandai lampu hijau bergambar orang berlari di bioskop, hotel, dan gedung umum.',
      'Refers to the dedicated exit used during fires or earthquakes, marked by the illuminated green running-person sign in cinemas, hotels, and public buildings.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: 'ホテルに入[はい]ったらまず非常口[ひじょうぐち]の場所[ばしょ]を確[たし]かめる', translation: ['begitu masuk hotel, pastikan dulu letak pintu darurat', 'check the location of the emergency exit as soon as you enter a hotel'] },
        { ja: '非常口[ひじょうぐち]の前[まえ]に荷物[にもつ]を置[お]かない', translation: ['tidak meletakkan barang di depan pintu darurat', 'not to leave luggage in front of an emergency exit'] },
      ],
      kanjiLinks: [
        { character: '非', meaning: ['bukan; luar biasa', 'non-; un-'] },
        { character: '常', meaning: ['biasa; normal', 'ordinary; usual'] },
        { character: '口', meaning: ['pintu; jalan keluar', 'exit; opening'] },
      ],
    },
    examples: [
      {
        context: ['Di bioskop', 'At the cinema'],
        ja: '映画[えいが]が始[はじ]まる前[まえ]に、スクリーンに非常口[ひじょうぐち]の位置[いち]を示す案内[あんない]が映[うつ]りました。',
        translation: ['Sebelum film dimulai, panduan letak pintu darurat ditayangkan di layar.', 'Before the movie started, a guide showing the emergency exits appeared on the screen.'],
      },
      {
        context: ['Di pesawat', 'On an airplane'],
        ja: '非常口[ひじょうぐち]の横[よこ]の座席[ざせき]では、足元[あしもと]に手荷物[てにもつ]を置[お]くことができません。',
        translation: ['Di kursi sebelah pintu darurat, penumpang tidak diperbolehkan meletakkan tas di lantai dekat kaki.', 'In an emergency-exit row seat, you cannot place carry-on bags at your feet.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 非常口[ひじょうぐち].', 'Choose the correct reading for 非常口[ひじょうぐち].'],
        '非常口[ひじょうぐち]',
        [
          ['ひじょうぐち', 'ひじょうぐち'],
          ['ひじょうくち', 'ひじょうくち'],
          ['ひしょうぐち', 'ひしょうぐち'],
          ['びじょうぐち', 'びじょうぐち'],
        ],
        0,
        [
          ['Benar! 非常口 dibaca ひじょうぐち (口 bersuara ぐち).', 'Correct! 非常口 is read ひじょうぐち (with voiced ぐち).'],
          ['口 mengalami rendaku menjadi ぐち, bukan くち.', '口 undergoes rendaku to ぐち, not くち.'],
          ['常 dibaca bersuara じょう, bukan しょう.', '常 is voiced じょう, not しょう.'],
          ['非 dibaca tanpa dakuten ひ.', '非 is unvoiced ひ.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Saat menginap di hotel baru, tamu melihat peta di balik pintu kamar untuk mengecek arah pintu keluar kebakaran. Lengkapi kalimatnya.', 'Checking into a new hotel, a guest looks at the door map to locate the fire exit. Complete the sentence.'],
        '地震[じしん]や火事[かじ]に備[そな]えて、廊下[ろうか]の（　）がどちらにあるか確認[かくにん]しておきました。',
        [
          ['非常口[ひじょうぐち]', '非常口[ひじょうぐち]'],
          ['窓口[まどぐち]', '窓口[まどぐち]'],
          ['受付時間[うけつけじかん]', '受付時間[うけつけじかん]'],
          ['詳細[しょうさい]', '詳細[しょうさい]'],
        ],
        0,
        [
          ['Benar! 非常口 adalah pintu darurat untuk situasi gempa atau kebakaran.', 'Correct! 非常口 is the emergency exit for earthquakes or fires.'],
          ['窓口 berarti loket layanan.', '窓口 means service counter.'],
          ['受付時間 berarti jam layanan penerimaan.', '受付時間 means reception hours.'],
          ['詳細 berarti perincian.', '詳細 means details.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V685',
    meaning: ['evakuasi; mengungsi ke tempat aman', 'evacuation; taking refuge'],
    usage: [
      'Menyebut tindakan berpindah ke tempat aman saat terjadi gempa, tsunami, banjir, atau kebakaran (避難する, 避難訓練 = latihan evakuasi, 避難所 = tempat pengungsian).',
      'Refers to moving to a safe location during an earthquake, tsunami, flood, or fire (避難する, 避難訓練 = evacuation drill, 避難所 = shelter).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '津波[つなみ]警報[けいほう]が出[で]たらすぐ高台[たかだい]へ避難[ひなん]する', translation: ['segera mengungsi ke tempat tinggi bila peringatan tsunami keluar', 'to evacuate to high ground immediately if a tsunami warning is issued'] },
        { ja: '学校[がっこう]で年[ねん]に二度[にど]避難[ひなん]訓練[くんれん]を行[おこな]う', translation: ['mengadakan latihan evakuasi dua kali setahun di sekolah', 'to conduct evacuation drills twice a year at school'] },
      ],
      trap: {
        wrong: ['川が増水したので、小学校へ批判しました。', '川が増水したので、小学校へ批判しました。'],
        right: ['川が増水したので、小学校へ避難しました。', '川が増水したので、小学校へ避難しました。'],
        note: [
          'Jangan tertukar 避難 (ひなん = mengungsi/evakuasi) dengan 批判 (ひはん = mengkritik) atau 非難 (ひなん = mengecam)! Untuk bencana, selalu gunakan kanji 避 (menghindar) + 難 (bencana).',
          'Do not confuse 避難 (evacuation) with 批判 (ひはん, criticism) or 非難 (ひなん, blame)! For disasters, always use 避 (avoid) + 難 (disaster).',
        ],
      },
      kanjiLinks: [
        { character: '避', meaning: ['menghindari', 'avoid; evade'] },
        { character: '難', meaning: ['bencana; kesulitan', 'disaster; hardship'] },
      ],
    },
    examples: [
      {
        context: ['Latihan di kantor', 'Office drill'],
        ja: '防災[ぼうさい]の日[ひ]に、エレベーターを使[つか]わず階段[かいだん]で屋外[おくがい]へ避難[ひなん]する訓練[くんれん]をしました。',
        translation: ['Pada Hari Kesiapsiagaan Bencana, kami berlatih evakuasi ke luar ruangan lewat tangga tanpa memakai lift.', 'On Disaster Prevention Day, we practiced evacuating outdoors via the stairs without using the elevator.'],
      },
      {
        context: ['Peringatan hujan deras', 'Heavy rain alert'],
        ja: '市役所[しやくしょ]の防災[ぼうさい]マップで、自宅[じたく]から一番[いちばん]近[ちか]い避難[ひなん]場所[ばしょ]を調[しら]べておきましょう。',
        translation: ['Mari mengecek lokasi pengungsian terdekat dari rumah pada peta kebencanaan balai kota.', 'Let’s check the nearest evacuation site from home on the city’s hazard map.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 避難[ひなん].', 'Choose the correct reading for 避難[ひなん].'],
        '避難[ひなん]',
        [
          ['ひなん', 'ひなん'],
          ['ひはん', 'ひはん'],
          ['びなん', 'びなん'],
          ['さけなん', 'さけなん'],
        ],
        0,
        [
          ['Benar! 避難 dibaca ひなん.', 'Correct! 避難 is read ひなん.'],
          ['ひはん adalah 批判 (kritik).', 'ひはん is 批判 (criticism).'],
          ['避 dibaca tanpa dakuten ひ.', '避 is unvoiced ひ.'],
          ['Kata majemuk ini memakai on-yomi ひなん.', 'This compound uses the on-yomi reading ひなん.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Karena sungai meluap akibat topan, warga diimbau segera mengungsi ke gedung olahraga sekolah. Lengkapi kalimatnya.', 'Because the river is rising from a typhoon, residents are urged to evacuate to the school gym. Complete the sentence.'],
        '暗[くら]くなる前[まえ]に、近[ちか]くの小学校[しょうがっこう]の体育館[たいいくかん]へ（　）してください。',
        [
          ['避難[ひなん]', '避難[ひなん]'],
          ['開講[かいこう]', '開講[かいこう]'],
          ['配布[はいふ]', '配布[はいふ]'],
          ['記入[きにゅう]', '記入[きにゅう]'],
        ],
        0,
        [
          ['Benar! 避難してください berarti harap mengungsi/berevakuasi.', 'Correct! 避難してください means please evacuate.'],
          ['開講 berarti dimulainya kursus.', '開講 means start of a course.'],
          ['配布 berarti pembagian.', '配布 means distribution.'],
          ['記入 berarti pengisian formulir.', '記入 means filling in a form.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V686',
    meaning: ['berkumpul (di titik / waktu yang ditetapkan)', 'gathering; assembly; meeting up (as a group)'],
    usage: [
      'Menyatakan banyak orang atau anggota rombongan berkumpul di tempat dan jam yang sudah ditentukan (集合場所 = titik kumpul, 集合時間 = waktu kumpul, 集合写真 = foto bersama).',
      'Refers to a group assembling at a designated time and meeting point (集合場所 = meeting spot, 集合時間 = meeting time, 集合写真 = group photo).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '出発[しゅっぱつ]の十分[じゅっぷん]前[まえ]に集合[しゅうごう]場所[ばしょ]へ集[あつ]まる', translation: ['berkumpul di titik kumpul sepuluh menit sebelum keberangkatan', 'to assemble at the meeting point ten minutes before departure'] },
        { ja: '最後[さいご]に全員[ぜんいん]で集合[しゅうごう]写真[しゃしん]を撮[と]る', translation: ['berfoto bersama seluruh peserta di akhir acara', 'to take a group photo with everyone at the end'] },
      ],
      kanjiLinks: [
        { character: '集', meaning: ['berkumpul', 'gather'] },
        { character: '合', meaning: ['bergabung; menyatu', 'join; combine'] },
      ],
    },
    examples: [
      {
        context: ['Wisata bus', 'Bus tour'],
        ja: '明日[あした]のバスツアーは朝[あさ]七時[しちじ]半[はん]に駅[えき]の西口[にしぐち]ロータリー集合[しゅうごう]です。',
        translation: ['Tur bus besok berkumpul pukul 07.30 pagi di bundaran pintu barat stasiun.', 'Tomorrow’s bus tour meets at 7:30 a.m. at the station’s west-exit rotary.'],
      },
      {
        context: ['Acara klub', 'Club event'],
        ja: '集合[しゅうごう]時間[じかん]に遅[おく]れそうなときは、必[かなら]ず代表者[だいひょうしゃ]へ連絡[れんらく]してください。',
        translation: ['Jika diperkirakan terlambat dari waktu berkumpul, pastikan menghubungi ketua rombongan.', 'If it looks like you’ll be late for the meeting time, be sure to contact the group leader.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 集合[しゅうごう].', 'Choose the correct reading for 集合[しゅうごう].'],
        '集合[しゅうごう]',
        [
          ['しゅうごう', 'しゅうごう'],
          ['しゅうこう', 'しゅうこう'],
          ['しゅごう', 'しゅごう'],
          ['あつごう', 'あつごう'],
        ],
        0,
        [
          ['Benar! 集合 dibaca しゅうごう.', 'Correct! 集合 is read しゅうごう.'],
          ['合 dibaca bersuara ごう, bukan こう.', '合 is voiced ごう, not こう.'],
          ['集 memakai vokal panjang しゅう.', '集 has a long vowel しゅう.'],
          ['Kata majemuk ini memakai on-yomi しゅうごう.', 'This compound uses the on-yomi reading しゅうごう.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Sebelum mulai mendaki bersama, ketua rombongan menetapkan pintu gerbang taman sebagai titik kumpul pukul 8 pagi. Lengkapi kalimatnya.', 'Before a group hike, the leader sets the park gate as the 8 a.m. meeting point. Complete the sentence.'],
        '当日[とうじつ]は午前[ごぜん]八時[はちじ]までに公園[こうえん]の正門[せいもん]前[まえ]に（　）してください。',
        [
          ['集合[しゅうごう]', '集合[しゅうごう]'],
          ['閉鎖[へいさ]', '閉鎖[へいさ]'],
          ['公表[こうひょう]', '公表[こうひょう]'],
          ['取[と]り消[け]し', '取[と]り消[け]し'],
        ],
        0,
        [
          ['Benar! 集合してください berarti harap berkumpul di lokasi yang ditentukan.', 'Correct! 集合してください means please assemble at the designated spot.'],
          ['閉鎖 berarti penutupan akses.', '閉鎖 means closure.'],
          ['公表 berarti pengumuman publik.', '公表 means official publication.'],
          ['取り消し berarti pembatalan.', '取り消し means cancellation.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V687',
    meaning: ['penundaan (digeser ke waktu lain)', 'postponement; deferment'],
    usage: [
      'Menyatakan jadwal acara, pertandingan, atau ujian digeser ke tanggal/waktu lebih lambat (akan tetap dilaksanakan nanti), berbeda dengan 中止 yang berarti dibatalkan.',
      'Means an event, match, or exam is moved to a later date (it will still take place), as opposed to 中止 (canceled outright).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '雨天[うてん]のため運動会[うんどうかい]を来週[らいしゅう]へ延期[えんき]する', translation: ['menunda festival olahraga ke pekan depan karena hujan', 'to postpone sports day until next week due to rain'] },
        { ja: '出発[しゅっぱつ]の日程[にってい]が延期[えんき]になる', translation: ['jadwal keberangkatan tertunda', 'the departure date gets postponed'] },
      ],
      nuance: [
        {
          compareTerm: '中止',
          diff: [
            '延期 berarti ditunda ke hari lain (masih akan diadakan), sedangkan 中止 berarti dibatalkan atau dihentikan total tanpa jadwal pengganti.',
            '延期 means postponed to a later date (still happening), whereas 中止 means canceled or called off entirely.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '延', meaning: ['memperpanjang; mengundur', 'extend; postpone'] },
        { character: '期', meaning: ['jadwal; masa', 'term; date'] },
      ],
    },
    examples: [
      {
        context: ['Pengumuman sekolah', 'School notice'],
        ja: '明日[あした]の遠足[えんそく]は雨[あめ]の予報[よほう]のため、来週[らいしゅう]の水曜日[すいようび]に延期[えんき]となりました。',
        translation: ['Karena ramalan hujan, karyawisata besok ditunda ke hari Rabu pekan depan.', 'Due to a forecast of rain, tomorrow’s field trip has been postponed to next Wednesday.'],
      },
      {
        context: ['Jadwal proyek', 'Project schedule'],
        ja: '部品[ぶひん]の到着[とうちゃく]が遅[おく]れているため、新製品[しんせいひん]の発売日[はつばいび]を一週間[いっしゅうかん]延期[えんき]します。',
        translation: ['Karena kedatangan suku cadang terlambat, tanggal rilis produk baru diundur satu pekan.', 'Because parts arrived late, we are postponing the new product release date by one week.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 延期[えんき].', 'Choose the correct reading for 延期[えんき].'],
        '延期[えんき]',
        [
          ['えんき', 'えんき'],
          ['えんぎ', 'えんぎ'],
          ['のびき', 'のびき'],
          ['ていき', 'ていき'],
        ],
        0,
        [
          ['Benar! 延期 dibaca えんき.', 'Correct! 延期 is read えんき.'],
          ['えんぎ adalah 演技 (akting) atau 縁起 (pertanda baik/buruk)!', 'えんぎ is 演技 (acting) or 縁起 (omen/luck)!'],
          ['延 memakai on-yomi えん dalam kata majemuk ini.', '延 takes the on-yomi えん in this compound.'],
          ['ていき adalah 定期 (berkala / tiket langganan).', 'ていき is 定期 (regular / commuter pass).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Pertandingan bisbol tidak jadi dibatalkan, melainkan digeser ke hari Minggu berikutnya karena lapangan becek. Lengkapi kalimatnya.', 'The baseball game is not canceled, but moved to the following Sunday due to a muddy field. Complete the sentence.'],
        'グラウンドの状態[じょうたい]が悪[わる]いため、試合[しあい]は翌週[よくしゅう]へ（　）されました。',
        [
          ['延期[えんき]', '延期[えんき]'],
          ['中止[ちゅうし]', '中止[ちゅうし]'],
          ['記入[きにゅう]', '記入[きにゅう]'],
          ['入館[にゅうかん]', '入館[にゅうかん]'],
        ],
        0,
        [
          ['Benar! Digeser ke pekan berikutnya (翌週へ) memakai 延期.', 'Correct! Moving an event to the following week (翌週へ) uses 延期.'],
          ['中止 berarti dibatalkan total, tidak berpasangan dengan 翌週へ.', '中止 means canceled outright, so it does not pair with 翌週へ.'],
          ['記入 berarti pengisian formulir.', '記入 means filling in a form.'],
          ['入館 berarti masuk gedung.', '入館 means entering a building.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V688',
    meaning: ['pembatalan; penghentian (acara / proyek)', 'cancellation; calling off; suspension'],
    usage: [
      'Menyatakan suatu acara, kegiatan, atau penjualan dibatalkan atau dihentikan di tengah jalan (雨天中止 = batal bila hujan, 中止にする = membatalkan).',
      'Expresses that an event, activity, or plan is canceled outright or halted (雨天中止 = canceled in case of rain, 中止にする = call off).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '台風[たいふう]の接近[せっきん]により花火[はなび]大会[たいかい]が中止[ちゅうし]になる', translation: ['festival kembang api dibatalkan karena topan mendekat', 'the fireworks festival is canceled due to an approaching typhoon'] },
        { ja: '安全[あんぜん]のため計画[けいかく]を中止[ちゅうし]する', translation: ['membatalkan rencana demi keselamatan', 'to call off the plan for safety reasons'] },
      ],
      kanjiLinks: [
        { character: '中', meaning: ['tengah', 'middle'] },
        { character: '止', meaning: ['berhenti; menghentikan', 'stop; halt'] },
      ],
    },
    examples: [
      {
        context: ['Poster acara', 'Event poster'],
        ja: '小雨[こさめ]なら決行[けっこう]しますが、荒天[こうてん]の場合[ばあい]はイベントを中止[ちゅうし]いたします。',
        translation: ['Jika gerimis acara tetap berjalan, namun bila cuaca ekstrem acara akan dibatalkan.', 'We will go ahead in light rain, but in severe weather the event will be canceled.'],
      },
      {
        context: ['Kesehatan', 'Health'],
        ja: '薬[くすり]を飲[の]んで発疹[ほっしん]が出[で]た場合[ばあい]は、直[ただ]ちに使用[しよう]を中止[ちゅうし]して医師[いし]に相談[そうだん]してください。',
        translation: ['Jika muncul ruam setelah minum obat, segera hentikan pemakaian dan konsultasikan ke dokter.', 'If a rash appears after taking the medicine, stop using it immediately and consult a doctor.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 中止[ちゅうし].', 'Choose the correct reading for 中止[ちゅうし].'],
        '中止[ちゅうし]',
        [
          ['ちゅうし', 'ちゅうし'],
          ['ちゅし', 'ちゅし'],
          ['ちゅうじ', 'ちゅうじ'],
          ['なかどめ', 'なかどめ'],
        ],
        0,
        [
          ['Benar! 中止 dibaca ちゅうし.', 'Correct! 中止 is read ちゅうし.'],
          ['中 memakai vokal panjang ちゅう.', '中 has a long vowel ちゅう.'],
          ['止 dibaca tanpa dakuten し.', '止 is unvoiced し.'],
          ['Kata majemuk ini memakai on-yomi ちゅうし.', 'This compound uses the on-yomi reading ちゅうし.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Akibat badai salju besar, konser luar ruangan malam ini terpaksa dibatalkan sepenuhnya tanpa jadwal pengganti. Lengkapi kalimatnya.', 'Because of a heavy snowstorm, tonight’s outdoor concert is canceled outright with no rescheduled date. Complete the sentence.'],
        '大雪[おおゆき]による安全[あんぜん]確保[かくほ]のため、今夜[こんや]の野外[やがい]ライブは（　）となりました。',
        [
          ['中止[ちゅうし]', '中止[ちゅうし]'],
          ['再開[さいかい]', '再開[さいかい]'],
          ['開講[かいこう]', '開講[かいこう]'],
          ['集合[しゅうごう]', '集合[しゅうごう]'],
        ],
        0,
        [
          ['Benar! 中止となりました berarti resmi dibatalkan.', 'Correct! 中止となりました means it has been officially canceled.'],
          ['再開 berarti dimulai kembali.', '再開 means resumption.'],
          ['開講 berarti dimulainya kursus.', '開講 means start of a course.'],
          ['集合 berarti berkumpul.', '集合 means gathering.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V689',
    meaning: ['dimulai kembali; dibuka kembali (layanan / kegiatan)', 'resumption; reopening (of service / activity)'],
    usage: [
      'Menyatakan layanan kereta, bisnis, kelas, atau kegiatan yang sempat terhenti kini berjalan kembali (運転を再開する = layanan kereta beroperasi lagi, 営業を再開する).',
      'Expresses that train service, a business, classes, or an activity that had stopped is now starting up again (運転を再開する, 営業を再開する).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '安全[あんぜん]確認[かくにん]が終[お]わり電車[でんしゃ]の運転[うんてん]を再開[さいかい]する', translation: ['operasional kereta dimulai kembali setelah pemeriksaan keselamatan selesai', 'train service resumes after safety checks finish'] },
        { ja: '改装[かいそう]工事[こうじ]を終[お]えて来月[らいげつ]営業[えいぎょう]を再開[さいかい]する', translation: ['membuka kembali usaha bulan depan setelah renovasi selesai', 'to reopen for business next month after renovations'] },
      ],
      trap: {
        wrong: ['十年ぶりに高校の友達と再開しました。', '十年ぶりに高校の友達と再開しました。'],
        right: ['十年ぶりに高校の友達と再会しました。', '十年ぶりに高校の友達と再会しました。'],
        note: [
          'Hati-hati homofon さいかい! 再開 (開 = membuka) berarti “dibuka/dimulai kembali” (kereta, toko, rapat), sedangkan 再会 (会 = bertemu) berarti “bertemu kembali dengan orang”!',
          'Watch out for the homophone さいかい! 再開 (開 = open) means “reopening/resuming” (trains, shops, meetings), while 再会 (会 = meet) means “reuniting with a person”!',
        ],
      },
      kanjiLinks: [
        { character: '再', meaning: ['kembali; lagi', 'again; re-'] },
        { character: '開', meaning: ['membuka', 'open'] },
      ],
    },
    examples: [
      {
        context: ['Pengumuman stasiun', 'Station announcement'],
        ja: '先[さき]ほど止[と]まっていた山手線[やまのてせん]は、午後[ごご]三時[さんじ]に運転[うんてん]を再開[さいかい]しました。',
        translation: ['Jalur Yamanote yang sempat terhenti tadi telah beroperasi kembali pada pukul tiga sore.', 'The Yamanote Line, which had been suspended earlier, resumed service at 3 p.m.'],
      },
      {
        context: ['Lanjutan rapat', 'Resuming a meeting'],
        ja: '十分間[じゅっぷんかん]の休憩[きゅうけい]のあと、二時[にじ]十五分[じゅうごふん]から議論[ぎろん]を再開[さいかい]します。',
        translation: ['Setelah istirahat sepuluh menit, diskusi akan kita lanjutkan kembali mulai pukul 14.15.', 'After a ten-minute break, we will resume the discussion at 2:15.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih kanji yang tepat untuk “dimulai/dibuka kembali” (さいかい).', 'Choose the right kanji for “resumption / reopening” (さいかい).'],
        'さいかい (dimulai kembali / resumption)',
        [
          ['再開[さいかい]', '再開[さいかい]'],
          ['再会[さいかい]', '再会[さいかい]'],
          ['最下位[さいかい]', '最下位[さいかい]'],
          ['開催[かいさい]', '開催[かいさい]'],
        ],
        0,
        [
          ['Benar! 再開 memakai kanji 再 (kembali) + 開 (membuka).', 'Correct! 再開 uses 再 (again) + 開 (open).'],
          ['再会 berarti bertemu kembali dengan orang.', '再会 means reuniting with someone.'],
          ['最下位 berarti peringkat paling bawah.', '最下位 means last place.'],
          ['開催 dibaca かいさい (penyelenggaraan acara).', '開催 is read かいさい (holding an event).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Setelah tutup dua minggu untuk perbaikan pipa, kolam renang kota akhirnya dibuka kembali untuk umum. Lengkapi kalimatnya.', 'After a two-week closure for pipe repairs, the city pool finally reopens to the public. Complete the sentence.'],
        '修理[しゅうり]が無事[ぶじ]に終[お]わりましたので、明日[あした]より市民[しみん]プールの営業[えいぎょう]を（　）いたします。',
        [
          ['再開[さいかい]', '再開[さいかい]'],
          ['中止[ちゅうし]', '中止[ちゅうし]'],
          ['閉鎖[へいさ]', '閉鎖[へいさ]'],
          ['避難[ひなん]', '避難[ひなん]'],
        ],
        0,
        [
          ['Benar! 営業を再開する berarti membuka kembali operasional.', 'Correct! 営業を再開する means to reopen for business.'],
          ['中止 berarti pembatalan.', '中止 means cancellation.'],
          ['閉鎖 berarti penutupan akses.', '閉鎖 means closure.'],
          ['避難 berarti evakuasi.', '避難 means evacuation.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V690',
    meaning: ['perincian; detail informasi', 'details; particulars'],
    usage: [
      'Istilah agak formal untuk informasi rinci mengenai jadwal, syarat, atau prosedur—sangat sering muncul di pengumuman dan situs web (詳細は〜をご覧ください = lihat rinciannya di ...).',
      'Slightly formal noun for detailed information on schedules, terms, or procedures—ubiquitous in notices and websites (詳細は〜をご覧ください = see ... for details).',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: 'キャンペーンの詳細[しょうさい]は公式[こうしき]サイトをご覧[らん]ください', translation: ['untuk rincian promo, silakan lihat situs resmi', 'please see the official website for campaign details'] },
        { ja: '事故[じこ]の詳細[しょうさい]を調[しら]べる', translation: ['menyelidiki rincian kecelakaan', 'to investigate the details of the accident'] },
      ],
      kanjiLinks: [
        { character: '詳', meaning: ['rinci; mendalam', 'detailed'] },
        { character: '細', meaning: ['halus; kecil', 'fine; minute'] },
      ],
    },
    examples: [
      {
        context: ['Brosur lomba', 'Contest flyer'],
        ja: '応募[おうぼ]資格[しかく]などの詳細[しょうさい]につきましては、別紙[べっし]の案内[あんない]をご確認[かくにん]ください。',
        translation: ['Untuk perincian seperti syarat pendaftaran, silakan periksa lembar panduan terlampir.', 'For details such as eligibility requirements, please check the attached guide sheet.'],
      },
      {
        context: ['Surel kantor', 'Office email'],
        ja: 'まだ日程[にってい]の詳細[しょうさい]が決[き]まっていませんので、確定[かくてい]次第[しだい]お知[し]らせします。',
        translation: ['Karena rincian jadwalnya belum final, akan saya kabari begitu sudah pasti.', 'The exact schedule details aren’t finalized yet, so I’ll let you know as soon as they are confirmed.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 詳細[しょうさい].', 'Choose the correct reading for 詳細[しょうさい].'],
        '詳細[しょうさい]',
        [
          ['しょうさい', 'しょうさい'],
          ['じょうさい', 'じょうさい'],
          ['しょうざい', 'しょうざい'],
          ['くわさい', 'くわさい'],
        ],
        0,
        [
          ['Benar! 詳細 dibaca しょうさい.', 'Correct! 詳細 is read しょうさい.'],
          ['詳 dibaca tanpa dakuten しょう.', '詳 is unvoiced しょう.'],
          ['細 dibaca tanpa dakuten さい.', '細 is unvoiced さい.'],
          ['Kata majemuk ini memakai on-yomi しょうさい.', 'This compound uses the on-yomi reading しょうさい.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Di akhir poster beasiswa terdapat tautan kode QR agar pembaca bisa mengecek syarat lengkapnya. Lengkapi kalimatnya.', 'At the bottom of a scholarship poster, a QR code directs readers to the full requirements. Complete the sentence.'],
        '申[もう]し込[こ]み方法[ほうほう]の（　）は、こちらのQRコードからご確認[かくにん]いただけます。',
        [
          ['詳細[しょうさい]', '詳細[しょうさい]'],
          ['非常口[ひじょうぐち]', '非常口[ひじょうぐち]'],
          ['閉館[へいかん]', '閉館[へいかん]'],
          ['退場[たいじょう]', '退場[たいじょう]'],
        ],
        0,
        [
          ['Benar! 申し込み方法の詳細 berarti perincian cara pendaftaran.', 'Correct! 申し込み方法の詳細 means details of how to apply.'],
          ['非常口 berarti pintu darurat.', '非常口 means emergency exit.'],
          ['閉館 berarti gedung tutup.', '閉館 means building closing.'],
          ['退場 berarti keluar dari lokasi.', '退場 means exit.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V691',
    meaning: ['butir; poin hal; ketentuan tertulis', 'matter; item; particulars (on a form / notice)'],
    usage: [
      'Menyebut butir-butir informasi atau poin aturan dalam dokumen, formulir, dan pengumuman resmi (必要事項 = butir yang wajib diisi, 注意事項 = poin-poin perhatian).',
      'Refers to individual items, points, or stipulations in official forms, contracts, and notices (必要事項 = required fields, 注意事項 = things to note).',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: '用紙[ようし]に必要[ひつよう]事項[じこう]をすべて記入[きにゅう]する', translation: ['mengisi semua butir yang diperlukan pada formulir', 'to fill in all required items on the form'] },
        { ja: '利用[りよう]前[まえ]に注意[ちゅうい]事項[じこう]をよく読[よ]む', translation: ['membaca poin-poin perhatian sebelum menggunakan', 'to read the important notes carefully before use'] },
      ],
      kanjiLinks: [
        { character: '事', meaning: ['hal; perkara', 'matter; affair'] },
        { character: '項', meaning: ['butir; pasal', 'item; clause'] },
      ],
    },
    examples: [
      {
        context: ['Pendaftaran daring', 'Online form'],
        ja: '赤[あか]い星印[ほしじるし]がついている事項[じこう]は、必[かなら]ず入力[にゅうりょく]してください。',
        translation: ['Butir-butir yang bertanda bintang merah harap selalu diisi.', 'Please be sure to fill in all items marked with a red asterisk.'],
      },
      {
        context: ['Panduan ujian', 'Exam instructions'],
        ja: '受験票[じゅけんひょう]の裏面[うらめん]に書[か]かれた注意[ちゅうい]事項[じこう]を前日[ぜんじつ]までに確認[かくにん]しておきましょう。',
        translation: ['Mari mengecek poin-poin perhatian yang tertulis di bagian belakang kartu ujian paling lambat sehari sebelumnya.', 'Let’s check the notes printed on the back of the exam voucher by the day before.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 事項[じこう].', 'Choose the correct reading for 事項[じこう].'],
        '事項[じこう]',
        [
          ['じこう', 'じこう'],
          ['しこう', 'しこう'],
          ['じごう', 'じごう'],
          ['じこ', 'じこ'],
        ],
        0,
        [
          ['Benar! 事項 dibaca じこう.', 'Correct! 事項 is read じこう.'],
          ['事 dibaca bersuara じ, bukan し.', '事 is voiced じ, not し.'],
          ['項 dibaca tanpa dakuten こう.', '項 is unvoiced こう.'],
          ['じこ adalah 事故 (kecelakaan)! Perhatikan vokal panjang こう.', 'じこ is 事故 (accident)! Mind the long vowel こう.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Sebelum menandatangani kontrak apartemen, agen membacakan poin-poin penting yang harus dipatuhi penyewa. Lengkapi kalimatnya.', 'Before signing an apartment lease, the agent reviews the key points the tenant must follow. Complete the sentence.'],
        '契約書[けいやくしょ]にサインする前[まえ]に、重要[じゅうよう]な確認[かくにん]（　）を一緒[いっしょ]に読[よ]み合[あ]わせました。',
        [
          ['事項[じこう]', '事項[じこう]'],
          ['開店[かいてん]', '開店[かいてん]'],
          ['避難[ひなん]', '避難[ひなん]'],
          ['休館[きゅうかん]', '休館[きゅうかん]'],
        ],
        0,
        [
          ['Benar! 確認事項 berarti poin-poin yang perlu dikonfirmasi.', 'Correct! 確認事項 means items to confirm.'],
          ['開店 berarti toko buka.', '開店 means shop opening.'],
          ['避難 berarti evakuasi.', '避難 means evacuation.'],
          ['休館 berarti gedung libur sementara.', '休館 means temporary facility closure.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V692',
    meaning: ['pelaksanaan; penyelenggaraan (survei / pemeriksaan / program)', 'implementation; carrying out; enforcement'],
    usage: [
      'Kata resmi untuk melaksanakan suatu rencana, survei, pemeriksaan keselamatan, kampanye, atau ujian (〜を実施する).',
      'Formal noun for carrying out or implementing a plan, survey, safety inspection, campaign, or exam (〜を実施する).',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: '利用者[りようしゃ]向[む]けの満足度[まんぞくど]調査[ちょうさ]を実施[じっし]する', translation: ['melaksanakan survei kepuasan bagi pengguna', 'to conduct a user satisfaction survey'] },
        { ja: '年[ねん]に一回[いっかい]エレベーターの定期[ていき]点検[てんけん]を実施[じっし]する', translation: ['melakukan pemeriksaan berkala lift setahun sekali', 'to carry out an annual elevator inspection'] },
      ],
      kanjiLinks: [
        { character: '実', meaning: ['nyata; sungguhan', 'real; actual'] },
        { character: '施', meaning: ['melaksanakan; menerapkan', 'carry out; apply'] },
      ],
    },
    examples: [
      {
        context: ['Pemeliharaan gedung', 'Building maintenance'],
        ja: '明日[あした]の午前[ごぜん]九時[くじ]から十一時[じゅういちじ]まで、消防[しょうぼう]設備[せつび]の点検[てんけん]を実施[じっし]いたします。',
        translation: ['Besok dari pukul 09.00 hingga 11.00 kami akan melaksanakan pemeriksaan peralatan pemadam kebakaran.', 'Tomorrow from 9 to 11 a.m., we will carry out an inspection of the fire-safety equipment.'],
      },
      {
        context: ['Program kota', 'City program'],
        ja: '来月[らいげつ]から新[あたら]しいごみ収集[しゅうしゅう]ルールが市内[しない]全域[ぜんいき]で実施[じっし]されます。',
        translation: ['Mulai bulan depan aturan pengumpulan sampah yang baru akan diberlakukan di seluruh kota.', 'Starting next month, the new garbage collection rules will be implemented citywide.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 実施[じっし].', 'Choose the correct reading for 実施[じっし].'],
        '実施[じっし]',
        [
          ['じっし', 'じっし'],
          ['じつし', 'じつし'],
          ['しっし', 'しっし'],
          ['じっせ', 'じっせ'],
        ],
        0,
        [
          ['Benar! 実 mengalami pemendekan bunyi っ sebelum 施: じっし.', 'Correct! 実 assimilates to a double consonant before 施: じっし.'],
          ['じつ menjadi じっ sebelum し.', 'じつ becomes じっ before し.'],
          ['実 dibaca bersuara じっ, bukan しっ.', '実 is voiced じっ, not しっ.'],
          ['施 dibaca し, bukan せ.', '施 is read し, not せ.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Universitas mengadakan pemeriksaan kesehatan tahunan bagi seluruh mahasiswa pada bulan April. Lengkapi kalimatnya.', 'The university conducts an annual health checkup for all students in April. Complete the sentence.'],
        '新学期[しんがっき]が始[はじ]まる四月[しがつ]に、全[ぜん]学生[がくせい]を対象[たいしょう]とした健康[けんこう]診断[しんだん]を（　）します。',
        [
          ['実施[じっし]', '実施[じっし]'],
          ['閉鎖[へいさ]', '閉鎖[へいさ]'],
          ['延期[えんき]', '延期[えんき]'],
          ['取[と]り消[け]し', '取[と]り消[け]し'],
        ],
        0,
        [
          ['Benar! 健康診断を実施する berarti melaksanakan pemeriksaan kesehatan.', 'Correct! 健康診断を実施する means to carry out a health checkup.'],
          ['閉鎖 berarti penutupan akses.', '閉鎖 means closure.'],
          ['延期 berarti penundaan.', '延期 means postponement.'],
          ['取り消し berarti pembatalan.', '取り消し means cancellation.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V693',
    meaning: ['pengisian (formulir / kolom data)', 'filling in (a form); entry'],
    usage: [
      'Menyebut tindakan menuliskan data ke dalam kolom formulir, kuesioner, atau lembar jawaban (〜を記入する, 記入漏れ = ada kolom yang terlewat diisi, 記入例 = contoh pengisian).',
      'Refers to writing information into blanks on a form, survey, or sheet (〜を記入する, 記入漏れ = omitted entry, 記入例 = sample filled-in form).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '記入[きにゅう]例[れい]を見[み]ながら申込書[もうしこみしょ]を書[か]く', translation: ['mengisi formulir pendaftaran sambil melihat contoh pengisian', 'to fill out the application form while referring to the example'] },
        { ja: '提出[ていしゅつ]前[まえ]に記入[きにゅう]漏[も]れがないか確[たし]かめる', translation: ['mengecek apakah ada kolom yang terlewat diisi sebelum menyerahkan', 'to check for any missed fields before submitting'] },
      ],
      kanjiLinks: [
        { character: '記', meaning: ['mencatat; menulis', 'record; write'] },
        { character: '入', meaning: ['memasukkan', 'enter; put in'] },
      ],
    },
    examples: [
      {
        context: ['Di klinik', 'At a clinic'],
        ja: '初診[しょしん]の方[かた]は、待合室[まちあいしつ]で問診票[もんしんひょう]に症状[しょうじょう]をご記入[きにゅう]ください。',
        translation: ['Pasien kunjungan pertama harap mengisi gejala pada lembar riwayat medis di ruang tunggu.', 'First-time patients, please write your symptoms on the medical questionnaire in the waiting room.'],
      },
      {
        context: ['Kuesioner acara', 'Event survey'],
        ja: '氏名[しめい]と連絡先[れんらくさき]を枠[わく]の中[なか]へはっきり記入[きにゅう]して、受付[うけつけ]へお渡[わた]しください。',
        translation: ['Harap tuliskan nama lengkap dan kontak dengan jelas di dalam kotak lalu serahkan ke resepsionis.', 'Please write your name and contact info clearly inside the boxes and hand it to reception.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 記入[きにゅう].', 'Choose the correct reading for 記入[きにゅう].'],
        '記入[きにゅう]',
        [
          ['きにゅう', 'きにゅう'],
          ['きいれ', 'きいれ'],
          ['ぎにゅう', 'ぎにゅう'],
          ['きにゅ', 'きにゅ'],
        ],
        0,
        [
          ['Benar! 記入 dibaca きにゅう.', 'Correct! 記入 is read きにゅう.'],
          ['Kata majemuk ini memakai on-yomi きにゅう.', 'This compound uses the on-yomi reading きにゅう.'],
          ['記 dibaca tanpa dakuten き.', '記 is unvoiced き.'],
          ['入 memakai vokal panjang にゅう.', '入 has a long vowel にゅう.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Petugas loket mengembalikan formulir karena kolom tanggal lahir masih kosong. Lengkapi kalimatnya.', 'The counter clerk hands back the form because the date-of-birth field was left blank. Complete the sentence.'],
        '生年月日[せいねんがっぴ]の欄[らん]が未[み]（　）でしたので、こちらにもお書[か]きください。',
        [
          ['記入[きにゅう]', '記入[きにゅう]'],
          ['配布[はいふ]', '配布[はいふ]'],
          ['開講[かいこう]', '開講[かいこう]'],
          ['公表[こうひょう]', '公表[こうひょう]'],
        ],
        0,
        [
          ['Benar! 未記入 berarti belum diisi (masih kosong).', 'Correct! 未記入 means unfilled / left blank.'],
          ['配布 berarti pembagian.', '配布 means distribution.'],
          ['開講 berarti dimulainya kursus.', '開講 means start of a course.'],
          ['公表 berarti pengumuman publik.', '公表 means official publication.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V694',
    meaning: ['pembagian; pendistribusian (brosur / materi / kupon)', 'distribution; handing out'],
    usage: [
      'Bentuk formal dari 配る (membagikan): dipakai pada pengumuman pembagian brosur, materi seminar, kupon antrean (整理券を配布する), atau bantuan darurat.',
      'Formal equivalent of 配る (to hand out): used in notices for handing out brochures, seminar materials, numbered tickets (整理券を配布する), or relief supplies.',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: '朝[あさ]九時[くじ]から入口[いりぐち]で整理券[せいりけん]を配布[はいふ]する', translation: ['membagikan kupon antrean di pintu masuk mulai pukul sembilan pagi', 'to hand out numbered entry tickets at the entrance from 9 a.m.'] },
        { ja: '会議[かいぎ]の資料[しりょう]を参加者[さんかしゃ]へ配布[はいふ]する', translation: ['membagikan materi rapat kepada para peserta', 'to distribute meeting handouts to participants'] },
      ],
      kanjiLinks: [
        { character: '配', meaning: ['membagikan', 'distribute'] },
        { character: '布', meaning: ['menyebarkan; kain', 'spread; cloth'] },
      ],
    },
    examples: [
      {
        context: ['Pameran museum', 'Museum exhibit'],
        ja: '混雑[こんざつ]緩和[かんわ]のため、当日[とうじつ]は午前[ごぜん]八時[はちじ]半[はん]より入場[にゅうじょう]整理券[せいりけん]を配布[はいふ]いたします。',
        translation: ['Untuk mengurangi kepadatan, pada hari acara kami membagikan kupon antrean masuk mulai pukul 08.30 pagi.', 'To ease crowding, numbered admission tickets will be distributed starting at 8:30 a.m. on the day.'],
      },
      {
        context: ['Distribusi kota', 'Municipal handout'],
        ja: '新[あたら]しいごみ分別[ぶんべつ]ガイドブックが今月[こんげつ]各[かく]家庭[かてい]に配布[はいふ]されます。',
        translation: ['Buku panduan pemilahan sampah yang baru akan dibagikan ke tiap rumah bulan ini.', 'The new garbage sorting guidebook will be distributed to every household this month.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 配布[はいふ].', 'Choose the correct reading for 配布[はいふ].'],
        '配布[はいふ]',
        [
          ['はいふ', 'はいふ'],
          ['はいぬの', 'はいぬの'],
          ['ばいふ', 'ばいふ'],
          ['はいぶ', 'はいぶ'],
        ],
        0,
        [
          ['Benar! 配布 dibaca はいふ.', 'Correct! 配布 is read はいふ.'],
          ['布 memakai on-yomi ふ, bukan kun-yomi ぬの.', '布 uses the on-yomi ふ here, not kun-yomi ぬの.'],
          ['配 dibaca tanpa dakuten はい.', '配 is unvoiced はい.'],
          ['布 dibaca tanpa dakuten ふ.', '布 is unvoiced ふ.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Di pintu masuk stasiun, relawan membagikan peta wisata gratis kepada para pengunjung. Lengkapi kalimatnya.', 'At the station entrance, volunteers hand out free sightseeing maps to visitors. Complete the sentence.'],
        '観光[かんこう]案内所[あんないじょ]の前[まえ]で、無料[むりょう]の散策[さんさく]マップを（　）しています。',
        [
          ['配布[はいふ]', '配布[はいふ]'],
          ['閉鎖[へいさ]', '閉鎖[へいさ]'],
          ['中止[ちゅうし]', '中止[ちゅうし]'],
          ['退場[たいじょう]', '退場[たいじょう]'],
        ],
        0,
        [
          ['Benar! マップを配布しています berarti sedang membagikan peta.', 'Correct! マップを配布しています means maps are being distributed.'],
          ['閉鎖 berarti penutupan akses.', '閉鎖 means closure.'],
          ['中止 berarti pembatalan.', '中止 means cancellation.'],
          ['退場 berarti keluar dari lokasi.', '退場 means exit.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V695',
    meaning: ['jam layanan penerimaan / resepsionis', 'reception hours; service desk hours'],
    usage: [
      'Menyebut rentang waktu loket pendaftaran, klinik, pusat panggilan, atau resepsionis menerima pasien/pendaftar/telepon (biasanya tutup sedikit lebih awal daripada jam tutup gedung).',
      'Refers to the hours during which a clinic, call center, or reception desk accepts patients, calls, or applications (often ending slightly before closing time).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '病院[びょういん]の午前[ごぜん]の受付時間[うけつけじかん]に間[ま]に合[あ]う', translation: ['sempat tiba dalam jam pendaftaran pagi rumah sakit', 'to make it within the hospital’s morning reception hours'] },
        { ja: 'コールセンターの受付時間[うけつけじかん]は平日[へいじつ]九時[くじ]から十七時[じゅうしちじ]まで', translation: ['jam layanan pusat panggilan hari kerja pukul 09.00–17.00', 'call center hours are 9:00 to 17:00 on weekdays'] },
      ],
      nuance: [
        {
          compareTerm: '営業時間',
          diff: [
            '営業時間 adalah jam operasional toko/usaha secara keseluruhan, sedangkan 受付時間 khusus rentang waktu diterimanya pendaftaran, pasien, atau telepon layanan.',
            '営業時間 is a business’s overall open hours, whereas 受付時間 specifically marks when reception accepts registrations, patients, or phone inquiries.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '受', meaning: ['menerima', 'receive; accept'] },
        { character: '付', meaning: ['menangani; menempel', 'attach; handle'] },
        { character: '時', meaning: ['jam; waktu', 'hour; time'] },
        { character: '間', meaning: ['rentang', 'interval'] },
      ],
    },
    examples: [
      {
        context: ['Di klinik', 'At a clinic'],
        ja: '診療[しんりょう]は六時[ろくじ]までですが、初診[しょしん]の受付時間[うけつけじかん]は五時[ごじ]半[はん]までとなっています。',
        translation: ['Praktik dokter buka sampai pukul enam, tetapi pendaftaran pasien baru hanya sampai pukul setengah enam.', 'Consultations run until 6:00, but reception hours for new patients end at 5:30.'],
      },
      {
        context: ['Layanan konsumen', 'Customer hotline'],
        ja: '電話[でんわ]の受付時間[うけつけじかん]外[がい]でも、メールフォームなら二十四時間[にじゅうよじかん]送信[そうしん]できます。',
        translation: ['Meski di luar jam layanan telepon, Anda tetap bisa mengirim formulir surel selama 24 jam.', 'Even outside phone reception hours, you can submit the email form 24 hours a day.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 受付時間[うけつけじかん].', 'Choose the correct reading for 受付時間[うけつけじかん].'],
        '受付時間[うけつけじかん]',
        [
          ['うけつけじかん', 'うけつけじかん'],
          ['うけづけじかん', 'うけづけじかん'],
          ['じゅふじかん', 'じゅふじかん'],
          ['うけつけしかん', 'うけつけしかん'],
        ],
        0,
        [
          ['Benar! 受付時間 dibaca うけつけじかん.', 'Correct! 受付時間 is read うけつけじかん.'],
          ['付 di sini tanpa dakuten つけ: うけつけ.', '付 is unvoiced つけ here: うけつけ.'],
          ['受付 memakai bacaan kun-yomi うけつけ.', '受付 uses the kun-yomi reading うけつけ.'],
          ['時 dibaca bersuara じ, bukan し.', '時 is voiced じ, not し.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Sebelum menelepon pusat layanan perbaikan komputer, Anda mengecek sampai jam berapa operator menerima panggilan. Lengkapi kalimatnya.', 'Before calling computer support, you check until what hour phone inquiries are accepted. Complete the sentence.'],
        'サポートセンターの電話[でんわ]（　）は、祝日[しゅくじつ]を除[のぞ]く月曜[げつよう]から金曜[きんよう]の十八時[じゅうはちじ]までです。',
        [
          ['受付時間[うけつけじかん]', '受付時間[うけつけじかん]'],
          ['非常口[ひじょうぐち]', '非常口[ひじょうぐち]'],
          ['案内板[あんないばん]', '案内板[あんないばん]'],
          ['注意書[ちゅういが]き', '注意書[ちゅういが]き'],
        ],
        0,
        [
          ['Benar! 電話受付時間 adalah jam penerimaan panggilan layanan.', 'Correct! 電話受付時間 means phone reception hours.'],
          ['非常口 berarti pintu darurat.', '非常口 means emergency exit.'],
          ['案内板 berarti papan petunjuk.', '案内板 means information board.'],
          ['注意書き berarti peringatan tertulis.', '注意書き means cautionary note.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V696',
    meaning: ['masuk ke gedung fasilitas umum (museum / perpustakaan)', 'admission / entry to a public building (museum / library)'],
    usage: [
      'Menyebut masuknya pengunjung ke bangunan berakhiran 館 seperti museum, perpustakaan, atau akuarium (最終入館 = batas masuk terakhir, 入館料 = tiket masuk museum).',
      'Refers to entering public buildings ending in 館 such as museums, libraries, or aquariums (最終入館 = last admission, 入館料 = museum admission fee).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '最終[さいしゅう]入館[にゅうかん]は閉館[へいかん]の三十分[さんじゅっぷん]前[まえ]まで', translation: ['batas masuk terakhir adalah 30 menit sebelum gedung tutup', 'last admission is 30 minutes before closing'] },
        { ja: '学生証[がくせいしょう]を提示[ていじ]して入館[にゅうかん]料[りょう]の割引[わりびき]を受[う]ける', translation: ['mendapat diskon tiket masuk gedung dengan menunjukkan kartu mahasiswa', 'to get a student discount on museum admission by showing a student ID'] },
      ],
      kanjiLinks: [
        { character: '入', meaning: ['masuk', 'enter'] },
        { character: '館', meaning: ['gedung umum', 'hall; museum'] },
      ],
    },
    examples: [
      {
        context: ['Di museum sejarah', 'At a history museum'],
        ja: '夕方[ゆうがた]四時[よじ]四十[よんじゅっ]分[ぷん]に着[つ]きましたが、最終[さいしゅう]入館[にゅうかん]が四時[よじ]半[はん]までだったため入[はい]れませんでした。',
        translation: ['Saya tiba pukul 16.40, tetapi karena batas masuk terakhir pukul 16.30 saya tidak bisa masuk.', 'I arrived at 4:40 p.m., but last admission was 4:30, so I couldn’t enter.'],
      },
      {
        context: ['Kantor modern', 'Modern office'],
        ja: 'セキュリティゲートを通[とお]るには、受付[うけつけ]で渡[わた]された入館[にゅうかん]証[しょう]をかざしてください。',
        translation: ['Untuk melewati gerbang keamanan, tempelkan kartu akses masuk gedung yang diberikan di resepsionis.', 'To pass through the security gate, tap the visitor pass issued at reception.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 入館[にゅうかん].', 'Choose the correct reading for 入館[にゅうかん].'],
        '入館[にゅうかん]',
        [
          ['にゅうかん', 'にゅうかん'],
          ['にゅかん', 'にゅかん'],
          ['にゅうがん', 'にゅうがん'],
          ['いりかん', 'いりかん'],
        ],
        0,
        [
          ['Benar! 入館 dibaca にゅうかん.', 'Correct! 入館 is read にゅうかん.'],
          ['入 memakai vokal panjang にゅう.', '入 has a long vowel にゅう.'],
          ['館 dibaca tanpa dakuten かん.', '館 is unvoiced かん.'],
          ['Kata majemuk ini memakai on-yomi にゅうかん.', 'This compound uses the on-yomi reading にゅうかん.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Di pintu masuk museum sains tertulis bahwa pemegang kartu penduduk setempat dibebaskan dari biaya masuk. Lengkapi kalimatnya.', 'A sign at the science museum says local residents are exempt from the building admission fee. Complete the sentence.'],
        '毎月[まいつき]第一[だいいち]日曜日[にちようび]は、市民[しみん]の方[かた]の（　）料[りょう]が無料[むりょう]になります。',
        [
          ['入館[にゅうかん]', '入館[にゅうかん]'],
          ['休館[きゅうかん]', '休館[きゅうかん]'],
          ['閉鎖[へいさ]', '閉鎖[へいさ]'],
          ['公表[こうひょう]', '公表[こうひょう]'],
        ],
        0,
        [
          ['Benar! 入館料 berarti biaya tiket masuk gedung museum/fasilitas umum.', 'Correct! 入館料 means the admission fee for a museum or public building.'],
          ['休館 berarti penutupan sementara gedung.', '休館 means temporary facility closure.'],
          ['閉鎖 berarti penutupan akses.', '閉鎖 means closure.'],
          ['公表 berarti pengumuman publik.', '公表 means official publication.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V697',
    meaning: ['dimulainya kursus / kelas perkuliahan baru', 'opening / start of a course or lecture series'],
    usage: [
      'Menyatakan pembukaan atau dimulainya suatu kursus, kelas pelatihan, atau mata kuliah baru di universitas dan lembaga bahasa (四月に開講する).',
      'Refers to the launch or start of a new course, workshop series, or university lecture (四月に開講する).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '春[はる]学期[がっき]から新[あたら]しいビジネス日本語[にほんご]講座[こうざ]を開講[かいこう]する', translation: ['membuka kelas bahasa Jepang bisnis baru mulai semester musim semi', 'to launch a new business Japanese course from the spring term'] },
        { ja: '開講[かいこう]日[び]の一週間[いっしゅうかん]前[まえ]までに教材[きょうざい]が届[とど]く', translation: ['buku ajar tiba paling lambat seminggu sebelum hari pertama kursus', 'textbooks arrive at least one week before the course start date'] },
      ],
      kanjiLinks: [
        { character: '開', meaning: ['membuka', 'open'] },
        { character: '講', meaning: ['kuliah; kursus', 'lecture; course'] },
      ],
    },
    examples: [
      {
        context: ['Sekolah bahasa', 'Language school'],
        ja: 'オンラインで学[まな]べるJLPT対策[たいさく]クラスが、来月[らいげつ]十日[とおか]に開講[かいこう]します。',
        translation: ['Kelas persiapan JLPT yang bisa diikuti secara daring akan dimulai tanggal sepuluh bulan depan.', 'An online JLPT prep class opens on the tenth of next month.'],
      },
      {
        context: ['Pusat kegiatan warga', 'Community center'],
        ja: '申込者[もうしこみしゃ]が五名[ごめい]未満[みまん]の場合[ばあい]、講座[こうざ]は開講[かいこう]されないことがあります。',
        translation: ['Jika jumlah pendaftar kurang dari lima orang, kursus tersebut mungkin tidak jadi dibuka.', 'If fewer than five people enroll, the course may not open.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 開講[かいこう].', 'Choose the correct reading for 開講[かいこう].'],
        '開講[かいこう]',
        [
          ['かいこう', 'かいこう'],
          ['かいごう', 'かいごう'],
          ['がいこう', 'がいこう'],
          ['かいこ', 'かいこ'],
        ],
        0,
        [
          ['Benar! 開講 dibaca かいこう.', 'Correct! 開講 is read かいこう.'],
          ['講 dibaca tanpa dakuten こう.', '講 is unvoiced こう.'],
          ['がいこう adalah 外交 (diplomasi)!', 'がいこう is 外交 (diplomacy)!'],
          ['講 memakai vokal panjang こう.', '講 has a long vowel こう.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Sebuah sekolah memasak mengumumkan bahwa kelas kue tradisional musim gugur akan segera dimulai bulan Oktober. Lengkapi kalimatnya.', 'A cooking school announces that its autumn wagashi class will start in October. Complete the sentence.'],
        '初心者[しょしんしゃ]向[む]けの和菓子[わがし]づくり講座[こうざ]が、十月[じゅうがつ]より新[あら]たに（　）いたします。',
        [
          ['開講[かいこう]', '開講[かいこう]'],
          ['閉館[へいかん]', '閉館[へいかん]'],
          ['閉店[へいてん]', '閉店[へいてん]'],
          ['退場[たいじょう]', '退場[たいじょう]'],
        ],
        0,
        [
          ['Benar! 講座が開講する berarti kelas/kursus resmi dimulai.', 'Correct! 講座が開講する means a course officially begins.'],
          ['閉館 berarti gedung umum tutup.', '閉館 means building closing.'],
          ['閉店 berarti toko tutup.', '閉店 means shop closing.'],
          ['退場 berarti keluar dari lokasi.', '退場 means leaving a venue.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V698',
    meaning: ['penutupan akses; pembekuan / penutupan fasilitas', 'closure; shutdown; sealing off (an entrance / road / facility)'],
    usage: [
      'Menyatakan penutupan total akses ke suatu jalan, gerbang, jalur pendakian, kelas (学級閉鎖 = kelas diliburkan karena wabah flu), atau layanan situs web.',
      'Refers to closing off or shutting down a road, entrance, trail, school class (学級閉鎖 = class closure for flu), or service.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '工事[こうじ]のため連絡[れんらく]通路[つうろ]を一時[いちじ]閉鎖[へいさ]する', translation: ['menutup sementara lorong penghubung karena konstruksi', 'to temporarily close off the connecting walkway for construction'] },
        { ja: 'インフルエンザの流行[りゅうこう]で学級[がっきゅう]閉鎖[へいさ]になる', translation: ['kelas diliburkan/ditutup karena wabah influenza', 'a class is closed due to an influenza outbreak'] },
      ],
      kanjiLinks: [
        { character: '閉', meaning: ['menutup', 'close'] },
        { character: '鎖', meaning: ['mengunci; rantai', 'lock; chain'] },
      ],
    },
    examples: [
      {
        context: ['Pembangunan stasiun', 'Station renovation'],
        ja: 'エスカレーターの交換[こうかん]工事[こうじ]中[ちゅう]は、東側[ひがしがわ]の階段[かいだん]を閉鎖[へいさ]しております。',
        translation: ['Selama pekerjaan penggantian eskalator, tangga sisi timur kami tutup sementara.', 'During the escalator replacement work, the east staircase is closed off.'],
      },
      {
        context: ['Musim dingin pegunungan', 'Winter mountain road'],
        ja: '積雪[せきせつ]が多[おお]くなる十一月[じゅういちがつ]から春[はる]まで、この山道[やまみち]は冬季[とうき]閉鎖[へいさ]となります。',
        translation: ['Dari November saat salju tebal hingga musim semi, jalan pegunungan ini ditutup selama musim dingin.', 'From November when snow piles up until spring, this mountain road is closed for the winter.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 閉鎖[へいさ].', 'Choose the correct reading for 閉鎖[へいさ].'],
        '閉鎖[へいさ]',
        [
          ['へいさ', 'へいさ'],
          ['へいざ', 'へいざ'],
          ['べいさ', 'べいさ'],
          ['へいくさり', 'へいくさり'],
        ],
        0,
        [
          ['Benar! 閉鎖 dibaca へいさ.', 'Correct! 閉鎖 is read へいさ.'],
          ['鎖 dibaca tanpa dakuten さ, bukan ざ.', '鎖 is unvoiced さ, not ざ.'],
          ['閉 dibaca tanpa dakuten へい.', '閉 is unvoiced へい.'],
          ['鎖 memakai on-yomi さ, bukan kun-yomi くさり.', '鎖 uses the on-yomi さ here, not kun-yomi くさり.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Karena perbaikan atap, area parkir lantai atas ditutup dan mobil diarahkan ke lantai dua. Lengkapi kalimatnya.', 'Because of roof repairs, the rooftop parking deck is closed off and cars are directed to the second floor. Complete the sentence.'],
        '安全[あんぜん]対策[たいさく]のため、屋上[おくじょう]駐車場[ちゅうしゃじょう]は今月末[こんげつまつ]まで（　）されています。',
        [
          ['閉鎖[へいさ]', '閉鎖[へいさ]'],
          ['開講[かいこう]', '開講[かいこう]'],
          ['配布[はいふ]', '配布[はいふ]'],
          ['再開[さいかい]', '再開[さいかい]'],
        ],
        0,
        [
          ['Benar! 閉鎖されています berarti aksesnya sedang ditutup.', 'Correct! 閉鎖されています means it is currently closed off.'],
          ['開講 berarti dimulainya kursus.', '開講 means start of a course.'],
          ['配布 berarti pembagian.', '配布 means distribution.'],
          ['再開 berarti dibuka kembali.', '再開 means reopening.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V699',
    meaning: ['pengumuman resmi kepada publik; publikasi data', 'official announcement; making public; publication'],
    usage: [
      'Menyatakan lembaga, pemerintah, atau perusahaan mengumumkan hasil penyelidikan, statistik, atau keputusan secara resmi kepada masyarakat luas (結果を公表する).',
      'Refers to an organization, government, or company officially releasing findings, statistics, or decisions to the public (結果を公表する).',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: 'アンケート調査[ちょうさ]の結果[けっか]をウェブサイトで公表[こうひょう]する', translation: ['memublikasikan hasil survei kuesioner di situs web', 'to publish the survey findings on the website'] },
        { ja: '審査[しんさ]委員[いいん]の名前[なまえ]を公式[こうしき]に公表[こうひょう]する', translation: ['mengumumkan nama para juri secara resmi', 'to officially announce the names of the judges'] },
      ],
      kanjiLinks: [
        { character: '公', meaning: ['publik; resmi', 'public; official'] },
        { character: '表', meaning: ['menyatakan; menampilkan', 'express; make public'] },
      ],
    },
    examples: [
      {
        context: ['Berita ekonomi', 'Economic news'],
        ja: '統計局[とうけいきょく]は毎年[まいとし]春[はる]に、全国[ぜんこく]の人口[じんこう]推計[すいけい]を公表[こうひょう]しています。',
        translation: ['Biro statistik setiap musim semi mengumumkan estimasi jumlah penduduk nasional ke publik.', 'Every spring the statistics bureau releases national population estimates to the public.'],
      },
      {
        context: ['Privasi data', 'Data privacy'],
        ja: 'ご回答[かいとう]いただいた個人[こじん]名[めい]は、外部[がいぶ]へ公表[こうひょう]することは一切[いっさい]ありません。',
        translation: ['Nama pribadi yang Anda isikan sama sekali tidak akan dipublikasikan ke pihak luar.', 'The personal names you submit will never be disclosed to the public.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 公表[こうひょう].', 'Choose the correct reading for 公表[こうひょう].'],
        '公表[こうひょう]',
        [
          ['こうひょう', 'こうひょう'],
          ['こうびょう', 'こうびょう'],
          ['ごうひょう', 'ごうひょう'],
          ['おおやけひょう', 'おおやけひょう'],
        ],
        0,
        [
          ['Benar! 公表 dibaca こうひょう.', 'Correct! 公表 is read こうひょう.'],
          ['表 dibaca tanpa dakuten ひょう.', '表 is unvoiced ひょう.'],
          ['公 dibaca tanpa dakuten こう.', '公 is unvoiced こう.'],
          ['Kata majemuk ini memakai on-yomi こうひょう.', 'This compound uses the on-yomi reading こうひょう.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Komite peneliti akhirnya merilis laporan temuan kualitas air sungai kepada masyarakat melalui situs resmi. Lengkapi kalimatnya.', 'The research committee finally releases its river water-quality findings to the public online. Complete the sentence.'],
        '水質[すいしつ]検査[けんさ]の最終[さいしゅう]報告書[ほうこくしょ]が、市[し]のホームページで（　）されました。',
        [
          ['公表[こうひょう]', '公表[こうひょう]'],
          ['避難[ひなん]', '避難[ひなん]'],
          ['退場[たいじょう]', '退場[たいじょう]'],
          ['入館[にゅうかん]', '入館[にゅうかん]'],
        ],
        0,
        [
          ['Benar! 報告書が公表されました berarti laporan resmi telah dipublikasikan ke masyarakat.', 'Correct! 報告書が公表されました means the report was made public.'],
          ['避難 berarti evakuasi.', '避難 means evacuation.'],
          ['退場 berarti keluar dari lokasi.', '退場 means exit.'],
          ['入館 berarti masuk gedung umum.', '入館 means entering a public building.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V700',
    meaning: ['pembatalan; pencabutan (reservasi / pesanan / keputusan)', 'cancellation; revocation; withdrawal'],
    usage: [
      'Bentuk nomina dari verba 取り消す (membatalkan/mencabut). Sangat umum dalam prosedur reservasi hotel, tiket, pesanan daring, atau pendaftaran (予約の取り消し).',
      'Noun form of 取り消す (to cancel/revoke). Very common in procedures for canceling hotel reservations, tickets, online orders, or registrations (予約の取り消し).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '宿泊[しゅくはく]予約[よやく]の取[と]り消[け]し手続[てつづ]きを行[おこな]う', translation: ['melakukan prosedur pembatalan reservasi penginapan', 'to complete the cancellation procedure for a hotel booking'] },
        { ja: '当日[とうじつ]の取[と]り消[け]しにはキャンセル料[りょう]がかかる', translation: ['pembatalan pada hari H dikenakan biaya pembatalan', 'same-day cancellation incurs a cancellation fee'] },
      ],
      kanjiLinks: [
        { character: '取', meaning: ['mengambil', 'take'] },
        { character: '消', meaning: ['menghapus', 'erase; cancel'] },
      ],
    },
    examples: [
      {
        context: ['Belanja daring', 'Online shopping'],
        ja: '商品[しょうひん]が発送[はっそう]される前[まえ]であれば、マイページから注文[ちゅうもん]の取[と]り消[け]しができます。',
        translation: ['Selama barang belum dikirim, Anda dapat membatalkan pesanan melalui halaman akun Anda.', 'As long as the item has not shipped yet, you can cancel the order from your account page.'],
      },
      {
        context: ['Reservasi restoran', 'Restaurant booking'],
        ja: '人数[にんずう]変更[へんこう]や予約[よやく]の取[と]り消[け]しは、二日前[ふつかまえ]までにお電話[でんわ]でお知[し]らせください。',
        translation: ['Perubahan jumlah tamu atau pembatalan reservasi harap diberitahukan lewat telepon paling lambat dua hari sebelumnya.', 'Please inform us by phone at least two days in advance for party-size changes or booking cancellations.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 取[と]り消[け]し.', 'Choose the correct reading for 取[と]り消[け]し.'],
        '取[と]り消[け]し',
        [
          ['とりけし', 'とりけし'],
          ['とりしょうし', 'とりしょうし'],
          ['しゅしょうし', 'しゅしょうし'],
          ['とりげし', 'とりげし'],
        ],
        0,
        [
          ['Benar! 取り消し dibaca とりけし (dari 取り消す).', 'Correct! 取り消し is read とりけし (from 取り消す).'],
          ['消 di sini memakai kun-yomi け(し), bukan しょう.', '消 uses the kun-yomi け(し) here, not しょう.'],
          ['Kata ini memakai bacaan kun-yomi とりけし.', 'This word uses the kun-yomi reading とりけし.'],
          ['消 dibaca tanpa dakuten けし.', '消 is unvoiced けし.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Jadwal dinas berubah mendadak sehingga Anda harus membatalkan tiket pesawat yang sudah dipesan. Lengkapi kalimatnya.', 'A sudden change in business plans forces you to cancel your booked flight. Complete the sentence.'],
        '予定[よてい]が変[か]わったため、航空券[こうくうけん]の（　）と払[はら]い戻[もど]しを申[もう]し込[こ]みました。',
        [
          ['取[と]り消[け]し', '取[と]り消[け]し'],
          ['開講[かいこう]', '開講[かいこう]'],
          ['集合[しゅうごう]', '集合[しゅうごう]'],
          ['入館[にゅうかん]', '入館[にゅうかん]'],
        ],
        0,
        [
          ['Benar! 航空券の取り消しと払い戻し berarti pembatalan dan pengembalian dana tiket pesawat.', 'Correct! 航空券の取り消しと払い戻し means ticket cancellation and refund.'],
          ['開講 berarti dimulainya kursus.', '開講 means start of a course.'],
          ['集合 berarti berkumpul.', '集合 means gathering.'],
          ['入館 berarti masuk gedung umum.', '入館 means entering a public building.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
];
