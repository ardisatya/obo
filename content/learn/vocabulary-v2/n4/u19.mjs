// JLPT N4 Unit 19 — Bisnis, kantor & keigo (Business, Office & Keigo: Sonkeigo / Kenjougo)
// Single-source bilingual authored module (35 items: V631–V665).
import { bilingualQ } from '../bilingual-unit.mjs';

export default [
  {
    id: 'V631',
    meaning: ['presiden direktur; CEO perusahaan', 'company president; CEO'],
    usage: [
      'Menyebut pimpinan tertinggi perusahaan. Di dalam perusahaan sendiri, jabatan 社長 sudah mengandung rasa hormat sehingga tidak perlu ditambah さん.',
      'Refers to the top executive of a company. Within one’s own company, the title 社長 already conveys respect and does not take さん.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '新[あたら]しい社長[しゃちょう]が就任[しゅうにん]する', translation: ['presiden direktur baru mulai menjabat', 'a new company president takes office'] },
        { ja: '取引先[とりひきさき]の社長[しゃちょう]に挨拶[あいさつ]する', translation: ['menyapa presiden direktur perusahaan mitra', 'to greet the president of a client company'] },
      ],
      trap: {
        wrong: ['社長さん、書類をお持ちしました。', '社長さん、書類をお持ちしました。'],
        right: ['社長、書類をお持ちしました。', '社長、書類をお持ちしました。'],
        note: [
          'Jangan menambahkan さん setelah nama jabatan (社長さん・部長さん・課長さん salah di kantor sendiri). Cukup panggil 「社長」 atau 「山田社長」.',
          'Do not attach さん after a title inside your own company (社長さん is a mistake). Use 「社長」 or 「山田社長」 directly.',
        ],
      },
      kanjiLinks: [
        { character: '社', meaning: ['perusahaan', 'company'] },
        { character: '長', meaning: ['kepala; pemimpin', 'head; chief'] },
      ],
    },
    examples: [
      {
        context: ['Rapat awal tahun', 'New Year assembly'],
        ja: '仕事[しごと]始[はじ]めの朝礼[ちょうれい]で、社長[しゃちょう]が今年[ことし]の目標[もくひょう]について話[はな]しました。',
        translation: ['Pada apel pagi hari kerja pertama, presiden direktur berbicara mengenai target tahun ini.', 'At the morning assembly on the first workday of the year, the president spoke about this year’s goals.'],
      },
      {
        context: ['Etika ke luar perusahaan', 'Speaking to outsiders'],
        ja: '社外[しゃがい]の方[かた]に話[はな]すときは、「社長[しゃちょう]の鈴木[すずき]」ではなく「鈴木[すずき]」と呼[よ]び捨[す]てにするのがマナーです。',
        translation: ['Saat berbicara kepada pihak luar perusahaan, etikanya menyebut nama keluarga sendiri tanpa gelar (鈴木, bukan 鈴木社長).', 'When speaking to outsiders, etiquette is to drop your own president’s title and refer to them simply by surname.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 社長[しゃちょう].', 'Choose the correct reading for 社長[しゃちょう].'],
        '社長[しゃちょう]',
        [
          ['しゃちょう', 'しゃちょう'],
          ['しゃなが', 'しゃなが'],
          ['じゃちょう', 'じゃちょう'],
          ['しゃちょ', 'しゃちょ'],
        ],
        0,
        [
          ['Benar! 社長 dibaca しゃちょう.', 'Correct! 社長 is read しゃちょう.'],
          ['長 dalam jabatan memakai on-yomi ちょう.', '長 in job titles takes the on-yomi ちょう.'],
          ['社 dibaca tanpa dakuten しゃ.', '社 is unvoiced しゃ.'],
          ['Vokal panjang ちょう diperlukan: しゃちょう.', 'The long vowel ちょう is required: しゃちょう.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda membawakan laporan akhir bulan ke ruangan pimpinan tertinggi perusahaan sendiri. Bagaimana cara menyapa yang paling tepat?', 'You bring the monthly report to your company president’s office. What is the proper way to address them?'],
        '（　）、今月[こんげつ]の営業[えいぎょう]報告[ほうこく]お持[も]ちいたしました。',
        [
          ['社長[しゃちょう]', '社長[しゃちょう]'],
          ['社長[しゃちょう]さん', '社長[しゃちょう]さん'],
          ['来客[らいきゃく]', '来客[らいきゃく]'],
          ['販売員[はんばいいん]', '販売員[はんばいいん]'],
        ],
        0,
        [
          ['Benar! Jabatan 社長 sudah hormat sehingga dipanggil langsung tanpa さん.', 'Correct! The title 社長 is already respectful and used directly without さん.'],
          ['社長さん tidak dipakai di dalam perusahaan sendiri.', '社長さん is avoided inside one’s own company.'],
          ['来客 berarti tamu yang berkunjung.', '来客 means visiting guest.'],
          ['販売員 berarti pegawai penjualan.', '販売員 means sales clerk.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V632',
    meaning: ['kepala bagian; kepala divisi', 'department manager; division head'],
    usage: [
      'Menyebut pimpinan satu departemen/divisi besar (seperti 営業部長 = kepala divisi penjualan), berada di bawah direktur dan di atas 課長.',
      'Refers to the head of a major department (e.g., 営業部長 = sales department head), ranking above 課長 and below executives.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '営業[えいぎょう]部長[ぶちょう]に結果[けっか]を報告[ほうこく]する', translation: ['melaporkan hasil kepada kepala divisi penjualan', 'to report the results to the sales department manager'] },
        { ja: '部長[ぶちょう]の承認[しょうにん]をもらう', translation: ['mendapatkan persetujuan kepala bagian', 'to obtain the department head’s approval'] },
      ],
      kanjiLinks: [
        { character: '部', meaning: ['divisi; bagian', 'department'] },
        { character: '長', meaning: ['kepala; ketua', 'head; chief'] },
      ],
    },
    examples: [
      {
        context: ['Persetujuan proyek', 'Project approval'],
        ja: '新[あたら]しい企画[きかく]を始[はじ]めるには、まず部長[ぶちょう]の許可[きょか]を得[え]る必要[ひつよう]があります。',
        translation: ['Untuk memulai proyek baru, pertama-tama kita perlu memperoleh izin kepala bagian.', 'To launch the new project, we first need to get permission from the department head.'],
      },
      {
        context: ['Klub sekolah', 'School club'],
        ja: '高校[こうこう]時代[じだい]は吹奏楽[すいそうがく]部[ぶ]の部長[ぶちょう]として、五十人[ごじゅうにん]の部員[ぶいん]をまとめました。',
        translation: ['Saat SMA saya menjadi ketua klub orkes tiup dan memimpin lima puluh anggota.', 'In high school I was captain of the brass band club and led fifty members.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 部長[ぶちょう].', 'Choose the correct reading for 部長[ぶちょう].'],
        '部長[ぶちょう]',
        [
          ['ぶちょう', 'ぶちょう'],
          ['ふちょう', 'ふちょう'],
          ['かちょう', 'かちょう'],
          ['ぶなが', 'ぶなが'],
        ],
        0,
        [
          ['Benar! 部長 dibaca ぶちょう.', 'Correct! 部長 is read ぶちょう.'],
          ['ふちょう adalah 不調 (kondisi kurang fit).', 'ふちょう is 不調 (poor condition).'],
          ['かちょう adalah 課長 (kepala seksi).', 'かちょう is 課長 (section manager).'],
          ['長 pada nama jabatan dibaca ちょう.', '長 in titles is read ちょう.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Karyawan menyerahkan anggaran tahunan divisi untuk ditandatangani oleh kepala divisi. Lengkapi kalimatnya.', 'An employee submits the department’s annual budget to the division head for sign-off. Complete the sentence.'],
        '来年度[らいねんど]の予算[よさん]案[あん]ができたので、午後[ごご]の会議[かいぎ]で（　）に説明[せつめい]します。',
        [
          ['部長[ぶちょう]', '部長[ぶちょう]'],
          ['販売員[はんばいいん]', '販売員[はんばいいん]'],
          ['応接室[おうせつしつ]', '応接室[おうせつしつ]'],
          ['名刺[めいし]', '名刺[めいし]'],
        ],
        0,
        [
          ['Benar! 部長 adalah kepala divisi yang berwenang memeriksa anggaran bagian.', 'Correct! 部長 is the department manager who reviews the division’s budget.'],
          ['販売員 berarti pegawai penjualan.', '販売員 means sales clerk.'],
          ['応接室 berarti ruang tamu kantor.', '応接室 means reception room.'],
          ['名刺 berarti kartu nama.', '名刺 means business card.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V633',
    meaning: ['kepala seksi; manajer unit', 'section chief; section manager'],
    usage: [
      'Menyebut pimpinan satu seksi/sub-unit (課) di bawah 部長. Dalam organisasi Jepang, 課長 biasanya menjadi atasan langsung yang paling sering diajak berkonsultasi sehari-hari.',
      'Refers to the head of a section (課) under a 部長. In Japanese companies, the 課長 is typically the hands-on direct manager staff consult daily.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '課長[かちょう]にスケジュールを確認[かくにん]してもらう', translation: ['meminta kepala seksi mengecek jadwal', 'to have the section manager check the schedule'] },
        { ja: '来年[らいねん]から課長[かちょう]に昇進[しょうしん]する', translation: ['naik jabatan menjadi kepala seksi mulai tahun depan', 'to be promoted to section chief next year'] },
      ],
      kanjiLinks: [
        { character: '課', meaning: ['seksi; unit kerja', 'section; division'] },
        { character: '長', meaning: ['kepala; pemimpin', 'head; chief'] },
      ],
    },
    examples: [
      {
        context: ['Konsultasi kantor', 'Office consultation'],
        ja: '見積書[みつもりしょ]の金額[きんがく]に間違[まちが]いがないか、発送[はっそう]前[まえ]に課長[かちょう]に目[め]を通[とお]していただきました。',
        translation: ['Sebelum dikirim, saya meminta kepala seksi meninjau apakah ada kesalahan nominal pada surat penawaran.', 'Before sending it out, I had the section chief look over the estimate to verify the figures.'],
      },
      {
        context: ['Telepon masuk', 'Incoming call'],
        ja: 'あいにく課長[かちょう]の佐藤[さとう]はただいま外出[がいしゅつ]しております。',
        translation: ['Mohon maaf, saat ini Saudara Sato (kepala seksi kami) sedang berada di luar kantor.', 'I’m afraid our section manager, Sato, is currently out of the office.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 課長[かちょう].', 'Choose the correct reading for 課長[かちょう].'],
        '課長[かちょう]',
        [
          ['かちょう', 'かちょう'],
          ['がちょう', 'がちょう'],
          ['ぶちょう', 'ぶちょう'],
          ['しゃちょう', 'しゃちょう'],
        ],
        0,
        [
          ['Benar! 課長 dibaca かちょう.', 'Correct! 課長 is read かちょう.'],
          ['がちょう berarti angsa!', 'がちょう means goose!'],
          ['ぶちょう adalah 部長 (kepala bagian).', 'ぶちょう is 部長 (department head).'],
          ['しゃちょう adalah 社長 (presiden direktur).', 'しゃちょう is 社長 (company president).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Dalam struktur perusahaan Jepang, siapa pemimpin seksi yang berada tepat satu tingkat di bawah 部長?', 'In Japanese corporate hierarchy, who heads a section directly under a 部長?'],
        '部長[ぶちょう]の下[した]でチームの日常[にちじょう]業務[ぎょうむ]をまとめる役職[やくしょく]は（　）です。',
        [
          ['課長[かちょう]', '課長[かちょう]'],
          ['社長[しゃちょう]', '社長[しゃちょう]'],
          ['来客[らいきゃく]', '来客[らいきゃく]'],
          ['販売員[はんばいいん]', '販売員[はんばいいん]'],
        ],
        0,
        [
          ['Benar! 課長 memimpin satu seksi (課) di bawah 部長 (部).', 'Correct! A 課長 heads a section (課) under a 部長 (部).'],
          ['社長 adalah pimpinan tertinggi seluruh perusahaan.', '社長 is the top executive of the entire company.'],
          ['来客 berarti tamu yang datang.', '来客 means visitor.'],
          ['販売員 berarti pegawai penjualan.', '販売員 means sales clerk.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V634',
    meaning: ['karyawan perusahaan; pegawai tetap', 'company employee; staff member'],
    usage: [
      'Menyebut karyawan dari suatu perusahaan tertentu (うちの社員 = karyawan kami, 新入社員 = karyawan baru, 正社員 = karyawan tetap).',
      'Refers to an employee of a specific company (うちの社員 = our staff, 新入社員 = new hire, 正社員 = full-time regular employee).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '全[ぜん]社員[しゃいん]が参加[さんか]する研修[けんしゅう]', translation: ['pelatihan yang diikuti seluruh karyawan', 'training attended by all employees'] },
        { ja: '正[せい]社員[しゃいん]として採用[さいよう]される', translation: ['diterima sebagai karyawan tetap', 'to be hired as a full-time regular employee'] },
      ],
      nuance: [
        {
          compareTerm: '会社員',
          diff: [
            '会社員 dipakai untuk menyebut profesi secara umum (“Saya pegawai kantoran”), sedangkan 社員 menekankan keanggotaan di suatu perusahaan tertentu (A社の社員・正社員).',
            '会社員 names the general occupation (“I’m an office worker”), while 社員 emphasizes membership in a specific firm (A社の社員, 正社員).',
          ],
        },
      ],
      kanjiLinks: [
        { character: '社', meaning: ['perusahaan', 'company'] },
        { character: '員', meaning: ['anggota; pegawai', 'member; staff'] },
      ],
    },
    examples: [
      {
        context: ['Orientasi April', 'April onboarding'],
        ja: '四月[しがつ]に入社[にゅうしゃ]した新入[しんにゅう]社員[しゃいん]たちが、名刺[めいし]交換[こうかん]の練習[れんしゅう]をしています。',
        translation: ['Para karyawan baru yang masuk bulan April sedang berlatih bertukar kartu nama.', 'The new employees who joined in April are practicing exchanging business cards.'],
      },
      {
        context: ['Kantin kantor', 'Company cafeteria'],
        ja: '本社[ほんしゃ]の社員[しゃいん]食堂[しょくどう]は栄養[えいよう]バランスがよく、値段[ねだん]も手頃[てごろ]です。',
        translation: ['Kantin karyawan di kantor pusat gizinya seimbang dan harganya juga terjangkau.', 'The employee cafeteria at headquarters has balanced meals at reasonable prices.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 社員[しゃいん].', 'Choose the correct reading for 社員[しゃいん].'],
        '社員[しゃいん]',
        [
          ['しゃいん', 'しゃいん'],
          ['じゃいん', 'じゃいん'],
          ['かいしゃいん', 'かいしゃいん'],
          ['しゃえん', 'しゃえん'],
        ],
        0,
        [
          ['Benar! 社員 dibaca しゃいん.', 'Correct! 社員 is read しゃいん.'],
          ['社 dibaca tanpa dakuten しゃ.', '社 is unvoiced しゃ.'],
          ['かいしゃいん ditulis 会社員.', 'かいしゃいん is written 会社員.'],
          ['員 dibaca いん, bukan えん.', '員 is read いん, not えん.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Perusahaan mengadakan wisata tahunan untuk mempererat hubungan seluruh pegawainya. Lengkapi kalimatnya.', 'The company holds an annual trip to strengthen bonds among all its employees. Complete the sentence.'],
        '今年[ことし]の秋[あき]は、（　）旅行[りょこう]で箱根[はこね]の温泉[おんせん]へ行[い]く予定[よてい]です。',
        [
          ['社員[しゃいん]', '社員[しゃいん]'],
          ['来客[らいきゃく]', '来客[らいきゃく]'],
          ['書類[しょるい]', '書類[しょるい]'],
          ['敬語[けいご]', '敬語[けいご]'],
        ],
        0,
        [
          ['Benar! 社員旅行 berarti wisata karyawan perusahaan.', 'Correct! 社員旅行 means a company employee trip.'],
          ['来客 berarti tamu yang berkunjung.', '来客 means visiting guest.'],
          ['書類 berarti dokumen.', '書類 means documents.'],
          ['敬語 berarti bahasa hormat.', '敬語 means honorific language.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V635',
    meaning: ['pegawai penjualan; pramuniaga', 'salesperson; sales associate; shop clerk'],
    usage: [
      'Menyebut staf yang bertugas melayani pembeli dan menjual barang di toko, toserba, atau stan pameran (lebih spesifik dan formal dibanding 店員).',
      'Refers to staff who assist customers and sell goods at a store, department store, or booth (more specific and formal than 店員).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '家電[かでん]量販店[りょうはんてん]の販売員[はんばいいん]に相談[そうだん]する', translation: ['berkonsultasi dengan pramuniaga toko elektronik', 'to consult a sales associate at an electronics store'] },
        { ja: '丁寧[ていねい]な接客[せっきゃく]をする販売員[はんばいいん]', translation: ['pegawai penjualan yang melayani pelanggan dengan ramah', 'a sales clerk who provides courteous customer service'] },
      ],
      kanjiLinks: [
        { character: '販', meaning: ['menjual', 'sell; trade'] },
        { character: '売', meaning: ['menjual', 'sell'] },
        { character: '員', meaning: ['petugas; pegawai', 'staff; member'] },
      ],
    },
    examples: [
      {
        context: ['Di toserba', 'At a department store'],
        ja: '靴[くつ]のサイズが合[あ]うか迷[まよ]っていたら、販売員[はんばいいん]が別[べつ]の幅[はば]の靴[くつ]を持[も]ってきてくれました。',
        translation: ['Saat saya ragu ukuran sepatunya pas atau tidak, pramuniaga membawakan sepatu dengan lebar berbeda.', 'When I wasn’t sure about the shoe size, the sales associate brought out a pair in a different width.'],
      },
      {
        context: ['Lowongan kerja', 'Job listing'],
        ja: '駅前[えきまえ]の新[あたら]しい洋菓子店[ようがしてん]で、週末[しゅうまつ]の販売員[はんばいいん]を募集[ぼしゅう]しています。',
        translation: ['Toko kue baru di depan stasiun sedang membuka lowongan pramuniaga akhir pekan.', 'The new pastry shop in front of the station is recruiting weekend sales staff.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 販売員[はんばいいん].', 'Choose the correct reading for 販売員[はんばいいん].'],
        '販売員[はんばいいん]',
        [
          ['はんばいいん', 'はんばいいん'],
          ['はんまいいん', 'はんまいいん'],
          ['ばんばいいん', 'ばんばいいん'],
          ['はんばいん', 'はんばいん'],
        ],
        0,
        [
          ['Benar! 販売員 dibaca はんばいいん.', 'Correct! 販売員 is read はんばいいん.'],
          ['売 di sini dibaca ばい, bukan まい.', '売 is read ばい here, not まい.'],
          ['販 dibaca tanpa dakuten はん.', '販 is unvoiced はん.'],
          ['Perhatikan dua huruf い berturut-turut: はんばいいん.', 'Notice the two consecutive い morae: はんばいいん.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Di gerai kosmetik, pengunjung bertanya jenis pelembap yang cocok kepada staf penjualan. Lengkapi kalimatnya.', 'At a cosmetics counter, a shopper asks the sales associate which moisturizer suits them. Complete the sentence.'],
        '肌[はだ]に合[あ]う商品[しょうひん]を選[えら]びたかったので、売[う]り場[ば]の（　）におすすめを尋[たず]ねました。',
        [
          ['販売員[はんばいいん]', '販売員[はんばいいん]'],
          ['社長[しゃちょう]', '社長[しゃちょう]'],
          ['会議室[かいぎしつ]', '会議室[かいぎしつ]'],
          ['謙譲語[けんじょうご]', '謙譲語[けんじょうご]'],
        ],
        0,
        [
          ['Benar! 売り場の販売員 adalah pramuniaga di area penjualan.', 'Correct! 売り場の販売員 means the sales associate on the sales floor.'],
          ['社長 berarti presiden direktur.', '社長 means company president.'],
          ['会議室 berarti ruang rapat.', '会議室 means meeting room.'],
          ['謙譲語 berarti ragam rendah hati.', '謙譲語 means humble language.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V636',
    meaning: ['pelanggan; tamu (sangat hormat)', 'customer; guest; client (honorific)'],
    usage: [
      'Bentuk hormat untuk menyebut tamu, penumpang, pembeli, atau klien (lebih tinggi daripada お客さん). Sangat lazim dipakai di toko, hotel, stasiun, dan kantor.',
      'Respectful term for a customer, passenger, guest, or client (more formal than お客さん). Standard in shops, hotels, stations, and offices.',
    ],
    guide: {
      pos: 'noun',
      register: 'polite',
      collocations: [
        { ja: 'お客様[きゃくさま]を応接室[おうせつしつ]へご案内[あんない]する', translation: ['mengantar tamu ke ruang penerimaan', 'to escort a guest to the reception room'] },
        { ja: 'お客様[きゃくさま]からのご要望[ようぼう]にお応[こた]えする', translation: ['memenuhi permintaan dari pelanggan', 'to respond to a customer’s request'] },
      ],
      kanjiLinks: [
        { character: '客', meaning: ['tamu; pelanggan', 'guest; customer'] },
        { character: '様', meaning: ['tuan/nyonya (sangat hormat)', 'honorific suffix'] },
      ],
    },
    examples: [
      {
        context: ['Pengumuman stasiun', 'Station announcement'],
        ja: 'まもなく一番線[いちばんせん]に電車[でんしゃ]が参[まい]ります。お客様[きゃくさま]は黄色[きいろ]い線[せん]の内側[うちがわ]でお待[ま]ちください。',
        translation: ['Sebentar lagi kereta tiba di jalur 1. Para penumpang harap menunggu di belakang garis kuning.', 'A train is arriving shortly at Platform 1. Passengers, please wait behind the yellow line.'],
      },
      {
        context: ['Layanan pelanggan', 'Customer service'],
        ja: '大切[たいせつ]なお客様[きゃくさま]がいらっしゃいますので、事前[じぜん]にお茶[ちゃ]の準備[じゅんび]をしておきましょう。',
        translation: ['Karena tamu penting akan datang, mari siapkan teh terlebih dahulu.', 'An important client is coming, so let’s prepare tea in advance.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk お客様[きゃくさま].', 'Choose the correct reading for お客様[きゃくさま].'],
        'お客様[きゃくさま]',
        [
          ['おきゃくさま', 'おきゃくさま'],
          ['おかくさま', 'おかくさま'],
          ['おきゃくさん', 'おきゃくさん'],
          ['おきゃくよう', 'おきゃくよう'],
        ],
        0,
        [
          ['Benar! お客様 dibaca おきゃくさま.', 'Correct! お客様 is read おきゃくさま.'],
          ['客 di sini dibaca きゃく, bukan かく.', '客 is read きゃく here, not かく.'],
          ['様 dibaca さま, bukan さん.', '様 is read さま, not さん.'],
          ['よう adalah on-yomi 様 (mis. 様子), bukan akhiran hormat.', 'よう is the on-yomi of 様 (as in 様子), not the honorific suffix.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Resepsionis hotel menyapa tamu yang baru melangkah masuk ke lobi. Pilih sapaan yang tepat.', 'A hotel receptionist greets a guest stepping into the lobby. Choose the right form of address.'],
        '（　）、いらっしゃいませ。ご宿泊[しゅくはく]のご予約[よやく]でしょうか。',
        [
          ['お客様[きゃくさま]', 'お客様[きゃくさま]'],
          ['社員[しゃいん]', '社員[しゃいん]'],
          ['課長[かちょう]', '課長[かちょう]'],
          ['担当[たんとう]', '担当[たんとう]'],
        ],
        0,
        [
          ['Benar! お客様 adalah sebutan hormat baku untuk tamu/pelanggan.', 'Correct! お客様 is the standard honorific way to address a guest or customer.'],
          ['社員 berarti karyawan.', '社員 means employee.'],
          ['課長 berarti kepala seksi.', '課長 means section manager.'],
          ['担当 berarti penanggung jawab.', '担当 means person in charge.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V637',
    meaning: ['tamu yang berkunjung; kunjungan tamu', 'visitor; caller; company guest'],
    usage: [
      'Menyebut tamu yang datang berkunjung ke rumah atau kantor, biasanya dipakai saat membicarakan jadwal antar sesama staf (来客がある / 来客中 = sedang menerima tamu).',
      'Refers to a visitor arriving at a home or office, commonly used internally among staff (来客がある / 来客中 = currently with a visitor).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '来客[らいきゃく]用[よう]のスリッパを出[だ]す', translation: ['mengeluarkan sandal khusus tamu', 'to put out slippers for visitors'] },
        { ja: 'ただいま来客[らいきゃく]中[ちゅう]のため席[せき]を外[はず]している', translation: ['sedang meninggalkan meja karena sedang menerima tamu', 'away from one’s desk because one is currently with a visitor'] },
      ],
      kanjiLinks: [
        { character: '来', meaning: ['datang', 'come'] },
        { character: '客', meaning: ['tamu', 'guest'] },
      ],
    },
    examples: [
      {
        context: ['Jadwal kantor', 'Office schedule'],
        ja: '午後[ごご]二時[にじ]から重要[じゅうよう]な来客[らいきゃく]があるので、応接室[おうせつしつ]を空[あ]けておいてください。',
        translation: ['Mulai pukul dua siang ada tamu penting yang berkunjung, jadi tolong kosongkan ruang tamu kantor.', 'We have an important visitor at 2 p.m., so please keep the reception room free.'],
      },
      {
        context: ['Menerima telepon', 'Answering the phone'],
        ja: '部長[ぶちょう]はただいま来客[らいきゃく]対応[たいおう]中[ちゅう]ですので、終[お]わり次第[しだい]折[お]り返[かえ]しお電話[でんわ]いたします。',
        translation: ['Kepala bagian saat ini sedang menemui tamu, jadi segera setelah selesai beliau akan menelepon balik.', 'The department manager is currently with a visitor, so we will return your call as soon as they finish.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 来客[らいきゃく].', 'Choose the correct reading for 来客[らいきゃく].'],
        '来客[らいきゃく]',
        [
          ['らいきゃく', 'らいきゃく'],
          ['ききゃく', 'ききゃく'],
          ['らいかく', 'らいかく'],
          ['くれきゃく', 'くれきゃく'],
        ],
        0,
        [
          ['Benar! 来客 dibaca らいきゃく.', 'Correct! 来客 is read らいきゃく.'],
          ['来 pada kata majemuk on-yomi dibaca らい.', '来 takes the on-yomi らい in compounds.'],
          ['客 di sini dibaca きゃく, bukan かく.', '客 is read きゃく here, not かく.'],
          ['Kata ini memakai on-yomi らいきゃく.', 'This compound uses on-yomi らいきゃく.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Papan di depan pintu kantor tertulis bahwa direktur sedang menerima tamu luar. Lengkapi kalimatnya.', 'A note at the office door indicates the director is currently meeting with visitors. Complete the sentence.'],
        '急[きゅう]な（　）が入[はい]ったため、打[う]ち合[あ]わせを三十分[さんじゅっぷん]遅[おく]らせてもよろしいでしょうか。',
        [
          ['来客[らいきゃく]', '来客[らいきゃく]'],
          ['資料[しりょう]', '資料[しりょう]'],
          ['名刺[めいし]', '名刺[めいし]'],
          ['敬語[けいご]', '敬語[けいご]'],
        ],
        0,
        [
          ['Benar! 急な来客が入る berarti mendadak kedatangan tamu.', 'Correct! 急な来客が入る means an unexpected visitor drops in.'],
          ['資料 berarti materi rujukan.', '資料 means materials.'],
          ['名刺 berarti kartu nama.', '名刺 means business card.'],
          ['敬語 berarti bahasa hormat.', '敬語 means honorifics.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V638',
    meaning: ['ruang tamu kantor; ruang penerimaan tamu', 'reception room; parlor (for guests)'],
    usage: [
      'Menyebut ruangan khusus yang rapi dan dilengkapi sofa atau meja untuk menjamu tamu bisnis di perusahaan (berbeda dengan 会議室 untuk rapat kerja).',
      'Refers to a tidy room with seating set aside to receive business guests or visitors (distinct from a 会議室 for working meetings).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: 'お客様[きゃくさま]を応接室[おうせつしつ]へお通[とお]しする', translation: ['mempersilakan tamu masuk ke ruang penerimaan', 'to show a guest into the reception room'] },
        { ja: '応接室[おうせつしつ]にお茶[ちゃ]を運[はこ]ぶ', translation: ['mengantarkan teh ke ruang tamu kantor', 'to bring tea to the reception room'] },
      ],
      kanjiLinks: [
        { character: '応', meaning: ['menyambut; menanggapi', 'respond; receive'] },
        { character: '接', meaning: ['menjamu; menemui', 'receive; meet'] },
        { character: '室', meaning: ['ruangan', 'room'] },
      ],
    },
    examples: [
      {
        context: ['Menerima klien', 'Receiving a client'],
        ja: '受付[うけつけ]の方[かた]に案内[あんない]され、静[しず]かな応接室[おうせつしつ]で担当者[たんとうしゃ]を待[ま]ちました。',
        translation: ['Diantar oleh resepsionis, saya menunggu penanggung jawab di ruang penerimaan tamu yang tenang.', 'Guided by the receptionist, I waited for the person in charge in a quiet reception room.'],
      },
      {
        context: ['Etika duduk', 'Seating etiquette'],
        ja: '応接室[おうせつしつ]では、入口[いりぐち]から一番[いちばん]遠[とお]い上座[かみざ]にお客様[きゃくさま]をご案内[あんない]します。',
        translation: ['Di ruang penerimaan tamu, kita mempersilakan tamu duduk di tempat kehormatan yang paling jauh dari pintu.', 'In a reception room, you seat the guest in the seat of honor farthest from the door.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 応接室[おうせつしつ].', 'Choose the correct reading for 応接室[おうせつしつ].'],
        '応接室[おうせつしつ]',
        [
          ['おうせつしつ', 'おうせつしつ'],
          ['おせつしつ', 'おせつしつ'],
          ['おうぜつしつ', 'おうぜつしつ'],
          ['おうせつじつ', 'おうせつじつ'],
        ],
        0,
        [
          ['Benar! 応接室 dibaca おうせつしつ.', 'Correct! 応接室 is read おうせつしつ.'],
          ['応 memakai vokal panjang おう.', '応 has a long vowel おう.'],
          ['接 dibaca tanpa dakuten せつ.', '接 is unvoiced せつ.'],
          ['室 dibaca しつ, bukan じつ.', '室 is read しつ, not じつ.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Tamu dari perusahaan mitra baru tiba di lobi; resepsionis mempersilakan mereka duduk sambil menunggu direktur. Lengkapi kalimatnya.', 'Guests from a partner firm arrive in the lobby; the receptionist shows them to a parlor while they wait for the director. Complete the sentence.'],
        'ただいま社長[しゃちょう]を呼[よ]んで参[まい]りますので、どうぞこちらの（　）でお掛[か]けになってお待[ま]ちください。',
        [
          ['応接室[おうせつしつ]', '応接室[おうせつしつ]'],
          ['名刺[めいし]', '名刺[めいし]'],
          ['販売員[はんばいいん]', '販売員[はんばいいん]'],
          ['書類[しょるい]', '書類[しょるい]'],
        ],
        0,
        [
          ['Benar! 応接室 adalah ruangan khusus untuk menyambut tamu bisnis.', 'Correct! 応接室 is the reception parlor for welcoming business guests.'],
          ['名刺 berarti kartu nama.', '名刺 means business card.'],
          ['販売員 berarti pegawai penjualan.', '販売員 means sales clerk.'],
          ['書類 berarti dokumen.', '書類 means documents.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V639',
    meaning: ['ruang rapat', 'meeting room; conference room'],
    usage: [
      'Menyebut ruangan di kantor, hotel, atau pusat konferensi yang dipakai untuk rapat internal, presentasi, atau diskusi tim (会議室を予約する).',
      'Refers to a room in an office, hotel, or center used for team meetings, presentations, or conferences (会議室を予約する).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: 'プロジェクター付[つ]きの会議室[かいぎしつ]を予約[よやく]する', translation: ['memesan ruang rapat yang dilengkapi proyektor', 'to book a meeting room equipped with a projector'] },
        { ja: '会議室[かいぎしつ]のホワイトボードを消[け]す', translation: ['menghapus papan tulis putih di ruang rapat', 'to erase the whiteboard in the meeting room'] },
      ],
      kanjiLinks: [
        { character: '会', meaning: ['bertemu; rapat', 'meet'] },
        { character: '議', meaning: ['berdiskusi; bermusyawarah', 'discuss; deliberate'] },
        { character: '室', meaning: ['ruangan', 'room'] },
      ],
    },
    examples: [
      {
        context: ['Persiapan rapat', 'Meeting prep'],
        ja: '十時[じゅうじ]からオンライン打[う]ち合[あ]わせがあるので、三階[さんがい]の小[ちい]さい会議室[かいぎしつ]を押[お]さえました。',
        translation: ['Karena pukul sepuluh ada rapat daring, saya sudah memesan ruang rapat kecil di lantai tiga.', 'Since we have an online meeting at ten, I booked the small conference room on the third floor.'],
      },
      {
        context: ['Selesai rapat', 'After a meeting'],
        ja: '次[つぎ]に使[つか]う人[ひと]のために、会議室[かいぎしつ]を出[で]るときは椅子[いす]をきれいに戻[もど]しましょう。',
        translation: ['Demi pengguna berikutnya, mari rapikan kembali kursi saat keluar dari ruang rapat.', 'For the next people using it, let’s push the chairs back in neatly when leaving the meeting room.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 会議室[かいぎしつ].', 'Choose the correct reading for 会議室[かいぎしつ].'],
        '会議室[かいぎしつ]',
        [
          ['かいぎしつ', 'かいぎしつ'],
          ['かいきしつ', 'かいきしつ'],
          ['がいぎしつ', 'がいぎしつ'],
          ['かいぎじつ', 'かいぎじつ'],
        ],
        0,
        [
          ['Benar! 会議室 dibaca かいぎしつ.', 'Correct! 会議室 is read かいぎしつ.'],
          ['議 dibaca bersuara ぎ, bukan き.', '議 is voiced ぎ, not き.'],
          ['会 dibaca tanpa dakuten かい.', '会 is unvoiced かい.'],
          ['室 dibaca しつ, bukan じつ.', '室 is read しつ, not じつ.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Dua puluh orang anggota proyek akan berkumpul untuk membahas jadwal peluncuran produk baru. Lengkapi kalimatnya.', 'Twenty project members will gather to review the new product launch schedule. Complete the sentence.'],
        '参加[さんか]者[しゃ]が二十名[にじゅうめい]を超[こ]えるので、一番[いちばん]広[ひろ]い（　）を使[つか]いましょう。',
        [
          ['会議室[かいぎしつ]', '会議室[かいぎしつ]'],
          ['販売員[はんばいいん]', '販売員[はんばいいん]'],
          ['資料[しりょう]', '資料[しりょう]'],
          ['承知[しょうち]', '承知[しょうち]'],
        ],
        0,
        [
          ['Benar! 会議室 cocok untuk rapat tim yang melibatkan banyak peserta.', 'Correct! 会議室 is the room for team meetings with many participants.'],
          ['販売員 berarti pegawai penjualan.', '販売員 means sales clerk.'],
          ['資料 berarti materi rujukan.', '資料 means materials.'],
          ['承知 berarti memahami/menyanggupi.', '承知 means acknowledgment.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V640',
    meaning: ['rapat koordinasi; diskusi persiapan', 'briefing; coordination meeting; prior arrangement'],
    usage: [
      'Menyebut pertemuan yang lebih praktis dan ringkas untuk menyelaraskan detail rencana, jadwal, atau pelaksanaan (打ち合わせをする).',
      'Refers to a practical, focused meeting to align details, schedules, or logistics before an event or project (打ち合わせをする).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '事前[じぜん]に細[こま]かい段取[だんど]りの打[う]ち合[あ]わせをする', translation: ['mengadakan rapat koordinasi atas rincian teknis sebelumnya', 'to hold a coordination meeting on the finer logistics beforehand'] },
        { ja: 'クライアントとオンラインで打[う]ち合[あ]わせを行[おこな]う', translation: ['melakukan diskusi persiapan secara daring dengan klien', 'to have an online planning meeting with a client'] },
      ],
      nuance: [
        {
          compareTerm: '会議',
          diff: [
            '会議 bernuansa lebih resmi dan membahas keputusan besar/organisasi, sedangkan 打ち合わせ berfokus pada penyelarasan teknis antar pihak yang terlibat.',
            '会議 sounds more formal and decision-oriented, while 打ち合わせ focuses on practical coordination between the people involved.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '打', meaning: ['memukul; menyepakati', 'strike; arrange'] },
        { character: '合', meaning: ['menyelaraskan; cocok', 'fit; align'] },
      ],
    },
    examples: [
      {
        context: ['Persiapan acara', 'Event prep'],
        ja: '司会者[しかいしゃ]と音響[おんきょう]スタッフで、本番[ほんばん]前[まえ]に最後[さいご]の打[う]ち合[あ]わせをしました。',
        translation: ['Pembawa acara dan staf tata suara mengadakan rapat koordinasi terakhir sebelum acara dimulai.', 'The MC and sound crew held one last briefing before the show began.'],
      },
      {
        context: ['Koordinasi desain', 'Design sync'],
        ja: '明日[あした]の午後[ごご]、デザインの修正[しゅうせい]点[てん]について三十分[さんじゅっぷん]ほど打[う]ち合[あ]わせできますか。',
        translation: ['Besok siang bisakah kita rapat koordinasi sekitar 30 menit soal poin revisi desain?', 'Can we meet for about thirty minutes tomorrow afternoon to go over the design revisions?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 打[う]ち合[あ]わせ.', 'Choose the correct reading for 打[う]ち合[あ]わせ.'],
        '打[う]ち合[あ]わせ',
        [
          ['うちあわせ', 'うちあわせ'],
          ['だあわせ', 'だあわせ'],
          ['うちごうわせ', 'うちごうわせ'],
          ['うたあわせ', 'うたあわせ'],
        ],
        0,
        [
          ['Benar! 打ち合わせ dibaca うちあわせ.', 'Correct! 打ち合わせ is read うちあわせ.'],
          ['打 memakai kun-yomi うち.', '打 uses the kun-yomi うち.'],
          ['合 memakai kun-yomi あ(わせ).', '合 uses the kun-yomi あ(わせ).'],
          ['Bentuk sambung 打つ adalah うち, bukan うた.', 'The stem of 打つ is うち, not うた.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Dua tim perlu menyepakati alur acara dan pembagian mikrofon sebelum seminar dimulai. Lengkapi kalimatnya.', 'Two teams need to align the event flow and microphone handoffs before the seminar starts. Complete the sentence.'],
        '当日[とうじつ]に混乱[こんらん]しないよう、関係者[かんけいしゃ]で十分[じゅうぶん]に（　）をしておきましょう。',
        [
          ['打[う]ち合[あ]わせ', '打[う]ち合[あ]わせ'],
          ['名刺[めいし]', '名刺[めいし]'],
          ['応接室[おうせつしつ]', '応接室[おうせつしつ]'],
          ['販売員[はんばいいん]', '販売員[はんばいいん]'],
        ],
        0,
        [
          ['Benar! 打ち合わせをする berarti mengadakan rapat koordinasi persiapan.', 'Correct! 打ち合わせをする means to hold a coordination meeting.'],
          ['名刺 berarti kartu nama.', '名刺 means business card.'],
          ['応接室 berarti ruang tamu kantor.', '応接室 means reception room.'],
          ['販売員 berarti pegawai penjualan.', '販売員 means sales clerk.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V641',
    meaning: ['materi rujukan; bahan presentasi / data', 'materials; reference data; handouts'],
    usage: [
      'Menyebut bahan bacaan, data, slide, atau makalah yang dipakai untuk presentasi, riset, atau rapat (資料を作る / 資料を配る).',
      'Refers to slides, data, handouts, or reference materials prepared for a meeting, presentation, or research (資料を作る / 資料を配る).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '会議[かいぎ]の資料[しりょう]を人数分[にんずうぶん]印刷[いんさつ]する', translation: ['mencetak materi rapat sejumlah peserta', 'to print meeting handouts for everyone'] },
        { ja: '図書館[としょかん]で歴史[れきし]の資料[しりょう]を集[あつ]める', translation: ['mengumpulkan bahan rujukan sejarah di perpustakaan', 'to gather historical reference materials at the library'] },
      ],
      nuance: [
        {
          compareTerm: '書類',
          diff: [
            '資料 adalah bahan informasi, data, atau slide rujukan, sedangkan 書類 adalah dokumen administratif/resmi seperti formulir, kontrak, dan surat keterangan.',
            '資料 means reference materials, data, or presentation handouts, whereas 書類 means formal paperwork such as forms, contracts, and certificates.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '資', meaning: ['sumber; bahan', 'resources; data'] },
        { character: '料', meaning: ['bahan; materi', 'material; fee'] },
      ],
    },
    examples: [
      {
        context: ['Sebelum rapat', 'Before a meeting'],
        ja: '明日[あした]の提案[ていあん]に使[つか]う資料[しりょう]は、事前[じぜん]にメールで共有[きょうゆう]しておきます。',
        translation: ['Materi yang akan dipakai untuk presentasi besok akan saya bagikan lewat surel terlebih dahulu.', 'I will share the materials for tomorrow’s proposal by email in advance.'],
      },
      {
        context: ['Permintaan brosur', 'Brochure request'],
        ja: '大学のウェブサイトから入学[にゅうがく]案内[あんない]の資料[しりょう]を請求[せいきゅう]しました。',
        translation: ['Saya meminta pengiriman paket brosur informasi pendaftaran melalui situs universitas.', 'I requested an admissions information packet from the university website.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 資料[しりょう].', 'Choose the correct reading for 資料[しりょう].'],
        '資料[しりょう]',
        [
          ['しりょう', 'しりょう'],
          ['じりょう', 'じりょう'],
          ['しろ', 'しろ'],
          ['しりょ', 'しりょ'],
        ],
        0,
        [
          ['Benar! 資料 dibaca しりょう.', 'Correct! 資料 is read しりょう.'],
          ['資 dibaca tanpa dakuten し.', '資 is unvoiced し.'],
          ['料 dibaca りょう, bukan ろ.', '料 is read りょう, not ろ.'],
          ['Vokal panjang りょう diperlukan: しりょう.', 'The long vowel りょう is required: しりょう.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Pembicara seminar membagikan salinan grafik dan rangkuman presentasi kepada seluruh hadirin. Lengkapi kalimatnya.', 'The seminar speaker hands out copies of charts and presentation summaries to all attendees. Complete the sentence.'],
        '受付[うけつけ]で今日[きょう]の講演[こうえん]の（　）をお受[う]け取[と]りください。',
        [
          ['資料[しりょう]', '資料[しりょう]'],
          ['来客[らいきゃく]', '来客[らいきゃく]'],
          ['応接室[おうせつしつ]', '応接室[おうせつしつ]'],
          ['尊敬語[そんけいご]', '尊敬語[そんけいご]'],
        ],
        0,
        [
          ['Benar! 講演の資料 berarti materi/handout ceramah.', 'Correct! 講演の資料 means lecture handouts/materials.'],
          ['来客 berarti tamu yang berkunjung.', '来客 means visitor.'],
          ['応接室 berarti ruang penerimaan tamu.', '応接室 means reception room.'],
          ['尊敬語 berarti ragam hormat.', '尊敬語 means respectful language.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V642',
    meaning: ['dokumen resmi; berkas administrasi', 'document; official paperwork'],
    usage: [
      'Menyebut berkas atau formulir resmi untuk prosedur administrasi, pendaftaran, kontrak, atau lamaran kerja (書類を提出する / 書類選考 = seleksi berkas).',
      'Refers to official papers or forms required for procedures, applications, contracts, or hiring (書類を提出する / 書類選考 = document screening).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '必要[ひつよう]な書類[しょるい]を不備[ふび]なくそろえる', translation: ['melengkapi berkas yang diperlukan tanpa kekurangan', 'to gather all required documents without omissions'] },
        { ja: '重要[じゅうよう]な書類[しょるい]を鍵[かぎ]つきの棚[たな]に保管[ほかん]する', translation: ['menyimpan dokumen penting di lemari berkunci', 'to store important documents in a locked cabinet'] },
      ],
      kanjiLinks: [
        { character: '書', meaning: ['menulis; surat', 'write; document'] },
        { character: '類', meaning: ['jenis; golongan', 'kind; category'] },
      ],
    },
    examples: [
      {
        context: ['Prosedur imigrasi', 'Visa procedure'],
        ja: 'ビザの更新[こうしん]に必要[ひつよう]な書類[しょるい]は、区役所[くやくしょ]と会社[かいしゃ]の両方[りょうほう]で集[あつ]めました。',
        translation: ['Dokumen yang dibutuhkan untuk perpanjangan visa saya kumpulkan dari kantor distrik dan perusahaan.', 'I gathered the documents needed for my visa renewal from both the ward office and my company.'],
      },
      {
        context: ['Melamar kerja', 'Job application'],
        ja: '履歴書[りれきしょ]などの応募[おうぼ]書類[しょるい]は、金曜日[きんようび]必着[ひっちゃく]で郵送[ゆうそう]してください。',
        translation: ['Berkas lamaran seperti daftar riwayat hidup harap dikirim lewat pos agar tiba paling lambat Jumat.', 'Please mail your application documents, including your résumé, to arrive no later than Friday.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 書類[しょるい].', 'Choose the correct reading for 書類[しょるい].'],
        '書類[しょるい]',
        [
          ['しょるい', 'しょるい'],
          ['しょうるい', 'しょうるい'],
          ['かくるい', 'かくるい'],
          ['しゅるい', 'しゅるい'],
        ],
        0,
        [
          ['Benar! 書類 dibaca しょるい.', 'Correct! 書類 is read しょるい.'],
          ['書 di sini pendek しょ, bukan しょう.', '書 here is short しょ, not しょう.'],
          ['書 memakai on-yomi しょ.', '書 uses the on-yomi しょ.'],
          ['しゅるい adalah 種類 (jenis/macam)!', 'しゅるい is 種類 (kind/type)!'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Petugas loket meminta pemohon menyerahkan fotokopi paspor dan formulir bertanda tangan. Lengkapi kalimatnya.', 'The counter clerk asks the applicant to submit a passport copy and signed forms. Complete the sentence.'],
        '手続[てつづ]きに必要[ひつよう]な（　）がすべてそろっているか確認[かくにん]します。',
        [
          ['書類[しょるい]', '書類[しょるい]'],
          ['名刺[めいし]', '名刺[めいし]'],
          ['打[う]ち合[あ]わせ', '打[う]ち合[あ]わせ'],
          ['来客[らいきゃく]', '来客[らいきゃく]'],
        ],
        0,
        [
          ['Benar! 手続きに必要な書類 berarti berkas/dokumen yang diperlukan untuk prosedur.', 'Correct! 手続きに必要な書類 means the documents required for the procedure.'],
          ['名刺 berarti kartu nama.', '名刺 means business card.'],
          ['打ち合わせ berarti rapat koordinasi.', '打ち合わせ means briefing/coordination meeting.'],
          ['来客 berarti tamu berkunjung.', '来客 means visitor.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V643',
    meaning: ['kartu nama', 'business card; name card'],
    usage: [
      'Kartu nama bisnis yang sangat penting dalam etika kerja Jepang: diserahkan dan diterima dengan kedua tangan sambil menyebutkan nama perusahaan dan nama diri (名刺を交換する).',
      'Business card—central to Japanese business etiquette: offered and received with both hands while stating one’s company and name (名刺を交換する).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '両手[りょうて]で丁寧[ていねい]に名刺[めいし]を受[う]け取[と]る', translation: ['menerima kartu nama dengan sopan menggunakan kedua tangan', 'to receive a business card politely with both hands'] },
        { ja: '名刺[めいし]入[い]れを忘[わす]れずにかばんに入[い]れる', translation: ['tidak lupa memasukkan tempat kartu nama ke dalam tas', 'to remember to put one’s business card case in one’s bag'] },
      ],
      kanjiLinks: [
        { character: '名', meaning: ['nama', 'name'] },
        { character: '刺', meaning: ['kartu identitas; menusuk', 'calling card; pierce'] },
      ],
    },
    examples: [
      {
        context: ['Kunjungan klien', 'Client visit'],
        ja: '取引先[とりひきさき]を初[はじ]めて訪[たず]ねたとき、担当者[たんとうしゃ]と名刺[めいし]を交換[こうかん]しました。',
        translation: ['Saat pertama kali mengunjungi perusahaan mitra, saya bertukar kartu nama dengan penanggung jawabnya.', 'When I visited the client company for the first time, I exchanged business cards with the person in charge.'],
      },
      {
        context: ['Etika bisnis', 'Business etiquette'],
        ja: 'いただいた名刺[めいし]はすぐポケットにしまわず、打[う]ち合[あ]わせの間[あいだ]は机[つくえ]の上[うえ]に並[なら]べておきます。',
        translation: ['Kartu nama yang diterima tidak langsung dimasukkan ke saku, melainkan diletakkan rapi di atas meja selama rapat.', 'Do not immediately pocket a received business card; keep it neatly on the table during the meeting.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 名刺[めいし].', 'Choose the correct reading for 名刺[めいし].'],
        '名刺[めいし]',
        [
          ['めいし', 'めいし'],
          ['なし', 'なし'],
          ['めいさし', 'めいさし'],
          ['みょうし', 'みょうし'],
        ],
        0,
        [
          ['Benar! 名刺 dibaca めいし (sama bunyi dengan 名詞 = nomina).', 'Correct! 名刺 is read めいし (homophone of 名詞 = noun).'],
          ['名 memakai on-yomi めい.', '名 uses the on-yomi めい.'],
          ['刺 memakai on-yomi し, bukan さし.', '刺 uses the on-yomi し, not さし.'],
          ['名 di sini dibaca めい, bukan みょう.', '名 is read めい here, not みょう.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Pada pameran dagang, dua orang yang baru pertama kali bertemu saling bertukar kartu identitas perusahaan. Lengkapi kalimatnya.', 'At a trade show, two people meeting for the first time exchange company name cards. Complete the sentence.'],
        '初[はじ]めまして、Ａ社[しゃ]の田中[たなか]と申[もう]します。よろしければ（　）を交換[こうかん]させていただけますか。',
        [
          ['名刺[めいし]', '名刺[めいし]'],
          ['会議室[かいぎしつ]', '会議室[かいぎしつ]'],
          ['敬語[けいご]', '敬語[けいご]'],
          ['承知[しょうち]', '承知[しょうち]'],
        ],
        0,
        [
          ['Benar! 名刺を交換する adalah frasa baku untuk bertukar kartu nama.', 'Correct! 名刺を交換する is the standard phrase for exchanging business cards.'],
          ['会議室 berarti ruang rapat.', '会議室 means meeting room.'],
          ['敬語 berarti bahasa hormat.', '敬語 means honorific language.'],
          ['承知 berarti memahami.', '承知 means acknowledgment.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V644',
    meaning: ['penanggung jawab; menangani bagian tertentu', 'person in charge; being in charge of'],
    usage: [
      'Menyebut tanggung jawab atas suatu tugas, proyek, kelas, atau klien (〜を担当する = menangani ..., 担当者 = penanggung jawab).',
      'Refers to responsibility for a specific task, client, or class (〜を担当する = be in charge of ..., 担当者 = person in charge).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '海外[かいがい]のお客様[きゃくさま]を担当[たんとう]する', translation: ['menangani klien dari luar negeri', 'to handle overseas clients'] },
        { ja: '担当[たんとう]者[しゃ]から折[お]り返[かえ]しご連絡[れんらく]する', translation: ['penanggung jawab akan menghubungi balik', 'the person in charge will contact you back'] },
      ],
      kanjiLinks: [
        { character: '担', meaning: ['memikul; mengemban', 'shoulder; bear'] },
        { character: '当', meaning: ['menangani; tepat', 'be assigned; hit'] },
      ],
    },
    examples: [
      {
        context: ['Serah terima kerja', 'Job handover'],
        ja: '来月[らいげつ]から私[わたし]に代[か]わって、後輩[こうはい]の山田[やまだ]がこちらの案件[あんけん]を担当[たんとう]いたします。',
        translation: ['Mulai bulan depan, junior saya Yamada akan menggantikan saya menangani proyek ini.', 'Starting next month, my junior colleague Yamada will take over handling this account in my place.'],
      },
      {
        context: ['Layanan telepon', 'Phone support'],
        ja: '商品[しょうひん]の修理[しゅうり]については、専門[せんもん]の担当[たんとう]部署[ぶしょ]におつなぎいたします。',
        translation: ['Untuk perbaikan produk, saya akan menyambungkan Anda ke bagian penanggung jawab khusus.', 'For product repairs, I will connect you to the department in charge.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 担当[たんとう].', 'Choose the correct reading for 担当[たんとう].'],
        '担当[たんとう]',
        [
          ['たんとう', 'たんとう'],
          ['だんとう', 'だんとう'],
          ['たんあて', 'たんあて'],
          ['たんどう', 'たんどう'],
        ],
        0,
        [
          ['Benar! 担当 dibaca たんとう.', 'Correct! 担当 is read たんとう.'],
          ['担 dibaca tanpa dakuten たん.', '担 is unvoiced たん.'],
          ['当 memakai on-yomi とう.', '当 takes the on-yomi とう.'],
          ['当 dibaca tanpa dakuten とう.', '当 is unvoiced とう.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Saat menelepon perusahaan, Anda ingin berbicara dengan staf yang menangani urusan pengiriman. Lengkapi kalimatnya.', 'Calling a company, you ask to speak with the staff member in charge of deliveries. Complete the sentence.'],
        '配送[はいそう]の（　）の方[かた]はいらっしゃいますでしょうか。',
        [
          ['担当[たんとう]', '担当[たんとう]'],
          ['了解[りょうかい]', '了解[りょうかい]'],
          ['資料[しりょう]', '資料[しりょう]'],
          ['失礼[しつれい]', '失礼[しつれい]'],
        ],
        0,
        [
          ['Benar! 配送の担当の方 berarti orang yang bertugas menangani pengiriman.', 'Correct! 配送の担当の方 means the person in charge of deliveries.'],
          ['了解 berarti mengerti.', '了解 means understood.'],
          ['資料 berarti materi rujukan.', '資料 means materials.'],
          ['失礼 berarti permisi/tidak sopan.', '失礼 means excuse me / impolite.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V645',
    meaning: ['sangat menyesal; mohon maaf sebesar-besarnya', 'inexcusable; deeply sorry'],
    usage: [
      'Ungkapan permintaan maaf yang jauh lebih sopan dan mendalam daripada すみません (secara harfiah “tidak ada alasan pembenar”). Dalam bisnis biasa menjadi 申し訳ありません atau 申し訳ございません.',
      'A far more polite, sincere apology than すみません (literally “there is no excuse”). In business it is commonly rendered as 申し訳ありません or 申し訳ございません.',
    ],
    guide: {
      pos: 'i-adj',
      register: 'polite',
      collocations: [
        { ja: 'お待[ま]たせして大変[たいへん]申[もう]し訳[わけ]ございません', translation: ['mohon maaf sebesar-besarnya telah membuat Anda menunggu', 'I am terribly sorry for keeping you waiting'] },
        { ja: '確認[かくにん]不足[ぶそく]で申[もう]し訳[わけ]ありませんでした', translation: ['mohon maaf atas kurangnya pengecekan dari pihak kami', 'I sincerely apologize for my lack of verification'] },
      ],
      trap: {
        wrong: ['（クライアントに）遅れてすみません。', '（クライアントに）遅れてすみません。'],
        right: ['（クライアントに）遅れて大変申し訳ございません。', '（クライアントに）遅れて大変申し訳ございません。'],
        note: [
          'Saat meminta maaf atas kesalahan kepada klien atau atasan, すみません terasa terlalu ringan; gunakan 申し訳ありません atau 申し訳ございません.',
          'When apologizing for a mistake to a client or manager, すみません sounds too casual; use 申し訳ありません or 申し訳ございません.',
        ],
      },
      kanjiLinks: [
        { character: '申', meaning: ['mengatakan (rendah hati)', 'say (humble)'] },
        { character: '訳', meaning: ['alasan; dalih', 'reason; excuse'] },
      ],
    },
    examples: [
      {
        context: ['Surel bisnis', 'Business email'],
        ja: '添付[てんぷ]ファイルを忘[わす]れてしまい、大変[たいへん]申[もう]し訳[わけ]ございませんでした。',
        translation: ['Mohon maaf sebesar-besarnya karena saya lupa melampirkan berkasnya.', 'I sincerely apologize for forgetting to attach the file.'],
      },
      {
        context: ['Pelayanan toko', 'Shop service'],
        ja: 'あいにくそのサイズただいま品切[しなぎ]れとなっており、申[もう]し訳[わけ]ありません。',
        translation: ['Mohon maaf, kebetulan ukuran tersebut saat ini sedang habis stoknya.', 'I’m very sorry, but that size is unfortunately out of stock right now.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 申[もう]し訳[わけ]ない.', 'Choose the correct reading for 申[もう]し訳[わけ]ない.'],
        '申[もう]し訳[わけ]ない',
        [
          ['もうしわけない', 'もうしわけない'],
          ['しんやくない', 'しんやくない'],
          ['もうしやくない', 'もうしやくない'],
          ['さるわけない', 'さるわけない'],
        ],
        0,
        [
          ['Benar! 申し訳ない dibaca もうしわけない.', 'Correct! 申し訳ない is read もうしわけない.'],
          ['Kata ini memakai bacaan kun-yomi もうしわけない.', 'This expression uses the kun-yomi reading もうしわけない.'],
          ['訳 di sini dibaca わけ (alasan), bukan やく (terjemahan).', '訳 is read わけ (reason/excuse) here, not やく (translation).'],
          ['申 dibaca もう(し), bukan さる.', '申 is read もう(し) here, not さる.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Karena kelalaian tim, pengiriman barang ke klien terlambat satu hari. Pilih ungkapan permintaan maaf yang paling sopan.', 'Due to a team oversight, a client’s delivery is one day late. Choose the most appropriate business apology.'],
        '商品[しょうひん]のお届[とど]けが遅[おく]れまして、誠[まこと]に（　）。',
        [
          ['申[もう]し訳[わけ]ございません', '申[もう]し訳[わけ]ございません'],
          ['了解[りょうかい]しました', '了解[りょうかい]しました'],
          ['ご覧[らん]になりました', 'ご覧[らん]になりました'],
          ['お越[こ]しになりました', 'お越[こ]しになりました'],
        ],
        0,
        [
          ['Benar! 誠に申し訳ございません adalah permintaan maaf formal tingkat tinggi.', 'Correct! 誠に申し訳ございません is a formal, sincere business apology.'],
          ['了解しました berarti “dimengerti” (dan kurang formal untuk klien).', '了解しました means “got it” (and is too casual for clients).'],
          ['ご覧になりました adalah bentuk hormat dari “melihat”.', 'ご覧になりました is the honorific form of “saw.”'],
          ['お越しになりました adalah bentuk hormat dari “datang”.', 'お越しになりました is the honorific form of “came.”'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V646',
    meaning: ['permisi; tidak sopan; kurang ajar', 'excuse me; rude; impolite'],
    usage: [
      'Memiliki dua fungsi besar: (1) kata sifat な untuk perilaku tidak sopan (失礼な態度), dan (2) salam sopan saat masuk ruangan, pamit, atau menutup telepon (失礼します / お先に失礼します).',
      'Has two major uses: (1) na-adjective for rude behavior (失礼な態度), and (2) polite greeting when entering a room, leaving work, or hanging up (失礼します / お先に失礼します).',
    ],
    guide: {
      pos: 'na-adj',
      collocations: [
        { ja: '先[さき]に帰[かえ]るとき「お先[さき]に失礼[しつれい]します」と言[い]う', translation: ['mengucapkan “permisi saya pulang duluan” saat pulang kerja lebih awal', 'to say “excuse me for leaving ahead of you” when leaving work first'] },
        { ja: '相手[あいて]に失礼[しつれい]な言葉遣[ことばづか]いを避[さ]ける', translation: ['menghindari tutur kata yang tidak sopan kepada lawan bicara', 'to avoid rude wording toward the other person'] },
      ],
      kanjiLinks: [
        { character: '失', meaning: ['kehilangan; keliru', 'lose; miss'] },
        { character: '礼', meaning: ['sopan santun; salam', 'courtesy; bow'] },
      ],
    },
    examples: [
      {
        context: ['Masuk ruang rapat', 'Entering a meeting room'],
        ja: 'ドアを三回[さんかい]ノックしてから、「失礼[しつれい]いたします」と言[い]って部屋[へや]に入[はい]りました。',
        translation: ['Setelah mengetuk pintu tiga kali, saya masuk ruangan sambil berkata “Permisi”.', 'After knocking three times, I entered the room saying “Excuse me.”'],
      },
      {
        context: ['Menanyakan nama', 'Asking a name'],
        ja: '失礼[しつれい]ですが、どちら様[さま]でしょうか。お名前[なまえ]をお聞[き]かせいただけますか。',
        translation: ['Mohon maaf lancang, dengan siapa saya berbicara? Bolehkah saya mengetahui nama Anda?', 'Excuse me for asking, but who may I ask is calling?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 失礼[しつれい].', 'Choose the correct reading for 失礼[しつれい].'],
        '失礼[しつれい]',
        [
          ['しつれい', 'しつれい'],
          ['しつらい', 'しつらい'],
          ['しっれい', 'しっれい'],
          ['じつれい', 'じつれい'],
        ],
        0,
        [
          ['Benar! 失礼 dibaca しつれい.', 'Correct! 失礼 is read しつれい.'],
          ['礼 dibaca れい, bukan らい.', '礼 is read れい, not らい.'],
          ['失 tetap dibaca penuh しつ sebelum れい.', '失 stays full しつ before れい.'],
          ['じつれい adalah 実例 (contoh nyata).', 'じつれい is 実例 (concrete example).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Pekerjaan Anda sudah selesai pukul 6 sore dan Anda pamit pulang lebih dulu dari rekan-rekan di kantor. Pilih ungkapan yang tepat.', 'You finish work at 6 p.m. and head home ahead of your coworkers. Choose the right office phrase.'],
        '今日[きょう]の仕事[しごと]が終[お]わりましたので、お先[さき]に（　）。',
        [
          ['失礼[しつれい]します', '失礼[しつれい]します'],
          ['承知[しょうち]します', '承知[しょうち]します'],
          ['拝見[はいけん]します', '拝見[はいけん]します'],
          ['担当[たんとう]します', '担当[たんとう]します'],
        ],
        0,
        [
          ['Benar! お先に失礼します adalah salam pamit pulang kerja standar di kantor Jepang.', 'Correct! お先に失礼します is the standard farewell when leaving work ahead of colleagues.'],
          ['承知します berarti menyanggupi/memahami.', '承知します means to acknowledge.'],
          ['拝見します berarti melihat (rendah hati).', '拝見します means to look at (humble).'],
          ['担当します berarti menangani/bertanggung jawab.', '担当します means to be in charge of.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V647',
    meaning: ['merasa sungkan / segan; mohon maaf mengganggu (sangat formal)', 'to feel deeply obliged / sorry to trouble someone (formal)'],
    usage: [
      'Sering dipakai sebagai pembuka halus sebelum meminta sesuatu kepada tamu/klien dalam bentuk 恐れ入りますが〜 (“Mohon maaf merepotkan, tetapi...”). Merupakan verba Godan berakhiran る.',
      'Frequently used as a polished cushion phrase before making a request to a guest or client: 恐れ入りますが〜 (“I am terribly sorry to trouble you, but...”). Godan verb ending in る.',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'intransitive',
      register: 'formal',
      conjugations: {
        masu: '恐[おそ]れ入[い]ります',
        te: '恐[おそ]れ入[い]って',
        nai: '恐[おそ]れ入[い]らない',
      },
      collocations: [
        { ja: '恐[おそ]れ入[い]りますが、少々[しょうしょう]お待[ま]ちいただけますか', translation: ['mohon maaf merepotkan, bisakah Anda menunggu sebentar?', 'I am sorry to trouble you, but could you please wait a moment?'] },
        { ja: 'お忙[いそが]しいところ恐[おそ]れ入[い]ります', translation: ['mohon maaf mengganggu di tengah kesibukan Anda', 'I am terribly sorry to bother you while you are busy'] },
      ],
      kanjiLinks: [
        { character: '恐', meaning: ['segan; takut', 'awe; fear'] },
        { character: '入', meaning: ['masuk', 'enter'] },
      ],
    },
    examples: [
      {
        context: ['Menelepon klien', 'Calling a client'],
        ja: '恐[おそ]れ入[い]りますが、もう一度[いちど]お電話番号[でんわばんごう]をお伺[うかが]いしてもよろしいでしょうか。',
        translation: ['Mohon maaf merepotkan, bolehkah saya menanyakan kembali nomor telepon Anda sekali lagi?', 'I’m sorry to trouble you, but may I ask for your phone number one more time?'],
      },
      {
        context: ['Resepsionis hotel', 'Hotel front desk'],
        ja: '大変[たいへん]恐[おそ]れ入[い]りますが、館内[かんない]では通話[つうわ]をお控[ひか]えいただいております。',
        translation: ['Mohon maaf sebesar-besarnya, di dalam gedung kami memohon agar tidak melakukan panggilan telepon.', 'We are terribly sorry for the inconvenience, but we ask guests to refrain from phone calls inside the building.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bentuk ます yang tepat untuk 恐[おそ]れ入[い]る.', 'Choose the correct masu-form of 恐[おそ]れ入[い]る.'],
        '恐[おそ]れ入[い]る',
        [
          ['恐[おそ]れ入[い]ります', '恐[おそ]れ入[い]ります'],
          ['恐[おそ]れ入[い]ます', '恐[おそ]れ入[い]ます'],
          ['恐[おそ]れ入[はい]ります', '恐[おそ]れ入[はい]ります'],
          ['恐[おそ]れ入[い]れます', '恐[おそ]れ入[い]れます'],
        ],
        0,
        [
          ['Benar! 入る di sini dibaca いる dan merupakan Godan sehingga menjadi 恐れ入ります.', 'Correct! 入る here is read いる and is Godan, yielding 恐れ入ります.'],
          ['恐れ入る adalah Godan, bukan Ichidan.', '恐れ入る is Godan, not Ichidan.'],
          ['Di ungkapan baku ini 入る dibaca いる, bukan はいる.', 'In this set expression 入る is read いる, not はいる.'],
          ['入れる (いれる) berarti memasukkan.', '入れる (いれる) means to put in.'],
        ],
        { skill: 'form' },
      ),
      bilingualQ(
        ['Staf bank ingin meminta nasabah mengisi satu kolom yang masih kosong dengan pembuka kalimat yang sangat sopan. Lengkapi kalimatnya.', 'A bank clerk politely cushions a request asking a customer to fill in one blank field. Complete the sentence.'],
        '（　）、こちらの欄[らん]にもご住所[じゅうしょ]をご記入[きにゅう]いただけますでしょうか。',
        [
          ['恐[おそ]れ入[い]りますが', '恐[おそ]れ入[い]りますが'],
          ['了解[りょうかい]しましたが', '了解[りょうかい]しましたが'],
          ['さぼりますが', 'さぼりますが'],
          ['ご存[ぞん]じですが', 'ご存[ぞん]じですが'],
        ],
        0,
        [
          ['Benar! 恐れ入りますが adalah kalimat pembuka sangat sopan sebelum menyampaikan permintaan.', 'Correct! 恐れ入りますが is the classic ultra-polite cushion before making a request.'],
          ['了解しました berarti mengerti, bukan pembuka permintaan.', '了解しました means “got it,” not a request cushion.'],
          ['さぼる berarti membolos.', 'さぼる means to slack off.'],
          ['ご存じです berarti Anda mengetahui.', 'ご存じです means “you know.”'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V648',
    meaning: ['memahami; menyanggupi (formal / bisnis)', 'acknowledgment; consent; understood (formal)'],
    usage: [
      'Menyatakan memahami dan menerima permintaan/instruksi dari atasan atau klien secara sopan dan profesional (承知しました / 承知いたしました).',
      'Expresses understanding and accepting a request or instruction from a superior or client politely and professionally (承知しました / 承知いたしました).',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: '承知[しょうち]いたしました、すぐに対応[たいおう]いたします', translation: ['baik, saya mengerti; akan segera saya tangani', 'certainly, understood; I will take care of it right away'] },
        { ja: 'ご事情[じじょう]は十分[じゅうぶん]に承知[しょうち]しております', translation: ['kami sepenuhnya memahami situasi Anda', 'we fully understand your circumstances'] },
      ],
      nuance: [
        {
          compareTerm: '了解',
          diff: [
            '承知しました／承知いたしました aman dan sopan untuk atasan maupun klien, sedangkan 了解しました sebaiknya hanya untuk rekan sejajar atau bawahan.',
            '承知しました / 承知いたしました is polite and safe for superiors and clients, while 了解しました is best kept for peers or subordinates.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '承', meaning: ['menerima; menyanggupi', 'receive; accept'] },
        { character: '知', meaning: ['mengetahui', 'know'] },
      ],
    },
    examples: [
      {
        context: ['Balasan ke klien', 'Reply to a client'],
        ja: '明日[あした]の会議[かいぎ]時間[じかん]の変更[へんこう]について、承知[しょうち]いたしました。',
        translation: ['Baik, saya telah memahami perubahan waktu rapat besok.', 'Certainly, I have noted the schedule change for tomorrow’s meeting.'],
      },
      {
        context: ['Instruksi atasan', 'Manager’s instruction'],
        ja: '「夕方[ゆうがた]までに資料[しりょう]を送[おく]ってね」「はい、承知[しょうち]しました。」',
        translation: ['“Kirim materinya sebelum sore, ya.” “Baik, saya mengerti.”', '“Send the handouts over by evening.” “Understood.”'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 承知[しょうち].', 'Choose the correct reading for 承知[しょうち].'],
        '承知[しょうち]',
        [
          ['しょうち', 'しょうち'],
          ['じょうち', 'じょうち'],
          ['しょうし', 'しょうし'],
          ['しょち', 'しょち'],
        ],
        0,
        [
          ['Benar! 承知 dibaca しょうち.', 'Correct! 承知 is read しょうち.'],
          ['承 dibaca tanpa dakuten しょう.', '承 is unvoiced しょう.'],
          ['知 dibaca ち, bukan し.', '知 is read ち, not し.'],
          ['しょち adalah 処置 (penanganan/tindakan medis).', 'しょち is 処置 (treatment/measure).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Klien meminta pengiriman dipercepat satu jam. Pilih jawaban paling profesional dalam bahasa bisnis Jepang.', 'A client asks to move delivery an hour earlier. Choose the most professional Japanese business reply.'],
        'かしこまりました。十四時[じゅうよじ]のお届[とど]けですね、（　）。',
        [
          ['承知[しょうち]いたしました', '承知[しょうち]いたしました'],
          ['了解[りょうかい]だよ', '了解[りょうかい]だよ'],
          ['失礼[しつれい]いたしました', '失礼[しつれい]いたしました'],
          ['拝見[はいけん]いたしました', '拝見[はいけん]いたしました'],
        ],
        0,
        [
          ['Benar! 承知いたしました adalah respons sopan yang tepat kepada klien.', 'Correct! 承知いたしました is the proper respectful acknowledgment to a client.'],
          ['了解だよ terlalu santai untuk klien.', '了解だよ is far too casual for a client.'],
          ['失礼いたしました dipakai saat permisi atau minta maaf.', '失礼いたしました is used for excusing oneself or apologizing.'],
          ['拝見いたしました berarti “saya sudah melihat/membaca”.', '拝見いたしました means “I have looked at/read (it).”'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V649',
    meaning: ['mengerti; paham; menerima (antar rekan / sejajar)', 'understanding; roger; got it (peer-level)'],
    usage: [
      'Menyatakan mengerti atau menyetujui suatu pesan (了解しました). Cocok digunakan antar rekan kerja sejajar atau dari atasan kepada bawahan.',
      'Expresses understanding or acknowledging a message (了解しました). Appropriate among peers or from a superior to a subordinate.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '時間[じかん]の変更[へんこう]について了解[りょうかい]する', translation: ['mengerti atas perubahan waktu', 'to acknowledge the schedule change'] },
        { ja: 'あらかじめ相手[あいて]の了解[りょうかい]を得[え]る', translation: ['memperoleh pengertian/persetujuan lawan bicara sebelumnya', 'to obtain the other party’s understanding in advance'] },
      ],
      trap: {
        wrong: ['（社長に）はい、了解しました！', '（社長に）はい、了解しました！'],
        right: ['（社長に）はい、承知いたしました。', '（社長に）はい、承知いたしました。'],
        note: [
          'Dalam etika bisnis Jepang, 了解しました terasa terlalu santai/sejajar untuk atasan atau klien. Gunakan 承知しました atau 承知いたしました untuk pihak yang lebih tinggi.',
          'In Japanese business etiquette, 了解しました sounds too peer-level for superiors or clients. Use 承知しました or 承知いたしました instead.',
        ],
      },
      kanjiLinks: [
        { character: '了', meaning: ['selesai; memahami', 'complete; comprehend'] },
        { character: '解', meaning: ['mengurai; paham', 'solve; understand'] },
      ],
    },
    examples: [
      {
        context: ['Pesan antar rekan', 'Coworker chat'],
        ja: '「十二時[じゅうにじ]に駅前[えきまえ]で待[ま]ち合[あ]わせね」「了解[りょうかい]、遅[おく]れないように行[い]くよ。」',
        translation: ['“Kita ketemuan pukul dua belas di depan stasiun, ya.” “Oke paham, aku datang tepat waktu.”', '“Let’s meet in front of the station at noon.” “Got it, I’ll be on time.”'],
      },
      {
        context: ['Koordinasi tim', 'Team coordination'],
        ja: '参加者[さんかしゃ]全員[ぜんいん]の了解[りょうかい]を得[え]てから、日程[にってい]を最終[さいしゅう]決定[けってい]しました。',
        translation: ['Setelah mendapat persetujuan seluruh peserta, kami menetapkan jadwal finalnya.', 'After getting everyone’s agreement, we finalized the schedule.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 了解[りょうかい].', 'Choose the correct reading for 了解[りょうかい].'],
        '了解[りょうかい]',
        [
          ['りょうかい', 'りょうかい'],
          ['りょうがい', 'りょうがい'],
          ['りょかい', 'りょかい'],
          ['しょうかい', 'しょうかい'],
        ],
        0,
        [
          ['Benar! 了解 dibaca りょうかい.', 'Correct! 了解 is read りょうかい.'],
          ['解 dibaca tanpa dakuten かい.', '解 is unvoiced かい.'],
          ['Vokal panjang りょう diperlukan: りょうかい.', 'The long vowel りょう is required: りょうかい.'],
          ['しょうかい adalah 紹介 (perkenalan).', 'しょうかい is 紹介 (introduction).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Rekan kerja sebaya mengirim pesan bahwa rapat tim dipindahkan ke ruang B. Anda membalas singkat bahwa Anda mengerti. Lengkapi kalimatnya.', 'A peer coworker texts that the team huddle moved to Room B. You reply briefly that you got it. Complete the sentence.'],
        '場所[ばしょ]の変更[へんこう]、ありがとうございます。（　）しました！',
        [
          ['了解[りょうかい]', '了解[りょうかい]'],
          ['拝見[はいけん]', '拝見[はいけん]'],
          ['尊敬語[そんけいご]', '尊敬語[そんけいご]'],
          ['ご存[ぞん]じ', 'ご存[ぞん]じ'],
        ],
        0,
        [
          ['Benar! Untuk rekan sejajar, 了解しました alami dan ringkas.', 'Correct! With a peer colleague, 了解しました is natural and concise.'],
          ['拝見しました berarti “saya sudah melihat” (rendah hati).', '拝見しました means “I looked at it” (humble).'],
          ['尊敬語 berarti ragam bahasa hormat.', '尊敬語 means respectful language.'],
          ['ご存じ adalah bentuk hormat untuk tindakan lawan bicara.', 'ご存じ is honorific for the listener’s knowledge.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V650',
    meaning: ['melihat; membaca (rendah hati / 謙譲語)', 'to see; to look at; to read (humble)'],
    usage: [
      'Bentuk rendah hati (謙譲語) dari 見る/読む: dipakai untuk merendahkan tindakan “saya melihat/membaca” surat, surel, atau karya milik orang yang dihormati (資料を拝見しました).',
      'Humble (謙譲語) equivalent of 見る/読む: lowers one’s own action of viewing or reading a superior’s/client’s letter, email, or work (資料を拝見しました).',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: 'お送[おく]りいただいたメールを拝見[はいけん]しました', translation: ['saya telah membaca surel yang Anda kirimkan', 'I have read the email you kindly sent'] },
        { ja: 'ホームページを拝見[はいけん]してご連絡[れんらく]いたしました', translation: ['saya menghubungi setelah melihat situs web Anda', 'I am contacting you after viewing your website'] },
      ],
      trap: {
        wrong: ['社長、もうこの資料を拝見しましたか。', '社長、もうこの資料を拝見しましたか。'],
        right: ['社長、もうこの資料をご覧になりましたか。', '社長、もうこの資料をご覧になりましたか。'],
        note: [
          '拝見 adalah 謙譲語 (hanya untuk tindakan diri sendiri!). Untuk menanyakan apakah atasan/tamu sudah melihat, gunakan 尊敬語 「ご覧になる」.',
          '拝見 is humble (only for your own action!). To ask if a superior or guest has looked at something, use honorific 「ご覧になる」.',
        ],
      },
      kanjiLinks: [
        { character: '拝', meaning: ['membungkuk; rendah hati', 'bow humbly'] },
        { character: '見', meaning: ['melihat', 'see; look'] },
      ],
    },
    examples: [
      {
        context: ['Balasan surel klien', 'Client email reply'],
        ja: '先[さき]ほど頂戴[ちょうだい]した見積書[みつもりしょ]をさっそく拝見[はいけん]いたしました。',
        translation: ['Saya langsung membaca surat penawaran yang baru saja Anda kirimkan.', 'I have promptly looked over the quotation you just sent.'],
      },
      {
        context: ['Pameran karya', 'Art exhibition'],
        ja: '先生[せんせい]の新作[しんさく]を会場[かいじょう]で拝見[はいけん]でき、大変[たいへん]感動[かんどう]いたしました。',
        translation: ['Saya sangat terharu dapat melihat langsung karya terbaru guru di ruang pameran.', 'I was deeply moved to have the chance to view your latest work at the gallery.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 拝見[はいけん].', 'Choose the correct reading for 拝見[はいけん].'],
        '拝見[はいけん]',
        [
          ['はいけん', 'はいけん'],
          ['ばいけん', 'ばいけん'],
          ['はいみ', 'はいみ'],
          ['おがみけん', 'おがみけん'],
        ],
        0,
        [
          ['Benar! 拝見 dibaca はいけん.', 'Correct! 拝見 is read はいけん.'],
          ['拝 dibaca tanpa dakuten はい.', '拝 is unvoiced はい.'],
          ['見 memakai on-yomi けん dalam kata majemuk ini.', '見 takes the on-yomi けん in this compound.'],
          ['Kata ini memakai bacaan on-yomi はいけん.', 'This compound uses the on-yomi reading はいけん.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda memberi tahu dosen pembimbing bahwa Anda sudah membaca catatan revisi yang beliau kirimkan. Pilih ungkapan rendah hati yang tepat.', 'You tell your thesis advisor that you have read the revision notes they sent. Choose the right humble expression.'],
        '先生[せんせい]からお送[おく]りいただいたコメントをすべて（　）しました。',
        [
          ['拝見[はいけん]', '拝見[はいけん]'],
          ['ご覧[らん]', 'ご覧[らん]'],
          ['ご存[ぞん]じ', 'ご存[ぞん]じ'],
          ['お越[こ]し', 'お越[こ]し'],
        ],
        0,
        [
          ['Benar! 拝見しました adalah 謙譲語 dari “saya melihat/membaca”.', 'Correct! 拝見しました is the humble form of “I saw/read.”'],
          ['ご覧になる adalah 尊敬語 untuk tindakan lawan bicara.', 'ご覧になる is honorific for the other person’s action.'],
          ['ご存じ adalah 尊敬語 untuk “mengetahui”.', 'ご存じ is honorific for “knowing.”'],
          ['お越しになる adalah 尊敬語 untuk “datang”.', 'お越しになる is honorific for “coming.”'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V651',
    meaning: ['berkunjung; menanyakan / mendengar (rendah hati / 謙譲語)', 'to visit; to ask / hear (humble)'],
    usage: [
      'Bentuk rendah hati (謙譲語) yang menggantikan 行く・来る (saat berkunjung ke tempat pihak yang dihormati) sekaligus 聞く (saat bertanya atau mendengarkan ucapan mereka).',
      'Humble (謙譲語) verb replacing both 行く/来る (visiting a respected person’s place) and 聞く (asking them a question or listening to them).',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'transitive',
      register: 'formal',
      collocations: [
        { ja: '明日[あした]十時[じゅうじ]に御社[おんしゃ]へ伺[うかが]います', translation: ['besok pukul sepuluh saya akan berkunjung ke perusahaan Anda', 'I will visit your company at ten tomorrow'] },
        { ja: 'お名前[なまえ]とご用件[ようけん]を伺[うかが]う', translation: ['menanyakan nama dan keperluan Anda', 'to ask for your name and the nature of your business'] },
      ],
      kanjiLinks: [
        { character: '伺', meaning: ['menanyakan; berkunjung (rendah hati)', 'inquire; visit (humble)'] },
      ],
    },
    examples: [
      {
        context: ['Janji kunjungan', 'Visit appointment'],
        ja: '来週[らいしゅう]の火曜日[かようび]に、新[あたら]しいサンプルを持[も]ってそちらへ伺[うかが]ってもよろしいでしょうか。',
        translation: ['Bolehkah Selasa pekan depan saya berkunjung ke tempat Anda sambil membawa sampel baru?', 'May I visit your office next Tuesday with the new samples?'],
      },
      {
        context: ['Bertanya kepada guru', 'Asking a teacher'],
        ja: '講義[こうぎ]のあと、教授[きょうじゅ]の研究室[けんきゅうしつ]で詳[くわ]しいお話[はなし]を伺[うかが]いました。',
        translation: ['Seusai kuliah, saya menyimak penjelasan mendalam di ruang kerja profesor.', 'After the lecture, I listened to a detailed explanation in the professor’s office.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 伺[うかが]う.', 'Choose the correct reading for 伺[うかが]う.'],
        '伺[うかが]う',
        [
          ['うかがう', 'うかがう'],
          ['うたがう', 'うたがう'],
          ['しかう', 'しかう'],
          ['むかう', 'むかう'],
        ],
        0,
        [
          ['Benar! 伺う dibaca うかがう.', 'Correct! 伺う is read うかがう.'],
          ['うたがう adalah 疑う (mencurigai)! Jangan tertukar!', 'うたがう is 疑う (to doubt/suspect)! Do not mix them up!'],
          ['伺う memakai bacaan kun-yomi うかがう.', '伺う uses the kun-yomi reading うかがう.'],
          ['むかう adalah 向かう (menuju).', 'むかう is 向かう (to head toward).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Pelayan restoran dengan sopan menanyakan apakah tamu sudah siap memesan. Lengkapi kalimatnya.', 'A restaurant server politely asks whether the guest is ready to place their order. Complete the sentence.'],
        'お決[き]まりでしたら、ご注文[ちゅうもん]をお（　）いたします。',
        [
          ['伺[うかが]い', '伺[うかが]い'],
          ['申[もう]し', '申[もう]し'],
          ['参[まい]り', '参[まい]り'],
          ['なさ', 'なさ'],
        ],
        0,
        [
          ['Benar! お伺いいたします (dari 伺う) adalah bentuk rendah hati untuk “menanyakan/mencatat pesanan”.', 'Correct! お伺いいたします (from 伺う) is the humble way to take an order.'],
          ['申す berarti mengatakan/bernama.', '申す means to say / be called.'],
          ['参る berarti pergi/datang.', '参る means to go/come.'],
          ['なさる adalah 尊敬語 untuk tindakan lawan bicara.', 'なさる is honorific for the listener’s action.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V652',
    meaning: ['pergi; datang (rendah hati / 謙譲語・丁重語)', 'to go; to come (humble / formal)'],
    usage: [
      'Bentuk rendah hati/sangat santun dari 行く・来る (参ります). Dipakai untuk pergerakan diri sendiri/pihak sendiri, juga dalam pengumuman resmi seperti 電車が参ります (kereta segera tiba). Verba Godan berakhiran る.',
      'Humble/formal equivalent of 行く and 来る (参ります). Used for one’s own movement and in formal public announcements like 電車が参ります (“the train is arriving”). Godan verb ending in る.',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'intransitive',
      register: 'formal',
      conjugations: {
        masu: '参[まい]ります',
        te: '参[まい]って',
        nai: '参[まい]らない',
      },
      collocations: [
        { ja: 'ただいま担当者[たんとうしゃ]を呼[よ]んで参[まい]ります', translation: ['sebentar, saya panggilkan penanggung jawabnya dulu', 'I will go fetch the person in charge right away'] },
        { ja: '東京[とうきょう]から出張[しゅっちょう]で参[まい]りました', translation: ['saya datang dari Tokyo dalam rangka dinas', 'I have come from Tokyo on a business trip'] },
      ],
      kanjiLinks: [
        { character: '参', meaning: ['datang; pergi (rendah hati)', 'come; attend (humble)'] },
      ],
    },
    examples: [
      {
        context: ['Kunjungan resmi', 'Formal visit'],
        ja: 'ベトナムから研修[けんしゅう]のために参[まい]りました、グエンと申[もう]します。',
        translation: ['Nama saya Nguyen, saya datang dari Vietnam untuk mengikuti pelatihan.', 'My name is Nguyen; I have come from Vietnam for training.'],
      },
      {
        context: ['Pengumuman kereta', 'Train announcement'],
        ja: 'まもなく二番線[にばんせん]に急行[きゅうこう]電車[でんしゃ]が参[まい]りますので、ご注意ください。',
        translation: ['Sebentar lagi kereta ekspres akan tiba di jalur dua, harap berhati-hati.', 'An express train is arriving shortly at Platform 2; please stand clear.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bentuk ます yang tepat untuk 参[まい]る.', 'Choose the correct masu-form of 参[まい]る.'],
        '参[まい]る',
        [
          ['参[まい]ります', '参[まい]ります'],
          ['参[まい]ます', '参[まい]ます'],
          ['参[さん]ります', '参[さん]ります'],
          ['参[まい]れます', '参[まい]れます'],
        ],
        0,
        [
          ['Benar! 参る adalah verba Godan berakhiran る sehingga menjadi 参ります.', 'Correct! 参る is a Godan る verb, so its masu-form is 参ります.'],
          ['参る bukan Ichidan, huruf り tidak boleh hilang.', '参る is not Ichidan; り must not be dropped.'],
          ['さん adalah on-yomi 参 (mis. 参加), sedangkan verba ini dibaca まいる.', 'さん is the on-yomi of 参 (as in 参加), while this verb is まいる.'],
          ['参れます adalah bentuk potensial, bukan bentuk ます biasa.', '参れます is potential, not the plain masu-form.'],
        ],
        { skill: 'form' },
      ),
      bilingualQ(
        ['Resepsionis memberi tahu tamu bahwa ia akan segera pergi mengambilkan teh hangat. Pilih verba rendah hati yang tepat.', 'The receptionist tells a guest she will go bring hot tea right away. Choose the right humble verb.'],
        'ただいま温[あたた]かいお茶[ちゃ]をお持[も]ちして（　）。',
        [
          ['参[まい]ります', '参[まい]ります'],
          ['いらっしゃいます', 'いらっしゃいます'],
          ['お越[こ]しになります', 'お越[こ]しになります'],
          ['なさいます', 'なさいます'],
        ],
        0,
        [
          ['Benar! 参ります adalah bentuk rendah hati/santun untuk tindakan pergi/datang pihak pembicara.', 'Correct! 参ります is the humble/polite verb for the speaker’s own coming/going.'],
          ['いらっしゃいます adalah 尊敬語 untuk lawan bicara.', 'いらっしゃいます is honorific for the listener.'],
          ['お越しになります adalah 尊敬語 untuk kedatangan tamu.', 'お越しになります is honorific for a guest’s arrival.'],
          ['なさいます adalah 尊敬語 untuk “melakukan”.', 'なさいます is honorific for “doing.”'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V653',
    meaning: ['mengatakan; bernama (rendah hati / 謙譲語)', 'to say; to be called (humble)'],
    usage: [
      'Bentuk rendah hati (謙譲語) dari 言う. Paling sering muncul saat memperkenalkan diri secara resmi: (nama) と申します (“Nama saya ...”).',
      'Humble (謙譲語) equivalent of 言う. Most famous in formal self-introductions: (name) と申します (“My name is ...”).',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'transitive',
      register: 'formal',
      collocations: [
        { ja: '営業部[えいぎょうぶ]の田中[たなか]と申[もう]します', translation: ['nama saya Tanaka dari divisi penjualan', 'my name is Tanaka from the sales department'] },
        { ja: 'おっしゃる通[とお]りだと申[もう]しておりました', translation: ['ia menyampaikan bahwa memang benar seperti yang Anda katakan', 'they said it was just as you stated'] },
      ],
      kanjiLinks: [
        { character: '申', meaning: ['mengatakan (rendah hati)', 'say (humble)'] },
      ],
    },
    examples: [
      {
        context: ['Wawancara kerja', 'Job interview'],
        ja: '本日[ほんじつ]面接[めんせつ]を受[う]けさせていただきます、佐藤[さとう]健太[けんた]と申[もう]します。',
        translation: ['Perkenalkan nama saya Kenta Sato yang hari ini berkesempatan mengikuti wawancara.', 'My name is Kenta Sato, and I am here for today’s interview.'],
      },
      {
        context: ['Telepon bisnis', 'Business call'],
        ja: 'もしもし、先日[せんじつ]お電話[でんわ]いたしました青空[あおぞら]商事[しょうじ]の山崎[やまざき]と申[もう]します。',
        translation: ['Halo, saya Yamazaki dari Aozora Trading yang beberapa hari lalu menelepon Anda.', 'Hello, this is Yamazaki from Aozora Trading who called you the other day.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 申[もう]す.', 'Choose the correct reading for 申[もう]す.'],
        '申[もう]す',
        [
          ['もうす', 'もうす'],
          ['もす', 'もす'],
          ['しんす', 'しんす'],
          ['さるす', 'さるす'],
        ],
        0,
        [
          ['Benar! 申す dibaca もうす.', 'Correct! 申す is read もうす.'],
          ['Vokal panjang もう diperlukan: もうす.', 'The long vowel もう is required: もうす.'],
          ['しん adalah on-yomi 申 (mis. 申請), bukan verba 申す.', 'しん is the on-yomi of 申, not the verb 申す.'],
          ['さる adalah bacaan shio monyet, bukan verba 申す.', 'さる is the zodiac reading, not the verb 申す.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda memperkenalkan diri secara resmi pada awal rapat dengan perusahaan mitra. Lengkapi kalimatnya.', 'You formally introduce yourself at the start of a meeting with a partner firm. Complete the sentence.'],
        '初[はじ]めまして、開発部[かいはつぶ]の鈴木[すずき]と（　）。よろしくお願いいたします。',
        [
          ['申[もう]します', '申[もう]します'],
          ['なさいます', 'なさいます'],
          ['くださいます', 'くださいます'],
          ['いらっしゃいます', 'いらっしゃいます'],
        ],
        0,
        [
          ['Benar! 〜と申します adalah perkenalan diri formal yang baku.', 'Correct! 〜と申します is the standard formal self-introduction.'],
          ['なさいます adalah 尊敬語 dari する.', 'なさいます is honorific for する.'],
          ['くださいます adalah 尊敬語 dari くれる.', 'くださいます is honorific for くれる.'],
          ['いらっしゃいます adalah 尊敬語 dari いる/行く/来る.', 'いらっしゃいます is honorific for いる/行く/来る.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V654',
    meaning: ['melakukan (rendah hati / 謙譲語)', 'to do (humble)'],
    usage: [
      'Bentuk rendah hati/sangat santun dari する (いたします). Sering bergabung dengan nomina suru untuk memperhalus ucapan bisnis: 確認いたします, 連絡いたします, お願いいたします.',
      'Humble/formal equivalent of する (いたします). Frequently attaches to suru-nouns in business Japanese: 確認いたします, 連絡いたします, お願いいたします.',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'transitive',
      register: 'formal',
      collocations: [
        { ja: '明日[あした]までにご連絡[れんらく]いたします', translation: ['saya akan menghubungi Anda paling lambat besok', 'I will contact you by tomorrow'] },
        { ja: '会場[かいじょう]までご案内[あんない]いたします', translation: ['saya akan mengantar Anda ke lokasi acara', 'I will guide you to the venue'] },
      ],
    },
    examples: [
      {
        context: ['Surel resmi', 'Formal email'],
        ja: 'ご依頼[いらい]のあった修正[しゅうせい]版[ばん]を添付[てんぷ]いたしましたので、ご確認[かくにん]をお願[ねが]いいたします。',
        translation: ['Saya telah melampirkan versi revisi yang Anda minta, mohon kesediaannya untuk memeriksa.', 'I have attached the revised version you requested; please kindly review it.'],
      },
      {
        context: ['Pelayanan pelanggan', 'Customer service'],
        ja: 'どういたしまして。また何[なに]かございましたら、いつでもお声[こえ]掛[が]けください。',
        translation: ['Sama-sama. Bila ada hal lain lagi, silakan hubungi kami kapan saja.', 'You’re very welcome. Please let us know anytime if you need anything else.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Verba dasar manakah yang digantikan oleh bentuk rendah hati いたす?', 'Which plain verb does the humble verb いたす replace?'],
        'いたす',
        [
          ['する', 'する'],
          ['見[み]る', '見[み]る'],
          ['言[い]う', '言[い]う'],
          ['来[く]る', '来[く]る'],
        ],
        0,
        [
          ['Benar! いたす adalah bentuk rendah hati (謙譲語) dari する.', 'Correct! いたす is the humble (謙譲語) form of する.'],
          ['Bentuk rendah hati 見る adalah 拝見する.', 'The humble form of 見る is 拝見する.'],
          ['Bentuk rendah hati 言う adalah 申す.', 'The humble form of 言う is 申す.'],
          ['Bentuk rendah hati 来る adalah 参る / 伺う.', 'The humble form of 来る is 参る or 伺う.'],
        ],
        { skill: 'meaning' },
      ),
      bilingualQ(
        ['Anda memberi tahu klien bahwa Anda sendiri yang akan mengecek stok barang di gudang sekarang juga. Lengkapi kalimatnya.', 'You tell a client that you will check warehouse stock yourself right now. Complete the sentence.'],
        'ただいま倉庫[そうこ]の在庫[ざいこ]をすぐ確認[かくにん]（　）。',
        [
          ['いたします', 'いたします'],
          ['なさいます', 'なさいます'],
          ['くださいます', 'くださいます'],
          ['ご存[ぞん]じです', 'ご存[ぞん]じです'],
        ],
        0,
        [
          ['Benar! 確認いたします (謙譲語) dipakai untuk tindakan pembicara sendiri.', 'Correct! 確認いたします (humble) is used for the speaker’s own action.'],
          ['なさいます adalah 尊敬語 untuk tindakan lawan bicara.', 'なさいます is honorific for the other person’s action.'],
          ['くださいます berarti orang yang dihormati memberi kepada pembicara.', 'くださいます means a respected person gives to the speaker.'],
          ['ご存じです berarti “Anda mengetahui”.', 'ご存じです means “you know.”'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V655',
    meaning: ['menerima; menyantap / meminum (rendah hati / 謙譲語)', 'to receive; to eat / drink (humble)'],
    usage: [
      'Bentuk rendah hati (謙譲語) dari もらう (menerima dari pihak yang dihormati) sekaligus 食べる・飲む (menyantap/minum; asal salam いただきます). Juga membentuk 〜ていただく.',
      'Humble (謙譲語) equivalent of both もらう (receiving from a respected person) and 食べる/飲む (the root of いただきます). Also forms 〜ていただく.',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'transitive',
      register: 'formal',
      collocations: [
        { ja: 'お客様[きゃくさま]から貴重[きちょう]なご意見[いけん]をいただく', translation: ['menerima masukan berharga dari pelanggan', 'to receive valuable feedback from a customer'] },
        { ja: 'お出[だ]しいただいたお茶[ちゃ]をありがたくいただく', translation: ['meminum teh yang disuguhkan dengan penuh terima kasih', 'to gratefully drink the tea offered'] },
      ],
    },
    examples: [
      {
        context: ['Berterima kasih', 'Expressing gratitude'],
        ja: 'お忙[いそが]しい中[なか]、貴重[きちょう]なお時間[じかん]をいただき、誠[まこと]にありがとうございました。',
        translation: ['Terima kasih banyak telah meluangkan waktu berharga Anda di tengah kesibukan.', 'Thank you very much for giving us your valuable time despite your busy schedule.'],
      },
      {
        context: ['Bertamu di rumah dosen', 'Visiting a professor’s home'],
        ja: '先生[せんせい]の奥様[おくさま]が入[い]れてくださった抹茶[まっちゃ]をおいしくいただきました。',
        translation: ['Saya menikmati matcha yang diseduhkan oleh istri profesor dengan sangat nikmat.', 'I thoroughly enjoyed the matcha prepared by the professor’s wife.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih dua verba dasar yang dapat digantikan oleh bentuk rendah hati いただく.', 'Choose the two plain verbs that the humble verb いただく can replace.'],
        'いただく',
        [
          ['もらう ・ 食[た]べる／飲[の]む', 'もらう & 食[た]べる/飲[の]む'],
          ['くれる ・ 見[み]る', 'くれる & 見[み]る'],
          ['行[い]く ・ 来[く]る', '行[い]く & 来[く]る'],
          ['知[し]っている ・ 待[ま]つ', '知[し]っている & 待[ま]つ'],
        ],
        0,
        [
          ['Benar! いただく adalah bentuk rendah hati untuk もらう sekaligus 食べる・飲む.', 'Correct! いただく is the humble verb for both もらう and 食べる/飲む.'],
          ['くれる menjadi くださる, 見る menjadi 拝見する／ご覧になる.', 'くれる becomes くださる, and 見る becomes 拝見する/ご覧になる.'],
          ['行く・来る menjadi 参る・伺う・いらっしゃる.', '行く/来る become 参る, 伺う, or いらっしゃる.'],
          ['知っている menjadi ご存じ, 待つ menjadi お待ちする.', '知っている becomes ご存じ, and 待つ becomes お待ちする.'],
        ],
        { skill: 'meaning' },
      ),
      bilingualQ(
        ['Anda menerima banyak saran berharga dari kepala bagian dalam rapat evaluasi. Lengkapi kalimatnya dengan sudut pandang pembicara.', 'You received helpful advice from the department head during a review meeting. Complete the sentence from your perspective.'],
        '部長[ぶちょう]からたくさんの有益[ゆうえき]なアドバイスを（　）。',
        [
          ['いただきました', 'いただきました'],
          ['くださいました', 'くださいました'],
          ['いらっしゃいました', 'いらっしゃいました'],
          ['なさいました', 'なさいました'],
        ],
        0,
        [
          ['Benar! Karena subjeknya “saya” dengan 部長から, gunakan 謙譲語 いただきました (menerima).', 'Correct! With “I” as subject and 部長から, use humble いただきました (received).'],
          ['くださいました dipakai jika 部長が menjadi subjek (部長がアドバイスをくださいました).', 'くださいました requires 部長が as the subject (部長がアドバイスをくださいました).'],
          ['いらっしゃいました berarti berada/datang.', 'いらっしゃいました means stayed/came.'],
          ['なさいました berarti melakukan.', 'なさいました means did.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V656',
    meaning: ['memberi kepada saya / pihak saya (hormat / 尊敬語)', 'to give to me / my side (honorific)'],
    usage: [
      'Bentuk hormat (尊敬語) dari くれる: dipakai ketika orang yang dihormati (guru, atasan, tamu) memberi sesuatu atau melakukan kebaikan untuk pembicara (〜てくださる). Perhatikan konjugasi khusus: くださいます (bukan くださります)!',
      'Honorific (尊敬語) equivalent of くれる: used when a respected person gives something or does a favor for the speaker (〜てくださる). Watch the special masu-form: くださいます (not くださります)!',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'transitive',
      register: 'formal',
      conjugations: {
        masu: 'くださいます',
        te: 'くださって',
        nai: 'くださらない',
      },
      collocations: [
        { ja: '先生[せんせい]が推薦状[すいせんじょう]を書[か]いてくださる', translation: ['guru berkenan menuliskan surat rekomendasi untuk saya', 'the teacher kindly writes a letter of recommendation for me'] },
        { ja: 'お土産[みやげ]をくださってありがとうございます', translation: ['terima kasih telah berkenan memberi oleh-oleh', 'thank you for kindly giving me a souvenir'] },
      ],
      trap: {
        wrong: ['先生が本をくださりました。', '先生が本をくださりました。'],
        right: ['先生が本をくださいました。', '先生が本をくださいました。'],
        note: [
          'くださる (bersama いらっしゃる dan なさる) adalah verba keigo khusus: huruf る berubah menjadi い sebelum ます → くださいます・くださいました.',
          'くださる (along with いらっしゃる and なさる) is a special honorific verb: る turns into い before ます → くださいます / くださいました.',
        ],
      },
    },
    examples: [
      {
        context: ['Ucapan terima kasih', 'Thanking a mentor'],
        ja: '先輩[せんぱい]はいつも私の質問[しつもん]にわかりやすく答[こた]えてくださいます。',
        translation: ['Senior selalu berkenan menjawab pertanyaan saya dengan sangat jelas.', 'My senior always kindly answers my questions clearly.'],
      },
      {
        context: ['Surat kepada guru', 'Letter to a teacher'],
        ja: 'お忙[いそが]しいところわざわざご返信[へんしん]くださり、本当[ほんとう]にありがとうございました。',
        translation: ['Terima kasih banyak telah berkenan membalas pesan di tengah kesibukan Anda.', 'Thank you so much for taking the time to reply despite your busy schedule.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bentuk ます yang tepat untuk くださる.', 'Choose the correct masu-form of くださる.'],
        'くださる',
        [
          ['くださいます', 'くださいます'],
          ['くださります', 'くださります'],
          ['くださます', 'くださます'],
          ['くれいます', 'くれいます'],
        ],
        0,
        [
          ['Benar! くださる berkonjugasi khusus menjadi くださいます.', 'Correct! くださる has the special masu-form くださいます.'],
          ['Bentuk baku modern adalah くださいます, bukan くださります.', 'The standard modern form is くださいます, not くださります.'],
          ['くださる bukan Ichidan.', 'くださる is not Ichidan.'],
          ['くれいます bukan bentuk bahasa Jepang yang benar.', 'くれいます is not a valid form.'],
        ],
        { skill: 'form' },
      ),
      bilingualQ(
        ['Subjek kalimat adalah 社長が (presiden direktur yang berkenan memberi oleh-oleh kepada kami). Pilih verba hormat yang tepat.', 'The subject is 社長が (the president kindly gave us souvenirs). Choose the right honorific verb.'],
        '出張[しゅっちょう]から戻[もど]った社長[しゃちょう]が、社員[しゃいん]全員[ぜんいん]にお菓子[かし]を（　）。',
        [
          ['くださいました', 'くださいました'],
          ['いただきました', 'いただきました'],
          ['申[もう]しました', '申[もう]しました'],
          ['参[まい]りました', '参[まい]りました'],
        ],
        0,
        [
          ['Benar! Karena 社長が adalah pemberi (subjek yang dihormati), gunakan 尊敬語 くださいました.', 'Correct! Because 社長が is the respected giver, use honorific くださいました.'],
          ['いただきました dipakai bila penerima (“kami”) menjadi subjek.', 'いただきました is used when the recipient (“we”) is the subject.'],
          ['申しました adalah 謙譲語 dari 言う.', '申しました is humble for 言う.'],
          ['参りました adalah 謙譲語 dari 行く/来る.', '参りました is humble for 行く/来る.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V657',
    meaning: ['berada; pergi; datang (hormat / 尊敬語)', 'to be; to go; to come (honorific)'],
    usage: [
      'Bentuk hormat (尊敬語) serbaguna yang menggantikan いる (berada), 行く (pergi), dan 来る (datang) untuk tindakan atasan, guru, atau tamu. Juga dipakai dalam 〜ていらっしゃる (sedang ...).',
      'Versatile honorific (尊敬語) replacing いる (be), 行く (go), and 来る (come) for superiors, teachers, or guests. Also forms 〜ていらっしゃる (respectful progressive).',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'intransitive',
      register: 'formal',
      conjugations: {
        masu: 'いらっしゃいます',
        te: 'いらっしゃって',
        nai: 'いらっしゃらない',
      },
      collocations: [
        { ja: 'お客様[きゃくさま]がロビーにいらっしゃいます', translation: ['tamu sedang berada di lobi', 'the guest is in the lobby'] },
        { ja: '来月[らいげつ]ヨーロッパへいらっしゃるご予定[よてい]', translation: ['rencana Anda berangkat ke Eropa bulan depan', 'your plans to go to Europe next month'] },
      ],
      trap: {
        wrong: ['（自分のこと）私は明日、京都へいらっしゃいます。', '（自分のこと）私は明日、京都へいらっしゃいます。'],
        right: ['（自分のこと）私は明日、京都へ参ります。', '（自分のこと）私は明日、京都へ参ります。'],
        note: [
          'いらっしゃる adalah 尊敬語 sehingga TIDAK PERNAH boleh dipakai untuk diri sendiri! Untuk diri sendiri gunakan 参ります atau 行きます.',
          'いらっしゃる is honorific (尊敬語), so NEVER use it for yourself! For your own actions, use 参ります or 行きます.',
        ],
      },
    },
    examples: [
      {
        context: ['Mencari dosen', 'Looking for a professor'],
        ja: 'すみません、田中[たなか]先生[せんせい]はいま研究室[けんきゅうしつ]にいらっしゃいますか。',
        translation: ['Permisi, apakah Profesor Tanaka saat ini berada di ruang kerjanya?', 'Excuse me, is Professor Tanaka in his office right now?'],
      },
      {
        context: ['Menyambut tamu', 'Welcoming guests'],
        ja: 'お足元[あしもと]の悪[わる]い中[なか]、わざわざ会場[かいじょう]までいらっしゃってありがとうございます。',
        translation: ['Terima kasih banyak telah berkenan datang ke lokasi acara di tengah cuaca yang kurang bersahabat.', 'Thank you so much for coming all the way to the venue in such bad weather.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bentuk ます yang tepat untuk いらっしゃる.', 'Choose the correct masu-form of いらっしゃる.'],
        'いらっしゃる',
        [
          ['いらっしゃいます', 'いらっしゃいます'],
          ['いらっしゃります', 'いらっしゃります'],
          ['いらっしゃます', 'いらっしゃます'],
          ['いらっしゃえます', 'いらっしゃえます'],
        ],
        0,
        [
          ['Benar! いらっしゃる berkonjugasi khusus menjadi いらっしゃいます.', 'Correct! いらっしゃる has the special masu-form いらっしゃいます.'],
          ['Bentuk baku modern adalah いらっしゃいます, bukan いらっしゃります.', 'The standard modern form is いらっしゃいます, not いらっしゃります.'],
          ['いらっしゃる bukan Ichidan.', 'いらっしゃる is not Ichidan.'],
          ['いらっしゃえます bukan bentuk ます baku.', 'いらっしゃえます is not the standard masu-form.'],
        ],
        { skill: 'form' },
      ),
      bilingualQ(
        ['Anda menanyakan kepada sekretaris apakah presiden direktur ada di kantor sore ini. Pilih verba hormat yang tepat.', 'You ask the secretary whether the company president will be in the office this afternoon. Choose the right honorific verb.'],
        '社長[しゃちょう]は今日[きょう]の午後[ごご]、会社[かいしゃ]に（　）でしょうか。',
        [
          ['いらっしゃいます', 'いらっしゃいます'],
          ['参[まい]ります', '参[まい]ります'],
          ['伺[うかが]います', '伺[うかが]います'],
          ['いたします', 'いたします'],
        ],
        0,
        [
          ['Benar! いらっしゃいます (尊敬語 dari いる) tepat untuk menanyakan keberadaan presiden direktur.', 'Correct! いらっしゃいます (honorific for いる) properly asks about the president’s presence.'],
          ['参ります adalah 謙譲語 untuk diri sendiri.', '参ります is humble for one’s own actions.'],
          ['伺います adalah 謙譲語 untuk berkunjung/bertanya.', '伺います is humble for visiting/asking.'],
          ['いたします adalah 謙譲語 dari する.', 'いたします is humble for する.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V658',
    meaning: ['melakukan (hormat / 尊敬語)', 'to do (honorific)'],
    usage: [
      'Bentuk hormat (尊敬語) dari する: dipakai untuk meninggikan tindakan lawan bicara atau orang yang dihormati (お仕事は何をなさっていますか, ご確認なさいますか). Bentuk ます khusus: なさいます.',
      'Honorific (尊敬語) equivalent of する: elevates the action of a respected person (お仕事は何をなさっていますか, ご確認なさいますか). Special masu-form: なさいます.',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'transitive',
      register: 'formal',
      conjugations: {
        masu: 'なさいます',
        te: 'なさって',
        nai: 'なさらない',
      },
      collocations: [
        { ja: '休[やす]みの日[ひ]は普段[ふだん]何[なに]をなさっていますか', translation: ['pada hari libur biasanya Anda melakukan apa?', 'what do you usually do on your days off?'] },
        { ja: 'どちらのメニューになさいますか', translation: ['Anda memilih menu yang mana?', 'which menu option would you like to decide on?'] },
      ],
    },
    examples: [
      {
        context: ['Di kafe hotel', 'At a hotel café'],
        ja: '食後[しょくご]のお飲[の]み物[もの]は、コーヒーと紅茶[こうちゃ]のどちらになさいますか。',
        translation: ['Untuk minuman seusai makan, Anda berkenan memilih kopi atau teh?', 'For your after-meal drink, would you like coffee or tea?'],
      },
      {
        context: ['Berbincang dengan profesor', 'Chatting with a professor'],
        ja: '先生[せんせい]は来年[らいねん]もこちらで経済学[けいざいがく]をご研究[けんきゅう]なさるのですか。',
        translation: ['Apakah tahun depan Profesor juga akan melanjutkan penelitian ekonomi di sini?', 'Will you continue researching economics here next year as well, Professor?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bentuk ます yang tepat untuk なさる.', 'Choose the correct masu-form of なさる.'],
        'なさる',
        [
          ['なさいます', 'なさいます'],
          ['なさります', 'なさります'],
          ['なさます', 'なさます'],
          ['いたします', 'いたします'],
        ],
        0,
        [
          ['Benar! なさる berkonjugasi khusus menjadi なさいます.', 'Correct! なさる has the special masu-form なさいます.'],
          ['Bentuk baku modern adalah なさいます, bukan なさります.', 'The standard modern form is なさいます, not なさります.'],
          ['なさる bukan Ichidan.', 'なさる is not Ichidan.'],
          ['いたします adalah 謙譲語 (bentuk rendah hati), bukan konjugasi なさる.', 'いたします is the humble verb いたす, not a conjugation of なさる.'],
        ],
        { skill: 'form' },
      ),
      bilingualQ(
        ['Praktek layanan pelanggan: staf menanyakan dengan sopan apakah tamu ingin memakai kartu kredit atau tunai. Lengkapi kalimatnya.', 'A clerk politely asks whether the customer would like to pay by card or cash. Complete the sentence.'],
        'お支払[しはら]いは現金[げんきん]とカードのどちらに（　）か。',
        [
          ['なさいます', 'なさいます'],
          ['いたします', 'いたします'],
          ['参[まい]ります', '参[まい]ります'],
          ['申[もう]します', '申[もう]します'],
        ],
        0,
        [
          ['Benar! どちらになさいますか adalah ungkapan 尊敬語 baku dari どちらにしますか.', 'Correct! どちらになさいますか is the standard honorific equivalent of どちらにしますか.'],
          ['いたします adalah 謙譲語 untuk tindakan staf sendiri.', 'いたします is humble for the staff’s own action.'],
          ['参ります berarti pergi/datang (rendah hati).', '参ります means go/come (humble).'],
          ['申します berarti berkata/bernama (rendah hati).', '申します means say/be called (humble).'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V659',
    meaning: ['melihat; menonton; membaca (hormat / 尊敬語)', 'to see; to look at; to read (honorific)'],
    usage: [
      'Bentuk hormat (尊敬語) dari 見る untuk tindakan tamu, klien, guru, atau atasan. Dalam bentuk permintaan sopan menjadi ご覧ください (“silakan lihat”).',
      'Honorific (尊敬語) equivalent of 見る for the actions of guests, clients, teachers, or superiors. Its polite invitation form is ご覧ください (“please take a look”).',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'transitive',
      register: 'formal',
      conjugations: {
        masu: 'ご覧[らん]になります',
        te: 'ご覧[らん]になって',
        nai: 'ご覧[らん]にならない',
      },
      collocations: [
        { ja: '詳[くわ]しくはウェブサイトをご覧[らん]ください', translation: ['untuk rinciannya, silakan lihat situs web kami', 'please see our website for details'] },
        { ja: '昨日[きのう]のニュースをご覧[らん]になりましたか', translation: ['apakah Anda menonton berita kemarin?', 'did you watch yesterday’s news?'] },
      ],
      kanjiLinks: [
        { character: '覧', meaning: ['melihat; meninjau', 'view; inspect'] },
      ],
    },
    examples: [
      {
        context: ['Museum seni', 'Art museum'],
        ja: '作品[さくひん]にはお触[さわ]りにならず、少[すこ]し離[はな]れてご覧[らん]ください。',
        translation: ['Mohon tidak menyentuh karya seni dan nikmatilah dari jarak sedikit menjauh.', 'Please do not touch the artworks and view them from a short distance back.'],
      },
      {
        context: ['Rapat klien', 'Client meeting'],
        ja: '先[さき]ほどお渡[わた]ししたパンフレットの三[さん]ページをご覧[らん]いただけますでしょうか。',
        translation: ['Bolehkah Anda membuka halaman tiga pada brosur yang baru saja kami berikan?', 'Could you please turn to page three of the brochure we just handed you?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk ご覧[らん]になる.', 'Choose the correct reading for ご覧[らん]になる.'],
        'ご覧[らん]になる',
        [
          ['ごらんになる', 'ごらんになる'],
          ['ごかんになる', 'ごかんになる'],
          ['ごけんになる', 'ごけんになる'],
          ['ごみにになる', 'ごみにになる'],
        ],
        0,
        [
          ['Benar! ご覧になる dibaca ごらんになる.', 'Correct! ご覧になる is read ごらんになる.'],
          ['覧 dibaca らん, bukan かん.', '覧 is read らん, not かん.'],
          ['けん adalah bacaan 見 (mis. 拝見), bukan 覧.', 'けん is a reading of 見 (as in 拝見), not 覧.'],
          ['覧 tidak dibaca みに.', '覧 is not read みに.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Di akhir brosur seminar, panitia mempersilakan pembaca melihat peta lokasi di halaman belakang. Lengkapi kalimatnya.', 'At the end of a seminar flyer, organizers invite readers to view the venue map on the back page. Complete the sentence.'],
        '会場[かいじょう]までのアクセスは、裏面[うらめん]の地図[ちず]を（　）。',
        [
          ['ご覧[らん]ください', 'ご覧[らん]ください'],
          ['拝見[はいけん]ください', '拝見[はいけん]ください'],
          ['伺[うかが]ってください', '伺[うかが]ってください'],
          ['参[まい]ってください', '参[まい]ってください'],
        ],
        0,
        [
          ['Benar! ご覧ください adalah permintaan hormat untuk mempersilakan orang lain melihat.', 'Correct! ご覧ください is the polite honorific way to invite someone to look.'],
          ['拝見 adalah 謙譲語 (hanya untuk diri sendiri, bukan perintah ke pembaca).', '拝見 is humble (for oneself, never used to invite readers).'],
          ['伺う berarti berkunjung/bertanya (rendah hati).', '伺う means visit/ask (humble).'],
          ['参る berarti pergi/datang (rendah hati).', '参る means go/come (humble).'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V660',
    meaning: ['menunggu Anda / pihak yang dihormati (rendah hati / 謙譲語)', 'to wait for someone (humble)'],
    usage: [
      'Pola 謙譲語 「お＋bentuk ます＋する」 dari 待つ: merendahkan tindakan “saya/kami menunggu” sebagai bentuk hormat kepada tamu atau atasan (お待ちしております = kami menantikan kedatangan Anda).',
      'Humble 「お + verb stem + する」 form of 待つ: lowers one’s own action of waiting out of respect for a guest or superior (お待ちしております = we look forward to welcoming you).',
    ],
    guide: {
      pos: 'verb-3',
      transitivity: 'transitive',
      register: 'formal',
      conjugations: {
        masu: 'お待[ま]ちします',
        te: 'お待[ま]ちして',
        nai: 'お待[ま]ちしない',
      },
      collocations: [
        { ja: '皆様[みなさま]のお越[こ]しを心[こころ]よりお待[ま]ちしております', translation: ['kami menantikan kedatangan Anda sekalian dengan sepenuh hati', 'we sincerely look forward to welcoming you'] },
        { ja: '改札[かいさつ]の前[まえ]でお待[ま]ちしています', translation: ['saya menunggu Anda di depan gerbang tiket', 'I will be waiting for you in front of the ticket gate'] },
      ],
      kanjiLinks: [
        { character: '待', meaning: ['menunggu', 'wait'] },
      ],
    },
    examples: [
      {
        context: ['Penutup surel bisnis', 'Business email closing'],
        ja: 'ご都合[つごう]のよろしい日程[にってい]について、お返事[へんじ]をお待[ま]ちしております。',
        translation: ['Kami menantikan balasan Anda mengenai jadwal yang sesuai.', 'We look forward to your reply regarding a date that works for you.'],
      },
      {
        context: ['Menjemput tamu', 'Picking up a guest'],
        ja: '到着[とうちゃく]ロビーの出口[でぐち]で看板[かんばん]を持[も]ってお待[ま]ちいたします。',
        translation: ['Saya akan menunggu Anda di pintu keluar lobi kedatangan sambil membawa papan nama.', 'I will wait for you at the arrival lobby exit holding a sign.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pola keigo apakah yang membentuk ungkapan お待[ま]ちする?', 'Which keigo pattern forms the expression お待[ま]ちする?'],
        'お待[ま]ちする',
        [
          ['謙譲語[けんじょうご]（お＋ます形[けい]＋する）', 'Humble 謙譲語 (お + masu-stem + する)'],
          ['尊敬語[そんけいご]（お＋ます形[けい]＋になる）', 'Honorific 尊敬語 (お + masu-stem + になる)'],
          ['命令形[めいれいけい]', 'Imperative form'],
          ['可能形[かのうけい]', 'Potential form'],
        ],
        0,
        [
          ['Benar! お〜する adalah pola 謙譲語 untuk merendahkan tindakan pembicara.', 'Correct! お〜する is the humble 謙譲語 pattern lowering the speaker’s action.'],
          ['Pola お〜になる adalah 尊敬語 (mis. お待ちになる).', 'お〜になる is honorific 尊敬語 (e.g., お待ちになる).'],
          ['Ini bukan bentuk perintah.', 'This is not an imperative form.'],
          ['Ini bukan bentuk potensial.', 'This is not a potential form.'],
        ],
        { skill: 'form' },
      ),
      bilingualQ(
        ['Di akhir surat undangan pameran, panitia menulis bahwa mereka menantikan kedatangan para tamu. Lengkapi kalimatnya.', 'At the end of an exhibition invitation, organizers write that they look forward to guests’ visits. Complete the sentence.'],
        '当日[とうじつ]、皆様[みなさま]にお会[あ]いできるのを（　）おります。',
        [
          ['お待[ま]ちして', 'お待[ま]ちして'],
          ['お越[こ]しになって', 'お越[こ]しになって'],
          ['ご覧[らん]になって', 'ご覧[らん]になって'],
          ['ご存[ぞん]じで', 'ご存[ぞん]じで'],
        ],
        0,
        [
          ['Benar! お待ちしております adalah penutup bisnis baku untuk menantikan kedatangan tamu.', 'Correct! お待ちしております is the classic polite closing for looking forward to welcoming guests.'],
          ['お越しになる adalah 尊敬語 untuk tamu yang datang.', 'お越しになる is honorific for the guest coming.'],
          ['ご覧になる adalah 尊敬語 untuk melihat.', 'ご覧になる is honorific for viewing.'],
          ['ご存じ adalah 尊敬語 untuk mengetahui.', 'ご存じ is honorific for knowing.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V661',
    meaning: ['mengetahui (hormat / 尊敬語)', 'to know; to be aware of (honorific)'],
    usage: [
      'Bentuk hormat (尊敬語) dari 知っている: dipakai untuk menanyakan atau menyatakan pengetahuan lawan bicara/orang yang dihormati (〜をご存じですか).',
      'Honorific (尊敬語) equivalent of 知っている: used to ask or refer to what a respected person knows (〜をご存じですか).',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: '明日[あした]の会場[かいじょう]の場所[ばしょ]をご存[ぞん]じですか', translation: ['apakah Anda mengetahui lokasi acara besok?', 'do you know the location of tomorrow’s venue?'] },
        { ja: 'その件[けん]は部長[ぶちょう]もご存[ぞん]じのはずです', translation: ['kepala bagian seharusnya juga mengetahui perkara itu', 'the department manager should know about that matter too'] },
      ],
      trap: {
        wrong: ['はい、私もその店をご存じです。', 'はい、私もその店をご存じです。'],
        right: ['はい、私もその店を存じております。', 'はい、私もその店を存じております。'],
        note: [
          'ご存じ adalah 尊敬語 sehingga TIDAK BOLEH dipakai untuk diri sendiri! Untuk menjawab “Ya, saya tahu” secara sopan, gunakan 存じております (謙譲語).',
          'ご存じ is honorific (尊敬語), so NEVER use it for yourself! To politely answer “Yes, I know,” use humble 存じております.',
        ],
      },
      kanjiLinks: [
        { character: '存', meaning: ['mengetahui; ada', 'know; exist'] },
      ],
    },
    examples: [
      {
        context: ['Berbincang dengan tamu', 'Chatting with a guest'],
        ja: '駅[えき]の北口[きたぐち]に先月[せんげつ]オープンした和食[わしょく]の店[みせ]をご存[ぞん]じでしょうか。',
        translation: ['Apakah Anda mengetahui restoran Jepang yang buka bulan lalu di pintu utara stasiun?', 'Do you happen to know the Japanese restaurant that opened last month by the north exit?'],
      },
      {
        context: ['Bertanya tentang rekan', 'Asking about a colleague'],
        ja: '佐藤[さとう]先生[せんせい]の連絡先[れんらくさき]をご存[ぞん]じの方[かた]はいらっしゃいますか。',
        translation: ['Apakah ada di antara Anda yang mengetahui kontak Profesor Sato?', 'Is there anyone here who knows Professor Sato’s contact information?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk ご存[ぞん]じ.', 'Choose the correct reading for ご存[ぞん]じ.'],
        'ご存[ぞん]じ',
        [
          ['ごぞんじ', 'ごぞんじ'],
          ['ごそんじ', 'ごそんじ'],
          ['ごぞんち', 'ごぞんち'],
          ['おぞんじ', 'おぞんじ'],
        ],
        0,
        [
          ['Benar! ご存じ dibaca ごぞんじ.', 'Correct! ご存じ is read ごぞんじ.'],
          ['存 dibaca bersuara ぞん, bukan そん.', '存 is voiced ぞん, not そん.'],
          ['Akhiran じ bersuara: ごぞんじ.', 'The ending is voiced じ: ごぞんじ.'],
          ['Awalannya ご, bukan お.', 'The honorific prefix is ご, not お.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda ingin menanyakan secara sangat sopan kepada klien apakah beliau sudah mengenal produk terbaru perusahaan Anda. Lengkapi kalimatnya.', 'You want to politely ask a client if they already know about your company’s newest product. Complete the sentence.'],
        'この春[はる]発売[はつばい]した新商品[しんしょうひん]は、すでにご（　）でしょうか。',
        [
          ['存[ぞん]じ', '存[ぞん]じ'],
          ['拝見[はいけん]', '拝見[はいけん]'],
          ['承知[しょうち]', '承知[しょうち]'],
          ['了解[りょうかい]', '了解[りょうかい]'],
        ],
        0,
        [
          ['Benar! ご存じでしょうか adalah cara hormat menanyakan “apakah Anda tahu?”.', 'Correct! ご存じでしょうか is the honorific way to ask “do you know?”'],
          ['拝見 adalah 謙譲語 untuk “saya melihat”.', '拝見 is humble for “I look at.”'],
          ['承知 berarti “saya memahami/menyanggupi”.', '承知 means “I understand/acknowledge.”'],
          ['了解 berarti “paham/oke” (sejajar).', '了解 means “got it” (peer-level).'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V662',
    meaning: ['datang berkunjung; hadir (hormat / 尊敬語)', 'to come; to visit; to attend (honorific)'],
    usage: [
      'Bentuk hormat (尊敬語) dari 来る yang sangat lazim di toko, acara, dan surat bisnis (お越しいただきありがとうございます = terima kasih telah hadir, またお越しください = silakan berkunjung kembali).',
      'Honorific (尊敬語) equivalent of 来る widely used in shops, events, and business letters (お越しいただきありがとうございます = thank you for coming, またお越しください = please visit again).',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'intransitive',
      register: 'formal',
      conjugations: {
        masu: 'お越[こ]しになります',
        te: 'お越[こ]しになって',
        nai: 'お越[こ]しにならない',
      },
      collocations: [
        { ja: '遠方[えんぽう]よりお越[こ]しいただきありがとうございます', translation: ['terima kasih telah hadir dari tempat yang jauh', 'thank you for coming all the way from afar'] },
        { ja: 'またのお越[こ]しをお待[ま]ちしております', translation: ['kami menantikan kunjungan Anda kembali', 'we look forward to your next visit'] },
      ],
      kanjiLinks: [
        { character: '越', meaning: ['melintasi; berkunjung', 'cross over; visit'] },
      ],
    },
    examples: [
      {
        context: ['Pembukaan seminar', 'Seminar opening'],
        ja: '本日[ほんじつ]はお忙[いそが]しい中[なか]、説明会[せつめいかい]にお越[こ]しいただき誠[まこと]にありがとうございます。',
        translation: ['Terima kasih banyak telah berkenan hadir pada sesi penjelasan hari ini di tengah kesibukan Anda.', 'Thank you very much for taking time out of your busy schedule to attend today’s briefing.'],
      },
      {
        context: ['Papan petunjuk', 'Signage'],
        ja: 'お車[くるま]でお越[こ]しのお客様[きゃくさま]は、建物[たてもの]裏[うら]の無料[むりょう]駐車場[ちゅうしゃじょう]をご利用[りよう]ください。',
        translation: ['Tamu yang datang dengan mobil silakan menggunakan tempat parkir gratis di belakang gedung.', 'Guests arriving by car are welcome to use the free parking lot behind the building.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk お越[こ]しになる.', 'Choose the correct reading for お越[こ]しになる.'],
        'お越[こ]しになる',
        [
          ['おこしになる', 'おこしになる'],
          ['おえつになる', 'おえつになる'],
          ['おごしになる', 'おごしになる'],
          ['おこえになる', 'おこえになる'],
        ],
        0,
        [
          ['Benar! お越しになる dibaca おこしになる.', 'Correct! お越しになる is read おこしになる.'],
          ['えつ adalah on-yomi 越, sedangkan di sini memakai kun-yomi こ(し).', 'えつ is the on-yomi of 越, while here it uses the kun-yomi こ(し).'],
          ['越 dibaca tanpa dakuten こし.', '越 is unvoiced こし.'],
          ['おこえ adalah お声 (suara).', 'おこえ is お声 (voice).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda menyapa tamu undangan yang baru tiba di acara pameran perusahaan dari luar kota. Lengkapi kalimatnya.', 'You greet an invited guest who traveled from out of town to your company’s exhibition. Complete the sentence.'],
        'わざわざ大阪[おおさか]から（　）いただき、本当[ほんとう]にありがとうございます。',
        [
          ['お越[こ]し', 'お越[こ]し'],
          ['お待[ま]ち', 'お待[ま]ち'],
          ['拝見[はいけん]', '拝見[はいけん]'],
          ['承知[しょうち]', '承知[しょうち]'],
        ],
        0,
        [
          ['Benar! お越しいただき berarti “Anda telah berkenan datang berkunjung”.', 'Correct! お越しいただき means “thank you for kindly coming.”'],
          ['お待ち berarti menunggu.', 'お待ち means waiting.'],
          ['拝見 berarti melihat (rendah hati).', '拝見 means looking at (humble).'],
          ['承知 berarti memahami.', '承知 means acknowledging.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V663',
    meaning: ['bahasa hormat; ragam kesopanan Jepang', 'honorific language; polite Japanese (keigo)'],
    usage: [
      'Istilah payung untuk seluruh sistem bahasa hormat dalam bahasa Jepang, yang mencakup 尊敬語 (meninggikan lawan bicara), 謙譲語 (merendahkan diri), dan 丁寧語 (ragam sopan です・ます).',
      'Umbrella term for the Japanese honorific system, covering 尊敬語 (respectful), 謙譲語 (humble), and 丁寧語 (polite です/ます).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '相手[あいて]に合[あ]わせて正[ただ]しい敬語[けいご]を使[つか]い分[わ]ける', translation: ['memilih bahasa hormat yang tepat sesuai lawan bicara', 'to choose the right honorifics to fit the person you are addressing'] },
        { ja: 'ビジネス敬語[けいご]の基本[きほん]を学[まな]ぶ', translation: ['mempelajari dasar bahasa hormat bisnis', 'to learn the basics of business keigo'] },
      ],
      kanjiLinks: [
        { character: '敬', meaning: ['menghormati', 'respect'] },
        { character: '語', meaning: ['bahasa; kata', 'language; word'] },
      ],
    },
    examples: [
      {
        context: ['Pelatihan kerja baru', 'New-hire training'],
        ja: '就職[しゅうしょく]して初[はじ]めて、電話[でんわ]応対[おうたい]で敬語[けいご]を使[つか]う難[むずか]しさを知[し]りました。',
        translation: ['Baru setelah mulai bekerja saya menyadari sulitnya memakai bahasa hormat saat melayani telepon.', 'Only after starting work did I realize how tricky using keigo on the phone can be.'],
      },
      {
        context: ['Belajar bahasa Jepang', 'Studying Japanese'],
        ja: '敬語[けいご]は形[かたち]を暗記[あんき]するだけでなく、相手[あいて]を思[おも]いやりの気持[きも]ちが大切[たいせつ]です。',
        translation: ['Dalam bahasa hormat, yang penting bukan hanya menghafal bentuk, melainkan sikap menghargai lawan bicara.', 'With keigo, memorizing forms isn’t everything—a genuine attitude of consideration for the listener matters most.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 敬語[けいご].', 'Choose the correct reading for 敬語[けいご].'],
        '敬語[けいご]',
        [
          ['けいご', 'けいご'],
          ['けいこ', 'けいこ'],
          ['げいご', 'げいご'],
          ['きょうご', 'きょうご'],
        ],
        0,
        [
          ['Benar! 敬語 dibaca けいご.', 'Correct! 敬語 is read けいご.'],
          ['けいこ berarti latihan tradisional (稽古), bukan bahasa hormat.', 'けいこ is 稽古 (traditional practice), not honorific language.'],
          ['敬 dibaca tanpa dakuten けい.', '敬 is unvoiced けい.'],
          ['敬 di sini dibaca けい, bukan きょう.', '敬 is read けい here, not きょう.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Mahasiswa tingkat akhir membaca buku panduan cara berbicara sopan menjelang wawancara kerja. Lengkapi kalimatnya.', 'A graduating student reads a guide on polite speech ahead of job interviews. Complete the sentence.'],
        'アルバイト先[さき]で接客[せっきゃく]をしていたおかげで、自然[しぜん]な（　）が身[み]につきました。',
        [
          ['敬語[けいご]', '敬語[けいご]'],
          ['名刺[めいし]', '名刺[めいし]'],
          ['書類[しょるい]', '書類[しょるい]'],
          ['来客[らいきゃく]', '来客[らいきゃく]'],
        ],
        0,
        [
          ['Benar! 自然な敬語が身につく berarti menguasai bahasa hormat secara alami.', 'Correct! 自然な敬語が身につく means acquiring natural honorific language.'],
          ['名刺 berarti kartu nama.', '名刺 means business card.'],
          ['書類 berarti dokumen.', '書類 means documents.'],
          ['来客 berarti tamu berkunjung.', '来客 means visitor.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V664',
    meaning: ['ragam bahasa hormat (meninggikan tindakan lawan bicara)', 'respectful language (sonkeigo)'],
    usage: [
      'Salah satu cabang utama 敬語 yang meninggikan tindakan, keadaan, atau kepemilikan orang yang dihormati (contoh: いらっしゃる, なさる, ご覧になる, お越しになる).',
      'One of the main branches of 敬語 that elevates the actions, states, or possessions of a respected person (e.g., いらっしゃる, なさる, ご覧になる, お越しになる).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: 'お客様[きゃくさま]の行動[こうどう]を尊敬語[そんけいご]で表[あらわ]す', translation: ['menyatakan tindakan pelanggan dengan ragam hormat sonkeigo', 'to express a customer’s actions in respectful sonkeigo'] },
        { ja: '「食[た]べる」の尊敬語[そんけいご]は「召[め]し上[あ]がる」だ', translation: ['bentuk sonkeigo dari “makan” adalah 召し上がる', 'the respectful equivalent of 食べる is 召し上がる'] },
      ],
      nuance: [
        {
          compareTerm: '謙譲語',
          diff: [
            '尊敬語 meninggikan pelaku yang dihormati (atasan/guru/tamu), sedangkan 謙譲語 merendahkan tindakan diri sendiri/pihak sendiri demi menghormati lawan bicara.',
            '尊敬語 elevates a respected person’s actions (boss/teacher/guest), while 謙譲語 lowers one’s own actions to show respect.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '尊', meaning: ['mulia; menghormati', 'revere; noble'] },
        { character: '敬', meaning: ['menghormati', 'respect'] },
        { character: '語', meaning: ['bahasa', 'language'] },
      ],
    },
    examples: [
      {
        context: ['Kelas bahasa Jepang', 'Japanese class'],
        ja: '自分[じぶん]の行動[こうどう]に尊敬語[そんけいご]を使[つか]ってしまうのは、初級[しょきゅう]から中級[ちゅうきゅう]でよくある間違[まちが]いです。',
        translation: ['Memakai sonkeigo untuk tindakan diri sendiri adalah kesalahan yang sering terjadi di tingkat dasar ke menengah.', 'Accidentally using respectful sonkeigo for your own actions is a common mistake at the lower-intermediate level.'],
      },
      {
        context: ['Buku tata bahasa', 'Grammar textbook'],
        ja: '「お＋ます形[けい]＋になる」は、多[おお]くの動詞[どうし]に使える便利[べんり]な尊敬語[そんけいご]の形[かたち]です。',
        translation: ['Pola “お + bentuk masu + になる” adalah bentuk sonkeigo praktis yang bisa dipakai pada banyak kata kerja.', 'The pattern “お + masu-stem + になる” is a handy respectful form usable with many verbs.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 尊敬語[そんけいご].', 'Choose the correct reading for 尊敬語[そんけいご].'],
        '尊敬語[そんけいご]',
        [
          ['そんけいご', 'そんけいご'],
          ['ぞんけいご', 'ぞんけいご'],
          ['そんげいご', 'そんげいご'],
          ['けんじょうご', 'けんじょうご'],
        ],
        0,
        [
          ['Benar! 尊敬語 dibaca そんけいご.', 'Correct! 尊敬語 is read そんけいご.'],
          ['尊 dibaca tanpa dakuten そん.', '尊 is unvoiced そん.'],
          ['敬 dibaca tanpa dakuten けい.', '敬 is unvoiced けい.'],
          ['けんじょうご adalah 謙譲語 (ragam rendah hati).', 'けんじょうご is 謙譲語 (humble language).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Ketika menyebut tindakan presiden direktur seperti “beliau melihat laporan” (ご覧になる), ragam bahasa apakah yang dipakai?', 'When describing the president’s action “viewing the report” (ご覧になる), which category of keigo is used?'],
        '「いらっしゃいます」や「ご覧[らん]になります」のように、相手[あいて]の動作[どうさ]を高[たか]める言葉[ことば]を（　）と言[い]います。',
        [
          ['尊敬語[そんけいご]', '尊敬語[そんけいご]'],
          ['謙譲語[けんじょうご]', '謙譲語[けんじょうご]'],
          ['名刺[めいし]', '名刺[めいし]'],
          ['資料[しりょう]', '資料[しりょう]'],
        ],
        0,
        [
          ['Benar! Ragam yang meninggikan tindakan lawan bicara adalah 尊敬語.', 'Correct! Language that elevates the listener’s actions is 尊敬語.'],
          ['謙譲語 merendahkan tindakan pembicara sendiri.', '謙譲語 lowers the speaker’s own actions.'],
          ['名刺 berarti kartu nama.', '名刺 means business card.'],
          ['資料 berarti materi rujukan.', '資料 means materials.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V665',
    meaning: ['ragam bahasa rendah hati (merendahkan tindakan diri sendiri)', 'humble language (kenjougo)'],
    usage: [
      'Cabang 敬語 yang merendahkan tindakan diri sendiri atau pihak dalam perusahaan (身内) demi menghormati lawan bicara (contoh: 参る, 伺う, 申す, 拝見する, いただく, お待ちする).',
      'Branch of 敬語 that lowers one’s own actions—or those of one’s in-group—to show deference to the listener (e.g., 参る, 伺う, 申す, 拝見する, いただく, お待ちする).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '自分[じぶん]の動作[どうさ]を謙譲語[けんじょうご]で丁寧[ていねい]に伝[つた]える', translation: ['menyampaikan tindakan diri sendiri secara sopan dengan kenjougo', 'to convey one’s own actions politely using humble kenjougo'] },
        { ja: '「言[い]う」の謙譲語[けんじょうご]は「申[もう]す」である', translation: ['bentuk kenjougo dari “mengatakan” adalah 申す', 'the humble equivalent of 言う is 申す'] },
      ],
      trap: {
        wrong: ['（クライアントに）うちの社長は会議室にいらっしゃいます。', '（クライアントに）うちの社長は会議室にいらっしゃいます。'],
        right: ['（クライアントに）社長の田中は会議室におります。', '（クライアントに）社長の田中は会議室におります。'],
        note: [
          'Saat berbicara dengan pihak luar perusahaan (社外), atasan sendiri termasuk pihak dalam (身内) sehingga tindakannya dinyatakan dengan 謙譲語／丁重語 (おります・参ります), bukan 尊敬語!',
          'When speaking to people outside your company, your own boss counts as in-group (身内), so describe their actions with humble/polite forms (おります, 参ります), not 尊敬語!',
        ],
      },
      kanjiLinks: [
        { character: '謙', meaning: ['rendah hati', 'humble'] },
        { character: '譲', meaning: ['mengalah; menyerahkan', 'defer; yield'] },
        { character: '語', meaning: ['bahasa', 'language'] },
      ],
    },
    examples: [
      {
        context: ['Pelatihan etika bisnis', 'Business etiquette training'],
        ja: 'お客様[きゃくさま]の前[まえ]では、自分[じぶん]の行動[こうどう]を「拝見[はいけん]します」「伺[うかが]います」のように謙譲語[けんじょうご]で表[あらわ]します。',
        translation: ['Di hadapan pelanggan, tindakan diri sendiri dinyatakan dengan kenjougo seperti 拝見します dan 伺います.', 'In front of customers, express your own actions using humble kenjougo such as 拝見します and 伺います.'],
      },
      {
        context: ['Belajar N4', 'Studying for N4'],
        ja: '尊敬語[そんけいご]と謙譲語[けんじょうご]をセットで覚[おぼ]えると、誰[だれ]の動作[どうさ]なのか区別[くべつ]しやすくなります。',
        translation: ['Menghafal sonkeigo dan kenjougo secara berpasangan memudahkan kita membedakan tindakan siapa yang sedang dibicarakan.', 'Memorizing sonkeigo and kenjougo in pairs makes it much easier to tell whose action is being described.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 謙譲語[けんじょうご].', 'Choose the correct reading for 謙譲語[けんじょうご].'],
        '謙譲語[けんじょうご]',
        [
          ['けんじょうご', 'けんじょうご'],
          ['けんしょうご', 'けんしょうご'],
          ['げんじょうご', 'げんじょうご'],
          ['そんけいご', 'そんけいご'],
        ],
        0,
        [
          ['Benar! 謙譲語 dibaca けんじょうご.', 'Correct! 謙譲語 is read けんじょうご.'],
          ['譲 dibaca bersuara じょう, bukan しょう.', '譲 is voiced じょう, not しょう.'],
          ['謙 dibaca tanpa dakuten けん.', '謙 is unvoiced けん.'],
          ['そんけいご adalah 尊敬語 (ragam hormat untuk lawan bicara).', 'そんけいご is 尊敬語 (respectful language).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Ungkapan seperti 拝見します, 伺います, dan 申します merendahkan tindakan pembicara sendiri. Ragam bahasa apakah itu?', 'Expressions like 拝見します, 伺います, and 申します humble the speaker’s own actions. Which category of keigo is this?'],
        '自分[じぶん]の行動[こうどう]を低[ひく]めることで相手[あいて]への敬意[けいい]を示[しめ]す言葉[ことば]を（　）と言[い]います。',
        [
          ['謙譲語[けんじょうご]', '謙譲語[けんじょうご]'],
          ['尊敬語[そんけいご]', '尊敬語[そんけいご]'],
          ['来客[らいきゃく]', '来客[らいきゃく]'],
          ['担当[たんとう]', '担当[たんとう]'],
        ],
        0,
        [
          ['Benar! Ragam yang merendahkan tindakan sendiri demi menghormati lawan bicara adalah 謙譲語.', 'Correct! Language that humbles one’s own action to show respect is 謙譲語.'],
          ['尊敬語 meninggikan tindakan lawan bicara.', '尊敬語 elevates the other person’s action.'],
          ['来客 berarti tamu berkunjung.', '来客 means visitor.'],
          ['担当 berarti penanggung jawab.', '担当 means person in charge.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
];
