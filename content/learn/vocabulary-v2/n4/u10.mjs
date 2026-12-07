// JLPT N4 Unit 10 — Alasan dan tujuan (Reasons, Causes & Logical Connectors)
// Single-source bilingual authored module (35 items: V316–V350).
import { bilingualQ } from '../bilingual-unit.mjs';

export default [
  {
    id: 'V316',
    meaning: ['akal; siasat kreatif; cara merancang agar lebih baik', 'ingenuity; devising a clever way; creative adjustment'],
    usage: [
      'Menyatakan upaya berpikir kreatif untuk memecahkan masalah atau meningkatkan efisiensi dalam kehidupan sehari-hari maupun kerja (工夫をする = mencari akal/inovasi, 料理を工夫する = mengkreasikan masakan). Bisa menjadi verba する.',
      'Expresses thinking creatively to solve a problem or improve how something is done (工夫をする = devise a clever way, 料理を工夫する = get creative with cooking). Works as a する verb.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '工夫[くふう]をする', translation: ['mencari akal / berkreasi mencari cara', 'to devise a clever way'] },
        { ja: '時間[じかん]の使[つか]い方[かた]を工夫[くふう]する', translation: ['menyiasati cara mengatur waktu', 'to be inventive with time management'] },
      ],
      kanjiLinks: [
        { character: '工', meaning: ['karya; rekayasa', 'craft; skill'] },
        { character: '夫', meaning: ['upaya; orang', 'effort; person'] },
      ],
    },
    examples: [
      {
        context: ['Menghemat ruang kamar', 'Saving room space'],
        ja: '部屋[へや]が狭[せま]いので、収納[しゅうのう]の方法[ほうほう]をいろいろ工夫[くふう]しています。',
        translation: ['Karena kamarnya sempit, saya menyiasati berbagai cara penyimpanan barang.', 'Because my room is small, I am trying out clever ways to store things.'],
      },
      {
        context: ['Mengajar anak', 'Teaching children'],
        ja: '子[こ]どもが飽[あ]きずに勉強[べんきょう]できるよう、ゲームを取[と]り入[い]れる工夫[くふう]をしました。',
        translation: ['Agar anak-anak tidak bosan belajar, kami merancang cara kreatif dengan memasukkan permainan.', 'We devised a creative approach incorporating games so children can study without getting bored.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 工夫[くふう].', 'Choose the correct reading for 工夫[くふう].'],
        '工夫[くふう]',
        [
          ['くふう', 'くふう'],
          ['こうふ', 'こうふ'],
          ['くぶう', 'くぶう'],
          ['こうふう', 'こうふう'],
        ],
        0,
        [
          ['Benar! 工夫 dibaca くふう (vokal pendek く + vokal panjang ふう).', 'Correct! 工夫 is read くふう (short く + long ふう).'],
          ['こうふ adalah 交付 (penerbitan dokumen) atau 坑夫 (pekerja tambang).', 'こうふ is 交付 (issuance) or 坑夫 (miner).'],
          ['夫 dibaca ふう tanpa tenten.', '夫 is unvoiced ふう.'],
          ['工 dibaca く pendek dalam kata 工夫.', '工 takes the short reading く in 工夫.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Karena anggaran terbatas, panitia mencari cara kreatif untuk tetap membuat acara meriah. Lengkapi kalimatnya.', 'With a tight budget, the committee devises creative ways to keep the event lively. Complete the sentence.'],
        '少[すく]ない予算[よさん]でも楽[たの]しめるように、装飾[そうしょく]を（　）しました。',
        [
          ['工夫[くふう]', '工夫[くふう]'],
          ['影響[えいきょう]', '影響[えいきょう]'],
          ['事情[じじょう]', '事情[じじょう]'],
          ['結論[けつろん]', '結論[けつろん]'],
        ],
        0,
        [
          ['Tepat! 装飾を工夫しました berarti menyiasati/berkreasi dalam dekorasi.', 'Spot on! 装飾を工夫しました means we got creative with the decorations.'],
          ['影響 berarti pengaruh.', '影響 means influence.'],
          ['事情 berarti keadaan/latar belakang situasi.', '事情 means circumstances.'],
          ['結論 berarti kesimpulan.', '結論 means conclusion.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V317',
    meaning: ['usaha keras; ikhtiar', 'effort; hard work; endeavor'],
    usage: [
      'Menyatakan upaya sungguh-sungguh yang dilakukan secara konsisten demi meraih tujuan (努力する = berusaha keras, 努力が実る = usaha membuahkan hasil). Dapat menjadi verba する.',
      'Expresses sustained, earnest effort toward a goal (努力する = work hard, 努力が実る = efforts bear fruit). Works as a する verb.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '毎日[まいにち]努力[どりょく]する', translation: ['berusaha keras setiap hari', 'to make an effort every day'] },
        { ja: '努力[どりょく]が報[むく]われる', translation: ['usaha keras terbayar', 'one’s hard work pays off'] },
      ],
      kanjiLinks: [
        { character: '努', meaning: ['berusaha keras', 'strive'] },
        { character: '力', meaning: ['tenaga; daya', 'power; strength'] },
      ],
    },
    examples: [
      {
        context: ['Lulus ujian', 'Passing an exam'],
        ja: '毎日[まいにち]コツコツ努力[どりょく]を続[つづ]けたおかげで、無事[ぶじ]に試験[しけん]に合格[ごうかく]できました。',
        translation: ['Berkat terus berusaha keras sedikit demi sedikit setiap hari, saya berhasil lulus ujian dengan lancar.', 'Thanks to steadily keeping up my efforts every day, I managed to pass the exam.'],
      },
      {
        context: ['Meningkatkan mutu', 'Improving quality'],
        ja: 'お客様[きゃくさま]に満足[まんぞく]していただけるよう、サービス向上[こうじょう]に努力[どりょく]してまいります。',
        translation: ['Agar pelanggan merasa puas, kami akan terus berupaya meningkatkan mutu layanan.', 'We will keep striving to improve our service so that customers are satisfied.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 努力[どりょく].', 'Choose the correct reading for 努力[どりょく].'],
        '努力[どりょく]',
        [
          ['どりょく', 'どりょく'],
          ['のりょく', 'のりょく'],
          ['とりょく', 'とりょく'],
          ['どちから', 'どちから'],
        ],
        0,
        [
          ['Benar! 努力 dibaca どりょく.', 'Correct! 努力 is read どりょく.'],
          ['のうりょく adalah 能力 (kemampuan). Jangan tertukar!', 'のうりょく is 能力 (ability)—do not mix them up!'],
          ['努 dibaca ど (bersuara), bukan と.', '努 is voiced ど, not と.'],
          ['Memakai on-yomi どりょく.', 'Uses on-yomi どりょく.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Atlet muda itu berlatih keras tanpa menyerah hingga akhirnya masuk tim nasional. Lengkapi kalimatnya.', 'The young athlete worked hard without giving up until making the national team. Complete the sentence.'],
        '彼[かれ]の長年[ながねん]の（　）が実[みの]り、ついに代表[だいひょう]選手[せんしゅ]に選[えら]ばれました。',
        [
          ['努力[どりょく]', '努力[どりょく]'],
          ['無駄[むだ]', '無駄[むだ]'],
          ['反面[はんめん]', '反面[はんめん]'],
          ['背景[はいけい]', '背景[はいけい]'],
        ],
        0,
        [
          ['Tepat! 長年の努力が実る berarti usaha keras bertahun-tahun membuahkan hasil.', 'Spot on! 長年の努力が実る means years of hard work bear fruit.'],
          ['無駄 berarti sia-sia.', '無駄 means waste.'],
          ['反面 berarti sisi sebaliknya.', '反面 means the flip side.'],
          ['背景 berarti latar belakang.', '背景 means background.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V318',
    meaning: ['pengaruh; dampak', 'influence; effect; impact'],
    usage: [
      'Menyatakan dampak atau pengaruh suatu hal (baik positif maupun negatif) terhadap pihak lain (影響を与える = memberi pengaruh, 影響を受ける = terkena dampak, 台風の影響 = dampak topan).',
      'Describes the impact or influence (positive or negative) of one thing on another (影響を与える = have an effect on, 影響を受ける = be affected by, 台風の影響 = impact of a typhoon).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '大[おお]きな影響[えいきょう]を与[あた]える', translation: ['memberikan pengaruh besar', 'to have a major impact'] },
        { ja: '台風[たいふう]の影響[えいきょう]を受[う]ける', translation: ['terkena dampak topan', 'to be affected by a typhoon'] },
      ],
      nuance: [
        {
          compareTerm: '効果',
          compareReading: 'こうか',
          diff: [
            '影響[えいきょう] bersifat netral (bisa dampak baik atau buruk, mis. cuaca/lingkungan), sedangkan 効果[こうか] fokus pada khasiat/hasil positif yang memang diharapkan dari obat, iklan, atau latihan.',
            '影響[えいきょう] is neutral (positive or negative impact, e.g., weather or peers), while 効果[こうか] focuses on the intended beneficial effectiveness of medicine, training, or ads.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '影', meaning: ['bayangan', 'shadow'] },
        { character: '響', meaning: ['gema; resonansi', 'echo; resound'] },
      ],
    },
    examples: [
      {
        context: ['Pengumuman transportasi', 'Transit notice'],
        ja: '大雪[おおゆき]の影響[えいきょう]で、新幹線[しんかんせん]のダイヤが大[おお]きく乱[みだ]れています。',
        translation: ['Akibat dampak salju lebat, jadwal Shinkansen terganggu cukup parah.', 'Due to the impact of heavy snow, the Shinkansen schedule is heavily disrupted.'],
      },
      {
        context: ['Inspirasi karier', 'Career inspiration'],
        ja: '高校[こうこう]時代[じだい]の先生[せんせい]の言葉[ことば]が、私[わたし]の進路[しんろ]に大[おお]きな影響[えいきょう]を与[あた]えました。',
        translation: ['Ucapan guru SMA saya memberi pengaruh besar pada pilihan jalan hidup saya.', 'My high-school teacher’s words had a huge influence on my career path.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 影響[えいきょう].', 'Choose the correct reading for 影響[えいきょう].'],
        '影響[えいきょう]',
        [
          ['えいきょう', 'えいきょう'],
          ['かげひびき', 'かげひびき'],
          ['えいぎょう', 'えいぎょう'],
          ['えいきょ', 'えいきょ'],
        ],
        0,
        [
          ['Benar! 影響 dibaca えいきょう (tanpa tenten pada きょう).', 'Correct! 影響 is read えいきょう (unvoiced きょう).'],
          ['Memakai bacaan on-yomi えいきょう.', 'Uses on-yomi えいきょう.'],
          ['えいぎょう adalah 営業 (operasional toko/sales)! Hati-hati tertukar.', 'えいぎょう is 営業 (business operations/sales)—watch out!'],
          ['響 memakai vokal panjang きょう.', '響 has a long vowel きょう.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Kurang tidur berkepanjangan dapat berdampak buruk bagi kesehatan. Lengkapi kalimatnya.', 'Chronic lack of sleep can negatively impact your health. Complete the sentence.'],
        '睡眠[すいみん]不足[ぶそく]が続[つづ]くと、健康[けんこう]に悪[わる]い（　）が出[で]ます。',
        [
          ['影響[えいきょう]', '影響[えいきょう]'],
          ['成果[せいか]', '成果[せいか]'],
          ['工夫[くふう]', '工夫[くふう]'],
          ['おかげ', 'おかげ'],
        ],
        0,
        [
          ['Tepat! 健康に悪い影響が出る berarti muncul dampak buruk bagi kesehatan.', 'Spot on! 健康に悪い影響が出る means negative effects on health appear.'],
          ['成果 berarti capaian positif.', '成果 means positive outcome/achievement.'],
          ['工夫 berarti siasat kreatif.', '工夫 means ingenuity.'],
          ['おかげ hanya untuk akibat positif (“berkat”).', 'おかげ is only for positive results (“thanks to”).'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V319',
    meaning: ['efektivitas; khasiat; hasil manjur', 'effectiveness; beneficial effect; efficacy'],
    usage: [
      'Menyatakan hasil positif yang terasa nyata dari obat, latihan, metode belajar, atau iklan (効果がある = manjur/berefek, 効果が出る = khasiatnya mulai terlihat, 効果的 = efektif).',
      'Indicates a noticeable positive result from medicine, exercise, study methods, or advertising (効果がある = be effective, 効果が出る = results start showing, 効果的 = effective).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '効果[こうか]がある', translation: ['berkhasiat / efektif', 'to be effective'] },
        { ja: '効果[こうか]が出[で]る', translation: ['hasil/efeknya mulai terlihat', 'results begin to show'] },
      ],
      kanjiLinks: [
        { character: '効', meaning: ['manjur; efektif', 'efficacy'] },
        { character: '果', meaning: ['buah; hasil', 'fruit; result'] },
      ],
    },
    examples: [
      {
        context: ['Olahraga rutin', 'Regular exercise'],
        ja: '毎朝[まいあさ]ストレッチを始[はじ]めて一か月[いっかげつ]、ようやく肩[かた]こり解消[かいしょう]の効果[こうか]が出[で]てきました。',
        translation: ['Sebulan setelah mulai peregangan setiap pagi, akhirnya efek meredakan bahu kaku mulai terasa.', 'A month after starting morning stretches, the effect on relieving my stiff shoulders is finally showing.'],
      },
      {
        context: ['Belajar kosakata', 'Vocabulary study'],
        ja: '声[こえ]に出[だ]して読[よ]む方法[ほうほう]は、記憶[きおく]を定着[ていちゃく]させるのに高[たか]い効果[こうか]があります。',
        translation: ['Metode membaca dengan bersuara memiliki efektivitas tinggi untuk memantapkan ingatan.', 'Reading aloud is highly effective for locking vocabulary into memory.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 効果[こうか].', 'Choose the correct reading for 効果[こうか].'],
        '効果[こうか]',
        [
          ['こうか', 'こうか'],
          ['ききか', 'ききか'],
          ['こうが', 'こうが'],
          ['こか', 'こか'],
        ],
        0,
        [
          ['Benar! 効果 dibaca こうか.', 'Correct! 効果 is read こうか.'],
          ['Memakai on-yomi こうか.', 'Uses on-yomi こうか.'],
          ['果 dibaca か tanpa tenten.', '果 is unvoiced か.'],
          ['効 memakai vokal panjang こう.', '効 has a long vowel こう.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Obat baru yang diberikan dokter langsung manjur meredakan batuk. Lengkapi kalimatnya.', 'The new medicine from the doctor quickly proved effective for the cough. Complete the sentence.'],
        'この薬[くすり]は飲[の]んですぐに（　）が現[あらわ]れて、せきが楽[らく]になりました。',
        [
          ['効果[こうか]', '効果[こうか]'],
          ['事情[じじょう]', '事情[じじょう]'],
          ['せい', 'せい'],
          ['わけ', 'わけ'],
        ],
        0,
        [
          ['Tepat! 効果が現れる berarti khasiat/efek obat mulai bekerja.', 'Spot on! 効果が現れる means the medicine’s effect kicks in.'],
          ['事情 berarti keadaan/alasan situasi.', '事情 means circumstances.'],
          ['せい berarti gara-gara (penyebab negatif).', 'せい means fault/blame.'],
          ['わけ berarti alasan/maksud.', 'わけ means reason.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V320',
    meaning: ['berguna; bermanfaat; membantu', 'to be useful; to be helpful; to serve a purpose'],
    usage: [
      'Frasa verba idiomatis yang sangat sering dipakai untuk menyatakan suatu benda, ilmu, atau pengalaman berguna bagi suatu tujuan (仕事に役に立つ = berguna untuk pekerjaan). Tujuan ditandai partikel に atau の.',
      'High-frequency idiomatic verb phrase for something proving useful for a task or life (仕事に役に立つ = useful for work). Pairs with に or の.',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'intransitive',
      collocations: [
        { ja: '仕事[しごと]の役[やく]に立[た]つ', translation: ['berguna untuk pekerjaan', 'to be useful for work'] },
        { ja: '将来[しょうらい]きっと役[やく]に立[た]つ', translation: ['kelak pasti berguna di masa depan', 'will surely be useful in the future'] },
      ],
      kanjiLinks: [
        { character: '役', meaning: ['peran; fungsi', 'role; duty'] },
        { character: '立', meaning: ['berdiri', 'stand'] },
      ],
    },
    examples: [
      {
        context: ['Belajar bahasa asing', 'Learning a language'],
        ja: '大学[だいがく]で学[まな]んだ日本語[にほんご]が、今[いま]の会社[かいしゃ]の仕事[しごと]でとても役[やく]に立[た]っています。',
        translation: ['Bahasa Jepang yang saya pelajari di kampus sekarang sangat berguna di pekerjaan kantor.', 'The Japanese I studied at university is proving very useful in my current job.'],
      },
      {
        context: ['Buku panduan wisata', 'Travel guidebook'],
        ja: 'このアプリは乗[の]り換[か]え案内[あんない]が正確[せいかく]なので、日本[にほん]旅行[りょこう]のとき役[やく]に立[た]ちますよ。',
        translation: ['Karena panduan transit di aplikasi ini akurat, aplikasi ini sangat berguna saat wisata ke Jepang.', 'This app has accurate transfer info, so it comes in handy when traveling in Japan.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 役[やく]に立[た]つ.', 'Choose the correct reading for 役[やく]に立[た]つ.'],
        '役[やく]に立[た]つ',
        [
          ['やくにたつ', 'やくにたつ'],
          ['えきにたつ', 'えきにたつ'],
          ['やくにだつ', 'やくにだつ'],
          ['やくにりつ', 'やくにりつ'],
        ],
        0,
        [
          ['Benar! 役に立つ dibaca やくにたつ (tanpa tenten pada たつ; beda dengan 役立つ やくだつ!).', 'Correct! 役に立つ is read やくにたつ (unvoiced たつ, unlike the compact form 役立つ やくだつ!).'],
          ['役 dibaca やく di sini.', '役 is read やく here.'],
          ['Ketika ada partikel に, 立 tetap たつ (baru menjadi だつ pada bentuk ringkas 役立つ やくだつ).', 'With に present, 立 stays unvoiced たつ (it voices only in 役立つ やくだつ).'],
          ['Memakai bacaan kun たつ.', 'Uses kun reading たつ.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Catatan kecil yang Anda tulis saat pelatihan ternyata sangat membantu hari ini. Lengkapi kalimatnya.', 'The notes you took during training turned out to be really helpful today. Complete the sentence.'],
        '研修[けんしゅう]のときに取[と]ったメモが、今日[きょう]の会議[かいぎ]でさっそく（　）。',
        [
          ['役[やく]に立[た]ちました', '役[やく]に立[た]ちました'],
          ['説明[せつめい]しました', '説明[せつめい]しました'],
          ['影響[えいきょう]しました', '影響[えいきょう]しました'],
          ['努力[どりょく]しました', '努力[どりょく]しました'],
        ],
        0,
        [
          ['Tepat! メモが役に立ちました berarti catatan itu langsung berguna.', 'Spot on! メモが役に立ちました means the notes immediately came in handy.'],
          ['説明しました berarti menjelaskan (butuh subjek manusia).', '説明しました means explained (needs a human subject).'],
          ['影響しました kurang alami tanpa arah dampak.', '影響しました does not convey helpfulness here.'],
          ['努力しました berarti berusaha keras.', '努力しました means made an effort.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V321',
    meaning: ['berkat ... (penyebab hasil positif)', 'thanks to ...; owing to ... (positive outcome)'],
    usage: [
      'Pola sebab-akibat N4「〜おかげで」untuk menyampaikan rasa syukur atas penyebab dari hasil yang BAIK (先生のおかげで合格した = berkat guru saya lulus, おかげさまで = berkat doa/bantuan Anda, saya baik-baik saja).',
      'Core N4 grammar noun in 「〜おかげで」 expressing gratitude for a cause that produced a GOOD result (先生のおかげで合格した = thanks to my teacher I passed).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '先生[せんせい]のおかげで合格[ごうかく]した', translation: ['berkat guru saya lulus', 'I passed thanks to my teacher'] },
        { ja: 'おかげさまで元気[げんき]です', translation: ['berkat doa Anda, saya sehat-sehat saja', 'I am doing well, thank you'] },
      ],
      trap: {
        wrong: ['台風[たいふう]のおかげで、旅行[りょこう]が中止[ちゅうし]になりました', '台風[たいふう]のおかげで、旅行[りょこう]が中止[ちゅうし]になりました'],
        right: ['台風[たいふう]のせいで、旅行[りょこう]が中止[ちゅうし]になりました', '台風[たいふう]のせいで、旅行[りょこう]が中止[ちゅうし]になりました'],
        note: [
          'おかげで hanya dipakai untuk hasil POSITIF (syukur/berterima kasih). Untuk akibat buruk atau keluhan, wajib gunakan せいで!',
          'おかげで is reserved for POSITIVE outcomes (gratitude). For undesirable outcomes or blame, use せいで instead!',
        ],
      },
    },
    examples: [
      {
        context: ['Berterima kasih kepada teman', 'Thanking a friend'],
        ja: '山田[やまだ]さんが手伝[てつだ]ってくれたおかげで、予定[よてい]より早[はや]く引[ひ]っ越[こ]しが終[お]わりました。',
        translation: ['Berkat bantuan Yamada, pindahan rumah selesai lebih cepat dari jadwal.', 'Thanks to Yamada helping me, moving finished ahead of schedule.'],
      },
      {
        context: ['Menjawab sapaan kabar', 'Polite greeting reply'],
        ja: 'おかげさまで、風邪[かぜ]もすっかり治[なお]って昨日[きのう]から仕事[しごと]に戻[もど]っています。',
        translation: ['Terima kasih atas perhatiannya, flu saya sudah sembuh total dan sejak kemarin sudah kembali bekerja.', 'Thanks to your concern, my cold is completely gone and I have been back at work since yesterday.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih kalimat yang penggunaannya TEPAT untuk pola「〜おかげで」.', 'Choose the sentence that uses 「〜おかげで」 CORRECTLY.'],
        '〜おかげで',
        [
          ['毎日[まいにち]練習[れんしゅう]したおかげで、ピアノが上手[じょうず]になった。', '毎日[まいにち]練習[れんしゅう]したおかげで、ピアノが上手[じょうず]になった。'],
          ['寝坊[ねぼう]したおかげで、大切[たいせつ]な会議[かいぎ]に遅[おく]れた。', '寝坊[ねぼう]したおかげで、大切[たいせつ]な会議[かいぎ]に遅[おく]れた。'],
          ['大雨[おおあめ]のおかげで、パソコンが壊[こわ]れて困[こま]った。', '大雨[おおあめ]のおかげで、パソコンが壊[こわ]れて困[こま]った。'],
          ['風邪[かぜ]のおかげで、テストが零点[れいてん]だった。', '風邪[かぜ]のおかげで、テストが零点[れいてん]だった。'],
        ],
        0,
        [
          ['Benar! Hasil positif (mahir bermain piano) berpasangan alami dengan おかげで.', 'Correct! A positive result (getting good at piano) pairs naturally with おかげで.'],
          ['Terlambat rapat adalah akibat buruk—seharusnya memakai せいで.', 'Being late is negative—use せいで instead.'],
          ['Komputer rusak adalah akibat buruk—gunakan せいで.', 'A broken laptop is negative—use せいで.'],
          ['Nilai nol adalah akibat buruk—gunakan せいで.', 'Getting zero is negative—use せいで.'],
        ],
      ),
      bilingualQ(
        ['Berkat obat dari apoteker, sakit kepala Anda akhirnya hilang. Lengkapi kalimatnya.', 'Thanks to the medicine from the pharmacist, your headache is gone. Complete the sentence.'],
        'よく効[き]く薬[くすり]を飲[の]んだ（　）で、頭痛[ずつう]がすっかり治[なお]りました。',
        [
          ['おかげ', 'おかげ'],
          ['せい', 'せい'],
          ['反面[はんめん]', '反面[はんめん]'],
          ['一方[いっぽう]', '一方[いっぽう]'],
        ],
        0,
        [
          ['Tepat! 飲んだおかげで menyampaikan syukur atas hasil sembuh.', 'Spot on! 飲んだおかげで expresses gratitude for recovering.'],
          ['せい dipakai untuk menyalahkan penyebab akibat buruk.', 'せい blames a cause for a bad outcome.'],
          ['反面 berarti sisi sebaliknya.', '反面 means on the flip side.'],
          ['一方 berarti sementara di sisi lain.', '一方 means on the other hand.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V322',
    meaning: ['gara-gara ...; salah ... (penyebab hasil negatif)', 'fault; blame; because of ... (negative outcome)'],
    usage: [
      'Lawan kata langsung dari おかげ! Dipakai dalam pola「〜せいで」(“gara-gara 〜”) atau「〜のせいにする」(“menyalahkan 〜”) ketika pembicara menyayangkan atau menyalahkan penyebab hasil buruk.',
      'Direct counterpart to おかげ! Used in 「〜せいで」 (“because of / thanks to (negative)”) or 「〜のせいにする」 (“blame it on 〜”) for undesirable outcomes.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '雨[あめ]のせいで中止[ちゅうし]になった', translation: ['batal gara-gara hujan', 'canceled because of the rain'] },
        { ja: '人[ひと]のせいにする', translation: ['menyalahkan orang lain', 'to blame it on someone else'] },
      ],
      nuance: [
        {
          compareTerm: 'おかげ',
          compareReading: 'おかげ',
          diff: [
            'せい selalu bernuansa keluhan atau menyalahkan penyebab akibat buruk (寝不足のせいで眠い), sedangkan おかげ bernuansa syukur atas akibat baik (アドバイスのおかげで助かった).',
            'せい blames a cause for a bad outcome (寝不足のせいで眠い), whereas おかげ credits a cause for a good outcome (アドバイスのおかげで助かった).',
          ],
        },
      ],
    },
    examples: [
      {
        context: ['Terlambat datang', 'Arriving late'],
        ja: '道[みち]がひどく渋滞[じゅうたい]していたせいで、空港[くうこう]に着[つ]くのが遅[おく]れてしまいました。',
        translation: ['Gara-gara jalan macet parah, saya terlambat sampai di bandara.', 'Because the roads were terribly congested, I arrived late at the airport.'],
      },
      {
        context: ['Tanggung jawab pribadi', 'Taking responsibility'],
        ja: '自分[じぶん]のミスを他[ほか]の人[ひと]のせいにしてはいけません。',
        translation: ['Tidak boleh menyalahkan kesalahan diri sendiri kepada orang lain.', 'You must not blame your own mistake on someone else.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa arti ungkapan「自分[じぶん]のせいにする / 人[ひと]のせいにする」?', 'What does 「人[ひと]のせいにする」 mean?'],
        '人[ひと]のせいにする',
        [
          ['menyalahkan / menimpakan kesalahan pada orang lain', 'to put the blame on someone else'],
          ['berterima kasih kepada orang lain', 'to thank someone else'],
          ['meminta saran kepada orang lain', 'to ask someone for advice'],
          ['menggantikan peran orang lain', 'to take someone else’s place'],
        ],
        0,
        [
          ['Benar! 〜のせいにする berarti menimpakan kesalahan pada 〜.', 'Correct! 〜のせいにする means to blame 〜.'],
          ['Berterima kasih berkaitan dengan おかげ.', 'Gratitude connects to おかげ.'],
          ['Meminta saran adalah 相談する.', 'Asking advice is 相談する.'],
          ['Menggantikan adalah 代わりに〜する.', 'Replacing is 代わりに〜する.'],
        ],
      ),
      bilingualQ(
        ['Gara-gara AC terlalu dingin, tenggorokan Anda jadi sakit. Lengkapi kalimatnya.', 'Because the air conditioning was too cold, you got a sore throat. Complete the sentence.'],
        '冷房[れいぼう]が強[つよ]すぎた（　）で、のどが痛[いた]くなってしまいました。',
        [
          ['せい', 'せい'],
          ['おかげ', 'おかげ'],
          ['効果[こうか]', '効果[こうか]'],
          ['成果[せいか]', '成果[せいか]'],
        ],
        0,
        [
          ['Tepat! 強すぎたせいで menjelaskan penyebab akibat buruk (sakit tenggorokan).', 'Spot on! 強すぎたせいで attributes the bad result (sore throat) to the AC.'],
          ['おかげ hanya untuk hasil positif.', 'おかげ is for positive outcomes.'],
          ['効果 berarti khasiat/efektivitas positif.', '効果 means beneficial effect.'],
          ['成果 berarti capaian.', '成果 means achievement.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V323',
    meaning: ['keadaan; situasi khusus; alasan pribadi/internal', 'circumstances; situation; reasons'],
    usage: [
      'Menyatakan latar belakang atau alasan khusus di balik suatu keputusan atau kejadian—sering digunakan secara sopan saat tidak perlu merinci detail pribadi (家庭の事情 = urusan keluarga, 諸事情により = karena berbagai pertimbangan).',
      'Refers to the specific circumstances behind a decision or event—often used politely without oversharing private details (家庭の事情 = family circumstances, 事情を説明する = explain the situation).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '家庭[かてい]の事情[じじょう]', translation: ['alasan / urusan keluarga', 'family circumstances'] },
        { ja: '事情[じじょう]を説明[せつめい]する', translation: ['menjelaskan duduk perkaranya', 'to explain the circumstances'] },
      ],
      kanjiLinks: [
        { character: '事', meaning: ['hal; perkara', 'matter; affair'] },
        { character: '情', meaning: ['kondisi; perasaan', 'condition; emotion'] },
      ],
    },
    examples: [
      {
        context: ['Izin tidak hadir', 'Excusing an absence'],
        ja: '家庭[かてい]の事情[じじょう]により、来週[らいしゅう]の出張[しゅっちょう]は欠席[けっせき]させていただきたいです。',
        translation: ['Karena alasan keluarga, saya mohon izin tidak mengikuti perjalanan dinas minggu depan.', 'Due to family circumstances, I would like to be excused from next week’s business trip.'],
      },
      {
        context: ['Meminta pengertian', 'Asking for understanding'],
        ja: '担当者[たんとうしゃ]に詳[くわ]しい事情[じじょう]を話[はな]したら、日程[にってい]を変更[へんこう]してくれました。',
        translation: ['Ketika saya menceritakan duduk perkaranya secara rinci kepada penanggung jawab, beliau mengubah jadwalnya.', 'When I explained the detailed circumstances to the person in charge, they adjusted the schedule.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 事情[じじょう].', 'Choose the correct reading for 事情[じじょう].'],
        '事情[じじょう]',
        [
          ['じじょう', 'じじょう'],
          ['ことじょう', 'ことじょう'],
          ['しじょう', 'しじょう'],
          ['じじょ', 'じじょ'],
        ],
        0,
        [
          ['Benar! 事情 dibaca じじょう.', 'Correct! 事情 is read じじょう.'],
          ['Memakai on-yomi じじょう.', 'Uses on-yomi じじょう.'],
          ['しじょう adalah 市場 (pasar) atau 史上 (sepanjang sejarah).', 'しじょう is 市場 (market) or 史上 (in history).'],
          ['情 memakai vokal panjang じょう.', '情 has a long vowel じょう.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Toko tutup sementara hari ini karena suatu alasan operasional. Lengkapi pengumuman ini.', 'The shop is temporarily closed today due to operational circumstances. Complete the notice.'],
        '勝手[かって]ながら、諸（　）により本日[ほんじつ]は臨時[りんじ]休業[きゅうぎょう]とさせていただきます。',
        [
          ['事情[じじょう]', '事情[じじょう]'],
          ['結論[けつろん]', '結論[けつろん]'],
          ['成果[せいか]', '成果[せいか]'],
          ['努力[どりょく]', '努力[どりょく]'],
        ],
        0,
        [
          ['Tepat! 諸事情により adalah frasa resmi sangat umum di papan pengumuman Jepang.', 'Spot on! 諸事情により (“due to various circumstances”) is standard on Japanese notices.'],
          ['結論 berarti kesimpulan.', '結論 means conclusion.'],
          ['成果 berarti hasil capaian.', '成果 means achievement.'],
          ['努力 berarti usaha keras.', '努力 means effort.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V324',
    meaning: ['menjelaskan; menerangkan', 'to explain; to clarify'],
    usage: [
      'Menyatakan tindakan memaparkan alasan, aturan, cara kerja, atau detail agar lawan bicara paham (わかりやすく説明する = menjelaskan dengan mudah dipahami, 理由を説明する = menjelaskan alasan).',
      'Expresses clearly laying out reasons, instructions, or details so others understand (わかりやすく説明する = explain clearly, 理由を説明する = explain the reason).',
    ],
    guide: {
      pos: 'verb-3',
      transitivity: 'transitive',
      collocations: [
        { ja: '理由[りゆう]を説明[せつめい]する', translation: ['menjelaskan alasannya', 'to explain the reason'] },
        { ja: '分[わ]かりやすく説明[せつめい]する', translation: ['menjelaskan agar mudah dipahami', 'to explain clearly'] },
      ],
      kanjiLinks: [
        { character: '説', meaning: ['uraikan; teori', 'explain; theory'] },
        { character: '明', meaning: ['terang; jelas', 'bright; clear'] },
      ],
    },
    examples: [
      {
        context: ['Di kelas', 'In class'],
        ja: '先生[せんせい]は図[ず]を使[つか]って、文法[ぶんぽう]の違[ちが]いを分[わ]かりやすく説明[せつめい]してくれました。',
        translation: ['Guru memakai diagram untuk menjelaskan perbedaan tata bahasa dengan mudah dipahami.', 'The teacher used diagrams to clearly explain the grammar difference.'],
      },
      {
        context: ['Orientasi karyawan baru', 'New hire orientation'],
        ja: 'まず最初[さいしょ]に、機械[きかい]の安全[あんぜん]な使[つか]い方[かた]をご説明[せつめい]します。',
        translation: ['Pertama-tama, saya akan menjelaskan cara penggunaan mesin ini dengan aman.', 'First of all, I will explain how to operate this machine safely.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 説明[せつめい]する.', 'Choose the correct reading for 説明[せつめい]する.'],
        '説明[せつめい]する',
        [
          ['せつめいする', 'せつめいする'],
          ['せつあきする', 'せつあきする'],
          ['ぜつめいする', 'ぜつめいする'],
          ['せつみょうする', 'せつみょうする'],
        ],
        0,
        [
          ['Benar! 説明する dibaca せつめいする.', 'Correct! 説明する is read せつめいする.'],
          ['Memakai on-yomi せつめい.', 'Uses on-yomi せつめい.'],
          ['説 dibaca せつ tanpa tenten.', '説 is unvoiced せつ.'],
          ['明 dibaca めい di sini, bukan みょう.', '明 is read めい here, not みょう.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Pemimpin rapat memaparkan jadwal proyek baru kepada seluruh anggota tim. Lengkapi kalimatnya.', 'The meeting leader explains the new project schedule to all team members. Complete the sentence.'],
        '会議[かいぎ]の最初[さいしょ]に、リーダーが新[あたら]しい計画[けいかく]について（　）。',
        [
          ['説明[せつめい]しました', '説明[せつめい]しました'],
          ['役[やく]に立[た]ちました', '役[やく]に立[た]ちました'],
          ['影響[えいきょう]しました', '影響[えいきょう]しました'],
          ['努力[どりょく]しました', '努力[どりょく]しました'],
        ],
        0,
        [
          ['Tepat! 計画について説明しました berarti menjelaskan mengenai rencana tersebut.', 'Spot on! 計画について説明しました means explained about the plan.'],
          ['役に立ちました berarti berguna.', '役に立ちました means was useful.'],
          ['影響しました berarti memengaruhi.', '影響しました means influenced.'],
          ['努力しました berarti berusaha keras.', '努力しました means made an effort.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V325',
    meaning: ['alasan; sebab logis; kesimpulan wajar (pola 〜わけだ)', 'reason; explanation; logical conclusion'],
    usage: [
      'Kata benda tata bahasa inti N4! Dipakai baik secara harfiah (“alasan”: わけを聞く) maupun dalam pola kunci seperti「〜わけだ」(“pantas saja / artinya 〜”),「〜わけではない」(“bukan berarti 〜”), dan「〜わけがない」(“mustahil 〜”).',
      'Core N4 grammar noun! Used literally (“reason”: わけを聞く) and in key patterns like 「〜わけだ」 (“no wonder / so that means”), 「〜わけではない」 (“it does not mean that”), and 「〜わけがない」 (“no way”).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '〜というわけではない', translation: ['bukan berarti bahwa 〜', 'it is not necessarily that 〜'] },
        { ja: 'なるほど、そういうわけか', translation: ['oh begitu, pantas saja alasannya itu', 'I see, so that is the reason'] },
      ],
      trap: {
        wrong: ['甘[あま]いものが嫌[きら]いわけではない (hilang な)', '甘[あま]いものが嫌[きら]いわけではない (missing な)'],
        right: ['甘[あま]いものが嫌[きら]いなわけではない', '甘[あま]いものが嫌[きら]いなわけではない'],
        note: [
          'Karena わけ adalah kata benda, kata sifat-な yang mendahuluinya wajib memakai な (嫌いなわけではない, 暇なわけじゃない).',
          'Because わけ is a noun, preceding na-adjectives must take な (嫌いなわけではない, 暇なわけじゃない).',
        ],
      },
    },
    examples: [
      {
        context: ['Meluruskan kesalahpahaman', 'Clarifying a nuance'],
        ja: '日本[にほん]料理[りょうり]が嫌[きら]いなわけではありませんが、生魚[なまざかな]だけは少[すこ]し苦手[にがて]です。',
        translation: ['Bukan berarti saya benci masakan Jepang, hanya saja saya kurang cocok dengan ikan mentah.', 'It is not that I dislike Japanese food; I just am not great with raw fish.'],
      },
      {
        context: ['Baru mengerti penyebabnya', 'Having an “aha” moment'],
        ja: 'ああ、今日[きょう]は祝日[しゅくじつ]なんですね。それで銀行[ぎんこう]が閉[し]まっているわけだ。',
        translation: ['Oh, hari ini hari libur nasional ya. Pantas saja banknya tutup.', 'Oh, today is a national holiday—no wonder the bank is closed!'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa arti pola「高[たか]いものが必[かなら]ず良[よ]いわけではない」?', 'What does 「高[たか]いものが必[かなら]ず良[よ]いわけではない」 mean?'],
        '高[たか]いものが必[かなら]ず良[よ]いわけではない',
        [
          ['bukan berarti barang mahal pasti selalu bagus', 'it does not necessarily mean expensive things are always good'],
          ['barang mahal sama sekali tidak boleh dibeli', 'expensive things must never be bought'],
          ['barang mahal selalu lebih bagus dari yang murah', 'expensive things are always better than cheap ones'],
          ['barang mahal tidak memiliki alasan untuk dijual', 'expensive things have no reason to be sold'],
        ],
        0,
        [
          ['Benar! 〜わけではない melakukan penyangkalan parsial (“bukan berarti selalu 〜”).', 'Correct! 〜わけではない expresses partial negation (“it does not mean that 〜”).'],
          ['Tidak melarang membeli (itu 〜てはいけない).', 'It does not forbid buying (〜てはいけない).'],
          ['Justru menyangkal pernyataan “pasti selalu bagus”.', 'It actually negates “always good”.'],
          ['わけ di sini membentuk pola gramatikal “bukan berarti”.', 'わけ here forms the grammatical pattern “not necessarily”.'],
        ],
      ),
      bilingualQ(
        ['Setelah tahu temannya tinggal di Tokyo selama sepuluh tahun, Anda paham mengapa bahasa Jepangnya sangat fasih. Lengkapi kalimatnya.', 'Learning your friend lived in Tokyo for ten years explains why their Japanese is so fluent. Complete the sentence.'],
        '十年間[じゅうねんかん]も東京[とうきょう]に住[す]んでいたんですか。それで日本語[にほんご]が上手[じょうず]な（　）ですね。',
        [
          ['わけ', 'わけ'],
          ['せい', 'せい'],
          ['無駄[むだ]', '無駄[むだ]'],
          ['効果[こうか]', '効果[こうか]'],
        ],
        0,
        [
          ['Tepat! それで〜なわけですね berarti “pantas saja mahir bahasa Jepang ya!”.', 'Spot on! それで〜なわけですね means “no wonder your Japanese is so good!”.'],
          ['せい dipakai untuk penyebab akibat buruk.', 'せい is for blaming negative results.'],
          ['無駄 berarti sia-sia.', '無駄 means wasteful.'],
          ['効果 berarti efektivitas/khasiat.', '効果 means effectiveness.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V326',
    meaning: ['singkatnya; dengan kata lain; artinya', 'in short; in other words; that is to say'],
    usage: [
      'Kata sambung untuk merangkum penjelasan panjang atau menyatakan ulang gagasan sebelumnya dengan kalimat yang lebih ringkas dan jelas (つまり〜ということだ = singkatnya, artinya 〜).',
      'Conjunction used to summarize a longer explanation or restate the previous point more concisely (つまり〜ということだ = in short, that means 〜).',
    ],
    guide: {
      pos: 'conjunction',
      collocations: [
        { ja: 'つまり、どういうことですか', translation: ['singkatnya, maksudnya bagaimana?', 'in short, what does that mean?'] },
        { ja: 'つまり〜ということです', translation: ['dengan kata lain, artinya 〜', 'in other words, it means 〜'] },
      ],
    },
    examples: [
      {
        context: ['Merangkum aturan biaya', 'Summarizing a fee rule'],
        ja: '参加費[さんかひ]は無料[むりょう]で、教材[きょうざい]も貸[か]し出[だ]しです。つまり、お金[かね]は一切[いっさい]かかりません。',
        translation: ['Biaya keikutsertaan gratis dan materi juga dipinjamkan. Singkatnya, tidak ada biaya sama sekali.', 'Participation is free and materials are loaned out. In short, it costs nothing at all.'],
      },
      {
        context: ['Memastikan maksud lawan bicara', 'Confirming understanding'],
        ja: 'つまり、来週[らいしゅう]の会議[かいぎ]は火曜日[かようび]から水曜日[すいようび]に変更[へんこう]になったということですね。',
        translation: ['Dengan kata lain, rapat minggu depan digeser dari Selasa ke Rabu, begitu kan?', 'So in other words, next week’s meeting was moved from Tuesday to Wednesday, right?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Fungsi utama kata sambung つまり dalam paragraf adalah...', 'What is the main function of the conjunction つまり?'],
        'つまり',
        [
          ['merangkum atau mengatakan ulang inti penjelasan sebelumnya dengan lebih ringkas', 'summarizing or restating the previous explanation more concisely'],
          ['memberikan contoh konkret dari sebuah kategori', 'giving a concrete example of a category'],
          ['menyatakan hasil yang bertolak belakang dengan perkiraan', 'introducing an unexpected contradictory result'],
          ['menambahkan informasi baru yang sama sekali berbeda', 'adding unrelated new information'],
        ],
        0,
        [
          ['Benar! つまり = singkatnya / dengan kata lain.', 'Correct! つまり = in short / in other words.'],
          ['Memberikan contoh memakai 例えば.', 'Giving examples uses 例えば.'],
          ['Hasil tak terduga memakai ところが.', 'Unexpected contrast uses ところが.'],
          ['Menambahkan informasi memakai それに / しかも.', 'Adding points uses それに / しかも.'],
        ],
      ),
      bilingualQ(
        ['Anda menyimpulkan bahwa diskon 50% dari harga 2.000 yen berarti harganya menjadi 1.000 yen. Lengkapi kalimatnya.', 'You summarize that 50% off 2,000 yen means the price is 1,000 yen. Complete the sentence.'],
        '二千円[にせんえん]の半額[はんがく]なので、（　）千円[せんえん]で買[か]えるということです。',
        [
          ['つまり', 'つまり'],
          ['ところが', 'ところが'],
          ['それでも', 'それでも'],
          ['例[たと]えば', '例[たと]えば'],
        ],
        0,
        [
          ['Tepat! つまり menyimpulkan makna langsung dari “setengah harga 2.000 yen”.', 'Spot on! つまり restates the direct implication of half off 2,000 yen.'],
          ['ところが menyatakan kontras tak terduga.', 'ところが introduces an unexpected twist.'],
          ['それでも berarti “meskipun begitu”.', 'それでも means “even so”.'],
          ['例えば berarti “misalnya”.', '例えば means “for example”.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V327',
    meaning: ['oleh karena itu; maka dari itu (sebab-akibat faktual)', 'so; therefore; as a result (factual consequence)'],
    usage: [
      'Kata sambung sebab-akibat untuk menceritakan hasil nyata yang telah/sedang terjadi secara objektif (雨が降ってきた。それで試合が中止になった). Berbeda dari だから, それで tidak dipakai untuk ajakan, perintah, atau kemauan pembicara!',
      'Cause-and-effect conjunction for objective, factual outcomes (雨が降ってきた。それで試合が中止になった). Unlike だから, それで cannot introduce commands, invitations, or volition!',
    ],
    guide: {
      pos: 'conjunction',
      collocations: [
        { ja: 'それで遅[おく]れてしまった', translation: ['karena itu jadi terlambat', 'and so I ended up late'] },
        { ja: 'それで、どうなりましたか', translation: ['lalu, bagaimana kelanjutannya?', 'and then, what happened?'] },
      ],
      trap: {
        wrong: ['明日[あした]はテストだ。それで早[はや]く寝[ね]よう', '明日[あした]はテストだ。それで早[はや]く寝[ね]よう'],
        right: ['明日[あした]はテストだ。だから早[はや]く寝[ね]よう', '明日[あした]はテストだ。だから早[はや]く寝[ね]よう'],
        note: [
          'それで hanya menyambung fakta objektif (kejadian nyata). Jika kalimat kedua berupa ajakan, perintah, saran, atau niat (〜よう, 〜てください, 〜ほうがいい), wajib pakai だから!',
          'それで only connects factual events. When the second sentence expresses volition, a suggestion, or a request (〜よう, 〜てください, 〜ほうがいい), you must use だから!',
        ],
      },
    },
    examples: [
      {
        context: ['Menceritakan kejadian pagi', 'Explaining why you were late'],
        ja: '今朝[けさ]は電車[でんしゃ]が止[と]まってしまいました。それで、バスに乗[の]り換[か]えて来[き]たんです。',
        translation: ['Tadi pagi keretanya berhenti beroperasi. Karena itu, saya pindah naik bus ke sini.', 'The trains stopped running this morning. So I transferred to a bus to get here.'],
      },
      {
        context: ['Mendengarkan cerita teman', 'Listening to a story'],
        ja: 'えっ、空港[くうこう]でパスポートを忘[わす]れたのに気[き]づいたの？それで、どうしたの？',
        translation: ['Hah, kamu baru sadar lupa bawa paspor pas di bandara? Terus, jadinya gimana?', 'Wait, you realized you forgot your passport at the airport? And so what did you do?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Kalimat mana yang TIDAK alami menggunakan それで (seharusnya memakai だから)?', 'Which sentence is UNNATURAL with それで (and needs だから instead)?'],
        'それで vs だから',
        [
          ['寒[さむ]くなってきた。それで、コートを着[き]てください。', '寒[さむ]くなってきた。それで、コートを着[き]てください。'],
          ['道[みち]が混[こ]んでいた。それで、十分[じゅっぷん]ほど遅[おく]れた。', '道[みち]が混[こ]んでいた。それで、十分[じゅっぷん]ほど遅[おく]れた。'],
          ['財布[さいふ]を忘[わす]れた。それで、友達[ともだち]にお金[かね]を借[か]りた。', '財布[さいふ]を忘[わす]れた。それで、友達[ともだち]にお金[かね]を借[か]りた。'],
          ['昨日[きのう]よく寝[ね]られなかった。それで、今日[きょう]は眠[ねむ]い。', '昨日[きのう]よく寝[ね]られなかった。それで、今日[きょう]は眠[ねむ]い。'],
        ],
        0,
        [
          ['Benar! 〜てください adalah permintaan/perintah, sehingga harus memakai だから, bukan それで.', 'Correct! 〜てください is a request, which requires だから rather than それで.'],
          ['Fakta lampau (terlambat 10 menit) sangat alami dengan それで.', 'A factual past outcome (was 10 min late) works naturally with それで.'],
          ['Fakta lampau (meminjam uang) alami dengan それで.', 'A factual past event (borrowed money) works naturally with それで.'],
          ['Keadaan nyata saat ini (mengantuk) alami dengan それで.', 'A factual state (being sleepy) works naturally with それで.'],
        ],
      ),
      bilingualQ(
        ['Teman Anda baru saja bercerita bahwa kunci rumahnya hilang; Anda penasaran kelanjutannya. Lengkapi kalimatnya.', 'Your friend just told you they lost their house key; you ask what happened next. Complete the sentence.'],
        '鍵[かぎ]をなくしたんですか。（　）、どうやって家[いえ]に入[はい]ったんですか。',
        [
          ['それで', 'それで'],
          ['ところが', 'ところが'],
          ['しかも', 'しかも'],
          ['例[たと]えば', '例[たと]えば'],
        ],
        0,
        [
          ['Tepat! 「それで、〜？」 adalah ungkapan alami menanyakan kelanjutan cerita (“terus / lalu...?”).', 'Spot on! 「それで、〜？」 naturally prompts the next part of a story (“and then...?”).'],
          ['ところが menyatakan peristiwa yang berlawanan.', 'ところが introduces an unexpected contrast.'],
          ['しかも berarti “apalagi / terlebih lagi”.', 'しかも means “moreover / what is more”.'],
          ['例えば berarti “misalnya”.', '例えば means “for example”.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V328',
    meaning: ['oleh karena itu; makanya; jadi', 'therefore; so; that is why'],
    usage: [
      'Kata sambung sebab-akibat serbaguna yang dapat diikuti baik fakta objektif maupun penilaian, niat, saran, atau perintah pembicara (明日は早い。だから早く寝よう). Versi sopan/resminya adalah ですから.',
      'Versatile cause-and-effect conjunction usable before facts, opinions, intentions, advice, and requests (明日は早い。だから早く寝よう). Polite counterpart: ですから.',
    ],
    guide: {
      pos: 'conjunction',
      collocations: [
        { ja: 'だから言[い]ったじゃないか', translation: ['kan sudah kubilang! / makanya tadi sudah kuingatkan', 'I told you so!'] },
        { ja: 'だから早[はや]く準備[じゅんび]しよう', translation: ['makanya, ayo bersiap lebih awal', 'so let us prepare early'] },
      ],
    },
    examples: [
      {
        context: ['Memberi saran', 'Giving advice'],
        ja: '今夜[こんや]は気温[きおん]がぐっと下[さ]がるそうです。だから、暖[あたた]かい上着[うわぎ]を持[も]って行[い]った方[ほう]がいいですよ。',
        translation: ['Katanya suhu malam ini akan turun drastis. Oleh karena itu, sebaiknya bawa jaket hangat.', 'They say the temperature will drop sharply tonight. So you had better bring a warm jacket.'],
      },
      {
        context: ['Mengambil keputusan', 'Making a decision'],
        ja: 'この店[みせ]は安[やす]くて味[あじ]もいい。だから、週末[しゅうまつ]はいつも行列[ぎょうれつ]ができるんだね。',
        translation: ['Kedai ini murah dan rasanya juga enak. Pantas/jadi setiap akhir pekan selalu ada antrean panjang ya.', 'This place is cheap and tastes great. That is why there is always a line on weekends.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bentuk yang lebih sopan dari だから untuk presentasi atau berbicara kepada atasan.', 'Choose the polite counterpart to だから for presentations or speaking to superiors.'],
        'だから → （　）',
        [
          ['ですから / したがって', 'ですから / したがって'],
          ['ところが', 'ところが'],
          ['しかも', 'しかも'],
          ['それでも', 'それでも'],
        ],
        0,
        [
          ['Benar! ですから adalah versi sopan dari だから (dan したがって untuk tulisan sangat formal).', 'Correct! ですから is the polite form of だから (and したがって is very formal).'],
          ['ところが berarti “namun (tak terduga)”.', 'ところが means “however (unexpectedly)”.'],
          ['しかも berarti “terlebih lagi”.', 'しかも means “furthermore”.'],
          ['それでも berarti “meskipun begitu”.', 'それでも means “even so”.'],
        ],
      ),
      bilingualQ(
        ['Besok ada ujian penting, jadi Anda mengajak teman segera belajar sekarang. Lengkapi kalimatnya.', 'There is an important exam tomorrow, so you urge your friend to start studying now. Complete the sentence.'],
        '明日[あした]は大切[たいせつ]な発表[はっぴょう]があるよ。（　）、今夜[こんや]は早[はや]めに休[やす]もう。',
        [
          ['だから', 'だから'],
          ['それで', 'それで'],
          ['ところが', 'ところが'],
          ['それに', 'それに'],
        ],
        0,
        [
          ['Tepat! Ajakan 〜よう membutuhkan だから (bukan それで).', 'Spot on! Volitional 〜よう requires だから (not それで).'],
          ['それで tidak bisa dipakai sebelum ajakan 〜よう.', 'それで cannot precede volitional 〜よう.'],
          ['ところが menyatakan hasil tak terduga yang berlawanan.', 'ところが introduces an unexpected twist.'],
          ['それに hanya menambahkan informasi sejajar.', 'それに adds another point rather than a conclusion.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V329',
    meaning: ['akan tetapi; namun ternyata (di luar dugaan)', 'however; yet; unexpectedly (contrary to expectation)'],
    usage: [
      'Kata sambung pertentangan N4 yang menekankan hasil NYATA yang bertolak belakang dari ekspektasi pembicara (晴れだと思って出かけた。ところが急に雨が降ってきた). Biasanya diikuti fakta lampau, bukan perintah/ajakan.',
      'N4 contrastive conjunction highlighting an ACTUAL outcome that defied expectations (晴れだと思って出かけた。ところが急に雨が降ってきた). Usually followed by factual/past results, not requests.',
    ],
    guide: {
      pos: 'conjunction',
      collocations: [
        { ja: 'ところが、実際[じっさい]には', translation: ['namun ternyata pada kenyataannya', 'however, in reality'] },
        { ja: 'ところが、急[きゅう]に雨[あめ]が降[ふ]り出[だ]した', translation: ['eh ternyata hujan mendadak turun', 'unexpectedly, it suddenly started raining'] },
      ],
      nuance: [
        {
          compareTerm: 'それでも',
          compareReading: 'それでも',
          diff: [
            'ところが menyoroti kejadian tak terduga yang membalik perkiraan (“ternyata malah…”), sedangkan それでも berarti “walaupun demikian tetap…” (menunjukkan tekad atau hasil yang tetap terjadi meski ada halangan).',
            'ところが spotlights an unexpected reversal of what was anticipated (“yet surprisingly…”), while それでも means “even so / nevertheless” (persisting despite an obstacle).',
          ],
        },
      ],
    },
    examples: [
      {
        context: ['Perubahan cuaca mendadak', 'Sudden weather change'],
        ja: '朝[あさ]の予報[よほう]では一日中[いちにちじゅう]晴[は]れだった。ところが、午後[ごご]になって急[きゅう]に雷雨[らいう]になった。',
        translation: ['Prakiraan pagi mengatakan cerah seharian. Namun ternyata di siang hari mendadak turun hujan petir.', 'The morning forecast called for sun all day. Yet unexpectedly, a thunderstorm broke out in the afternoon.'],
      },
      {
        context: ['Mencoba restoran baru', 'Trying a new restaurant'],
        ja: '外観[がいかん]が地味[じみ]だったのであまり期待[きたい]していなかった。ところが、料理[りょうり]は絶品[ぜっぴん]だった。',
        translation: ['Karena tampak depannya sederhana, saya tidak berharap banyak. Akan tetapi, makanannya ternyata luar biasa enak.', 'The exterior looked plain so I did not expect much. However, the food turned out to be superb.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Situasi mana yang paling pas disambung dengan ところが?', 'Which situation fits best with the conjunction ところが?'],
        'ところが',
        [
          ['hasil yang benar-benar terjadi ternyata jauh berbeda dari dugaan awal', 'what actually happened turned out completely contrary to expectation'],
          ['memberikan kesimpulan logis dari sebab sebelumnya', 'drawing a logical conclusion from the prior cause'],
          ['menambahkan satu lagi alasan pendukung yang searah', 'adding one more supporting reason in the same direction'],
          ['memberi contoh konkret untuk memperjelas istilah', 'giving a concrete example to clarify a term'],
        ],
        0,
        [
          ['Benar! ところが selalu membawa efek kejutan / kontras tak terduga.', 'Correct! ところが always carries an element of unexpected reversal.'],
          ['Kesimpulan logis memakai だから / つまり.', 'Logical conclusions use だから / つまり.'],
          ['Menambahkan alasan searah memakai それに / しかも.', 'Adding reasons uses それに / しかも.'],
          ['Memberi contoh memakai 例えば.', 'Giving examples uses 例えば.'],
        ],
      ),
      bilingualQ(
        ['Anda mengira toko masih buka sampai jam sembilan, tetapi saat tiba ternyata sudah tutup. Lengkapi kalimatnya.', 'You thought the shop stayed open until nine, yet when you arrived it was already closed. Complete the sentence.'],
        '九時[くじ]まで開[あ]いていると思[おも]って行[い]った。（　）、もうシャッターが閉[し]まっていた。',
        [
          ['ところが', 'ところが'],
          ['だから', 'だから'],
          ['つまり', 'つまり'],
          ['しかも', 'しかも'],
        ],
        0,
        [
          ['Tepat! ところが menggambarkan kejutan karena kenyataan berlawanan dari perkiraan.', 'Spot on! ところが captures the surprise of reality contradicting expectation.'],
          ['だから menyatakan sebab-akibat langsung.', 'だから indicates direct cause and effect.'],
          ['つまり merangkum pernyataan sebelumnya.', 'つまり summarizes the prior statement.'],
          ['しかも menambahkan informasi searah.', 'しかも adds a reinforcing point.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V330',
    meaning: ['meskipun begitu; kendati demikian; tetap saja', 'even so; nevertheless; still'],
    usage: [
      'Menyatakan bahwa meskipun kondisi di kalimat pertama sulit atau menjadi penghalang, tindakan/sikap di kalimat kedua TETAP dijalankan (何度も失敗した。それでも諦めなかった).',
      'Shows that despite the obstacle or fact in the first sentence, the action or attitude in the second sentence STILL holds (何度も失敗した。それでも諦めなかった).',
    ],
    guide: {
      pos: 'conjunction',
      collocations: [
        { ja: 'それでも諦[あきら]めない', translation: ['meskipun begitu, tetap tidak menyerah', 'even so, not giving up'] },
        { ja: 'それでも構[かま]いません', translation: ['walaupun begitu tidak masalah', 'even so, I do not mind'] },
      ],
    },
    examples: [
      {
        context: ['Tekad meraih impian', 'Determination'],
        ja: '留学[りゅうがく]の準備[じゅんび]は想像[そうぞう]以上[いじょう]に大変[たいへん]でした。それでも、絶対[ぜったい]に行[い]きたいという気持[きも]ちは変[か]わりませんでした。',
        translation: ['Persiapan studi ke luar negeri lebih berat dari perkiraan. Meskipun begitu, tekad saya untuk berangkat tidak berubah.', 'Preparing to study abroad was harder than I imagined. Even so, my desire to go never wavered.'],
      },
      {
        context: ['Memilih apartemen', 'Choosing an apartment'],
        ja: 'この部屋[へや]は駅[えき]から少[すこ]し遠[とお]いです。それでも、日当[ひあ]たりが良[よ]くて静[しず]かなので気に入[い]っています。',
        translation: ['Kamar ini agak jauh dari stasiun. Kendati demikian, karena pencahayaannya bagus dan tenang, saya tetap menyukainya.', 'This room is a bit far from the station. Nevertheless, it is sunny and quiet, so I like it.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa nuansa utama dari kata sambung それでも?', 'What is the core nuance of the conjunction それでも?'],
        'それでも',
        [
          ['mengakui kendala sebelumnya, tetapi tetap melakukan/mempertahankan sesuatu (“meskipun begitu”)', 'acknowledging a prior obstacle yet persisting anyway (“even so / nevertheless”)'],
          ['menyatakan akibat logis dari alasan sebelumnya', 'stating the direct logical effect of a cause'],
          ['menjelaskan ulang kalimat dengan kata yang lebih singkat', 'restating a sentence more briefly'],
          ['menambahkan keunggulan kedua yang searah', 'adding a second positive feature'],
        ],
        0,
        [
          ['Benar! それでも berarti “walaupun demikian, tetap saja...”.', 'Correct! それでも means “even so / nevertheless”.'],
          ['Akibat logis memakai だから / それで.', 'Direct effect uses だから / それで.'],
          ['Menjelaskan ulang memakai つまり.', 'Restating uses つまり.'],
          ['Menambahkan keunggulan memakai それに / しかも.', 'Adding features uses それに / しかも.'],
        ],
      ),
      bilingualQ(
        ['Hujan turun cukup deras, namun peserta maraton tetap berlari hingga garis finis. Lengkapi kalimatnya.', 'Rain poured down heavily, yet the runners still kept running to the finish line. Complete the sentence.'],
        '強[つよ]い雨[あめ]が降[ふ]り続[つづ]いていた。（　）、ランナーたちはゴールを目[め]指[ざ]して走[はし]り続[つづ]けた。',
        [
          ['それでも', 'それでも'],
          ['それで', 'それで'],
          ['つまり', 'つまり'],
          ['例[たと]えば', '例[たと]えば'],
        ],
        0,
        [
          ['Tepat! それでも menunjukkan kegigihan tetap berlari meski hujan deras.', 'Spot on! それでも highlights persisting despite the heavy rain.'],
          ['それで berarti “karena itu” (tidak masuk akal secara logika).', 'それで means “so/therefore” (illogical here).'],
          ['つまり berarti “singkatnya”.', 'つまり means “in short”.'],
          ['例えば berarti “misalnya”.', '例えば means “for example”.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V331',
    meaning: ['selain itu; lagi pula', 'besides; moreover; in addition'],
    usage: [
      'Menambahkan informasi, alasan, atau keunggulan/kekurangan tambahan yang SEARAH dengan kalimat pertama (この店は安い。それに、料理もおいしい = kedai ini murah, selain itu makanannya juga enak).',
      'Adds another point, reason, or trait in the SAME direction (positive + positive, or negative + negative) as the first sentence (この店は安い。それに、料理もおいしい).',
    ],
    guide: {
      pos: 'conjunction',
      collocations: [
        { ja: 'それに、値段[ねだん]も手頃[てごろ]だ', translation: ['selain itu, harganya juga terjangkau', 'besides, the price is reasonable too'] },
        { ja: 'それに、時間[じかん]もかからない', translation: ['lagi pula, tidak memakan banyak waktu', 'moreover, it does not take long'] },
      ],
      nuance: [
        {
          compareTerm: 'しかも',
          compareReading: 'しかも',
          diff: [
            'それに menambahkan poin sejajar secara netral (“selain itu…”), sedangkan しかも memberi penekanan lebih kuat/mengejutkan (“bahkan / terlebih lagi…”).',
            'それに neutrally adds a parallel point (“besides…”), whereas しかも adds stronger emphasis or surprise (“what is more / on top of that…”).',
          ],
        },
      ],
    },
    examples: [
      {
        context: ['Merekomendasikan apartemen', 'Recommending an apartment'],
        ja: 'このマンションは駅[えき]から近[ちか]いです。それに、すぐ近[ちか]くにスーパーもあってとても便利[べんり]ですよ。',
        translation: ['Apartemen ini dekat dari stasiun. Selain itu, ada supermarket tepat di dekatnya jadi sangat praktis.', 'This apartment is close to the station. Besides, there is a supermarket right nearby, so it is super convenient.'],
      },
      {
        context: ['Menolak ajakan keluar', 'Declining an outing'],
        ja: '今日[きょう]は風[かぜ]が強[つよ]いです。それに、夜[よる]から雨[あめ]も降[ふ]るらしいので、家[いえ]にいましょう。',
        translation: ['Hari ini anginnya kencang. Lagi pula katanya mulai malam hujan juga turun, jadi di rumah saja yuk.', 'It is windy today. Besides, it is supposed to rain tonight too, so let us stay home.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih pasangan kalimat yang TEPAT saat menggunakan それに.', 'Choose the sentence pair that uses それに PROPERLY.'],
        '〜。それに、〜。',
        [
          ['このパソコンは軽[かる]い。それに、バッテリーも長持[ながも]ちする。', 'このパソコンは軽[かる]い。それに、バッテリーも長持[ながも]ちする。'],
          ['このパソコンは軽[かる]い。それに、値段[ねだん]がとても高[たか]い。', 'このパソコンは軽[かる]い。それに、値段[ねだん]がとても高[たか]い。'],
          ['雨[あめ]が降[ふ]った。それに、試合[しあい]が中止[ちゅうし]になった。', '雨[あめ]が降[ふ]った。それに、試合[しあい]が中止[ちゅうし]になった。'],
          ['テストに落ちた。それに、とても悲[かな]しい。', 'テストに落ちた。それに、とても悲[かな]しい。'],
        ],
        0,
        [
          ['Benar! Dua nilai positif (ringan + baterai awet) sangat cocok disambung それに.', 'Correct! Two positive points (lightweight + long battery) pair naturally with それに.'],
          ['Positif (ringan) lalu negatif (mahal) harus memakai でも / しかし, bukan それに.', 'Positive then negative requires でも / しかし, not それに.'],
          ['Hubungan sebab-akibat memakai それで / だから.', 'Cause and effect uses それで / だから.'],
          ['Hubungan sebab-akibat memakai だから / それで.', 'Cause and effect uses だから / それで.'],
        ],
      ),
      bilingualQ(
        ['Anda memuji rekan kerja karena selain pekerjaannya cepat, ia juga selalu ramah. Lengkapi kalimatnya.', 'You praise a coworker: besides working fast, they are always kind. Complete the sentence.'],
        '佐藤[さとう]さんは仕事[しごと]がとても速[はや]いです。（　）、だれに対[たい]しても親切[しんせつ]です。',
        [
          ['それに', 'それに'],
          ['ところが', 'ところが'],
          ['それでも', 'それでも'],
          ['つまり', 'つまり'],
        ],
        0,
        [
          ['Tepat! それに menambahkan sifat positif kedua yang sejajar.', 'Spot on! それに adds a second parallel positive trait.'],
          ['ところが untuk kontras tak terduga.', 'ところが is for unexpected contrast.'],
          ['それでも berarti “meskipun begitu”.', 'それでも means “even so”.'],
          ['つまり berarti “singkatnya”.', 'つまり means “in short”.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V332',
    meaning: ['terlebih lagi; apalagi; bahkan ditambah pula', 'what is more; furthermore; on top of that'],
    usage: [
      'Menambahkan informasi yang memperkuat pernyataan sebelumnya dengan penekanan atau nada terkejut (“bukan cuma A, bahkan ditambah B pula!”: ここは景色がきれいだ。しかも入場無料だ).',
      'Adds a reinforcing detail with extra emphasis or surprise (“not only A, and on top of that B!”: ここは景色がきれいだ。しかも入場無料だ).',
    ],
    guide: {
      pos: 'conjunction',
      collocations: [
        { ja: 'しかも無料[むりょう]だ', translation: ['apalagi gratis pula!', 'and what is more, it is free!'] },
        { ja: 'しかも駅前[えきまえ]にある', translation: ['terlebih lagi lokasinya tepat di depan stasiun', 'and on top of that, it is right in front of the station'] },
      ],
    },
    examples: [
      {
        context: ['Ulasan kafe', 'Café review'],
        ja: 'あのカフェのコーヒーは本格的[ほんかくてき]でおいしい。しかも、一杯[いっぱい]三百円[さんびゃくえん]ととても安[やす]いんです。',
        translation: ['Kopi di kafe itu autentik dan enak. Terlebih lagi, harganya sangat murah hanya tiga ratus yen secangkir.', 'The coffee at that café is authentic and delicious. What is more, it is only 300 yen a cup.'],
      },
      {
        context: ['Cuaca buruk', 'Bad weather'],
        ja: '傘[かさ]を忘[わす]れた日[ひ]に限[かぎ]って雨[あめ]が降[ふ]り、しかも風[かぜ]まで強[つよ]くなってきました。',
        translation: ['Pas hari lupa bawa payung malah hujan, apalagi anginnya juga ikut kencang pula.', 'Of course it rains on the one day I forgot my umbrella, and on top of that the wind picked up too.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa perbedaan nuansa しかも dibanding それに?', 'How does しかも differ in nuance from それに?'],
        'しかも',
        [
          ['memberi penekanan tambahan yang lebih kuat atau mengejutkan (“apalagi / bahkan ditambah pula”)', 'adds a stronger or surprising reinforcing point (“what is more / on top of that”)'],
          ['menyatakan dua hal yang saling bertentangan', 'contrasts two opposing statements'],
          ['menyatakan sebab-akibat yang netral', 'indicates neutral cause and effect'],
          ['menyatakan pengganti dari sesuatu', 'indicates replacing one thing with another'],
        ],
        0,
        [
          ['Benar! しかも menambah bobot penekanan atau rasa kagum/heran atas poin kedua.', 'Correct! しかも boosts the emphasis or surprise on the added point.'],
          ['Kontras memakai しかし / ところが.', 'Contrast uses しかし / ところが.'],
          ['Sebab-akibat memakai それで / だから.', 'Cause and effect uses それで / だから.'],
          ['Pengganti memakai 代わりに.', 'Replacement uses 代わりに.'],
        ],
      ),
      bilingualQ(
        ['Kamus elektronik itu tidak hanya ringan, bahkan baterainya bisa bertahan hingga dua bulan! Lengkapi kalimatnya.', 'Not only is that e-dictionary lightweight—what is more, its battery lasts two months! Complete the sentence.'],
        'この辞書[じしょ]は収録[しゅうろく]語数[ごすう]が多[おお]い。（　）、音声[おんせい]発音[はつおん]機能[きのう]までついている。',
        [
          ['しかも', 'しかも'],
          ['ところが', 'ところが'],
          ['それでも', 'それでも'],
          ['代[か]わりに', '代[か]わりに'],
        ],
        0,
        [
          ['Tepat! しかも〜までついている menonjolkan fitur bonus yang impresif.', 'Spot on! しかも〜までついている spotlights an impressive extra feature.'],
          ['ところが untuk kontras tak terduga.', 'ところが is for unexpected reversal.'],
          ['それでも berarti “meskipun begitu”.', 'それでも means “even so”.'],
          ['代わりに berarti “sebagai gantinya”.', '代わりに means “instead of”.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V333',
    meaning: ['sebagai gantinya; alih-alih; mewakili', 'instead of; in place of; in exchange for'],
    usage: [
      'Pola kunci N4 dengan tiga nuansa utama: (1) pengganti peran/barang (父の代わりに = menggantikan ayah; コーヒーの代わりに紅茶), (2) imbal balik (料理を作る代わりに皿を洗う = sebagai ganti aku memasak, kamu cuci piring), dan (3) kompensasi plus-minus (駅から遠いが、代わりに家賃が安い).',
      'Key N4 expression with three uses: (1) substitution (父の代わりに = in place of dad), (2) exchange (料理を作る代わりに皿を洗う = wash dishes in return for cooking), and (3) trade-off (駅は遠いが、代わりに家賃が安い).',
    ],
    guide: {
      pos: 'expression',
      collocations: [
        { ja: '父[ちち]の代[か]わりに出席[しゅっせき]する', translation: ['hadir mewakili / menggantikan ayah', 'to attend in place of my father'] },
        { ja: 'その代[か]わりに', translation: ['sebagai gantinya / imbalannya', 'in return / instead'] },
      ],
      kanjiLinks: [{ character: '代', meaning: ['ganti; wakil', 'substitute; era'] }],
    },
    examples: [
      {
        context: ['Tukar peran di rumah', 'Splitting chores'],
        ja: '今日[きょう]は私[わたし]が夕飯[ゆうはん]を作[つく]る代[か]わりに、食後[しょくご]の食器[しょっき]洗[あら]いをお願[ねが]いしてもいい？',
        translation: ['Hari ini sebagai ganti aku memasak makan malam, boleh minta tolong cuci piring setelah makan?', 'In exchange for me cooking dinner today, could you wash the dishes after we eat?'],
      },
      {
        context: ['Memilih apartemen', 'Apartment trade-off'],
        ja: 'この部屋[へや]は築[ちく]年数[ねんすう]が古[ふる]いですが、その代[か]わりに家賃[やちん]がとても安[やす]いんです。',
        translation: ['Bangunan kamar ini memang sudah tua, tetapi sebagai gantinya uang sewanya sangat murah.', 'This apartment building is old, but to make up for it the rent is very cheap.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 代[か]わりに.', 'Choose the correct reading for 代[か]わりに.'],
        '代[か]わりに',
        [
          ['かわりに', 'かわりに'],
          ['だいに', 'だいに'],
          ['よわりに', 'よわりに'],
          ['たいわりに', 'たいわりに'],
        ],
        0,
        [
          ['Benar! 代わりに dibaca かわりに.', 'Correct! 代わりに is read かわりに.'],
          ['だい adalah bacaan on-yomi (seperti 電気代 = tagihan listrik).', 'だい is the on-yomi (as in 電気代).'],
          ['よ dipakai dalam kata seperti 時代 (じだい) atau bacaan kun lain.', 'Not よわりに.'],
          ['Bukan たいわりに.', 'Not たいわりに.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Karena kepala tim berhalangan, wakilnya menghadiri rapat mewakilinya. Lengkapi kalimatnya.', 'Because the team lead is unavailable, the deputy attends the meeting in their place. Complete the sentence.'],
        '体調[たいちょう]を崩[くず]した課長[かちょう]の（　）、私[わたし]が会議[かいぎ]に出席[しゅっせき]しました。',
        [
          ['代[か]わりに', '代[か]わりに'],
          ['おかげで', 'おかげで'],
          ['せいで', 'せいで'],
          ['つまり', 'つまり'],
        ],
        0,
        [
          ['Tepat! 課長の代わりに berarti menggantikan/mewakili kepala seksi.', 'Spot on! 課長の代わりに means in place of the section manager.'],
          ['おかげで berarti “berkat”.', 'おかげで means “thanks to”.'],
          ['せいで berarti “gara-gara”.', 'せいで means “because of (fault)”.'],
          ['つまり berarti “singkatnya”.', 'つまり means “in short”.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V334',
    meaning: ['misalnya; sebagai contoh', 'for example; for instance'],
    usage: [
      'Memperkenalkan satu atau beberapa contoh konkret untuk memperjelas pernyataan umum sebelumnya (例えば東京や大阪など = misalnya Tokyo dan Osaka). Sering berpasangan dengan 〜など atau 〜のような.',
      'Introduces concrete examples to illustrate a preceding general point (例えば東京や大阪など = such as Tokyo and Osaka). Often pairs with 〜など or 〜のような.',
    ],
    guide: {
      pos: 'adverb',
      collocations: [
        { ja: '例[たと]えば〜など', translation: ['misalnya 〜 dan sebagainya', 'for example 〜 and so on'] },
        { ja: '例[たと]えばどんなものですか', translation: ['misalnya seperti apa?', 'what kind of things, for instance?'] },
      ],
      kanjiLinks: [{ character: '例', meaning: ['contoh', 'example'] }],
    },
    examples: [
      {
        context: ['Kebiasaan sehat', 'Healthy habits'],
        ja: '毎日[まいにち]できる簡単[かんたん]な運動[うんどう]、例[たと]えば一駅[ひとえき]分[ぶん]歩[ある]くことなどを続[つづ]けています。',
        translation: ['Saya rutin melakukan olahraga ringan harian, misalnya berjalan kaki sejauh satu stasiun.', 'I keep up simple daily exercise, for example walking the distance of one train stop.'],
      },
      {
        context: ['Belajar kosakata', 'Studying vocabulary'],
        ja: '日本[にほん]には四季[しき]折々[おりおり]の行事[ぎょうじ]があります。例[たと]えば、春[はる]の花見[はなみ]や夏[なつ]の花火[はなび]大会[たいかい]です。',
        translation: ['Jepang memiliki berbagai acara musiman. Misalnya hanami di musim semi dan festival kembang api di musim panas.', 'Japan has seasonal events year-round—for example, cherry-blossom viewing in spring and fireworks festivals in summer.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 例[たと]えば.', 'Choose the correct reading for 例[たと]えば.'],
        '例[たと]えば',
        [
          ['たとえば', 'たとえば'],
          ['れいえば', 'れいえば'],
          ['たとえは', 'たとえは'],
          ['たどえば', 'たどえば'],
        ],
        0,
        [
          ['Benar! 例えば dibaca たとえば.', 'Correct! 例えば is read たとえば.'],
          ['れい adalah bacaan on-yomi (seperti 例文 れいぶん).', 'れい is the on-yomi (as in 例文).'],
          ['Akhiran syaratnya adalah ば (bersuara), bukan は.', 'The conditional ending is voiced ば, not は.'],
          ['Tidak memakai tenten pada と.', 'と stays unvoiced.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda menyebut contoh makanan khas Jepang seperti sushi dan tempura. Lengkapi kalimatnya.', 'You give concrete examples of Japanese dishes like sushi and tempura. Complete the sentence.'],
        '日本[にほん]の伝統的[でんとうてき]な料理[りょうり]には、（　）すしやてんぷらなどがあります。',
        [
          ['例[たと]えば', '例[たと]えば'],
          ['結局[けっきょく]', '結局[けっきょく]'],
          ['ところが', 'ところが'],
          ['つまり', 'つまり'],
        ],
        0,
        [
          ['Tepat! 例えば〜など memperkenalkan contoh konkret.', 'Spot on! 例えば〜など introduces concrete examples.'],
          ['結局 berarti “pada akhirnya”.', '結局 means “after all / in the end”.'],
          ['ところが menyatakan hasil tak terduga.', 'ところが introduces an unexpected contrast.'],
          ['つまり berarti “singkatnya / dengan kata lain”.', 'つまり means “in short”.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V335',
    meaning: ['khususnya; terutama', 'especially; particularly; in particular'],
    usage: [
      'Menyoroti satu hal yang paling menonjol di antara kelompok yang lebih luas (果物が好きで、特にりんごが好きだ = suka buah, terutama apel). Juga sering dipakai dalam kalimat negatif: 「特にありません」(tidak ada yang khusus).',
      'Singles out one standout item from a broader group (特にりんごが好きだ = especially like apples). Also common in negatives: 「特にありません」 (nothing in particular).',
    ],
    guide: {
      pos: 'adverb',
      collocations: [
        { ja: '特[とく]に気[き]をつける', translation: ['terutama berhati-hati', 'to be especially careful'] },
        { ja: '特[とく]に問題[もんだい]はありません', translation: ['tidak ada masalah khusus', 'there is no particular problem'] },
      ],
      kanjiLinks: [{ character: '特', meaning: ['khusus; istimewa', 'special'] }],
    },
    examples: [
      {
        context: ['Wisata ke Kyoto', 'Traveling to Kyoto'],
        ja: '京都[きょうと]は一年中[いちねんじゅう]美[うつく]しいですが、特[とく]に秋[あき]の紅葉[こうよう]の時期[じき]は格別[かくべつ]です。',
        translation: ['Kyoto indah sepanjang tahun, tetapi khususnya pada musim dedaunan gugur benar-benar istimewa.', 'Kyoto is beautiful year-round, and especially extraordinary during autumn foliage season.'],
      },
      {
        context: ['Di akhir rapat', 'End of a meeting'],
        ja: '私[わたし]の方[ほう]からは特[とく]に質問[しつもん]はありません。分[わ]かりやすいご説明[せつめい]をありがとうございました。',
        translation: ['Dari saya tidak ada pertanyaan khusus. Terima kasih atas penjelasannya yang mudah dipahami.', 'I have no particular questions on my end. Thank you for the clear explanation.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 特[とく]に.', 'Choose the correct reading for 特[とく]に.'],
        '特[とく]に',
        [
          ['とくに', 'とくに'],
          ['どくに', 'どくに'],
          ['とっくに', 'とっくに'],
          ['べつに', 'べつに'],
        ],
        0,
        [
          ['Benar! 特に dibaca とくに.', 'Correct! 特に is read とくに.'],
          ['特 dibaca とく tanpa tenten.', '特 is unvoiced とく.'],
          ['とっくに berarti “sudah sejak lama sekali” (kata berbeda!).', 'とっくに means “long ago / already” (different word!).'],
          ['べつに adalah 別に (“tidak terlalu / tidak juga”).', 'べつに is 別に (“not particularly”).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Semua mata pelajaran penting, tetapi di antara semuanya, bahasa Inggris paling perlu Anda latih. Lengkapi kalimatnya.', 'All subjects matter, and in particular you want to focus on speaking practice. Complete the sentence.'],
        '日本語[にほんご]の勉強[べんきょう]では、どの技能[ぎのう]も大切[たいせつ]ですが、（　）聴解[ちょうかい]に力[ちから]を入[い]れています。',
        [
          ['特[とく]に', '特[とく]に'],
          ['もちろん', 'もちろん'],
          ['結局[けっきょく]', '結局[けっきょく]'],
          ['ところが', 'ところが'],
        ],
        0,
        [
          ['Tepat! 特に menyoroti satu fokus utama di antara semua keterampilan.', 'Spot on! 特に singles out one priority skill from the group.'],
          ['もちろん berarti “tentu saja”.', 'もちろん means “of course”.'],
          ['結局 berarti “pada akhirnya”.', '結局 means “after all”.'],
          ['ところが berarti “namun ternyata”.', 'ところが means “however (unexpectedly)”.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V336',
    meaning: ['tentu saja; pastinya', 'of course; naturally; needless to say'],
    usage: [
      'Menegaskan sesuatu yang jelas dan wajar disetujui (もちろん行きますよ = tentu saja saya ikut!). Sangat sering muncul dalam pola「Aはもちろん、Bも」(“bukan hanya A, B juga”).',
      'Confirms something obvious or wholeheartedly agreed upon (もちろん行きますよ = of course I will go!). Frequently appears in 「Aはもちろん、Bも」 (“not only A, but B as well”).',
    ],
    guide: {
      pos: 'adverb',
      collocations: [
        { ja: 'もちろんです', translation: ['tentu saja!', 'of course!'] },
        { ja: '英語[えいご]はもちろん、日本語[にほんご]も話[はな]せる', translation: ['bahasa Inggris tentu saja bisa, bahasa Jepang pun fasih', 'speaks not only English, of course, but Japanese too'] },
      ],
      nuance: [
        {
          compareTerm: '当然',
          compareReading: 'とうぜん',
          diff: [
            'もちろん bernada ramah/positif untuk mengiyakan atau menekankan hal yang jelas (“tentu saja!”), sedangkan 当然[とうぜん] lebih keras/objektif (“sudah sewajarnya/seharusnya secara aturan atau logika”).',
            'もちろん is warm and everyday (“of course!”), whereas 当然[とうぜん] is firmer and more objective (“only natural / rightly expected by duty or logic”).',
          ],
        },
      ],
    },
    examples: [
      {
        context: ['Menerima ajakan', 'Accepting an invitation'],
        ja: '「来週[らいしゅう]の送別会[そうべつかい]、参加[さんか]してくれますか？」「もちろんです！ぜひ行[い]かせてください。」',
        translation: ['“Apakah kamu ikut pesta perpisahan minggu depan?” “Tentu saja! Saya pasti hadir.”', '“Will you join next week’s farewell party?” “Of course! I would love to come.”'],
      },
      {
        context: ['Keunggulan produk', 'Product strengths'],
        ja: 'この旅館[りょかん]は温泉[おんせん]はもちろん、地元[じもと]の食材[しょくざい]を使[つか]った料理[りょうり]も最高[さいこう]です。',
        translation: ['Penginapan ini bukan hanya pemandian air panasnya saja, masakan dari bahan lokalnya pun luar biasa.', 'Not only are the hot springs at this inn great, of course, but the cuisine using local ingredients is superb too.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa fungsi pola「Aはもちろん、Bも」?', 'What does the pattern 「Aはもちろん、Bも」 express?'],
        'Aはもちろん、Bも',
        [
          ['bukan hanya A (itu sudah pasti), melainkan B juga', 'not only A (needless to say), but also B'],
          ['hanya A saja, tidak termasuk B', 'only A, excluding B'],
          ['bukan A dan bukan pula B', 'neither A nor B'],
          ['sebagai ganti A, pilihlah B', 'instead of A, choose B'],
        ],
        0,
        [
          ['Benar! Pola ini menganggap A sudah jelas, lalu menambahkan B.', 'Correct! It treats A as a given and adds B on top.'],
          ['“Hanya A saja” memakai だけ.', '“Only A” uses だけ.'],
          ['“Bukan A maupun B” memakai AもBも〜ない.', '“Neither A nor B” uses AもBも〜ない.'],
          ['“Sebagai ganti A” memakai Aの代わりに.', '“Instead of A” uses Aの代わりに.'],
        ],
      ),
      bilingualQ(
        ['Rekan Anda meminta bantuan mengecek presentasinya dan Anda langsung menyanggupi dengan hangat. Lengkapi dialognya.', 'A colleague asks if you can review their slides, and you warmly agree. Complete the sentence.'],
        '「発表[はっぴょう]スライドを少[すこ]し見[み]てもらえますか？」「（　）いいですよ。今[いま]すぐ見[み]ましょうか。」',
        [
          ['もちろん', 'もちろん'],
          ['不十分[ふじゅうぶん]', '不十分[ふじゅうぶん]'],
          ['無駄[むだ]', '無駄[むだ]'],
          ['反面[はんめん]', '反面[はんめん]'],
        ],
        0,
        [
          ['Tepat! 「もちろんいいですよ」 berarti “tentu saja boleh!”.', 'Spot on! 「もちろんいいですよ」 means “of course, happy to!”.'],
          ['不十分 berarti tidak memadai.', '不十分 means insufficient.'],
          ['無駄 berarti sia-sia.', '無駄 means wasteful.'],
          ['反面 berarti sisi sebaliknya.', '反面 means on the flip side.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V337',
    meaning: ['wajar; sudah seharusnya; masuk akal sekali', 'natural; only right; to be expected'],
    usage: [
      'Menyatakan sesuatu yang memang sudah sepantasnya terjadi menurut akal sehat, etika, atau sebab-akibat (約束を守るのは当然だ = menepati janji itu sudah seharusnya, 当然の結果 = hasil yang wajar). Berfungsi sebagai kata sifat-な maupun adverbia.',
      'Expresses something rightly expected by common sense, ethics, or cause and effect (約束を守るのは当然だ = keeping promises is only right, 当然の結果 = a natural outcome). Works as na-adjective or adverb.',
    ],
    guide: {
      pos: 'na-adj',
      collocations: [
        { ja: '当然[とうぜん]の結果[けっか]', translation: ['hasil yang sudah sepantasnya/wajar', 'a natural / expected result'] },
        { ja: '約束[やくそく]を守[まも]るのは当然[とうぜん]だ', translation: ['menepati janji itu sudah seharusnya', 'keeping a promise is only right'] },
      ],
      kanjiLinks: [
        { character: '当', meaning: ['tepat; semestinya', 'hit; right'] },
        { character: '然', meaning: ['demikian', 'so; natural'] },
      ],
    },
    examples: [
      {
        context: ['Hasil kerja keras', 'Reward of hard work'],
        ja: 'あれだけ毎日[まいにち]遅[おそ]くまで練習[れんしゅう]したのだから、優勝[ゆうしょう]したのは当然[とうぜん]の結果[けっか]だと思[おも]います。',
        translation: ['Karena berlatih sampai larut setiap hari sebanyak itu, saya rasa menjadi juara adalah hasil yang sudah sepantasnya.', 'Having practiced until late every single day, winning the championship is an entirely natural outcome.'],
      },
      {
        context: ['Etika sosial', 'Social responsibility'],
        ja: '自分[じぶん]が出[だ]したごみを持[も]ち帰[かえ]るのは、マナーとして当然[とうぜん]のことです。',
        translation: ['Membawa pulang sampah yang kita hasilkan sendiri adalah hal yang sudah semestinya sebagai tata krama.', 'Taking home your own trash is simply a matter of basic courtesy.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 当然[とうぜん].', 'Choose the correct reading for 当然[とうぜん].'],
        '当然[とうぜん]',
        [
          ['とうぜん', 'とうぜん'],
          ['どうぜん', 'どうぜん'],
          ['とうせん', 'とうせん'],
          ['あてぜん', 'あてぜん'],
        ],
        0,
        [
          ['Benar! 当然 dibaca とうぜん.', 'Correct! 当然 is read とうぜん.'],
          ['どうぜん adalah 同然 (“sama saja seperti”).', 'どうぜん is 同然 (“virtually the same as”).'],
          ['とうせん adalah 当選 (terpilih/menang undian)! Hati-hati tenten pada ぜん.', 'とうせん is 当選 (winning an election/raffle)—watch the voicing!'],
          ['Memakai on-yomi とうぜん.', 'Uses on-yomi とうぜん.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Kalau begadang setiap malam, wajar sekali jika siang harinya mengantuk. Lengkapi kalimatnya.', 'If you stay up late every night, it is only natural to feel sleepy during the day. Complete the sentence.'],
        '毎日[まいにち]夜中[よなか]まで起[お]きていれば、昼間[ひるま]に眠[ねむ]くなるのは（　）です。',
        [
          ['当然[とうぜん]', '当然[とうぜん]'],
          ['不十分[ふじゅうぶん]', '不十分[ふじゅうぶん]'],
          ['工夫[くふう]', '工夫[くふう]'],
          ['関連[かんれん]', '関連[かんれん]'],
        ],
        0,
        [
          ['Tepat! 眠くなるのは当然です berarti “wajar sekali kalau jadi mengantuk”.', 'Spot on! 眠くなるのは当然です means “it is only natural to get sleepy”.'],
          ['不十分 berarti kurang memadai.', '不十分 means insufficient.'],
          ['工夫 berarti akal/siasat kreatif.', '工夫 means ingenuity.'],
          ['関連 berarti keterkaitan.', '関連 means relevance.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V338',
    meaning: ['kenyataannya; sebenarnya; secara nyata', 'in reality; actually; in practice'],
    usage: [
      'Membandingkan teori, bayangan, atau kabar dari orang lain dengan realitas langsung di lapangan (実際に行ってみる = mencoba pergi langsung, 実際には = pada kenyataannya).',
      'Contrasts theory, expectations, or hearsay with first-hand reality (実際に行ってみる = actually go see for oneself, 実際には = in reality).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '実際[じっさい]に見[み]てみる', translation: ['mencoba melihat langsung kenyataannya', 'to see it for oneself'] },
        { ja: '実際[じっさい]には違[ちが]う', translation: ['pada kenyataannya berbeda', 'in reality it is different'] },
      ],
      kanjiLinks: [
        { character: '実', meaning: ['nyata; buah', 'real; truth'] },
        { character: '際', meaning: ['batas; saat', 'edge; occasion'] },
      ],
    },
    examples: [
      {
        context: ['Mencoba tinggal di Jepang', 'Living in Japan'],
        ja: '日本[にほん]での生活[せいかつ]は大変[たいへん]だと聞[き]いていましたが、実際[じっさい]に住[す]んでみるととても快適[かいてき]でした。',
        translation: ['Saya dengar hidup di Jepang itu berat, tetapi saat benar-benar tinggal di sana ternyata sangat nyaman.', 'I had heard living in Japan was tough, but once I actually lived there it was very comfortable.'],
      },
      {
        context: ['Memeriksa ukuran barang', 'Checking product size'],
        ja: '写真[しゃしん]では大[おお]きく見[み]えましたが、実際[じっさい]のかばんは思[おも]ったよりコンパクトでした。',
        translation: ['Di foto tampak besar, tetapi tas aslinya ternyata lebih ringkas daripada perkiraan.', 'It looked big in the photo, but the actual bag was more compact than I expected.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 実際[じっさい].', 'Choose the correct reading for 実際[じっさい].'],
        '実際[じっさい]',
        [
          ['じっさい', 'じっさい'],
          ['じつさい', 'じつさい'],
          ['しっさい', 'しっさい'],
          ['じっざい', 'じっざい'],
        ],
        0,
        [
          ['Benar! 実(じつ) + 際(さい) berasimilasi menjadi じっさい.', 'Correct! 実(じつ) + 際(さい) assimilates to じっさい.'],
          ['つ berubah menjadi konsonan ganda っ.', 'つ becomes small っ.'],
          ['実 dibaca じ (bersuara), bukan し.', '実 is voiced じ, not し.'],
          ['際 tetap さい tanpa tenten.', '際 stays unvoiced さい.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Sebelum membeli sepatu online, Anda ingin mencobanya secara langsung di toko. Lengkapi kalimatnya.', 'Before buying shoes online, you want to actually try them on in the store. Complete the sentence.'],
        'サイズ感[かん]を確[たし]かめたいので、お店[みせ]で（　）に履[は]いてから買[か]おうと思[おも]います。',
        [
          ['実際[じっさい]', '実際[じっさい]'],
          ['結論[けつろん]', '結論[けつろん]'],
          ['可能性[かのうせい]', '可能性[かのうせい]'],
          ['背景[はいけい]', '背景[はいけい]'],
        ],
        0,
        [
          ['Tepat! 実際に履いてから berarti setelah benar-benar mencobanya langsung.', 'Spot on! 実際に履いてから means after actually trying them on in person.'],
          ['結論 berarti kesimpulan.', '結論 means conclusion.'],
          ['可能性 berarti kemungkinan.', '可能性 means possibility.'],
          ['背景 berarti latar belakang.', '背景 means background.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V339',
    meaning: ['cukup; memadai; melimpah', 'sufficient; enough; plenty'],
    usage: [
      'Menyatakan jumlah, waktu, istirahat, atau bukti yang sudah memenuhi kebutuhan sepenuhnya (十分な時間 = waktu yang cukup, 十分に休む = beristirahat secukupnya). Berfungsi sebagai kata sifat-な maupun adverbia; lawan kata dari 不十分.',
      'Indicates that an amount, time, rest, or evidence fully meets what is needed (十分な時間 = plenty of time, 十分に休む = rest enough). Works as na-adjective or adverb; antonym of 不十分.',
    ],
    guide: {
      pos: 'na-adj',
      collocations: [
        { ja: '十分[じゅうぶん]な時間[じかん]', translation: ['waktu yang cukup memadai', 'plenty of time'] },
        { ja: '十分[じゅうぶん]に気[き]をつける', translation: ['berhati-hati sepenuhnya', 'to take ample care'] },
      ],
      trap: {
        wrong: ['十分[じゅっぷん]な準備[じゅんび]をしました (salah baca!)', '十分[じゅっぷん]な準備[じゅんび]をしました (wrong reading!)'],
        right: ['十分[じゅうぶん]な準備[じゅんび]をしました', '十分[じゅうぶん]な準備[じゅんび]をしました'],
        note: [
          'Kanji 十分 punya DUA bacaan berbeda arti: じゅうぶん = cukup/memadai, sedangkan じゅっぷん = sepuluh menit!',
          'The kanji 十分 has TWO distinct readings: じゅうぶん = sufficient/enough, while じゅっぷん = ten minutes!',
        ],
      },
      kanjiLinks: [
        { character: '十', meaning: ['sepuluh; penuh', 'ten; full'] },
        { character: '分', meaning: ['bagian; kadar', 'portion; degree'] },
      ],
    },
    examples: [
      {
        context: ['Persiapan ujian', 'Exam prep'],
        ja: 'まだ試験[しけん]まで三か月[さんかげつ]あるので、今からでも十分[じゅうぶん]に間[ま]に合[あ]いますよ。',
        translation: ['Masih ada tiga bulan sampai ujian, jadi mulai dari sekarang pun masih sangat cukup waktunya.', 'There are still three months until the exam, so starting now is plenty of time.'],
      },
      {
        context: ['Pesan dokter', 'Doctor’s advice'],
        ja: '熱[ねつ]が下[さ]がっても、もう二日[ふつか]ほど十分[じゅうぶん]に睡眠[すいみん]をとってくださいね。',
        translation: ['Meskipun demamnya sudah turun, tolong tetap tidur yang cukup sekitar dua hari lagi ya.', 'Even after your fever drops, please get plenty of sleep for about two more days.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 十分[じゅうぶん] ketika berarti “cukup / memadai”.', 'Choose the correct reading for 十分[じゅうぶん] when it means “sufficient / enough”.'],
        '十分[じゅうぶん]な準備[じゅんび]',
        [
          ['じゅうぶん', 'じゅうぶん'],
          ['じゅっぷん', 'じゅっぷん'],
          ['じゅうふん', 'じゅうふん'],
          ['とおぶん', 'とおぶん'],
        ],
        0,
        [
          ['Benar! じゅうぶん berarti “cukup/memadai” (beda dengan じゅっぷん = 10 menit!).', 'Correct! じゅうぶん means “enough” (unlike じゅっぷん = 10 minutes!).'],
          ['じゅっぷん berarti “sepuluh menit”, bukan “cukup”.', 'じゅっぷん means “ten minutes”, not “enough”.'],
          ['分 memakai tenten ぶん pada じゅうぶん.', '分 is voiced ぶん in じゅうぶん.'],
          ['Memakai bacaan on-yomi じゅうぶん.', 'Uses on-yomi じゅうぶん.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Bekal air dan makanan untuk pendakian sudah disiapkan dengan memadai. Lengkapi kalimatnya.', 'Water and food supplies for the hike are prepared in ample quantity. Complete the sentence.'],
        '山登[やまのぼ]りの前[まえ]に、水[みず]と食料[しょくりょう]が（　）にあるか確認[かくにん]しました。',
        [
          ['十分[じゅうぶん]', '十分[じゅうぶん]'],
          ['不十分[ふじゅうぶん]', '不十分[ふじゅうぶん]'],
          ['無駄[むだ]', '無駄[むだ]'],
          ['反面[はんめん]', '反面[はんめん]'],
        ],
        0,
        [
          ['Tepat! 十分にある berarti tersedia dengan cukup memadai.', 'Spot on! 十分にある means there is plenty available.'],
          ['不十分 berarti kurang/tidak memadai.', '不十分 means insufficient.'],
          ['無駄 berarti sia-sia.', '無駄 means wasteful.'],
          ['反面 berarti sisi sebaliknya.', '反面 means on the other hand.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V340',
    meaning: ['tidak cukup; kurang memadai', 'insufficient; inadequate; lacking'],
    usage: [
      'Lawan kata 十分 (prefiks negasi 不 + 十分). Dipakai untuk menilai persiapan, penjelasan, data, atau latihan yang masih kurang dari standar yang diperlukan (準備が不十分だ = persiapannya belum memadai).',
      'Antonym of 十分 (negative prefix 不 + 十分). Evaluates preparation, explanations, or evidence as falling short of what is needed (準備が不十分だ = preparation is inadequate).',
    ],
    guide: {
      pos: 'na-adj',
      collocations: [
        { ja: '説明[せつめい]が不十分[ふじゅうぶん]だ', translation: ['penjelasannya kurang memadai', 'the explanation is inadequate'] },
        { ja: '準備[じゅんび]が不十分[ふじゅうぶん]なまま', translation: ['dengan persiapan yang belum memadai', 'while preparation is still insufficient'] },
      ],
      kanjiLinks: [
        { character: '不', meaning: ['tidak; bukan', 'non-; un-'] },
        { character: '十', meaning: ['penuh', 'full'] },
        { character: '分', meaning: ['kadar', 'degree'] },
      ],
    },
    examples: [
      {
        context: ['Evaluasi presentasi', 'Presentation review'],
        ja: '事前[じぜん]の調査[ちょうさ]が不十分[ふじゅうぶん]だったため、質疑[しつぎ]応答[おうとう]でうまく答[こた]えられませんでした。',
        translation: ['Karena riset awalnya kurang memadai, saya tidak bisa menjawab sesi tanya jawab dengan baik.', 'Because my preliminary research was inadequate, I could not answer well during Q&A.'],
      },
      {
        context: ['Keselamatan kerja', 'Workplace safety'],
        ja: '安全[あんぜん]確認[かくにん]が不十分[ふじゅうぶん]な状態[じょうたい]で作業[さぎょう]を始[はじ]めてはいけません。',
        translation: ['Tidak boleh memulai pekerjaan dalam kondisi pengecekan keselamatan yang belum memadai.', 'You must not begin work when safety checks are still insufficient.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 不十分[ふじゅうぶん].', 'Choose the correct reading for 不十分[ふじゅうぶん].'],
        '不十分[ふじゅうぶん]',
        [
          ['ふじゅうぶん', 'ふじゅうぶん'],
          ['ぶじゅうぶん', 'ぶじゅうぶん'],
          ['ふじゅっぷん', 'ふじゅっぷん'],
          ['ふじゅうふん', 'ふじゅうふん'],
        ],
        0,
        [
          ['Benar! 不十分 dibaca ふじゅうぶん.', 'Correct! 不十分 is read ふじゅうぶん.'],
          ['不 dibaca ふ di sini, bukan ぶ.', '不 is read ふ here, not ぶ.'],
          ['じゅっぷん untuk menit, bukan untuk “cukup”.', 'じゅっぷん is for minutes, not “sufficient”.'],
          ['分 memakai tenten ぶん.', '分 is voiced ぶん.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Laporan itu dikembalikan oleh dosen karena bukti pendukungnya masih kurang lengkap. Lengkapi kalimatnya.', 'The professor returned the report because its supporting data was still inadequate. Complete the sentence.'],
        'データによる根拠[こんきょ]がまだ（　）なので、もう少[すこ]し調[しら]べて書[か]き直[なお]してください。',
        [
          ['不十分[ふじゅうぶん]', '不十分[ふじゅうぶん]'],
          ['十分[じゅうぶん]', '十分[じゅうぶん]'],
          ['当然[とうぜん]', '当然[とうぜん]'],
          ['もちろん', 'もちろん'],
        ],
        0,
        [
          ['Tepat! 根拠が不十分なので cocok dengan perintah meneliti lagi dan menulis ulang.', 'Spot on! 根拠が不十分なので matches being asked to research more and rewrite.'],
          ['十分 berarti sudah cukup (kontradiksi dengan diminta menulis ulang).', '十分 means sufficient (contradicts rewriting).'],
          ['当然 berarti wajar/seharusnya.', '当然 means natural/expected.'],
          ['もちろん berarti tentu saja.', 'もちろん means of course.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V341',
    meaning: ['sia-sia; boros; mubazir', 'waste; futile; useless'],
    usage: [
      'Menyatakan pemborosan waktu, uang, tenaga, atau makanan—atau usaha yang tidak membuahkan hasil (時間の無駄 = buang-buang waktu, 無駄にする = menyia-nyiakan, 無駄遣い = boros belanja). Berfungsi sebagai kata benda dan kata sifat-な.',
      'Describes wasting time, money, food, or effort—or something futile (時間の無駄 = waste of time, 無駄にする = let go to waste, 無駄遣い = wasteful spending). Noun and na-adjective.',
    ],
    guide: {
      pos: 'na-adj',
      collocations: [
        { ja: '時間[じかん]の無駄[むだ]', translation: ['buang-buang waktu', 'a waste of time'] },
        { ja: '努力[どりょく]を無駄[むだ]にしない', translation: ['tidak menyia-nyiakan usaha', 'not to let one’s effort go to waste'] },
      ],
      kanjiLinks: [
        { character: '無', meaning: ['tanpa; tiada', 'nothing; without'] },
        { character: '駄', meaning: ['tak berguna', 'trivial; packhorse'] },
      ],
    },
    examples: [
      {
        context: ['Mengatur keuangan', 'Budgeting'],
        ja: '毎月[まいつき]家計簿[かけいぼ]をつけ始[はじ]めてから、無駄[むだ]な買[か]い物[もの]がぐっと減[へ]りました。',
        translation: ['Sejak mulai mencatat anggaran rumah tangga tiap bulan, belanja yang mubazir berkurang drastis.', 'Since I started keeping a monthly budget log, wasteful shopping has dropped sharply.'],
      },
      {
        context: ['Menghargai perjuangan', 'Valuing effort'],
        ja: 'せっかくこれまで頑張[がんば]ったのだから、その努力[どりょく]を無駄[むだ]にしたくないです。',
        translation: ['Mumpung sudah berjuang keras sejauh ini, saya tidak ingin menyia-nyiakan usaha tersebut.', 'Having worked so hard up to this point, I do not want to let that effort go to waste.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 無駄[むだ].', 'Choose the correct reading for 無駄[むだ].'],
        '無駄[むだ]',
        [
          ['むだ', 'むだ'],
          ['ぶだ', 'ぶだ'],
          ['むた', 'むた'],
          ['ないだ', 'ないだ'],
        ],
        0,
        [
          ['Benar! 無駄 dibaca むだ.', 'Correct! 無駄 is read むだ.'],
          ['無 dibaca む di sini, bukan ぶ.', '無 is read む here, not ぶ.'],
          ['駄 dibaca だ (bersuara), bukan た.', '駄 is voiced だ, not た.'],
          ['Memakai on-yomi むだ.', 'Uses on-yomi むだ.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda selalu mematikan lampu ruangan kosong agar listrik tidak terbuang percuma. Lengkapi kalimatnya.', 'You always turn off lights in empty rooms so electricity is not wasted. Complete the sentence.'],
        '電気[でんき]を（　）にしないように、使[つか]っていない部屋[へや]の明[あ]かりはこまめに消[け]しています。',
        [
          ['無駄[むだ]', '無駄[むだ]'],
          ['十分[じゅうぶん]', '十分[じゅうぶん]'],
          ['当然[とうぜん]', '当然[とうぜん]'],
          ['実際[じっさい]', '実際[じっさい]'],
        ],
        0,
        [
          ['Tepat! 電気を無駄にしない berarti tidak memboroskan/menyia-nyiakan listrik.', 'Spot on! 電気を無駄にしない means not letting electricity go to waste.'],
          ['十分 berarti cukup.', '十分 means sufficient.'],
          ['当然 berarti wajar/seharusnya.', '当然 means natural/expected.'],
          ['実際 berarti kenyataannya.', '実際 means in reality.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V342',
    meaning: ['akhirnya; pada akhirnya; ujung-ujungnya', 'after all; in the end; ultimately'],
    usage: [
      'Menyatakan hasil akhir setelah berbagai pertimbangan, perdebatan, atau proses berliku (いろいろ迷ったが、結局一番安いのを買った = sempat bingung macam-macam, tapi ujung-ujungnya beli yang termurah).',
      'States the ultimate outcome after deliberation, twists, or hesitation (いろいろ迷ったが、結局一番安いのを買った = hesitated a lot, yet bought the cheapest one in the end).',
    ],
    guide: {
      pos: 'adverb',
      collocations: [
        { ja: '結局[けっきょく]、買[か]わなかった', translation: ['ujung-ujungnya tidak jadi beli', 'in the end, I did not buy it'] },
        { ja: '結局[けっきょく]のところ', translation: ['pada akhirnya / intinya', 'at the end of the day / ultimately'] },
      ],
      kanjiLinks: [
        { character: '結', meaning: ['ikat; simpul', 'tie; conclude'] },
        { character: '局', meaning: ['tahap akhir; biro', 'stage; bureau'] },
      ],
    },
    examples: [
      {
        context: ['Memilih baju', 'Shopping decision'],
        ja: '三時間[さんじかん]もショッピングモールを歩[ある]き回[まわ]ったのに、結局[けっきょく]何[なに]も買[か]わずに帰[かえ]りました。',
        translation: ['Sudah keliling mal tiga jam, tetapi ujung-ujungnya pulang tanpa membeli apa-apa.', 'I walked around the mall for three hours, yet in the end went home without buying anything.'],
      },
      {
        context: ['Rapat panjang', 'Long meeting'],
        ja: '二時間[にじかん]かけて議論[ぎろん]しましたが、結局[けっきょく]最初[さいしょ]の案[あん]がいちばん良[よ]いことになりました。',
        translation: ['Kami berdiskusi selama dua jam, namun pada akhirnya disepakati usulan pertama yang terbaik.', 'We debated for two hours, and ultimately decided the original proposal was best.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 結局[けっきょく].', 'Choose the correct reading for 結局[けっきょく].'],
        '結局[けっきょく]',
        [
          ['けっきょく', 'けっきょく'],
          ['けつきょく', 'けつきょく'],
          ['けっきょうく', 'けっきょうく'],
          ['げっきょく', 'げっきょく'],
        ],
        0,
        [
          ['Benar! 結(けつ) + 局(きょく) berasimilasi menjadi けっきょく.', 'Correct! 結(けつ) + 局(きょく) assimilates to けっきょく.'],
          ['つ berubah menjadi konsonan ganda っ.', 'つ becomes small っ.'],
          ['局 dibaca きょく (vokal pendek きょ).', '局 has a short vowel きょく.'],
          ['結 dibaca け tanpa tenten.', '結 is unvoiced け.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Sempat ragu memilih antara pantai atau gunung, akhirnya seluruh keluarga sepakat pergi ke pemandian air panas. Lengkapi kalimatnya.', 'After wavering between the beach and mountains, the family ultimately agreed on hot springs. Complete the sentence.'],
        '海[うみ]と山[やま]のどちらへ行[い]くか迷[まよ]いましたが、（　）温泉[おんせん]に決[き]まりました。',
        [
          ['結局[けっきょく]', '結局[けっきょく]'],
          ['特[とく]に', '特[とく]に'],
          ['例[たと]えば', '例[たと]えば'],
          ['もちろん', 'もちろん'],
        ],
        0,
        [
          ['Tepat! 迷いましたが、結局〜に決まりました adalah pasangan alami “sempat ragu, ujung-ujungnya diputuskan...”.', 'Spot on! 迷いましたが、結局〜に決まりました naturally expresses resolving hesitation into a final choice.'],
          ['特に berarti “khususnya”.', '特に means “especially”.'],
          ['例えば berarti “misalnya”.', '例えば means “for example”.'],
          ['もちろん berarti “tentu saja”.', 'もちろん means “of course”.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V343',
    meaning: ['di sisi lain; sementara itu', 'on the other hand; meanwhile; one side'],
    usage: [
      'Membandingkan dua hal, kelompok, atau tren yang berbeda secara seimbang (都会は便利な一方、自然が少ない = sementara kota praktis, di sisi lain alamnya sedikit; 一方で = di sisi lain). Sering muncul di bacaan dokkai N4–N3.',
      'Balances two contrasting topics, groups, or trends (都会は便利な一方、自然が少ない = while cities are convenient, on the other hand they lack nature). Common in N4–N3 reading passages.',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: '一方[いっぽう]で', translation: ['di sisi lain / sementara itu', 'on the other hand / meanwhile'] },
        { ja: '便利[べんり]な一方[いっぽう]で', translation: ['sementara praktis, di sisi lain...', 'while convenient, on the other hand...'] },
      ],
      nuance: [
        {
          compareTerm: '反面',
          compareReading: 'はんめん',
          diff: [
            '一方[いっぽう] bisa membandingkan dua subjek terpisah (A meningkat, sedangkan B menurun) maupun dua sisi satu hal; 反面[はんめん] khusus menyoroti DUA SISI KONTRAS (plus-minus) dari SATU hal yang sama.',
            '一方[いっぽう] can compare two separate subjects (A rises while B falls) or two aspects; 反面[はんめん] specifically highlights TWO OPPOSING SIDES (pro vs. con) of ONE single thing.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '一', meaning: ['satu', 'one'] },
        { character: '方', meaning: ['arah; pihak', 'side; direction'] },
      ],
    },
    examples: [
      {
        context: ['Tren kerja jarak jauh', 'Remote work trend'],
        ja: '在宅[ざいたく]勤務[きんむ]は通勤[つうきん]時間[じかん]が省[はぶ]ける一方[いっぽう]で、運動[うんどう]不足[ぶそく]になりやすいという声[こえ]もあります。',
        translation: ['Kerja dari rumah menghemat waktu perjalanan, sementara di sisi lain ada keluhan mudah kurang bergerak.', 'While remote work saves commuting time, on the other hand some say it easily leads to lack of exercise.'],
      },
      {
        context: ['Membandingkan dua musim', 'Comparing seasons'],
        ja: '兄[あに]はスポーツが得意[とくい]です。一方[いっぽう]、弟[おとうと]は音楽[おんがく]や絵画[かいが]などの芸術[げいじゅつ]が好[す]きです。',
        translation: ['Kakak laki-laki jago olahraga. Di sisi lain, adik laki-laki menyukai seni seperti musik dan lukisan.', 'My older brother excels at sports. On the other hand, my younger brother loves arts like music and painting.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 一方[いっぽう].', 'Choose the correct reading for 一方[いっぽう].'],
        '一方[いっぽう]',
        [
          ['いっぽう', 'いっぽう'],
          ['いちほう', 'いちほう'],
          ['いっほう', 'いっほう'],
          ['ひとかた', 'ひとかた'],
        ],
        0,
        [
          ['Benar! 一(いち) + 方(ほう) berasimilasi menjadi いっぽう.', 'Correct! 一(いち) + 方(ほう) assimilates to いっぽう.'],
          ['ち berubah menjadi っ dan ほう menjadi ぽう.', 'ち becomes っ and ほう becomes ぽう.'],
          ['方 memakai handakuten ぽう setelah っ.', '方 takes handakuten ぽう after っ.'],
          ['Memakai bacaan on-yomi いっぽう.', 'Uses on-yomi いっぽう.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Artikel berita membandingkan peningkatan belanja daring di satu sisi dan penurunan toko fisik di sisi lain. Lengkapi kalimatnya.', 'A news article contrasts growing online sales with declining physical stores. Complete the sentence.'],
        'ネット通販[つうはん]の利用[りよう]が急増[きゅうぞう]している（　）で、実店舗[じってんぽ]の売[う]り上[あ]げは減少[げんしょう]傾向[けいこう]にあります。',
        [
          ['一方[いっぽう]', '一方[いっぽう]'],
          ['結論[けつろん]', '結論[けつろん]'],
          ['成果[せいか]', '成果[せいか]'],
          ['事情[じじょう]', '事情[じじょう]'],
        ],
        0,
        [
          ['Tepat! 〜している一方で menyandingkan dua tren berbeda secara seimbang.', 'Spot on! 〜している一方で contrasts two parallel trends smoothly.'],
          ['結論 berarti kesimpulan.', '結論 means conclusion.'],
          ['成果 berarti capaian hasil.', '成果 means achievement.'],
          ['事情 berarti keadaan/alasan situasi.', '事情 means circumstances.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V344',
    meaning: ['sisi sebaliknya; kebalikannya (plus-minus satu hal)', 'the other side; flip side; contrasting aspect'],
    usage: [
      'Khusus menyoroti sisi kebalikan (kelebihan vs kekurangan) dari SATU objek atau situasi yang sama (スマホは便利な反面、依存しやすい = ponsel pintar praktis, namun di sisi sebaliknya mudah membuat kecanduan).',
      'Specifically contrasts two opposing sides (pro vs. con) of the SAME thing or situation (スマホは便利な反面、依存しやすい = smartphones are convenient, yet on the flip side addictive).',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: '便利[べんり]な反面[はんめん]', translation: ['di balik kepraktisannya / di sisi sebaliknya', 'while convenient, on the flip side'] },
        { ja: 'その反面[はんめん]', translation: ['namun di sisi kebalikannya', 'on the other hand / conversely'] },
      ],
      kanjiLinks: [
        { character: '反', meaning: ['balik; lawan', 'anti-; opposite'] },
        { character: '面', meaning: ['sisi; permukaan', 'side; face'] },
      ],
    },
    examples: [
      {
        context: ['Kehidupan mandiri', 'Living alone'],
        ja: '一人暮[ひとりぐ]らしは自由[じゆう]な反面[はんめん]、家事[かじ]をすべて自分[じぶん]でしなければならない大変[たいへん]さもあります。',
        translation: ['Tinggal sendiri memang bebas, tetapi di sisi sebaliknya ada repotnya harus mengurus semua pekerjaan rumah sendiri.', 'Living alone offers freedom, yet on the flip side comes with the hassle of doing all the chores yourself.'],
      },
      {
        context: ['Teknologi AI', 'Technology pros & cons'],
        ja: '新[あたら]しい技術[ぎじゅつ]は仕事[しごと]を効率化[こうりつか]してくれる。その反面[はんめん]、情報[じょうほう]管理[かんり]には細心[さいしん]の注意[ちゅうい]が必要[ひつよう]だ。',
        translation: ['Teknologi baru mengefisienkan pekerjaan. Namun di sisi kebalikannya, pengelolaan data menuntut kehati-hatian ekstra.', 'New technology streamlines work. On the flip side, data management requires utmost caution.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 反面[はんめん].', 'Choose the correct reading for 反面[はんめん].'],
        '反面[はんめん]',
        [
          ['はんめん', 'はんめん'],
          ['ばんめん', 'ばんめん'],
          ['はんおもて', 'はんおもて'],
          ['へんめん', 'へんめん'],
        ],
        0,
        [
          ['Benar! 反面 dibaca はんめん.', 'Correct! 反面 is read はんめん.'],
          ['ばんめん adalah 盤面 (papan permainan shogi/go).', 'ばんめん is 盤面 (game board).'],
          ['Memakai on-yomi めん, bukan おもて.', 'Uses on-yomi めん, not おもて.'],
          ['反 dibaca はん, bukan へん.', '反 is read はん, not へん.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Tinggal dekat pusat kota sangat mudah aksesnya, tetapi di sisi kebalikannya biaya sewanya tinggi. Lengkapi kalimatnya.', 'Living downtown is easy to access, yet on the flip side the rent is high. Complete the sentence.'],
        '都心[としん]に住[す]むのは交通[こうつう]が便利[べんり]な（　）、家賃[やちん]や物価[ぶっか]が高[たか]いというデメリットもあります。',
        [
          ['反面[はんめん]', '反面[はんめん]'],
          ['おかげ', 'おかげ'],
          ['関係[かんけい]', '関係[かんけい]'],
          ['可能性[かのうせい]', '可能性[かのうせい]'],
        ],
        0,
        [
          ['Tepat! 便利な反面 mempertentangkan plus dan minus dari satu hal yang sama (tinggal di pusat kota).', 'Spot on! 便利な反面 contrasts the pro and con of the exact same subject (living downtown).'],
          ['おかげ untuk ucapan syukur.', 'おかげ expresses gratitude.'],
          ['関係 berarti hubungan.', '関係 means relationship.'],
          ['可能性 berarti kemungkinan.', '可能性 means possibility.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V345',
    meaning: ['kesimpulan; keputusan akhir', 'conclusion; final verdict'],
    usage: [
      'Menyatakan hasil akhir pemikiran, penelitian, esai, atau diskusi rapat (結論を出す = mengambil kesimpulan, 結論から言うと = kalau langsung ke intinya/kesimpulannya).',
      'Expresses the final outcome of reasoning, research, an essay, or a meeting (結論を出す = reach a conclusion, 結論から言うと = to start with the bottom line).',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: '結論[けつろん]を出[だ]す', translation: ['menarik/memutuskan kesimpulan', 'to reach a conclusion'] },
        { ja: '結論[けつろん]から言[い]うと', translation: ['kalau langsung ke kesimpulannya', 'to cut straight to the conclusion'] },
      ],
      kanjiLinks: [
        { character: '結', meaning: ['simpul; akhir', 'conclude; tie'] },
        { character: '論', meaning: ['argumen; bahasan', 'argument; theory'] },
      ],
    },
    examples: [
      {
        context: ['Presentasi bisnis', 'Business presentation'],
        ja: '結論[けつろん]から申[もう]し上[あ]げますと、今年度[こんねんど]の売上[うりあげ]目標[もくひょう]は無事[ぶじ]に達成[たっせい]できました。',
        translation: ['Langsung ke kesimpulannya, target penjualan tahun fiskal ini berhasil kita capai dengan baik.', 'To start with the conclusion, we successfully achieved this fiscal year’s sales target.'],
      },
      {
        context: ['Diskusi tim', 'Team discussion'],
        ja: 'まだ全員[ぜんいん]の意見[いけん]がそろっていないので、今日[きょう]中[じゅう]に結論[けつろん]を出[だ]すのは難[むずか]しそうです。',
        translation: ['Karena pendapat semua orang belum sepakat, sepertinya sulit mengambil kesimpulan hari ini juga.', 'Since not everyone agrees yet, reaching a conclusion today looks difficult.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 結論[けつろん].', 'Choose the correct reading for 結論[けつろん].'],
        '結論[けつろん]',
        [
          ['けつろん', 'けつろん'],
          ['けっろん', 'けっろん'],
          ['げつろん', 'げつろん'],
          ['ゆいろん', 'ゆいろん'],
        ],
        0,
        [
          ['Benar! 結論 dibaca けつろん (tidak memakai っ sebelum ら-baris).', 'Correct! 結論 is read けつろん (no small っ before r-sounds).'],
          ['つ tetap penuh けつ sebelum ろん.', 'つ stays full before ろん.'],
          ['結 dibaca けつ tanpa tenten.', '結 is unvoiced けつ.'],
          ['Memakai on-yomi けつろん.', 'Uses on-yomi けつろん.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Setelah mempertimbangkan pro dan kontra, panitia akhirnya sampai pada keputusan akhir. Lengkapi kalimatnya.', 'After weighing pros and cons, the committee finally reaches a conclusion. Complete the sentence.'],
        '長時間[ちょうじかん]話[はな]し合[あ]った末[すえ]、イベントを秋[あき]に延期[えんき]するという（　）に達[たっ]しました。',
        [
          ['結論[けつろん]', '結論[けつろん]'],
          ['背景[はいけい]', '背景[はいけい]'],
          ['工夫[くふう]', '工夫[くふう]'],
          ['影響[えいきょう]', '影響[えいきょう]'],
        ],
        0,
        [
          ['Tepat! 結論に達する berarti mencapai kesimpulan akhir.', 'Spot on! 結論に達する means to arrive at a conclusion.'],
          ['背景 berarti latar belakang.', '背景 means background.'],
          ['工夫 berarti siasat kreatif.', '工夫 means ingenuity.'],
          ['影響 berarti pengaruh.', '影響 means influence.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V346',
    meaning: ['latar belakang (sejarah/masalah/foto)', 'background; backdrop; underlying context'],
    usage: [
      'Memiliki dua pemakaian utama: (1) latar belakang visual pada foto/gambar/panggilan video (背景をぼかす = memburamkan latar belakang), dan (2) latar belakang historis/sosial di balik suatu fenomena (事件の背景 = latar belakang peristiwa).',
      'Has two main uses: (1) visual backdrop in photos or video calls (背景をぼかす = blur the background), and (2) historical/social context behind a trend or event (歴史的背景 = historical background).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '歴史的[れきしてき]な背景[はいけい]', translation: ['latar belakang sejarah', 'historical background'] },
        { ja: '富士山[ふじさん]を背景[はいけい]に写真[しゃしん]を撮[と]る', translation: ['berfoto berlatar Gunung Fuji', 'to take a photo with Mt. Fuji in the background'] },
      ],
      kanjiLinks: [
        { character: '背', meaning: ['punggung; belakang', 'back'] },
        { character: '景', meaning: ['pemandangan', 'scenery; view'] },
      ],
    },
    examples: [
      {
        context: ['Rapat daring', 'Video meeting'],
        ja: 'オンライン会議[かいぎ]のときは、部屋[へや]が見[み]えないように画面[がめん]の背景[はいけい]をぼかしています。',
        translation: ['Saat rapat daring, saya memburamkan latar belakang layar supaya kamar tidak terlihat.', 'During online meetings, I blur my screen background so my room is not visible.'],
      },
      {
        context: ['Artikel berita', 'News analysis'],
        ja: 'その法律[ほうりつ]が改正[かいせい]された背景[はいけい]には、少子[しょうし]高齢化[こうれいか]の進[すす]みがあります。',
        translation: ['Di balik latar belakang revisi undang-undang itu, terdapat laju penuaan penduduk dan rendahnya angka kelahiran.', 'Behind the revision of that law lies the accelerating aging population and declining birthrate.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 背景[はいけい].', 'Choose the correct reading for 背景[はいけい].'],
        '背景[はいけい]',
        [
          ['はいけい', 'はいけい'],
          ['せけい', 'せけい'],
          ['はいげい', 'はいげい'],
          ['ばいけい', 'ばいけい'],
        ],
        0,
        [
          ['Benar! 背景 dibaca はいけい.', 'Correct! 背景 is read はいけい.'],
          ['せ adalah bacaan kun (seperti 背中 せなか = punggung).', 'せ is the kun reading (as in 背中).'],
          ['景 dibaca けい tanpa tenten.', '景 is unvoiced けい.'],
          ['背 dibaca はい tanpa tenten.', '背 is unvoiced はい.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Wisatawan berfoto dengan latar belakang deretan pohon sakura yang mekar penuh. Lengkapi kalimatnya.', 'Tourists take photos with blooming cherry trees as the backdrop. Complete the sentence.'],
        '満開[まんかい]の桜[さくら]を（　）にして、家族[かぞく]みんなで記念[きねん]写真[しゃしん]を撮[と]りました。',
        [
          ['背景[はいけい]', '背景[はいけい]'],
          ['結論[けつろん]', '結論[けつろん]'],
          ['効果[こうか]', '効果[こうか]'],
          ['努力[どりょく]', '努力[どりょく]'],
        ],
        0,
        [
          ['Tepat! 桜を背景にして berarti menjadikan sakura sebagai latar belakang foto.', 'Spot on! 桜を背景にして means using the cherry blossoms as the backdrop.'],
          ['結論 berarti kesimpulan.', '結論 means conclusion.'],
          ['効果 berarti khasiat/efektivitas.', '効果 means effectiveness.'],
          ['努力 berarti usaha keras.', '努力 means effort.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V347',
    meaning: ['hubungan; kaitan; relasi', 'relationship; connection; relation'],
    usage: [
      'Menyatakan relasi antarmanusia maupun kaitan antara dua hal (人間関係 = hubungan antarmanusia, 関係がある = ada kaitannya, 関係ない = tidak ada hubungannya). Kata inti sehari-hari maupun bisnis.',
      'Covers both human relationships and logical connections between things (人間関係 = interpersonal relationships, 関係がある = be related, 関係ない = unrelated).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '人間[にんげん]関係[かんけい]', translation: ['hubungan antarmanusia', 'interpersonal relationships'] },
        { ja: '年齢[ねんれい]に関係[かんけい]なく', translation: ['tanpa memandang usia', 'regardless of age'] },
      ],
      nuance: [
        {
          compareTerm: '関連',
          compareReading: 'かんれん',
          diff: [
            '関係[かんけい] sangat luas (relasi orang, keluarga, bisnis, maupun kaitan umum), sedangkan 関連[かんれん] lebih formal/analitis untuk keterkaitan topik, dokumen, video, atau fenomena (関連記事, 関連動画).',
            '関係[かんけい] broadly covers personal relationships and general ties, whereas 関連[かんれん] is more formal/analytical for topical links, documents, or data (関連記事 = related articles).',
          ],
        },
      ],
      kanjiLinks: [
        { character: '関', meaning: ['terkait; gerbang', 'connect; barrier'] },
        { character: '係', meaning: ['kaitan; petugas', 'connection; person in charge'] },
      ],
    },
    examples: [
      {
        context: ['Lingkungan kerja', 'Workplace atmosphere'],
        ja: 'この職場[しょくば]は人間[にんげん]関係[かんけい]がとても良好[りょうこう]なので、毎日[まいにち]気持[きも]ちよく働[はたら]けます。',
        translation: ['Hubungan antarmanusia di tempat kerja ini sangat baik, sehingga saya bisa bekerja dengan nyaman setiap hari.', 'Interpersonal relationships at this workplace are great, so I can work comfortably every day.'],
      },
      {
        context: ['Syarat pendaftaran terbuka', 'Open eligibility'],
        ja: 'このボランティア活動[かつどう]は、経験[けいけん]の有無[うむ]に関係[かんけい]なくどなたでも参加[さんか]できます。',
        translation: ['Kegiatan sukarelawan ini boleh diikuti siapa saja tanpa memandang ada tidaknya pengalaman.', 'Anyone can join this volunteer activity regardless of whether they have prior experience.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 関係[かんけい].', 'Choose the correct reading for 関係[かんけい].'],
        '関係[かんけい]',
        [
          ['かんけい', 'かんけい'],
          ['かんげい', 'かんげい'],
          ['せきけい', 'せきけい'],
          ['かんがかり', 'かんがかり'],
        ],
        0,
        [
          ['Benar! 関係 dibaca かんけい (tanpa tenten pada けい!).', 'Correct! 関係 is read かんけい (unvoiced けい!).'],
          ['かんげい adalah 歓迎 (penyambutan)! Hati-hati tertukar.', 'かんげい is 歓迎 (welcome)—watch the voicing!'],
          ['Memakai on-yomi かんけい.', 'Uses on-yomi かんけい.'],
          ['かかり adalah bacaan kun dari 係.', 'かかり is the kun reading of 係.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Acara olahraga warga terbuka bagi siapa saja tanpa membedakan usia maupun jenis kelamin. Lengkapi kalimatnya.', 'The community sports event is open to everyone regardless of age. Complete the sentence.'],
        'この地域[ちいき]マラソンは、年齢[ねんれい]や国籍[こくせき]に（　）なく参加[さんか]できます。',
        [
          ['関係[かんけい]', '関係[かんけい]'],
          ['工夫[くふう]', '工夫[くふう]'],
          ['無駄[むだ]', '無駄[むだ]'],
          ['成果[せいか]', '成果[せいか]'],
        ],
        0,
        [
          ['Tepat! 〜に関係なく berarti “tanpa memandang / terlepas dari 〜”.', 'Spot on! 〜に関係なく means “regardless of 〜”.'],
          ['工夫 berarti siasat kreatif.', '工夫 means ingenuity.'],
          ['無駄 berarti sia-sia.', '無駄 means waste.'],
          ['成果 berarti hasil capaian.', '成果 means achievement.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V348',
    meaning: ['keterkaitan; relevansi; berhubungan erat', 'relevance; correlation; relatedness'],
    usage: [
      'Menyatakan keterkaitan tematik, data, atau kejadian secara formal/tertulis (関連する資料 = dokumen terkait, 関連性が高い = korelasinya tinggi, 関連記事 = artikel terkait). Dapat menjadi verba する.',
      'Formal/analytical term for thematic links, correlated phenomena, or linked resources (関連資料 = related materials, 関連記事 = related articles). Works as a する verb.',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: '関連[かんれん]する資料[しりょう]', translation: ['dokumen yang berkaitan', 'related documents'] },
        { ja: '関連[かんれん]記事[きじ]を読[よ]む', translation: ['membaca artikel terkait', 'to read related articles'] },
      ],
      kanjiLinks: [
        { character: '関', meaning: ['terkait', 'connect'] },
        { character: '連', meaning: ['rangkai; sambung', 'link; string together'] },
      ],
    },
    examples: [
      {
        context: ['Menyiapkan rapat', 'Preparing for a meeting'],
        ja: '明日[あした]の議題[ぎだい]に関連[かんれん]する資料[しりょう]を、共有[きょうゆう]フォルダにまとめておきました。',
        translation: ['Saya sudah menghimpun dokumen-dokumen yang terkait dengan agenda besok di folder bersama.', 'I compiled the documents related to tomorrow’s agenda in the shared folder.'],
      },
      {
        context: ['Penelitian medis', 'Health research'],
        ja: '食生活[しょくせいかつ]と睡眠[すいみん]の質[しつ]には深[ふか]い関連[かんれん]があることが分[わ]かってきました。',
        translation: ['Kian terbukti bahwa pola makan dan kualitas tidur memiliki keterkaitan yang erat.', 'It has become clear that diet and sleep quality are closely connected.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 関連[かんれん].', 'Choose the correct reading for 関連[かんれん].'],
        '関連[かんれん]',
        [
          ['かんれん', 'かんれん'],
          ['かんつれ', 'かんつれ'],
          ['がんれん', 'がんれん'],
          ['かんねん', 'かんねん'],
        ],
        0,
        [
          ['Benar! 関連 dibaca かんれん.', 'Correct! 関連 is read かんれん.'],
          ['Memakai on-yomi れん, bukan kun つれ.', 'Uses on-yomi れん, not kun つれ.'],
          ['関 dibaca かん tanpa tenten.', '関 is unvoiced かん.'],
          ['かんねん adalah 観念 (gagasan/pasrah).', 'かんねん is 観念 (notion/resignation).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Di bagian bawah berita daring, ditampilkan tautan ke artikel-artikel lain yang masih satu topik. Lengkapi kalimatnya.', 'At the bottom of the news page, links to other articles on the same topic appear. Complete the sentence.'],
        'ニュースサイトの下[した]に表示[ひょうじ]された（　）記事[きじ]も、あわせて読[よ]んでみました。',
        [
          ['関連[かんれん]', '関連[かんれん]'],
          ['不十分[ふじゅうぶん]', '不十分[ふじゅうぶん]'],
          ['無駄[むだ]', '無駄[むだ]'],
          ['おかげ', 'おかげ'],
        ],
        0,
        [
          ['Tepat! 関連記事 adalah istilah baku untuk “artikel terkait”.', 'Spot on! 関連記事 is the standard term for “related articles”.'],
          ['不十分 berarti kurang memadai.', '不十分 means insufficient.'],
          ['無駄 berarti sia-sia.', '無駄 means wasteful.'],
          ['おかげ berarti berkat.', 'おかげ means thanks to.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V349',
    meaning: ['kemungkinan; peluang; potensi', 'possibility; likelihood; potential'],
    usage: [
      'Menyatakan besar kecilnya peluang suatu peristiwa terjadi atau potensi terpendam seseorang (可能性がある = ada kemungkinan, 可能性が高い/低い = kemungkinannya tinggi/rendah, 無限の可能性 = potensi tak terbatas).',
      'Expresses the likelihood of an event happening or latent potential (可能性がある = there is a possibility, 可能性が高い = highly likely, 可能性を広げる = expand one’s potential).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '可能性[かのうせい]が高[たか]い', translation: ['kemungkinannya tinggi', 'there is a high likelihood'] },
        { ja: '可能性[かのうせい]を広[ひろ]げる', translation: ['memperluas potensi/peluang', 'to broaden one’s possibilities'] },
      ],
      kanjiLinks: [
        { character: '可', meaning: ['boleh; mungkin', 'possible'] },
        { character: '能', meaning: ['mampu', 'ability'] },
        { character: '性', meaning: ['sifat; kadar', 'nature; -ity'] },
      ],
    },
    examples: [
      {
        context: ['Prakiraan cuaca', 'Weather alert'],
        ja: '夕方[ゆうがた]から強[つよ]い雨[あめ]が降[ふ]る可能性[かのうせい]が高[たか]いので、折[お]りたたみ傘[がさ]を持[も]って行[い]きましょう。',
        translation: ['Karena kemungkinan turun hujan deras mulai sore cukup tinggi, mari bawa payung lipat.', 'There is a high chance of heavy rain from the evening, so let us bring a folding umbrella.'],
      },
      {
        context: ['Pengembangan diri', 'Self-growth'],
        ja: '外国語[がいこくご]を学[まな]ぶことは、自分[じぶん]の将来[しょうらい]の可能性[かのうせい]を大きく広[ひろ]げてくれます。',
        translation: ['Mempelajari bahasa asing sangat memperluas peluang dan potensi masa depan kita.', 'Learning a foreign language greatly expands your future possibilities.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 可能性[かのうせい].', 'Choose the correct reading for 可能性[かのうせい].'],
        '可能性[かのうせい]',
        [
          ['かのうせい', 'かのうせい'],
          ['かのせい', 'かのせい'],
          ['がのうせい', 'がのうせい'],
          ['かのうしょう', 'かのうしょう'],
        ],
        0,
        [
          ['Benar! 可能性 dibaca かのうせい.', 'Correct! 可能性 is read かのうせい.'],
          ['能 memakai vokal panjang のう.', '能 has a long vowel のう.'],
          ['可 dibaca か tanpa tenten.', '可 is unvoiced か.'],
          ['性 sebagai akhiran sifat dibaca せい (seperti 安全性, 重要性).', '性 as an abstract suffix is read せい.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Karena lalu lintas padat, ada peluang kereta dan bus mengalami keterlambatan. Lengkapi kalimatnya.', 'Because traffic is heavy, there is a possibility of bus delays. Complete the sentence.'],
        '連休[れんきゅう]中[ちゅう]は高速[こうそく]道路[どうろ]が渋滞[じゅうたい]し、到着[とうちゃく]が遅[おく]れる（　）があります。',
        [
          ['可能性[かのうせい]', '可能性[かのうせい]'],
          ['結論[けつろん]', '結論[けつろん]'],
          ['事情[じじょう]', '事情[じじょう]'],
          ['成果[せいか]', '成果[せいか]'],
        ],
        0,
        [
          ['Tepat! 遅れる可能性があります berarti “ada kemungkinan terlambat”.', 'Spot on! 遅れる可能性があります means “there is a possibility of being delayed”.'],
          ['結論 berarti kesimpulan.', '結論 means conclusion.'],
          ['事情 berarti keadaan/alasan pribadi.', '事情 means circumstances.'],
          ['成果 berarti capaian positif.', '成果 means achievement.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V350',
    meaning: ['hasil capaian; buah usaha; prestasi', 'achievement; fruitful outcome; results (of effort)'],
    usage: [
      'Menyatakan hasil POSITIF dan nyata yang dicapai berkat latihan, penelitian, atau kerja keras (努力の成果 = buah usaha, 成果を上げる = meraih hasil gemilang, 練習の成果を発揮する = menunjukkan hasil latihan).',
      'Refers specifically to POSITIVE, tangible results earned through practice, research, or hard work (努力の成果 = fruits of effort, 成果を上げる = achieve strong results).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '練習[れんしゅう]の成果[せいか]を発揮[はっき]する', translation: ['menunjukkan buah hasil latihan', 'to demonstrate the fruits of practice'] },
        { ja: '大[おお]きな成果[せいか]を上[あ]げる', translation: ['meraih capaian besar', 'to achieve major results'] },
      ],
      kanjiLinks: [
        { character: '成', meaning: ['capai; jadi', 'accomplish'] },
        { character: '果', meaning: ['buah; hasil', 'fruit; result'] },
      ],
    },
    examples: [
      {
        context: ['Pentas musik', 'Music recital'],
        ja: '半年[はんとし]間[かん]の練習[れんしゅう]の成果[せいか]を十分[じゅうぶん]に発揮[はっき]できて、満足[まんぞく]のいく演奏[えんそう]になりました。',
        translation: ['Saya bisa menampilkan buah latihan setengah tahun secara maksimal sehingga pertunjukannya sangat memuaskan.', 'I was able to fully showcase the fruits of six months of practice, making it a truly satisfying performance.'],
      },
      {
        context: ['Laporan proyek', 'Project report'],
        ja: 'チーム全員[ぜんいん]で協力[きょうりょく]して取[と]り組[く]んだ結果[けっか]、期待[きたい]以上[いじょう]の成果[せいか]を上[あ]げることができました。',
        translation: ['Hasil kerja sama seluruh anggota tim, kami berhasil meraih capaian melampaui harapan.', 'As a result of the whole team working together, we achieved outcomes beyond expectations.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 成果[せいか].', 'Choose the correct reading for 成果[せいか].'],
        '成果[せいか]',
        [
          ['せいか', 'せいか'],
          ['せいが', 'せいが'],
          ['なりか', 'なりか'],
          ['しょうか', 'しょうか'],
        ],
        0,
        [
          ['Benar! 成果 dibaca せいか.', 'Correct! 成果 is read せいか.'],
          ['果 dibaca か tanpa tenten.', '果 is unvoiced か.'],
          ['Memakai on-yomi せいか.', 'Uses on-yomi せいか.'],
          ['しょうか adalah 消化 (pencernaan) atau 消火 (pemadaman api).', 'しょうか is 消化 (digestion) or 消火 (firefighting).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Riset selama tiga tahun akhirnya membuahkan temuan penting yang dipublikasikan di jurnal. Lengkapi kalimatnya.', 'Three years of research finally yield important results published in a journal. Complete the sentence.'],
        '三年間[さんねんかん]の研究[けんきゅう]の（　）を論文[ろんぶん]にまとめて、学会[がっかい]で発表[はっぴょう]しました。',
        [
          ['成果[せいか]', '成果[せいか]'],
          ['せい', 'せい'],
          ['無駄[むだ]', '無駄[むだ]'],
          ['反面[はんめん]', '反面[はんめん]'],
        ],
        0,
        [
          ['Tepat! 研究の成果 berarti hasil capaian penelitian.', 'Spot on! 研究の成果 means research achievements/findings.'],
          ['せい berarti gara-gara (negatif).', 'せい means fault/blame.'],
          ['無駄 berarti sia-sia.', '無駄 means waste.'],
          ['反面 berarti sisi sebaliknya.', '反面 means on the flip side.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
];
