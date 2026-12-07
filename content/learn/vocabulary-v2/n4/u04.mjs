// JLPT N4 Unit 04 — Saling membantu (Helping Each Other)
// Single-source bilingual authored module (35 items: V106–V140).
import { bilingualQ } from '../bilingual-unit.mjs';

export default [
  {
    id: 'V106',
    meaning: ['membantu (pekerjaan/tugas)', 'to help (with a task); to assist'],
    usage: [
      'Verba transitif Golongan 1 untuk membantu pekerjaan sehari-hari seperti memasak, pindahan, atau tugas kantor. Berbeda dari 助ける yang dipakai untuk menolong dari kesulitan/bahaya.',
      'Group 1 transitive verb for lending a hand with everyday chores, moving, or work tasks. Distinct from 助ける, which is for rescuing or helping someone out of trouble.',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'transitive',
      register: 'neutral',
      collocations: [
        { ja: '引[ひ]っ越[こ]しを手伝[てつだ]う', translation: ['membantu pindahan', 'to help with moving'] },
        { ja: '家事[かじ]を手伝[てつだ]う', translation: ['membantu pekerjaan rumah tangga', 'to help with housework'] },
      ],
      nuance: [
        {
          compareTerm: '助[たす]ける',
          compareReading: 'たすける',
          diff: [
            '手伝[てつだ]う dipakai saat ikut meringankan tugas biasa (memasak, mengangkat barang), sedangkan 助[たす]ける untuk menyelamatkan dari bahaya atau menolong saat benar-benar kesulitan.',
            '手伝[てつだ]う is for pitching in on ordinary tasks (cooking, carrying boxes), whereas 助[たす]ける is for rescuing from danger or serious trouble.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '手', meaning: ['tangan', 'hand'] },
        { character: '伝', meaning: ['meneruskan; membantu', 'pass along; assist'] },
      ],
    },
    examples: [
      {
        context: ['Di rumah', 'At home'],
        ja: '日曜日[にちようび]は母[はは]の夕飯[ゆうはん]づくりを手伝[てつだ]いました。',
        translation: ['Pada hari Minggu saya membantu ibu menyiapkan makan malam.', 'On Sunday I helped my mother make dinner.'],
      },
      {
        context: ['Di kantor', 'At the office'],
        ja: 'もし忙[いそが]しければ、資料[しりょう]のコピーを手伝[てつだ]いましょうか。',
        translation: ['Kalau kamu sedang sibuk, mau kubantu fotokopi dokumennya?', 'If you are busy, shall I help photocopy the handouts?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 手伝[てつだ]う.', 'Choose the correct reading for 手伝[てつだ]う.'],
        '手伝[てつだ]う',
        [
          ['てつだう', 'てつだう'],
          ['しゅでんう', 'しゅでんう'],
          ['てつたう', 'てつたう'],
          ['てでんう', 'てでんう'],
        ],
        0,
        [
          ['Benar! 手伝う dibaca てつだう.', 'Correct! 手伝う is read てつだう.'],
          ['Kata ini memakai bacaan khusus てつだう.', 'This verb uses the reading てつだう.'],
          ['Perhatikan bunyi bersuara だ (てつだう).', 'Note the voiced だ in てつだう.'],
          ['伝 di sini dibaca つだ.', '伝 is read つだ here.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda ikut meringankan pekerjaan teman yang sedang pindahan apartemen. Pilih verba yang tepat.', 'You pitch in to help a friend move apartments. Choose the right verb.'],
        '週末[しゅうまつ]に友達[ともだち]の引[ひ]っ越[こ]しを（　）約束[やくそく]をしています。',
        [
          ['手伝[てつだ]う', '手伝[てつだ]う'],
          ['助[たす]かる', '助[たす]かる'],
          ['頼[たよ]る', '頼[たよ]る'],
          ['訪[たず]ねる', '訪[たず]ねる'],
        ],
        0,
        [
          ['Tepat! 引っ越しを手伝う berarti membantu pekerjaan pindahan.', 'Right! 引っ越しを手伝う means helping with a move.'],
          ['助かる adalah intransitif (“tertolong”).', '助かる is intransitive (“to be saved/helped”).'],
          ['頼る berarti mengandalkan.', '頼る means to rely on.'],
          ['訪ねる berarti mengunjungi.', '訪ねる means to visit.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V107',
    meaning: ['menolong; menyelamatkan', 'to help (in trouble); to rescue; to save'],
    usage: [
      'Verba transitif Golongan 2 (一段) untuk menyelamatkan nyawa/hewan atau menolong seseorang yang sedang dalam kesulitan berat. Pasangan intransitifnya adalah 助かる (tertolong/selamat).',
      'Transitive Group 2 (Ichidan) verb for rescuing someone from danger or helping them out of real hardship. Its intransitive counterpart is 助かる (to be saved/helped).',
    ],
    guide: {
      pos: 'verb-2',
      transitivity: 'transitive',
      register: 'neutral',
      pair: {
        itemId: 'V138',
        term: '助かる',
        reading: 'たすかる',
        role: 'intransitive',
        note: [
          'Pasangan intransitifnya adalah 助[たす]かる (tertolong / sangat terbantu / selamat).',
          'Its intransitive counterpart is 助[たす]かる (to be saved / greatly helped).',
        ],
      },
      collocations: [
        { ja: '困[こま]っている人[ひと]を助[たす]ける', translation: ['menolong orang yang kesulitan', 'to help someone in trouble'] },
        { ja: '命[いのち]を助[たす]ける', translation: ['menyelamatkan nyawa', 'to save a life'] },
      ],
      kanjiLinks: [{ character: '助', meaning: ['menolong; membantu', 'help; rescue'] }],
    },
    examples: [
      {
        context: ['Saling menolong', 'Mutual support'],
        ja: '災害[さいがい]のときは、地域[ちいき]の人[ひと]みんなで助[たす]け合[あ]うことが大切[たいせつ]です。',
        translation: ['Saat terjadi bencana, sangat penting bagi warga sekitar untuk saling menolong.', 'In times of disaster, it is vital for neighbors to help one another.'],
      },
      {
        context: ['Menolong di jalan', 'Helping on the street'],
        ja: '道[みち]で倒[たお]れたお年寄[としよ]りを、通[とお]りかかった人[ひと]が助[たす]けました。',
        translation: ['Seorang pejalan kaki menolong lansia yang terjatuh di jalan.', 'A passerby came to the aid of an elderly person who had fallen on the street.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih verba yang tepat untuk situasi darurat “menyelamatkan anak kucing yang terjebak”.', 'Choose the right verb for rescuing a trapped kitten.'],
        '川[かわ]に落[お]ちた子猫[こねこ]を近所[きんじょ]の人[ひと]が（　）。',
        [
          ['助[たす]けました', '助[たす]けました'],
          ['手伝[てつだ]いました', '手伝[てつだ]いました'],
          ['届[とど]けました', '届[とど]けました'],
          ['迎[むか]えました', '迎[むか]えました'],
        ],
        0,
        [
          ['Benar! Untuk menyelamatkan dari bahaya, gunakan 助ける (bukan 手伝う).', 'Correct! For rescuing from danger, use 助ける (not 手伝う).'],
          ['手伝う hanya untuk membantu pekerjaan/tugas biasa.', '手伝う is only for pitching in on everyday tasks.'],
          ['届ける berarti mengantarkan barang.', '届ける means to deliver.'],
          ['迎える berarti menyambut.', '迎える means to welcome.'],
        ],
        { skill: 'nuance' },
      ),
      bilingualQ(
        ['Pilih bentuk -て yang tepat dari 助[たす]ける.', 'Choose the correct te-form of 助[たす]ける.'],
        '助[たす]ける',
        [
          ['助[たす]けて', '助[たす]けて'],
          ['助[たす]かって', '助[たす]かって'],
          ['助[たす]けって', '助[たす]けって'],
          ['助[たす]いて', '助[たす]いて'],
        ],
        0,
        [
          ['Benar! 助ける adalah Golongan 2 (一段), jadi bentuk -て adalah 助けて (seruan “Tolong!”).', 'Correct! 助ける is Ichidan, so its te-form is 助けて (“Help!”).'],
          ['助かって adalah bentuk -て dari intransitif 助かる.', '助かって is the te-form of intransitive 助かる.'],
          ['Golongan 2 tidak menambah っ.', 'Group 2 verbs do not add っ.'],
          ['Konjugasi ini tidak tepat.', 'This conjugation is invalid.'],
        ],
        { skill: 'form' },
      ),
    ],
  },
  {
    id: 'V108',
    meaning: ['mengandalkan; bergantung pada', 'to rely on; to depend on'],
    usage: [
      'Dipakai untuk mengandalkan bantuan orang lain, alat, atau informasi. Pihak atau sarana yang diandalkan ditandai dengan partikel に (親に頼る = bergantung pada orang tua, 辞書に頼る = mengandalkan kamus).',
      'Group 1 verb for leaning on someone’s support, a tool, or a resource. Marks what you rely on with に (親に頼る = rely on parents, 辞書に頼る = rely on a dictionary).',
    ],
    guide: {
      pos: 'verb-1',
      register: 'neutral',
      collocations: [
        { ja: '親[おや]に頼[たよ]る', translation: ['bergantung pada orang tua', 'to rely on one’s parents'] },
        { ja: '頼[たよ]りになる先輩[せんぱい]', translation: ['senior yang bisa diandalkan', 'a dependable senior'] },
      ],
      trap: {
        wrong: ['友達[ともだち]を頼[たよ]る', '友達[ともだち]を頼[たよ]る'],
        right: ['友達[ともだち]に頼[たよ]る', '友達[ともだち]に頼[たよ]る'],
        note: [
          '頼[たよ]る memakai partikel に (bukan を) untuk orang atau hal yang diandalkan.',
          '頼[たよ]る takes the particle に (not を) for the person or thing you depend on.',
        ],
      },
      kanjiLinks: [{ character: '頼', meaning: ['mengandalkan; memohon', 'rely; request'] }],
    },
    examples: [
      {
        context: ['Belajar mandiri', 'Independent study'],
        ja: '翻訳[ほんやく]アプリばかりに頼[たよ]らず、自分[じぶん]の力[ちから]で読[よ]んでみます。',
        translation: ['Tanpa terus mengandalkan aplikasi terjemahan, saya akan mencoba membacanya dengan kemampuan sendiri.', 'Without relying solely on translation apps, I will try reading it on my own.'],
      },
      {
        context: ['Persahabatan', 'Friendship'],
        ja: '困[こま]ったときは遠慮[えんりょ]しないで私[わたし]に頼[たよ]ってくださいね。',
        translation: ['Kalau sedang kesulitan, jangan sungkan untuk mengandalkan saya ya.', 'Whenever you are in trouble, please feel free to lean on me.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 頼[たよ]る.', 'Choose the correct reading for 頼[たよ]る.'],
        '頼[たよ]る',
        [
          ['たよる', 'たよる'],
          ['たのる', 'たのる'],
          ['らいる', 'らいる'],
          ['たおる', 'たおる'],
        ],
        0,
        [
          ['Benar! 頼る dibaca たよる.', 'Correct! 頼る is read たよる.'],
          ['たのむ ditulis 頼む (meminta tolong).', 'たのむ is written 頼む (to ask a favor).'],
          ['らい adalah bacaan on pada 依頼.', 'らい is the on reading in 依頼.'],
          ['たおる berarti mematahkan/handuk, bukan 頼る.', 'たおる is not a reading of 頼る.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda ingin hidup mandiri tanpa bergantung secara finansial pada orang tua. Lengkapi kalimatnya.', 'You want to live independently without depending financially on your parents. Complete the sentence.'],
        '大学[だいがく]を卒業[そつぎょう]したら、親[おや]に（　）一人[ひとり]で生活[せいかつ]したいです。',
        [
          ['頼[たよ]らずに', '頼[たよ]らずに'],
          ['手伝[てつだ]わずに', '手伝[てつだ]わずに'],
          ['贈[おく]らずに', '贈[おく]らずに'],
          ['迎[むか]えずに', '迎[むか]えずに'],
        ],
        0,
        [
          ['Tepat! 親に頼らずに berarti tanpa bergantung pada orang tua.', 'Right! 親に頼らずに means without relying on one’s parents.'],
          ['手伝わずに berarti tanpa membantu.', '手伝わずに means without helping.'],
          ['贈らずに berarti tanpa menghadiahkan.', '贈らずに means without gifting.'],
          ['迎えずに berarti tanpa menyambut.', '迎えずに means without welcoming.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V109',
    meaning: ['permintaan tolong; permohonan', 'favor; request'],
    usage: [
      'Kata benda sopan dari 願う, sangat sering dipakai untuk membuka permintaan (ちょっとお願いがあるんですが = ada satu hal yang ingin saya minta tolong) atau dalam ungkapan お願いします.',
      'Polite noun derived from 願う, ubiquitous for introducing a favor (ちょっとお願いがあるんですが = I have a small favor to ask) and in the phrase お願いします.',
    ],
    guide: {
      pos: 'noun',
      register: 'polite',
      collocations: [
        { ja: 'お願[ねが]いがある', translation: ['ada permintaan tolong', 'to have a favor to ask'] },
        { ja: 'お願[ねが]いを聞[き]く', translation: ['mengabulkan permintaan', 'to grant a request'] },
      ],
      nuance: [
        {
          compareTerm: '依頼[いらい]',
          compareReading: 'いらい',
          diff: [
            'お願[ねが]い dipakai hangat dan sopan dalam kehidupan sehari-hari maupun kantor; 依頼[いらい] bersifat resmi/bisnis (menugaskan proyek, pesanan kerja).',
            'お願[ねが]い is warm and polite for daily and office requests; 依頼[いらい] is formal/businesslike (commissioning work or official requests).',
          ],
        },
      ],
      kanjiLinks: [{ character: '願', meaning: ['memohon; berharap', 'wish; request'] }],
    },
    examples: [
      {
        context: ['Meminta bantuan rekan', 'Asking a coworker'],
        ja: 'すみません、今[いま]少[すこ]しだけお願[ねが]いがあるのですが、よろしいでしょうか。',
        translation: ['Permisi, saya ada sedikit permintaan tolong sekarang, apakah boleh?', 'Excuse me, I have a small favor to ask right now—is this a good time?'],
      },
      {
        context: ['Meminta pertolongan teman', 'Asking a friend'],
        ja: '急[きゅう]なお願[ねが]いなのに、快[こころよ]く引[ひ]き受[う]けてくれてありがとう。',
        translation: ['Terima kasih ya sudah bersedia menerima permintaan mendadak ini dengan senang hati.', 'Thank you for gladly agreeing even though it was a last-minute request.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 少[すこ]しお願[ねが]いがあるのですが.', 'Choose the right meaning for 少[すこ]しお願[ねが]いがあるのですが.'],
        '少[すこ]しお願[ねが]いがあるのですが',
        [
          ['Saya ada sedikit permintaan tolong...', 'I have a small favor to ask...'],
          ['Saya ingin mengucapkan terima kasih...', 'I want to express my gratitude...'],
          ['Saya membawa oleh-oleh kecil...', 'I brought a small gift...'],
          ['Saya mau mengembalikan barang...', 'I want to return an item...'],
        ],
        0,
        [
          ['Benar! Ini ungkapan sopan standar sebelum menyampaikan permintaan.', 'Correct! This is the standard polite opener before making a request.'],
          ['Ucapan terima kasih adalah お礼.', 'Thanks is お礼.'],
          ['Hadiah/oleh-oleh adalah 贈り物 atau お土産.', 'Gift is 贈り物 or お土産.'],
          ['Mengembalikan barang adalah 返却.', 'Returning an item is 返却.'],
        ],
        { skill: 'meaning' },
      ),
      bilingualQ(
        ['Anda meminta tolong kepada tetangga untuk menyiram tanaman saat Anda bepergian. Lengkapi kalimatnya.', 'You ask a neighbor for a favor to water your plants while you travel. Complete the sentence.'],
        '旅行中[りょこうちゅう]、花[はな]に水[みず]をやる（　）を隣[となり]の人[ひと]にしました。',
        [
          ['お願[ねが]い', 'お願[ねが]い'],
          ['お祝[いわ]い', 'お祝[いわ]い'],
          ['お返[かえ]し', 'お返[かえ]し'],
          ['お礼[れい]', 'お礼[れい]'],
        ],
        0,
        [
          ['Tepat! お願いをする berarti menyampaikan permintaan tolong.', 'Right! お願いをする means asking someone for a favor.'],
          ['お祝い berarti ucapan/hadiah perayaan.', 'お祝い means celebration/congratulatory gift.'],
          ['お返し berarti hadiah balasan.', 'お返し means return gift.'],
          ['お礼 berarti tanda terima kasih.', 'お礼 means expression of thanks.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V110',
    meaning: ['permohonan resmi; penugasan (formal)', 'request; commission (formal)'],
    usage: [
      'Istilah formal/bisnis untuk meminta seseorang atau perusahaan mengerjakan suatu tugas profesional (翻訳を依頼する = memesan jasa penerjemahan, 修理を依頼する = meminta jasa perbaikan).',
      'Formal/business term for requesting professional services or commissioning work (翻訳を依頼する = to commission a translation, 修理を依頼する = to request a repair).',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: '修理[しゅうり]を依頼[いらい]する', translation: ['meminta jasa perbaikan', 'to request a repair service'] },
        { ja: '仕事[しごと]の依頼[いらい]', translation: ['permintaan/order pekerjaan', 'a job request / commission'] },
      ],
      kanjiLinks: [
        { character: '依', meaning: ['bergantung; memohon', 'depend on'] },
        { character: '頼', meaning: ['meminta; mengandalkan', 'request; trust'] },
      ],
    },
    examples: [
      {
        context: ['Di kantor', 'At the office'],
        ja: '専門[せんもん]の業者[ぎょうしゃ]にエアコンの修理[しゅうり]を依頼[いらい]しました。',
        translation: ['Kami meminta jasa teknisi profesional untuk memperbaiki AC.', 'We commissioned a specialist service company to repair the air conditioner.'],
      },
      {
        context: ['Pekerja lepas', 'Freelancing'],
        ja: 'デザイン会社[がいしゃ]から新[あたら]しいポスターの制作[せいさく]依頼[いらい]が届[とど]きました。',
        translation: ['Masuk permintaan pembuatan poster baru dari sebuah perusahaan desain.', 'A commission to design a new poster arrived from a design agency.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 依頼[いらい].', 'Choose the correct reading for 依頼[いらい].'],
        '依頼[いらい]',
        [
          ['いらい', 'いらい'],
          ['いたよ', 'いたよ'],
          ['えらい', 'えらい'],
          ['いれい', 'いれい'],
        ],
        0,
        [
          ['Benar! 依頼 dibaca いらい.', 'Correct! 依頼 is read いらい.'],
          ['Kata majemuk ini memakai bacaan on い・らい.', 'This compound uses on readings い・らい.'],
          ['えらい ditulis 偉い (hebat/terpuji).', 'えらい is written 偉い (great/admirable).'],
          ['いれい adalah 異例 (luar biasa/tidak biasa).', 'いれい is 異例 (exceptional).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Perusahaan meminta jasa penerjemah resmi untuk dokumen kontrak. Lengkapi kalimatnya.', 'The company commissions a professional translator for a contract. Complete the sentence.'],
        '英語[えいご]の契約書[けいやくしょ]の翻訳[ほんやく]を専門[せんもん]の会社[かいしゃ]に（　）しました。',
        [
          ['依頼[いらい]', '依頼[いらい]'],
          ['感謝[かんしゃ]', '感謝[かんしゃ]'],
          ['訪問[ほうもん]', '訪問[ほうもん]'],
          ['返却[へんきゃく]', '返却[へんきゃく]'],
        ],
        0,
        [
          ['Tepat! 翻訳を依頼する adalah ungkapan bisnis baku untuk memesan jasa terjemahan.', 'Right! 翻訳を依頼する is the standard business phrasing for commissioning a translation.'],
          ['感謝 berarti rasa terima kasih.', '感謝 means gratitude.'],
          ['訪問 berarti kunjungan.', '訪問 means visit.'],
          ['返却 berarti pengembalian barang.', '返却 means returning an item.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V111',
    meaning: ['meminjamkan (keluar); menyewakan', 'to lend out; to check out (books/equipment)'],
    usage: [
      'Verba majemuk Golongan 1 (貸す + 出す) yang dipakai ketika perpustakaan, sekolah, atau kantor meminjamkan buku, alat, atau ruang kepada pengguna. Bentuk kata bendanya adalah 貸出[かしだし].',
      'Group 1 compound verb (貸す + 出す) used when a library, school, or office lends out books, equipment, or facilities to users. Its noun form is 貸出[かしだし].',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'transitive',
      register: 'neutral',
      collocations: [
        { ja: '本[ほん]を貸[か]し出[だ]す', translation: ['meminjamkan buku (perpustakaan)', 'to lend out books'] },
        { ja: '機材[きざい]を貸[か]し出[だ]す', translation: ['meminjamkan peralatan', 'to loan out equipment'] },
      ],
      kanjiLinks: [
        { character: '貸', meaning: ['meminjamkan', 'lend'] },
        { character: '出', meaning: ['mengeluarkan', 'put out'] },
      ],
    },
    examples: [
      {
        context: ['Di perpustakaan', 'At the library'],
        ja: 'この図書館[としょかん]では、一人[ひとり]十冊[じゅっさつ]まで二週間[にしゅうかん]本[ほん]を貸[か]し出[だ]しています。',
        translation: ['Perpustakaan ini meminjamkan hingga sepuluh buku per orang selama dua minggu.', 'This library lends out up to ten books per person for two weeks.'],
      },
      {
        context: ['Di hotel', 'At a hotel'],
        ja: 'フロントで充電器[じゅうでんき]や傘[かさ]を無料[むりょう]で貸[か]し出[だ]しています。',
        translation: ['Resepsionis meminjamkan pengisi daya dan payung secara gratis.', 'The front desk lends out phone chargers and umbrellas free of charge.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 貸[か]し出[だ]す.', 'Choose the correct reading for 貸[か]し出[だ]す.'],
        '貸[か]し出[だ]す',
        [
          ['かしだす', 'かしだす'],
          ['かりだす', 'かりだす'],
          ['かしたす', 'かしたす'],
          ['たいしゅつす', 'たいしゅつす'],
        ],
        0,
        [
          ['Benar! 貸し出す dibaca かしだす.', 'Correct! 貸し出す is read かしだす.'],
          ['かりる adalah 借りる (meminjam), bukan 貸す (meminjamkan).', 'かりる is 借りる (to borrow), not 貸す (to lend).'],
          ['出す dibaca bersuara だす.', '出す is voiced: だす.'],
          ['Verba majemuk ini memakai bacaan kun かし・だす.', 'This compound verb uses kun readings かし・だす.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Pusat informasi wisata meminjamkan sepeda untuk berkeliling kota. Lengkapi kalimatnya.', 'The tourist center lends out bicycles for exploring town. Complete the sentence.'],
        '駅[えき]の案内所[あんないじょ]では、観光客[かんこうきゃく]に自転車[じてんしゃ]を（　）います。',
        [
          ['貸[か]し出[だ]して', '貸[か]し出[だ]して'],
          ['借用[しゃくよう]して', '借用[しゃくよう]して'],
          ['返却[へんきゃく]して', '返却[へんきゃく]して'],
          ['受[う]け取[と]って', '受[う]け取[と]って'],
        ],
        0,
        [
          ['Tepat! 自転車を貸し出している berarti menyediakan layanan peminjaman sepeda.', 'Right! 自転車を貸し出している means lending out bicycles.'],
          ['借用して berarti meminjam (formal).', '借用して means borrowing (formal).'],
          ['返却して berarti mengembalikan.', '返却して means returning.'],
          ['受け取って berarti menerima.', '受け取って means receiving.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V112',
    meaning: ['meminjam (formal/resmi)', 'to borrow (formal)'],
    usage: [
      'Bentuk formal/tertulis dari 借りる. Dipakai untuk peminjaman resmi di instansi, sekolah, atau kantor (備品を借用する = meminjam inventaris, 借用書 = surat tanda pinjam). Untuk teman gunakan 借りる.',
      'Formal/written counterpart of 借りる. Used for official borrowing of equipment, venues, or documents (備品を借用する, 借用書 = loan slip). Use 借りる with friends.',
    ],
    guide: {
      pos: 'verb-3',
      transitivity: 'transitive',
      register: 'formal',
      collocations: [
        { ja: '機材[きざい]を借用[しゃくよう]する', translation: ['meminjam peralatan secara resmi', 'to formally borrow equipment'] },
        { ja: '借用[しゃくよう]書[しょ]', translation: ['formulir / surat tanda pinjam', 'borrowing slip / IOU'] },
      ],
      nuance: [
        {
          compareTerm: '借[か]りる',
          compareReading: 'かりる',
          diff: [
            '借[か]りる dipakai sehari-hari (meminjam pulpen, buku perpustakaan); 借用[しゃくよう]する dipakai pada formulir, email resmi, atau peminjaman aset perusahaan/instansi.',
            '借[か]りる is everyday borrowing (a pen, library books); 借用[しゃくよう]する is for official paperwork, formal emails, or institutional assets.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '借', meaning: ['meminjam', 'borrow'] },
        { character: '用', meaning: ['memakai', 'use'] },
      ],
    },
    examples: [
      {
        context: ['Peminjaman kampus', 'University equipment loan'],
        ja: '発表[はっぴょう]でプロジェクターを借用[しゃくよう]するため、事務室[じむしつ]に申請[しんせい]しました。',
        translation: ['Saya mengajukan permohonan ke kantor administrasi untuk meminjam proyektor saat presentasi.', 'I submitted an application to the office to borrow a projector for my presentation.'],
      },
      {
        context: ['Prosedur kantor', 'Office procedure'],
        ja: '会社[かいしゃ]の備品[びひん]を借用[しゃくよう]する際[さい]は、こちらの名簿[めいぼ]に記入[きにゅう]してください。',
        translation: ['Saat meminjam inventaris kantor, harap catat pada daftar ini.', 'When borrowing company equipment, please sign this log sheet.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 借用[しゃくよう]する.', 'Choose the correct reading for 借用[しゃくよう]する.'],
        '借用[しゃくよう]する',
        [
          ['しゃくようする', 'しゃくようする'],
          ['かりようする', 'かりようする'],
          ['じゃくようする', 'じゃくようする'],
          ['しゃくよする', 'しゃくよする'],
        ],
        0,
        [
          ['Benar! 借用する dibaca しゃくようする.', 'Correct! 借用する is read しゃくようする.'],
          ['借 memakai bacaan on しゃく di kata majemuk ini.', '借 uses the on reading しゃく in this compound.'],
          ['借 tidak bersuara (しゃく).', '借 is unvoiced (しゃく).'],
          ['用 memiliki vokal panjang よう.', '用 has a long vowel: よう.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Dokumen resmi sekolah menjelaskan aturan meminjam kamera untuk kegiatan ekstrakurikuler. Lengkapi kalimatnya.', 'A formal school notice explains how to borrow a club camera. Complete the sentence.'],
        '部活[ぶかつ]のカメラを（　）場合[ばあい]は、顧問[こもん]の許可[きょか]が必要[ひつよう]です。',
        [
          ['借用[しゃくよう]する', '借用[しゃくよう]する'],
          ['返却[へんきゃく]する', '返却[へんきゃく]する'],
          ['訪問[ほうもん]する', '訪問[ほうもん]する'],
          ['感謝[かんしゃ]する', '感謝[かんしゃ]する'],
        ],
        0,
        [
          ['Tepat! カメラを借用する場合 berarti jika meminjam kamera secara resmi.', 'Right! カメラを借用する場合 means when officially borrowing the camera.'],
          ['返却する berarti mengembalikan.', '返却する means returning.'],
          ['訪問する berarti mengunjungi.', '訪問する means visiting.'],
          ['感謝する berarti berterima kasih.', '感謝する means thanking.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V113',
    meaning: ['mengembalikan barang pinjaman (formal)', 'to return a borrowed item (formal)'],
    usage: [
      'Bentuk formal dari 返す, sangat sering terlihat di perpustakaan (返却ポスト = kotak pengembalian buku), penyewaan, atau kantor (返却期限 = batas waktu pengembalian).',
      'Formal equivalent of 返す, seen constantly at libraries (返却ポスト = book return drop-box), rentals, and offices (返却期限 = return deadline).',
    ],
    guide: {
      pos: 'verb-3',
      transitivity: 'transitive',
      register: 'formal',
      collocations: [
        { ja: '本[ほん]を返却[へんきゃく]する', translation: ['mengembalikan buku', 'to return a book'] },
        { ja: '返却[へんきゃく]期限[きげん]', translation: ['batas waktu pengembalian', 'return due date'] },
      ],
      kanjiLinks: [
        { character: '返', meaning: ['mengembalikan', 'return'] },
        { character: '却', meaning: ['mengirim balik', 'send back'] },
      ],
    },
    examples: [
      {
        context: ['Di perpustakaan', 'At the library'],
        ja: '図書館[としょかん]が閉[し]まっているときは、入口[いりぐち]横[よこ]の返却[へんきゃく]ポストに入[い]れてください。',
        translation: ['Saat perpustakaan tutup, silakan masukkan buku ke kotak pengembalian di samping pintu masuk.', 'When the library is closed, please place books in the return box next to the entrance.'],
      },
      {
        context: ['Mengembalikan alat', 'Returning rented gear'],
        ja: '借[か]りたWi-Fiルーターは、空港[くうこう]のカウンターで返却[へんきゃく]しました。',
        translation: ['Router Wi-Fi yang saya sewa sudah saya kembalikan di konter bandara.', 'I returned the rented Wi-Fi router at the airport counter.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 返却[へんきゃく]する.', 'Choose the correct reading for 返却[へんきゃく]する.'],
        '返却[へんきゃく]する',
        [
          ['へんきゃくする', 'へんきゃくする'],
          ['かえきゃくする', 'かえきゃくする'],
          ['へんかくする', 'へんかくする'],
          ['べんきゃくする', 'べんきゃくする'],
        ],
        0,
        [
          ['Benar! 返却する dibaca へんきゃくする.', 'Correct! 返却する is read へんきゃくする.'],
          ['返 memakai bacaan on へん di kata ini.', '返 uses the on reading へん here.'],
          ['却 dibaca きゃく, bukan かく.', '却 is read きゃく, not かく.'],
          ['返 tidak bersuara (へん).', '返 is unvoiced (へん).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Kartu tamu harus dikembalikan ke meja resepsionis sebelum pulang. Lengkapi kalimatnya.', 'Visitor badges must be returned to reception before leaving. Complete the sentence.'],
        'お帰[かえ]りの際[さい]は、入館証[にゅうかんしょう]を受付[うけつけ]に（　）ください。',
        [
          ['返却[へんきゃく]して', '返却[へんきゃく]して'],
          ['借用[しゃくよう]して', '借用[しゃくよう]して'],
          ['貸[か]し出[だ]して', '貸[か]し出[だ]して'],
          ['依頼[いらい]して', '依頼[いらい]して'],
        ],
        0,
        [
          ['Tepat! 受付に返却してください berarti mohon dikembalikan ke meja resepsionis.', 'Right! 受付に返却してください means please return it to reception.'],
          ['借用して berarti meminjam.', '借用して means borrowing.'],
          ['貸し出して berarti meminjamkan.', '貸し出して means lending out.'],
          ['依頼して berarti memohon jasa.', '依頼して means requesting/commissioning.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V114',
    meaning: ['menyerahkan langsung ke tangan', 'to hand over directly'],
    usage: [
      'Verba majemuk Golongan 1 (手 + 渡す) yang menekankan penyerahan barang, surat, atau hadiah secara langsung dari tangan ke tangan (bukan lewat pos atau dititipkan).',
      'Group 1 compound verb (手 + 渡す) emphasizing handing an item, letter, or gift directly from hand to hand rather than mailing or leaving it.',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'transitive',
      register: 'neutral',
      collocations: [
        { ja: '直接[ちょくせつ]手渡[てわた]す', translation: ['menyerahkan langsung ke tangan', 'to hand over in person'] },
        { ja: '花束[はなたば]を手渡[てわた]す', translation: ['menyerahkan buket bunga', 'to present a bouquet by hand'] },
      ],
      kanjiLinks: [
        { character: '手', meaning: ['tangan', 'hand'] },
        { character: '渡', meaning: ['menyerahkan; menyeberang', 'hand over; cross'] },
      ],
    },
    examples: [
      {
        context: ['Perpisahan rekan kerja', 'Coworker farewell'],
        ja: '送別会[そうべつかい]で、みんなからの寄せ書[よせが]きを先輩[せんぱい]に手渡[てわた]しました。',
        translation: ['Di pesta perpisahan, saya menyerahkan langsung kartu pesan dari semua orang kepada senior.', 'At the farewell party, I handed the group message card directly to our senior.'],
      },
      {
        context: ['Dokumen penting', 'Important document'],
        ja: '大切[たいせつ]な書類[しょるい]なので、ポストではなく本人[ほんにん]に手渡[てわた]しました。',
        translation: ['Karena ini dokumen penting, saya menyerahkannya langsung kepada yang bersangkutan, bukan ke kotak surat.', 'Because it was an important document, I handed it directly to the person rather than dropping it in the mailbox.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 手渡[てわた]す.', 'Choose the correct reading for 手渡[てわた]す.'],
        '手渡[てわた]す',
        [
          ['てわたす', 'てわたす'],
          ['しゅわたす', 'しゅわたす'],
          ['てとす', 'てとす'],
          ['てわだす', 'てわだす'],
        ],
        0,
        [
          ['Benar! 手渡す dibaca てわたす.', 'Correct! 手渡す is read てわたす.'],
          ['手 memakai bacaan kun て di kata ini.', '手 uses the kun reading て here.'],
          ['渡す dibaca わたす.', '渡す is read わたす.'],
          ['Tidak ada rendaku pada た di わたす.', 'There is no voicing on た in わたす.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Setelah upacara, kepala sekolah menyerahkan ijazah langsung kepada setiap lulusan. Lengkapi kalimatnya.', 'The principal hands diplomas directly to each graduate. Complete the sentence.'],
        '校長[こうちょう]先生[せんせい]が卒業生[そつぎょうせい]一人一人[ひとりひとり]に証書[しょうしょ]を（　）。',
        [
          ['手渡[てわた]しました', '手渡[てわた]しました'],
          ['受[う]け取[と]りました', '受[う]け取[と]りました'],
          ['頼[たよ]りました', '頼[たよ]りました'],
          ['助[たす]かりました', '助[たす]かりました'],
        ],
        0,
        [
          ['Tepat! 証書を手渡す berarti menyerahkan sertifikat/ijazah langsung ke tangan.', 'Right! 証書を手渡す means handing over the diploma in person.'],
          ['受け取りました berarti menerima (dari sisi penerima).', '受け取りました means received (from the recipient’s side).'],
          ['頼りました berarti mengandalkan.', '頼りました means relied on.'],
          ['助かりました berarti tertolong.', '助かりました means was helped/saved.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V115',
    meaning: ['menerima (paket, uang, pesan)', 'to receive; to accept'],
    usage: [
      'Verba majemuk Golongan 1 (受ける + 取る) untuk menerima barang kiriman, paket, dokumen, gaji, atau email secara konkret. Lebih netral dan objektif dibandingkan もらう (yang bernuansa menerima kebaikan).',
      'Group 1 compound verb (受ける + 取る) for concretely receiving a parcel, document, payment, or email. More objective than もらう (which emphasizes receiving a favor or gift).',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'transitive',
      register: 'neutral',
      collocations: [
        { ja: '荷物[にもつ]を受[う]け取[と]る', translation: ['menerima paket/kiriman', 'to receive a parcel'] },
        { ja: 'メールを受[う]け取[と]る', translation: ['menerima email', 'to receive an email'] },
      ],
      kanjiLinks: [
        { character: '受', meaning: ['menerima', 'receive'] },
        { character: '取', meaning: ['mengambil', 'take'] },
      ],
    },
    examples: [
      {
        context: ['Paket kurir', 'Courier delivery'],
        ja: '不在[ふざい]だったので、今日[きょう]の夕方[ゆうがた]コンビニで荷物[にもつ]を受[う]け取[と]りました。',
        translation: ['Karena sedang tidak di rumah, sore ini saya mengambil paket di minimarket.', 'Since I was away, I picked up my parcel at the convenience store this evening.'],
      },
      {
        context: ['Konfirmasi email', 'Email confirmation'],
        ja: 'お送[おく]りいただいた資料[しりょう]を確[たし]かに受[う]け取[と]りました。',
        translation: ['Dokumen yang Anda kirimkan telah saya terima dengan baik.', 'I have safely received the documents you sent.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bentuk -て yang tepat dari 受[う]け取[と]る.', 'Choose the correct te-form of 受[う]け取[と]る.'],
        '受[う]け取[と]る',
        [
          ['受[う]け取[と]って', '受[う]け取[と]って'],
          ['受[う]け取[と]て', '受[う]け取[と]て'],
          ['受[う]け取[と]んで', '受[う]け取[と]んで'],
          ['受[う]け取[と]いて', '受[う]け取[と]いて'],
        ],
        0,
        [
          ['Benar! 取る adalah Golongan 1 (取る → 取って), jadi menjadi 受け取って.', 'Correct! 取る is Group 1 (取る → 取って), giving 受け取って.'],
          ['Perlu konsonan ganda っ untuk Golongan 1 berakhiran る.', 'Group 1 る verbs take double consonant っ.'],
          ['んで dipakai untuk akhiran ぬ/ぶ/む.', 'んで is for ぬ/ぶ/む endings.'],
          ['いて dipakai untuk akhiran く.', 'いて is for く endings.'],
        ],
        { skill: 'form' },
      ),
      bilingualQ(
        ['Anda mengambil paspor baru yang sudah jadi di loket kantor. Lengkapi kalimatnya.', 'You pick up your newly issued passport at the office counter. Complete the sentence.'],
        '窓口[まどぐち]で新[あたら]しいパスポートを（　）きました。',
        [
          ['受[う]け取[と]って', '受[う]け取[と]って'],
          ['手渡[てわた]して', '手渡[てわた]して'],
          ['届[とど]けて', '届[とど]けて'],
          ['送[おく]って', '送[おく]って'],
        ],
        0,
        [
          ['Tepat! パスポートを受け取ってくる berarti pergi mengambil/menerima paspor.', 'Right! パスポートを受け取ってくる means picking up one’s passport.'],
          ['手渡して berarti menyerahkan.', '手渡して means handing over.'],
          ['届けて berarti mengantarkan.', '届けて means delivering.'],
          ['送って berarti mengirim.', '送って means sending.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V116',
    meaning: ['mengantarkan; menyampaikan sampai tujuan', 'to deliver; to bring to someone'],
    usage: [
      'Verba transitif Golongan 2 (一段) yang menekankan mengantarkan barang, makanan, atau laporan hingga sampai ke tangan penerima (荷物を届ける, 警察に届ける = melapor/menyerahkan barang temuan ke polisi). Pasangan intransitifnya 届く.',
      'Transitive Group 2 (Ichidan) verb emphasizing bringing an item, meal, or notice all the way to its recipient (荷物を届ける, 警察に届ける = turn in a lost item to police). Intransitive pair: 届く.',
    ],
    guide: {
      pos: 'verb-2',
      transitivity: 'transitive',
      register: 'neutral',
      pair: {
        term: '届く',
        reading: 'とどく',
        role: 'intransitive',
        note: [
          'Pasangan intransitifnya adalah 届[とど]く (paket/surat sampai, pakai が).',
          'Its intransitive counterpart is 届[とど]く (a parcel/letter arrives, takes が).',
        ],
      },
      collocations: [
        { ja: '忘[わす]れ物[もの]を届[とど]ける', translation: ['mengantarkan barang yang tertinggal', 'to deliver a forgotten item'] },
        { ja: '交番[こうばん]に届[とど]ける', translation: ['menyerahkan (barang temuan) ke pos polisi', 'to turn in (a found item) to the police box'] },
      ],
      kanjiLinks: [{ character: '届', meaning: ['sampai; mengantarkan', 'reach; deliver'] }],
    },
    examples: [
      {
        context: ['Menemukan dompet', 'Finding a lost wallet'],
        ja: '駅[えき]のベンチで財布[さいふ]を拾[ひろ]ったので、すぐ駅員[えきいん]さんに届[とど]けました。',
        translation: ['Karena menemukan dompet di bangku stasiun, saya langsung menyerahkannya kepada petugas stasiun.', 'I found a wallet on a station bench and immediately turned it in to a station attendant.'],
      },
      {
        context: ['Mengantar oleh-oleh', 'Dropping off souvenirs'],
        ja: '実家[じっか]からみかんがたくさん届[とど]いたので、近所[きんじょ]にもおすそ分[わ]けを届[とど]けました。',
        translation: ['Karena kiriman jeruk dari kampung banyak sekali, saya mengantarkan sebagian kepada tetangga.', 'Lots of mandarins arrived from my parents’ home, so I brought some over to the neighbors.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 届[とど]ける.', 'Choose the correct reading for 届[とど]ける.'],
        '届[とど]ける',
        [
          ['とどける', 'とどける'],
          ['ととける', 'ととける'],
          ['とどく', 'とどく'],
          ['さずける', 'さずける'],
        ],
        0,
        [
          ['Benar! 届ける dibaca とどける.', 'Correct! 届ける is read とどける.'],
          ['Suku kata kedua bersuara ど (とどける).', 'The second syllable is voiced ど (とどける).'],
          ['とどく ditulis 届く (intransitif: sampai).', 'とどく is written 届く (intransitive: to arrive).'],
          ['さずける ditulis 授ける (menganugerahkan).', 'さずける is written 授ける (to bestow).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Adik lupa membawa kotak bekalnya, jadi ibu mengantarkannya ke sekolah. Lengkapi kalimatnya.', 'Your younger brother forgot his lunchbox, so Mom brings it to his school. Complete the sentence.'],
        '弟[おとうと]が弁当[べんとう]を忘[わす]れたので、母[はは]が学校[がっこう]まで（　）行[い]きました。',
        [
          ['届[とど]けに', '届[とど]けに'],
          ['訪[たず]ねに', '訪[たず]ねに'],
          ['頼[たよ]りに', '頼[たよ]りに'],
          ['助[たす]かりに', '助[たす]かりに'],
        ],
        0,
        [
          ['Tepat! 届けに行く berarti pergi mengantarkan barang tersebut.', 'Right! 届けに行く means going to deliver it.'],
          ['訪ねに行く berarti pergi berkunjung menemui orang.', '訪ねに行く means going to visit someone.'],
          ['頼りに行く tidak tepat di sini.', '頼りに行く does not fit here.'],
          ['助かりに行く tidak alami.', '助かりに行く is unnatural.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V117',
    meaning: ['mengirim (paket, pesan); mengantar pulang', 'to send; to see someone off / escort'],
    usage: [
      'Verba transitif Golongan 1 yang sangat serbaguna: mengirim paket/email (メールを送る), mengantar seseorang pulang/ke stasiun (駅まで送る), hingga “menjalani hari” (楽しい毎日を送る).',
      'Versatile Group 1 transitive verb: sending parcels/messages (メールを送る), escorting someone home or to the station (駅まで送る), and spending one’s days (楽しい毎日を送る).',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'transitive',
      register: 'neutral',
      collocations: [
        { ja: 'メールを送[おく]る', translation: ['mengirim email', 'to send an email'] },
        { ja: '車[くるま]で駅[えき]まで送[おく]る', translation: ['mengantar sampai stasiun dengan mobil', 'to drive someone to the station'] },
      ],
      nuance: [
        {
          compareTerm: '贈[おく]る',
          compareReading: 'おくる',
          diff: [
            'Keduanya dibaca おくる! 送[おく]る berarti mengirim pesan/paket atau mengantar orang, sedangkan 贈[おく]る khusus berarti memberikan hadiah sebagai ungkapan selamat atau terima kasih.',
            'Both are read おくる! 送[おく]る means sending messages/parcels or seeing someone off, whereas 贈[おく]る specifically means presenting a gift.',
          ],
        },
      ],
      kanjiLinks: [{ character: '送', meaning: ['mengirim; mengantar', 'send; escort'] }],
    },
    examples: [
      {
        context: ['Mengantar teman', 'Seeing a friend off'],
        ja: '夜[よる]遅[おそ]くなったので、友達[ともだち]を駅[えき]まで送[おく]りました。',
        translation: ['Karena sudah larut malam, saya mengantar teman saya sampai ke stasiun.', 'Since it got late at night, I walked my friend to the station.'],
      },
      {
        context: ['Berbagi foto', 'Sharing photos'],
        ja: '今日[きょう]撮[と]った写真[しゃしん]は、あとでグループチャットに送[おく]りますね。',
        translation: ['Foto-foto yang diambil hari ini nanti akan saya kirim ke grup obrolan ya.', 'I will send the photos we took today to the group chat later.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih kanji yang tepat untuk kalimat “mengantar tamu sampai bandara dengan mobil”.', 'Choose the right kanji for “driving a guest to the airport.”'],
        'お客様[きゃくさま]を車[くるま]で空港[くうこう]まで（　）。',
        [
          ['送[おく]りました', '送[おく]りました'],
          ['贈[おく]りました', '贈[おく]りました'],
          ['遅[おく]れました', '遅[おく]れました'],
          ['起[お]こりました', '起[お]こりました'],
        ],
        0,
        [
          ['Benar! Mengantar orang atau mengirim pesan/paket memakai kanji 送る.', 'Correct! Escorting someone or sending messages/parcels uses 送る.'],
          ['贈る khusus untuk menghadiahkan kado/penghargaan.', '贈る is specifically for presenting a gift or award.'],
          ['遅れました berarti terlambat.', '遅れました means was late.'],
          ['起こりました berarti terjadi.', '起こりました means happened.'],
        ],
        { skill: 'nuance' },
      ),
      bilingualQ(
        ['Anda mengirim laporan bulanan melalui email kepada atasan. Lengkapi kalimatnya.', 'You email the monthly report to your supervisor. Complete the sentence.'],
        '今月[こんげつ]の報告書[ほうこくしょ]を部長[ぶちょう]にメールで（　）。',
        [
          ['送[おく]りました', '送[おく]りました'],
          ['迎[むか]えました', '迎[むか]えました'],
          ['訪[たず]ねました', '訪[たず]ねました'],
          ['助[たす]かりました', '助[たす]かりました'],
        ],
        0,
        [
          ['Tepat! メールで送る berarti mengirim melalui email.', 'Right! メールで送る means sending by email.'],
          ['迎えました berarti menyambut.', '迎えました means welcomed.'],
          ['訪ねました berarti mengunjungi.', '訪ねました means visited.'],
          ['助かりました berarti tertolong.', '助かりました means was helped.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V118',
    meaning: ['menghadiahkan; mempersembahkan kado', 'to present as a gift; to give (a present/award)'],
    usage: [
      'Dibaca sama dengan 送る (おくる), tetapi kanji 贈[おく]る (dengan radikal 貝 = harta/nilai) khusus digunakan untuk menghadiahkan kado, bunga, penghargaan, atau ucapan perayaan.',
      'Pronounced おくる just like 送る, but 贈[おく]る (with the 貝 “treasure” radical) specifically means presenting a gift, flowers, an award, or words of appreciation.',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'transitive',
      register: 'neutral',
      collocations: [
        { ja: 'プレゼントを贈[おく]る', translation: ['memberikan hadiah', 'to give a present'] },
        { ja: '花束[はなたば]を贈[おく]る', translation: ['menghadiahkan buket bunga', 'to present a bouquet'] },
      ],
      nuance: [
        {
          compareTerm: '送[おく]る',
          compareReading: 'おくる',
          diff: [
            '贈[おく]る menekankan niat memberi hadiah/penghargaan (bisa diberikan langsung di tempat); 送[おく]る menekankan proses pengiriman dari satu lokasi ke lokasi lain.',
            '贈[おく]る highlights the act of gifting/bestowing (even in person); 送[おく]る highlights transmitting or sending from place A to B.',
          ],
        },
      ],
      kanjiLinks: [{ character: '贈', meaning: ['menghadiahkan', 'present; gift'] }],
    },
    examples: [
      {
        context: ['Hari Ibu', 'Mother’s Day'],
        ja: '母[はは]の日[ひ]に、感謝[かんしゃ]の気持[きも]ちを込[こ]めて赤[あか]いカーネーションを贈[おく]りました。',
        translation: ['Pada Hari Ibu, saya menghadiahkan bunga anyelir merah dengan penuh rasa terima kasih.', 'On Mother’s Day, I gifted red carnations filled with gratitude.'],
      },
      {
        context: ['Wisuda teman', 'Friend’s graduation'],
        ja: '卒業[そつぎょう]する先輩[せんぱい]に、みんなでアルバムを贈[おく]るつもりです。',
        translation: ['Kami berencana bersama-sama menghadiahkan album foto kepada senior yang akan lulus.', 'We all plan to present a photo album to our graduating senior.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih kanji yang tepat untuk “menghadiahkan kado ulang tahun kepada sahabat”.', 'Choose the right kanji for “giving a birthday gift to a close friend.”'],
        '親友[しんゆう]の誕生日[たんじょうび]に時計[とけい]を（　）。',
        [
          ['贈[おく]りました', '贈[おく]りました'],
          ['遅[おく]れました', '遅[おく]れました'],
          ['頼[たよ]りました', '頼[たよ]りました'],
          ['借[か]りました', '借[か]りました'],
        ],
        0,
        [
          ['Benar! 贈る (dengan radikal 貝) dipakai khusus untuk menghadiahkan kado.', 'Correct! 贈る (with the 貝 radical) specifically expresses gifting a present.'],
          ['遅れました berarti terlambat.', '遅れました means was late.'],
          ['頼りました berarti mengandalkan.', '頼りました means relied on.'],
          ['借りました berarti meminjam.', '借りました means borrowed.'],
        ],
        { skill: 'nuance' },
      ),
      bilingualQ(
        ['Anda menghadiahkan kata-kata penyemangat kepada teman yang akan pindah ke luar negeri. Lengkapi kalimatnya.', 'You offer words of encouragement to a friend moving abroad. Complete the sentence.'],
        '海外[かいがい]へ行[い]く仲間[なかま]に、応援[おうえん]の言葉[ことば]を（　）。',
        [
          ['贈[おく]りました', '贈[おく]りました'],
          ['貸[か]し出[だ]しました', '貸[か]し出[だ]しました'],
          ['返却[へんきゃく]しました', '返却[へんきゃく]しました'],
          ['受[う]け取[と]りました', '受[う]け取[と]りました'],
        ],
        0,
        [
          ['Tepat! 言葉を贈る adalah ungkapan indah untuk “mempersembahkan kata-kata (doa/semangat)”.', 'Right! 言葉を贈る is an idiomatic phrase meaning “to offer words of encouragement/blessing.”'],
          ['貸し出しました berarti meminjamkan.', '貸し出しました means lent out.'],
          ['返却しました berarti mengembalikan.', '返却しました means returned.'],
          ['受け取りました berarti menerima.', '受け取りました means received.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V119',
    meaning: ['hadiah; bingkisan', 'present; gift'],
    usage: [
      'Padanan asli bahasa Jepang (和語) untuk プレゼント. Terdengar sedikit lebih hangat, klasik, atau sopan daripada プレゼント, cocok untuk bingkisan keluarga, hari raya, maupun acara resmi.',
      'Native Japanese equivalent of プレゼント. Sounds slightly warmer, more classic, or more polite than プレゼント—ideal for family, seasonal, or formal gifts.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '贈[おく]り物[もの]を選[えら]ぶ', translation: ['memilih hadiah/bingkisan', 'to pick out a gift'] },
        { ja: '心[こころ]のこもった贈[おく]り物[もの]', translation: ['hadiah yang penuh ketulusan', 'a heartfelt gift'] },
      ],
      kanjiLinks: [
        { character: '贈', meaning: ['menghadiahkan', 'gift'] },
        { character: '物', meaning: ['benda', 'thing'] },
      ],
    },
    examples: [
      {
        context: ['Di toserba', 'At a department store'],
        ja: '結婚[けっこん]祝[いわ]いの贈[おく]り物[もの]を探[さが]しにデパートへ行[い]きました。',
        translation: ['Saya pergi ke toserba untuk mencari hadiah pernikahan.', 'I went to the department store to look for a wedding gift.'],
      },
      {
        context: ['Menerima bingkisan', 'Receiving a gift'],
        ja: 'すてきな贈[おく]り物[もの]をいただき、本当[ほんとう]にありがとうございます。',
        translation: ['Terima kasih banyak atas hadiah yang begitu indah ini.', 'Thank you so much for this wonderful gift.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 贈[おく]り物[もの].', 'Choose the correct reading for 贈[おく]り物[もの].'],
        '贈[おく]り物[もの]',
        [
          ['おくりもの', 'おくりもの'],
          ['ぞうりもの', 'ぞうりもの'],
          ['おくもの', 'おくもの'],
          ['おくりぶつ', 'おくりぶつ'],
        ],
        0,
        [
          ['Benar! 贈り物 dibaca おくりもの.', 'Correct! 贈り物 is read おくりもの.'],
          ['Kata ini memakai bacaan kun おくり・もの.', 'This compound uses kun readings おくり・もの.'],
          ['Jangan hilangkan suku kata り (おくりもの).', 'Do not drop り in おくりもの.'],
          ['物 dibaca もの di kata ini.', '物 is read もの here.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Toko kue tersebut terkenal dengan kemasan kotaknya yang elegan untuk bingkisan. Lengkapi kalimatnya.', 'That bakery is popular for its elegant gift boxes. Complete the sentence.'],
        'この洋菓子[ようがし]は箱[はこ]もきれいなので、大切[たいせつ]な人[ひと]への（　）にぴったりです。',
        [
          ['贈[おく]り物[もの]', '贈[おく]り物[もの]'],
          ['依頼[いらい]', '依頼[いらい]'],
          ['お願[ねが]い', 'お願[ねが]い'],
          ['訪問[ほうもん]', '訪問[ほうもん]'],
        ],
        0,
        [
          ['Tepat! 大切な人への贈り物 berarti hadiah/bingkisan untuk orang penting.', 'Right! 大切な人への贈り物 means a gift for someone special.'],
          ['依頼 berarti permohonan resmi.', '依頼 means formal request.'],
          ['お願い berarti permintaan tolong.', 'お願い means favor/request.'],
          ['訪問 berarti kunjungan.', '訪問 means visit.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V120',
    meaning: ['perayaan; hadiah ucapan selamat', 'celebration; congratulatory gift'],
    usage: [
      'Menyatakan baik acara perayaan (合格のお祝いをする = merayakan kelulusan) maupun uang/hadiah ucapan selamat yang diberikan pada momen bahagia seperti pernikahan, kelahiran, atau masuk sekolah.',
      'Refers both to celebrating a happy milestone (合格のお祝いをする) and to a congratulatory gift or cash envelope given for weddings, births, or graduations.',
    ],
    guide: {
      pos: 'noun',
      register: 'polite',
      collocations: [
        { ja: 'お祝[いわ]いをする', translation: ['merayakan', 'to hold a celebration'] },
        { ja: '結婚[けっこん]のお祝[いわ]い', translation: ['hadiah/ucapan selamat pernikahan', 'wedding gift / celebration'] },
      ],
      kanjiLinks: [{ character: '祝', meaning: ['merayakan; memberi selamat', 'celebrate; congratulate'] }],
    },
    examples: [
      {
        context: ['Merayakan kelulusan', 'Celebrating passing an exam'],
        ja: '妹[いもうと]が大学[だいがく]に合格[ごうかく]したので、家族[かぞく]みんなでお祝[いわ]いをしました。',
        translation: ['Karena adik perempuan lulus masuk universitas, sekeluarga merayakannya bersama.', 'Because my younger sister got into university, our whole family celebrated together.'],
      },
      {
        context: ['Hadiah untuk rekan', 'Gift for a colleague'],
        ja: '同僚[どうりょう]に赤[あか]ちゃんが生[う]まれたので、出産[しゅっさん]のお祝[いわ]いを贈[おく]りました。',
        translation: ['Karena rekan kerja baru dikaruniai bayi, saya mengirimkan hadiah selamat kelahiran.', 'A coworker had a baby, so I gave them a baby-birth gift.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk お祝[いわ]い.', 'Choose the correct reading for お祝[いわ]い.'],
        'お祝[いわ]い',
        [
          ['おいわい', 'おいわい'],
          ['おしゅくい', 'おしゅくい'],
          ['おいはい', 'おいはい'],
          ['おねがい', 'おねがい'],
        ],
        0,
        [
          ['Benar! お祝い dibaca おいわい (dari 祝う).', 'Correct! お祝い is read おいわい (from 祝う).'],
          ['しゅく adalah bacaan on pada 祝日 (hari libur nasional).', 'しゅく is the on reading in 祝日 (national holiday).'],
          ['Suku kata ketiga adalah わ, bukan は.', 'The third syllable is わ, not は.'],
          ['おねがい adalah お願い (permintaan tolong).', 'おねがい is お願い (favor/request).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Teman Anda baru saja pindah ke rumah baru; Anda membawa tanaman hias sebagai kado ucapan selamat. Lengkapi kalimatnya.', 'Your friend just moved into a new home, so you bring a potted plant as a housewarming gift. Complete the sentence.'],
        '新築[しんちく]の（　）として、観葉[かんよう]植物[しょくぶつ]を贈[おく]りました。',
        [
          ['お祝[いわ]い', 'お祝[いわ]い'],
          ['お願[ねが]い', 'お願[ねが]い'],
          ['お世話[せわ]', 'お世話[せわ]'],
          ['依頼[いらい]', '依頼[いらい]'],
        ],
        0,
        [
          ['Tepat! 新築のお祝い berarti hadiah ucapan selamat rumah baru.', 'Right! 新築のお祝い means a housewarming congratulatory gift.'],
          ['お願い berarti permintaan.', 'お願い means request.'],
          ['お世話 berarti jasa/perhatian.', 'お世話 means care/assistance.'],
          ['依頼 berarti permohonan jasa resmi.', '依頼 means formal commission.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V121',
    meaning: ['ucapan/tanda terima kasih', 'thanks; expression of gratitude; thank-you gift'],
    usage: [
      'Menyatakan baik ucapan terima kasih (お礼を言う) maupun bingkisan kecil sebagai balas budi atas bantuan seseorang (お礼の品).',
      'Covers both spoken/written thanks (お礼を言う) and a small thank-you gift given in appreciation for someone’s help (お礼の品).',
    ],
    guide: {
      pos: 'noun',
      register: 'polite',
      collocations: [
        { ja: 'お礼[れい]を言[い]う', translation: ['mengucapkan terima kasih', 'to say thank you'] },
        { ja: 'お礼[れい]のメールを送[おく]る', translation: ['mengirim email ucapan terima kasih', 'to send a thank-you email'] },
      ],
      kanjiLinks: [{ character: '礼', meaning: ['hormat; terima kasih', 'courtesy; thanks'] }],
    },
    examples: [
      {
        context: ['Setelah wawancara', 'After an interview'],
        ja: '面接[めんせつ]のあと、採用[さいよう]担当者[たんとうしゃ]にお礼[れい]のメールを送[おく]りました。',
        translation: ['Setelah wawancara, saya mengirim email ucapan terima kasih kepada tim rekrutmen.', 'After the interview, I sent a thank-you email to the hiring coordinator.'],
      },
      {
        context: ['Membalas kebaikan', 'Returning a favor'],
        ja: '引[ひ]っ越[こ]しを手伝[てつだ]ってくれたお礼[れい]に、みんなでご飯[はん]をごちそうしました。',
        translation: ['Sebagai tanda terima kasih sudah membantu pindahan, saya mentraktir semuanya makan.', 'As a thank-you for helping me move, I treated everyone to a meal.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk お礼[れい].', 'Choose the correct reading for お礼[れい].'],
        'お礼[れい]',
        [
          ['おれい', 'おれい'],
          ['おらい', 'おらい'],
          ['おねい', 'おねい'],
          ['おれ', 'おれ'],
        ],
        0,
        [
          ['Benar! お礼 dibaca おれい.', 'Correct! お礼 is read おれい.'],
          ['礼 dibaca れい, bukan らい.', '礼 is read れい, not らい.'],
          ['Konsonan awalnya れ, bukan ね.', 'It starts with れ, not ね.'],
          ['Jangan hilangkan い di akhir れい.', 'Do not drop い at the end of れい.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda menulis surat terima kasih kepada guru yang sudah menulis surat rekomendasi. Lengkapi kalimatnya.', 'You write a thank-you letter to a teacher who wrote you a recommendation. Complete the sentence.'],
        '推薦状[すいせんじょう]を書[か]いてくださった先生[せんせい]に、（　）の手紙[てがみ]を書[か]きました。',
        [
          ['お礼[れい]', 'お礼[れい]'],
          ['お祝[いわ]い', 'お祝[いわ]い'],
          ['お願[ねが]い', 'お願[ねが]い'],
          ['依頼[いらい]', '依頼[いらい]'],
        ],
        0,
        [
          ['Tepat! お礼の手紙 berarti surat ucapan terima kasih.', 'Right! お礼の手紙 means a thank-you letter.'],
          ['お祝い berarti perayaan/selamat.', 'お祝い means celebration.'],
          ['お願い berarti permintaan.', 'お願い means favor/request.'],
          ['依頼 berarti permohonan jasa.', '依頼 means commission.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V122',
    meaning: ['hadiah balasan; balasan budi', 'return gift; reciprocation'],
    usage: [
      'Menyatakan pemberian balik sebagai tradisi kesopanan Jepang setelah menerima hadiah, perayaan (内祝い), atau bantuan (お返しを贈る).',
      'Refers to a return gift or gesture of reciprocation—a central etiquette custom in Japan after receiving a present, celebration gift, or favor.',
    ],
    guide: {
      pos: 'noun',
      register: 'polite',
      collocations: [
        { ja: 'お返[かえ]しを贈[おく]る', translation: ['memberikan hadiah balasan', 'to give a return gift'] },
        { ja: 'ホワイトデーのお返[かえ]し', translation: ['hadiah balasan White Day', 'a White Day return gift'] },
      ],
      kanjiLinks: [{ character: '返', meaning: ['membalas; kembali', 'return; reciprocate'] }],
    },
    examples: [
      {
        context: ['Tradisi Jepang', 'Japanese custom'],
        ja: 'バレンタインにチョコをもらったので、三月[さんがつ]にクッキーをお返[かえ]ししました。',
        translation: ['Karena menerima cokelat saat Valentine, pada bulan Maret saya membalasnya dengan kue kering.', 'I received chocolate on Valentine’s Day, so in March I gave cookies in return.'],
      },
      {
        context: ['Tetangga akrab', 'Friendly neighbors'],
        ja: 'お土産[みやげ]をいただいたお返[かえ]しに、手作[てづく]りのジャムを渡[わた]しました。',
        translation: ['Sebagai balasan atas oleh-oleh yang diberikan, saya menyerahkan selai buatan sendiri.', 'In return for the souvenir they gave me, I handed them some homemade jam.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk お返[かえ]し.', 'Choose the right meaning for お返[かえ]し.'],
        'お返[かえ]し',
        [
          ['hadiah balasan; balasan budi', 'return gift; reciprocation'],
          ['permintaan tolong', 'favor / request'],
          ['kunjungan resmi', 'formal visit'],
          ['rekan sekerja', 'coworker'],
        ],
        0,
        [
          ['Benar! お返し berasal dari 返す (membalas/mengembalikan) → hadiah balasan.', 'Correct! お返し comes from 返す (return/repay) → a return gift.'],
          ['Permintaan tolong adalah お願い.', 'Request is お願い.'],
          ['Kunjungan resmi adalah 訪問.', 'Formal visit is 訪問.'],
          ['Rekan kerja adalah 同僚.', 'Coworker is 同僚.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Setelah menerima kado pernikahan, pasangan pengantin mengirim bingkisan balasan kepada para tamu. Lengkapi kalimatnya.', 'After receiving wedding gifts, the couple sends return gifts to guests. Complete the sentence.'],
        '結婚[けっこん]祝[いわ]いをいただいた方々[かたがた]に、（　）としてお茶[ちゃ]のセットを送[おく]りました。',
        [
          ['お返[かえ]し', 'お返[かえ]し'],
          ['お願[ねが]い', 'お願[ねが]い'],
          ['依頼[いらい]', '依頼[いらい]'],
          ['親切心[しんせつしん]', '親切心[しんせつしん]'],
        ],
        0,
        [
          ['Tepat! お返しとして berarti sebagai hadiah balasan.', 'Right! お返しとして means as a return gift.'],
          ['お願い berarti permintaan.', 'お願い means favor/request.'],
          ['依頼 berarti permohonan resmi.', '依頼 means formal request.'],
          ['親切心 berarti niat baik/kebaikan hati.', '親切心 means kindness.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V123',
    meaning: ['rasa syukur; terima kasih yang tulus', 'gratitude; appreciation; to thank'],
    usage: [
      'Menyatakan rasa terima kasih dan penghargaan yang dalam. Lebih formal dan menyentuh daripada ありがとう, dipakai dalam pidato, surat, atau saat membalas dukungan besar (心から感謝する).',
      'Expresses deep gratitude and appreciation. More formal and heartfelt than ありがとう, common in speeches, letters, and heartfelt thanks (心から感謝する).',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: '心[こころ]から感謝[かんしゃ]する', translation: ['berterima kasih setulus hati', 'to thank from the bottom of one’s heart'] },
        { ja: '感謝[かんしゃ]の気持[きも]ち', translation: ['perasaan terima kasih/syukur', 'feelings of gratitude'] },
      ],
      kanjiLinks: [
        { character: '感', meaning: ['merasakan', 'feel'] },
        { character: '謝', meaning: ['berterima kasih; meminta maaf', 'thank; apologize'] },
      ],
    },
    examples: [
      {
        context: ['Pidato kelulusan', 'Graduation speech'],
        ja: 'これまで支[ささ]えてくれた家族[かぞく]や先生方[せんせいがた]に、心[こころ]から感謝[かんしゃ]しています。',
        translation: ['Saya berterima kasih setulus hati kepada keluarga dan para guru yang telah mendukung saya selama ini.', 'I am deeply grateful to my family and teachers who have supported me all this time.'],
      },
      {
        context: ['Kartu ucapan', 'Greeting card'],
        ja: 'いつも親切[しんせつ]にしてくださる先輩[せんぱい]へ、感謝[かんしゃ]の気持[きも]ちを伝[つた]えました。',
        translation: ['Saya menyampaikan rasa terima kasih kepada senior yang selalu bersikap ramah.', 'I conveyed my gratitude to the senior who is always so kind to me.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 感謝[かんしゃ].', 'Choose the correct reading for 感謝[かんしゃ].'],
        '感謝[かんしゃ]',
        [
          ['かんしゃ', 'かんしゃ'],
          ['かんじゃ', 'かんじゃ'],
          ['かんさ', 'かんさ'],
          ['がんしゃ', 'がんしゃ'],
        ],
        0,
        [
          ['Benar! 感謝 dibaca かんしゃ.', 'Correct! 感謝 is read かんしゃ.'],
          ['かんじゃ adalah 患者 (pasien rumah sakit)! Hati-hati tertukar.', 'かんじゃ is 患者 (medical patient)—be careful not to mix them up!'],
          ['謝 dibaca しゃ, bukan さ.', '謝 is read しゃ, not さ.'],
          ['感 tidak bersuara (かん).', '感 is unvoiced (かん).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda menyampaikan rasa terima kasih mendalam kepada semua relawan yang membantu acara. Lengkapi kalimatnya.', 'You express heartfelt appreciation to every volunteer who helped run the event. Complete the sentence.'],
        'ボランティアとして協力[きょうりょく]してくださった皆様[みなさま]に、深[ふか]く（　）いたします。',
        [
          ['感謝[かんしゃ]', '感謝[かんしゃ]'],
          ['依頼[いらい]', '依頼[いらい]'],
          ['借用[しゃくよう]', '借用[しゃくよう]'],
          ['訪問[ほうもん]', '訪問[ほうもん]'],
        ],
        0,
        [
          ['Tepat! 深く感謝いたします adalah ungkapan terima kasih yang sangat sopan dan mendalam.', 'Right! 深く感謝いたします is a deeply polite expression of gratitude.'],
          ['依頼 berarti permohonan jasa.', '依頼 means commission.'],
          ['借用 berarti meminjam.', '借用 means borrowing.'],
          ['訪問 berarti kunjungan.', '訪問 means visit.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V124',
    meaning: ['niat baik; kebaikan hati', 'kindness; goodwill; kind intention'],
    usage: [
      'Menyatakan hati atau niat tulus ingin berbuat baik dan menolong sesama (親切心から = karena niat baik). Gabungan dari 親切 (ramah/baik hati) + 心 (hati).',
      'Denotes a genuine desire or goodwill to be kind and help others (親切心から = out of kindness). Compound of 親切 (kind) + 心 (heart).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '親切心[しんせつしん]から', translation: ['berangkat dari niat baik', 'out of kindness'] },
        { ja: '親切心[しんせつしん]を無[む]にしない', translation: ['menghargai kebaikan hati orang', 'not to waste someone’s kindness'] },
      ],
      kanjiLinks: [
        { character: '親', meaning: ['dekat; akrab', 'close; kind'] },
        { character: '切', meaning: ['sungguh-sungguh', 'earnest'] },
        { character: '心', meaning: ['hati', 'heart'] },
      ],
    },
    examples: [
      {
        context: ['Menerima nasihat', 'Receiving advice'],
        ja: '彼女[かのじょ]は親切心[しんせつしん]からアドバイスをしてくれたので、素直[すなお]に聞[き]きました。',
        translation: ['Karena dia memberi saran atas dasar niat baik, saya mendengarkannya dengan terbuka.', 'She offered that advice out of genuine kindness, so I listened with an open mind.'],
      },
      {
        context: ['Bantuan di perjalanan', 'Help while traveling'],
        ja: '見知[みし]らぬ人[ひと]の親切心[しんせつしん]に触[ふ]れて、心[こころ]が温[あたた]かくなりました。',
        translation: ['Tersentuh oleh kebaikan hati orang asing, hati saya menjadi hangat.', 'Being touched by a stranger’s kindness warmed my heart.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 親切心[しんせつしん].', 'Choose the correct reading for 親切心[しんせつしん].'],
        '親切心[しんせつしん]',
        [
          ['しんせつしん', 'しんせつしん'],
          ['しんせつこころ', 'しんせつこころ'],
          ['しんせつじん', 'しんせつじん'],
          ['しんぜつしん', 'しんぜつしん'],
        ],
        0,
        [
          ['Benar! 心 di akhir kata majemuk on-yomi dibaca しん → しんせつしん.', 'Correct! 心 at the end of an on-yomi compound is read しん → しんせつしん.'],
          ['Di kata ini dipakai bacaan on しん, bukan こころ.', 'This compound uses the on reading しん, not こころ.'],
          ['心 tidak bersuara menjadi じん.', '心 does not voice to じん here.'],
          ['切 tidak bersuara (せつ).', '切 is unvoiced (せつ).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Teman menegur kesalahan Anda bukan untuk marah, melainkan karena niat tulus ingin membantu. Lengkapi kalimatnya.', 'Your friend points out your mistake out of genuine goodwill, not anger. Complete the sentence.'],
        '注意[ちゅうい]してくれたのは、私[わたし]を思[おも]う（　）からだとわかっています。',
        [
          ['親切心[しんせつしん]', '親切心[しんせつしん]'],
          ['お返[かえ]し', 'お返[かえ]し'],
          ['同級生[どうきゅうせい]', '同級生[どうきゅうせい]'],
          ['返却[へんきゃく]', '返却[へんきゃく]'],
        ],
        0,
        [
          ['Tepat! 親切心から berarti didorong oleh niat baik dan kepedulian.', 'Right! 親切心から means out of kindness and goodwill.'],
          ['お返し berarti hadiah balasan.', 'お返し means return gift.'],
          ['同級生 berarti teman seangkatan.', '同級生 means classmate.'],
          ['返却 berarti pengembalian.', '返却 means return of an item.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V125',
    meaning: ['baik hati; lembut; ramah', 'kind; gentle; tender'],
    usage: [
      'Kata sifat-い untuk sifat orang yang hangat, sabar, dan penuh perhatian (優しい人), suara/senyum yang lembut (優しい声), atau produk yang ramah lingkungan/kulit (肌に優しい). Bedakan kanjinya dengan 易しい (mudah)!',
      'i-adjective for a kind, gentle person (優しい人), soft voice/smile (優しい声), or skin/eco-friendly products (肌に優しい). Watch the kanji vs. 易しい (easy)!',
    ],
    guide: {
      pos: 'i-adj',
      register: 'neutral',
      collocations: [
        { ja: '人[ひと]に優[やさ]しい', translation: ['baik hati kepada orang lain', 'kind to others'] },
        { ja: '環境[かんきょう]に優[やさ]しい', translation: ['ramah lingkungan', 'eco-friendly'] },
      ],
      nuance: [
        {
          compareTerm: '易[やさ]しい',
          compareReading: 'やさしい',
          diff: [
            'Keduanya dibaca やさしい! 優[やさ]しい berarti baik hati/lembut/ramah, sedangkan 易[やさ]しい berarti mudah/tidak sulit (seperti 易しい問題 = soal mudah).',
            'Both are read やさしい! 優[やさ]しい means kind/gentle, while 易[やさ]しい means easy/simple (e.g., 易しい問題 = an easy question).',
          ],
        },
      ],
      kanjiLinks: [{ character: '優', meaning: ['lembut; unggul', 'gentle; superior'] }],
    },
    examples: [
      {
        context: ['Lingkungan kerja', 'Workplace'],
        ja: '新[あたら]しい職場[しょくば]の先輩[せんぱい]はとても優[やさ]しくて、質問[しつもん]しやすいです。',
        translation: ['Senior di tempat kerja baru saya sangat ramah sehingga saya nyaman bertanya.', 'The seniors at my new workplace are very kind, making it easy to ask questions.'],
      },
      {
        context: ['Produk sehari-hari', 'Everyday products'],
        ja: 'この洗剤[せんざい]は手[て]にも環境[かんきょう]にも優[やさ]しい成分[せいぶん]でできています。',
        translation: ['Deterjen ini dibuat dari bahan yang lembut di tangan dan ramah lingkungan.', 'This detergent is made with ingredients gentle on both hands and the environment.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih kanji yang tepat untuk “ibu yang baik hati dan lembut”.', 'Choose the right kanji for “a kind, gentle mother.”'],
        'いつも笑顔[えがお]の（　）母[はは]です。',
        [
          ['優[やさ]しい', '優[やさ]しい'],
          ['易[やさ]しい', '易[やさ]しい'],
          ['詳[くわ]しい', '詳[くわ]しい'],
          ['正[ただ]しい', '正[ただ]しい'],
        ],
        0,
        [
          ['Benar! 優しい berarti baik hati/lembut.', 'Correct! 優しい means kind and gentle.'],
          ['易しい berarti mudah (untuk soal/pekerjaan), bukan sifat orang.', '易しい means easy (for problems/tasks), not kind.'],
          ['詳しい berarti rinci/paham mendalam.', '詳しい means detailed/knowledgeable.'],
          ['正しい berarti benar.', '正しい means correct.'],
        ],
        { skill: 'nuance' },
      ),
      bilingualQ(
        ['Anda menyukai nada suara teman yang tenang dan menenangkan. Lengkapi kalimatnya.', 'You appreciate your friend’s soft, reassuring tone of voice. Complete the sentence.'],
        '落[お]ち込[こ]んでいたとき、友達[ともだち]が（　）声[こえ]で励[はげ]ましてくれました。',
        [
          ['優[やさ]しい', '優[やさ]しい'],
          ['厳[きび]しい', '厳[きび]しい'],
          ['難[むずか]しい', '難[むずか]しい'],
          ['忙[いそが]しい', '忙[いそが]しい'],
        ],
        0,
        [
          ['Tepat! 優しい声 berarti suara yang lembut dan penuh perhatian.', 'Right! 優しい声 means a gentle, comforting voice.'],
          ['厳しい berarti tegas/keras.', '厳しい means strict/harsh.'],
          ['難しい berarti sulit.', '難しい means difficult.'],
          ['忙しい berarti sibuk.', '忙しい means busy.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V126',
    meaning: ['perasaan; suasana hati; ketulusan', 'feeling; sentiment; mood'],
    usage: [
      'Menyatakan perasaan batin, kondisi hati/nyaman (気持ちがいい = terasa segar/nyaman), atau niat tulus di balik suatu pemberian (お気持ちだけいただきます = terima kasih atas niat baiknya saja).',
      'Expresses inner feelings, physical/emotional comfort (気持ちがいい = feels refreshing/good), or the sincere thought behind a gift (気持ちだけで十分 = the thought alone is enough).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '気持[きも]ちがいい', translation: ['terasa nyaman / segar', 'feels pleasant / refreshing'] },
        { ja: '相手[あいて]の気持[きも]ちを考[かんが]える', translation: ['memikirkan perasaan lawan bicara', 'to consider the other person’s feelings'] },
      ],
      kanjiLinks: [
        { character: '気', meaning: ['jiwa; suasana', 'spirit; air'] },
        { character: '持', meaning: ['memegang; membawa', 'hold'] },
      ],
    },
    examples: [
      {
        context: ['Cuaca pagi', 'Morning weather'],
        ja: '朝[あさ]の風[かぜ]が涼[すず]しくて、とても気持[きも]ちがいいです。',
        translation: ['Angin pagi yang sejuk terasa sangat menyegarkan.', 'The cool morning breeze feels so refreshing.'],
      },
      {
        context: ['Empati', 'Empathy'],
        ja: '自分[じぶん]のことだけでなく、相手[あいて]の気持[きも]ちも考[かんが]えて話[はな]したいです。',
        translation: ['Saya ingin berbicara dengan memikirkan perasaan orang lain, bukan hanya diri sendiri.', 'I want to speak thoughtfully, considering the other person’s feelings as well as my own.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti ungkapan 気持[きも]ちがいい.', 'Choose the right meaning for 気持[きも]ちがいい.'],
        '気持[きも]ちがいい',
        [
          ['terasa nyaman / menyegarkan', 'feels pleasant / refreshing'],
          ['merasa mual / tidak enak badan', 'feels sick / nauseous'],
          ['sedang terburu-buru', 'in a great hurry'],
          ['tidak berminat sama sekali', 'not interested at all'],
        ],
        0,
        [
          ['Benar! 気持ちがいい berarti terasa sangat nyaman atau segar (angin, mandi, dll.).', 'Correct! 気持ちがいい means feeling pleasant or refreshed.'],
          ['Mual / tidak enak badan adalah 気持ちが悪い.', 'Feeling nauseous/unwell is 気持ちが悪い.'],
          ['Terburu-buru adalah 急いでいる.', 'Being in a hurry is 急いでいる.'],
          ['Tidak berminat adalah 興味がない.', 'Not interested is 興味がない.'],
        ],
        { skill: 'meaning' },
      ),
      bilingualQ(
        ['Anda ingin menyampaikan terima kasih dengan kata-kata sendiri agar tulus. Lengkapi kalimatnya.', 'You want to express your sincere gratitude in your own words. Complete the sentence.'],
        'ありがとうという感謝[かんしゃ]の（　）を、言葉[ことば]にして伝[つた]えました。',
        [
          ['気持[きも]ち', '気持[きも]ち'],
          ['相手[あいて]', '相手[あいて]'],
          ['仲間[なかま]', '仲間[なかま]'],
          ['訪問[ほうもん]', '訪問[ほうもん]'],
        ],
        0,
        [
          ['Tepat! 感謝の気持ち berarti perasaan terima kasih.', 'Right! 感謝の気持ち means feelings of gratitude.'],
          ['相手 berarti lawan bicara/pasangan.', '相手 means counterpart/partner.'],
          ['仲間 berarti rekan seperjuangan.', '仲間 means companion/teammate.'],
          ['訪問 berarti kunjungan.', '訪問 means visit.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V127',
    meaning: ['rekan; kawan seperjuangan; anggota kelompok', 'companion; teammate; fellow member'],
    usage: [
      'Menyebut kawan yang berbagi tujuan, hobi, tim, atau kegiatan bersama (サークルの仲間 = teman satu klub, 仕事の仲間 = rekan kerja satu tim). Lebih hangat daripada sekadar kenalan.',
      'Refers to companions who share a goal, hobby, club, or team (サークルの仲間, 仕事の仲間). Carries a warm sense of camaraderie.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '大切[たいせつ]な仲間[なかま]', translation: ['rekan seperjuangan yang berharga', 'treasured companions'] },
        { ja: '仲間[なかま]に入[い]れる', translation: ['mengajak bergabung dalam kelompok', 'to let someone join the group'] },
      ],
      kanjiLinks: [
        { character: '仲', meaning: ['hubungan akrab', 'relationship'] },
        { character: '間', meaning: ['ruang; lingkaran', 'space; circle'] },
      ],
    },
    examples: [
      {
        context: ['Kegiatan klub', 'Club activities'],
        ja: '写真[しゃしん]サークルの仲間[なかま]と、週末[しゅうまつ]に山[やま]へ撮影[さつえい]に行[い]きました。',
        translation: ['Saya pergi memotret ke gunung pada akhir pekan bersama teman-teman klub fotografi.', 'I went up to the mountains for a photo shoot with my photography club mates over the weekend.'],
      },
      {
        context: ['Kerja tim', 'Teamwork'],
        ja: '頼[たよ]りになる仲間[なかま]がいるおかげで、大変[たいへん]な仕事[しごと]も乗[の]り越[こ]えられました。',
        translation: ['Berkat adanya rekan-rekan yang dapat diandalkan, pekerjaan berat pun bisa dilalui.', 'Thanks to dependable teammates, we got through even the toughest project.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 仲間[なかま].', 'Choose the correct reading for 仲間[なかま].'],
        '仲間[なかま]',
        [
          ['なかま', 'なかま'],
          ['ちゅうかん', 'ちゅうかん'],
          ['なかあいだ', 'なかあいだ'],
          ['なかかん', 'なかかん'],
        ],
        0,
        [
          ['Benar! 仲間 dibaca なかま.', 'Correct! 仲間 is read なかま.'],
          ['ちゅうかん adalah 中間 (pertengahan).', 'ちゅうかん is 中間 (middle/midterm).'],
          ['間 dibaca ま di kata ini.', '間 is read ま here.'],
          ['Tidak memakai bacaan かん di sini.', 'かん is not used here.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda bersama rekan satu tim berhasil memenangkan turnamen voli. Lengkapi kalimatnya.', 'You and your teammates celebrate winning a volleyball tournament. Complete the sentence.'],
        '一緒[いっしょ]に毎日[まいにち]練習[れんしゅう]してきた（　）と優勝[ゆうしょう]を喜[よろこ]びました。',
        [
          ['仲間[なかま]', '仲間[なかま]'],
          ['親戚[しんせき]', '親戚[しんせき]'],
          ['姉妹[しまい]', '姉妹[しまい]'],
          ['贈[おく]り物[もの]', '贈[おく]り物[もの]'],
        ],
        0,
        [
          ['Tepat! 仲間 berarti rekan satu tim yang berjuang bersama.', 'Right! 仲間 means teammates who trained together.'],
          ['親戚 berarti kerabat/saudara keluarga.', '親戚 means relatives.'],
          ['姉妹 berarti saudara perempuan.', '姉妹 means sisters.'],
          ['贈り物 berarti hadiah.', '贈り物 means gift.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V128',
    meaning: ['lawan bicara; pihak seberang; pasangan/lawan main', 'the other person; counterpart; partner/opponent'],
    usage: [
      'Kata sangat penting dalam bahasa Jepang untuk menyebut “orang di hadapan kita” dalam percakapan, kerja sama, negosiasi, pertandingan, maupun hubungan (相手の立場 = posisi pihak lain, 話し相手 = teman mengobrol).',
      'Essential word for “the person across from you” in conversation, business, sports, or relationships (相手の立場 = the other side’s perspective, 話し相手 = conversation partner).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '話[はな]し相手[あいて]', translation: ['teman mengobrol / lawan bicara', 'someone to talk to'] },
        { ja: '相手[あいて]の立場[たちば]', translation: ['sudut pandang / posisi pihak lain', 'the other person’s shoes/position'] },
      ],
      kanjiLinks: [
        { character: '相', meaning: ['saling; berhadapan', 'mutual; facing'] },
        { character: '手', meaning: ['pihak; tangan', 'side; hand'] },
      ],
    },
    examples: [
      {
        context: ['Etika berbicara', 'Communication etiquette'],
        ja: '敬語[けいご]は、話[はな]す相手[あいて]との関係[かんけい]に合[あ]わせて使[つか]い分[わ]けます。',
        translation: ['Bahasa hormat digunakan secara berbeda-beda menyesuaikan hubungan dengan lawan bicara.', 'Honorific language is chosen according to your relationship with the person you are addressing.'],
      },
      {
        context: ['Pertandingan tenis', 'Tennis match'],
        ja: '次[つぎ]の試合[しあい]の相手[あいて]は、去年[きょねん]の優勝[ゆうしょう]チームです。',
        translation: ['Lawan tanding kita di pertandingan berikutnya adalah tim juara tahun lalu.', 'Our opponent in the next match is last year’s championship team.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 相手[あいて].', 'Choose the correct reading for 相手[あいて].'],
        '相手[あいて]',
        [
          ['あいて', 'あいて'],
          ['そうしゅ', 'そうしゅ'],
          ['あいで', 'あいで'],
          ['そうて', 'そうて'],
        ],
        0,
        [
          ['Benar! 相手 dibaca あいて.', 'Correct! 相手 is read あいて.'],
          ['Kata ini memakai bacaan kun あい・て.', 'This compound uses kun readings あい・て.'],
          ['手 tidak bersuara menjadi で.', '手 does not voice to で here.'],
          ['相 dibaca あい di kata ini.', '相 is read あい here.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Saat bernegosiasi, penting untuk mendengarkan usulan pihak mitra sampai selesai. Lengkapi kalimatnya.', 'During negotiations, it is important to hear the other side out completely. Complete the sentence.'],
        '自分[じぶん]の意見[いけん]を言[い]う前[まえ]に、まず（　）の話[はなし]を最後[さいご]まで聞[き]きます。',
        [
          ['相手[あいて]', '相手[あいて]'],
          ['お礼[れい]', 'お礼[れい]'],
          ['感謝[かんしゃ]', '感謝[かんしゃ]'],
          ['お世話[せわ]', 'お世話[せわ]'],
        ],
        0,
        [
          ['Tepat! 相手の話 berarti perkataan/penjelasan lawan bicara.', 'Right! 相手の話 means what the other person has to say.'],
          ['お礼 berarti tanda terima kasih.', 'お礼 means thanks.'],
          ['感謝 berarti rasa syukur.', '感謝 means gratitude.'],
          ['お世話 berarti bantuan/perawatan.', 'お世話 means care/help.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V129',
    meaning: ['senior; kakak tingkat', 'senior (at school, club, or work)'],
    usage: [
      'Menyebut orang yang lebih dulu masuk di sekolah, klub, atau perusahaan yang sama. Dapat dipakai sebagai panggilan langsung (佐藤先輩). Lawan katanya adalah 後輩.',
      'Refers to someone who joined the same school, club, or company before you. Also used as a respectful title after a surname (佐藤先輩). Antonym of 後輩.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '会社[かいしゃ]の先輩[せんぱい]', translation: ['senior di perusahaan', 'a senior colleague at work'] },
        { ja: '先輩[せんぱい]に相談[そうだん]する', translation: ['berkonsultasi dengan senior', 'to consult a senior'] },
      ],
      kanjiLinks: [
        { character: '先', meaning: ['lebih dulu', 'ahead; earlier'] },
        { character: '輩', meaning: ['angkatan; golongan', 'cohort; peer'] },
      ],
    },
    examples: [
      {
        context: ['Di kantor baru', 'At a new office'],
        ja: 'わからないことがあると、いつも隣[となり]の席[せき]の先輩[せんぱい]が親切[しんせつ]に教[おし]えてくれます。',
        translation: ['Kalau ada yang tidak saya tahu, senior di meja sebelah selalu mengajari saya dengan ramah.', 'Whenever there is something I do not know, the senior colleague at the next desk kindly shows me.'],
      },
      {
        context: ['Reuni klub', 'Club reunion'],
        ja: '高校[こうこう]時代[じだい]の部活[ぶかつ]の先輩[せんぱい]と五年[ごねん]ぶりに再会[さいかい]しました。',
        translation: ['Saya bertemu kembali setelah lima tahun dengan senior klub saat SMA.', 'I reunited with a senior from my high school club for the first time in five years.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 先輩[せんぱい].', 'Choose the right meaning for 先輩[せんぱい].'],
        '先輩[せんぱい]',
        [
          ['senior; kakak tingkat', 'senior colleague or upperclassman'],
          ['junior; adik tingkat', 'junior colleague or underclassman'],
          ['teman seangkatan', 'classmate in the same year'],
          ['kerabat jauh', 'distant relative'],
        ],
        0,
        [
          ['Benar! 先輩 berarti senior di sekolah, klub, atau tempat kerja.', 'Correct! 先輩 means a senior at school, in a club, or at work.'],
          ['Junior adalah 後輩[こうはい].', 'Junior is 後輩[こうはい].'],
          ['Teman seangkatan adalah 同級生[どうきゅうせい].', 'Same-year classmate is 同級生[どうきゅうせい].'],
          ['Kerabat adalah 親戚[しんせき].', 'Relative is 親戚[しんせき].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Sebagai karyawan baru, Anda diajari prosedur kerja oleh orang yang masuk dua tahun lebih awal. Lengkapi kalimatnya.', 'As a new hire, you learn procedures from someone who joined two years earlier. Complete the sentence.'],
        '二年[にねん]前[まえ]に入社[にゅうしゃ]した（　）に、仕事[しごと]の流[なが]れを教[おそ]わっています。',
        [
          ['先輩[せんぱい]', '先輩[せんぱい]'],
          ['後輩[こうはい]', '後輩[こうはい]'],
          ['姉妹[しまい]', '姉妹[しまい]'],
          ['親戚[しんせき]', '親戚[しんせき]'],
        ],
        0,
        [
          ['Tepat! Karyawan yang masuk lebih dulu adalah 先輩.', 'Right! Someone who joined earlier is a 先輩.'],
          ['後輩 adalah junior yang masuk belakangan.', '後輩 is a junior who joined later.'],
          ['姉妹 berarti saudara perempuan.', '姉妹 means sisters.'],
          ['親戚 berarti kerabat.', '親戚 means relatives.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V130',
    meaning: ['junior; adik tingkat', 'junior (at school, club, or work)'],
    usage: [
      'Menyebut orang yang masuk lebih belakangan di sekolah, klub, atau perusahaan yang sama. Berbeda dari 先輩, kata 後輩 TIDAK dipakai sebagai sapaan langsung setelah nama orang (cukup pakai さん/くん).',
      'Refers to someone who joined the same school, club, or company after you. Unlike 先輩, 後輩 is NOT used as a direct honorific suffix after a name (use さん/くん instead).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '後輩[こうはい]を指導[しどう]する', translation: ['membimbing junior', 'to mentor a junior'] },
        { ja: '大学[だいがく]の後輩[こうはい]', translation: ['adik tingkat di universitas', 'a junior from university'] },
      ],
      trap: {
        wrong: ['田中[たなか]後輩[こうはい]、ちょっと来[き]てください', '田中[たなか]後輩[こうはい]、ちょっと来[き]てください'],
        right: ['田中[たなか]さん、ちょっと来[き]てください', '田中[たなか]さん、ちょっと来[き]てください'],
        note: [
          '先輩[せんぱい] bisa menjadi sapaan (田中先輩), tetapi 後輩[こうはい] hanya dipakai untuk mendeskripsikan hubungan, bukan memanggil langsung.',
          '先輩[せんぱい] can be used as a title (田中先輩), but 後輩[こうはい] only describes the relationship—never use it to address someone directly.',
        ],
      },
      kanjiLinks: [
        { character: '後', meaning: ['belakangan; setelah', 'after; behind'] },
        { character: '輩', meaning: ['angkatan; golongan', 'cohort'] },
      ],
    },
    examples: [
      {
        context: ['Membimbing anak baru', 'Mentoring a newcomer'],
        ja: '春[はる]に新[あたら]しい後輩[こうはい]が入[はい]ったので、私[わたし]ももっとしっかりしなければと思います。',
        translation: ['Karena musim semi ini ada junior baru yang masuk, saya merasa harus lebih bisa diandalkan.', 'A new junior joined this spring, so I feel I need to step up and be more dependable.'],
      },
      {
        context: ['Traktir makan siang', 'Treating to lunch'],
        ja: '仕事[しごと]を手伝[てつだ]ってくれた後輩[こうはい]に、昼[ひる]ごはんをごちそうしました。',
        translation: ['Saya mentraktir makan siang junior yang sudah membantu pekerjaan saya.', 'I treated the junior who helped with my work to lunch.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 後輩[こうはい].', 'Choose the correct reading for 後輩[こうはい].'],
        '後輩[こうはい]',
        [
          ['こうはい', 'こうはい'],
          ['ごはい', 'ごはい'],
          ['こうばい', 'こうばい'],
          ['あとはい', 'あとはい'],
        ],
        0,
        [
          ['Benar! 後輩 dibaca こうはい.', 'Correct! 後輩 is read こうはい.'],
          ['後 di kata ini dibaca こう (vokal panjang).', '後 is read こう (long vowel) here.'],
          ['輩 dibaca はい tanpa rendaku (bandingkan 先輩 せんぱい karena ん).', '輩 is unvoiced はい here (compare 先輩 せんぱい after ん).'],
          ['Kata ini memakai bacaan on こう・はい.', 'This compound uses on readings こう・はい.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda sekarang di kelas 3 dan membimbing anggota kelas 1 di klub basket. Lengkapi kalimatnya.', 'Now a third-year student, you coach first-year club members. Complete the sentence.'],
        '今年[ことし]は部長[ぶちょう]として、一年生[いちねんせい]の（　）に基本[きほん]を教[おし]えています。',
        [
          ['後輩[こうはい]', '後輩[こうはい]'],
          ['先輩[せんぱい]', '先輩[せんぱい]'],
          ['親戚[しんせき]', '親戚[しんせき]'],
          ['同僚[どうりょう]', '同僚[どうりょう]'],
        ],
        0,
        [
          ['Tepat! Anggota tingkat lebih bawah disebut 後輩.', 'Right! Younger-year club members are 後輩.'],
          ['先輩 adalah kakak tingkat.', '先輩 is an upperclassman.'],
          ['親戚 berarti kerabat.', '親戚 means relatives.'],
          ['同僚 berarti rekan sekantor.', '同僚 means coworkers.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V131',
    meaning: ['rekan kerja; kolega sekantor', 'coworker; colleague'],
    usage: [
      'Menyebut rekan yang bekerja di perusahaan, kantor, atau divisi yang sama. Lebih formal dan spesifik ke dunia kerja dibanding 友達 atau 仲間.',
      'Refers specifically to a colleague at the same workplace or company. More work-specific and polished than 友達 or 仲間.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '職場[しょくば]の同僚[どうりょう]', translation: ['rekan di tempat kerja', 'workplace colleague'] },
        { ja: '同僚[どうりょう]と協力[きょうりょく]する', translation: ['bekerja sama dengan rekan kerja', 'to collaborate with coworkers'] },
      ],
      kanjiLinks: [
        { character: '同', meaning: ['sama', 'same'] },
        { character: '僚', meaning: ['rekan sejawat', 'colleague'] },
      ],
    },
    examples: [
      {
        context: ['Istirahat makan siang', 'Lunch break'],
        ja: '昼休[ひるやす]みは、よく同僚[どうりょう]と近[ちか]くの定食屋[ていしょくや]へ行[い]きます。',
        translation: ['Saat istirahat siang, saya sering pergi ke kedai makan dekat kantor bersama rekan kerja.', 'During lunch break, I often go to a nearby set-meal diner with my coworkers.'],
      },
      {
        context: ['Kerja tim', 'Teamwork'],
        ja: '風邪[かぜ]で休[やす]んだとき、同僚[どうりょう]が代[か]わりに資料[しりょう]を送[おく]ってくれて助[たす]かりました。',
        translation: ['Waktu saya absen karena flu, rekan kerja menggantikan mengirim dokumen sehingga saya sangat terbantu.', 'When I was out with a cold, a coworker sent the files for me, which really saved me.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 同僚[どうりょう].', 'Choose the correct reading for 同僚[どうりょう].'],
        '同僚[どうりょう]',
        [
          ['どうりょう', 'どうりょう'],
          ['どりょう', 'どりょう'],
          ['とうりょう', 'とうりょう'],
          ['どうろう', 'どうろう'],
        ],
        0,
        [
          ['Benar! 同僚 dibaca どうりょう (kedua suku kata bervokal panjang).', 'Correct! 同僚 is read どうりょう (both syllables have long vowels).'],
          ['同 memiliki vokal panjang どう.', '同 has a long vowel: どう.'],
          ['同 bersuara どう, bukan とう.', '同 is voiced どう, not とう.'],
          ['僚 dibaca りょう, bukan ろう.', '僚 is read りょう, not ろう.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Sepulang kerja, Anda makan malam bersama beberapa teman sekantor. Lengkapi kalimatnya.', 'After work, you grab dinner with a few colleagues from your office. Complete the sentence.'],
        '仕事[しごと]のあと、同[おな]じ部署[ぶしょ]の（　）と駅前[えきまえ]の居酒屋[いざかや]へ行[い]きました。',
        [
          ['同僚[どうりょう]', '同僚[どうりょう]'],
          ['同級生[どうきゅうせい]', '同級生[どうきゅうせい]'],
          ['姉妹[しまい]', '姉妹[しまい]'],
          ['親戚[しんせき]', '親戚[しんせき]'],
        ],
        0,
        [
          ['Tepat! 同じ部署の同僚 berarti rekan kerja satu divisi.', 'Right! 同じ部署の同僚 means colleagues in the same department.'],
          ['同級生 khusus untuk teman seangkatan di sekolah.', '同級生 is specifically for schoolmates of the same year.'],
          ['姉妹 berarti saudara perempuan.', '姉妹 means sisters.'],
          ['親戚 berarti kerabat.', '親戚 means relatives.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V132',
    meaning: ['teman sekelas; teman seangkatan sekolah', 'classmate; schoolmate in the same year'],
    usage: [
      'Menyebut teman yang berada di kelas atau angkatan yang sama di SD, SMP, SMA, atau universitas (高校の同級生 = teman seangkatan SMA).',
      'Refers to a classmate or schoolmate in the same grade/year at school or university (e.g., 高校の同級生 = a high school classmate).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '高校[こうこう]の同級生[どうきゅうせい]', translation: ['teman seangkatan SMA', 'high school classmate'] },
        { ja: '同級生[どうきゅうせい]の結婚式[けっこんしき]', translation: ['pernikahan teman seangkatan', 'a classmate’s wedding'] },
      ],
      kanjiLinks: [
        { character: '同', meaning: ['sama', 'same'] },
        { character: '級', meaning: ['tingkat; kelas', 'grade; class'] },
        { character: '生', meaning: ['pelajar', 'student'] },
      ],
    },
    examples: [
      {
        context: ['Bertemu di kereta', 'Bumping into someone on the train'],
        ja: '今朝[けさ]、通勤[つうきん]電車[でんしゃ]の中[なか]で中学[ちゅうがく]の同級生[どうきゅうせい]にばったり会[あ]いました。',
        translation: ['Pagi tadi saya tidak sengaja berpapasan dengan teman seangkatan SMP di kereta komuter.', 'This morning I unexpectedly ran into a junior high school classmate on the commuter train.'],
      },
      {
        context: ['Reuni', 'Class reunion'],
        ja: '年末[ねんまつ]に地元[じもと]へ帰[かえ]って、同級生[どうきゅうせい]みんなで同窓会[どうそうかい]を開[ひら]きます。',
        translation: ['Akhir tahun saya pulang ke kampung halaman dan mengadakan reuni bersama teman-teman seangkatan.', 'At year’s end I am heading back to my hometown for a reunion with all my old classmates.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 同級生[どうきゅうせい].', 'Choose the correct reading for 同級生[どうきゅうせい].'],
        '同級生[どうきゅうせい]',
        [
          ['どうきゅうせい', 'どうきゅうせい'],
          ['どきゅうせい', 'どきゅうせい'],
          ['どうくせい', 'どうくせい'],
          ['どうきゅせい', 'どうきゅせい'],
        ],
        0,
        [
          ['Benar! 同級生 dibaca どうきゅうせい.', 'Correct! 同級生 is read どうきゅうせい.'],
          ['同 memiliki vokal panjang どう.', '同 has a long vowel: どう.'],
          ['級 dibaca きゅう, bukan く.', '級 is read きゅう, not く.'],
          ['級 memiliki vokal panjang きゅう.', '級 has a long vowel: きゅう.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Teman satu angkatan Anda sejak SD akan membuka toko roti bulan depan. Lengkapi kalimatnya.', 'A classmate from elementary school is opening a bakery next month. Complete the sentence.'],
        '小学校[しょうがっこう]の（　）が来月[らいげつ]パン屋[や]さんをオープンします。',
        [
          ['同級生[どうきゅうせい]', '同級生[どうきゅうせい]'],
          ['同僚[どうりょう]', '同僚[どうりょう]'],
          ['相手[あいて]', '相手[あいて]'],
          ['お返[かえ]し', 'お返[かえ]し'],
        ],
        0,
        [
          ['Tepat! 小学校の同級生 berarti teman seangkatan saat SD.', 'Right! 小学校の同級生 means an elementary school classmate.'],
          ['同僚 untuk rekan di tempat kerja.', '同僚 is for coworkers.'],
          ['相手 berarti lawan bicara/mitra.', '相手 means the other person/counterpart.'],
          ['お返し berarti hadiah balasan.', 'お返し means return gift.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V133',
    meaning: ['saudara perempuan (kakak dan adik perempuan)', 'sisters'],
    usage: [
      'Menyebut kakak dan adik perempuan secara kolektif (三人姉妹 = tiga bersaudari, 姉妹都市 = kota kembar). Berpasangan dengan 兄弟[きょうだい] (saudara sekandung / saudara laki-laki).',
      'Collectively refers to sisters (三人姉妹 = three sisters, 姉妹都市 = sister cities). Pairs with 兄弟[きょうだい] (brothers / siblings).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '仲[なか]のいい姉妹[しまい]', translation: ['kakak-adik perempuan yang akrab', 'close sisters'] },
        { ja: '姉妹[しまい]都市[とし]', translation: ['kota kembar (sister city)', 'sister city'] },
      ],
      kanjiLinks: [
        { character: '姉', meaning: ['kakak perempuan', 'older sister'] },
        { character: '妹', meaning: ['adik perempuan', 'younger sister'] },
      ],
    },
    examples: [
      {
        context: ['Keluarga', 'Family'],
        ja: 'うちは三人[さんにん]姉妹[しまい]で、よく服[ふく]を貸[か]し合[あ]っています。',
        translation: ['Kami bertiga bersaudari dan sering saling meminjamkan baju.', 'We are three sisters, and we often lend clothes to one another.'],
      },
      {
        context: ['Hubungan antarkota', 'City exchange'],
        ja: '私[わたし]のふるさとと京都[きょうと]は姉妹[しまい]都市[とし]の提携[ていけい]を結[むす]んでいます。',
        translation: ['Kota asal saya dan Kyoto menjalin kerja sama kota kembar.', 'My hometown and Kyoto have a sister-city partnership.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 姉妹[しまい].', 'Choose the correct reading for 姉妹[しまい].'],
        '姉妹[しまい]',
        [
          ['しまい', 'しまい'],
          ['あねいもうと', 'あねいもうと'],
          ['じまい', 'じまい'],
          ['しめい', 'しめい'],
        ],
        0,
        [
          ['Benar! 姉妹 dibaca しまい.', 'Correct! 姉妹 is read しまい.'],
          ['Kata majemuk ini memakai bacaan on し・まい.', 'This compound uses on readings し・まい.'],
          ['姉 tidak bersuara (し).', '姉 is unvoiced (し).'],
          ['妹 dibaca まい, bukan めい.', '妹 is read まい, not めい.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Kedua saudari itu wajahnya sangat mirip sampai orang sering tertukar. Lengkapi kalimatnya.', 'The two sisters look so alike that people often mix them up. Complete the sentence.'],
        'あの二人[ふたり]は本当[ほんとう]によく似[に]ていて、まるで双子[ふたご]の（　）のようです。',
        [
          ['姉妹[しまい]', '姉妹[しまい]'],
          ['同僚[どうりょう]', '同僚[どうりょう]'],
          ['先輩[せんぱい]', '先輩[せんぱい]'],
          ['後輩[こうはい]', '後輩[こうはい]'],
        ],
        0,
        [
          ['Tepat! 双子の姉妹 berarti saudara perempuan kembar.', 'Right! 双子の姉妹 means twin sisters.'],
          ['同僚 berarti rekan kerja.', '同僚 means coworkers.'],
          ['先輩 berarti senior.', '先輩 means senior.'],
          ['後輩 berarti junior.', '後輩 means junior.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V134',
    meaning: ['kerabat; sanak saudara', 'relative; extended family'],
    usage: [
      'Menyebut anggota keluarga besar di luar keluarga inti, seperti paman, bibi, sepupu, atau kakek-nenek (親戚の家 = rumah kerabat, 親戚が集まる = keluarga besar berkumpul).',
      'Refers to extended family members such as aunts, uncles, and cousins (親戚の家 = a relative’s house, 親戚が集まる = relatives gather).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '親戚[しんせき]が集[あつ]まる', translation: ['sanak saudara berkumpul', 'relatives gather together'] },
        { ja: '遠[とお]い親戚[しんせき]', translation: ['kerabat jauh', 'a distant relative'] },
      ],
      kanjiLinks: [
        { character: '親', meaning: ['orang tua; dekat', 'parent; kin'] },
        { character: '戚', meaning: ['kerabat', 'relative'] },
      ],
    },
    examples: [
      {
        context: ['Libur Tahun Baru', 'New Year’s holiday'],
        ja: 'お正月[しょうがつ]には祖母[そぼ]の家[いえ]に親戚[しんせき]が二十人[にじゅうにん]ほど集[あつ]まります。',
        translation: ['Saat Tahun Baru, sekitar dua puluh sanak saudara berkumpul di rumah nenek.', 'At New Year’s, about twenty relatives gather at my grandmother’s house.'],
      },
      {
        context: ['Menginap saat liburan', 'Staying over on a trip'],
        ja: '名古屋[なごや]に親戚[しんせき]が住[す]んでいるので、旅行[りょこう]のとき訪[たず]ねました。',
        translation: ['Karena ada kerabat yang tinggal di Nagoya, saya mengunjunginya saat berwisata.', 'I have relatives living in Nagoya, so I visited them during my trip.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 親戚[しんせき].', 'Choose the correct reading for 親戚[しんせき].'],
        '親戚[しんせき]',
        [
          ['しんせき', 'しんせき'],
          ['しんせつ', 'しんせつ'],
          ['おやせき', 'おやせき'],
          ['しんぜき', 'しんぜき'],
        ],
        0,
        [
          ['Benar! 親戚 dibaca しんせき.', 'Correct! 親戚 is read しんせき.'],
          ['しんせつ adalah 親切 (ramah/baik hati)! Jangan tertukar.', 'しんせつ is 親切 (kind)—watch the ending!'],
          ['親 memakai bacaan on しん di kata ini.', '親 uses the on reading しん here.'],
          ['戚 tidak bersuara (せき).', '戚 is unvoiced (せき).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Pada musim Obon, seluruh keluarga besar dari berbagai kota berkumpul. Lengkapi kalimatnya.', 'During Obon, extended family members from all over come together. Complete the sentence.'],
        'お盆[ぼん]の休[やす]みに、久[ひさ]しぶりに（　）のおじさんに会[あ]いました。',
        [
          ['親戚[しんせき]', '親戚[しんせき]'],
          ['同僚[どうりょう]', '同僚[どうりょう]'],
          ['同級生[どうきゅうせい]', '同級生[どうきゅうせい]'],
          ['後輩[こうはい]', '後輩[こうはい]'],
        ],
        0,
        [
          ['Tepat! 親戚のおじさん berarti paman dari keluarga besar/kerabat.', 'Right! 親戚のおじさん means an uncle among one’s relatives.'],
          ['同僚 berarti rekan sekantor.', '同僚 means coworker.'],
          ['同級生 berarti teman seangkatan.', '同級生 means classmate.'],
          ['後輩 berarti junior.', '後輩 means junior.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V135',
    meaning: ['menyambut; menjemput; menyongsong (waktu/tahun)', 'to welcome; to pick up; to greet (a new year/season)'],
    usage: [
      'Verba transitif Golongan 2 (一段) dengan tiga penggunaan alami: menyambut tamu (お客を迎える), menjemput di bandara/stasiun (空港へ迎えに行く), dan menyongsong datangnya waktu baru (新年を迎える = menyambut Tahun Baru).',
      'Transitive Group 2 (Ichidan) verb with three natural uses: welcoming guests (お客を迎える), picking someone up (空港へ迎えに行く), and welcoming a milestone or season (新年を迎える = ring in the New Year).',
    ],
    guide: {
      pos: 'verb-2',
      transitivity: 'transitive',
      register: 'neutral',
      collocations: [
        { ja: '笑顔[えがお]で迎[むか]える', translation: ['menyambut dengan senyuman', 'to welcome with a smile'] },
        { ja: '新年[しんねん]を迎[むか]える', translation: ['menyambut Tahun Baru', 'to welcome the New Year'] },
      ],
      kanjiLinks: [{ character: '迎', meaning: ['menyambut; menjemput', 'welcome; greet'] }],
    },
    examples: [
      {
        context: ['Di bandara', 'At the airport'],
        ja: '日本[にほん]へ初[はじ]めて来[く]る友達[ともだち]を、成田[なりた]空港[くうこう]まで迎[むか]えに行[い]きました。',
        translation: ['Saya pergi menjemput teman yang baru pertama kali datang ke Jepang di Bandara Narita.', 'I went to Narita Airport to pick up a friend visiting Japan for the first time.'],
      },
      {
        context: ['Malam Tahun Baru', 'New Year’s Eve'],
        ja: '今年[ことし]は家族[かぞく]そろって静[しず]かに新年[しんねん]を迎[むか]えました。',
        translation: ['Tahun ini sekeluarga berkumpul menyambut Tahun Baru dengan tenang.', 'This year our whole family gathered to welcome the New Year quietly.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 迎[むか]える.', 'Choose the correct reading for 迎[むか]える.'],
        '迎[むか]える',
        [
          ['むかえる', 'むかえる'],
          ['げいえる', 'げいえる'],
          ['むこうえる', 'むこうえる'],
          ['むがえる', 'むがえる'],
        ],
        0,
        [
          ['Benar! 迎える dibaca むかえる.', 'Correct! 迎える is read むかえる.'],
          ['げい adalah bacaan on pada 歓迎 (penyambutan).', 'げい is the on reading in 歓迎 (welcome).'],
          ['むこう adalah 向こう (seberang).', 'むこう is 向こう (over there).'],
          ['か tidak bersuara (むかえる).', 'か is unvoiced (むかえる).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Para pegawai toko menyambut pelanggan dengan hangat di pintu masuk. Lengkapi kalimatnya.', 'The store staff greet guests warmly at the door. Complete the sentence.'],
        '旅館[りょかん]のスタッフは、お客様[きゃくさま]を温[あたた]かい笑顔[えがお]で（　）。',
        [
          ['迎[むか]えました', '迎[むか]えました'],
          ['訪[たず]ねました', '訪[たず]ねました'],
          ['頼[たよ]りました', '頼[たよ]りました'],
          ['返却[へんきゃく]しました', '返却[へんきゃく]しました'],
        ],
        0,
        [
          ['Tepat! 笑顔で迎える berarti menyambut dengan senyuman.', 'Right! 笑顔で迎える means welcoming with a smile.'],
          ['訪ねました berarti mengunjungi.', '訪ねました means visited.'],
          ['頼りました berarti mengandalkan.', '頼りました means relied on.'],
          ['返却しました berarti mengembalikan.', '返却しました means returned.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V136',
    meaning: ['mengunjungi (seseorang / rumah)', 'to visit (someone / a home)'],
    usage: [
      'Verba transitif Golongan 2 (一段) untuk berkunjung menemui seseorang di rumah atau tempat tinggalnya (先生のお宅を訪ねる). Hati-hati dengan homofon 尋[たず]ねる (bertanya)!',
      'Transitive Group 2 (Ichidan) verb for visiting someone at their home or place (先生のお宅を訪ねる). Watch out for the homophone 尋[たず]ねる (to ask/inquire)!',
    ],
    guide: {
      pos: 'verb-2',
      transitivity: 'transitive',
      register: 'neutral',
      collocations: [
        { ja: '友達[ともだち]の家[いえ]を訪[たず]ねる', translation: ['mengunjungi rumah teman', 'to visit a friend’s house'] },
        { ja: '恩師[おんし]を訪[たず]ねる', translation: ['mengunjungi mantan guru', 'to visit a former teacher'] },
      ],
      nuance: [
        {
          compareTerm: '尋[たず]ねる',
          compareReading: 'たずねる',
          diff: [
            'Keduanya dibaca たずねる! 訪[たず]ねる berarti berkunjung menemui orang/tempat, sedangkan 尋[たず]ねる berarti menanyakan informasi (mis. 道を尋ねる = bertanya arah jalan).',
            'Both are read たずねる! 訪[たず]ねる means to visit a person or place, whereas 尋[たず]ねる means to ask/inquire (e.g., 道を尋ねる = ask directions).',
          ],
        },
      ],
      kanjiLinks: [{ character: '訪', meaning: ['berkunjung', 'visit'] }],
    },
    examples: [
      {
        context: ['Silaturahmi', 'Paying a visit'],
        ja: '連休[れんきゅう]に、昔[むかし]お世話[せわ]になった先生[せんせい]のお宅[たく]を訪[たず]ねました。',
        translation: ['Pada libur panjang, saya mengunjungi rumah guru yang dulu banyak membimbing saya.', 'During the long holiday, I visited the home of a teacher who took care of me in the past.'],
      },
      {
        context: ['Berkunjung ke kota lain', 'Visiting another city'],
        ja: '大阪[おおさか]へ出張[しゅっちょう]したついでに、大学[だいがく]の仲間[なかま]を訪[たず]ねるつもりです。',
        translation: ['Sekalian dinas ke Osaka, saya berencana mengunjungi kawan kuliah saya.', 'While on a business trip to Osaka, I plan to drop by and visit my college mate.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih kanji yang tepat untuk “mengunjungi rumah nenek pada akhir pekan”.', 'Choose the right kanji for “visiting grandmother’s house on the weekend.”'],
        '週末[しゅうまつ]に祖母[そぼ]の家[いえ]を（　）。',
        [
          ['訪[たず]ねました', '訪[たず]ねました'],
          ['尋[たず]ねました', '尋[たず]ねました'],
          ['助[たす]けました', '助[たす]けました'],
          ['届[とど]けました', '届[とど]けました'],
        ],
        0,
        [
          ['Benar! 訪ねる berarti berkunjung ke rumah/tempat seseorang.', 'Correct! 訪ねる means visiting someone’s home or place.'],
          ['尋ねる berarti menanyakan (mis. bertanya alamat/jalan).', '尋ねる means to ask/inquire (e.g., ask directions).'],
          ['助けました berarti menolong.', '助けました means rescued/helped.'],
          ['届けました berarti mengantarkan barang.', '届けました means delivered.'],
        ],
        { skill: 'nuance' },
      ),
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 訪[たず]ねる.', 'Choose the correct reading for 訪[たず]ねる.'],
        '訪[たず]ねる',
        [
          ['たずねる', 'たずねる'],
          ['たすねる', 'たすねる'],
          ['ほうねる', 'ほうねる'],
          ['おとねる', 'おとねる'],
        ],
        0,
        [
          ['Benar! 訪ねる dibaca たずねる.', 'Correct! 訪ねる is read たずねる.'],
          ['Suku kata kedua bersuara ず (たずねる).', 'The second syllable is voiced ず (たずねる).'],
          ['ほう adalah bacaan on pada 訪問.', 'ほう is the on reading in 訪問.'],
          ['おとずれる ditulis 訪れる (lebih sastra/formal).', 'おとずれる is written 訪れる (literary/formal).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
    ],
  },
  {
    id: 'V137',
    meaning: ['kunjungan (resmi/bisnis)', 'visit (formal/business)'],
    usage: [
      'Bentuk formal dari 訪ねる untuk kunjungan kerja ke klien, kunjungan resmi ke sekolah/instansi, atau kunjungan rumah (家庭訪問 = kunjungan guru ke rumah siswa).',
      'Formal counterpart of 訪ねる for business visits to clients, official visits to institutions, or home visits (家庭訪問 = teacher’s home visit).',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: '取引先[とりひきさき]を訪問[ほうもん]する', translation: ['mengunjungi perusahaan mitra', 'to visit a client company'] },
        { ja: '家庭[かてい]訪問[ほうもん]', translation: ['kunjungan ke rumah (oleh guru/staf)', 'home visit'] },
      ],
      kanjiLinks: [
        { character: '訪', meaning: ['berkunjung', 'visit'] },
        { character: '問', meaning: ['bertanya; menyapa', 'inquire; call on'] },
      ],
    },
    examples: [
      {
        context: ['Kunjungan bisnis', 'Business call'],
        ja: '明日[あした]の午前中[ごぜんちゅう]、新[あたら]しいお客様[きゃくさま]の会社[かいしゃ]を訪問[ほうもん]する予定[よてい]です。',
        translation: ['Besok pagi saya dijadwalkan mengunjungi kantor klien baru.', 'Tomorrow morning I am scheduled to visit a new client’s office.'],
      },
      {
        context: ['Etika berkunjung', 'Visiting etiquette'],
        ja: '急[きゅう]な訪問[ほうもん]は失礼[しつれい]なので、事前[じぜん]に電話[でんわ]で約束[やくそく]をとりました。',
        translation: ['Karena berkunjung mendadak tidak sopan, saya membuat janji dulu lewat telepon sebelumnya.', 'Dropping by unannounced is impolite, so I made an appointment by phone beforehand.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 訪問[ほうもん].', 'Choose the correct reading for 訪問[ほうもん].'],
        '訪問[ほうもん]',
        [
          ['ほうもん', 'ほうもん'],
          ['ほもん', 'ほもん'],
          ['ぼうもん', 'ぼうもん'],
          ['ほうとい', 'ほうとい'],
        ],
        0,
        [
          ['Benar! 訪問 dibaca ほうもん.', 'Correct! 訪問 is read ほうもん.'],
          ['訪 memiliki vokal panjang ほう.', '訪 has a long vowel: ほう.'],
          ['訪 tidak bersuara (ほう).', '訪 is unvoiced (ほう).'],
          ['問 memakai bacaan on もん di kata ini.', '問 uses the on reading もん here.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Kepala dinas luar negeri datang berkunjung secara resmi ke universitas kami. Lengkapi kalimatnya.', 'A visiting delegation officially calls on our university. Complete the sentence.'],
        '姉妹[しまい]校[こう]の先生方[せんせいがた]が来週[らいしゅう]、本校[ほんこう]を（　）されます。',
        [
          ['訪問[ほうもん]', '訪問[ほうもん]'],
          ['返却[へんきゃく]', '返却[へんきゃく]'],
          ['借用[しゃくよう]', '借用[しゃくよう]'],
          ['感謝[かんしゃ]', '感謝[かんしゃ]'],
        ],
        0,
        [
          ['Tepat! 本校を訪問される berarti berkunjung resmi ke sekolah kami.', 'Right! 本校を訪問される means making an official visit to our school.'],
          ['返却 berarti mengembalikan.', '返却 means returning.'],
          ['借用 berarti meminjam.', '借用 means borrowing.'],
          ['感謝 berarti berterima kasih.', '感謝 means thanking.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V138',
    meaning: ['tertolong; sangat terbantu; selamat', 'to be saved; to be greatly helped'],
    usage: [
      'Verba intransitif Golongan 1 (pasangan dari 助ける). Selain berarti “selamat dari bahaya”, ungkapan 助かりました sangat populer dalam kehidupan sehari-hari untuk bilang “Wah, aku terbantu banget!” sebagai variasi alami dari ありがとう.',
      'Intransitive Group 1 verb (pair of 助ける). Beyond “to be rescued,” saying 助かりました is a super natural everyday way to say “That really helped me out!” alongside ありがとう.',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'intransitive',
      register: 'neutral',
      pair: {
        itemId: 'V107',
        term: '助ける',
        reading: 'たすける',
        role: 'transitive',
        note: [
          'Pasangan transitifnya adalah 助[たす]ける (menolong/menyelamatkan seseorang, pakai を).',
          'Its transitive counterpart is 助[たす]ける (to rescue/help someone, takes を).',
        ],
      },
      collocations: [
        { ja: '本当[ほんとう]に助[たす]かりました', translation: ['saya benar-benar sangat terbantu', 'that really saved me / helped a ton'] },
        { ja: '命[いのち]が助[たす]かる', translation: ['nyawanya selamat', 'one’s life is saved'] },
      ],
      kanjiLinks: [{ character: '助', meaning: ['menolong; selamat', 'help; save'] }],
    },
    examples: [
      {
        context: ['Berterima kasih pada rekan', 'Thanking a coworker'],
        ja: '重[おも]い荷物[にもつ]を運[はこ]んでくださって、本当[ほんとう]に助[たす]かりました。',
        translation: ['Terima kasih sudah membawakan barang berat ini, saya benar-benar sangat terbantu.', 'Thank you for carrying these heavy bags—you really helped me out.'],
      },
      {
        context: ['Hemat waktu', 'Saving time'],
        ja: '駅[えき]のすぐそばにコンビニができて、毎日[まいにち]とても助[たす]かっています。',
        translation: ['Sejak ada minimarket tepat di dekat stasiun, keseharian saya jadi sangat terbantu.', 'Having a convenience store open right by the station has been such a help every day.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Teman meminjamkan payung saat hujan deras dan Anda ingin bilang “Wah, terbantu banget!”. Pilih kalimat yang tepat.', 'A friend lends you an umbrella in a downpour and you want to say “You really saved me!” Choose the right line.'],
        '傘[かさ]を貸[か]してくれて、本当[ほんとう]に（　）！',
        [
          ['助[たす]かりました', '助[たす]かりました'],
          ['助[たす]けました', '助[たす]けました'],
          ['手伝[てつだ]いました', '手伝[てつだ]いました'],
          ['頼[たよ]りました', '頼[たよ]りました'],
        ],
        0,
        [
          ['Benar! 助かりました adalah ungkapan alami untuk “saya sangat terbantu”.', 'Correct! 助かりました is the natural way to say “I was really helped/saved.”'],
          ['助けました berarti “saya yang menolong (orang lain)”.', '助けました means “I rescued (someone else).”'],
          ['手伝いました berarti “saya yang membantu”.', '手伝いました means “I helped with a task.”'],
          ['頼りました berarti “saya mengandalkan”.', '頼りました means “I relied on.”'],
        ],
        { skill: 'nuance' },
      ),
      bilingualQ(
        ['Pilih bentuk -て yang tepat dari 助[たす]かる.', 'Choose the correct te-form of 助[たす]かる.'],
        '助[たす]かる',
        [
          ['助[たす]かって', '助[たす]かって'],
          ['助[たす]けて', '助[たす]けて'],
          ['助[たす]かて', '助[たす]かて'],
          ['助[たす]かんで', '助[たす]かんで'],
        ],
        0,
        [
          ['Benar! 助かる adalah Golongan 1 berakhiran る → 助かって.', 'Correct! 助かる is a Group 1 る verb → 助かって.'],
          ['助けて berasal dari transitif 助ける.', '助けて comes from transitive 助ける.'],
          ['Perlu konsonan ganda っ untuk Golongan 1 る.', 'Group 1 る verbs take double consonant っ.'],
          ['んで untuk akhiran ぬ/ぶ/む.', 'んで is for ぬ/ぶ/む endings.'],
        ],
        { skill: 'form' },
      ),
    ],
  },
  {
    id: 'V139',
    meaning: ['bantuan; jasa; perawatan (dari/untuk orang lain)', 'care; help; support (given or received)'],
    usage: [
      'Inti etika sosial Jepang: いつもお世話になっております (salam standar email/telepon bisnis = terima kasih atas kerja sama/dukungan Anda selama ini), お世話になる (menerima bantuan/bimbingan), dan ペットの世話をする (merawat hewan peliharaan).',
      'Cornerstone of Japanese etiquette: いつもお世話になっております (standard business greeting), お世話になる (to be in someone’s care/debt), and ペットの世話をする (to take care of a pet).',
    ],
    guide: {
      pos: 'noun',
      register: 'polite',
      collocations: [
        { ja: 'いつもお世話[せわ]になっております', translation: ['terima kasih atas bantuan/kerja samanya selama ini (salam bisnis)', 'thank you for your continued support (business greeting)'] },
        { ja: 'お世話[せわ]になる', translation: ['menerima kebaikan / dibimbing oleh seseorang', 'to be taken care of / assisted by'] },
      ],
      kanjiLinks: [
        { character: '世', meaning: ['dunia; masyarakat', 'world; society'] },
        { character: '話', meaning: ['urusan; percakapan', 'matter; talk'] },
      ],
    },
    examples: [
      {
        context: ['Pembuka email kerja', 'Work email opener'],
        ja: 'いつもお世話[せわ]になっております。営業部[えいぎょうぶ]の佐藤[さとう]です。',
        translation: ['Terima kasih atas kerja samanya selama ini. Saya Sato dari divisi penjualan.', 'Thank you for your continued support. This is Sato from the Sales Department.'],
      },
      {
        context: ['Berpamitan setelah homestay', 'Saying goodbye after a homestay'],
        ja: '一か月間[いっかげつかん]、本当[ほんとう]にお世話[せわ]になりました。',
        translation: ['Selama satu bulan ini, terima kasih banyak atas segala bantuan dan perhatian Anda.', 'Thank you so much for taking such good care of me this past month.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk お世話[せわ].', 'Choose the correct reading for お世話[せわ].'],
        'お世話[せわ]',
        [
          ['おせわ', 'おせわ'],
          ['おせばなし', 'おせばなし'],
          ['およわ', 'およわ'],
          ['おぜわ', 'おぜわ'],
        ],
        0,
        [
          ['Benar! お世話 dibaca おせわ.', 'Correct! お世話 is read おせわ.'],
          ['話 di kata ini memakai bacaan on わ, bukan はなし.', '話 takes the on reading わ here, not はなし.'],
          ['世 dibaca せ di kata ini.', '世 is read せ here.'],
          ['世 tidak bersuara (せ).', '世 is unvoiced (せ).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda selesai menjalani magang tiga bulan dan berterima kasih kepada seluruh tim. Lengkapi kalimatnya.', 'You finish a three-month internship and thank the entire team. Complete the sentence.'],
        '三か月間[さんかげつかん]、みなさんには本当[ほんとう]に（　）なりました。',
        [
          ['お世話[せわ]に', 'お世話[せわ]に'],
          ['お願[ねが]いに', 'お願[ねが]いに'],
          ['お返[かえ]しに', 'お返[かえ]しに'],
          ['お祝[いわ]いに', 'お祝[いわ]いに'],
        ],
        0,
        [
          ['Tepat! 本当にお世話になりました adalah ucapan terima kasih baku saat berpisah setelah dibantu/dibimbing.', 'Right! 本当にお世話になりました is the standard heartfelt parting thanks.'],
          ['お願い berarti permintaan.', 'お願い means request.'],
          ['お返し berarti hadiah balasan.', 'お返し means return gift.'],
          ['お祝い berarti perayaan.', 'お祝い means celebration.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V140',
    meaning: ['berhati-hati; menjaga (kesehatan/keselamatan)', 'to be careful; to watch out; to take care'],
    usage: [
      'Ungkapan verba Golongan 2 (気をつける). Hal yang harus diwaspadai atau dijaga ditandai dengan partikel に (車に気をつける = hati-hati terhadap mobil, 体に気をつける = jaga kesehatan). Sangat sering dipakai saat berpamitan: 気をつけて帰ってください.',
      'Group 2 verbal expression (気をつける). Marks what to watch out for or look after with に (車に気をつける, 体に気をつける). Standard warm send-off: 気をつけて帰ってください (Get home safely).',
    ],
    guide: {
      pos: 'verb-2',
      register: 'neutral',
      conjugations: {
        masu: '気[き]をつけます',
        te: '気[き]をつけて',
        nai: '気[き]をつけない',
      },
      collocations: [
        { ja: '体[からだ]に気[き]をつける', translation: ['menjaga kesehatan tubuh', 'to take care of one’s health'] },
        { ja: '足元[あしもと]に気[き]をつける', translation: ['berhati-hati pada langkah/pijakan', 'to watch one’s step'] },
      ],
      trap: {
        wrong: ['車[くるま]を気[き]をつけてください', '車[くるま]を気[き]をつけてください'],
        right: ['車[くるま]に気[き]をつけてください', '車[くるま]に気[き]をつけてください'],
        note: [
          'Karena 気[き]をつける sudah memiliki を (気を), hal yang diwaspadai wajib memakai partikel に (車に気をつける).',
          'Because 気[き]をつける already contains を, whatever you are watching out for must take に (車に気をつける).',
        ],
      },
      kanjiLinks: [{ character: '気', meaning: ['perhatian; jiwa', 'attention; spirit'] }],
    },
    examples: [
      {
        context: ['Melepas tamu pulang', 'Seeing a guest off'],
        ja: '道[みち]が暗[くら]くなっていますから、気[き]をつけて帰[かえ]ってくださいね。',
        translation: ['Jalannya sudah mulai gelap, jadi hati-hati di jalan pulang ya.', 'The roads are getting dark, so please get home safely.'],
      },
      {
        context: ['Pesan musim dingin', 'Winter message'],
        ja: '最近[さいきん]急[きゅう]に寒[さむ]くなったので、風邪[かぜ]に気[き]をつけてください。',
        translation: ['Belakangan ini mendadak dingin, jadi hati-hati jangan sampai masuk angin ya.', 'It has turned cold suddenly lately, so please take care not to catch a cold.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih partikel yang tepat untuk kalimat peringatan di jalan licin berikut.', 'Choose the right particle for this warning about slippery roads.'],
        '雨[あめ]で滑[すべ]りやすいので、足元[あしもと]（　）気[き]をつけてください。',
        [
          ['に', 'に'],
          ['を', 'を'],
          ['で', 'で'],
          ['へ', 'へ'],
        ],
        0,
        [
          ['Benar! ～に気をつける selalu memakai partikel に.', 'Correct! ～に気をつける always takes the particle に.'],
          ['Jangan pakai を ganda bersama 気をつける.', 'Do not use a double を with 気をつける.'],
          ['で bukan penanda hal yang diwaspadai di pola ini.', 'で does not mark the target of caution here.'],
          ['へ menandai arah tujuan perjalanan.', 'へ marks direction of movement.'],
        ],
        { skill: 'nuance' },
      ),
      bilingualQ(
        ['Anda menulis penutup surat kepada kakek agar selalu menjaga kesehatan. Lengkapi kalimatnya.', 'You close a letter to your grandfather wishing him good health. Complete the sentence.'],
        'これからもどうかお体[からだ]に（　）、元気[げんき]でいてください。',
        [
          ['気[き]をつけて', '気[き]をつけて'],
          ['手渡[てわた]して', '手渡[てわた]して'],
          ['受[う]け取[と]って', '受[う]け取[と]って'],
          ['訪[たず]ねて', '訪[たず]ねて'],
        ],
        0,
        [
          ['Tepat! お体に気をつけて berarti tolong jaga kesehatan Anda baik-baik.', 'Right! お体に気をつけて means please take good care of your health.'],
          ['手渡して berarti menyerahkan langsung.', '手渡して means handing over directly.'],
          ['受け取って berarti menerima.', '受け取って means receiving.'],
          ['訪ねて berarti mengunjungi.', '訪ねて means visiting.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
];
