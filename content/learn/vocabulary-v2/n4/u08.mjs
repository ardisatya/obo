// JLPT N4 Unit 08 — Syarat dan pengandaian II (Hypotheticals, Outcomes & Problem-Solving)
// Single-source bilingual authored module (35 items: V246–V280).
import { bilingualQ } from '../bilingual-unit.mjs';

export default [
  {
    id: 'V246',
    meaning: ['seandainya; jika; andaikan', 'if; supposing; in case'],
    usage: [
      'Adverbia pengandaian yang selalu berpasangan dengan bentuk syarat di akhir anak kalimat seperti 〜たら, 〜ば, atau 〜なら (もし雨が降ったら = seandainya hujan turun). Memberi sinyal sejak awal kalimat bahwa pernyataan bersifat pengandaian.',
      'Hypothetical adverb that pairs with a conditional clause ending in 〜たら, 〜ば, or 〜なら (もし雨が降ったら = if it rains). Signals upfront that the clause is hypothetical.',
    ],
    guide: {
      pos: 'adverb',
      collocations: [
        { ja: 'もし時間[じかん]があったら', translation: ['kalau seandainya ada waktu', 'if you happen to have time'] },
        { ja: 'もしよかったら', translation: ['kalau berkenan / jika tidak keberatan', 'if you would like / if it is okay'] },
      ],
      nuance: [
        {
          compareTerm: '万一',
          compareReading: 'まんいち',
          diff: [
            'もし dipakai untuk segala macam pengandaian sehari-hari (baik maupun buruk), sedangkan 万一[まんいち] bernada resmi dan khusus untuk kejadian buruk yang peluangnya sangat kecil (“satu dari sepuluh ribu”).',
            'もし works for any everyday “if” (positive or negative), whereas 万一[まんいち] is formal and reserved for rare, undesirable contingencies (“one in ten thousand”).',
          ],
        },
      ],
    },
    examples: [
      {
        context: ['Mengajak teman', 'Inviting a friend'],
        ja: 'もしよかったら、今度[こんど]の日曜日[にちようび]に一緒[いっしょ]に映画[えいが]を見[み]に行[い]きませんか。',
        translation: ['Kalau tidak keberatan, maukah pergi menonton film bersama hari Minggu besok?', 'If you would like, would you like to go see a movie together this Sunday?'],
      },
      {
        context: ['Berandai-andai', 'Daydreaming'],
        ja: 'もし一か月[いっかげつ]も休[やす]みが取[と]れたら、日本[にほん]全国[ぜんこく]を電車[でんしゃ]で旅[たび]してみたいです。',
        translation: ['Seandainya bisa mengambil cuti sebulan penuh, saya ingin keliling seluruh Jepang naik kereta.', 'If I could take a whole month off, I would love to travel all around Japan by train.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pola akhir anak kalimat mana yang alami berpasangan dengan もし?', 'Which clause ending naturally pairs with もし?'],
        'もし〜（　）',
        [
          ['〜たら / 〜ば / 〜なら', '〜たら / 〜ば / 〜なら'],
          ['〜から / 〜ので', '〜から / 〜ので'],
          ['〜ながら', '〜ながら'],
          ['〜ばかり', '〜ばかり'],
        ],
        0,
        [
          ['Benar! もし selalu berpasangan dengan bentuk syarat (〜たら, 〜ば, 〜なら, 〜場合).', 'Correct! もし pairs with conditional forms (〜たら, 〜ば, 〜なら, 〜場合).'],
          ['〜から / 〜ので menyatakan sebab-akibat, bukan pengandaian.', '〜から / 〜ので express cause, not hypotheticals.'],
          ['〜ながら menyatakan dua aksi bersamaan.', '〜ながら expresses simultaneous actions.'],
          ['〜ばかり berarti “melulu / baru saja”.', '〜ばかり means “only / just did”.'],
        ],
      ),
      bilingualQ(
        ['Anda menawarkan bantuan kepada rekan baru jika ia menemukan hal yang tidak dipahami. Lengkapi kalimatnya.', 'You offer to help a new colleague if anything is unclear. Complete the sentence.'],
        '（　）分[わ]からないことがあったら、いつでも遠慮[えんりょ]なく聞[き]いてくださいね。',
        [
          ['もし', 'もし'],
          ['ついに', 'ついに'],
          ['もうすぐ', 'もうすぐ'],
          ['たびたび', 'たびたび'],
        ],
        0,
        [
          ['Tepat! もし〜あったら berarti “kalau seandainya ada 〜”.', 'Spot on! もし〜あったら means “if there happens to be 〜”.'],
          ['ついに berarti “akhirnya”.', 'ついに means “finally”.'],
          ['もうすぐ berarti “sebentar lagi”.', 'もうすぐ means “very soon”.'],
          ['たびたび berarti “berkali-kali”.', 'たびたび means “repeatedly”.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V247',
    meaning: ['sekiranya (kemungkinan sangat kecil); kalau sampai terjadi', 'in the unlikely event; just in case (of emergency)'],
    usage: [
      'Secara harfiah berarti “satu dari sepuluh ribu”. Dipakai dalam konteks resmi, petunjuk keselamatan, atau garansi untuk mengantisipasi kejadian buruk yang sangat jarang terjadi (万一の場合 = apabila hal tak terduga terjadi).',
      'Literally “one in ten thousand”. Used in formal notices, safety rules, and warranties for unlikely emergencies or mishaps (万一の場合 = in the unlikely event).',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: '万一[まんいち]の場合[ばあい]', translation: ['apabila terjadi hal yang tak diinginkan', 'in the unlikely event of an emergency'] },
        { ja: '万一[まんいち]に備[そな]える', translation: ['bersiap menghadapi kemungkinan terburuk', 'to prepare for the worst'] },
      ],
      kanjiLinks: [
        { character: '万', meaning: ['sepuluh ribu', 'ten thousand'] },
        { character: '一', meaning: ['satu', 'one'] },
      ],
    },
    examples: [
      {
        context: ['Kartu garansi', 'Warranty notice'],
        ja: '万一[まんいち]製品[せいひん]に故障[こしょう]があった場合[ばあい]は、一年間[いちねんかん]無料[むりょう]で修理[しゅうり]いたします。',
        translation: ['Sekiranya terjadi kerusakan pada produk, kami akan memperbaikinya secara gratis selama satu tahun.', 'In the unlikely event the product malfunctions, we will repair it free of charge for one year.'],
      },
      {
        context: ['Perjalanan ke luar negeri', 'Overseas travel'],
        ja: '万一[まんいち]パスポートをなくした時[とき]のために、コピーを一枚[いちまい]別[べつ]の袋[ふくろ]に入[い]れています。',
        translation: ['Untuk berjaga-jaga kalau sampai kehilangan paspor, saya menyimpan satu lembar fotokopinya di tas terpisah.', 'Just in case I ever lose my passport, I keep a photocopy in a separate bag.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 万一[まんいち].', 'Choose the correct reading for 万一[まんいち].'],
        '万一[まんいち]',
        [
          ['まんいち', 'まんいち'],
          ['ばんいち', 'ばんいち'],
          ['まんいつ', 'まんいつ'],
          ['よろずいち', 'よろずいち'],
        ],
        0,
        [
          ['Benar! 万一 dibaca まんいち.', 'Correct! 万一 is read まんいち.'],
          ['万 dibaca まん di sini, bukan ばん.', '万 is read まん here, not ばん.'],
          ['一 dibaca いち, bukan いつ.', '一 is read いち, not いつ.'],
          ['Memakai bacaan on-yomi まんいち.', 'Uses on-yomi まんいち.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Untuk berjaga-jaga kalau sampai terjadi kecelakaan saat wisata, sebaiknya ikut asuransi perjalanan. Lengkapi kalimatnya.', 'Just in case an accident happens on your trip, it is wise to buy travel insurance. Complete the sentence.'],
        '（　）の事故[じこ]に備[そな]えて、海外[かいがい]旅行[りょこう]保険[ほけん]に入[はい]っておきました。',
        [
          ['万一[まんいち]', '万一[まんいち]'],
          ['成功[せいこう]', '成功[せいこう]'],
          ['安心[あんしん]', '安心[あんしん]'],
          ['助言[じょげん]', '助言[じょげん]'],
        ],
        0,
        [
          ['Tepat! 万一の事故に備える berarti bersiap menghadapi kemungkinan terburuk kecelakaan.', 'Spot on! 万一の事故に備える means preparing for the unlikely event of an accident.'],
          ['成功 berarti keberhasilan.', '成功 means success.'],
          ['安心 berarti rasa lega.', '安心 means relief.'],
          ['助言 berarti nasihat.', '助言 means advice.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V248',
    meaning: ['kegagalan; gagal', 'failure; mistake; to fail'],
    usage: [
      'Menyatakan ketidakberhasilan dalam ujian, proyek, masakan, atau rencana (試験に失敗する = gagal ujian, 失敗から学ぶ = belajar dari kegagalan). Dapat menjadi verba する; lawan kata dari 成功.',
      'Expresses failing at an exam, recipe, plan, or project (試験に失敗する = fail an exam, 失敗から学ぶ = learn from failure). Works as a する verb; antonym of 成功.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '失敗[しっぱい]から学[まな]ぶ', translation: ['belajar dari kegagalan', 'to learn from failure'] },
        { ja: '失敗[しっぱい]を恐[おそ]れない', translation: ['tidak takut gagal', 'not afraid to fail'] },
      ],
      kanjiLinks: [
        { character: '失', meaning: ['hilang; gagal', 'lose; miss'] },
        { character: '敗', meaning: ['kalah; rusak', 'defeat; fail'] },
      ],
    },
    examples: [
      {
        context: ['Memasak', 'Cooking'],
        ja: '塩[しお]と砂糖[さとう]を間違[まちが]えて入[い]れてしまい、料理[りょうり]が大[だい]失敗[しっぱい]でした。',
        translation: ['Saya salah memasukkan garam dan gula, jadi masakannya gagal total.', 'I mixed up the salt and sugar, so the dish was a complete flop.'],
      },
      {
        context: ['Menyemangati teman', 'Encouraging a friend'],
        ja: '一度[いちど]や二度[にど]の失敗[しっぱい]で諦[あきら]めずに、もう一回[いっかい]挑戦[ちょうせん]してみましょう。',
        translation: ['Jangan menyerah hanya karena satu dua kali gagal, ayo coba sekali lagi.', 'Do not give up after one or two failures—let us try one more time.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 失敗[しっぱい].', 'Choose the correct reading for 失敗[しっぱい].'],
        '失敗[しっぱい]',
        [
          ['しっぱい', 'しっぱい'],
          ['しつばい', 'しつばい'],
          ['しつはい', 'しつはい'],
          ['じっぱい', 'じっぱい'],
        ],
        0,
        [
          ['Benar! 失(しつ) + 敗(はい) mengalami asimilasi bunyi menjadi しっぱい.', 'Correct! 失(しつ) + 敗(はい) assimilates to しっぱい.'],
          ['つ berubah menjadi っ dan はい menjadi ぱい.', 'つ becomes っ and はい becomes ぱい.'],
          ['Tidak dibaca しつはい.', 'Not read しつはい.'],
          ['失 dibaca し tanpa tenten.', '失 starts with unvoiced し.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Meskipun percobaan pertama gagal, tim menemukan titik perbaikannya. Lengkapi kalimatnya.', 'Even though the first experiment failed, the team found what to improve. Complete the sentence.'],
        '最初[さいしょ]の実験[じっけん]は（　）しましたが、その経験[けいけん]が次[つぎ]の成功[せいこう]につながりました。',
        [
          ['失敗[しっぱい]', '失敗[しっぱい]'],
          ['解決[かいけつ]', '解決[かいけつ]'],
          ['安心[あんしん]', '安心[あんしん]'],
          ['確信[かくしん]', '確信[かくしん]'],
        ],
        0,
        [
          ['Tepat! 失敗しましたが〜成功につながりました kontras alami gagal lalu berhasil.', 'Spot on! 失敗しましたが〜成功につながりました naturally contrasts failure leading to success.'],
          ['解決 berarti penyelesaian.', '解決 means resolution.'],
          ['安心 berarti lega.', '安心 means relief.'],
          ['確信 berarti keyakinan.', '確信 means conviction.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V249',
    meaning: ['keberhasilan; berhasil; sukses', 'success; to succeed'],
    usage: [
      'Lawan kata 失敗. Menyatakan tercapainya tujuan dalam pekerjaan, eksperimen, operasi, atau acara (計画が成功する = rencana berhasil, 大成功 = sukses besar). Dapat menjadi verba する.',
      'Antonym of 失敗. Expresses achieving a goal in work, experiments, events, or endeavors (計画が成功する = the plan succeeds, 大成功 = huge success). Works as a する verb.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '計画[けいかく]が成功[せいこう]する', translation: ['rencananya berhasil', 'the plan succeeds'] },
        { ja: '大[だい]成功[せいこう]を収[おさ]める', translation: ['meraih kesuksesan besar', 'to achieve huge success'] },
      ],
      kanjiLinks: [
        { character: '成', meaning: ['menjadi; capai', 'become; accomplish'] },
        { character: '功', meaning: ['jasa; hasil', 'achievement; merit'] },
      ],
    },
    examples: [
      {
        context: ['Acara budaya', 'Cultural festival'],
        ja: 'みんなで力[ちから]を合[あ]わせたおかげで、文化祭[ぶんかさい]は大[だい]成功[せいこう]でした。',
        translation: ['Berkat kerja sama semua orang, festival budaya berjalan sukses besar.', 'Thanks to everyone working together, the cultural festival was a huge success.'],
      },
      {
        context: ['Diet sehat', 'Healthy diet'],
        ja: '毎日[まいにち]運動[うんどう]を続[つづ]けて、半年[はんとし]でダイエットに成功[せいこう]しました。',
        translation: ['Dengan rutin berolahraga setiap hari, saya berhasil diet dalam setengah tahun.', 'By exercising every day, I succeeded in my diet within six months.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 成功[せいこう].', 'Choose the correct reading for 成功[せいこう].'],
        '成功[せいこう]',
        [
          ['せいこう', 'せいこう'],
          ['せいごう', 'せいごう'],
          ['しょうこう', 'しょうこう'],
          ['せいこ', 'せいこ'],
        ],
        0,
        [
          ['Benar! 成功 dibaca せいこう.', 'Correct! 成功 is read せいこう.'],
          ['せいごう adalah 整合 (keselarasan).', 'せいごう is 整合 (consistency).'],
          ['成 dibaca せい di sini.', '成 is read せい here.'],
          ['功 memakai vokal panjang こう.', '功 has a long vowel こう.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Setelah berlatih keras, proyek peluncuran aplikasi akhirnya berjalan sukses. Lengkapi kalimatnya.', 'After hard work, the app launch finally succeeded. Complete the sentence.'],
        '何度[なんど]もテストを繰[く]り返[かえ]した末[すえ]、新[あたら]しいシステムの開発[かいはつ]に（　）しました。',
        [
          ['成功[せいこう]', '成功[せいこう]'],
          ['後悔[こうかい]', '後悔[こうかい]'],
          ['故障[こしょう]', '故障[こしょう]'],
          ['不運[ふうん]', '不運[ふうん]'],
        ],
        0,
        [
          ['Tepat! 開発に成功する berarti berhasil dalam pengembangan.', 'Spot on! 開発に成功する means to succeed in developing something.'],
          ['後悔 berarti penyesalan.', '後悔 means regret.'],
          ['故障 berarti kerusakan mesin.', '故障 means malfunction.'],
          ['不運 berarti nasib buruk.', '不運 means bad luck.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V250',
    meaning: ['sempat; tepat waktu (tidak terlambat)', 'to be in time (for); to make it'],
    usage: [
      'Menyatakan berhasil tiba atau menyelesaikan sesuatu sebelum tenggat/jadwal (電車に間に合う = sempat naik kereta, 締め切りに間に合う = sempat sebelum tenggat). Target waktu/acara memakai partikel に.',
      'Expresses arriving or finishing before a deadline or departure (電車に間に合う = make the train, 締め切りに間に合う = meet the deadline). Takes particle に.',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'intransitive',
      collocations: [
        { ja: '終電[しゅうでん]に間[ま]に合[あ]う', translation: ['sempat mengejar kereta terakhir', 'to make the last train'] },
        { ja: '締[し]め切[き]りに間[ま]に合[あ]わない', translation: ['tidak sempat sebelum tenggat', 'to miss the deadline'] },
      ],
      trap: {
        wrong: ['飛行機[ひこうき]を間[ま]に合[あ]いました', '飛行機[ひこうき]を間[ま]に合[あ]いました'],
        right: ['飛行機[ひこうき]に間[ま]に合[あ]いました', '飛行機[ひこうき]に間[ま]に合[あ]いました'],
        note: [
          '間[ま]に合[あ]う selalu menandai kereta, janji, atau tenggat dengan partikel に (bukan を).',
          '間[ま]に合[あ]う always marks the train, appointment, or deadline with に (never を).',
        ],
      },
      kanjiLinks: [
        { character: '間', meaning: ['jarak waktu', 'interval; time'] },
        { character: '合', meaning: ['cocok; pas', 'fit; meet'] },
      ],
    },
    examples: [
      {
        context: ['Mengejar kereta', 'Catching a train'],
        ja: '今[いま]すぐ家[いえ]を出[で]れば、八時[はちじ]の急行[きゅうこう]電車[でんしゃ]に間[ま]に合[あ]いますよ。',
        translation: ['Kalau berangkat dari rumah sekarang juga, kamu akan sempat naik kereta ekspres jam delapan.', 'If you leave home right now, you will make the 8:00 express train.'],
      },
      {
        context: ['Menyerahkan laporan', 'Submitting a report'],
        ja: 'ギリギリでしたが、なんとか提出[ていしゅつ]期限[きげん]に間[ま]に合[あ]って安心[あんしん]しました。',
        translation: ['Meski mepet sekali, untungnya sempat sebelum tenggat pengumpulan sehingga saya lega.', 'It was down to the wire, but I somehow made the submission deadline and felt relieved.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 間[ま]に合[あ]う.', 'Choose the correct reading for 間[ま]に合[あ]う.'],
        '間[ま]に合[あ]う',
        [
          ['まにあう', 'まにあう'],
          ['あいだにあう', 'あいだにあう'],
          ['かんにあう', 'かんにあう'],
          ['まにあえる', 'まにあえる'],
        ],
        0,
        [
          ['Benar! 間に合う dibaca まにあう.', 'Correct! 間に合う is read まにあう.'],
          ['間 dibaca ま dalam ungkapan 間に合う.', '間 is read ま in 間に合う.'],
          ['Bukan かんにあう.', 'Not かんにあう.'],
          ['Bentuk kamusnya adalah まにあう (verba Gol. 1).', 'The dictionary form is まにあう (Group 1).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda berlari ke stasiun agar tidak ketinggalan kereta terakhir. Lengkapi kalimatnya.', 'You sprint to the station to catch the last train. Complete the sentence.'],
        '駅[えき]まで走[はし]ったら、なんとか終電[しゅうでん]に（　）。',
        [
          ['間[ま]に合[あ]いました', '間[ま]に合[あ]いました'],
          ['諦[あきら]めました', '諦[あきら]めました'],
          ['落[お]としました', '落[お]としました'],
          ['拾[ひろ]いました', '拾[ひろ]いました'],
        ],
        0,
        [
          ['Tepat! 終電に間に合いました berarti sempat mengejar kereta terakhir.', 'Spot on! 終電に間に合いました means I made the last train.'],
          ['諦めました berarti menyerah.', '諦めました means gave up.'],
          ['落としました berarti menjatuhkan.', '落としました means dropped.'],
          ['拾いました berarti memungut.', '拾いました means picked up.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V251',
    meaning: ['terlambat; tertinggal', 'to be late; to be delayed; to fall behind'],
    usage: [
      'Menyatakan terlambat dari waktu yang ditetapkan (会議に遅れる = terlambat rapat, 電車が十分遅れる = kereta terlambat 10 menit). Acara/jadwal yang dituju memakai partikel に.',
      'Expresses being late for an event or delayed in transit (会議に遅れる = late for a meeting, 電車が十分遅れる = train is 10 minutes late). Takes に for the missed event.',
    ],
    guide: {
      pos: 'verb-2',
      transitivity: 'intransitive',
      collocations: [
        { ja: '約束[やくそく]に遅[おく]れる', translation: ['terlambat menepati janji', 'to be late for an appointment'] },
        { ja: '電車[でんしゃ]が十分[じゅっぷん]遅[おく]れる', translation: ['kereta terlambat sepuluh menit', 'the train is ten minutes delayed'] },
      ],
      trap: {
        wrong: ['授業[じゅぎょう]を遅[おく]れました', '授業[じゅぎょう]を遅[おく]れました'],
        right: ['授業[じゅぎょう]に遅[おく]れました', '授業[じゅぎょう]に遅[おく]れました'],
        note: [
          'Sama seperti 間[ま]に合[あ]う, verba 遅[おく]れる adalah intransitif dan menandai kelas, rapat, atau kereta yang terlewat dengan partikel に (bukan を).',
          'Like 間[ま]に合[あ]う, 遅[おく]れる is intransitive and marks the missed class, meeting, or train with に (never を).',
        ],
      },
      kanjiLinks: [{ character: '遅', meaning: ['lambat; telat', 'late; slow'] }],
    },
    examples: [
      {
        context: ['Mengabari teman', 'Texting a friend'],
        ja: '道[みち]が込[こ]んでいるので、約束[やくそく]の時間[じかん]に十五分[じゅうごふん]ほど遅[おく]れそうです。',
        translation: ['Karena jalan macet, sepertinya saya akan terlambat sekitar lima belas menit dari jam janji.', 'Traffic is heavy, so I will probably be about fifteen minutes late for our meeting time.'],
      },
      {
        context: ['Pengumuman kereta', 'Train announcement'],
        ja: '大雨[おおあめ]の影響[えいきょう]で、新幹線[しんかんせん]が二十分[にじゅっぷん]遅[おく]れて到着[とうちゃく]しました。',
        translation: ['Karena pengaruh hujan deras, Shinkansen tiba terlambat dua puluh menit.', 'Due to heavy rain, the Shinkansen arrived twenty minutes late.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 遅[おく]れる.', 'Choose the correct reading for 遅[おく]れる.'],
        '遅[おく]れる',
        [
          ['おくれる', 'おくれる'],
          ['おそくれる', 'おそくれる'],
          ['ちれる', 'ちれる'],
          ['おくられる', 'おくられる'],
        ],
        0,
        [
          ['Benar! 遅れる dibaca おくれる (verba Gol. 2).', 'Correct! 遅れる is read おくれる (Group 2 verb).'],
          ['おそい adalah kata sifatnya (遅い = lambat), tetapi verbanya おくれる.', 'おそい is the adjective (遅い), while the verb is おくれる.'],
          ['ち adalah bacaan on-yomi (seperti 遅刻 ちこく).', 'ち is the on-yomi (as in 遅刻).'],
          ['おくられる adalah bentuk pasif dari 送る (dikirim).', 'おくられる is the passive of 送る (to be sent).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Jika Anda bangun kesiangan, Anda akan terlambat masuk kelas. Lengkapi kalimatnya.', 'If you oversleep, you will be late for class. Complete the sentence.'],
        '寝坊[ねぼう]してしまい、一時間目[いちじかんめ]の授業[じゅぎょう]に（　）しまいました。',
        [
          ['遅[おく]れて', '遅[おく]れて'],
          ['間[ま]に合[あ]って', '間[ま]に合[あ]って'],
          ['見[み]つかって', '見[み]つかって'],
          ['落[お]ちて', '落[お]ちて'],
        ],
        0,
        [
          ['Tepat! 授業に遅れてしまいました berarti jadi terlambat masuk kelas.', 'Spot on! 授業に遅れてしまいました means ended up late for class.'],
          ['間に合って berarti sempat tepat waktu.', '間に合って means made it in time.'],
          ['見つかって berarti ditemukan.', '見つかって means was found.'],
          ['落ちて berarti jatuh.', '落ちて means fell.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V252',
    meaning: ['kesulitan; masalah yang merepotkan', 'difficulty; trouble; worry'],
    usage: [
      'Menyatakan permasalahan atau hal yang sedang menyulitkan seseorang dalam kehidupan sehari-hari atau pekerjaan (困りごとを相談する = mengonsultasikan kesulitan). Lebih hangat dan ramah daripada 問題.',
      'Refers to everyday troubles, snags, or difficulties someone needs help with (困りごとを相談する = talk over a trouble). Warmer and more empathetic than 問題.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '困[こま]りごとを相談[そうだん]する', translation: ['mengonsultasikan masalah yang dihadapi', 'to consult someone about a difficulty'] },
        { ja: '日常[にちじょう]の困[こま]りごと', translation: ['kesulitan sehari-hari', 'everyday troubles'] },
      ],
      kanjiLinks: [{ character: '困', meaning: ['kesulitan; bingung', 'be in trouble'] }],
    },
    examples: [
      {
        context: ['Layanan kampus', 'Campus support'],
        ja: '日本[にほん]での生活[せいかつ]に困[こま]りごとがあれば、いつでも国際[こくさい]センターへ相談[そうだん]に来[き]てください。',
        translation: ['Jika ada kesulitan dalam kehidupan di Jepang, kapan saja silakan datang berkonsultasi ke pusat internasional.', 'If you run into any troubles living in Japan, please come consult the international center anytime.'],
      },
      {
        context: ['Di lingkungan kerja', 'At the workplace'],
        ja: 'チーム内[ない]で困[こま]りごとを早[はや]めに共有[きょうゆう]すれば、大[おお]きなトラブルを防[ふせ]げます。',
        translation: ['Kalau kesulitan dibagikan lebih awal di dalam tim, masalah besar bisa dicegah.', 'If we share difficulties early within the team, we can prevent major issues.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 困[こま]りごと.', 'Choose the correct reading for 困[こま]りごと.'],
        '困[こま]りごと',
        [
          ['こまりごと', 'こまりごと'],
          ['こまりこと', 'こまりこと'],
          ['こんりごと', 'こんりごと'],
          ['くまりごと', 'くまりごと'],
        ],
        0,
        [
          ['Benar! 困りごと dibaca こまりごと (事 mengalami rendaku menjadi ごと).', 'Correct! 困りごと is read こまりごと (事 voices to ごと).'],
          ['ごと memakai tenten setelah kata kerja bentuk ます (困り + ごと).', 'ごと is voiced after the verb stem (困り + ごと).'],
          ['困 memakai kun-yomi こま (dari 困る).', '困 uses the kun reading こま (from 困る).'],
          ['Bukan くまりごと.', 'Not くまりごと.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Pemerintah kota membuka loket khusus bagi warga asing untuk menyampaikan kendala sehari-hari. Lengkapi kalimatnya.', 'City hall opens a desk where foreign residents can bring everyday troubles. Complete the sentence.'],
        '市役所[しやくしょ]に、住民[じゅうみん]の生活[せいかつ]の（　）を聞[き]く相談[そうだん]窓口[まどぐち]ができました。',
        [
          ['困[こま]りごと', '困[こま]りごと'],
          ['成功[せいこう]', '成功[せいこう]'],
          ['確信[かくしん]', '確信[かくしん]'],
          ['予想[よそう]', '予想[よそう]'],
        ],
        0,
        [
          ['Tepat! 生活の困りごと berarti kesulitan/kendala dalam hidup sehari-hari.', 'Spot on! 生活の困りごと means everyday living troubles.'],
          ['成功 berarti keberhasilan.', '成功 means success.'],
          ['確信 berarti keyakinan kuat.', '確信 means conviction.'],
          ['予想 berarti perkiraan.', '予想 means prediction.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V253',
    meaning: ['tugas kuliah/sekolah; tantangan / isu yang perlu dipecahkan', 'assignment; task; challenge/issue to solve'],
    usage: [
      'Memiliki dua arti penting di N4: (1) tugas/PR akademis di kampus atau kelas (レポートの課題を提出する), dan (2) tantangan/isu strategis yang harus diselesaikan (今後の課題 = tantangan ke depan).',
      'Has two key meanings at N4: (1) a school or university assignment (課題を提出する), and (2) a problem or challenge to overcome (今後の課題 = issues going forward).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '課題[かだい]を提出[ていしゅつ]する', translation: ['mengumpulkan tugas', 'to submit an assignment'] },
        { ja: '今後[こんご]の課題[かだい]', translation: ['tantangan/PR ke depannya', 'issues/challenges going forward'] },
      ],
      kanjiLinks: [
        { character: '課', meaning: ['pelajaran; beban tugas', 'lesson; section'] },
        { character: '題', meaning: ['topik; soal', 'topic; title'] },
      ],
    },
    examples: [
      {
        context: ['Kehidupan kampus', 'University life'],
        ja: '今週[こんしゅう]中[じゅう]に日本語[にほんご]のクラスの長[なが]い課題[かだい]を終[お]わらせなければなりません。',
        translation: ['Dalam minggu ini saya harus menyelesaikan tugas panjang dari kelas bahasa Jepang.', 'I have to finish a long assignment for my Japanese class sometime this week.'],
      },
      {
        context: ['Evaluasi proyek', 'Project review'],
        ja: 'コストをどうやって下[さ]げるかが、次[つぎ]のプロジェクトの大[おお]きな課題[かだい]です。',
        translation: ['Bagaimana cara menekan biaya menjadi tantangan besar untuk proyek berikutnya.', 'How to reduce costs is a major challenge for the next project.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 課題[かだい].', 'Choose the correct reading for 課題[かだい].'],
        '課題[かだい]',
        [
          ['かだい', 'かだい'],
          ['がだい', 'がだい'],
          ['かたい', 'かたい'],
          ['わだい', 'わだい'],
        ],
        0,
        [
          ['Benar! 課題 dibaca かだい.', 'Correct! 課題 is read かだい.'],
          ['課 dibaca か tanpa tenten.', '課 is unvoiced か.'],
          ['題 dibaca だい (bersuara), bukan たい.', '題 is voiced だい, not たい.'],
          ['わだい adalah 話題 (topik pembicaraan).', 'わだい is 話題 (topic of conversation).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda belum menyelesaikan tugas esai kuliah yang tenggatnya besok malam. Lengkapi kalimatnya.', 'You have not finished a college essay assignment due tomorrow night. Complete the sentence.'],
        '明日[あした]までにオンラインで（　）を提出[ていしゅつ]しないと、単位[たんい]が取[と]れません。',
        [
          ['課題[かだい]', '課題[かだい]'],
          ['事故[じこ]', '事故[じこ]'],
          ['故障[こしょう]', '故障[こしょう]'],
          ['不運[ふうん]', '不運[ふうん]'],
        ],
        0,
        [
          ['Tepat! 課題を提出する berarti mengumpulkan tugas.', 'Spot on! 課題を提出する means to submit an assignment.'],
          ['事故 berarti kecelakaan.', '事故 means accident.'],
          ['故障 berarti kerusakan mesin.', '故障 means breakdown.'],
          ['不運 berarti kesialan.', '不運 means bad luck.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V254',
    meaning: ['penyelesaian; memecahkan masalah', 'solution; resolution; to solve'],
    usage: [
      'Menyatakan tuntasnya suatu masalah, konflik, keraguan, atau kendala (問題が解決する = masalah terpecahkan, 解決策を探す = mencari solusi). Dapat menjadi verba する (baik intransitif maupun transitif).',
      'Expresses resolving a problem, dispute, or doubt (問題が解決する = the problem gets resolved, 問題を解決する = solve a problem). Works as both intransitive and transitive する verb.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '問題[もんだい]を解決[かいけつ]する', translation: ['memecahkan masalah', 'to solve a problem'] },
        { ja: '解決[かいけつ]方法[ほうほう]を見[み]つける', translation: ['menemukan cara penyelesaian', 'to find a solution'] },
      ],
      kanjiLinks: [
        { character: '解', meaning: ['urai; pecahkan', 'untie; solve'] },
        { character: '決', meaning: ['putuskan', 'decide; settle'] },
      ],
    },
    examples: [
      {
        context: ['Kerja tim', 'Teamwork'],
        ja: 'みんなで話[はな]し合[あ]った結果[けっか]、ようやく長[なが]い間[あいだ]の課題[かだい]が解決[かいけつ]しました。',
        translation: ['Hasil dari berdiskusi bersama, akhirnya masalah yang berlangsung lama itu terpecahkan.', 'As a result of talking it through together, the longstanding issue was finally resolved.'],
      },
      {
        context: ['Bantuan teknis', 'Tech support'],
        ja: 'パソコンを再起動[さいきどう]してみたら、エラーがすぐ解決[かいけつ]しました。',
        translation: ['Begitu saya coba restart komputer, error-nya langsung beres.', 'When I tried restarting the computer, the error was resolved right away.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 解決[かいけつ].', 'Choose the correct reading for 解決[かいけつ].'],
        '解決[かいけつ]',
        [
          ['かいけつ', 'かいけつ'],
          ['かいげつ', 'かいげつ'],
          ['がいけつ', 'がいけつ'],
          ['とけつ', 'とけつ'],
        ],
        0,
        [
          ['Benar! 解決 dibaca かいけつ.', 'Correct! 解決 is read かいけつ.'],
          ['決 dibaca けつ tanpa tenten.', '決 is unvoiced けつ.'],
          ['解 dibaca かい tanpa tenten.', '解 is unvoiced かい.'],
          ['Memakai bacaan on-yomi かいけつ.', 'Uses on-yomi かいけつ.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Walaupun terlihat rumit, jika kita selesaikan satu per satu, masalah ini pasti beres. Lengkapi kalimatnya.', 'Even though it looks complicated, taking it step by step will resolve the problem. Complete the sentence.'],
        '一人[ひとり]で悩[なや]まずに相談[そうだん]すれば、きっとよい（　）方法[ほうほう]が見[み]つかりますよ。',
        [
          ['解決[かいけつ]', '解決[かいけつ]'],
          ['失敗[しっぱい]', '失敗[しっぱい]'],
          ['後悔[こうかい]', '後悔[こうかい]'],
          ['心配[しんぱい]', '心配[しんぱい]'],
        ],
        0,
        [
          ['Tepat! 解決方法 berarti cara penyelesaian / solusi.', 'Spot on! 解決方法 means a method of resolution / solution.'],
          ['失敗 berarti kegagalan.', '失敗 means failure.'],
          ['後悔 berarti penyesalan.', '後悔 means regret.'],
          ['心配 berarti kekhawatiran.', '心配 means worry.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V255',
    meaning: ['nasihat; saran (agak formal)', 'advice; counsel; to advise'],
    usage: [
      'Menyatakan saran atau masukan yang membantu dari senior, guru, atau ahli (先輩の助言 = nasihat senior, 助言を求める = meminta saran). Lebih formal/tertulis daripada アドバイス. Dapat menjadi verba する.',
      'Helpful guidance or advice from a mentor, teacher, or specialist (先輩の助言 = a senior’s advice, 助言を求める = seek advice). More formal/written than アドバイス. Works as a する verb.',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: '助言[じょげん]を求[もと]める', translation: ['meminta saran/nasihat', 'to seek advice'] },
        { ja: '適切[てきせつ]な助言[じょげん]', translation: ['nasihat yang tepat sasaran', 'sound / helpful advice'] },
      ],
      kanjiLinks: [
        { character: '助', meaning: ['bantu', 'help'] },
        { character: '言', meaning: ['kata; ucap', 'word; say'] },
      ],
    },
    examples: [
      {
        context: ['Bimbingan skripsi', 'Thesis mentoring'],
        ja: '先生[せんせい]の適切[てきせつ]な助言[じょげん]のおかげで、発表[はっぴょう]の構成[こうせい]がずっと分[わ]かりやすくなりました。',
        translation: ['Berkat nasihat tepat dari dosen, struktur presentasi saya menjadi jauh lebih mudah dipahami.', 'Thanks to my professor’s spot-on advice, my presentation structure became much clearer.'],
      },
      {
        context: ['Pengambilan keputusan', 'Making a decision'],
        ja: '進路[しんろ]に迷[まよ]った時[とき]は、経験[けいけん]豊富[ほうふ]な先輩[せんぱい]に助言[じょげん]を求[もと]めています。',
        translation: ['Saat bimbang soal pilihan karier, saya meminta nasihat kepada senior yang berpengalaman.', 'When unsure about my career path, I seek advice from experienced seniors.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 助言[じょげん].', 'Choose the correct reading for 助言[じょげん].'],
        '助言[じょげん]',
        [
          ['じょげん', 'じょげん'],
          ['じょごん', 'じょごん'],
          ['たすげん', 'たすげん'],
          ['しょげん', 'しょげん'],
        ],
        0,
        [
          ['Benar! 助言 dibaca じょげん.', 'Correct! 助言 is read じょげん.'],
          ['言 dibaca げん dalam 助言 (seperti 発言・予言).', '言 is read げん in 助言 (like 発言, 予言).'],
          ['Memakai on-yomi じょ, bukan kun-yomi たす.', 'Uses on-yomi じょ, not たす.'],
          ['助 dibaca じょ (bersuara), bukan しょ.', '助 is voiced じょ, not しょ.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda mendengarkan nasihat berharga dari pelatih sebelum bertanding. Lengkapi kalimatnya.', 'You listen to valuable advice from your coach before the match. Complete the sentence.'],
        'コーチの（　）を参考[さんこう]にして、練習[れんしゅう]メニューを見直[みなお]しました。',
        [
          ['助言[じょげん]', '助言[じょげん]'],
          ['故障[こしょう]', '故障[こしょう]'],
          ['後悔[こうかい]', '後悔[こうかい]'],
          ['原因[げんいん]', '原因[げんいん]'],
        ],
        0,
        [
          ['Tepat! コーチの助言を参考にする berarti menjadikan nasihat pelatih sebagai acuan.', 'Spot on! コーチの助言を参考にする means taking the coach’s advice as a reference.'],
          ['故障 berarti kerusakan mesin.', '故障 means malfunction.'],
          ['後悔 berarti penyesalan.', '後悔 means regret.'],
          ['原因 berarti penyebab.', '原因 means cause.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V256',
    meaning: ['keyakinan kuat; yakin pasti', 'conviction; certainty; to be convinced'],
    usage: [
      'Menyatakan rasa yakin yang sangat kuat dan tanpa keraguan atas suatu fakta atau hasil yang akan datang (成功を確信する = yakin pasti berhasil, 確信が持てる = merasa yakin penuh). Dapat menjadi verba する.',
      'Expresses firm certainty without doubt about a fact or future outcome (成功を確信する = be convinced of success, 確信が持てる = feel certain). Works as a する verb.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '成功[せいこう]を確信[かくしん]する', translation: ['yakin pasti berhasil', 'to be convinced of success'] },
        { ja: '確信[かくしん]を持[も]つ', translation: ['memiliki keyakinan penuh', 'to hold firm conviction'] },
      ],
      kanjiLinks: [
        { character: '確', meaning: ['pasti', 'certain'] },
        { character: '信', meaning: ['percaya', 'believe; trust'] },
      ],
    },
    examples: [
      {
        context: ['Persiapan ujian', 'Exam preparation'],
        ja: 'これだけ毎日[まいにち]練習[れんしゅう]したのだから、きっと合格[ごうかく]できると確信[かくしん]しています。',
        translation: ['Karena sudah berlatih setiap hari sebanyak ini, saya yakin pasti bisa lulus.', 'Having practiced this much every day, I am convinced I will pass.'],
      },
      {
        context: ['Mengecek jawaban', 'Checking an answer'],
        ja: 'まだ確信[かくしん]が持[も]てないので、もう少[すこ]しデータを確認[かくにん]させてください。',
        translation: ['Karena saya belum bisa yakin seratus persen, izinkan saya memeriksa datanya sedikit lagi.', 'I am not completely sure yet, so please let me double-check the data a little longer.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 確信[かくしん].', 'Choose the correct reading for 確信[かくしん].'],
        '確信[かくしん]',
        [
          ['かくしん', 'かくしん'],
          ['たかしん', 'たかしん'],
          ['かくじん', 'かくじん'],
          ['がくしん', 'がくしん'],
        ],
        0,
        [
          ['Benar! 確信 dibaca かくしん.', 'Correct! 確信 is read かくしん.'],
          ['確 memakai on-yomi かく (seperti 確認 かくにん).', '確 uses on-yomi かく (as in 確認).'],
          ['信 dibaca しん tanpa tenten.', '信 is unvoiced しん.'],
          ['確 dibaca かく tanpa tenten.', '確 is unvoiced かく.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Setelah melihat demo produknya, Anda yakin betul produk ini akan diminati pasar. Lengkapi kalimatnya.', 'After seeing the product demo, you are firmly convinced it will be a hit. Complete the sentence.'],
        '試作品[しさくひん]を使[つか]ってみて、このアプリは必[かなら]ずヒットすると（　）しました。',
        [
          ['確信[かくしん]', '確信[かくしん]'],
          ['反省[はんせい]', '反省[はんせい]'],
          ['失敗[しっぱい]', '失敗[しっぱい]'],
          ['心配[しんぱい]', '心配[しんぱい]'],
        ],
        0,
        [
          ['Tepat! 必ずヒットすると確信する berarti yakin pasti akan sukses besar.', 'Spot on! 必ずヒットすると確信する means convinced it will definitely be a hit.'],
          ['反省 berarti introspeksi diri.', '反省 means self-reflection.'],
          ['失敗 berarti kegagalan.', '失敗 means failure.'],
          ['心配 berarti kekhawatiran.', '心配 means worry.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V257',
    meaning: ['alasan', 'reason; grounds'],
    usage: [
      'Menyatakan alasan di balik keputusan, tindakan, atau pendapat seseorang (遅刻の理由 = alasan terlambat, 理由を説明する = menjelaskan alasan).',
      'Refers to the reason or rationale behind a person’s choice, action, or opinion (遅刻の理由 = reason for being late, 理由を説明する = explain the reason).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '理由[りゆう]を説明[せつめい]する', translation: ['menjelaskan alasannya', 'to explain the reason'] },
        { ja: '特[とく]に理由[りゆう]はない', translation: ['tidak ada alasan khusus', 'no particular reason'] },
      ],
      nuance: [
        {
          compareTerm: '原因',
          compareReading: 'げんいん',
          diff: [
            '理由[りゆう] menekankan alasan/pertimbangan sadar manusia (mengapa memilih/bertindak), sedangkan 原因[げんいん] menekankan penyebab objektif suatu kejadian, penyakit, kecelakaan, atau kerusakan.',
            '理由[りゆう] focuses on human rationale or justification for a choice/action, whereas 原因[げんいん] is the objective root cause of an accident, illness, or malfunction.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '理', meaning: ['logika; prinsip', 'reason; logic'] },
        { character: '由', meaning: ['asal-usul', 'wherefore; origin'] },
      ],
    },
    examples: [
      {
        context: ['Wawancara kerja', 'Job interview'],
        ja: '面接[めんせつ]で、日本[にほん]で働[はたら]きたい理由[りゆう]を自分[じぶん]の言葉[ことば]で伝[つた]えました。',
        translation: ['Dalam wawancara, saya menyampaikan alasan ingin bekerja di Jepang dengan kata-kata sendiri.', 'In the interview, I explained my reasons for wanting to work in Japan in my own words.'],
      },
      {
        context: ['Membatalkan janji', 'Canceling plans'],
        ja: 'どうしても行[い]けない場合[ばあい]は、早[はや]めに理由[りゆう]を伝[つた]えて謝[あやま]るべきです。',
        translation: ['Jika benar-benar tidak bisa hadir, sebaiknya segera sampaikan alasannya dan minta maaf.', 'If you really cannot attend, you should explain your reason early and apologize.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 理由[りゆう].', 'Choose the correct reading for 理由[りゆう].'],
        '理由[りゆう]',
        [
          ['りゆう', 'りゆう'],
          ['りゆ', 'りゆ'],
          ['りよう', 'りよう'],
          ['じゆう', 'じゆう'],
        ],
        0,
        [
          ['Benar! 理由 dibaca りゆう (vokal panjang ゆう).', 'Correct! 理由 is read りゆう (long ゆう).'],
          ['由 memakai vokal panjang ゆう, bukan ゆ.', '由 has a long vowel ゆう, not ゆ.'],
          ['りよう adalah 利用 (pemakaian/pemanfaatan).', 'りよう is 利用 (usage/utilization).'],
          ['じゆう adalah 自由 (kebebasan).', 'じゆう is 自由 (freedom).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Guru bertanya mengapa Anda memilih jurusan arsitektur. Lengkapi kalimatnya.', 'Your teacher asks why you chose to major in architecture. Complete the sentence.'],
        '建築[けんちく]を学[まな]ぼうと決[き]めた（　）を教[おし]えていただけますか。',
        [
          ['理由[りゆう]', '理由[りゆう]'],
          ['故障[こしょう]', '故障[こしょう]'],
          ['事故[じこ]', '事故[じこ]'],
          ['不運[ふうん]', '不運[ふうん]'],
        ],
        0,
        [
          ['Tepat! 決めた理由 berarti alasan di balik keputusan seseorang.', 'Spot on! 決めた理由 means the reason for deciding something.'],
          ['故障 berarti kerusakan mesin.', '故障 means malfunction.'],
          ['事故 berarti kecelakaan.', '事故 means accident.'],
          ['不運 berarti kesialan.', '不運 means bad luck.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V258',
    meaning: ['penyebab; biang keladi', 'cause; root cause'],
    usage: [
      'Menyatakan faktor pemicu terjadinya suatu masalah, kecelakaan, penyakit, kerusakan, atau kegagalan (事故の原因 = penyebab kecelakaan, 原因を調べる = menyelidiki penyebabnya).',
      'Indicates the root cause behind an accident, illness, breakdown, or failure (事故の原因 = cause of the accident, 原因を調べる = investigate the cause).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '原因[げんいん]を調[しら]べる', translation: ['menyelidiki penyebabnya', 'to investigate the cause'] },
        { ja: '事故[じこ]の原因[げんいん]', translation: ['penyebab kecelakaan', 'the cause of an accident'] },
      ],
      kanjiLinks: [
        { character: '原', meaning: ['sumber; asal', 'origin; source'] },
        { character: '因', meaning: ['faktor sebab', 'cause; factor'] },
      ],
    },
    examples: [
      {
        context: ['Kerusakan alat', 'Device trouble'],
        ja: 'エアコンが動[うご]かなくなった原因[げんいん]を業者[ぎょうしゃ]に見[み]てもらいました。',
        translation: ['Saya meminta teknisi memeriksa penyebab AC tidak mau menyala.', 'I had a technician check the cause of why the air conditioner stopped working.'],
      },
      {
        context: ['Kesehatan', 'Health'],
        ja: '最近[さいきん]の頭痛[ずつう]は、睡眠[すいみん]不足[ぶそく]が原因[げんいん]かもしれません。',
        translation: ['Sakit kepala saya belakangan ini mungkin penyebabnya kurang tidur.', 'My recent headaches might be caused by a lack of sleep.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 原因[げんいん].', 'Choose the correct reading for 原因[げんいん].'],
        '原因[げんいん]',
        [
          ['げんいん', 'げんいん'],
          ['けんいん', 'けんいん'],
          ['げんえん', 'げんえん'],
          ['はらいん', 'はらいん'],
        ],
        0,
        [
          ['Benar! 原因 dibaca げんいん.', 'Correct! 原因 is read げんいん.'],
          ['原 dibaca げん (bersuara), bukan けん.', '原 is voiced げん, not けん.'],
          ['因 dibaca いん, bukan えん.', '因 is read いん, not えん.'],
          ['Memakai on-yomi げん, bukan はら.', 'Uses on-yomi げん, not はら.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Polisi sedang menyelidiki apa yang memicu terjadinya kecelakaan lalu lintas tersebut. Lengkapi kalimatnya.', 'Police are investigating what triggered the traffic accident. Complete the sentence.'],
        '警察[けいさつ]は現在[げんざい]、その交通[こうつう]事故[じこ]の（　）を詳[くわ]しく調[しら]べています。',
        [
          ['原因[げんいん]', '原因[げんいん]'],
          ['助言[じょげん]', '助言[じょげん]'],
          ['安心[あんしん]', '安心[あんしん]'],
          ['無理[むり]', '無理[むり]'],
        ],
        0,
        [
          ['Tepat! 交通事故の原因 berarti penyebab kecelakaan lalu lintas.', 'Spot on! 交通事故の原因 means the cause of the traffic accident.'],
          ['助言 berarti nasihat.', '助言 means advice.'],
          ['安心 berarti rasa lega.', '安心 means relief.'],
          ['無理 berarti mustahil/memaksakan.', '無理 means impossible/overdoing it.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V259',
    meaning: ['hasil; akibat; dampak', 'result; outcome; consequence'],
    usage: [
      'Menyatakan keluaran dari ujian, pemeriksaan kesehatan, eksperimen, atau suatu upaya (試験の結果 = hasil ujian, 話し合った結果 = hasil dari berdiskusi). Berpasangan erat dengan 原因.',
      'Expresses the outcome of an exam, medical checkup, experiment, or effort (試験の結果 = exam results, 話し合った結果 = after discussing). Closely paired with 原因.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '試験[しけん]の結果[けっか]', translation: ['hasil ujian', 'exam results'] },
        { ja: '調査[ちょうさ]の結果[けっか]', translation: ['hasil survei/penelitian', 'survey findings'] },
      ],
      kanjiLinks: [
        { character: '結', meaning: ['ikat; simpul', 'tie; conclude'] },
        { character: '果', meaning: ['buah; hasil', 'fruit; outcome'] },
      ],
    },
    examples: [
      {
        context: ['Pengumuman ujian', 'Exam announcement'],
        ja: 'ＪＬＰＴの結果[けっか]は来月[らいげつ]の初[はじ]めにインターネットで発表[はっぴょう]されます。',
        translation: ['Hasil JLPT akan diumumkan di internet pada awal bulan depan.', 'JLPT results will be posted online early next month.'],
      },
      {
        context: ['Pemeriksaan kesehatan', 'Medical checkup'],
        ja: '健康[けんこう]診断[しんだん]の結果[けっか]はすべて問題[もんだい]なく、ほっとしました。',
        translation: ['Hasil pemeriksaan kesehatan semuanya tidak ada masalah, sehingga saya lega.', 'All of my medical checkup results were fine, which was a relief.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 結果[けっか].', 'Choose the correct reading for 結果[けっか].'],
        '結果[けっか]',
        [
          ['けっか', 'けっか'],
          ['けつか', 'けつか'],
          ['けっが', 'けっが'],
          ['けいか', 'けいか'],
        ],
        0,
        [
          ['Benar! 結(けつ) + 果(か) mengalami asimilasi menjadi けっか.', 'Correct! 結(けつ) + 果(か) assimilates to けっか.'],
          ['つ menjadi konsonan ganda っ.', 'つ becomes double consonant っ.'],
          ['果 tetap か tanpa tenten.', '果 stays unvoiced か.'],
          ['けいか adalah 経過 (proses berlangsungnya waktu/perkembangan).', 'けいか is 経過 (progress/lapse of time).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Setelah berdiskusi selama dua jam, kami memutuskan menerima usulan tersebut. Lengkapi kalimatnya.', 'After two hours of discussion, we decided to adopt the proposal. Complete the sentence.'],
        'みんなで二時間[にじかん]話[はな]し合[あ]った（　）、Ａ案[あん]を採用[さいよう]することになりました。',
        [
          ['結果[けっか]', '結果[けっか]'],
          ['原因[げんいん]', '原因[げんいん]'],
          ['故障[こしょう]', '故障[こしょう]'],
          ['万一[まんいち]', '万一[まんいち]'],
        ],
        0,
        [
          ['Tepat! 話し合った結果 berarti “sebagai hasil dari berdiskusi”.', 'Spot on! 話し合った結果 means “as a result of discussing”.'],
          ['原因 berarti penyebab.', '原因 means cause.'],
          ['故障 berarti kerusakan mesin.', '故障 means malfunction.'],
          ['万一 berarti sekiranya (kejadian langka).', '万一 means in the unlikely event.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V260',
    meaning: ['kecelakaan; insiden', 'accident; incident'],
    usage: [
      'Menyatakan insiden tak terduga yang menimbulkan bahaya, kerusakan, atau cedera—terutama lalu lintas atau kerja (交通事故 = kecelakaan lalu lintas, 事故に遭う = mengalami kecelakaan).',
      'Refers to an unexpected mishap causing injury or damage, especially traffic or workplace accidents (交通事故 = traffic accident, 事故に遭う = get into an accident).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '交通[こうつう]事故[じこ]', translation: ['kecelakaan lalu lintas', 'traffic accident'] },
        { ja: '事故[じこ]を防[ふせ]ぐ', translation: ['mencegah kecelakaan', 'to prevent accidents'] },
      ],
      kanjiLinks: [
        { character: '事', meaning: ['peristiwa', 'matter; affair'] },
        { character: '故', meaning: ['alasan; insiden', 'circumstance; mishap'] },
      ],
    },
    examples: [
      {
        context: ['Info lalu lintas', 'Traffic report'],
        ja: '駅[えき]の前[まえ]の交差点[こうさてん]で事故[じこ]があり、バスが二十分[にじゅっぷん]ほど遅[おく]れています。',
        translation: ['Terjadi kecelakaan di persimpangan depan stasiun sehingga bus terlambat sekitar dua puluh menit.', 'There was an accident at the intersection in front of the station, delaying buses by about 20 minutes.'],
      },
      {
        context: ['Keselamatan bersepeda', 'Cycling safety'],
        ja: 'スマートフォンを見[み]ながら自転車[じてんしゃ]に乗[の]ると、大[おお]きな事故[じこ]につながります。',
        translation: ['Mengendarai sepeda sambil melihat ponsel dapat berujung pada kecelakaan besar.', 'Riding a bicycle while looking at your smartphone can lead to a serious accident.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 事故[じこ].', 'Choose the correct reading for 事故[じこ].'],
        '事故[じこ]',
        [
          ['じこ', 'じこ'],
          ['じご', 'じご'],
          ['しこ', 'しこ'],
          ['ことこ', 'ことこ'],
        ],
        0,
        [
          ['Benar! 事故 dibaca じこ (sama bunyi dengan 自己 = diri sendiri, bedakan dari kanji).', 'Correct! 事故 is read じこ (homophone of 自己 “self”—distinguish by kanji).'],
          ['故 dibaca こ tanpa tenten.', '故 is unvoiced こ.'],
          ['事 dibaca じ (bersuara), bukan し.', '事 is voiced じ, not し.'],
          ['Memakai on-yomi じこ.', 'Uses on-yomi じこ.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Agar tidak terjadi kecelakaan saat berkendara malam hari, istirahatlah bila mulai mengantuk. Lengkapi kalimatnya.', 'To avoid accidents while driving at night, rest when you get sleepy. Complete the sentence.'],
        '眠[ねむ]いまま運転[うんてん]を続[つづ]けると、（　）を起[お]こす危険[きけん]があります。',
        [
          ['事故[じこ]', '事故[じこ]'],
          ['助言[じょげん]', '助言[じょげん]'],
          ['解決[かいけつ]', '解決[かいけつ]'],
          ['成功[せいこう]', '成功[せいこう]'],
        ],
        0,
        [
          ['Tepat! 事故を起こす berarti menyebabkan/mengalami kecelakaan.', 'Spot on! 事故を起こす means to cause an accident.'],
          ['助言 berarti nasihat.', '助言 means advice.'],
          ['解決 berarti penyelesaian.', '解決 means resolution.'],
          ['成功 berarti keberhasilan.', '成功 means success.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V261',
    meaning: ['kerusakan (mesin/alat); mogok; rusak', 'malfunction; breakdown; out of order'],
    usage: [
      'Khusus untuk kerusakan fungsi mesin, perangkat elektronik, atau kendaraan (エレベーターが故障する = lift rusak, 故障中 = sedang dalam perbaikan/rusak). Untuk benda non-mesin yang pecah/patah, gunakan 壊れる.',
      'Specifically for mechanical or electronic breakdowns (エレベーターが故障する = elevator breaks down, 故障中 = out of order). For broken non-mechanical items, use 壊れる.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '故障[こしょう]中[ちゅう]', translation: ['sedang rusak / tidak beroperasi', 'out of order'] },
        { ja: 'パソコンが故障[こしょう]する', translation: ['komputernya rusak/error berat', 'the computer breaks down'] },
      ],
      kanjiLinks: [
        { character: '故', meaning: ['kendala; halangan', 'mishap'] },
        { character: '障', meaning: ['hambatan; gangguan', 'hindrance; fault'] },
      ],
    },
    examples: [
      {
        context: ['Di stasiun', 'At the station'],
        ja: '切符[きっぷ]の自動[じどう]販売機[はんばいき]が一台[いちだい]故障[こしょう]中[ちゅう]なので、隣[となり]の機械[きかい]を使[つか]ってください。',
        translation: ['Satu mesin penjual tiket otomatis sedang rusak, jadi silakan pakai mesin di sebelahnya.', 'One automatic ticket machine is out of order, so please use the one next to it.'],
      },
      {
        context: ['Di rumah', 'At home'],
        ja: '十年[じゅうねん]使[つか]っていた洗濯機[せんたくき]がついに故障[こしょう]してしまいました。',
        translation: ['Mesin cuci yang sudah dipakai sepuluh tahun akhirnya rusak juga.', 'The washing machine I had used for ten years finally broke down.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 故障[こしょう].', 'Choose the correct reading for 故障[こしょう].'],
        '故障[こしょう]',
        [
          ['こしょう', 'こしょう'],
          ['ごしょう', 'ごしょう'],
          ['こしょ', 'こしょ'],
          ['こうしょう', 'こうしょう'],
        ],
        0,
        [
          ['Benar! 故障 dibaca こしょう (sama bunyi dengan 胡椒 = merica!).', 'Correct! 故障 is read こしょう (homophone of 胡椒 “pepper”!).'],
          ['故 dibaca こ tanpa tenten.', '故 is unvoiced こ.'],
          ['障 memakai vokal panjang しょう.', '障 has a long vowel しょう.'],
          ['こうしょう adalah 交渉 (negosiasi).', 'こうしょう is 交渉 (negotiation).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Tertempel kertas pengumuman pada lift gedung bahwa lift sedang tidak bisa dipakai karena rusak. Lengkapi kalimatnya.', 'A notice is taped to the building elevator saying it is out of order. Complete the sentence.'],
        'エレベーターに「ただいま（　）中[ちゅう]」という貼[は]り紙[がみ]があったので、階段[かいだん]を使[つか]いました。',
        [
          ['故障[こしょう]', '故障[こしょう]'],
          ['成功[せいこう]', '成功[せいこう]'],
          ['安心[あんしん]', '安心[あんしん]'],
          ['課題[かだい]', '課題[かだい]'],
        ],
        0,
        [
          ['Tepat! 故障中 adalah papan tanda baku untuk “sedang rusak / out of order”.', 'Spot on! 故障中 is the standard Japanese sign for “out of order”.'],
          ['成功 berarti keberhasilan.', '成功 means success.'],
          ['安心 berarti rasa lega.', '安心 means relief.'],
          ['課題 berarti tugas/tantangan.', '課題 means task/challenge.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V262',
    meaning: ['menjatuhkan; tercecer/kehilangan (transitif)', 'to drop; to lose (transitive)'],
    usage: [
      'Verba transitif (memakai を) untuk menjatuhkan benda ke bawah atau menjatuhkan/menghilangkan barang di perjalanan tanpa sadar (財布を落とす = menjatuhkan/kehilangan dompet, スピードを落とす = menurunkan kecepatan). Pasangannya adalah 落ちる (intransitif).',
      'Transitive verb (takes を) for dropping an item or losing something on the way (財布を落とす = drop/lose a wallet, スピードを落とす = slow down). Pairs with intransitive 落ちる.',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'transitive',
      pair: {
        term: '落ちる',
        reading: 'おちる',
        role: 'intransitive',
        note: [
          '落[お]とす (transitif, pakai を) = seseorang menjatuhkan / menghilangkan sesuatu; 落[お]ちる (intransitif, pakai が) = benda jatuh sendiri atau gagal ujian.',
          '落[お]とす (transitive, takes を) = someone drops/loses something; 落[お]ちる (intransitive, takes が) = something falls on its own or failing an exam.',
        ],
      },
      collocations: [
        { ja: '財布[さいふ]を落[お]とす', translation: ['menjatuhkan/kehilangan dompet', 'to drop / lose one’s wallet'] },
        { ja: 'スピードを落[お]とす', translation: ['mengurangi kecepatan', 'to slow down'] },
      ],
      kanjiLinks: [{ character: '落', meaning: ['jatuh', 'fall; drop'] }],
    },
    examples: [
      {
        context: ['Di stasiun kereta', 'At a train station'],
        ja: 'もし駅[えき]のホームで鍵[かぎ]を落[お]としたら、すぐ駅員[えきいん]さんに連絡[れんらく]してください。',
        translation: ['Jika Anda menjatuhkan kunci di peron stasiun, segera hubungi petugas stasiun.', 'If you drop your keys on the station platform, contact a station attendant right away.'],
      },
      {
        context: ['Menyapu dapur', 'In the kitchen'],
        ja: 'あ、すみません、お皿[さら]を床[ゆか]に落[お]として割[わ]ってしまいました。',
        translation: ['Aduh, maaf, saya menjatuhkan piring ke lantai sampai pecah.', 'Oh, I am sorry—I dropped a plate on the floor and broke it.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih pasangan transitif yang tepat untuk “menjatuhkan dompet”.', 'Choose the right transitive verb for “dropped my wallet”.'],
        '電車[でんしゃ]の中[なか]で財布[さいふ]を（　）しまいました。',
        [
          ['落[お]として', '落[お]として'],
          ['落[お]ちて', '落[お]ちて'],
          ['見[み]つかって', '見[み]つかって'],
          ['遅[おく]れて', '遅[おく]れて'],
        ],
        0,
        [
          ['Benar! Karena ada objek dengan partikel を (財布を), gunakan transitif 落とす → 落として.', 'Correct! With the direct object 財布を, use transitive 落とす → 落として.'],
          ['落ちる adalah verba intransitif (財布が落ちている).', '落ちる is intransitive (財布が落ちている).'],
          ['見つかる adalah intransitif (ditemukan).', '見つかる is intransitive (to be found).'],
          ['遅れる berarti terlambat.', '遅れる means to be late.'],
        ],
        { skill: 'application' },
      ),
      bilingualQ(
        ['Pilih bentuk sopan (ます-form) dari 落[お]とす.', 'Choose the polite (ます-form) of 落[お]とす.'],
        '落[お]とす',
        [
          ['落[お]とします', '落[お]とします'],
          ['落[お]ちます', '落[お]ちます'],
          ['落[お]とれます', '落[お]とれます'],
          ['落[お]とります', '落[お]とります'],
        ],
        0,
        [
          ['Benar! 落とす adalah verba Gol. 1 berakhiran す → 落とします.', 'Correct! 落とす is a Group 1 verb ending in す → 落とします.'],
          ['落ちます adalah bentuk ます dari 落ちる (intransitif).', '落ちます is the ます-form of intransitive 落ちる.'],
          ['Bukan 落とれます.', 'Not 落とれます.'],
          ['Bukan 落とります.', 'Not 落とります.'],
        ],
        { skill: 'form' },
      ),
    ],
  },
  {
    id: 'V263',
    meaning: ['jatuh; gugur; gagal (ujian) (intransitif)', 'to fall; to drop; to fail an exam (intransitive)'],
    usage: [
      'Verba intransitif (memakai が) ketika benda jatuh sendiri, tergeletak di tanah (財布が落ちている = ada dompet terjatuh), daun gugur, atau tidak lulus ujian (試験に落ちる). Pasangannya adalah 落とす (transitif).',
      'Intransitive verb (takes が) when something drops on its own, lies on the ground (財布が落ちている), leaves fall, or one fails an exam (試験に落ちる). Pairs with transitive 落とす.',
    ],
    guide: {
      pos: 'verb-2',
      transitivity: 'intransitive',
      pair: {
        term: '落とす',
        reading: 'おとす',
        role: 'transitive',
        note: [
          '落[お]ちる menggambarkan benda jatuh sendiri atau tergeletak (葉が落ちる, 試験に落ちる); 落[お]とす ketika subjek menjatuhkan objek (ペンを落とす).',
          '落[お]ちる describes something falling on its own or failing a test (葉が落ちる, 試験に落ちる); 落[お]とす is when a subject drops an object (ペンを落とす).',
        ],
      },
      collocations: [
        { ja: '道[みち]に財布[さいふ]が落[お]ちている', translation: ['ada dompet terjatuh di jalan', 'a wallet is lying on the road'] },
        { ja: '試験[しけん]に落[お]ちる', translation: ['tidak lulus ujian', 'to fail an exam'] },
      ],
      kanjiLinks: [{ character: '落', meaning: ['jatuh', 'fall'] }],
    },
    examples: [
      {
        context: ['Berjalan di taman', 'Walking in a park'],
        ja: '公園[こうえん]のベンチの下[した]に、だれかのハンカチが落[お]ちていました。',
        translation: ['Di bawah bangku taman ada saputangan seseorang terjatuh.', 'Someone’s handkerchief had fallen under the park bench.'],
      },
      {
        context: ['Ujian sertifikasi', 'Certification exam'],
        ja: '去年[きょねん]は試験[しけん]に落[お]ちてしまいましたが、今年[ことし]こそ合格[ごうかく]したいです。',
        translation: ['Tahun lalu saya tidak lulus ujian, tapi tahun ini saya bertekad ingin lulus.', 'Last year I failed the exam, but this year I am determined to pass.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih verba yang tepat saat melihat koin tergeletak di lantai.', 'Choose the right verb when noticing a coin lying on the floor.'],
        '床[ゆか]に百円玉[ひゃくえんだま]が（　）いますよ。',
        [
          ['落[お]ちて', '落[お]ちて'],
          ['落[お]として', '落[お]として'],
          ['なくして', 'なくして'],
          ['やり直[なお]して', 'やり直[なお]して'],
        ],
        0,
        [
          ['Benar! Karena memakai partikel が (百円玉が), gunakan intransitif 落ちる → 落ちています.', 'Correct! With subject particle が (百円玉が), use intransitive 落ちる → 落ちています.'],
          ['落とす adalah verba transitif (memakai を).', '落とす is transitive (takes を).'],
          ['なくす berarti menghilangkan (transitif).', 'なくす is transitive (to lose something).'],
          ['やり直す berarti mengulang kembali.', 'やり直す means to redo.'],
        ],
        { skill: 'application' },
      ),
      bilingualQ(
        ['Apa arti ungkapan「試験[しけん]に落[お]ちる」?', 'What does the expression 「試験[しけん]に落[お]ちる」 mean?'],
        '試験[しけん]に落[お]ちる',
        [
          ['tidak lulus / gagal ujian', 'to fail an exam'],
          ['terlambat datang ujian', 'to arrive late to an exam'],
          ['menjatuhkan kertas ujian', 'to drop an exam paper'],
          ['lulus dengan nilai sempurna', 'to pass with a perfect score'],
        ],
        0,
        [
          ['Benar! 試験に落ちる adalah ungkapan idiomatis sehari-hari untuk gagal ujian.', 'Correct! 試験に落ちる is the standard idiom for failing an exam.'],
          ['Terlambat ujian adalah 試験に遅れる.', 'Arriving late is 試験に遅れる.'],
          ['Menjatuhkan kertas ujian memakai 落とす.', 'Dropping a paper uses 落とす.'],
          ['Lulus ujian adalah 試験に受かる atau 合格する.', 'Passing is 試験に受かる or 合格する.'],
        ],
      ),
    ],
  },
  {
    id: 'V264',
    meaning: ['kehilangan; menghilangkan (benda)', 'to lose (an object); to misplace'],
    usage: [
      'Menyatakan menghilangkan barang milik sendiri sehingga tidak diketahui lagi keberadaannya (鍵をなくす = kehilangan kunci, 傘をなくす = kehilangan payung). Jangan tertukar dengan 亡くす (kehilangan anggota keluarga yang wafat).',
      'Expresses misplacing or losing a possession (鍵をなくす = lose one’s keys, 傘をなくす = lose an umbrella). Usually written in hiragana to distinguish from 亡くす (lose a loved one).',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'transitive',
      collocations: [
        { ja: '鍵[かぎ]をなくす', translation: ['kehilangan kunci', 'to lose one’s keys'] },
        { ja: '定期券[ていきけん]をなくす', translation: ['kehilangan kartu langganan kereta', 'to lose a commuter pass'] },
      ],
    },
    examples: [
      {
        context: ['Di rumah', 'At home'],
        ja: '家[いえ]の鍵[かぎ]をなくしてしまったようで、カバンの中[なか]を何度[なんど]探[さが]してもありません。',
        translation: ['Sepertinya saya kehilangan kunci rumah; sudah saya cari berkali-kali di dalam tas tetap tidak ada.', 'I seem to have lost my house key—I searched my bag over and over and it is not there.'],
      },
      {
        context: ['Menyimpan dokumen', 'Keeping documents safe'],
        ja: '大切[たいせつ]な書類[しょるい]なので、なくさないようにファイルに入[い]れておきました。',
        translation: ['Karena ini dokumen penting, saya menyimpannya di dalam map agar tidak hilang.', 'Since these are important documents, I put them in a folder so I will not lose them.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bentuk negatif biasa (ない-form) dari なくす.', 'Choose the plain negative (ない-form) of なくす.'],
        'なくす',
        [
          ['なくさない', 'なくさない'],
          ['なくしない', 'なくしない'],
          ['なくない', 'なくない'],
          ['なくなない', 'なくなない'],
        ],
        0,
        [
          ['Benar! Verba Gol. 1 berakhiran す berubah menjadi さない (なくさない).', 'Correct! Group 1 verbs ending in す become さない (なくさない).'],
          ['し dipakai untuk bentuk ます (なくします), bukan ない.', 'し is for the ます-form (なくします), not ない.'],
          ['なくない berarti “bukan tidak ada” (dari ない).', 'なくない is from ない, not なくす.'],
          ['Bukan bentuk konjugasi yang benar.', 'Not a valid conjugation.'],
        ],
        { skill: 'form' },
      ),
      bilingualQ(
        ['Anda selalu menaruh kartu kereta di tempat yang sama agar tidak hilang. Lengkapi kalimatnya.', 'You always keep your train pass in the same pocket so you will not lose it. Complete the sentence.'],
        '定期券[ていきけん]を（　）ように、いつも決[き]まったポケットに入[い]れています。',
        [
          ['なくさない', 'なくさない'],
          ['落[お]ちない', '落[お]ちない'],
          ['見[み]つからない', '見[み]つからない'],
          ['遅[おく]れない', '遅[おく]れない'],
        ],
        0,
        [
          ['Tepat! 定期券をなくさないように berarti “agar tidak kehilangan kartu langganan kereta”.', 'Spot on! 定期券をなくさないように means “so as not to lose my commuter pass”.'],
          ['落ちない adalah intransitif (tidak memakai を).', '落ちない is intransitive (cannot take を).'],
          ['見つからない adalah intransitif (“tidak ditemukan”).', '見つからない is intransitive (“not found”).'],
          ['遅れない berarti tidak terlambat.', '遅れない means not to be late.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V265',
    meaning: ['memungut; mengambil sesuatu yang terjatuh', 'to pick up; to find (a dropped item)'],
    usage: [
      'Menyatakan mengambil benda dari tanah/lantai (ゴミを拾う = memungut sampah, 落とした財布を拾う = menemukan/memungut dompet terjatuh). Juga dipakai untuk 命拾い atau タクシーを拾う (mencegat taksi di jalan).',
      'Expresses picking something up off the ground (ゴミを拾う = pick up litter, 財布を拾う = pick up a dropped wallet). Also used in タクシーを拾う (hail a taxi).',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'transitive',
      collocations: [
        { ja: 'ゴミを拾[ひろ]う', translation: ['memungut sampah', 'to pick up trash'] },
        { ja: '落[お]とし物[もの]を拾[ひろ]う', translation: ['menemukan/memungut barang jatuh', 'to pick up a lost item'] },
      ],
      kanjiLinks: [{ character: '拾', meaning: ['pungut', 'pick up'] }],
    },
    examples: [
      {
        context: ['Di jalan', 'On the street'],
        ja: '道[みち]で学生証[がくせいしょう]を拾[ひろ]ったので、近[ちか]くの交番[こうばん]へ届[とど]けました。',
        translation: ['Karena saya memungut kartu pelajar di jalan, saya menyerahkannya ke pos polisi terdekat.', 'I picked up a student ID on the street and turned it in at the nearby police box.'],
      },
      {
        context: ['Kerja bakti', 'Community cleanup'],
        ja: '日曜[にちよう]の朝[あさ]、地域[ちいき]の人[ひと]たちと一緒[いっしょ]に川[かわ]沿[ぞ]いのゴミを拾[ひろ]いました。',
        translation: ['Minggu pagi, saya memungut sampah di tepi sungai bersama warga sekitar.', 'On Sunday morning, I picked up litter along the river with local residents.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 拾[ひろ]う.', 'Choose the correct reading for 拾[ひろ]う.'],
        '拾[ひろ]う',
        [
          ['ひろう', 'ひろう'],
          ['すてる', 'すてる'],
          ['あう', 'あう'],
          ['しゅうう', 'しゅうう'],
        ],
        0,
        [
          ['Benar! 拾う dibaca ひろう (verba Gol. 1 → 拾います・拾って).', 'Correct! 拾う is read ひろう (Group 1 → 拾います, 拾って).'],
          ['すてる adalah 捨てる (membuang)—lawan katanya!', 'すてる is 捨てる (throw away)—its antonym!'],
          ['あう adalah 会う / 合う.', 'あう is 会う / 合う.'],
          ['しゅう adalah bacaan on-yomi (seperti 拾得).', 'しゅう is the on-yomi.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Ketika pulpen rekan kerja jatuh ke lantai, Anda segera mengambilkannya. Lengkapi kalimatnya.', 'When a coworker’s pen falls on the floor, you quickly pick it up for them. Complete the sentence.'],
        '床[ゆか]に落[お]ちたペンを（　）、田中[たなか]さんに渡[わた]しました。',
        [
          ['拾[ひろ]って', '拾[ひろ]って'],
          ['落[お]として', '落[お]として'],
          ['諦[あきら]めて', '諦[あきら]めて'],
          ['間違[まちが]って', '間違[まちが]って'],
        ],
        0,
        [
          ['Tepat! 落ちたペンを拾って berarti memungut pulpen yang jatuh.', 'Spot on! 落ちたペンを拾って means picking up the dropped pen.'],
          ['落として berarti menjatuhkan.', '落として means dropping.'],
          ['諦めて berarti menyerah.', '諦めて means giving up.'],
          ['間違って berarti keliru.', '間違って means making a mistake.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V266',
    meaning: ['menemukan (transitif)', 'to find; to discover (transitive)'],
    usage: [
      'Verba transitif (memakai を) saat seseorang aktif mencari lalu menemukan benda, informasi, atau peluang (いい店を見つける = menemukan kedai bagus, 間違いを見つける = menemukan kesalahan). Pasangannya adalah 見つかる (intransitif).',
      'Transitive verb (takes を) when someone actively locates an object, error, or spot (いい店を見つける = discover a great shop, 間違いを見つける = spot a mistake). Pairs with intransitive 見つかる.',
    ],
    guide: {
      pos: 'verb-2',
      transitivity: 'transitive',
      pair: {
        term: '見つかる',
        reading: 'みつかる',
        role: 'intransitive',
        note: [
          '見[み]つける (transitif, pakai を) = seseorang menemukan sesuatu; 見[み]つかる (intransitif, pakai が) = sesuatu berhasil ditemukan/ketemu.',
          '見[み]つける (transitive, takes を) = someone finds something; 見[み]つかる (intransitive, takes が) = something is found / turns up.',
        ],
      },
      collocations: [
        { ja: '間違[まちが]いを見[み]つける', translation: ['menemukan kesalahan', 'to spot a mistake'] },
        { ja: '仕事[しごと]を見[み]つける', translation: ['menemukan pekerjaan', 'to find a job'] },
      ],
      kanjiLinks: [{ character: '見', meaning: ['lihat', 'see'] }],
    },
    examples: [
      {
        context: ['Mengecek laporan', 'Proofreading a report'],
        ja: '提出[ていしゅつ]する直前[ちょくぜん]に、数字[すうじ]の間違[まちが]いを一か所[いっかしょ]見[み]つけました。',
        translation: ['Tepat sebelum mengumpulkan, saya menemukan satu kesalahan angka.', 'Right before submitting, I spotted one mistake in the numbers.'],
      },
      {
        context: ['Jalan-jalan di kota', 'Exploring the city'],
        ja: '駅[えき]の裏[うら]を散歩[さんぽ]していたら、安[やす]くておいしいカレー屋[や]を見[み]つけました。',
        translation: ['Saat jalan-jalan di belakang stasiun, saya menemukan kedai kari yang murah dan enak.', 'While strolling behind the station, I discovered a cheap, delicious curry shop.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih verba yang benar ketika subjek menemukan objek bertanda を.', 'Choose the right verb when a subject finds a direct object marked with を.'],
        '図書館[としょかん]で探[さが]していた本[ほん]をやっと（　）。',
        [
          ['見[み]つけました', '見[み]つけました'],
          ['見[み]つかりました', '見[み]つかりました'],
          ['落[お]ちました', '落[お]ちました'],
          ['遅[おく]れました', '遅[おく]れました'],
        ],
        0,
        [
          ['Benar! Karena objek memakai を (本を), pakai verba transitif 見つける → 見つけました.', 'Correct! Because 本 takes を, use transitive 見つける → 見つけました.'],
          ['見つかりました adalah intransitif (本が見つかりました).', '見つかりました is intransitive (本が見つかりました).'],
          ['落ちました berarti jatuh.', '落ちました means fell.'],
          ['遅れました berarti terlambat.', '遅れました means was late.'],
        ],
        { skill: 'application' },
      ),
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 見[み]つける.', 'Choose the correct reading for 見[み]つける.'],
        '見[み]つける',
        [
          ['みつける', 'みつける'],
          ['みつかる', 'みつかる'],
          ['みかける', 'みかける'],
          ['みせる', 'みせる'],
        ],
        0,
        [
          ['Benar! 見つける dibaca みつける (Gol. 2, transitif).', 'Correct! 見つける is read みつける (Group 2, transitive).'],
          ['みつかる adalah 見つかる (intransitif).', 'みつかる is 見つかる (intransitive).'],
          ['みかける adalah 見かける (kebetulan melihat sepintas).', 'みかける is 見かける (catch sight of).'],
          ['みせる adalah 見せる (memperlihatkan).', 'みせる is 見せる (to show).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
    ],
  },
  {
    id: 'V267',
    meaning: ['ditemukan; ketemu (intransitif)', 'to be found; to turn up (intransitive)'],
    usage: [
      'Verba intransitif (memakai が) ketika barang hilang akhirnya ketemu, solusi ditemukan, atau seseorang ketahuan (鍵が見つかった = kuncinya ketemu!, まだ見つからない = belum ketemu). Pasangannya adalah 見つける (transitif).',
      'Intransitive verb (takes が) when a lost item turns up or a solution is found (鍵が見つかった = the key was found!, まだ見つからない = still not found). Pairs with transitive 見つける.',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'intransitive',
      pair: {
        term: '見つける',
        reading: 'みつける',
        role: 'transitive',
        note: [
          '見[み]つかる fokus pada barang/hal yang ketemu (財布が見つかった); 見[み]つける fokus pada orang yang menemukannya (私が財布を見つけた).',
          '見[み]つかる focuses on the item turning up (財布が見つかった); 見[み]つける focuses on the person finding it (私が財布を見つけた).',
        ],
      },
      collocations: [
        { ja: 'なくした財布[さいふ]が見[み]つかる', translation: ['dompet yang hilang ketemu lagi', 'the lost wallet turns up'] },
        { ja: '原因[げんいん]が見[み]つからない', translation: ['penyebabnya belum ditemukan', 'the cause cannot be found'] },
      ],
      kanjiLinks: [{ character: '見', meaning: ['lihat', 'see'] }],
    },
    examples: [
      {
        context: ['Kabar lega', 'Good news'],
        ja: '昨日[きのう]なくした鍵[かぎ]がソファの下[した]で見[み]つかって、本当[ほんとう]に安心[あんしん]しました。',
        translation: ['Kunci yang hilang kemarin ketemu di bawah sofa, saya benar-benar lega.', 'The key I lost yesterday turned up under the sofa—what a relief.'],
      },
      {
        context: ['Mencari kamar sewa', 'Apartment hunting'],
        ja: '条件[じょうけん]に合[あ]うアパートがなかなか見[み]つかりません。',
        translation: ['Apartemen yang sesuai dengan syarat saya sulit sekali ditemukan.', 'I am having a hard time finding an apartment that fits my conditions.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bentuk kata kerja intransitif yang benar untuk “kuncinya sudah ketemu”.', 'Choose the correct intransitive verb for “the key was found”.'],
        'なくした鍵[かぎ]がようやく（　）！',
        [
          ['見[み]つかりました', '見[み]つかりました'],
          ['見[み]つけました', '見[み]つけました'],
          ['拾[ひろ]いました', '拾[ひろ]いました'],
          ['なくしました', 'なくしました'],
        ],
        0,
        [
          ['Benar! Karena 鍵 ditandai dengan partikel が, gunakan intransitif 見つかる → 見つかりました.', 'Correct! With 鍵 marked by が, use intransitive 見つかる → 見つかりました.'],
          ['見つけました adalah transitif (鍵を見つけました).', '見つけました is transitive (鍵を見つけました).'],
          ['拾いました adalah transitif (鍵を拾いました).', '拾いました is transitive (鍵を拾いました).'],
          ['なくしました berarti menghilangkan.', 'なくしました means lost it.'],
        ],
        { skill: 'application' },
      ),
      bilingualQ(
        ['Termasuk golongan verba apa 見つかる?', 'Which verb group does 見[み]つかる belong to?'],
        '見[み]つかる',
        [
          ['Verba Golongan 1 (Godan) → 見[み]つかります・見[み]つかって', 'Group 1 (Godan) → 見[み]つかります / 見[み]つかって'],
          ['Verba Golongan 2 (Ichidan) → 見[み]つかます・見[み]つかて', 'Group 2 (Ichidan) → 見[み]つかます / 見[み]つかて'],
          ['Verba Golongan 3 (tidak beraturan)', 'Group 3 (irregular)'],
          ['Kata sifat-い', 'i-adjective'],
        ],
        0,
        [
          ['Benar! 見つかる berakhiran -aru (bukan -iru/-eru), sehingga pasti Verba Golongan 1.', 'Correct! 見つかる ends in -aru (not -iru/-eru), so it is Group 1.'],
          ['Verba Golongan 2 hanya berakhiran -iru atau -eru.', 'Group 2 verbs only end in -iru or -eru.'],
          ['Bukan verba tidak beraturan.', 'Not an irregular verb.'],
          ['Ini kata kerja, bukan kata sifat.', 'This is a verb, not an adjective.'],
        ],
        { skill: 'form' },
      ),
    ],
  },
  {
    id: 'V268',
    meaning: ['keliru; membuat kesalahan', 'to be mistaken; to make a mistake'],
    usage: [
      'Menyatakan kesalahan dalam jawaban, jalan, arah, atau perhitungan (答えが間違う = jawabannya keliru, 道を間違う = salah jalan). Sering pula dipakai dalam bentuk 間違える (Gol. 2, transitif) untuk menekankan tindakan salah memilih/menukar.',
      'Expresses being wrong or making an error in answers, directions, or calculations (道を間違う = take the wrong road). Often alternates with transitive 間違える (Group 2) when confusing two things.',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'both',
      collocations: [
        { ja: '道[みち]を間違[まちが]う', translation: ['salah mengambil jalan', 'to take the wrong road'] },
        { ja: '間違[まちが]った答[こた]え', translation: ['jawaban yang keliru', 'an incorrect answer'] },
      ],
      kanjiLinks: [
        { character: '間', meaning: ['celah; jarak', 'interval'] },
        { character: '違', meaning: ['berbeda; keliru', 'differ; wrong'] },
      ],
    },
    examples: [
      {
        context: ['Menuju tempat pertemuan', 'Heading to a venue'],
        ja: '駅[えき]の出口[でぐち]を間違[まちが]ってしまい、反対[はんたい]側[がわ]へ歩[ある]いていました。',
        translation: ['Saya salah keluar pintu stasiun sehingga berjalan ke arah berlawanan.', 'I took the wrong station exit and ended up walking in the opposite direction.'],
      },
      {
        context: ['Mengecek jawaban', 'Reviewing answers'],
        ja: 'テストで間違[まちが]った問題[もんだい]は、ノートに書[か]き出[だ]して復習[ふくしゅう]しています。',
        translation: ['Soal yang salah saat tes selalu saya catat ulang di buku untuk diulas.', 'I write down the questions I got wrong on tests in a notebook to review them.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 間違[まちが]う.', 'Choose the correct reading for 間違[まちが]う.'],
        '間違[まちが]う',
        [
          ['まちがう', 'まちがう'],
          ['かんちがう', 'かんちがう'],
          ['まじがう', 'まじがう'],
          ['まちかわう', 'まちかわう'],
        ],
        0,
        [
          ['Benar! 間違う dibaca まちがう (bentuk lampau: 間違った).', 'Correct! 間違う is read まちがう (past tense: 間違った).'],
          ['かんちがい adalah 勘違い (salah paham), bukan 間違う.', 'かんちがい is 勘違い (misunderstanding), not 間違う.'],
          ['ち tidak memakai tenten (まちがう).', 'ち stays unvoiced in まちがう.'],
          ['違 dibaca がう di sini.', '違 is read がう here.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Saat ujian, Anda salah menghitung angka pada soal terakhir. Lengkapi kalimatnya.', 'During the exam, you miscalculated the last problem. Complete the sentence.'],
        '最後[さいご]の計算[けいさん]を（　）しまって、満点[まんてん]を逃[のが]しました。',
        [
          ['間違[まちが]って', '間違[まちが]って'],
          ['拾[ひろ]って', '拾[ひろ]って'],
          ['間[ま]に合[あ]って', '間[ま]に合[あ]って'],
          ['安心[あんしん]して', '安心[あんしん]して'],
        ],
        0,
        [
          ['Tepat! 計算を間違ってしまって berarti telanjur salah hitung.', 'Spot on! 計算を間違ってしまって means accidentally miscalculated.'],
          ['拾って berarti memungut.', '拾って means picking up.'],
          ['間に合って berarti sempat.', '間に合って means making it in time.'],
          ['安心して berarti merasa lega.', '安心して means feeling relieved.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V269',
    meaning: ['mengulang dari awal; mengerjakan ulang', 'to do over; to redo; to start again'],
    usage: [
      'Verba majemuk (やる + 〜直す “mengulang agar lebih baik”) untuk mengerjakan ulang sesuatu yang keliru atau kurang memuaskan (最初からやり直す = mengulang dari awal).',
      'Compound verb (やる + 〜直す “redo properly”) for redoing work that went wrong or fell short (最初からやり直す = start over from scratch).',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'transitive',
      collocations: [
        { ja: '最初[さいしょ]からやり直[なお]す', translation: ['mengulang dari awal lagi', 'to start over from the beginning'] },
        { ja: '計算[けいさん]をやり直[なお]す', translation: ['menghitung ulang', 'to redo the calculation'] },
      ],
      kanjiLinks: [{ character: '直', meaning: ['perbaiki; lurus', 'fix; straight'] }],
    },
    examples: [
      {
        context: ['Menyusun laporan', 'Writing a report'],
        ja: 'データに誤[あやま]りが見[み]つかったので、グラフを最初[さいしょ]からやり直[なお]しました。',
        translation: ['Karena ditemukan kekeliruan pada data, saya membuat ulang grafiknya dari awal.', 'An error was found in the data, so I redid the graph from scratch.'],
      },
      {
        context: ['Latihan piano', 'Piano practice'],
        ja: 'さっきのところ、テンポが速[はや]すぎたのでもう一回[いっかい]やり直[なお]してみましょう。',
        translation: ['Bagian tadi temponya terlalu cepat, yuk coba kita ulang sekali lagi.', 'The tempo was too fast on that part—let us try doing it over once more.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa fungsi akhiran 〜直[なお]す pada verba やり直[なお]す?', 'What does the suffix 〜直[なお]す add in やり直[なお]す?'],
        'やり直[なお]す',
        [
          ['melakukan ulang kembali agar benar/lebih baik', 'redoing an action to fix or improve it'],
          ['menghentikan suatu tindakan sepenuhnya', 'stopping an action completely'],
          ['melakukan sesuatu sambil terburu-buru', 'doing something in a hurry'],
          ['meminta orang lain mengerjakannya', 'asking someone else to do it'],
        ],
        0,
        [
          ['Benar! 〜直す pada verba (書き直す, 読み直す, やり直す) berarti mengulang kembali agar lebih baik.', 'Correct! 〜直す attached to verb stems (書き直す, やり直す) means redoing something properly.'],
          ['Menghentikan sepenuhnya memakai 〜やめる atau 諦める.', 'Stopping completely uses 〜やめる or 諦める.'],
          ['Bukan berarti terburu-buru.', 'Does not mean rushing.'],
          ['Bukan berarti menyuruh orang lain.', 'Does not mean delegating.'],
        ],
      ),
      bilingualQ(
        ['Karena dokumen yang dicetak salah format, Anda mengulang pengaturannya dari nol. Lengkapi kalimatnya.', 'Because the printed document had the wrong layout, you redo it from scratch. Complete the sentence.'],
        '設定[せってい]を間違[まちが]えたので、もう一度[いちど]最初[さいしょ]から（　）つもりです。',
        [
          ['やり直[なお]す', 'やり直[なお]す'],
          ['諦[あきら]める', '諦[あきら]める'],
          ['遅[おく]れる', '遅[おく]れる'],
          ['なくす', 'なくす'],
        ],
        0,
        [
          ['Tepat! 最初からやり直す berarti mengulang dari awal.', 'Spot on! 最初からやり直す means to redo from the beginning.'],
          ['諦める berarti menyerah.', '諦める means to give up.'],
          ['遅れる berarti terlambat.', '遅れる means to be late.'],
          ['なくす berarti menghilangkan.', 'なくす means to lose.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V270',
    meaning: ['menyerah; merelakan', 'to give up; to abandon hope'],
    usage: [
      'Menyatakan melepaskan harapan atau berhenti mengejar sesuatu karena dirasa tidak mungkin (夢を諦めない = tidak menyerah pada mimpi, 行くのを諦める = mengurungkan niat pergi). Hal yang direlakan memakai partikel を.',
      'Expresses giving up on a goal or letting go of plans (夢を諦めない = never give up on a dream, 行くのを諦める = give up on going). Takes を.',
    ],
    guide: {
      pos: 'verb-2',
      transitivity: 'transitive',
      collocations: [
        { ja: '最後[さいご]まで諦[あきら]めない', translation: ['tidak menyerah sampai akhir', 'not to give up until the very end'] },
        { ja: '夢[ゆめ]を諦[あきら]める', translation: ['menyerah pada impian', 'to give up on a dream'] },
      ],
      kanjiLinks: [{ character: '諦', meaning: ['menyerah; menerima kenyataan', 'resign oneself'] }],
    },
    examples: [
      {
        context: ['Motivasi belajar', 'Study motivation'],
        ja: '難[むずか]しくても、最後[さいご]まで諦[あきら]めずに続[つづ]ければ必[かなら]ず力[ちから]がつきます。',
        translation: ['Meski sulit, kalau terus lanjut tanpa menyerah sampai akhir, kemampuan pasti akan meningkat.', 'Even if it is hard, if you keep going without giving up to the end, you will definitely build real skill.'],
      },
      {
        context: ['Antrean panjang', 'Long line'],
        ja: '人気[にんき]の店[みせ]に行[い]きましたが、二時間[にじかん]待[ま]ちだったので諦[あきら]めて別[べつ]の店[みせ]にしました。',
        translation: ['Saya pergi ke kedai populer itu, tetapi antreannya dua jam jadi saya menyerah dan pilih tempat lain.', 'I went to the popular restaurant, but it was a two-hour wait so I gave up and went somewhere else.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 諦[あきら]める.', 'Choose the correct reading for 諦[あきら]める.'],
        '諦[あきら]める',
        [
          ['あきらめる', 'あきらめる'],
          ['あきめる', 'あきめる'],
          ['ていめる', 'ていめる'],
          ['あきらける', 'あきらける'],
        ],
        0,
        [
          ['Benar! 諦める dibaca あきらめる (verba Gol. 2).', 'Correct! 諦める is read あきらめる (Group 2 verb).'],
          ['Jangan hilangkan suku kata ら.', 'Do not drop the ら syllable.'],
          ['てい adalah on-yomi (seperti 諦観), bukan bacaan verbanya.', 'てい is the on-yomi, not the verb reading.'],
          ['Akhiran verbanya adalah める, bukan ける.', 'The ending is める, not ける.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Karena hujan turun begitu lebat, kami mengurungkan niat untuk piknik di taman. Lengkapi kalimatnya.', 'Because it poured heavily, we gave up on having a picnic in the park. Complete the sentence.'],
        '大雨[おおあめ]が降[ふ]ってきたので、今日[きょう]のバーベキューは（　）ことにしました。',
        [
          ['諦[あきら]める', '諦[あきら]める'],
          ['見[み]つける', '見[み]つける'],
          ['拾[ひろ]う', '拾[ひろ]う'],
          ['間[ま]に合[あ]う', '間[ま]に合[あ]う'],
        ],
        0,
        [
          ['Tepat! バーベキューは諦めることにしました berarti memutuskan menyerah/membatalkan rencana barbeku.', 'Spot on! バーベキューは諦めることにしました means we decided to give up on the barbecue.'],
          ['見つける berarti menemukan.', '見つける means to find.'],
          ['拾う berarti memungut.', '拾う means to pick up.'],
          ['間に合う berarti sempat.', '間に合う means to be in time.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V271',
    meaning: ['penyesalan; menyesal', 'regret; remorse; to regret'],
    usage: [
      'Menyatakan rasa sesal emosional atas keputusan atau tindakan masa lalu yang tak bisa diulang (後で後悔する = menyesal belakangan, 買わなくて後悔した = menyesal tidak membelinya). Dapat menjadi verba する.',
      'Expresses emotional regret over a past choice or missed chance (後で後悔する = regret it later, 後悔しないように = so as not to have regrets). Works as a する verb.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '後悔[こうかい]しないように', translation: ['agar tidak menyesal nantinya', 'so as to have no regrets'] },
        { ja: '深[ふか]く後悔[こうかい]する', translation: ['sangat menyesal', 'to deeply regret'] },
      ],
      nuance: [
        {
          compareTerm: '反省',
          compareReading: 'はんせい',
          diff: [
            '後悔[こうかい] berfokus pada perasaan sedih/menyesal terhadap masa lalu (“coba dulu tidak begitu”), sedangkan 反省[はんせい] berfokus pada introspeksi objektif atas kesalahan agar bisa memperbaikinya di masa depan.',
            '後悔[こうかい] focuses on feeling sorry/regretful about the past (“I wish I hadn’t”), while 反省[はんせい] focuses on constructive self-reflection to improve next time.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '後', meaning: ['belakangan; setelah', 'after; behind'] },
        { character: '悔', meaning: ['sesal', 'regret'] },
      ],
    },
    examples: [
      {
        context: ['Nasihat teman', 'Friendly advice'],
        ja: 'やってみないで後悔[こうかい]するより、挑戦[ちょうせん]してみた方[ほう]がいいと思[おも]いますよ。',
        translation: ['Daripada menyesal karena tidak pernah mencoba, menurut saya lebih baik dicoba saja.', 'I think it is better to try than to regret never having tried.'],
      },
      {
        context: ['Belanja impulsif', 'Impulse purchase'],
        ja: 'よく考[かんが]えずに高[たか]い服[ふく]を買[か]ってしまい、家[いえ]に帰[かえ]ってから後悔[こうかい]しました。',
        translation: ['Saya terlanjur membeli baju mahal tanpa pikir panjang, lalu menyesal setelah sampai di rumah.', 'I bought an expensive outfit without thinking it through and regretted it once I got home.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 後悔[こうかい].', 'Choose the correct reading for 後悔[こうかい].'],
        '後悔[こうかい]',
        [
          ['こうかい', 'こうかい'],
          ['ごかい', 'ごかい'],
          ['あとくい', 'あとくい'],
          ['こうがい', 'こうがい'],
        ],
        0,
        [
          ['Benar! 後悔 dibaca こうかい (sama bunyi dengan 公開 = publikasi, bedakan dari kanji).', 'Correct! 後悔 is read こうかい (homophone of 公開 “public release”—distinguish by kanji).'],
          ['ごかい adalah 誤解 (salah paham).', 'ごかい is 誤解 (misunderstanding).'],
          ['Memakai on-yomi こうかい.', 'Uses on-yomi こうかい.'],
          ['こうがい adalah 公害 (polusi) atau 郊外 (pinggiran kota).', 'こうがい is 公害 (pollution) or 郊外 (suburbs).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda tidak sempat mengucapkan selamat tinggal pada sahabat sebelum ia pindah ke luar negeri, dan sangat menyesalinya. Lengkapi kalimatnya.', 'You missed saying goodbye to a close friend before they moved abroad and deeply regret it. Complete the sentence.'],
        '空港[くうこう]へ見送[みおく]りに行[い]かなかったことを、今[いま]でも（　）しています。',
        [
          ['後悔[こうかい]', '後悔[こうかい]'],
          ['確信[かくしん]', '確信[かくしん]'],
          ['安心[あんしん]', '安心[あんしん]'],
          ['成功[せいこう]', '成功[せいこう]'],
        ],
        0,
        [
          ['Tepat! 今でも後悔しています berarti sampai sekarang pun masih menyesal.', 'Spot on! 今でも後悔しています means I still regret it even now.'],
          ['確信 berarti keyakinan penuh.', '確信 means conviction.'],
          ['安心 berarti rasa lega.', '安心 means relief.'],
          ['成功 berarti keberhasilan.', '成功 means success.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V272',
    meaning: ['introspeksi; bercermin dari kesalahan', 'self-reflection; reflecting on one’s mistakes'],
    usage: [
      'Menyatakan meninjau kembali kesalahan atau kekurangan diri sendiri dengan sikap bertanggung jawab agar tidak terulang (深く反省する = merenungi kesalahan dengan sungguh-sungguh, 反省点 = poin evaluasi diri). Dapat menjadi verba する.',
      'Expresses critically examining one’s own mistakes in order to improve next time (深く反省する = reflect deeply on a mistake, 反省点 = areas for improvement). Works as a する verb.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '自分[じぶん]の行動[こうどう]を反省[はんせい]する', translation: ['mengevaluasi tindakan diri sendiri', 'to reflect on one’s own actions'] },
        { ja: '反省[はんせい]点[てん]を次[つぎ]に生[い]かす', translation: ['memanfaatkan bahan evaluasi untuk kesempatan berikutnya', 'to apply lessons learned next time'] },
      ],
      kanjiLinks: [
        { character: '反', meaning: ['balik; tinjau ulang', 'turn back; review'] },
        { character: '省', meaning: ['renungkan; mawas diri', 'introspect; examine'] },
      ],
    },
    examples: [
      {
        context: ['Evaluasi acara', 'Post-event review'],
        ja: 'イベントが終[お]わったあと、チームで良[よ]かった点[てん]と反省[はんせい]点[てん]を話[はな]し合[あ]いました。',
        translation: ['Setelah acara selesai, tim berdiskusi tentang hal yang sudah baik dan poin yang perlu diperbaiki.', 'After the event, the team discussed what went well and points to improve.'],
      },
      {
        context: ['Meminta maaf atas kelalaian', 'Apologizing for a slip-up'],
        ja: '確認[かくにん]が足[た]りなかったことを深[ふか]く反省[はんせい]し、次[つぎ]からは必[かなら]ずチェックリストを使[つか]います。',
        translation: ['Saya sangat introspeksi atas kurangnya ketelitian saya, dan mulai lain kali saya pasti memakai daftar periksa.', 'I deeply reflect on my lack of checking, and from now on I will always use a checklist.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 反省[はんせい].', 'Choose the correct reading for 反省[はんせい].'],
        '反省[はんせい]',
        [
          ['はんせい', 'はんせい'],
          ['はんしょう', 'はんしょう'],
          ['ばんせい', 'ばんせい'],
          ['はんぜい', 'はんぜい'],
        ],
        0,
        [
          ['Benar! 反省 dibaca はんせい.', 'Correct! 反省 is read はんせい.'],
          ['しょう adalah bacaan 省 untuk “kementerian” (外務省), sedangkan arti “merenung” dibaca せい.', 'しょう is used for ministries (外務省); for reflection it is read せい.'],
          ['反 dibaca はん tanpa tenten.', '反 is unvoiced はん.'],
          ['省 dibaca せい tanpa tenten.', '省 is unvoiced せい.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Setelah terlambat rapat karena tidak mengecek jadwal kereta, Anda mengevaluasi diri agar tidak mengulanginya. Lengkapi kalimatnya.', 'After arriving late to a meeting, you reflect on your mistake so it will not happen again. Complete the sentence.'],
        '準備[じゅんび]不足[ぶそく]でみんなに迷惑[めいわく]をかけたことを（　）しています。',
        [
          ['反省[はんせい]', '反省[はんせい]'],
          ['予想[よそう]', '予想[よそう]'],
          ['安心[あんしん]', '安心[あんしん]'],
          ['助言[じょげん]', '助言[じょげん]'],
        ],
        0,
        [
          ['Tepat! 迷惑をかけたことを反省しています adalah ungkapan alami tanggung jawab & evaluasi diri.', 'Spot on! 迷惑をかけたことを反省しています naturally conveys taking responsibility and reflecting.'],
          ['予想 berarti perkiraan.', '予想 means prediction.'],
          ['安心 berarti rasa lega.', '安心 means relief.'],
          ['助言 berarti nasihat.', '助言 means advice.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V273',
    meaning: ['sayang sekali; mengecewakan', 'unfortunate; regrettable; a pity'],
    usage: [
      'Menyatakan rasa kecewa atau menyayangkan suatu hal yang tidak berjalan sesuai harapan (残念ですが行けません = sayang sekali saya tidak bisa pergi, 残念な結果 = hasil yang mengecewakan). Sangat umum untuk menolak undangan secara halus.',
      'Expresses disappointment or pity when things fall short of hopes (残念ですが行けません = unfortunately I cannot go, 残念な結果 = disappointing result). Common for polite refusals.',
    ],
    guide: {
      pos: 'na-adj',
      collocations: [
        { ja: '残念[ざんねん]ながら', translation: ['sayangnya / dengan berat hati', 'unfortunately'] },
        { ja: '残念[ざんねん]な結果[けっか]', translation: ['hasil yang mengecewakan', 'a disappointing outcome'] },
      ],
      nuance: [
        {
          compareTerm: '後悔',
          compareReading: 'こうかい',
          diff: [
            '残念[ざんねん] mengungkapkan rasa sayang/kecewa terhadap hasil atau keadaan di luar kendali (termasuk penolakan sopan), sedangkan 後悔[こうかい] adalah penyesalan mendalam atas keputusan atau perbuatan diri sendiri di masa lalu.',
            '残念[ざんねん] expresses disappointment over an outcome or politely declining an invitation, whereas 後悔[こうかい] expresses deep personal regret over one’s own past choice.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '残', meaning: ['tersisa', 'remain'] },
        { character: '念', meaning: ['pikiran; rasa', 'thought; feeling'] },
      ],
    },
    examples: [
      {
        context: ['Menolak undangan dengan sopan', 'Politely declining'],
        ja: 'お誘[さそ]いありがとうございます。残念[ざんねん]ですが、その日[ひ]は先約[せんやく]があって伺[うかが]えません。',
        translation: ['Terima kasih atas undangannya. Sayang sekali, hari itu saya sudah ada janji sebelumnya jadi tidak bisa hadir.', 'Thank you for inviting me. Unfortunately, I have a prior engagement that day and cannot attend.'],
      },
      {
        context: ['Pertandingan olahraga', 'Sports match'],
        ja: 'あと一点[いってん]で勝[か]てたのに、本当[ほんとう]に残念[ざんねん]でした。',
        translation: ['Padahal tinggal satu poin lagi bisa menang, benar-benar disayangkan ya.', 'We were just one point away from winning—what a real shame.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 残念[ざんねん].', 'Choose the correct reading for 残念[ざんねん].'],
        '残念[ざんねん]',
        [
          ['ざんねん', 'ざんねん'],
          ['さんねん', 'さんねん'],
          ['ざんれん', 'ざんれん'],
          ['のこねん', 'のこねん'],
        ],
        0,
        [
          ['Benar! 残念 dibaca ざんねん.', 'Correct! 残念 is read ざんねん.'],
          ['さんねん adalah 三年 (tiga tahun)! Jangan tertukar.', 'さんねん is 三年 (three years)—watch out!'],
          ['念 dibaca ねん, bukan れん.', '念 is read ねん, not れん.'],
          ['Memakai bacaan on-yomi ざんねん.', 'Uses on-yomi ざんねん.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda sangat menantikan konser tersebut, tetapi tiketnya sudah habis sehingga Anda merasa kecewa. Lengkapi kalimatnya.', 'You looked forward to the concert, but tickets sold out and you feel disappointed. Complete the sentence.'],
        '楽[たの]しみにしていたコンサートが中止[ちゅうし]になってしまい、とても（　）です。',
        [
          ['残念[ざんねん]', '残念[ざんねん]'],
          ['安心[あんしん]', '安心[あんしん]'],
          ['成功[せいこう]', '成功[せいこう]'],
          ['確信[かくしん]', '確信[かくしん]'],
        ],
        0,
        [
          ['Tepat! とても残念です berarti “sayang sekali / sangat mengecewakan”.', 'Spot on! とても残念です means “it is really a shame / very disappointing”.'],
          ['安心 berarti lega.', '安心 means relief.'],
          ['成功 berarti keberhasilan.', '成功 means success.'],
          ['確信 berarti keyakinan.', '確信 means conviction.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V274',
    meaning: ['lega; tenang (hati)', 'relief; peace of mind; to feel relieved'],
    usage: [
      'Menyatakan perasaan tenang setelah kekhawatiran hilang atau kondisi terasa aman (聞いて安心した = lega mendengarnya, 安心してください = tenanglah/jangan khawatir). Lawan kata langsung dari 心配; dapat menjadi verba する.',
      'Expresses feeling relieved once a worry passes or feeling secure (聞いて安心した = relieved to hear that, 安心してください = please rest assured). Direct antonym of 心配; works as a する verb.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '安心[あんしん]してください', translation: ['tenang saja / jangan khawatir', 'please rest assured'] },
        { ja: '安心[あんしん]できる場所[ばしょ]', translation: ['tempat yang membuat tenang/aman', 'a reassuring, safe place'] },
      ],
      kanjiLinks: [
        { character: '安', meaning: ['tenang; aman', 'peaceful; safe'] },
        { character: '心', meaning: ['hati', 'heart; mind'] },
      ],
    },
    examples: [
      {
        context: ['Kabar keluarga', 'Family news'],
        ja: '父[ちち]の手術[しゅじゅつ]が無事[ぶじ]に終[お]わったと聞いて、心[こころ]から安心[あんしん]しました。',
        translation: ['Mendengar operasi ayah selesai dengan selamat, saya merasa lega sepenuh hati.', 'Hearing that my father’s surgery went safely, I felt deeply relieved.'],
      },
      {
        context: ['Menenangkan rekan', 'Reassuring a colleague'],
        ja: '資料[しりょう]はもう印刷[いんさつ]してありますから、安心[あんしん]してください。',
        translation: ['Materinya sudah saya cetak kok, jadi tenang saja ya.', 'The handouts are already printed, so please rest assured.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih lawan kata yang tepat untuk 心配[しんぱい] (khawatir).', 'Choose the direct antonym of 心配[しんぱい] (worry).'],
        '心配[しんぱい] ↔ （　）',
        [
          ['安心[あんしん]', '安心[あんしん]'],
          ['後悔[こうかい]', '後悔[こうかい]'],
          ['失敗[しっぱい]', '失敗[しっぱい]'],
          ['不運[ふうん]', '不運[ふうん]'],
        ],
        0,
        [
          ['Benar! 安心 (hati tenang/lega) adalah lawan kata alami dari 心配 (khawatir).', 'Correct! 安心 (relief/peace of mind) is the natural antonym of 心配 (worry).'],
          ['後悔 berarti penyesalan.', '後悔 means regret.'],
          ['失敗 berarti kegagalan.', '失敗 means failure.'],
          ['不運 berarti nasib buruk.', '不運 means bad luck.'],
        ],
      ),
      bilingualQ(
        ['Setelah mengetahui anak Anda tiba di rumah dengan selamat di tengah hujan deras, Anda merasa lega. Lengkapi kalimatnya.', 'After learning your child arrived home safely in heavy rain, you feel relieved. Complete the sentence.'],
        '無事[ぶじ]に着[つ]いたというメッセージが届[とど]いて、やっと（　）しました。',
        [
          ['安心[あんしん]', '安心[あんしん]'],
          ['故障[こしょう]', '故障[こしょう]'],
          ['反省[はんせい]', '反省[はんせい]'],
          ['無理[むり]', '無理[むり]'],
        ],
        0,
        [
          ['Tepat! やっと安心しました berarti “akhirnya saya merasa lega”.', 'Spot on! やっと安心しました means “I finally felt relieved”.'],
          ['故障 berarti kerusakan mesin.', '故障 means breakdown.'],
          ['反省 berarti introspeksi.', '反省 means self-reflection.'],
          ['無理 berarti memaksakan/mustahil.', '無理 means impossible/overdoing it.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V275',
    meaning: ['khawatir; cemas', 'worry; anxiety; to worry'],
    usage: [
      'Menyatakan rasa cemas terhadap keselamatan, kesehatan, atau hasil sesuatu (試験が心配だ = khawatir soal ujian, 心配をかける = membuat orang lain cemas, 心配しないで = jangan khawatir). Berfungsi sebagai nomina, kata sifat-な, dan verba する.',
      'Expresses worry or concern about safety, health, or outcomes (試験が心配だ = worried about the exam, 心配しないで = do not worry). Works as noun, na-adjective, and する verb.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '心配[しんぱい]しないでください', translation: ['jangan khawatir ya', 'please do not worry'] },
        { ja: '親[おや]に心配[しんぱい]をかける', translation: ['membuat orang tua khawatir', 'to cause one’s parents to worry'] },
      ],
      kanjiLinks: [
        { character: '心', meaning: ['hati', 'heart; mind'] },
        { character: '配', meaning: ['sebar; curahkan', 'distribute; attend to'] },
      ],
    },
    examples: [
      {
        context: ['Menghubungi orang tua', 'Calling parents'],
        ja: '遅[おそ]くなると母[はは]が心配[しんぱい]するので、先[さき]に電話[でんわ]しておきます。',
        translation: ['Kalau pulang larut ibu akan khawatir, jadi saya menelepon dulu sebelumnya.', 'My mother worries if I am late, so I will call her ahead of time.'],
      },
      {
        context: ['Menjelang presentasi', 'Before a presentation'],
        ja: '日本語[にほんご]でうまく発表[はっぴょう]できるか少[すこ]し心配[しんぱい]でしたが、練習[れんしゅう]どおりできました。',
        translation: ['Saya sempat agak khawatir bisa presentasi dengan baik dalam bahasa Jepang atau tidak, tapi ternyata berjalan sesuai latihan.', 'I was a bit worried about presenting in Japanese, yet it went just as I practiced.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 心配[しんぱい].', 'Choose the correct reading for 心配[しんぱい].'],
        '心配[しんぱい]',
        [
          ['しんぱい', 'しんぱい'],
          ['しんばい', 'しんばい'],
          ['しんはい', 'しんはい'],
          ['こころばい', 'こころばい'],
        ],
        0,
        [
          ['Benar! 心配 dibaca しんぱい (配 menjadi ぱい setelah ん).', 'Correct! 心配 is read しんぱい (配 becomes ぱい after ん).'],
          ['Setelah ん, はい menjadi ぱい (bukan ばい).', 'After ん, はい becomes ぱい (not ばい).'],
          ['Bukan しんはい.', 'Not しんはい.'],
          ['Memakai bacaan on-yomi しんぱい.', 'Uses on-yomi しんぱい.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Teman Anda tidak masuk kelas tiga hari tanpa kabar sehingga Anda cemas. Lengkapi kalimatnya.', 'Your friend has missed class for three days without word, so you feel worried. Complete the sentence.'],
        '鈴木[すずき]さんが三日[みっか]も休[やす]んでいるので、具合[ぐあい]が悪[わる]いのではないかと（　）しています。',
        [
          ['心配[しんぱい]', '心配[しんぱい]'],
          ['安心[あんしん]', '安心[あんしん]'],
          ['成功[せいこう]', '成功[せいこう]'],
          ['解決[かいけつ]', '解決[かいけつ]'],
        ],
        0,
        [
          ['Tepat! 心配しています berarti “saya sedang khawatir”.', 'Spot on! 心配しています means “I am worried”.'],
          ['安心しています berarti merasa lega.', '安心しています means feeling relieved.'],
          ['成功 berarti keberhasilan.', '成功 means success.'],
          ['解決 berarti penyelesaian.', '解決 means resolution.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V276',
    meaning: ['mau bagaimana lagi; tidak bisa diapa-apakan', 'it cannot be helped; nothing to be done'],
    usage: [
      'Ungkapan kultural yang sangat sering terdengar saat menerima kenyataan di luar kendali (seperti cuaca buruk atau hal yang sudah terlanjur terjadi: 仕方がないね = mau bagaimana lagi ya). Bentuk santainya しょうがない.',
      'A classic everyday expression for accepting situations beyond one’s control, such as bad weather or past events (仕方がないね = it cannot be helped). Casual variant: しょうがない.',
    ],
    guide: {
      pos: 'expression',
      collocations: [
        { ja: 'もう仕方[しかた]がない', translation: ['sudah tidak bisa diapa-apakan lagi', 'there is nothing to be done now'] },
        { ja: '天気[てんき]のことだから仕方[しかた]がない', translation: ['karena soal cuaca, mau bagaimana lagi', 'it is the weather, so it cannot be helped'] },
      ],
      kanjiLinks: [
        { character: '仕', meaning: ['lakukan', 'do; serve'] },
        { character: '方', meaning: ['cara', 'way; method'] },
      ],
    },
    examples: [
      {
        context: ['Ketinggalan kereta', 'Missing a train'],
        ja: '終電[しゅうでん]を逃[のが]してしまったので、仕方[しかた]がないからタクシーで帰[かえ]りました。',
        translation: ['Karena ketinggalan kereta terakhir, mau bagaimana lagi saya pulang naik taksi.', 'I missed the last train, so there was nothing for it but to take a taxi home.'],
      },
      {
        context: ['Menghibur teman', 'Comforting a friend'],
        ja: '台風[たいふう]で旅行[りょこう]が中止[ちゅうし]になったのは残念[ざんねん]だけど、安全[あんぜん]のためだから仕方[しかた]がないよ。',
        translation: ['Memang sayang liburannya batal karena topan, tapi demi keselamatan ya mau bagaimana lagi.', 'It is a shame the trip was canceled due to the typhoon, but it is for safety so it cannot be helped.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa arti ungkapan 仕方[しかた]がない?', 'What does the expression 仕方[しかた]がない mean?'],
        '仕方[しかた]がない',
        [
          ['mau bagaimana lagi / tidak ada cara lain', 'it cannot be helped / there is no other way'],
          ['tidak ada pekerjaan sama sekali', 'there is no work to do'],
          ['tidak punya waktu luang', 'having no free time'],
          ['tidak ada alasan yang jelas', 'having no clear reason'],
        ],
        0,
        [
          ['Benar! Secara harfiah “tidak ada cara (melakukannya)” → mau bagaimana lagi.', 'Correct! Literally “there is no way (to do it)” → it cannot be helped.'],
          ['Bukan berarti tidak ada pekerjaan.', 'Does not mean having no work.'],
          ['Tidak punya waktu adalah 時間がない.', 'No time is 時間がない.'],
          ['Tidak ada alasan adalah 理由がない.', 'No reason is 理由がない.'],
        ],
      ),
      bilingualQ(
        ['Karena sudah terlanjur hujan deras dan acara dibatalkan, Anda pasrah menerima keadaan. Lengkapi kalimatnya.', 'Since heavy rain forced the event to cancel, you accept that nothing can be done. Complete the sentence.'],
        '台風[たいふう]が来[き]てしまったのでは、延期[えんき]になっても（　）ですね。',
        [
          ['仕方[しかた]がない', '仕方[しかた]がない'],
          ['確信[かくしん]がある', '確信[かくしん]がある'],
          ['間[ま]に合[あ]う', '間[ま]に合[あ]う'],
          ['見[み]つかる', '見[み]つかる'],
        ],
        0,
        [
          ['Tepat! 仕方がないですね berarti “mau bagaimana lagi ya”.', 'Spot on! 仕方がないですね means “it really cannot be helped”.'],
          ['確信がある berarti punya keyakinan.', '確信がある means to be convinced.'],
          ['間に合う berarti sempat.', '間に合う means to be in time.'],
          ['見つかる berarti ketemu.', '見つかる means to be found.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V277',
    meaning: ['mustahil; tidak masuk akal; memaksakan diri', 'impossible; unreasonable; overdoing it'],
    usage: [
      'Memiliki dua nuansa penting: (1) sesuatu tidak mungkin dilakukan (一人では無理だ = tidak mungkin sendirian), dan (2) memaksakan kondisi fisik/waktu (無理をしないで = jangan memaksakan diri). Berfungsi sebagai kata sifat-な dan verba する.',
      'Carries two key nuances: (1) impossible/unreasonable (一人では無理だ = impossible alone), and (2) overexerting oneself (無理をしないで = do not push yourself too hard). Works as na-adjective and する verb.',
    ],
    guide: {
      pos: 'na-adj',
      collocations: [
        { ja: '無理[むり]をしないでください', translation: ['jangan memaksakan diri ya', 'please do not overdo it'] },
        { ja: '時間[じかん]的[てき]に無理[むり]', translation: ['secara waktu tidak mungkin', 'impossible given the time'] },
      ],
      kanjiLinks: [
        { character: '無', meaning: ['tiada; tanpa', 'without; none'] },
        { character: '理', meaning: ['logika; kewajaran', 'reason; logic'] },
      ],
    },
    examples: [
      {
        context: ['Menjaga kesehatan', 'Looking after health'],
        ja: 'まだ熱[ねつ]が下がっていないんですから、無理[むり]をして会社[かいしゃ]に行[い]かないでくださいね。',
        translation: ['Karena demamnya belum turun, jangan memaksakan diri berangkat ke kantor ya.', 'Your fever is not down yet, so please do not force yourself to go to work.'],
      },
      {
        context: ['Mengatur jadwal', 'Managing a schedule'],
        ja: '今日[きょう]中[じゅう]に百[ひゃく]ページ全部[ぜんぶ]翻訳[ほんやく]するのは、さすがに無理[むり]です。',
        translation: ['Menerjemahkan seratus halaman penuh dalam hari ini saja jelas mustahil.', 'Translating all one hundred pages by the end of today is honestly impossible.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa arti ungkapan sopan「無理[むり]をしないでください」?', 'What does the caring phrase 「無理[むり]をしないでください」 mean?'],
        '無理[むり]をしないでください',
        [
          ['jangan memaksakan diri / jaga kondisi Anda', 'please do not overdo it / do not push yourself'],
          ['tolong kerjakan lebih cepat', 'please work faster'],
          ['jangan lupa membawa payung', 'do not forget your umbrella'],
          ['tolong bayar di muka', 'please pay in advance'],
        ],
        0,
        [
          ['Benar! 無理をする berarti memaksakan diri melampaui batas tenaga/kemampuan.', 'Correct! 無理をする means overexerting or pushing yourself too hard.'],
          ['Justru kebalikannya—menganjurkan agar tidak memaksakan diri.', 'Quite the opposite—it urges taking it easy.'],
          ['Tidak berhubungan dengan payung.', 'Unrelated to umbrellas.'],
          ['Tidak berhubungan dengan pembayaran.', 'Unrelated to payment.'],
        ],
      ),
      bilingualQ(
        ['Teman mengajak Anda pergi malam ini, tetapi pekerjaan Anda masih menumpuk sehingga tidak memungkinkan. Lengkapi kalimatnya.', 'A friend invites you out tonight, but your workload makes it impossible. Complete the sentence.'],
        'ごめんね、今夜[こんや]は残業[ざんぎょう]があって、どうしても（　）なんだ。',
        [
          ['無理[むり]', '無理[むり]'],
          ['安心[あんしん]', '安心[あんしん]'],
          ['成功[せいこう]', '成功[せいこう]'],
          ['原因[げんいん]', '原因[げんいん]'],
        ],
        0,
        [
          ['Tepat! どうしても無理なんだ berarti “benar-benar tidak bisa / mustahil nih”.', 'Spot on! どうしても無理なんだ means “I just cannot make it work”.'],
          ['安心 berarti lega.', '安心 means relief.'],
          ['成功 berarti sukses.', '成功 means success.'],
          ['原因 berarti penyebab.', '原因 means cause.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V278',
    meaning: ['kalau bisa; jika memungkinkan', 'if possible; preferably'],
    usage: [
      'Berasal dari bentuk syarat できる (〜ば), dipakai untuk menyampaikan permintaan atau preferensi dengan lembut dan tidak memaksa (できれば窓側の席 = kalau bisa kursi dekat jendela, できれば早めに = kalau memungkinkan lebih awal).',
      'Derived from the conditional ば-form of できる; softens a request or preference politely without sounding demanding (できれば窓側の席 = a window seat if possible).',
    ],
    guide: {
      pos: 'adverb',
      collocations: [
        { ja: 'できれば早[はや]めに', translation: ['kalau bisa lebih awal', 'early, if possible'] },
        { ja: 'できれば窓側[まどがわ]の席[せき]', translation: ['kalau bisa kursi dekat jendela', 'a window seat, if possible'] },
      ],
    },
    examples: [
      {
        context: ['Pemesanan restoran', 'Restaurant booking'],
        ja: 'できれば静[しず]かな個室[こしつ]を予約[よやく]したいのですが、空[あ]いていますか。',
        translation: ['Kalau memungkinkan saya ingin memesan ruang privat yang tenang, apakah masih kosong?', 'If possible, I would like to reserve a quiet private room—is one available?'],
      },
      {
        context: ['Koordinasi kerja', 'Work coordination'],
        ja: 'お忙[いそが]しいところ恐縮[きょうしゅく]ですが、できれば金曜日[きんようび]までにお返事[へんじ]をいただけますか。',
        translation: ['Mohon maaf di tengah kesibukan Anda, kalau memungkinkan bisakah saya menerima balasannya sebelum Jumat?', 'Sorry to bother you while you are busy, but if possible could you reply by Friday?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Mengapa kata できれば sering dipakai sebelum menyampaikan permintaan?', 'Why is できれば often placed before a request?'],
        'できれば',
        [
          ['untuk menyampaikan keinginan dengan lembut (“kalau memungkinkan”)', 'to soften a preference politely (“if possible”)'],
          ['untuk memerintah dengan tegas', 'to give a strict command'],
          ['untuk menyatakan penolakan mutlak', 'to express an absolute refusal'],
          ['untuk menunjukkan kejadian masa lalu', 'to refer to a past event'],
        ],
        0,
        [
          ['Benar! できれば memberi ruang bagi lawan bicara sehingga permintaan terdengar sopan dan fleksibel.', 'Correct! できれば leaves room for the listener, making requests polite and flexible.'],
          ['Bukan perintah tegas.', 'Not a strict command.'],
          ['Bukan penolakan.', 'Not a refusal.'],
          ['Tidak menyatakan masa lalu.', 'Does not refer to the past.'],
        ],
      ),
      bilingualQ(
        ['Saat memesan tiket pesawat, Anda menyampaikan preferensi kursi lorong dengan sopan. Lengkapi kalimatnya.', 'When booking a flight, you politely mention your preference for an aisle seat. Complete the sentence.'],
        '（　）通路側[つうろがわ]の席[せき]をお願[ねが]いできますか。',
        [
          ['できれば', 'できれば'],
          ['ついに', 'ついに'],
          ['未[いま]だに', '未[いま]だに'],
          ['たびたび', 'たびたび'],
        ],
        0,
        [
          ['Tepat! できれば通路側の席 berarti “kalau memungkinkan, kursi dekat lorong”.', 'Spot on! できれば通路側の席 means “an aisle seat, if possible”.'],
          ['ついに berarti akhirnya.', 'ついに means finally.'],
          ['未だに berarti sampai sekarang masih.', '未だに means still / even now.'],
          ['たびたび berarti berkali-kali.', 'たびたび means repeatedly.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V279',
    meaning: ['perkiraan; dugaan; memprediksi', 'prediction; expectation; to anticipate'],
    usage: [
      'Menyatakan dugaan atau perkiraan tentang hasil pertandingan, penjualan, atau kejadian yang belum terjadi (予想が当たる = tebakan tepat, 予想以上に = melebihi perkiraan, 予想外 = di luar dugaan). Dapat menjadi verba する.',
      'Expresses predicting or anticipating an upcoming outcome (予想が当たる = prediction comes true, 予想以上に = more than expected, 予想外 = unexpected). Works as a する verb.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '予想[よそう]以上[いじょう]に', translation: ['melebihi perkiraan', 'more than expected'] },
        { ja: '予想[よそう]外[がい]の結果[けっか]', translation: ['hasil di luar dugaan', 'an unexpected result'] },
      ],
      kanjiLinks: [
        { character: '予', meaning: ['sebelumnya', 'beforehand'] },
        { character: '想', meaning: ['pikir; bayangkan', 'think; imagine'] },
      ],
    },
    examples: [
      {
        context: ['Ujian selesai', 'After an exam'],
        ja: '今年[ことし]のリスニング問題[もんだい]は、予想[よそう]していたよりずっと簡単[かんたん]でした。',
        translation: ['Soal menyimak tahun ini jauh lebih mudah daripada yang saya perkirakan.', 'This year’s listening section was much easier than I had expected.'],
      },
      {
        context: ['Acara bazar', 'Charity bazaar'],
        ja: '予想[よそう]以上[いじょう]にたくさんのお客[きゃく]さんが来[き]てくれて、お菓子[かし]が昼[ひる]過[す]ぎには売[う]り切[き]れました。',
        translation: ['Pengunjung yang datang jauh melebihi perkiraan, sehingga kue-kue sudah habis terjual lewat tengah hari.', 'Far more visitors came than expected, and the sweets sold out shortly after noon.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 予想[よそう].', 'Choose the correct reading for 予想[よそう].'],
        '予想[よそう]',
        [
          ['よそう', 'よそう'],
          ['よそ', 'よそ'],
          ['ようそう', 'ようそう'],
          ['よぞう', 'よぞう'],
        ],
        0,
        [
          ['Benar! 予想 dibaca よそう (よ pendek, そう panjang).', 'Correct! 予想 is read よそう (short よ, long そう).'],
          ['よそ berarti “tempat lain / luar” (余所).', 'よそ means elsewhere.'],
          ['予 dibaca よ pendek, bukan よう.', '予 is short よ, not よう.'],
          ['想 dibaca そう tanpa tenten.', '想 is unvoiced そう.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Restoran kecil itu ternyata jauh lebih enak daripada yang Anda bayangkan sebelumnya. Lengkapi kalimatnya.', 'The little restaurant turned out to be much better than you had anticipated. Complete the sentence.'],
        '最初[さいしょ]はあまり期待[きたい]していなかったのに、（　）以上[いじょう]においしかったです。',
        [
          ['予想[よそう]', '予想[よそう]'],
          ['後悔[こうかい]', '後悔[こうかい]'],
          ['事故[じこ]', '事故[じこ]'],
          ['故障[こしょう]', '故障[こしょう]'],
        ],
        0,
        [
          ['Tepat! 予想以上に berarti “melebihi perkiraan/dugaan”.', 'Spot on! 予想以上に means “beyond expectations”.'],
          ['後悔 berarti penyesalan.', '後悔 means regret.'],
          ['事故 berarti kecelakaan.', '事故 means accident.'],
          ['故障 berarti kerusakan.', '故障 means breakdown.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V280',
    meaning: ['nasib buruk; sial; kurang beruntung', 'bad luck; misfortune; unfortunate'],
    usage: [
      'Menyatakan kemalangan atau kesialan yang menimpa seseorang di luar kehendaknya (不運が重なる = kesialan datang bertubi-tubi, 不運な出来事 = peristiwa malang). Berfungsi sebagai nomina dan kata sifat-な; lawan kata dari 幸運 (keberuntungan).',
      'Refers to bad luck or misfortune outside one’s control (不運が重なる = streak of bad luck, 不運な出来事 = unfortunate incident). Noun and na-adjective; antonym of 幸運 (good fortune).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '不運[ふうん]が重[かさ]なる', translation: ['kesialan datang bertubi-tubi', 'bad luck piles up'] },
        { ja: '不運[ふうん]な出来事[できごと]', translation: ['kejadian yang tidak beruntung', 'an unfortunate incident'] },
      ],
      kanjiLinks: [
        { character: '不', meaning: ['tidak', 'not; un-'] },
        { character: '運', meaning: ['nasib; keberuntungan', 'luck; fortune'] },
      ],
    },
    examples: [
      {
        context: ['Hari yang sial', 'An unlucky day'],
        ja: '傘[かさ]を忘[わす]れた上[うえ]に電車[でんしゃ]まで止[と]まってしまい、今日[きょう]は本当[ほんとう]に不運[ふうん]な一日[いちにち]でした。',
        translation: ['Sudah lupa membawa payung, kereta pun berhenti beroperasi—hari ini benar-benar hari yang sial.', 'On top of forgetting my umbrella, the train stopped too—today was truly an unlucky day.'],
      },
      {
        context: ['Melihat sisi positif', 'Staying positive'],
        ja: '不運[ふうん]な事故[じこ]に遭[あ]いましたが、けがが軽[かる]くて済[す]んだのは幸[さいわ]いでした。',
        translation: ['Meski mengalami kecelakaan yang malang, untungnya lukanya hanya ringan.', 'It was an unfortunate accident, but thankfully the injury turned out to be minor.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 不運[ふうん].', 'Choose the correct reading for 不運[ふうん].'],
        '不運[ふうん]',
        [
          ['ふうん', 'ふうん'],
          ['ぶうん', 'ぶうん'],
          ['ふううん', 'ふううん'],
          ['ふおん', 'ふおん'],
        ],
        0,
        [
          ['Benar! 不運 dibaca ふうん.', 'Correct! 不運 is read ふうん.'],
          ['不 dibaca ふ (tanpa tenten) dalam 不運.', '不 is unvoiced ふ in 不運.'],
          ['Hanya dua bunyi う: ふ・う・ん.', 'Only ふ-う-ん.'],
          ['運 dibaca うん, bukan おん.', '運 is read うん, not おん.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Hari ini Anda mengalami dua kemalangan beruntun: ponsel jatuh dan ketinggalan bus terakhir. Lengkapi kalimatnya.', 'Today you hit two strokes of bad luck in a row: dropping your phone and missing the last bus. Complete the sentence.'],
        'スマホの画面[がめん]が割[わ]れた日[ひ]に財布[さいふ]まで落[お]とすなんて、（　）が重[かさ]なりました。',
        [
          ['不運[ふうん]', '不運[ふうん]'],
          ['成功[せいこう]', '成功[せいこう]'],
          ['安心[あんしん]', '安心[あんしん]'],
          ['解決[かいけつ]', '解決[かいけつ]'],
        ],
        0,
        [
          ['Tepat! 不運が重なる berarti kesialan datang bertubi-tubi.', 'Spot on! 不運が重なる means bad luck piled up.'],
          ['成功 berarti keberhasilan.', '成功 means success.'],
          ['安心 berarti rasa lega.', '安心 means relief.'],
          ['解決 berarti penyelesaian.', '解決 means resolution.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
];
