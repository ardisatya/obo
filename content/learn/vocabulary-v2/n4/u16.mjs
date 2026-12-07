// JLPT N4 Unit 16 — Pendapat, komunikasi & informasi (Opinions, Communication & Info)
// Single-source bilingual authored module (35 items: V526–V560).
import { bilingualQ } from '../bilingual-unit.mjs';

export default [
  {
    id: 'V526',
    meaning: ['pendapat; pandangan; gagasan', 'opinion; view; idea'],
    usage: [
      'Menyebut pandangan atau pemikiran seseorang terhadap suatu masalah, rencana, atau topik (意見を言う/述べる = menyampaikan pendapat, 意見を聞く = meminta pendapat, 意見が合う = sependapat).',
      'Refers to a person’s view or thoughts on an issue, plan, or topic (意見を言う/述べる = express an opinion, 意見を聞く = ask for opinions, 意見が合う = share the same view).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '会議[かいぎ]で率直[そっちょく]な意見[いけん]を述[の]べる', translation: ['menyampaikan pendapat jujur dalam rapat', 'to voice a frank opinion at a meeting'] },
        { ja: 'みんなから意見[いけん]を集[あつ]めて計画[けいかく]を決[き]める', translation: ['mengumpulkan pendapat dari semua orang untuk menentukan rencana', 'to gather opinions from everyone to decide the plan'] },
      ],
      nuance: [
        {
          compareTerm: '主張',
          compareReading: 'しゅちょう',
          diff: [
            '意見 bersifat netral untuk segala pandangan atau saran sehari-hari. 主張 lebih kuat dan tegas: menekankan pembelaan argumen, hak, atau pendirian tertentu di hadapan pihak lain.',
            '意見 is neutral and covers everyday thoughts or suggestions. 主張 is stronger and more assertive—insisting on an argument, position, or right.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '意', meaning: ['pikiran; maksud', 'mind; idea'] },
        { character: '見', meaning: ['pandangan; melihat', 'view; see'] },
      ],
    },
    examples: [
      {
        context: ['Diskusi tim', 'Team discussion'],
        ja: '新[あたら]しいプロジェクトについて、若手[わかて]の社員[しゃいん]からも自由[じゆう]に意見[いけん]を出[だ]してもらいました。',
        translation: ['Tentang proyek baru, kami meminta karyawan muda juga bebas mengemukakan pendapat.', 'Regarding the new project, we asked junior staff to share their opinions freely too.'],
      },
      {
        context: ['Memutuskan tujuan wisata', 'Planning a trip'],
        ja: '旅行[りょこう]先[さき]をめぐって家族[かぞく]の意見[いけん]が分[わ]かれましたが、最後[さいご]は海[うみ]に決[き]まりました。',
        translation: ['Pendapat keluarga sempat terbelah soal tujuan wisata, tetapi akhirnya diputuskan ke laut.', 'The family’s opinions were split on where to travel, but in the end we chose the beach.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 意見[いけん].', 'Choose the correct reading for 意見[いけん].'],
        '意見[いけん]',
        [
          ['いけん', 'いけん'],
          ['いみ', 'いみ'],
          ['いげん', 'いげん'],
          ['ぎけん', 'ぎけん'],
        ],
        0,
        [
          ['Benar! 意見 dibaca いけん.', 'Correct! 意見 is read いけん.'],
          ['いみ adalah 意味 (arti/makna).', 'いみ is 意味 (meaning).'],
          ['見 di sini dibaca けん tanpa tenten.', '見 is unvoiced けん here.'],
          ['意 dibaca い, bukan ぎ.', '意 is read い, not ぎ.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Sebelum memutuskan desain baru, ketua panitia ingin mendengar pandangan dari semua anggota. Lengkapi kalimatnya.', 'Before finalizing the new design, the committee chair wants to hear every member’s view. Complete the sentence.'],
        'デザインを決[き]める前[まえ]に、メンバー全員[ぜんいん]の（　）を聞[き]きたいと思[おも]います。',
        [
          ['意見[いけん]', '意見[いけん]'],
          ['通話[つうわ]', '通話[つうわ]'],
          ['語句[ごく]', '語句[ごく]'],
          ['誤解[ごかい]', '誤解[ごかい]'],
        ],
        0,
        [
          ['Benar! メンバー全員の意見を聞く berarti mendengarkan pendapat seluruh anggota.', 'Correct! メンバー全員の意見を聞く means hearing the opinions of all members.'],
          ['通話 adalah percakapan telepon.', '通話 means phone call.'],
          ['語句 adalah kata/frasa.', '語句 means words and phrases.'],
          ['誤解 adalah kesalahpahaman.', '誤解 means misunderstanding.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V527',
    meaning: ['persetujuan; setuju; mendukung', 'agreement; approval; favor'],
    usage: [
      'Menyatakan persetujuan atau dukungan terhadap suatu rencana, usulan, atau kebijakan (〜に賛成だ / 〜に賛成する). Perhatikan partikelnya selalu に untuk hal yang disetujui.',
      'Expresses agreement with or support for a plan, proposal, or policy (〜に賛成だ / 〜に賛成する). Always takes に for the proposal agreed with.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '新[あたら]しい提案[ていあん]に賛成[さんせい]する', translation: ['menyetujui usulan baru', 'to agree with the new proposal'] },
        { ja: '賛成[さんせい]意見[いけん]が多数[たすう]を占[し]める', translation: ['pendapat yang setuju menjadi mayoritas', 'favorable opinions make up the majority'] },
      ],
      trap: {
        wrong: ['この案を賛成します', 'この案を賛成します'],
        right: ['この案に賛成します', 'この案に賛成します'],
        note: [
          'Gunakan partikel に (案に賛成する), bukan を! Pola yang sama berlaku untuk lawannya 反対 (案に反対する).',
          'Always pair 賛成 with に (案に賛成する), never を! The same rule applies to its antonym 反対.',
        ],
      },
      kanjiLinks: [
        { character: '賛', meaning: ['mendukung; memuji', 'approve; support'] },
        { character: '成', meaning: ['mewujudkan; jadi', 'achieve; become'] },
      ],
    },
    examples: [
      {
        context: ['Pemungutan suara rapat', 'Meeting vote'],
        ja: 'リモートワークを週[しゅう]二日[ふつか]に増[ふ]やす案[あん]には、ほとんどの社員[しゃいん]が賛成[さんせい]しました。',
        translation: ['Hampir semua karyawan menyetujui usul menambah kerja jarak jauh menjadi dua hari seminggu.', 'Almost all employees agreed with the proposal to increase remote work to two days a week.'],
      },
      {
        context: ['Berbicara dengan orang tua', 'Talking with parents'],
        ja: '留学[りゅうがく]したいと話[はな]したら、両親[りょうしん]も笑顔[えがお]で賛成[さんせい]してくれました。',
        translation: ['Saat saya bilang ingin belajar di luar negeri, kedua orang tua saya pun menyetujuinya dengan tersenyum.', 'When I said I wanted to study abroad, my parents happily supported the idea.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih partikel yang tepat untuk "menyetujui rencana tersebut".', 'Choose the right particle for "to agree with that plan".'],
        '私[わたし]も田中[たなか]さんの計画[けいかく]（　）賛成[さんせい]です。',
        [
          ['に', 'に'],
          ['を', 'を'],
          ['で', 'で'],
          ['から', 'から'],
        ],
        0,
        [
          ['Benar! 賛成 selalu memakai partikel に (計画に賛成する/賛成だ).', 'Correct! 賛成 always takes に (計画に賛成する/賛成だ).'],
          ['賛成 tidak memakai partikel を.', '賛成 does not take を.'],
          ['で tidak dipakai untuk objek persetujuan.', 'で is not used to mark what you agree with.'],
          ['から berarti "dari / karena", bukan target persetujuan.', 'から means "from/because", not the object of agreement.'],
        ],
        { skill: 'form' },
      ),
      bilingualQ(
        ['Dalam musyawarah warga, ketua rapat meminta siapa saja yang mendukung pembangunan perpustakaan baru mengangkat tangan. Lengkapi kalimatnya.', 'At a town meeting, the chair asks everyone who supports building a new library to raise a hand. Complete the sentence.'],
        '駅前[えきまえ]に図書館[としょかん]を建[た]てる計画[けいかく]に（　）の方[かた]は、手[て]を挙[あ]げてください。',
        [
          ['賛成[さんせい]', '賛成[さんせい]'],
          ['誤解[ごかい]', '誤解[ごかい]'],
          ['伝言[でんごん]', '伝言[でんごん]'],
          ['返信[へんしん]', '返信[へんしん]'],
        ],
        0,
        [
          ['Benar! 計画に賛成の方 berarti pihak yang menyetujui rencana.', 'Correct! 計画に賛成の方 means those in favor of the plan.'],
          ['誤解 berarti kesalahpahaman.', '誤解 means misunderstanding.'],
          ['伝言 berarti pesan titipan.', '伝言 means message passed along.'],
          ['返信 berarti balasan pesan.', '返信 means reply.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V528',
    meaning: ['penolakan; menentang; kebalikan / arah berlawanan', 'opposition; objection; opposite'],
    usage: [
      'Memiliki dua penggunaan utama: (1) menentang suatu usul atau kebijakan (増税に反対する = menolak kenaikan pajak, lawan kata 賛成), dan (2) arah atau sisi yang berlawanan (反対側のホーム = peron seberang, 意味が反対だ = artinya berkebalikan).',
      'Has two major uses: (1) opposing a proposal or policy (増税に反対する = oppose a tax hike, antonym of 賛成), and (2) the opposite side/direction/meaning (反対側のホーム = opposite platform, 意味が反対だ = opposite meaning).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '公園[こうえん]を壊[こわ]す計画[けいかく]に反対[はんたい]する', translation: ['menentang rencana pembongkaran taman', 'to oppose the plan to tear down the park'] },
        { ja: 'うっかり反対[はんたい]方向[ほうこう]の電車[でんしゃ]に乗[の]る', translation: ['tidak sengaja naik kereta ke arah berlawanan', 'to accidentally board a train going the opposite way'] },
      ],
      kanjiLinks: [
        { character: '反', meaning: ['melawan; berbalik', 'oppose; reverse'] },
        { character: '対', meaning: ['berhadapan; lawan', 'against; pair'] },
      ],
    },
    examples: [
      {
        context: ['Rapat warga', 'Neighborhood meeting'],
        ja: '夜[よる]遅[おそ]くまで音[おと]がうるさくなるため、住民[じゅうみん]の多[おお]くが工場[こうじょう]の建設[けんせつ]に反対[はんたい]しました。',
        translation: ['Karena akan berisik sampai larut malam, banyak warga menentang pembangunan pabrik.', 'Because it would be noisy late into the night, many residents opposed building the factory.'],
      },
      {
        context: ['Naik kereta', 'Taking the train'],
        ja: '急[いそ]いで乗[の]ったら、目的地[もくてきち]とは反対[はんたい]方向[ほうこう]の電車[でんしゃ]でした。',
        translation: ['Saat buru-buru naik, ternyata keretanya menuju arah berlawanan dari tujuan saya.', 'I rushed onto the train only to realize it was heading in the opposite direction of my destination.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 反対[はんたい].', 'Choose the correct reading for 反対[はんたい].'],
        '反対[はんたい]',
        [
          ['はんたい', 'はんたい'],
          ['ばんだい', 'ばんだい'],
          ['はんつい', 'はんつい'],
          ['さんせい', 'さんせい'],
        ],
        0,
        [
          ['Benar! 反対 dibaca はんたい.', 'Correct! 反対 is read はんたい.'],
          ['反 dan 対 keduanya tidak bersuara di sini (はんたい).', 'Neither 反 nor 対 is voiced here (はんたい).'],
          ['対 dibaca たい, bukan つい.', '対 is read たい here, not つい.'],
          ['さんせい adalah 賛成 (setuju), lawan kata 反対.', 'さんせい is 賛成 (agree), the opposite of 反対.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda turun di sisi jalan yang salah, padahal toko buku tujuan berada tepat di seberangnya. Lengkapi kalimatnya.', 'You got off on the wrong side of the street while the bookstore is right across from you. Complete the sentence.'],
        'お探[さが]しの本屋[ほんや]は、この道[みち]の（　）側[がわ]にありますよ。',
        [
          ['反対[はんたい]', '反対[はんたい]'],
          ['賛成[さんせい]', '賛成[さんせい]'],
          ['発言[はつげん]', '発言[はつげん]'],
          ['報告[ほうこく]', '報告[ほうこく]'],
        ],
        0,
        [
          ['Benar! 反対側 berarti sisi seberang / sisi berlawanan.', 'Correct! 反対側 means the opposite side.'],
          ['賛成 berarti persetujuan.', '賛成 means agreement.'],
          ['発言 berarti pernyataan.', '発言 means remark/statement.'],
          ['報告 berarti laporan.', '報告 means report.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V529',
    meaning: ['klaim; argumen; pendirian yang ditegaskan', 'assertion; claim; insistence'],
    usage: [
      'Menyatakan pendapat, hak, atau argumen yang dikemukakan secara kuat dan dipertahankan agar diakui orang lain (権利を主張する = menuntut/menegaskan hak, 自分の考えを主張する = mempertahankan pendirian sendiri). Dapat ditambah する.',
      'Refers to strongly asserting one’s argument, viewpoint, or rights so others recognize them (権利を主張する = assert one’s rights, 自分の考えを主張する = insist on one’s view). Pairs with する.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: 'データをもとに自分[じぶん]の立場[たちば]を主張[しゅちょう]する', translation: ['mempertahankan argumen sendiri berdasarkan data', 'to assert one’s position based on data'] },
        { ja: '双方[そうほう]の主張[しゅちょう]が食[く]い違[ちが]う', translation: ['klaim kedua belah pihak saling bertentangan', 'the claims of both sides conflict'] },
      ],
      kanjiLinks: [
        { character: '主', meaning: ['utama; pokok', 'main; chief'] },
        { character: '張', meaning: ['membentangkan; menegaskan', 'stretch; insist'] },
      ],
    },
    examples: [
      {
        context: ['Debat kelas', 'Class debate'],
        ja: 'ディベートでは、自分[じぶん]の主張[しゅちょう]だけでなく相手[あいて]の意見[いけん]もしっかり聞[き]く必要[ひつよう]があります。',
        translation: ['Dalam debat, selain menyampaikan argumen sendiri, kita juga perlu menyimak pendapat lawan bicara dengan baik.', 'In a debate, you need to listen closely to the other side’s views, not just press your own claim.'],
      },
      {
        context: ['Membaca tajuk rencana', 'Reading an editorial'],
        ja: 'この記事[きじ]の筆者[ひっしゃ]は、子供[こども]の読書[どくしょ]時間[じかん]を増[ふ]やすべきだと主張[しゅちょう]しています。',
        translation: ['Penulis artikel ini berargumen bahwa waktu membaca anak-anak harus ditambah.', 'The author of this article argues that children’s reading time should be increased.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 主張[しゅちょう].', 'Choose the correct reading for 主張[しゅちょう].'],
        '主張[しゅちょう]',
        [
          ['しゅちょう', 'しゅちょう'],
          ['しゅうちょう', 'しゅうちょう'],
          ['しゅちょ', 'しゅちょ'],
          ['すちょう', 'すちょう'],
        ],
        0,
        [
          ['Benar! 主張 dibaca しゅちょう (しゅ pendek, ちょう panjang).', 'Correct! 主張 is read しゅちょう (short しゅ, long ちょう).'],
          ['主 dibaca pendek しゅ, bukan しゅう.', '主 has a short vowel しゅ, not しゅう.'],
          ['張 dibaca panjang ちょう, bukan ちょ.', '張 has a long vowel ちょう, not ちょ.'],
          ['主 dibaca しゅ, bukan す.', '主 is read しゅ, not す.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Dalam diskusi, dua pihak bersikeras pada argumen masing-masing sehingga kesepakatan sulit dicapai. Lengkapi kalimatnya.', 'In a discussion, both sides insist on their own arguments, making agreement hard to reach. Complete the sentence.'],
        'お互[たが]いに自分[じぶん]の（　）ばかりを繰[く]り返[かえ]していては、話[はなし]がまとまりません。',
        [
          ['主張[しゅちょう]', '主張[しゅちょう]'],
          ['返信[へんしん]', '返信[へんしん]'],
          ['電話番号[でんわばんごう]', '電話番号[でんわばんごう]'],
          ['伝言[でんごん]', '伝言[でんごん]'],
        ],
        0,
        [
          ['Benar! 自分の主張ばかりを繰り返す berarti terus mengulang-ulang klaim/argumen sendiri.', 'Correct! 自分の主張ばかりを繰り返す means just repeating one’s own assertions.'],
          ['返信 adalah balasan pesan.', '返信 means reply.'],
          ['電話番号 adalah nomor telepon.', '電話番号 means phone number.'],
          ['伝言 adalah pesan titipan.', '伝言 means relayed message.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V530',
    meaning: ['usulan; saran; proposal', 'proposal; suggestion; offer'],
    usage: [
      'Menyebut ide atau rencana konkret yang diajukan dalam rapat, bisnis, maupun diskusi bersama agar dipertimbangkan (新しい案を提案する = mengusulkan rencana baru, 提案を受け入れる = menerima usulan). Dapat ditambah する.',
      'Refers to a concrete idea or plan put forward for consideration in meetings, business, or group planning (提案をする / 提案する = propose, 提案を受け入れる = accept a proposal).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: 'コストを下[さ]げる方法[ほうほう]を提案[ていあん]する', translation: ['mengusulkan cara menurunkan biaya', 'to propose a way to cut costs'] },
        { ja: 'すばらしい提案[ていあん]にみんなで拍手[はくしゅ]する', translation: ['semua orang bertepuk tangan atas usulan yang bagus', 'everyone applauds a great proposal'] },
      ],
      kanjiLinks: [
        { character: '提', meaning: ['mengajukan; mengangkat', 'propose; present'] },
        { character: '案', meaning: ['rencana; gagasan', 'plan; draft'] },
      ],
    },
    examples: [
      {
        context: ['Rapat panitia', 'Committee meeting'],
        ja: '会場[かいじょう]が狭[せま]いので、オンライン参加[さんか]も認[みと]めてはどうかと提案[ていあん]しました。',
        translation: ['Karena ruangannya sempit, saya mengusulkan agar partisipasi daring juga diizinkan.', 'Since the venue is small, I suggested allowing online participation too.'],
      },
      {
        context: ['Di tempat kerja', 'At work'],
        ja: 'お客様[きゃくさま]の要望[ようぼう]に合[あ]わせて、三[みっ]つのプランを提案[ていあん]しました。',
        translation: ['Saya mengajukan tiga pilihan paket sesuai permintaan pelanggan.', 'I proposed three plans tailored to the client’s requests.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 提案[ていあん].', 'Choose the correct reading for 提案[ていあん].'],
        '提案[ていあん]',
        [
          ['ていあん', 'ていあん'],
          ['だいあん', 'だいあん'],
          ['てあん', 'てあん'],
          ['てんあん', 'てんあん'],
        ],
        0,
        [
          ['Benar! 提案 dibaca ていあん.', 'Correct! 提案 is read ていあん.'],
          ['提 dibaca てい, bukan だい (代案 adalah rencana pengganti).', '提 is read てい, not だい (代案 means alternative plan).'],
          ['提 dibaca panjang てい, bukan て.', '提 is てい, not て.'],
          ['提 dibaca てい, bukan てん.', '提 is read てい, not てん.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Saat merencanakan acara perpisahan, Anda menyarankan ide mengadakan piknik di taman. Lengkapi kalimatnya.', 'While planning a farewell party, you put forward the idea of having a picnic in the park. Complete the sentence.'],
        '送別会[そうべつかい]はレストランではなく公園[こうえん]でピクニックにしようと（　）しました。',
        [
          ['提案[ていあん]', '提案[ていあん]'],
          ['誤解[ごかい]', '誤解[ごかい]'],
          ['通話[つうわ]', '通話[つうわ]'],
          ['返信[へんしん]', '返信[へんしん]'],
        ],
        0,
        [
          ['Benar! 〜しようと提案しました berarti mengusulkan ide tersebut.', 'Correct! 〜しようと提案しました means proposed doing that.'],
          ['誤解 berarti salah paham.', '誤解 means misunderstanding.'],
          ['通話 berarti menelepon.', '通話 means phone call.'],
          ['返信 berarti membalas pesan.', '返信 means reply.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V531',
    meaning: ['pesan titipan; pesan yang diteruskan', 'verbal message; relayed message'],
    usage: [
      'Menyebut pesan yang dititipkan lewat pihak ketiga (resepsionis, rekan kerja, anggota keluarga, atau mesin penjawab) ketika orang yang dituju sedang tidak ada (伝言を残す = meninggalkan pesan, 伝言を頼む = menitip pesan).',
      'Refers to a message left with a third party (receptionist, coworker, family member, or voicemail) when the intended person is unavailable (伝言を残す = leave a message, 伝言を頼む = ask someone to pass on a message).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '席[せき]を外[はず]していた同僚[どうりょう]に伝言[でんごん]を預[あず]かる', translation: ['menerima titipan pesan untuk rekan kerja yang sedang keluar', 'to take a message for a coworker who stepped away'] },
        { ja: '受付[うけつけ]で伝言[でんごん]をお願[ねが]いする', translation: ['menitipkan pesan di meja resepsionis', 'to leave a message at the front desk'] },
      ],
      kanjiLinks: [
        { character: '伝', meaning: ['menyampaikan; meneruskan', 'convey; pass on'] },
        { character: '言', meaning: ['kata; ucapan', 'word; speech'] },
      ],
    },
    examples: [
      {
        context: ['Di telepon kantor', 'Office phone call'],
        ja: '山田[やまだ]はただいま会議中[かいぎちゅう]ですが、何[なに]かご伝言[でんごん]はございますか。',
        translation: ['Pak Yamada saat ini sedang rapat; apakah ada pesan yang ingin dititipkan?', 'Mr. Yamada is in a meeting right now—may I take a message?'],
      },
      {
        context: ['Di rumah', 'At home'],
        ja: '姉[あね]から「今夜[こんや]は遅[おそ]くなる」という伝言[でんごん]を母[はは]に伝[つた]えました。',
        translation: ['Saya meneruskan pesan titipan dari kakak kepada ibu bahwa malam ini ia akan pulang telat.', 'I passed along my sister’s message to Mom that she’ll be home late tonight.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 伝言[でんごん].', 'Choose the correct reading for 伝言[でんごん].'],
        '伝言[でんごん]',
        [
          ['でんごん', 'でんごん'],
          ['でんげん', 'でんげん'],
          ['でんこと', 'でんこと'],
          ['つたごん', 'つたごん'],
        ],
        0,
        [
          ['Benar! 伝言 dibaca でんごん.', 'Correct! 伝言 is read でんごん.'],
          ['でんげん adalah 電源 (daya listrik), bukan 伝言!', 'でんげん is 電源 (power supply), not 伝言!'],
          ['言 di kata ini dibaca ごん, bukan こと.', '言 is read ごん here, not こと.'],
          ['伝 memakai bacaan on でん, bukan kun つた.', '伝 takes its on-reading でん here, not つた.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda menelepon kantor tetapi rekan yang dicari sedang istirahat makan siang, jadi Anda menitipkan pesan kepada penerima telepon. Lengkapi kalimatnya.', 'You call the office and your colleague is out for lunch, so you ask the person answering to pass on a message. Complete the sentence.'],
        '佐藤[さとう]さんが戻[もど]ったら折[お]り返[かえ]し電話[でんわ]してほしいと、（　）をお願[ねが]いしました。',
        [
          ['伝言[でんごん]', '伝言[でんごん]'],
          ['話題[わだい]', '話題[わだい]'],
          ['語句[ごく]', '語句[ごく]'],
          ['意図[いと]', '意図[いと]'],
        ],
        0,
        [
          ['Benar! 伝言をお願いする berarti meminta tolong menitipkan pesan.', 'Correct! 伝言をお願いする means asking someone to relay a message.'],
          ['話題 adalah topik pembicaraan.', '話題 means topic of conversation.'],
          ['語句 adalah kata/frasa.', '語句 means words/phrases.'],
          ['意図 adalah maksud/niat.', '意図 means intention.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V532',
    meaning: ['percakapan; obrolan', 'conversation; chat'],
    usage: [
      'Menyebut percakapan dua orang atau lebih dalam situasi sehari-hari maupun pembelajaran bahasa (日常会話 = percakapan sehari-hari, 会話が弾む = obrolan mengalir seru, 英会話 = percakapan bahasa Inggris). Dapat ditambah する.',
      'Refers to everyday spoken conversation between two or more people as well as language conversation practice (日常会話 = daily conversation, 会話が弾む = conversation gets lively). Pairs with する.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '初対面[しょたいめん]の人[ひと]と自然[しぜん]に会話[かいわ]を続[つづ]ける', translation: ['melanjutkan percakapan secara alami dengan orang yang baru dikenal', 'to keep a natural conversation going with someone you just met'] },
        { ja: '家族[かぞく]で食卓[しょくたく]を囲[かこ]んで会話[かいわ]を楽[たの]しむ', translation: ['menikmati obrolan keluarga di meja makan', 'to enjoy conversation around the family dinner table'] },
      ],
      nuance: [
        {
          compareTerm: '対話',
          compareReading: 'たいわ',
          diff: [
            '会話 adalah percakapan biasa sehari-hari (obrolan santai, latihan bicara bahasa asing). 対話 bernuansa lebih serius dan mendalam: dialog dua pihak untuk saling memahami, menyelesaikan konflik, atau bertukar gagasan penting.',
            '会話 is ordinary everyday conversation or language practice. 対話 is deeper and more deliberate—a dialogue aimed at mutual understanding or resolving differences.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '会', meaning: ['bertemu', 'meet'] },
        { character: '話', meaning: ['berbicara; cerita', 'talk; story'] },
      ],
    },
    examples: [
      {
        context: ['Belajar bahasa Jepang', 'Studying Japanese'],
        ja: '文法[ぶんぽう]だけでなく、実際[じっさい]に声[こえ]を出[だ]して会話[かいわ]の練習[れんしゅう]をすると上達[じょうたつ]が早[はや]いです。',
        translation: ['Tidak hanya tata bahasa, berlatih percakapan dengan bersuara langsung membuat kemajuan lebih cepat.', 'Practicing conversation out loud—not just grammar—helps you improve much faster.'],
      },
      {
        context: ['Di kafe', 'At a cafe'],
        ja: '久[ひさ]しぶりに会[あ]った高校[こうこう]の同級生[どうきゅうせい]と、三時間[さんじかん]も会話[かいわ]が弾[はず]みました。',
        translation: ['Obrolan saya dengan teman SMA yang lama tak berjumpa mengalir seru sampai tiga jam.', 'Conversation flowed non-stop for three hours with my high school classmate whom I hadn’t seen in ages.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 会話[かいわ].', 'Choose the correct reading for 会話[かいわ].'],
        '会話[かいわ]',
        [
          ['かいわ', 'かいわ'],
          ['かいはなし', 'かいはなし'],
          ['あいわ', 'あいわ'],
          ['たいわ', 'たいわ'],
        ],
        0,
        [
          ['Benar! 会話 dibaca かいわ.', 'Correct! 会話 is read かいわ.'],
          ['話 di kata majemuk ini memakai bacaan on わ, bukan はなし.', '話 takes its on-reading わ here, not はなし.'],
          ['会 memakai bacaan on かい, bukan あい.', '会 takes its on-reading かい here, not あい.'],
          ['たいわ adalah bacaan 対話 (dialog).', 'たいわ is the reading of 対話 (dialogue).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda mendaftar kelas khusus untuk melatih kemampuan berbicara sehari-hari dengan penutur asli. Lengkapi kalimatnya.', 'You sign up for a class focused on practicing everyday spoken interaction with native speakers. Complete the sentence.'],
        '日本[にほん]で生活[せいかつ]する予定[よてい]なので、日常[にちじょう]（　）のクラスに入[はい]りました。',
        [
          ['会話[かいわ]', '会話[かいわ]'],
          ['報告[ほうこく]', '報告[ほうこく]'],
          ['主張[しゅちょう]', '主張[しゅちょう]'],
          ['反対[はんたい]', '反対[はんたい]'],
        ],
        0,
        [
          ['Benar! 日常会話 berarti percakapan sehari-hari.', 'Correct! 日常会話 means everyday conversation.'],
          ['報告 berarti laporan.', '報告 means report.'],
          ['主張 berarti klaim/argumen.', '主張 means assertion.'],
          ['反対 berarti penolakan.', '反対 means opposition.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V533',
    meaning: ['dialog; pembicaraan mendalam antarpihak', 'dialogue; face-to-face discussion'],
    usage: [
      'Menyebut percakapan tatap muka yang sungguh-sungguh untuk saling mendengarkan, membangun pemahaman, atau mencari solusi bersama antarindividu, warga, maupun negara (対話を重視する = mengutamakan dialog). Dapat ditambah する.',
      'Refers to purposeful two-way dialogue aimed at mutual understanding or resolving issues between individuals, communities, or nations (対話を重視する = value dialogue). Pairs with する.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '立場[たちば]の違[ちが]う人[ひと]と丁寧[ていねい]に対話[たいわ]を重[かさ]ねる', translation: ['terus berdialog dengan saksama bersama pihak yang berbeda pandangan', 'to hold careful, repeated dialogue with people of different viewpoints'] },
        { ja: '住民[じゅうみん]との対話[たいわ]の場[ば]を設[もう]ける', translation: ['menyediakan forum dialog bersama warga', 'to create a forum for dialogue with residents'] },
      ],
      kanjiLinks: [
        { character: '対', meaning: ['berhadapan; saling', 'face; opposite'] },
        { character: '話', meaning: ['berbicara', 'speak; talk'] },
      ],
    },
    examples: [
      {
        context: ['Berita masyarakat', 'Community news'],
        ja: '市長[しちょう]は計画[けいかく]を進[すす]める前[まえ]に、市民[しみん]との対話[たいわ]を大切[たいせつ]にしたいと述[の]べました。',
        translation: ['Wali kota menyatakan ingin mengutamakan dialog dengan warga sebelum melanjutkan rencana tersebut.', 'The mayor stated a desire to prioritize dialogue with citizens before moving forward with the plan.'],
      },
      {
        context: ['Hubungan keluarga', 'Family relationships'],
        ja: '忙[いそが]しくても、親子[おやこ]の対話[たいわ]の時間[じかん]を毎日[まいにち]少[すこ]しずつ作[つく]るようにしています。',
        translation: ['Meskipun sibuk, saya berusaha menyisihkan sedikit waktu setiap hari untuk berdialog dengan anak.', 'Even when busy, I try to make a little time each day for parent-child dialogue.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 対話[たいわ].', 'Choose the correct reading for 対話[たいわ].'],
        '対話[たいわ]',
        [
          ['たいわ', 'たいわ'],
          ['だいわ', 'だいわ'],
          ['ついわ', 'ついわ'],
          ['かいわ', 'かいわ'],
        ],
        0,
        [
          ['Benar! 対話 dibaca たいわ.', 'Correct! 対話 is read たいわ.'],
          ['対 dibaca たい tanpa tenten.', '対 is unvoiced たい.'],
          ['Di kata ini 対 dibaca たい, bukan つい.', '対 is read たい here, not つい.'],
          ['かいわ adalah bacaan 会話.', 'かいわ is the reading of 会話.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Dua kelompok yang berselisih memutuskan tidak saling menyalahkan, melainkan terus mencari jalan tengah lewat dialog langsung. Lengkapi kalimatnya.', 'Two disagreeing groups decide not to blame each other, but to seek common ground through ongoing dialogue. Complete the sentence.'],
        '問題[もんだい]を解決[かいけつ]するためには、相手[あいて]を責[せ]めるのではなく（　）を続[つづ]けることが大切[たいせつ]です。',
        [
          ['対話[たいわ]', '対話[たいわ]'],
          ['返信[へんしん]', '返信[へんしん]'],
          ['語句[ごく]', '語句[ごく]'],
          ['電話番号[でんわばんごう]', '電話番号[でんわばんごう]'],
        ],
        0,
        [
          ['Benar! 対話を続ける berarti melanjutkan dialog untuk saling memahami.', 'Correct! 対話を続ける means continuing dialogue to reach understanding.'],
          ['返信 adalah balasan pesan.', '返信 means reply.'],
          ['語句 adalah kata/frasa.', '語句 means words/phrases.'],
          ['電話番号 adalah nomor telepon.', '電話番号 means phone number.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V534',
    meaning: ['pernyataan; komentar resmi (dalam rapat / forum)', 'statement; remark; speaking up (in a meeting)'],
    usage: [
      'Menyebut ucapan atau pernyataan yang disampaikan secara terbuka dalam rapat, diskusi, wawancara, atau sidang (会議で発言する = berbicara/menyampaikan pernyataan di rapat, 発言を控える = menahan diri dari berkomentar). Dapat ditambah する.',
      'Refers to speaking up or making a remark in a formal setting such as a meeting, discussion, or press conference (会議で発言する = speak at a meeting, 発言を控える = refrain from commenting). Pairs with する.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '会議[かいぎ]で積極的[せっきょくてき]に発言[はつげん]する', translation: ['aktif berbicara menyampaikan pendapat dalam rapat', 'to speak up actively in a meeting'] },
        { ja: '司会者[しかいしゃ]が参加者[さんかしゃ]に発言[はつげん]を求[もと]める', translation: ['moderator meminta peserta menyampaikan pernyataan', 'the moderator invites participants to speak'] },
      ],
      kanjiLinks: [
        { character: '発', meaning: ['mengeluarkan; memancarkan', 'emit; express'] },
        { character: '言', meaning: ['ucapan; kata', 'word; speech'] },
      ],
    },
    examples: [
      {
        context: ['Di rapat kantor', 'In an office meeting'],
        ja: '新入[しんにゅう]社員[しゃいん]のころは緊張[きんちょう]して、会議[かいぎ]でなかなか発言[はつげん]できませんでした。',
        translation: ['Waktu masih karyawan baru saya gugup sehingga sulit angkat bicara di rapat.', 'When I was a new hire, I was too nervous to speak up in meetings.'],
      },
      {
        context: ['Konferensi pers', 'Press conference'],
        ja: '代表者[だいひょうしゃ]の不用意[ふようい]な発言[はつげん]が誤解[ごかい]を招[まね]いてしまいました。',
        translation: ['Pernyataan yang kurang hati-hati dari perwakilan itu menimbulkan kesalahpahaman.', 'The representative’s careless remark led to a misunderstanding.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 発言[はつげん].', 'Choose the correct reading for 発言[はつげん].'],
        '発言[はつげん]',
        [
          ['はつげん', 'はつげん'],
          ['はつごん', 'はつごん'],
          ['はっけん', 'はっけん'],
          ['はつこと', 'はつこと'],
        ],
        0,
        [
          ['Benar! 発言 dibaca はつげん.', 'Correct! 発言 is read はつげん.'],
          ['言 di sini dibaca げん (seperti 言語), bukan ごん (伝言).', '言 is read げん here (as in 言語), not ごん (as in 伝言).'],
          ['はっけん adalah 発見 (penemuan).', 'はっけん is 発見 (discovery).'],
          ['言 memakai bacaan on げん, bukan kun こと.', '言 takes its on-reading げん here, not こと.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Di rapat daring, Anda menekan tombol angkat tangan sebelum mulai berbicara agar tidak memotong pembicaraan orang lain. Lengkapi kalimatnya.', 'In an online meeting, you click the raise-hand button before speaking so you do not interrupt anyone. Complete the sentence.'],
        'オンライン会議[かいぎ]では、挙手[きょしゅ]ボタンを押[お]してから（　）するルールになっています。',
        [
          ['発言[はつげん]', '発言[はつげん]'],
          ['通話[つうわ]', '通話[つうわ]'],
          ['返信[へんしん]', '返信[へんしん]'],
          ['伝言[でんごん]', '伝言[でんごん]'],
        ],
        0,
        [
          ['Benar! 会議で発言する berarti angkat bicara / menyampaikan pernyataan di rapat.', 'Correct! 会議で発言する means speaking up in a meeting.'],
          ['通話 berarti percakapan telepon.', '通話 means phone call.'],
          ['返信 berarti membalas pesan.', '返信 means replying to a message.'],
          ['伝言 berarti pesan titipan.', '伝言 means leaving a relayed message.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V535',
    meaning: ['kata dan frasa; kosakata dalam teks', 'words and phrases; wording'],
    usage: [
      'Menyebut satuan kata atau gabungan kata (frasa) di dalam teks bacaan, soal ujian, kamus, atau tulisan resmi (適切な語句を選ぶ = memilih kata/frasa yang tepat, 語句の意味を調べる = mencari arti kata/frasa).',
      'Refers to individual words or short phrases in a text, exam question, or dictionary (適切な語句を選ぶ = choose the right word/phrase, 語句の意味を調べる = look up the meaning of a phrase).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '空欄[くうらん]に入[はい]る適切[てきせつ]な語句[ごく]を選[えら]ぶ', translation: ['memilih kata atau frasa yang tepat untuk mengisi bagian kosong', 'to choose the appropriate word or phrase for the blank'] },
        { ja: '分[わ]からない語句[ごく]に線[せん]を引[ひ]いて辞書[じしょ]で調[しら]べる', translation: ['menggarisbawahi kata/frasa yang tidak dipahami dan mencarinya di kamus', 'to underline unfamiliar words and phrases and look them up'] },
      ],
      kanjiLinks: [
        { character: '語', meaning: ['kata; bahasa', 'word; language'] },
        { character: '句', meaning: ['frasa; klausa', 'phrase; clause'] },
      ],
    },
    examples: [
      {
        context: ['Soal ujian bahasa', 'Language exam'],
        ja: '次[つぎ]の文章[ぶんしょう]を読[よ]んで、下線[かせん]の語句[ごく]と最[もっと]も意味[いみ]が近[ちか]いものを選[えら]びなさい。',
        translation: ['Bacalah teks berikut lalu pilih yang maknanya paling dekat dengan kata/frasa bergaris bawah.', 'Read the following passage and choose the option closest in meaning to the underlined word or phrase.'],
      },
      {
        context: ['Mengedit artikel', 'Editing an article'],
        ja: '専門[せんもん]的[てき]すぎる語句[ごく]は、読者[どくしゃ]に分[わ]かりやすい言葉[ことば]に言[い]い換[か]えました。',
        translation: ['Kata dan frasa yang terlalu teknis saya ganti dengan ungkapan yang mudah dipahami pembaca.', 'I rephrased overly technical words and phrases into language readers can easily understand.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 語句[ごく].', 'Choose the correct reading for 語句[ごく].'],
        '語句[ごく]',
        [
          ['ごく', 'ごく'],
          ['ごぐ', 'ごぐ'],
          ['ことく', 'ことく'],
          ['ごうく', 'ごうく'],
        ],
        0,
        [
          ['Benar! 語句 dibaca ごく.', 'Correct! 語句 is read ごく.'],
          ['句 dibaca く tanpa tenten.', '句 is unvoiced く.'],
          ['語 memakai bacaan on ご.', '語 takes its on-reading ご.'],
          ['語 dibaca pendek ご, bukan ごう.', '語 has a short vowel ご, not ごう.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Saat membaca novel Jepang, Anda mencatat kata dan frasa baru di buku catatan untuk dihafalkan. Lengkapi kalimatnya.', 'While reading a Japanese novel, you jot down unfamiliar words and phrases in a notebook to memorize. Complete the sentence.'],
        '小説[しょうせつ]を読[よ]んでいて知[し]らない（　）が出[で]てきたら、ノートにメモしています。',
        [
          ['語句[ごく]', '語句[ごく]'],
          ['賛成[さんせい]', '賛成[さんせい]'],
          ['通話[つうわ]', '通話[つうわ]'],
          ['伝言[でんごん]', '伝言[でんごん]'],
        ],
        0,
        [
          ['Benar! 知らない語句 berarti kata atau frasa yang belum diketahui.', 'Correct! 知らない語句 means unfamiliar words or phrases.'],
          ['賛成 berarti persetujuan.', '賛成 means agreement.'],
          ['通話 berarti panggilan telepon.', '通話 means phone call.'],
          ['伝言 berarti pesan titipan.', '伝言 means relayed message.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V536',
    meaning: ['ungkapan; ekspresi; cara mengungkapkan', 'expression; phrasing; representation'],
    usage: [
      'Menyebut baik ungkapan bahasa (丁寧な表現 = ungkapan sopan, 自然な表現 = ungkapan alami) maupun ekspresi perasaan/seni melalui musik, lukisan, atau tarian (気持ちを表現する = mengekspresikan perasaan). Dapat ditambah する.',
      'Refers both to verbal phrasing (丁寧な表現 = polite expression, 自然な表現 = natural wording) and to expressing emotions or ideas through art, music, or action (気持ちを表現する). Pairs with する.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '感謝[かんしゃ]の気持[きも]ちを言葉[ことば]で表現[ひょうげん]する', translation: ['mengungkapkan rasa terima kasih dengan kata-kata', 'to express gratitude in words'] },
        { ja: '日本語[にほんご]の自然[しぜん]な表現[ひょうげん]を身[み]につける', translation: ['menguasai ungkapan bahasa Jepang yang alami', 'to master natural Japanese expressions'] },
      ],
      kanjiLinks: [
        { character: '表', meaning: ['permukaan; menampilkan', 'surface; express'] },
        { character: '現', meaning: ['muncul; wujud', 'appear; manifest'] },
      ],
    },
    examples: [
      {
        context: ['Menulis email bisnis', 'Writing a business email'],
        ja: '目上[めうえ]の人[ひと]に送[おく]るメールなので、失礼[しつれい]のない表現[ひょうげん]を使[つか]うよう気[き]をつけました。',
        translation: ['Karena email ini ditujukan kepada atasan, saya berhati-hati menggunakan ungkapan yang sopan.', 'Since I was emailing a superior, I took care to use respectful expressions.'],
      },
      {
        context: ['Di pameran lukisan', 'At an art exhibition'],
        ja: 'この画家[がか]は、海[うみ]の静[しず]けさを淡[あわ]い青色[あおいろ]だけで見事[みごと]に表現[ひょうげん]しています。',
        translation: ['Pelukis ini mengekspresikan ketenangan laut secara memukau hanya dengan warna biru lembut.', 'This painter brilliantly expresses the stillness of the sea using only pale shades of blue.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 表現[ひょうげん].', 'Choose the correct reading for 表現[ひょうげん].'],
        '表現[ひょうげん]',
        [
          ['ひょうげん', 'ひょうげん'],
          ['ひょげん', 'ひょげん'],
          ['ひょうけん', 'ひょうけん'],
          ['おもてげん', 'おもてげん'],
        ],
        0,
        [
          ['Benar! 表現 dibaca ひょうげん.', 'Correct! 表現 is read ひょうげん.'],
          ['表 dibaca panjang ひょう, bukan ひょ.', '表 has a long vowel ひょう, not ひょ.'],
          ['現 dibaca bersuara げん, bukan けん.', '現 is voiced げん, not けん.'],
          ['表 di kata majemuk ini memakai bacaan on ひょう, bukan おもて.', '表 takes its on-reading ひょう here, not おもて.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Saat menerjemahkan puisi, sulit mencari ungkapan bahasa lain yang mampu menangkap rasa haru aslinya. Lengkapi kalimatnya.', 'When translating a poem, it is hard to find wording in another language that captures the original emotion. Complete the sentence.'],
        'その感動[かんどう]をぴったり表[あらわ]す日本語[にほんご]の（　）がなかなか見[み]つかりませんでした。',
        [
          ['表現[ひょうげん]', '表現[ひょうげん]'],
          ['反対[はんたい]', '反対[はんたい]'],
          ['回答[かいとう]', '回答[かいとう]'],
          ['報告[ほうこく]', '報告[ほうこく]'],
        ],
        0,
        [
          ['Benar! ぴったり表す日本語の表現 berarti ungkapan bahasa Jepang yang tepat menggambarkan perasaan tersebut.', 'Correct! ぴったり表す日本語の表現 means a Japanese expression that captures it accurately.'],
          ['反対 berarti penolakan.', '反対 means opposition.'],
          ['回答 berarti tanggapan.', '回答 means response.'],
          ['報告 berarti laporan.', '報告 means report.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V537',
    meaning: ['maksud; niat; tujuan di balik ucapan/tindakan', 'intention; aim; purpose'],
    usage: [
      'Menyebut tujuan atau maksud tersembunyi di balik sebuah pertanyaan, karya, desain, atau tindakan (質問の意図 = maksud pertanyaan, 意図が伝わる = maksudnya tersampaikan, 意図的 = disengaja).',
      'Refers to the purpose or underlying intent behind a question, design, statement, or action (質問の意図 = intent of a question, 意図が伝わる = one’s intent gets across).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '相手[あいて]の発言[はつげん]の意図[いと]を正[ただ]しく理解[りかい]する', translation: ['memahami maksud pernyataan lawan bicara dengan benar', 'to understand the intention behind someone’s remark'] },
        { ja: '私[わたし]の意図[いと]とは違[ちが]う意味[いみ]で受[う]け取[と]られる', translation: ['ditangkap dengan makna yang berbeda dari maksud saya', 'to be taken differently from what I intended'] },
      ],
      kanjiLinks: [
        { character: '意', meaning: ['pikiran; niat', 'mind; intent'] },
        { character: '図', meaning: ['rencana; merancang', 'plan; design'] },
      ],
    },
    examples: [
      {
        context: ['Wawancara kerja', 'Job interview'],
        ja: '面接官[めんせつかん]の質問[しつもん]の意図[いと]を考[かんが]えてから答[こた]えるようにしました。',
        translation: ['Saya berusaha memikirkan maksud pertanyaan pewawancara terlebih dahulu sebelum menjawab.', 'I made sure to think about the intent behind the interviewer’s question before answering.'],
      },
      {
        context: ['Merancang poster', 'Designing a poster'],
        ja: 'シンプルで読[よ]みやすいデザインにしたいという意図[いと]で、色[いろ]を二色[にしょく]に絞[しぼ]りました。',
        translation: ['Dengan maksud membuat desain sederhana dan mudah dibaca, saya membatasi warna menjadi dua saja.', 'Intending to keep the design simple and readable, I limited the palette to two colors.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih kanji yang tepat untuk kata いと yang berarti "maksud/niat".', 'Choose the right kanji for いと meaning "intention".'],
        'そのルールを作[つく]った（　）を説明[せつめい]してください。',
        [
          ['意図[いと]', '意図[いと]'],
          ['糸[いと]', '糸[いと]'],
          ['意見[いけん]', '意見[いけん]'],
          ['話題[わだい]', '話題[わだい]'],
        ],
        0,
        [
          ['Benar! 意図 (いと) berarti maksud atau tujuan dibuatnya aturan tersebut.', 'Correct! 意図 (いと) means the intention behind creating that rule.'],
          ['糸 juga dibaca いと, tetapi artinya benang jahit!', '糸 is also read いと, but it means sewing thread!'],
          ['意見 dibaca いけん (pendapat).', '意見 is read いけん (opinion).'],
          ['話題 dibaca わだい (topik).', '話題 is read わだい (topic).'],
        ],
        { skill: 'form' },
      ),
      bilingualQ(
        ['Pernyataan Anda ternyata membuat teman salah paham padahal maksud Anda hanyalah bercanda. Lengkapi kalimatnya.', 'Your remark caused a friend to misunderstand, even though you had no intention of hurting them. Complete the sentence.'],
        '悪気[わるぎ]はなかったのですが、私[わたし]の（　）がうまく伝[つた]わらなかったようです。',
        [
          ['意図[いと]', '意図[いと]'],
          ['通話[つうわ]', '通話[つうわ]'],
          ['返信[へんしん]', '返信[へんしん]'],
          ['電話番号[でんわばんごう]', '電話番号[でんわばんごう]'],
        ],
        0,
        [
          ['Benar! 私の意図がうまく伝わらなかった berarti maksud saya tidak tersampaikan dengan baik.', 'Correct! 私の意図がうまく伝わらなかった means my intention didn’t come across properly.'],
          ['通話 adalah percakapan telepon.', '通話 means phone call.'],
          ['返信 adalah balasan pesan.', '返信 means reply.'],
          ['電話番号 adalah nomor telepon.', '電話番号 means phone number.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V538',
    meaning: ['isi; substansi; rincian (surat / buku / rapat / pekerjaan)', 'contents; substance; details'],
    usage: [
      'Menyebut isi atau muatan informasi dari dokumen, email, buku, film, rapat, atau pekerjaan (会議の内容 = isi rapat, 仕事の内容 = rincian pekerjaan). Berbeda dari 中身 (なかみ) yang lebih sering dipakai untuk isi fisik kotak atau tas.',
      'Refers to the informational content or details of a document, email, book, meeting, or job (会議の内容, 仕事の内容). Unlike 中身 (which often refers to physical contents inside a box/bag), 内容 is used for information and substance.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '契約書[けいやくしょ]の内容[ないよう]を隅々[すみずみ]まで確認[かくにん]する', translation: ['memeriksa isi surat kontrak sampai detail terkecil', 'to check every detail of a contract'] },
        { ja: '授業[じゅぎょう]の内容[ないよう]をノートにまとめる', translation: ['merangkum isi pelajaran di buku catatan', 'to summarize the lesson contents in a notebook'] },
      ],
      kanjiLinks: [
        { character: '内', meaning: ['dalam', 'inside'] },
        { character: '容', meaning: ['muatan; menampung', 'contain; form'] },
      ],
    },
    examples: [
      {
        context: ['Mencari kerja paruh waktu', 'Looking for a part-time job'],
        ja: '応募[おうぼ]する前[まえ]に、勤務[きんむ]時間[じかん]や仕事[しごと]の内容[ないよう]をよく読[よ]みました。',
        translation: ['Sebelum melamar, saya membaca dengan teliti jam kerja dan rincian pekerjaannya.', 'Before applying, I carefully read the work hours and job description.'],
      },
      {
        context: ['Mengirim formulir daring', 'Submitting an online form'],
        ja: '入力[にゅうりょく]した内容[ないよう]に間違[まちが]いがないか確[たし]かめてから、送信[そうしん]ボタンを押[お]してください。',
        translation: ['Pastikan tidak ada kesalahan pada data yang Anda masukkan sebelum menekan tombol kirim.', 'Verify there are no errors in what you entered before clicking the submit button.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 内容[ないよう].', 'Choose the correct reading for 内容[ないよう].'],
        '内容[ないよう]',
        [
          ['ないよう', 'ないよう'],
          ['ないよ', 'ないよ'],
          ['うちよう', 'うちよう'],
          ['だいよう', 'だいよう'],
        ],
        0,
        [
          ['Benar! 内容 dibaca ないよう.', 'Correct! 内容 is read ないよう.'],
          ['容 dibaca panjang よう, bukan よ.', '容 has a long vowel よう, not よ.'],
          ['内 di kata majemuk ini memakai bacaan on ない, bukan うち.', '内 takes its on-reading ない here, not うち.'],
          ['内 dibaca ない, bukan だい.', '内 is read ない, not だい.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda tidak hadir di rapat pagi, sehingga Anda membaca notulen untuk mengetahui apa saja yang dibahas. Lengkapi kalimatnya.', 'You missed the morning meeting, so you read the minutes to learn what was discussed. Complete the sentence.'],
        '午前中[ごぜんちゅう]の会議[かいぎ]に出[で]られなかったので、議事録[ぎじろく]で話[はな]し合[あ]いの（　）を確認[かくにん]しました。',
        [
          ['内容[ないよう]', '内容[ないよう]'],
          ['賛成[さんせい]', '賛成[さんせい]'],
          ['通話[つうわ]', '通話[つうわ]'],
          ['言[い]い方[かた]', '言[い]い方[かた]'],
        ],
        0,
        [
          ['Benar! 話し合いの内容を確認する berarti memastikan isi pembahasan rapat.', 'Correct! 話し合いの内容を確認する means checking the contents of the discussion.'],
          ['賛成 berarti persetujuan.', '賛成 means agreement.'],
          ['通話 berarti panggilan telepon.', '通話 means phone call.'],
          ['言い方 berarti cara mengutarakan.', '言い方 means way of phrasing.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V539',
    meaning: ['topik pembicaraan; bahan perbincangan hangat', 'topic of conversation; hot subject'],
    usage: [
      'Menyebut pokok pembicaraan dalam obrolan (話題を変える = mengganti topik) maupun hal yang sedang ramai dibicarakan masyarakat (話題の映画 = film yang sedang ramai dibicarakan, 話題になる = menjadi perbincangan).',
      'Refers either to a conversation topic (話題を変える = change the subject) or something currently creating buzz (話題の映画 = a much-talked-about movie, 話題になる = become a hot topic).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '気[き]まずい雰囲気[ふんいき]になったので話題[わだい]を変[か]える', translation: ['mengganti topik karena suasana menjadi canggung', 'to change the subject when the mood turns awkward'] },
        { ja: 'SNSで話題[わだい]になっているカフェへ行[い]く', translation: ['pergi ke kafe yang sedang ramai dibicarakan di media sosial', 'to visit a cafe that’s trending on social media'] },
      ],
      kanjiLinks: [
        { character: '話', meaning: ['bicara; obrolan', 'talk'] },
        { character: '題', meaning: ['judul; tema', 'title; topic'] },
      ],
    },
    examples: [
      {
        context: ['Mengobrol saat istirahat', 'Chatting on break'],
        ja: '昼休[ひるやす]みの休憩室[きゅうけいしつ]では、きのうのサッカーの試合[しあい]が話題[わだい]になっていました。',
        translation: ['Di ruang istirahat saat makan siang, pertandingan sepak bola kemarin menjadi topik obrolan.', 'Yesterday’s soccer match was the talk of the break room at lunchtime.'],
      },
      {
        context: ['Di toko buku', 'At a bookstore'],
        ja: '今[いま]話題[わだい]の小説[しょうせつ]を買[か]おうと思[おも]ったら、人気[にんき]で売[う]り切[き]れていました。',
        translation: ['Saat hendak membeli novel yang sedang ramai dibicarakan, ternyata habis terjual karena populer.', 'I went to buy the novel everyone is talking about, but it was sold out.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 話題[わだい].', 'Choose the correct reading for 話題[わだい].'],
        '話題[わだい]',
        [
          ['わだい', 'わだい'],
          ['わたい', 'わたい'],
          ['はなしだい', 'はなしだい'],
          ['もんだい', 'もんだい'],
        ],
        0,
        [
          ['Benar! 話題 dibaca わだい.', 'Correct! 話題 is read わだい.'],
          ['題 dibaca bersuara だい, bukan たい.', '題 is voiced だい, not たい.'],
          ['話 di kata majemuk ini memakai bacaan on わ, bukan はなし.', '話 takes its on-reading わ here, not はなし.'],
          ['もんだい adalah 問題 (masalah/soal).', 'もんだい is 問題 (problem/question).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Obrolan soal pekerjaan mulai terasa tegang sehingga Anda mengalihkan pembicaraan ke rencana liburan akhir pekan. Lengkapi kalimatnya.', 'Work talk starts getting tense, so you steer the conversation toward weekend plans. Complete the sentence.'],
        '仕事[しごと]の話[はなし]で空気[くうき]が重[おも]くなったので、週末[しゅうまつ]の予定[よてい]に（　）を変[か]えました。',
        [
          ['話題[わだい]', '話題[わだい]'],
          ['返信[へんしん]', '返信[へんしん]'],
          ['語句[ごく]', '語句[ごく]'],
          ['意図[いと]', '意図[いと]'],
        ],
        0,
        [
          ['Benar! 話題を変える adalah kolokasi baku untuk "mengganti topik pembicaraan".', 'Correct! 話題を変える is the standard collocation for "to change the topic".'],
          ['返信 adalah balasan pesan.', '返信 means reply.'],
          ['語句 adalah kata/frasa.', '語句 means words/phrases.'],
          ['意図 adalah maksud/niat.', '意図 means intention.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V540',
    meaning: ['tanggapan; jawaban resmi (survei / pertanyaan / permintaan)', 'reply; response; answer (to a survey or inquiry)'],
    usage: [
      'Menyebut jawaban atau tanggapan resmi atas pertanyaan, survei, angket, atau permintaan wawancara (アンケートに回答する = mengisi/menjawab survei, 回答期限 = batas waktu tanggapan). Dapat ditambah する.',
      'Refers to a formal response or reply to an inquiry, survey, or questionnaire (アンケートに回答する = respond to a survey, 回答期限 = response deadline). Pairs with する.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: 'アンケートに匿名[とくめい]で回答[かいとう]する', translation: ['menjawab survei secara anonim', 'to respond to a survey anonymously'] },
        { ja: 'お問[と]い合[あ]わせへの回答[かいとう]を待[ま]つ', translation: ['menunggu tanggapan atas pertanyaan yang dikirim', 'to wait for a reply to an inquiry'] },
      ],
      nuance: [
        {
          compareTerm: '解答',
          compareReading: 'かいとう',
          diff: [
            'Keduanya dibaca かいとう! 回答 dipakai untuk menanggapi pertanyaan umum, wawancara, atau angket (アンケートに回答する). 解答 khusus untuk jawaban/solusi benar pada soal ujian atau teka-teki matematika (試験の解答用紙 = lembar jawaban ujian).',
            'Both are read かいとう! 回答 is a response to a survey, inquiry, or request. 解答 is specifically the solution/answer key to a test question or math problem (解答用紙 = exam answer sheet).',
          ],
        },
      ],
      kanjiLinks: [
        { character: '回', meaning: ['mengembalikan; putar', 'return; turn'] },
        { character: '答', meaning: ['menjawab', 'answer'] },
      ],
    },
    examples: [
      {
        context: ['Mengisi survei daring', 'Filling out an online survey'],
        ja: 'サービス向上[こうじょう]のため、五分[ごふん]ほどで終[お]わるアンケートへのご回答[かいとう]にご協力[きょうりょく]ください。',
        translation: ['Demi peningkatan layanan, mohon kerja samanya menjawab survei yang memakan waktu sekitar lima menit.', 'To help improve our service, please take about five minutes to respond to this survey.'],
      },
      {
        context: ['Layanan pelanggan', 'Customer support'],
        ja: '問[と]い合[あ]わせフォームから質問[しつもん]を送[おく]ったら、翌日[よくじつ]に丁寧[ていねい]な回答[かいとう]が届[とど]きました。',
        translation: ['Saat saya mengirim pertanyaan lewat formulir kontak, keesokan harinya datang tanggapan yang sopan.', 'After I submitted a question through the contact form, a polite response arrived the next day.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih kanji yang tepat untuk kata かいとう dalam konteks "menjawab survei pelanggan".', 'Choose the right kanji for かいとう in the context of "responding to a customer survey".'],
        'イベント終了後[しゅうりょうご]に、参加者[さんかしゃ]アンケートへ（　）しました。',
        [
          ['回答[かいとう]', '回答[かいとう]'],
          ['解答[かいとう]', '解答[かいとう]'],
          ['会話[かいわ]', '会話[かいわ]'],
          ['対話[たいわ]', '対話[たいわ]'],
        ],
        0,
        [
          ['Benar! 回答 dipakai untuk menanggapi angket, survei, dan pertanyaan umum.', 'Correct! 回答 is used for responding to surveys, questionnaires, and inquiries.'],
          ['解答 khusus untuk jawaban/solusi soal ujian atau matematika.', '解答 is specifically for test answers or math solutions.'],
          ['会話 berarti percakapan.', '会話 means conversation.'],
          ['対話 berarti dialog.', '対話 means dialogue.'],
        ],
        { skill: 'form' },
      ),
      bilingualQ(
        ['Pihak penyelenggara menetapkan batas waktu hingga hari Jumat bagi peserta untuk mengirim konfirmasi kehadiran. Lengkapi kalimatnya.', 'The organizers set a Friday deadline for guests to submit their attendance response. Complete the sentence.'],
        '出席[しゅっせき]できるかどうか、今週[こんしゅう]の金曜日[きんようび]までに（　）をお願[ねが]いします。',
        [
          ['回答[かいとう]', '回答[かいとう]'],
          ['誤解[ごかい]', '誤解[ごかい]'],
          ['語句[ごく]', '語句[ごく]'],
          ['話題[わだい]', '話題[わだい]'],
        ],
        0,
        [
          ['Benar! 金曜日までに回答をお願いします berarti mohon tanggapan/konfirmasinya paling lambat Jumat.', 'Correct! 金曜日までに回答をお願いします means please send your response by Friday.'],
          ['誤解 berarti kesalahpahaman.', '誤解 means misunderstanding.'],
          ['語句 berarti kata/frasa.', '語句 means words/phrases.'],
          ['話題 berarti topik.', '話題 means topic.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V541',
    meaning: ['balasan (email / surat / pesan obrolan)', 'reply; response (to an email, letter, or message)'],
    usage: [
      'Menyebut tindakan membalas atau surat/pesan balasan terhadap email, chat, atau surat yang diterima (メールに返信する = membalas email, 返信が遅れてすみません = maaf telat membalas). Dapat ditambah する.',
      'Refers to replying to—or a reply received for—an email, text message, or letter (メールに返信する = reply to an email, 返信が遅れてすみません = sorry for the late reply). Pairs with する.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '取引先[とりひきさき]からのメールにすぐ返信[へんしん]する', translation: ['segera membalas email dari mitra bisnis', 'to reply promptly to an email from a client'] },
        { ja: '返信[へんしん]不要[ふよう]と最後[さいご]に書[か]き添[そ]える', translation: ['menambahkan catatan "tidak perlu dibalas" di akhir pesan', 'to add "no reply needed" at the end'] },
      ],
      kanjiLinks: [
        { character: '返', meaning: ['mengembalikan; membalas', 'return; reply'] },
        { character: '信', meaning: ['pesan; surat; percaya', 'message; trust'] },
      ],
    },
    examples: [
      {
        context: ['Korespondensi kerja', 'Work correspondence'],
        ja: 'お忙[いそが]しいところ恐縮[きょうしゅく]ですが、確認[かくにん]できしだいご返信[へんしん]いただけますと幸[さいわ]いです。',
        translation: ['Mohon maaf mengganggu kesibukan Anda, namun kami sangat menghargai jika Anda dapat membalas begitu selesai memeriksa.', 'Sorry to trouble you while you are busy, but I would appreciate a reply once you have checked it.'],
      },
      {
        context: ['Obrolan pesan', 'Messaging'],
        ja: '仕事[しごと]が忙[いそが]しくて、友達[ともだち]からのメッセージに返信[へんしん]するのをすっかり忘[わす]れていました。',
        translation: ['Karena sibuk bekerja, saya benar-benar lupa membalas pesan dari teman.', 'Work got so busy that I completely forgot to reply to my friend’s message.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 返信[へんしん].', 'Choose the correct reading for 返信[へんしん].'],
        '返信[へんしん]',
        [
          ['へんしん', 'へんしん'],
          ['へんじ', 'へんじ'],
          ['かえしん', 'かえしん'],
          ['へんじん', 'へんじん'],
        ],
        0,
        [
          ['Benar! 返信 dibaca へんしん.', 'Correct! 返信 is read へんしん.'],
          ['へんじ adalah 返事 (jawaban lisan maupun tertulis), bukan 返信.', 'へんじ is 返事 (reply in general), not 返信.'],
          ['返 di kata majemuk ini memakai bacaan on へん.', '返 takes its on-reading へん here.'],
          ['信 dibaca しん tanpa tenten (へんじん adalah 変人 = orang aneh!).', '信 is unvoiced しん (へんじん means 変人 = eccentric person!).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda baru membuka surel yang masuk dua hari lalu, jadi Anda mengawali surel balasan dengan permintaan maaf karena terlambat membalas. Lengkapi kalimatnya.', 'You finally open an email from two days ago and start by apologizing for the delayed reply. Complete the sentence.'],
        'メールをいただいていたのに、（　）が遅[おく]れて申[もう]し訳[わけ]ありません。',
        [
          ['返信[へんしん]', '返信[へんしん]'],
          ['通話[つうわ]', '通話[つうわ]'],
          ['発言[はつげん]', '発言[はつげん]'],
          ['主張[しゅちょう]', '主張[しゅちょう]'],
        ],
        0,
        [
          ['Benar! 返信が遅れて申し訳ありません adalah frasa baku "maaf balasan saya terlambat".', 'Correct! 返信が遅れて申し訳ありません is the standard phrase for "I apologize for my late reply".'],
          ['通話 adalah panggilan telepon.', '通話 means phone call.'],
          ['発言 adalah pernyataan di rapat.', '発言 means statement in a meeting.'],
          ['主張 adalah argumen/klaim.', '主張 means claim/assertion.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V542',
    meaning: ['jawaban; solusi', 'answer; solution; reply'],
    usage: [
      'Bentuk nomina dari verba 答える (こたえる). Dipakai luas dalam kehidupan sehari-hari untuk jawaban soal ujian, teka-teki, pertanyaan, maupun keputusan atas suatu persoalan (答え合わせをする = mencocokkan jawaban, 答えが見つかる = menemukan jawaban).',
      'Noun form of 答える. Widely used in everyday Japanese for test answers, riddle solutions, replies to questions, or decisions on life’s dilemmas (答え合わせ = checking answers, 答えが見つかる = find an answer).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '問題[もんだい]を解[と]いてから答[こた]え合[あ]わせをする', translation: ['mencocokkan jawaban setelah mengerjakan soal', 'to check answers after solving the problems'] },
        { ja: 'すぐには答[こた]えを出[だ]せない', translation: ['belum bisa langsung memberikan jawaban/keputusan', 'cannot come up with an answer right away'] },
      ],
      kanjiLinks: [
        { character: '答', meaning: ['menjawab; jawaban', 'answer'] },
      ],
    },
    examples: [
      {
        context: ['Belajar di rumah', 'Studying at home'],
        ja: '数学[すうがく]の宿題[しゅくだい]は、自分[じぶん]でよく考[かんが]えてから最後[さいご]に答[こた]えを見[み]るようにしています。',
        translation: ['Untuk PR matematika, saya berusaha berpikir sendiri dulu sebelum melihat kunci jawaban di akhir.', 'For math homework, I make myself think carefully first before checking the answers at the back.'],
      },
      {
        context: ['Diskusi sulit', 'Tough decision'],
        ja: '簡単[かんたん]な問題[もんだい]ではないので、もう少[すこ]し考[かんが]えてから答[こた]えを出[だ]します。',
        translation: ['Karena ini bukan persoalan mudah, saya akan memikirkannya lebih dulu sebelum memutuskan jawabannya.', 'It’s not a simple issue, so I’ll think a bit longer before giving my answer.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 答[こた]え.', 'Choose the correct reading for 答[こた]え.'],
        '答[こた]え',
        [
          ['こたえ', 'こたえ'],
          ['とうえ', 'とうえ'],
          ['へんえ', 'へんえ'],
          ['とえ', 'とえ'],
        ],
        0,
        [
          ['Benar! 答え dibaca こたえ.', 'Correct! 答え is read こたえ.'],
          ['とう adalah bacaan on dalam 回答/解答, bukan kata benda 答え.', 'とう is the on-reading in 回答/解答, not the standalone noun 答え.'],
          ['へん adalah bacaan on untuk 返.', 'へん is the on-reading for 返.'],
          ['答 memakai bacaan kun こた(え), bukan と.', '答 takes the kun-reading こた(え), not と.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Guru menulis soal matematika di papan tulis dan meminta murid menuliskan jawabannya di buku tulis. Lengkapi kalimatnya.', 'The teacher writes a math problem on the board and asks students to write their answers in their notebooks. Complete the sentence.'],
        '計算[けいさん]が終[お]わったら、黒板[こくばん]の問題[もんだい]の（　）をノートに書[か]いてください。',
        [
          ['答[こた]え', '答[こた]え'],
          ['話題[わだい]', '話題[わだい]'],
          ['伝言[でんごん]', '伝言[でんごん]'],
          ['通話[つうわ]', '通話[つうわ]'],
        ],
        0,
        [
          ['Benar! 問題の答えをノートに書く berarti menulis jawaban soal di buku catatan.', 'Correct! 問題の答えをノートに書く means writing the answer to the problem in your notebook.'],
          ['話題 adalah topik pembicaraan.', '話題 means topic of conversation.'],
          ['伝言 adalah pesan titipan.', '伝言 means relayed message.'],
          ['通話 adalah panggilan telepon.', '通話 means phone call.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V543',
    meaning: ['cara mengatakan; pilihan kata / cara mengutarakan', 'way of saying; phrasing; manner of putting something'],
    usage: [
      'Menekankan pilihan kata atau cara merangkai ucapan—apakah terdengar halus, tajam, sopan, atau kasar (言い方がきつい = cara bicaranya tajam/kasar, 言い方を変える = mengubah cara mengutarakannya).',
      'Focuses on how a thought is worded or phrased—whether gentle, blunt, polite, or harsh (言い方がきつい = harsh wording, 言い方を変える = phrase it differently).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '相手[あいて]を傷[きず]つけない言[い]い方[かた]を選[えら]ぶ', translation: ['memilih cara mengutarakan yang tidak melukai lawan bicara', 'to choose phrasing that won’t hurt the other person’s feelings'] },
        { ja: '同[おな]じ注意[ちゅうい]でも言[い]い方[かた]一[ひと]つで印象[いんしょう]が変[か]わる', translation: ['teguran yang sama bisa berbeda kesannya hanya karena cara mengatakannya', 'even the same reminder leaves a different impression depending on how you phrase it'] },
      ],
      nuance: [
        {
          compareTerm: '話し方',
          compareReading: 'はなしかた',
          diff: [
            '言い方 menyoroti pilihan kata dan nada suatu ucapan tertentu (apakah terlalu langsung/kasar atau halus). 話し方 menyoroti gaya berbicara seseorang secara keseluruhan (tempo, volume suara, kejelasan artikulasi, dan pembawaan).',
            '言い方 focuses on wording and how a specific remark is phrased (blunt vs. tactful). 話し方 refers to someone’s overall speaking style (pace, tone of voice, clarity, and delivery).',
          ],
        },
      ],
      kanjiLinks: [
        { character: '言', meaning: ['mengatakan', 'say'] },
        { character: '方', meaning: ['cara', 'way; method'] },
      ],
    },
    examples: [
      {
        context: ['Refleksi diri', 'Self-reflection'],
        ja: 'さっきは少[すこ]し言[い]い方[かた]がきつすぎたと思[おも]って、あとで謝[あやま]りました。',
        translation: ['Saya merasa tadi cara bicara saya agak terlalu keras, jadi saya meminta maaf setelahnya.', 'I realized my wording had been a bit too harsh earlier, so I apologized afterward.'],
      },
      {
        context: ['Belajar bahasa Jepang', 'Learning Japanese'],
        ja: '日本語[にほんご]では、断[ことわ]るときに直接[ちょくせつ]的[てき]でない言[い]い方[かた]をすることが多[おお]いです。',
        translation: ['Dalam bahasa Jepang, saat menolak orang sering memakai cara mengutarakan yang tidak terlalu langsung.', 'In Japanese, people often use indirect phrasing when turning something down.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 言[い]い方[かた].', 'Choose the correct reading for 言[い]い方[かた].'],
        '言[い]い方[かた]',
        [
          ['いいかた', 'いいかた'],
          ['ことかた', 'ことかた'],
          ['いいほう', 'いいほう'],
          ['はなしかた', 'はなしかた'],
        ],
        0,
        [
          ['Benar! 言い方 dibaca いいかた.', 'Correct! 言い方 is read いいかた.'],
          ['言 di sini berasal dari 言う (いう) sehingga dibaca いい, bukan こと.', '言 comes from 言う here, so it is read いい, not こと.'],
          ['Sufiks 〜方 yang berarti "cara" selalu dibaca かた, bukan ほう.', 'The suffix 〜方 meaning "way of doing" is always read かた, not ほう.'],
          ['はなしかた adalah 話し方 (gaya berbicara).', 'はなしかた is 話し方 (manner of speaking).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Meskipun nasihatnya benar, cara penyampaiannya yang terlalu dingin membuat junior Anda tersinggung. Lengkapi kalimatnya.', 'Even though the advice was right, your blunt wording upset your junior colleague. Complete the sentence.'],
        '正[ただ]しいことを言[い]っていても、（　）が冷[つめ]たいと相手[あいて]は素直[すなお]に聞[き]けません。',
        [
          ['言[い]い方[かた]', '言[い]い方[かた]'],
          ['電話番号[でんわばんごう]', '電話番号[でんわばんごう]'],
          ['賛成[さんせい]', '賛成[さんせい]'],
          ['報告[ほうこく]', '報告[ほうこく]'],
        ],
        0,
        [
          ['Benar! 言い方が冷たい berarti cara mengucapkannya terasa dingin.', 'Correct! 言い方が冷たい means the phrasing/way of saying it sounds cold.'],
          ['電話番号 adalah nomor telepon.', '電話番号 means phone number.'],
          ['賛成 adalah persetujuan.', '賛成 means agreement.'],
          ['報告 adalah laporan.', '報告 means report.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V544',
    meaning: ['gaya berbicara; cara berbicara', 'manner of speaking; way of talking; delivery'],
    usage: [
      'Menyebut cara atau gaya berbicara seseorang secara menyeluruh—mencakup kecepatan, intonasi, volume, serta sikap saat menyampaikan cerita atau presentasi (分かりやすい話し方 = gaya bicara yang mudah dipahami, 丁寧な話し方 = gaya bicara sopan).',
      'Refers to a person’s overall speaking style—pace, tone, volume, and delivery in conversation or presentations (分かりやすい話し方 = easy-to-follow speaking style, 丁寧な話し方 = polite manner of speaking).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '聴衆[ちょうしゅう]に聞[き]き取[と]りやすい話[はな]し方[かた]を工夫[くふう]する', translation: ['merancang gaya bicara yang mudah disimak audiens', 'to refine a speaking style that is easy for the audience to hear'] },
        { ja: '落[お]ち着[つ]いた話[はな]し方[かた]で相手[あいて]を安心[あんしん]させる', translation: ['membuat lawan bicara tenang lewat gaya berbicara yang kalem', 'to put the listener at ease with a calm manner of speaking'] },
      ],
      kanjiLinks: [
        { character: '話', meaning: ['berbicara', 'speak; talk'] },
        { character: '方', meaning: ['cara', 'way; method'] },
      ],
    },
    examples: [
      {
        context: ['Latihan presentasi', 'Presentation practice'],
        ja: '発表[はっぴょう]の前[まえ]に自分[じぶん]の声[こえ]を録音[ろくおん]して、早口[はやくち]になりすぎない話[はな]し方[かた]を練習[れんしゅう]しました。',
        translation: ['Sebelum presentasi saya merekam suara sendiri untuk melatih gaya bicara agar tidak terlalu cepat.', 'Before the presentation, I recorded myself to practice a speaking style that wasn’t too rushed.'],
      },
      {
        context: ['Di kelas', 'In class'],
        ja: 'アナウンサー出身[しゅっしん]の講師[こうし]だけあって、声[こえ]の通[とお]るきれいな話[はな]し方[かた]をします。',
        translation: ['Sesuai latar belakangnya sebagai penyiar, instruktur itu memiliki gaya berbicara yang lantang dan jelas.', 'True to her background as a broadcaster, the instructor has a clear, resonant manner of speaking.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 話[はな]し方[かた].', 'Choose the correct reading for 話[はな]し方[かた].'],
        '話[はな]し方[かた]',
        [
          ['はなしかた', 'はなしかた'],
          ['わしかた', 'わしかた'],
          ['はなしほう', 'はなしほう'],
          ['いいかた', 'いいかた'],
        ],
        0,
        [
          ['Benar! 話し方 dibaca はなしかた.', 'Correct! 話し方 is read はなしかた.'],
          ['話 di sini memakai bacaan kun はな(し), bukan わ.', '話 takes the kun-reading はな(し) here, not わ.'],
          ['Sufiks 〜方 yang berarti "cara" selalu dibaca かた, bukan ほう.', 'The suffix 〜方 meaning "way of" is always read かた, not ほう.'],
          ['いいかた adalah 言い方 (pilihan kata / cara mengutarakan).', 'いいかた is 言い方 (phrasing).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Dokter di klinik itu selalu berbicara dengan tempo tenang dan lembut sehingga pasien merasa nyaman. Lengkapi kalimatnya.', 'The clinic doctor always speaks in a gentle, unhurried manner that puts patients at ease. Complete the sentence.'],
        'そのお医者[いしゃ]さんはとても穏[おだ]やかな（　）をするので、相談[そうだん]しやすいです。',
        [
          ['話[はな]し方[かた]', '話[はな]し方[かた]'],
          ['語句[ごく]', '語句[ごく]'],
          ['伝言[でんごん]', '伝言[でんごん]'],
          ['誤解[ごかい]', '誤解[ごかい]'],
        ],
        0,
        [
          ['Benar! 穏やかな話し方をする berarti memiliki gaya berbicara yang lembut dan tenang.', 'Correct! 穏やかな話し方をする means having a gentle manner of speaking.'],
          ['語句 adalah kata/frasa.', '語句 means words/phrases.'],
          ['伝言 adalah pesan titipan.', '伝言 means relayed message.'],
          ['誤解 adalah kesalahpahaman.', '誤解 means misunderstanding.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V545',
    meaning: ['mengajak bicara; menyapa lebih dulu', 'to speak to; to address; to strike up a conversation with'],
    usage: [
      'Menyatakan tindakan memulai percakapan atau menyapa seseorang terlebih dahulu. Partikel untuk orang yang diajak bicara adalah に (知らない人に話しかける = mengajak bicara orang yang belum dikenal).',
      'Expresses initiating a conversation or addressing someone first. Marks the person spoken to with に (知らない人に話しかける = strike up a conversation with a stranger).',
    ],
    guide: {
      pos: 'verb-2',
      transitivity: 'intransitive',
      collocations: [
        { ja: '困[こま]っている旅行者[りょこうしゃ]に笑顔[えがお]で話[はな]しかける', translation: ['menyapa wisatawan yang sedang kebingungan dengan tersenyum', 'to speak warmly to a traveler who looks lost'] },
        { ja: '集中[しゅうちゅう]しているときに話[はな]しかけられる', translation: ['diajak bicara saat sedang berkonsentrasi', 'to be spoken to while concentrating'] },
      ],
      trap: {
        wrong: ['隣の人を話しかけました', '隣の人を話しかけました'],
        right: ['隣の人に話しかけました', '隣の人に話しかけました'],
        note: [
          'Gunakan partikel に (隣の人に話しかける), bukan を! Pola 〜かける pada verba (話しかける, 呼びかける) menunjukkan arah tindakan menuju lawan bicara.',
          'Use に (隣の人に話しかける), not を! The compound suffix 〜かける directs the speech toward the listener.',
        ],
      },
      kanjiLinks: [
        { character: '話', meaning: ['berbicara', 'speak'] },
      ],
    },
    examples: [
      {
        context: ['Hari pertama kuliah', 'First day of college'],
        ja: '緊張[きんちょう]していたら、隣[となり]の席[せき]のクラスメートが気さくに話[はな]しかけてくれました。',
        translation: ['Saat saya sedang gugup, teman sekelas di kursi sebelah dengan ramah mengajak saya mengobrol.', 'While I was feeling nervous, the classmate next to me struck up a friendly conversation.'],
      },
      {
        context: ['Di jalan', 'On the street'],
        ja: '地図[ちず]を見[み]ながら迷[まよ]っていた外国人[がいこくじん]に、勇気[ゆうき]を出[だ]して英語[えいご]で話[はな]しかけました。',
        translation: ['Saya memberanikan diri menyapa dalam bahasa Inggris seorang warga asing yang tampak tersesat melihat peta.', 'I gathered my courage and spoke in English to a foreign visitor who looked lost staring at a map.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih partikel yang tepat untuk "mengajak bicara guru setelah pelajaran usai".', 'Choose the right particle for "to speak to the teacher after class".'],
        '授業[じゅぎょう]のあと、質問[しつもん]があったので先生[せんせい]（　）話[はな]しかけました。',
        [
          ['に', 'に'],
          ['を', 'を'],
          ['で', 'で'],
          ['から', 'から'],
        ],
        0,
        [
          ['Benar! 話しかける memakai partikel に untuk orang yang diajak bicara.', 'Correct! 話しかける takes に for the person addressed.'],
          ['話しかける tidak memakai を untuk orang.', '話しかける does not take を for the listener.'],
          ['で tidak menandai lawan bicara yang disapa.', 'で does not mark the person you address.'],
          ['から berarti "dari" (guru yang mengajak bicara baru memakai 先生から話しかけられた).', 'から means "from" (used when someone speaks to you first).'],
        ],
        { skill: 'form' },
      ),
      bilingualQ(
        ['Di kafe, seorang nenek di meja sebelah tersenyum melihat anjing Anda dan mulai menyapa untuk mengobrol. Lengkapi kalimatnya.', 'At a cafe, an elderly woman at the next table smiles at your dog and starts talking to you. Complete the sentence.'],
        '連[つ]れていた犬[いぬ]を見[み]て、隣[となり]のテーブルのおばあさんが「かわいいですね」と（　）くれました。',
        [
          ['話[はな]しかけて', '話[はな]しかけて'],
          ['書[か]き直[なお]して', '書[か]き直[なお]して'],
          ['読[よ]み上[あ]げて', '読[よ]み上[あ]げて'],
          ['呼[よ]び出[だ]して', '呼[よ]び出[だ]して'],
        ],
        0,
        [
          ['Benar! 話しかけてくれました berarti menyapa/mengajak bicara duluan.', 'Correct! 話しかけてくれました means kindly struck up a conversation.'],
          ['書き直す berarti menulis ulang.', '書き直す means to rewrite.'],
          ['読み上げる berarti membacakan dengan suara lantang.', '読み上げる means to read aloud.'],
          ['呼び出す berarti memanggil keluar/menghadap.', '呼び出す means to summon/call out.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V546',
    meaning: ['menanyakan; bertanya (dengan sopan)', 'to ask; to inquire'],
    usage: [
      'Menyatakan tindakan bertanya untuk mencari tahu jalan, informasi, harga, atau nama seseorang secara lebih sopan daripada 聞く (道を尋ねる = menanyakan jalan, 係員に尋ねる = bertanya pada petugas).',
      'Means asking for directions, information, or details, with a slightly politer or more formal tone than 聞く (道を尋ねる = ask for directions, 係員に尋ねる = ask a staff member).',
    ],
    guide: {
      pos: 'verb-2',
      transitivity: 'transitive',
      collocations: [
        { ja: '交番[こうばん]で駅[えき]までの道[みち]を尋[たず]ねる', translation: ['menanyakan jalan menuju stasiun di pos polisi', 'to ask for directions to the station at a police box'] },
        { ja: '相手[あいて]の都合[つごう]を丁寧[ていねい]に尋[たず]ねる', translation: ['menanyakan ketersediaan waktu lawan bicara dengan sopan', 'to politely ask about someone’s availability'] },
      ],
      nuance: [
        {
          compareTerm: '訪ねる',
          compareReading: 'たずねる',
          diff: [
            'Keduanya dibaca たずねる! 尋ねる berarti bertanya/menanyakan informasi (道を尋ねる = bertanya jalan), sedangkan 訪ねる berarti berkunjung/mendatangi seseorang atau suatu tempat (恩師の家を訪ねる = mengunjungi rumah guru).',
            'Both are read たずねる! 尋ねる means to ask/inquire (道を尋ねる), whereas 訪ねる means to visit a person or place (友人宅を訪ねる).',
          ],
        },
      ],
      kanjiLinks: [
        { character: '尋', meaning: ['bertanya; mencari tahu', 'inquire; seek'] },
      ],
    },
    examples: [
      {
        context: ['Di stasiun besar', 'At a major station'],
        ja: '出口[でぐち]が分[わ]からなくなったので、改札[かいさつ]の駅員[えきいん]さんに場所[ばしょ]を尋[たず]ねました。',
        translation: ['Karena bingung mencari pintu keluar, saya menanyakan lokasinya kepada petugas di gerbang tiket.', 'I couldn’t find the exit, so I asked the station attendant at the ticket gate for directions.'],
      },
      {
        context: ['Di toko pakaian', 'At a clothing store'],
        ja: '店員[てんいん]さんに別[べつ]の色[いろ]の在庫[ざいこ]があるかどうか尋[たず]ねてみました。',
        translation: ['Saya mencoba bertanya kepada pegawai toko apakah ada stok warna lain.', 'I asked the store clerk whether they had another color in stock.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih kanji yang tepat untuk kata たずねる yang berarti "menanyakan jalan".', 'Choose the right kanji for たずねる meaning "to ask for directions".'],
        'スマホの電池[でんち]が切[き]れたので、近[ちか]くの人[ひと]に駅[えき]への道[みち]を（　）ました。',
        [
          ['尋[たず]ね', '尋[たず]ね'],
          ['訪[たず]ね', '訪[たず]ね'],
          ['伝[つた]わ', '伝[つた]わ'],
          ['通[つう]じ', '通[つう]じ'],
        ],
        0,
        [
          ['Benar! 尋ねる dipakai untuk menanyakan informasi atau jalan.', 'Correct! 尋ねる means to ask/inquire for directions.'],
          ['訪ねる juga dibaca たずねる, tetapi artinya berkunjung ke suatu tempat/rumah!', '訪ねる is also read たずねる, but it means to visit!'],
          ['伝わる berarti tersampaikan.', '伝わる means to be conveyed.'],
          ['通じる berarti dapat dipahami.', '通じる means to get through / be understood.'],
        ],
        { skill: 'form' },
      ),
      bilingualQ(
        ['Di loket resepsionis museum, Anda menanyakan apakah pengunjung diperbolehkan mengambil foto di ruang pameran. Lengkapi kalimatnya.', 'At the museum front desk, you ask whether photography is allowed inside the exhibition hall. Complete the sentence.'],
        '展示室[てんじしつ]の中[なか]で写真[しゃしん]を撮[と]ってもいいか、受付[うけつけ]で（　）みました。',
        [
          ['尋[たず]ねて', '尋[たず]ねて'],
          ['打[う]ち明[あ]けて', '打[う]ち明[あ]けて'],
          ['読[よ]み上[あ]げて', '読[よ]み上[あ]げて'],
          ['書[か]き直[なお]して', '書[か]き直[なお]して'],
        ],
        0,
        [
          ['Benar! 受付で尋ねてみました berarti mencoba bertanya di resepsionis.', 'Correct! 受付で尋ねてみました means tried asking at reception.'],
          ['打ち明ける berarti mencurahkan rahasia/isi hati.', '打ち明ける means to confide a secret.'],
          ['読み上げる berarti membacakan nyaring.', '読み上げる means to read aloud.'],
          ['書き直す berarti menulis ulang.', '書き直す means to rewrite.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V547',
    meaning: ['menanyakan kembali; meminta diulang', 'to ask again; to ask back; to ask someone to repeat'],
    usage: [
      'Menyatakan tindakan bertanya ulang karena ucapan lawan bicara kurang terdengar, terlalu cepat, atau terasa mengejutkan (聞き取れなくて聞き返す = meminta diulang karena tidak terdengar jelas).',
      'Means asking someone to repeat themselves because you didn’t catch what they said or were surprised by it (聞き取れなくて聞き返す = ask again after mishearing).',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'transitive',
      collocations: [
        { ja: '周囲[しゅうい]がうるさくて何度[なんど]も聞[き]き返[かえ]す', translation: ['berkali-kali meminta diulang karena sekitar berisik', 'to ask someone to repeat themselves repeatedly due to noise'] },
        { ja: '意外[いがい]な一言[ひとこと]に思[おも]わず「えっ」と聞[き]き返[かえ]す', translation: ['spontan bertanya balik "hah?" karena ucapan tak terduga', 'to instinctively ask back "huh?" at an unexpected remark'] },
      ],
      kanjiLinks: [
        { character: '聞', meaning: ['mendengar; bertanya', 'hear; ask'] },
        { character: '返', meaning: ['kembali; membalas', 'return; back'] },
      ],
    },
    examples: [
      {
        context: ['Di telepon', 'On the phone'],
        ja: '電波[でんぱ]が悪[わる]くて声[こえ]が途切[とぎ]れたので、すみませんがもう一度[いちど]聞[き]き返[かえ]しました。',
        translation: ['Karena sinyal buruk dan suaranya terputus-putus, saya meminta maaf lalu menanyakannya kembali.', 'The signal was bad and the voice cut out, so I apologized and asked them to repeat it.'],
      },
      {
        context: ['Di tempat kerja', 'At work'],
        ja: 'あいまいなまま進[すす]めるより、分[わ]からないことはすぐ聞[き]き返[かえ]したほうが失敗[しっぱい]を防[ふせ]げます。',
        translation: ['Daripada melangkah dengan ragu-ragu, langsung bertanya kembali jika kurang jelas lebih mencegah kesalahan.', 'Asking again right away when unsure prevents mistakes better than proceeding blindly.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 聞[き]き返[かえ]す.', 'Choose the correct reading for 聞[き]き返[かえ]す.'],
        '聞[き]き返[かえ]す',
        [
          ['ききかえす', 'ききかえす'],
          ['ききかえる', 'ききかえる'],
          ['ききへんす', 'ききへんす'],
          ['ぶんかえす', 'ぶんかえす'],
        ],
        0,
        [
          ['Benar! 聞き返す dibaca ききかえす.', 'Correct! 聞き返す is read ききかえす.'],
          ['Akhiran 返す adalah かえす, bukan かえる.', 'The ending 返す is read かえす, not かえる.'],
          ['返 di verba majemuk ini memakai bacaan kun かえ(す).', '返 takes the kun-reading かえ(す) in this compound verb.'],
          ['聞 memakai bacaan kun き(き), bukan ぶん.', '聞 takes the kun-reading き(き) here, not ぶん.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Karena suara kereta yang lewat sangat bising, Anda tidak mendengar jam pertemuan dari teman sehingga memintanya mengulang. Lengkapi kalimatnya.', 'A passing train was so loud you missed the meeting time your friend mentioned, so you ask them to repeat it. Complete the sentence.'],
        '電車[でんしゃ]の音[おと]で集合[しゅうごう]時間[じかん]が聞[き]こえなかったので、もう一度[いちど]（　）ました。',
        [
          ['聞[き]き返[かえ]し', '聞[き]き返[かえ]し'],
          ['書[か]き直[なお]し', '書[か]き直[なお]し'],
          ['読[よ]み上[あ]げ', '読[よ]み上[あ]げ'],
          ['呼[よ]び出[だ]し', '呼[よ]び出[だ]し'],
        ],
        0,
        [
          ['Benar! もう一度聞き返しました berarti menanyakan kembali sekali lagi.', 'Correct! もう一度聞き返しました means asked again once more.'],
          ['書き直す berarti menulis ulang.', '書き直す means to rewrite.'],
          ['読み上げる berarti membacakan nyaring.', '読み上げる means to read aloud.'],
          ['呼び出す berarti memanggil.', '呼び出す means to summon/call out.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V548',
    meaning: ['tersampaikan; tersebar; terasa sampai ke lawan bicara', 'to be conveyed; to get across; to be handed down (intransitive)'],
    usage: [
      'Verba intransitif (自動詞) pasangan dari 伝える. Menyatakan perasaan, pesan, maksud, tradisi, atau panas/getaran yang sampai kepada pihak lain (気持ちが伝わる = perasaan tersampaikan, 熱が伝わる = panas merambat).',
      'Intransitive counterpart of 伝える. Describes feelings, messages, intent, traditions, or heat/vibrations reaching others (気持ちが伝わる = feelings come across, 文化が伝わる = culture is handed down).',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'intransitive',
      pair: { term: '伝える', reading: 'つたえる', role: 'transitive' },
      collocations: [
        { ja: '一生懸命[いっしょうけんめい]話[はな]せば気持[きも]ちはきっと伝[つた]わる', translation: ['kalau berbicara sungguh-sungguh, perasaan pasti tersampaikan', 'if you speak sincerely, your feelings will surely get across'] },
        { ja: '昔[むかし]から伝[つた]わる地元[じもと]の祭[まつ]り', translation: ['festival setempat yang diwariskan sejak dahulu', 'a local festival handed down from old times'] },
      ],
      kanjiLinks: [
        { character: '伝', meaning: ['menyampaikan; mewariskan', 'convey; transmit'] },
      ],
    },
    examples: [
      {
        context: ['Menulis kartu ucapan', 'Writing a thank-you card'],
        ja: '手書[てが]きのメッセージのほうが、感謝[かんしゃ]の気持[きも]ちがよりよく伝[つた]わる気[き]がします。',
        translation: ['Saya merasa pesan tulisan tangan lebih baik dalam menyampaikan rasa terima kasih.', 'I feel that a handwritten message conveys gratitude much better.'],
      },
      {
        context: ['Sejarah budaya', 'Cultural history'],
        ja: 'この料理[りょうり]は百年[ひゃくねん]以上[いじょう]前[まえ]に外国[がいこく]から日本[にほん]へ伝[つた]わったそうです。',
        translation: ['Konon masakan ini masuk dan tersebar ke Jepang dari luar negeri lebih dari seratus tahun lalu.', 'Apparently this dish was introduced to Japan from abroad over a hundred years ago.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih verba intransitif yang tepat untuk "pesan saya akhirnya tersampaikan dengan baik".', 'Choose the right intransitive verb for "my feelings finally got across".'],
        '具体例[ぐたいれい]を挙[あ]げて説明[せつめい]したら、こちらのお願[ねが]いがきちんと（　）。',
        [
          ['伝[つた]わりました', '伝[つた]わりました'],
          ['伝[つた]えました', '伝[つた]えました'],
          ['尋[たず]ねました', '尋[たず]ねました'],
          ['呼[よ]び出[だ]しました', '呼[よ]び出[だ]しました'],
        ],
        0,
        [
          ['Benar! お願いが伝わりました memakai verba intransitif 伝わる karena subjeknya memakai が.', 'Correct! お願いが伝わりました uses intransitive 伝わる with subject particle が.'],
          ['伝えました adalah verba transitif (memerlukan partikel を).', '伝えました is transitive (requires を).'],
          ['尋ねました berarti menanyakan (transitif).', '尋ねました means asked (transitive).'],
          ['呼び出しました berarti memanggil (transitif).', '呼び出しました means summoned (transitive).'],
        ],
        { skill: 'form' },
      ),
      bilingualQ(
        ['Saat melihat penampilan pianis itu, Anda bisa merasakan langsung betapa besar semangat dan kesungguhannya. Lengkapi kalimatnya.', 'Watching the pianist perform, you can directly feel how much passion she puts into the music. Complete the sentence.'],
        '彼女[かのじょ]の演奏[えんそう]を聴[き]いていると、音楽[おんがく]への熱意[ねつい]がまっすぐ（　）きます。',
        [
          ['伝[つた]わって', '伝[つた]わって'],
          ['伝[つた]えて', '伝[つた]えて'],
          ['聞[き]き返[かえ]して', '聞[き]き返[かえ]して'],
          ['書[か]き直[なお]して', '書[か]き直[なお]して'],
        ],
        0,
        [
          ['Benar! 熱意が伝わってくる berarti semangatnya terasa langsung sampai ke hati kita.', 'Correct! 熱意が伝わってくる means her passion comes straight through to us.'],
          ['伝えて adalah transitif (menyampaikan ke pihak lain).', '伝えて is transitive (conveying to someone).'],
          ['聞き返す berarti bertanya balik.', '聞き返す means asking again.'],
          ['書き直す berarti menulis ulang.', '書き直す means rewriting.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V549',
    meaning: ['dapat dipahami; dimengerti; terhubung (telepon / jalur)', 'to be understood; to get through; to connect'],
    usage: [
      'Verba intransitif golongan 2 (一段動詞) untuk menyatakan bahasa atau maksud yang dapat dimengerti lawan bicara (日本語が通じる = bahasa Jepang dipahami, 話が通じる = nyambung diajak bicara), maupun sambungan telepon/jalan yang terhubung (電話が通じる = telepon tersambung).',
      'Intransitive Group 2 verb expressing that a language or point is understood (日本語が通じる = Japanese is understood, 話が通じる = we’re on the same wavelength) or that a phone line/road connects (電話が通じる).',
    ],
    guide: {
      pos: 'verb-2',
      transitivity: 'intransitive',
      collocations: [
        { ja: '旅先[たびさき]で勉強[べんきょう]した日本語[にほんご]が通[つう]じる', translation: ['bahasa Jepang yang dipelajari dipahami saat bepergian', 'the Japanese you studied is understood on your trip'] },
        { ja: '山[やま]の奥[おく]でスマホの電波[でんぱ]が通[つう]じない', translation: ['sinyal ponsel tidak terjangkau di pedalaman gunung', 'phone reception doesn’t reach deep in the mountains'] },
      ],
      trap: {
        wrong: ['日本語を通じる', '日本語を通じる'],
        right: ['日本語が通じる', '日本語が通じる'],
        note: [
          '通じる selalu intransitif sehingga subjek bahasa atau komunikasinya memakai partikel が (英語が通じる, 話が通じない), BUKAN を!',
          '通じる is intransitive, so mark the language or conversation with が (英語が通じる, 話が通じない), never を!',
        ],
      },
      kanjiLinks: [
        { character: '通', meaning: ['melalui; terhubung; tembus', 'pass through; connect'] },
      ],
    },
    examples: [
      {
        context: ['Wisata ke Jepang', 'Traveling in Japan'],
        ja: '初[はじ]めて日本[にほん]へ行[い]ったとき、お店[みせ]で自分[じぶん]の日本語[にほんご]が通[つう]じてとてもうれしかったです。',
        translation: ['Saat pertama kali ke Jepang, saya senang sekali bahasa Jepang saya dimengerti di toko.', 'When I visited Japan for the first time, I was thrilled that my Japanese was understood at the shops.'],
      },
      {
        context: ['Percakapan', 'Conversation'],
        ja: '文化[ぶんか]が違[ちが]うので、冗談[じょうだん]を言[い]っても相手[あいて]に通[つう]じないことがあります。',
        translation: ['Karena perbedaan budaya, kadang lelucon yang kita lontarkan tidak dipahami lawan bicara.', 'Because of cultural differences, jokes sometimes don’t get across to the other person.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih partikel dan bentuk verba yang tepat untuk "di hotel ini bahasa Inggris bisa dimengerti".', 'Choose the right phrasing for "English is understood at this hotel".'],
        'このホテルのフロントでは、英語[えいご]（　）ので安心[あんしん]です。',
        [
          ['が通[つう]じる', 'が通[つう]じる'],
          ['を通[つう]じる', 'を通[つう]じる'],
          ['を聞[き]き返[かえ]す', 'を聞[き]き返[かえ]す'],
          ['を読[よ]み上[あ]げる', 'を読[よ]み上[あ]げる'],
        ],
        0,
        [
          ['Benar! 英語が通じる memakai partikel が karena 通じる adalah verba intransitif.', 'Correct! 英語が通じる uses が because 通じる is intransitive.'],
          ['通じる tidak memakai partikel を.', '通じる does not take を.'],
          ['聞き返す berarti bertanya balik.', '聞き返す means to ask again.'],
          ['読み上げる berarti membacakan nyaring.', '読み上げる means to read aloud.'],
        ],
        { skill: 'form' },
      ),
      bilingualQ(
        ['Saat gempa besar, jaringan telepon sempat sibuk dan tidak bisa tersambung ke rumah orang tua. Lengkapi kalimatnya.', 'During the big earthquake, phone lines were congested and calls to your parents’ house would not go through. Complete the sentence.'],
        '地震[じしん]の直後[ちょくご]は回線[かいせん]が混[こ]んでいて、実家[じっか]に電話[でんわ]がまったく（　）ませんでした。',
        [
          ['通[つう]じ', '通[つう]じ'],
          ['尋[たず]ね', '尋[たず]ね'],
          ['打[う]ち明[あ]け', '打[う]ち明[あ]け'],
          ['書[か]き直[なお]し', '書[か]き直[なお]し'],
        ],
        0,
        [
          ['Benar! 電話が通じない berarti sambungan telepon tidak tersambung.', 'Correct! 電話が通じない means phone calls won’t go through.'],
          ['尋ねる berarti menanyakan.', '尋ねる means to ask.'],
          ['打ち明ける berarti menceritakan rahasia.', '打ち明ける means to confide.'],
          ['書き直す berarti menulis ulang.', '書き直す means to rewrite.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V550',
    meaning: ['kesalahpahaman; salah mengerti', 'misunderstanding; misconception'],
    usage: [
      'Menyebut kesalahan dalam menangkap ucapan, niat, atau fakta (誤解する = salah paham, 誤解を招く = mengundang salah paham, 誤解を解く = meluruskan kesalahpahaman). Dapat ditambah する.',
      'Refers to misinterpreting someone’s words, motives, or facts (誤解する = misunderstand, 誤解を招く = invite misunderstanding, 誤解を解く = clear up a misunderstanding). Pairs with する.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '直接[ちょくせつ]会[あ]って話[はな]し、誤解[ごかい]を解[と]く', translation: ['bertemu langsung untuk meluruskan kesalahpahaman', 'to meet in person and clear up a misunderstanding'] },
        { ja: '誤解[ごかい]を与[あた]えないように丁寧[ていねい]に説明[せつめい]する', translation: ['menjelaskan dengan cermat agar tidak menimbulkan salah paham', 'to explain carefully so as not to cause any misunderstanding'] },
      ],
      kanjiLinks: [
        { character: '誤', meaning: ['salah; keliru', 'error; mistake'] },
        { character: '解', meaning: ['mengerti; mengurai', 'understand; untie'] },
      ],
    },
    examples: [
      {
        context: ['Komunikasi lewat teks', 'Text communication'],
        ja: '短[みじか]いメッセージだけだと相手[あいて]に誤解[ごかい]されやすいので、電話[でんわ]で補足[ほそく]しました。',
        translation: ['Pesan yang terlalu singkat mudah disalahpahami, jadi saya menambahkan penjelasan lewat telepon.', 'Short text messages are easily misunderstood, so I followed up with a phone call.'],
      },
      {
        context: ['Menyelesaikan masalah', 'Resolving a conflict'],
        ja: 'お互[たが]いの誤解[ごかい]が解[と]けて、前[まえ]と同[おな]じように仲[なか]よく話[はな]せるようになりました。',
        translation: ['Setelah kesalahpahaman di antara kami lurus, kami bisa kembali mengobrol akrab seperti dulu.', 'Once our mutual misunderstanding was cleared up, we could talk warmly just like before.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 誤解[ごかい].', 'Choose the correct reading for 誤解[ごかい].'],
        '誤解[ごかい]',
        [
          ['ごかい', 'ごかい'],
          ['こかい', 'こかい'],
          ['ごげ', 'ごげ'],
          ['あやかい', 'あやかい'],
        ],
        0,
        [
          ['Benar! 誤解 dibaca ごかい.', 'Correct! 誤解 is read ごかい.'],
          ['誤 dibaca bersuara ご, bukan こ.', '誤 is voiced ご, not こ.'],
          ['解 di sini dibaca かい, bukan げ.', '解 is read かい here, not げ.'],
          ['誤 di kata majemuk ini memakai bacaan on ご, bukan kun あやま(る).', '誤 takes its on-reading ご here.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Kalimat pemberitahuan di selebaran agak ambigu sehingga panitia segera menambahkan catatan agar tidak menimbulkan salah paham. Lengkapi kalimatnya.', 'The flyer wording was ambiguous, so the organizers added a note to prevent any misunderstanding. Complete the sentence.'],
        '時間[じかん]の書[か]き方[かた]が分かりにくかったので、（　）を防[ふせ]ぐために注意書[ちゅういが]きを足[た]しました。',
        [
          ['誤解[ごかい]', '誤解[ごかい]'],
          ['賛成[さんせい]', '賛成[さんせい]'],
          ['会話[かいわ]', '会話[かいわ]'],
          ['返信[へんしん]', '返信[へんしん]'],
        ],
        0,
        [
          ['Benar! 誤解を防ぐ berarti mencegah kesalahpahaman.', 'Correct! 誤解を防ぐ means preventing misunderstanding.'],
          ['賛成 berarti persetujuan.', '賛成 means agreement.'],
          ['会話 berarti percakapan.', '会話 means conversation.'],
          ['返信 berarti balasan pesan.', '返信 means reply.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V551',
    meaning: ['laporan; pelaporan (hasil kerja / perkembangan)', 'report; briefing; informing'],
    usage: [
      'Menyebut penyampaian hasil, perkembangan, atau kejadian kepada atasan, guru, atau tim (結果を報告する = melaporkan hasil, 報告書 = dokumen laporan). Merupakan bagian pertama dari budaya kerja Jepang 報連相 (報告・連絡・相談). Dapat ditambah する.',
      'Refers to reporting results, progress, or incidents to a boss, teacher, or team (結果を報告する = report the results, 報告書 = written report). Part of the Japanese workplace principle 報連相. Pairs with する.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '出張[しゅっちょう]の結果[けっか]を上司[じょうし]に報告[ほうこく]する', translation: ['melaporkan hasil perjalanan dinas kepada atasan', 'to report the results of a business trip to one’s boss'] },
        { ja: '毎週[まいしゅう]月曜[げつよう]に進捗[しんちょく]の報告[ほうこく]を行[おこな]う', translation: ['melakukan laporan perkembangan setiap hari Senin', 'to give a progress report every Monday'] },
      ],
      kanjiLinks: [
        { character: '報', meaning: ['kabar; melaporkan', 'report; inform'] },
        { character: '告', meaning: ['memberitahukan', 'tell; announce'] },
      ],
    },
    examples: [
      {
        context: ['Di perusahaan', 'At a company'],
        ja: 'トラブルが起[お]きたときは、自分[じぶん]だけで抱[かか]え込[こ]まずにすぐ上司[じょうし]へ報告[ほうこく]してください。',
        translation: ['Jika terjadi masalah, jangan ditangani sendiri saja—segera laporkan kepada atasan.', 'When trouble occurs, don’t keep it to yourself—report it to your supervisor immediately.'],
      },
      {
        context: ['Rapat kelas', 'Class meeting'],
        ja: 'グループごとに調査[ちょうさ]した結果[けっか]を五分間[ごふんかん]で報告[ほうこく]しました。',
        translation: ['Setiap kelompok melaporkan hasil penyelidikannya dalam waktu lima menit.', 'Each group reported the results of its survey in five minutes.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 報告[ほうこく].', 'Choose the correct reading for 報告[ほうこく].'],
        '報告[ほうこく]',
        [
          ['ほうこく', 'ほうこく'],
          ['ほこく', 'ほこく'],
          ['ほうごく', 'ほうごく'],
          ['ぼうこく', 'ぼうこく'],
        ],
        0,
        [
          ['Benar! 報告 dibaca ほうこく.', 'Correct! 報告 is read ほうこく.'],
          ['報 dibaca panjang ほう, bukan ほ.', '報 has a long vowel ほう, not ほ.'],
          ['告 dibaca こく tanpa tenten.', '告 is unvoiced こく.'],
          ['報 dibaca ほう tanpa tenten.', '報 is unvoiced ほう.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Setelah selesai mengunjungi klien, Anda menelepon manajer untuk menyampaikan hasil pertemuan hari itu. Lengkapi kalimatnya.', 'After visiting a client, you call your manager to brief them on how the meeting went. Complete the sentence.'],
        '訪問[ほうもん]が終[お]わったので、これから部長[ぶちょう]に商談[しょうだん]の結果[けっか]を（　）します。',
        [
          ['報告[ほうこく]', '報告[ほうこく]'],
          ['反対[はんたい]', '反対[はんたい]'],
          ['誤解[ごかい]', '誤解[ごかい]'],
          ['通話[つうわ]', '通話[つうわ]'],
        ],
        0,
        [
          ['Benar! 商談の結果を報告する berarti melaporkan hasil pertemuan bisnis.', 'Correct! 商談の結果を報告する means reporting the outcome of the business meeting.'],
          ['反対 berarti menentang.', '反対 means opposing.'],
          ['誤解 berarti salah paham.', '誤解 means misunderstanding.'],
          ['通話 berarti percakapan telepon (tidak mengambil Hasil を).', '通話 means phone call (does not take 結果を).'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V552',
    meaning: ['percakapan telepon; panggilan suara', 'phone call; voice call'],
    usage: [
      'Menyebut aktivitas menelepon / sambungan suara lewat telepon atau aplikasi panggilan (通話する = berbicara di telepon, 通話料 = biaya telepon, ビデオ通話 = panggilan video). Sering terlihat pada papan imbauan di kereta Jepang.',
      'Refers to voice communication over a phone or call app (通話する = talk on the phone, 通話料 = call charge, ビデオ通話 = video call). Commonly seen on train etiquette signs in Japan.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '車内[しゃない]での通話[つうわ]はご遠慮[えんりょ]ください', translation: ['harap tidak menelepon di dalam gerbong kereta', 'please refrain from making phone calls inside the train'] },
        { ja: '海外[かいがい]の家族[かぞく]と無料[むりょう]アプリでビデオ通話[つうわ]する', translation: ['melakukan panggilan video dengan keluarga di luar negeri lewat aplikasi gratis', 'to make a video call with family abroad using a free app'] },
      ],
      kanjiLinks: [
        { character: '通', meaning: ['terhubung; menyambung', 'connect; pass'] },
        { character: '話', meaning: ['berbicara', 'talk'] },
      ],
    },
    examples: [
      {
        context: ['Di dalam shinkansen', 'On the shinkansen'],
        ja: '新幹線[しんかんせん]で電話[でんわ]がかかってきたら、デッキに出[で]てから通話[つうわ]するのがマナーです。',
        translation: ['Jika ada telepon masuk di shinkansen, sopan santunnya adalah keluar ke area penghubung gerbong sebelum berbicara.', 'When you get a call on the shinkansen, proper etiquette is to step out to the vestibule before talking.'],
      },
      {
        context: ['Kerja jarak jauh', 'Remote work'],
        ja: 'チャットでは説明[せつめい]が長[なが]くなりそうだったので、五分[ごふん]だけ音声[おんせい]通話[つうわ]で相談[そうだん]しました。',
        translation: ['Karena terasa akan kepanjangan jika dijelaskan lewat chat, kami berdiskusi lima menit lewat panggilan suara.', 'It would have taken too long to explain over chat, so we talked it over on a five-minute voice call.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 通話[つうわ].', 'Choose the correct reading for 通話[つうわ].'],
        '通話[つうわ]',
        [
          ['つうわ', 'つうわ'],
          ['つわ', 'つわ'],
          ['とおわ', 'とおわ'],
          ['つうはなし', 'つうはなし'],
        ],
        0,
        [
          ['Benar! 通話 dibaca つうわ.', 'Correct! 通話 is read つうわ.'],
          ['通 dibaca panjang つう, bukan つ.', '通 has a long vowel つう, not つ.'],
          ['Di kata majemuk ini 通 memakai bacaan on つう, bukan とお.', '通 takes its on-reading つう here, not とお.'],
          ['話 memakai bacaan on わ, bukan はなし.', '話 takes its on-reading わ here, not はなし.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Di rumah sakit terpasang papan larangan melakukan panggilan telepon di ruang tunggu agar tidak mengganggu pasien lain. Lengkapi kalimatnya.', 'A hospital sign asks visitors not to make phone calls in the waiting room so patients are not disturbed. Complete the sentence.'],
        '待合室[まちあいしつ]での携帯電話[けいたいでんわ]による（　）はお控[ひか]えください。',
        [
          ['通話[つうわ]', '通話[つうわ]'],
          ['表現[ひょうげん]', '表現[ひょうげん]'],
          ['意図[いと]', '意図[いと]'],
          ['賛成[さんせい]', '賛成[さんせい]'],
        ],
        0,
        [
          ['Benar! 携帯電話による通話はお控えください adalah ungkapan pengumuman resmi untuk melarang bertelepon.', 'Correct! 携帯電話による通話はお控えください is the standard official phrasing asking people not to talk on mobile phones.'],
          ['表現 berarti ungkapan.', '表現 means expression.'],
          ['意図 berarti maksud.', '意図 means intention.'],
          ['賛成 berarti persetujuan.', '賛成 means agreement.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V553',
    meaning: ['pesan (teks / suara / amanat)', 'message'],
    usage: [
      'Kata serapan katakana yang sangat sering dipakai untuk pesan chat di ponsel (メッセージを送る = mengirim pesan), pesan suara di mesin penjawab, kartu ucapan, maupun pesan moral sebuah film atau buku.',
      'Widely used loanword for text/chat messages (メッセージを送る = send a message), voicemails, greeting card notes, and the underlying message of a movie or book.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '誕生日[たんじょうび]のお祝[いわ]いメッセージを送[おく]る', translation: ['mengirim pesan ucapan selamat ulang tahun', 'to send a birthday congratulatory message'] },
        { ja: '作品[さくひん]に込[こ]められたメッセージを受[う]け取[と]る', translation: ['menangkap pesan yang terkandung dalam sebuah karya', 'to grasp the message embedded in a work'] },
      ],
    },
    examples: [
      {
        context: ['Janji temu', 'Meeting up'],
        ja: '電車[でんしゃ]が遅[おく]れているので、先[さき]に着[つ]いている友達[ともだち]にメッセージを送[おく]りました。',
        translation: ['Karena kereta terlambat, saya mengirim pesan ke teman yang sudah tiba lebih dulu.', 'My train is delayed, so I sent a message to my friend who already arrived.'],
      },
      {
        context: ['Kartu hadiah', 'Gift card'],
        ja: '送別[そうべつ]の花束[はなたば]に、部署[ぶしょ]のみんなのメッセージを添[そ]えて渡[わた]しました。',
        translation: ['Kami menyerahkan buket perpisahan disertai kartu pesan dari semua rekan divisi.', 'We presented the farewell bouquet along with a card full of messages from everyone in the department.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih kolokasi verba yang paling alami untuk "mengirim pesan ke teman lewat aplikasi chat".', 'Choose the most natural verb collocation for "send a message to a friend via chat app".'],
        '駅[えき]に着[つ]いたら、アプリで（　）ね。',
        [
          ['メッセージを送[おく]って', 'メッセージを送[おく]って'],
          ['メッセージを聞[き]き返[かえ]して', 'メッセージを聞[き]き返[かえ]して'],
          ['メッセージを通[つう]じて', 'メッセージを通[つう]じて'],
          ['メッセージを賛成[さんせい]して', 'メッセージを賛成[さんせい]して'],
        ],
        0,
        [
          ['Benar! メッセージを送る adalah kolokasi baku untuk mengirim pesan.', 'Correct! メッセージを送る is the standard collocation for sending a message.'],
          ['聞き返す berarti bertanya balik secara lisan.', '聞き返す means to ask someone to repeat themselves.'],
          ['通じる bersifat intransitif (tidak memakai を).', '通じる is intransitive (cannot take を).'],
          ['賛成する memakai に dan berarti menyetujui.', '賛成する takes に and means to agree.'],
        ],
        { skill: 'form' },
      ),
      bilingualQ(
        ['Setelah selesai menonton film dokumenter lingkungan itu, Anda terkesan oleh amanat kuat yang ingin disampaikan sutradaranya. Lengkapi kalimatnya.', 'After watching the environmental documentary, you are moved by the strong message the director wanted to convey. Complete the sentence.'],
        'その映画[えいが]には「自然[しぜん]を大切[たいせつ]にしよう」という強[つよ]い（　）が込[こ]められていました。',
        [
          ['メッセージ', 'メッセージ'],
          ['電話番号[でんわばんごう]', '電話番号[でんわばんごう]'],
          ['通話[つうわ]', '通話[つうわ]'],
          ['返信[へんしん]', '返信[へんしん]'],
        ],
        0,
        [
          ['Benar! メッセージが込められている berarti memuat pesan/amanat yang mendalam.', 'Correct! メッセージが込められている means a message is embedded in it.'],
          ['電話番号 adalah nomor telepon.', '電話番号 means phone number.'],
          ['通話 adalah panggilan suara.', '通話 means phone call.'],
          ['返信 adalah balasan pesan.', '返信 means reply.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V554',
    meaning: ['surel; email', 'email'],
    usage: [
      'Menyebut surat elektronik (メールを送る/出す = mengirim email, メールが届く = email masuk, メールをチェックする/確認する = mengecek email). Masih menjadi sarana komunikasi utama dalam dunia kerja dan kampus di Jepang.',
      'Refers to email (メールを送る = send an email, メールが届く = receive an email, メールを確認する = check email). Remains the primary channel for workplace and university communication in Japan.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '添付[てんぷ]ファイル付[つ]きでメールを送[おく]る', translation: ['mengirim surel dengan lampiran berkas', 'to send an email with an attached file'] },
        { ja: '毎朝[まいあさ]出社[しゅっしゃ]したらまずメールを確認[かくにん]する', translation: ['mengecek surel terlebih dahulu setiap pagi saat tiba di kantor', 'to check email first thing every morning at the office'] },
      ],
    },
    examples: [
      {
        context: ['Reservasi hotel', 'Hotel reservation'],
        ja: '予約[よやく]が完了[かんりょう]すると、登録[とうろく]したアドレスに確認[かくにん]メールが届[とど]きます。',
        translation: ['Setelah reservasi selesai, surel konfirmasi akan masuk ke alamat yang didaftarkan.', 'Once your booking is complete, a confirmation email arrives at your registered address.'],
      },
      {
        context: ['Korespondensi bisnis', 'Business correspondence'],
        ja: '送[おく]る前[まえ]に、宛先[あてさき]と件名[けんめい]に間違[まちが]いがないかメールを見直[みなお]します。',
        translation: ['Sebelum mengirim, saya meninjau ulang alamat penerima dan subjek surel agar tidak salah.', 'Before hitting send, I review the email recipient and subject line for any mistakes.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih partikel yang tepat untuk "mengirim dokumen melalui email".', 'Choose the right particle for "send the document by email".'],
        '会議[かいぎ]の資料[しりょう]は、先[さき]ほどメール（　）お送[おく]りしました。',
        [
          ['で', 'で'],
          ['を', 'を'],
          ['が', 'が'],
          ['と', 'と'],
        ],
        0,
        [
          ['Benar! メールで送る memakai で untuk menandai sarana pengiriman.', 'Correct! メールで送る uses で to mark the medium/method of sending.'],
          ['を menandai benda yang dikirim (資料を), bukan medianya.', 'を marks what is sent (資料を), not the medium.'],
          ['が tidak menandai sarana pengiriman.', 'が does not mark the means of delivery.'],
          ['と berarti "bersama / kutipan", bukan media kirim.', 'と does not mark the communication medium here.'],
        ],
        { skill: 'form' },
      ),
      bilingualQ(
        ['Setelah mendaftar akun baru, Anda membuka kotak masuk surel untuk mengklik tautan verifikasi. Lengkapi kalimatnya.', 'After signing up for a new account, you check your inbox for the verification email. Complete the sentence.'],
        '会員登録[かいいんとうろく]を済[す]ませたら、認証[にんしょう]用[よう]の（　）が届[とど]いているか確認[かくにん]してください。',
        [
          ['メール', 'メール'],
          ['通話[つうわ]', '通話[つうわ]'],
          ['話[はな]し方[かた]', '話[はな]し方[かた]'],
          ['反対[はんたい]', '反対[はんたい]'],
        ],
        0,
        [
          ['Benar! 認証用のメールが届いているか確認する berarti memastikan surel verifikasi sudah masuk.', 'Correct! 認証用のメールが届いているか確認する means checking whether the verification email has arrived.'],
          ['通話 adalah panggilan telepon.', '通話 means phone call.'],
          ['話し方 adalah gaya berbicara.', '話し方 means speaking style.'],
          ['反対 adalah penolakan.', '反対 means opposition.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V555',
    meaning: ['nomor telepon', 'telephone number'],
    usage: [
      'Menyebut nomor telepon rumah, kantor, maupun ponsel (電話番号を教える = memberi tahu nomor telepon, 電話番号を間違える = salah memasukkan nomor telepon). Saat menyebut nomor telepon di Jepang, tanda hubung dibaca の (mis. 090-1234 → ゼロきゅうゼロ の いちにさんよん).',
      'Refers to a landline, office, or mobile phone number (電話番号を教える = give one’s phone number). When reading Japanese phone numbers aloud, hyphens are pronounced の.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '緊急[きんきゅう]時[じ]の連絡先[れんらくさき]として電話番号[でんわばんごう]を登録[とうろく]する', translation: ['mendaftarkan nomor telepon sebagai kontak darurat', 'to register a phone number as an emergency contact'] },
        { ja: '名刺[めいし]に書[か]かれた電話番号[でんわばんごう]にかける', translation: ['menelepon nomor yang tertulis di kartu nama', 'to dial the phone number printed on a business card'] },
      ],
      kanjiLinks: [
        { character: '電', meaning: ['listrik', 'electricity'] },
        { character: '話', meaning: ['bicara', 'talk'] },
        { character: '番', meaning: ['urutan; nomor', 'number; turn'] },
        { character: '号', meaning: ['nomor; tanda', 'number; code'] },
      ],
    },
    examples: [
      {
        context: ['Mengisi formulir klinik', 'Filling out a clinic form'],
        ja: '受付[うけつけ]の用紙[ようし]に、お名前[なまえ]とご住所[じゅうしょ]、連絡[れんらく]のつく電話番号[でんわばんごう]をご記入[きにゅう]ください。',
        translation: ['Mohon tuliskan nama, alamat, dan nomor telepon yang dapat dihubungi pada formulir resepsionis.', 'Please write your name, address, and a reachable phone number on the reception form.'],
      },
      {
        context: ['Ganti kartu SIM', 'Switching SIM cards'],
        ja: '携帯[けいたい]会社[がいしゃ]を乗[の]り換[か]えましたが、電話番号[でんわばんごう]は以前[いぜん]と同[おな]じまま使[つか]えます。',
        translation: ['Saya berganti operator seluler, tetapi nomor teleponnya tetap bisa memakai nomor yang lama.', 'I switched mobile carriers, but I was able to keep the same phone number as before.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 電話番号[でんわばんごう].', 'Choose the correct reading for 電話番号[でんわばんごう].'],
        '電話番号[でんわばんごう]',
        [
          ['でんわばんごう', 'でんわばんごう'],
          ['でんわはんごう', 'でんわはんごう'],
          ['でんわばんこ', 'でんわばんこ'],
          ['でんばばんごう', 'でんばばんごう'],
        ],
        0,
        [
          ['Benar! 電話番号 dibaca でんわばんごう.', 'Correct! 電話番号 is read でんわばんごう.'],
          ['番 dibaca bersuara ばん, bukan はん.', '番 is voiced ばん, not はん.'],
          ['号 dibaca bersuara dan panjang ごう, bukan こ.', '号 is voiced and long ごう, not こ.'],
          ['電話 dibaca でんわ, bukan でんば.', '電話 is read でんわ, not でんば.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Saat memesan pengiriman barang secara daring, Anda menuliskan nomor telepon agar kurir bisa menghubungi jika kesulitan mencari alamat. Lengkapi kalimatnya.', 'When ordering a delivery online, you enter your phone number so the driver can reach you if needed. Complete the sentence.'],
        '配達員[はいたついん]が連絡[れんらく]できるように、申込[もうしこみ]画面[がめん]に携帯[けいたい]の（　）を入力[にゅうりょく]しました。',
        [
          ['電話番号[でんわばんごう]', '電話番号[でんわばんごう]'],
          ['語句[ごく]', '語句[ごく]'],
          ['話題[わだい]', '話題[わだい]'],
          ['意図[いと]', '意図[いと]'],
        ],
        0,
        [
          ['Benar! 携帯の電話番号を入力する berarti memasukkan nomor ponsel.', 'Correct! 携帯の電話番号を入力する means entering your mobile phone number.'],
          ['語句 adalah kata/frasa.', '語句 means words/phrases.'],
          ['話題 adalah topik pembicaraan.', '話題 means topic.'],
          ['意図 adalah maksud/niat.', '意図 means intention.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V556',
    meaning: ['memanggil (keluar / ke ruangan / lewat pengeras suara)', 'to summon; to call out; to page'],
    usage: [
      'Menyatakan tindakan memanggil seseorang keluar dari tempatnya, memanggil menghadap ke ruang tertentu, atau memanggil lewat telepon/pengeras suara (職員室に呼び出す = memanggil ke ruang guru, 名前を呼び出す = memanggil nama di ruang tunggu).',
      'Expresses summoning someone to come out or report to a room, or calling/paging someone via intercom or phone (職員室に呼び出す = summon to the staff room, 名前を呼び出す = call a name).',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'transitive',
      collocations: [
        { ja: '病院[びょういん]の待合室[まちあいしつ]で患者[かんじゃ]を呼[よ]び出[だ]す', translation: ['memanggil pasien di ruang tunggu rumah sakit', 'to call a patient from the hospital waiting room'] },
        { ja: '急用[きゅうよう]で友達[ともだち]を駅前[えきまえ]に呼[よ]び出[だ]す', translation: ['memanggil teman ke depan stasiun karena urusan mendadak', 'to ask a friend to come out to the station on urgent business'] },
      ],
      kanjiLinks: [
        { character: '呼', meaning: ['memanggil', 'call'] },
        { character: '出', meaning: ['keluar', 'come out'] },
      ],
    },
    examples: [
      {
        context: ['Di bandara', 'At the airport'],
        ja: '搭乗[とうじょう]時間[じかん]が迫[せま]っていたため、遅[おく]れた乗客[じょうきゃく]が館内[かんない]放送[ほうそう]で呼[よ]び出[だ]されました。',
        translation: ['Karena waktu naik pesawat sudah mepet, penumpang yang terlambat dipanggil lewat pengeras suara bandara.', 'Boarding time was almost up, so the late passenger was paged over the terminal intercom.'],
      },
      {
        context: ['Di sekolah', 'At school'],
        ja: 'テストの結果[けっか]について話[はな]しがあると言[い]われて、放課後[ほうかご]に職員室[しょくいんしつ]へ呼[よ]び出[だ]されました。',
        translation: ['Saya dipanggil ke ruang guru sepulang sekolah karena ada yang ingin dibicarakan tentang hasil ujian.', 'I was summoned to the teachers’ office after school to discuss my exam results.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 呼[よ]び出[だ]す.', 'Choose the correct reading for 呼[よ]び出[だ]す.'],
        '呼[よ]び出[だ]す',
        [
          ['よびだす', 'よびだす'],
          ['よびです', 'よびです'],
          ['よみだす', 'よみだす'],
          ['こびだす', 'こびだす'],
        ],
        0,
        [
          ['Benar! 呼び出す dibaca よびだす.', 'Correct! 呼び出す is read よびだす.'],
          ['出す dibaca だす, bukan です.', '出す is read だす, not です.'],
          ['呼 dibaca よ(ぶ), bukan よ(む).', '呼 is よ(ぶ), not よ(む).'],
          ['呼 di verba ini memakai bacaan kun よ(び).', '呼 takes the kun-reading よ(び) here.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Di restoran, Anda menekan tombol di meja untuk memanggil pelayan saat ingin memesan makanan. Lengkapi kalimatnya.', 'At a restaurant, you press the table button to summon a server when ready to order. Complete the sentence.'],
        '注文[ちゅうもん]が決[き]まったので、テーブルのボタンを押[お]して店員[てんいん]さんを（　）ました。',
        [
          ['呼[よ]び出[だ]し', '呼[よ]び出[だ]し'],
          ['書[か]き直[なお]し', '書[か]き直[なお]し'],
          ['聞[き]き返[かえ]し', '聞[き]き返[かえ]し'],
          ['打[う]ち明[あ]け', '打[う]ち明[あ]け'],
        ],
        0,
        [
          ['Benar! 店員さんを呼び出す berarti memanggil pelayan (tombolnya sendiri disebut 呼び出しボタン).', 'Correct! 店員さんを呼び出す means calling/summoning the server (the button itself is a 呼び出しボタン).'],
          ['書き直す berarti menulis ulang.', '書き直す means to rewrite.'],
          ['聞き返す berarti bertanya balik.', '聞き返す means to ask again.'],
          ['打ち明ける berarti mencurahkan rahasia.', '打ち明ける means to confide.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V557',
    meaning: ['menulis ulang; merevisi tulisan', 'to rewrite; to write over again'],
    usage: [
      'Verba majemuk 書く + 直す (melakukan ulang). Dipakai saat mengulang penulisan formulir yang salah tulis, memperbaiki kalimat karangan, atau merapikan tulisan tangan (書類を書き直す = menulis ulang dokumen, 履歴書を書き直す = menulis ulang CV).',
      'Compound verb 書く + 直す ("redo"). Used when redoing a form with a mistake, revising an essay, or rewriting messy handwriting (書類を書き直す = rewrite a document, 履歴書を書き直す = rewrite a résumé).',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'transitive',
      collocations: [
        { ja: '漢字[かんじ]を間違[まちが]えた履歴書[りれきしょ]を最初[さいしょ]から書[か]き直[なお]す', translation: ['menulis ulang CV dari awal karena salah menulis kanji', 'to rewrite a résumé from scratch after making a kanji mistake'] },
        { ja: '分[わ]かりにくい段落[だんらく]を簡潔[かんけつ]に書[か]き直[なお]す', translation: ['menulis ulang paragraf yang rumit agar lebih ringkas', 'to rewrite a confusing paragraph more concisely'] },
      ],
      kanjiLinks: [
        { character: '書', meaning: ['menulis', 'write'] },
        { character: '直', meaning: ['memperbaiki; mengulang', 'fix; redo'] },
      ],
    },
    examples: [
      {
        context: ['Mengisi formulir bank', 'Filling out a bank form'],
        ja: '口座[こうざ]番号[ばんごう]を一桁[ひとけた]間違[まちが]えてしまったので、新[あたら]しい用紙[ようし]に書[か]き直[なお]しました。',
        translation: ['Karena salah menulis satu angka nomor rekening, saya menulis ulang di formulir baru.', 'I got one digit of the account number wrong, so I rewrote it on a fresh form.'],
      },
      {
        context: ['Menyunting artikel', 'Editing an article'],
        ja: '先輩[せんぱい]からのアドバイスをもとに、レポートの結論[けつろん]部分[ぶぶん]を書[か]き直[なお]しました。',
        translation: ['Berdasarkan masukan dari senior, saya menulis ulang bagian kesimpulan laporan.', 'Based on my senior’s advice, I rewrote the conclusion section of the report.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 書[か]き直[なお]す.', 'Choose the correct reading for 書[か]き直[なお]す.'],
        '書[か]き直[なお]す',
        [
          ['かきなおす', 'かきなおす'],
          ['かきなす', 'かきなす'],
          ['しょなおす', 'しょなおす'],
          ['かきかえす', 'かきかえす'],
        ],
        0,
        [
          ['Benar! 書き直す dibaca かきなおす.', 'Correct! 書き直す is read かきなおす.'],
          ['直す dibaca なおす, bukan なす.', '直す is read なおす, not なす.'],
          ['書 memakai bacaan kun か(き), bukan しょ.', '書 takes the kun-reading か(き) here, not しょ.'],
          ['かきかえす bukan bacaan 書き直す.', 'かきかえす is not the reading of 書き直す.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Karena tulisan tangan pada kartu pos terlalu berantakan untuk dikirim kepada guru, Anda mengambil kartu baru dan menulisnya ulang dengan rapi. Lengkapi kalimatnya.', 'Because your handwriting on the postcard looked too messy to send to your teacher, you take a new card and write it over neatly. Complete the sentence.'],
        '字[じ]が汚[きたな]くなってしまったので、新[あたら]しいはがきに丁寧[ていねい]に（　）ました。',
        [
          ['書[か]き直[なお]し', '書[か]き直[なお]し'],
          ['読[よ]み上[あ]げ', '読[よ]み上[あ]げ'],
          ['聞[き]き返[かえ]し', '聞[き]き返[かえ]し'],
          ['話[はな]しかけ', '話[はな]しかけ'],
        ],
        0,
        [
          ['Benar! 新しいはがきに丁寧に書き直しました berarti menulisnya ulang dengan rapi di kartu pos baru.', 'Correct! 新しいはがきに丁寧に書き直しました means neatly rewrote it on a new postcard.'],
          ['読み上げる berarti membacakan dengan suara lantang.', '読み上げる means to read aloud.'],
          ['聞き返す berarti menanyakan kembali.', '聞き返す means to ask again.'],
          ['話しかける berarti mengajak bicara.', '話しかける means to strike up a conversation.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V558',
    meaning: ['membacakan dengan suara nyaring (di depan orang banyak)', 'to read aloud; to call out (a list, speech, or announcement)'],
    usage: [
      'Menyatakan tindakan membacakan daftar nama, naskah pidato, pesan ucapan, atau hasil keputusan dengan suara lantang agar didengar hadirin (名前を読み上げる = membacakan daftar nama, 祝辞を読み上げる = membacakan kata sambutan).',
      'Refers to reading a list of names, a prepared speech, a certificate, or an announcement aloud for an audience to hear (名前を読み上げる = call out names, 祝辞を読み上げる = read a congratulatory address aloud).',
    ],
    guide: {
      pos: 'verb-2',
      transitivity: 'transitive',
      collocations: [
        { ja: '卒業式[そつぎょうしき]で卒業生[そつぎょうせい]の名前[なまえ]を一人[ひとり]ずつ読[よ]み上[あ]げる', translation: ['membacakan nama lulusan satu per satu pada upacara kelulusan', 'to read out each graduate’s name one by one at the ceremony'] },
        { ja: '当選[とうせん]番号[ばんごう]をマイクで読[よ]み上[あ]げる', translation: ['membacakan nomor pemenang undian lewat mikrofon', 'to read the winning numbers aloud into a microphone'] },
      ],
      kanjiLinks: [
        { character: '読', meaning: ['membaca', 'read'] },
        { character: '上', meaning: ['mengangkat suara; sampai selesai', 'raise; finish'] },
      ],
    },
    examples: [
      {
        context: ['Upacara penghargaan', 'Awards ceremony'],
        ja: '司会者[しかいしゃ]が受賞者[じゅしょうしゃ]の名前[なまえ]を読[よ]み上[あ]げると、会場[かいじょう]から大[おお]きな拍手[はくしゅ]が起[お]きました。',
        translation: ['Ketika pembawa acara membacakan nama penerima penghargaan, tepuk tangan meriah bergemuruh di aula.', 'When the host read out the award winner’s name, loud applause filled the hall.'],
      },
      {
        context: ['Di kelas', 'In class'],
        ja: '先生[せんせい]は黒板[こくばん]の前[まえ]に立[た]ち、今日[きょう]の例文[れいぶん]をゆっくり読[よ]み上[あ]げました。',
        translation: ['Guru berdiri di depan papan tulis lalu membacakan kalimat contoh hari ini perlahan-lahan dengan suara lantang.', 'The teacher stood before the board and slowly read today’s example sentences aloud.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 読[よ]み上[あ]げる.', 'Choose the correct reading for 読[よ]み上[あ]げる.'],
        '読[よ]み上[あ]げる',
        [
          ['よみあげる', 'よみあげる'],
          ['よみあがる', 'よみあがる'],
          ['よびあげる', 'よびあげる'],
          ['どくあげる', 'どくあげる'],
        ],
        0,
        [
          ['Benar! 読み上げる dibaca よみあげる.', 'Correct! 読み上げる is read よみあげる.'],
          ['上げる (transitif) dibaca あげる, bukan あがる.', 'Transitive 上げる is read あげる, not あがる.'],
          ['読 adalah よ(み), bukan よ(び) (呼ぶ).', '読 is よ(み), not よ(び) (from 呼ぶ).'],
          ['読 di verba ini memakai bacaan kun よ(み), bukan どく.', '読 takes the kun-reading よ(み) here, not どく.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Pada pesta pernikahan, pembawa acara membacakan dengan lantang surat ucapan selamat yang dikirim kerabat dari jauh. Lengkapi kalimatnya.', 'At a wedding reception, the emcee reads aloud congratulatory telegrams sent by distant relatives. Complete the sentence.'],
        '披露宴[ひろうえん]の途中[とちゅう]で、司会[しかい]が遠方[えんぽう]から届[とど]いた祝電[しゅくでん]を（　）ました。',
        [
          ['読[よ]み上[あ]げ', '読[よ]み上[あ]げ'],
          ['書[か]き直[なお]し', '書[か]き直[なお]し'],
          ['打[う]ち明[あ]け', '打[う]ち明[あ]け'],
          ['聞[き]き返[かえ]し', '聞[き]き返[かえ]し'],
        ],
        0,
        [
          ['Benar! 祝電を読み上げる berarti membacakan telegram ucapan selamat di hadapan tamu.', 'Correct! 祝電を読み上げる means reading congratulatory telegrams aloud before the guests.'],
          ['書き直す berarti menulis ulang.', '書き直す means to rewrite.'],
          ['打ち明ける berarti mencurahkan rahasia.', '打ち明ける means to confide a secret.'],
          ['聞き返す berarti bertanya balik.', '聞き返す means to ask again.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V559',
    meaning: ['mencurahkan isi hati; mengaku / membuka rahasia', 'to confide; to confess; to open up about (a secret or worry)'],
    usage: [
      'Menyatakan tindakan menceritakan rahasia, kekhawatiran, atau perasaan terpendam yang selama ini disimpan sendiri kepada orang yang dipercaya (秘密を打ち明ける = membuka rahasia, 悩みを打ち明ける = mencurahkan keresahan hati).',
      'Means opening up about a secret, worry, or hidden feelings you had been keeping to yourself to someone you trust (秘密を打ち明ける = confide a secret, 悩みを打ち明ける = share one’s troubles).',
    ],
    guide: {
      pos: 'verb-2',
      transitivity: 'transitive',
      collocations: [
        { ja: 'ずっと抱[かか]えていた悩[なや]みを親友[しんゆう]に打[う]ち明[あ]ける', translation: ['mencurahkan keresahan yang lama dipendam kepada sahabat karib', 'to confide long-held worries to a close friend'] },
        { ja: '本当[ほんとう]の理由[りゆう]を正直[しょうじき]に打[う]ち明[あ]ける', translation: ['mengaku terus terang tentang alasan yang sebenarnya', 'to honestly reveal the true reason'] },
      ],
      kanjiLinks: [
        { character: '打', meaning: ['memukul; membuka', 'strike; open'] },
        { character: '明', meaning: ['terang; jelas', 'bright; clear'] },
      ],
    },
    examples: [
      {
        context: ['Berbicara dengan sahabat', 'Talking with a close friend'],
        ja: '誰[だれ]にも言[い]えなかった進路[しんろ]の悩[なや]みを親友[しんゆう]に打[う]ち明[あ]けたら、気持[きも]ちがずいぶん楽[らく]になりました。',
        translation: ['Setelah mencurahkan kegalauan soal masa depan yang tak bisa kuceritakan ke siapa pun kepada sahabat, hatiku terasa jauh lebih lega.', 'Once I confided my career worries to my best friend, I felt a huge weight lift off my chest.'],
      },
      {
        context: ['Mengaku jujur', 'Being honest'],
        ja: '実[じつ]は高所[こうしょ]恐怖症[きょうふしょう]だと、観覧車[かんらんしゃ]に乗[の]る直前[ちょくぜん]に打[う]ち明[あ]けました。',
        translation: ['Tepat sebelum naik bianglala, saya mengaku bahwa sebenarnya saya takut ketinggian.', 'Right before getting on the Ferris wheel, I confessed that I’m actually afraid of heights.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 打[う]ち明[あ]ける.', 'Choose the correct reading for 打[う]ち明[あ]ける.'],
        '打[う]ち明[あ]ける',
        [
          ['うちあける', 'うちあける'],
          ['ぶちあける', 'ぶちあける'],
          ['うちみける', 'うちみける'],
          ['だちあける', 'だちあける'],
        ],
        0,
        [
          ['Benar! 打ち明ける dibaca うちあける.', 'Correct! 打ち明ける is read うちあける.'],
          ['Bentuk bakunya adalah うちあける (bukan ぶちあける).', 'The standard reading is うちあける (not ぶちあける).'],
          ['明ける dibaca あける, bukan みける.', '明ける is read あける, not みける.'],
          ['打 memakai bacaan kun う(ち), bukan だ.', '打 takes the kun-reading う(ち) here, not だ.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Setelah lama ragu, rekan Anda akhirnya memberanikan diri mengaku terus terang bahwa ia berencana pindah kerja bulan depan. Lengkapi kalimatnya.', 'After hesitating for a long time, your colleague finally opens up and tells you he plans to change jobs next month. Complete the sentence.'],
        '迷[まよ]っていた同僚[どうりょう]が、実[じつ]は転職[てんしょく]を考[かんが]えていると私[わたし]に（　）くれました。',
        [
          ['打[う]ち明[あ]けて', '打[う]ち明[あ]けて'],
          ['呼[よ]び出[だ]して', '呼[よ]び出[だ]して'],
          ['読[よ]み上[あ]げて', '読[よ]み上[あ]げて'],
          ['聞[き]き返[かえ]して', '聞[き]き返[かえ]して'],
        ],
        0,
        [
          ['Benar! 打ち明けてくれました berarti mempercayakan rahasia/rencana pribadinya kepada kita.', 'Correct! 打ち明けてくれました means confided his personal plan to me.'],
          ['呼び出す berarti memanggil.', '呼び出す means to summon.'],
          ['読み上げる berarti membacakan nyaring.', '読み上げる means to read aloud.'],
          ['聞き返す berarti menanyakan kembali.', '聞き返す means to ask again.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V560',
    meaning: ['pertukaran pendapat; diskusi tukar pikiran', 'exchange of views; open discussion'],
    usage: [
      'Menyebut kegiatan saling bertukar pandangan secara setara dan terbuka dalam seminar, lokakarya, rapat komunitas, maupun forum kerja (意見交換をする = bertukar pendapat, 意見交換会 = forum tukar pendapat). Dapat ditambah する.',
      'Refers to openly exchanging views on equal footing in a workshop, seminar, community forum, or workplace meeting (意見交換をする = exchange views, 意見交換会 = discussion session). Pairs with する.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '講演[こうえん]の後[あと]で活発[かっぱつ]な意見交換[いけんこうかん]を行[おこな]う', translation: ['mengadakan pertukaran pendapat yang aktif seusai kuliah umum', 'to hold a lively exchange of views after the lecture'] },
        { ja: '地域[ちいき]住民[じゅうみん]との意見交換[いけんこうかん]会[かい]に参加[さんか]する', translation: ['mengikuti forum tukar pendapat bersama warga setempat', 'to attend a community discussion session'] },
      ],
      kanjiLinks: [
        { character: '意', meaning: ['pikiran', 'mind; idea'] },
        { character: '見', meaning: ['pandangan', 'view'] },
        { character: '交', meaning: ['saling berganti; berinteraksi', 'exchange; interact'] },
        { character: '換', meaning: ['menukar', 'swap; exchange'] },
      ],
    },
    examples: [
      {
        context: ['Seminar antarjurusan', 'Interdepartmental seminar'],
        ja: '他[ほか]の部署[ぶしょ]のメンバーと意見交換[いけんこうかん]をしたことで、新[あたら]しい視点[してん]に気[き]づきました。',
        translation: ['Berkat bertukar pendapat dengan anggota divisi lain, saya menemukan sudut pandang baru.', 'Exchanging views with members of other departments opened my eyes to new perspectives.'],
      },
      {
        context: ['Lokakarya guru', 'Teachers’ workshop'],
        ja: '授業[じゅぎょう]の工夫[くふう]について、近隣[きんりん]の学校[がっこう]の先生方[せんせいがた]と意見交換[いけんこうかん]の場[ば]を設[もう]けました。',
        translation: ['Kami mengadakan forum pertukaran pendapat bersama guru-guru sekolah sekitar mengenai inovasi pengajaran.', 'We arranged a discussion forum with teachers from nearby schools to exchange teaching ideas.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 意見交換[いけんこうかん].', 'Choose the correct reading for 意見交換[いけんこうかん].'],
        '意見交換[いけんこうかん]',
        [
          ['いけんこうかん', 'いけんこうかん'],
          ['いけんこかん', 'いけんこかん'],
          ['いげんこうかん', 'いげんこうかん'],
          ['いけんこうがん', 'いけんこうがん'],
        ],
        0,
        [
          ['Benar! 意見交換 dibaca いけんこうかん.', 'Correct! 意見交換 is read いけんこうかん.'],
          ['交 dibaca panjang こう, bukan こ.', '交 has a long vowel こう, not こ.'],
          ['見 dibaca けん tanpa tenten.', '見 is unvoiced けん.'],
          ['換 dibaca かん tanpa tenten.', '換 is unvoiced かん.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Seusai pemaparan materi, panitia menyediakan waktu 30 menit agar pembicara dan peserta bisa saling bertukar gagasan. Lengkapi kalimatnya.', 'After the presentation, the organizers set aside 30 minutes for speakers and attendees to share and trade ideas. Complete the sentence.'],
        '発表[はっぴょう]のあと、参加者[さんかしゃ]同士[どうし]で三十分[さんじゅっぷん]ほど自由[じゆう]に（　）をする時間[じかん]があります。',
        [
          ['意見交換[いけんこうかん]', '意見交換[いけんこうかん]'],
          ['通話[つうわ]', '通話[つうわ]'],
          ['誤解[ごかい]', '誤解[ごかい]'],
          ['電話番号[でんわばんごう]', '電話番号[でんわばんごう]'],
        ],
        0,
        [
          ['Benar! 参加者同士で自由に意見交換をする berarti bertukar pendapat secara bebas antarpeserta.', 'Correct! 参加者同士で自由に意見交換をする means freely exchanging views among participants.'],
          ['通話 adalah panggilan telepon.', '通話 means phone call.'],
          ['誤解 adalah kesalahpahaman.', '誤解 means misunderstanding.'],
          ['電話番号 adalah nomor telepon.', '電話番号 means phone number.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
];
