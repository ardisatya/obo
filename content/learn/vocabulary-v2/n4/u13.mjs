// JLPT N4 Unit 13 — Pengalaman dan kenangan (Experiences, Time Markers & Memories)
// Single-source bilingual authored module (35 items: V421–V455).
import { bilingualQ } from '../bilingual-unit.mjs';

export default [
  {
    id: 'V421',
    meaning: ['pengalaman; mengalami (kerja / hidup / keterampilan)', 'experience; to experience (life / work / skills)'],
    usage: [
      'Menyatakan pengalaman yang telah dijalani dan meninggalkan pengetahuan atau keterampilan (貴重な経験 = pengalaman berharga, 経験がある = punya pengalaman, 仕事を経験する = mengalami suatu pekerjaan). Memakai する sebagai verba.',
      'Refers to lived experience that builds knowledge or skill (貴重な経験 = valuable experience, 経験がある = have experience). Takes する as a verb.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '貴重[きちょう]な経験[けいけん]をする', translation: ['mendapat pengalaman berharga', 'to have a valuable experience'] },
        { ja: '接客[せっきゃく]の経験[けいけん]がある', translation: ['punya pengalaman melayani pelanggan', 'to have customer-service experience'] },
      ],
      nuance: [
        {
          compareTerm: '体験',
          compareReading: 'たいけん',
          diff: [
            '経験[けいけん] merujuk pada akumulasi pengalaman hidup, pekerjaan, atau keterampilan (kerja paruh waktu, tinggal di luar negeri), sedangkan 体験[たいけん] menekankan sensasi langsung mencoba sesuatu secara fisik di tempat (茶道体験 = mencoba langsung upacara teh, 初体験 = pengalaman perdana).',
            '経験[けいけん] refers to accumulated life, work, or skill experience, whereas 体験[たいけん] highlights direct, hands-on bodily participation in an event or trial (茶道体験 = hands-on tea ceremony).',
          ],
        },
      ],
      kanjiLinks: [
        { character: '経', meaning: ['lalui; alami', 'pass through'] },
        { character: '験', meaning: ['uji; alami', 'test; experience'] },
      ],
    },
    examples: [
      {
        context: ['Refleksi masa studi', 'Reflecting on studying abroad'],
        ja: '一年間[いちねんかん]日本[にほん]でホームステイをしたことは、私[わたし]にとって一生[いっしょう]の貴重[きちょう]な経験[けいけん]になりました。',
        translation: ['Tinggal bersama keluarga angkat di Jepang selama setahun menjadi pengalaman berharga seumur hidup bagi saya.', 'Doing a homestay in Japan for a year became a priceless lifelong experience for me.'],
      },
      {
        context: ['Melamar pekerjaan', 'Applying for a job'],
        ja: '未経験[みけいけん]でも応募[おうぼ]できますが、英語[えいご]を使[つか]う仕事[しごと]の経験[けいけん]があると歓迎[かんげい]されます。',
        translation: ['Tanpa pengalaman pun bisa melamar, tetapi jika punya pengalaman kerja berbahasa Inggris akan sangat dihargai.', 'Applicants without experience can apply, though experience in an English-speaking job is welcomed.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 経験[けいけん].', 'Choose the correct reading for 経験[けいけん].'],
        '経験[けいけん]',
        [
          ['けいけん', 'けいけん'],
          ['きょけん', 'きょけん'],
          ['けいげん', 'けいげん'],
          ['けけん', 'けけん'],
        ],
        0,
        [
          ['Benar! 経験 dibaca けいけん (vokal panjang けい + けん tanpa tenten).', 'Correct! 経験 is read けいけん (long けい, unvoiced けん).'],
          ['経 dibaca けい, bukan きょ.', '経 is read けい, not きょ.'],
          ['けいげん adalah 軽減 (pengurangan beban/pajak).', 'けいげん is 軽減 (reduction/mitigation).'],
          ['Jangan hilangkan い pada けい.', 'Do not drop the い in けい.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Kegagalan di proyek pertama memberi banyak pelajaran berharga untuk tugas berikutnya. Lengkapi kalimatnya.', 'Failing on your first project gave you valuable lessons for future work. Complete the sentence.'],
        '失敗[しっぱい]も多[おお]かったですが、今回[こんかい]のプロジェクトで得[え]た（　）は必[かなら]ず次[つぎ]に活[い]かせます。',
        [
          ['経験[けいけん]', '経験[けいけん]'],
          ['撮影[さつえい]', '撮影[さつえい]'],
          ['忘[わす]れ物[もの]', '忘[わす]れ物[もの]'],
          ['遠足[えんそく]', '遠足[えんそく]'],
        ],
        0,
        [
          ['Tepat! 得た経験 berarti pengalaman yang diperoleh.', 'Spot on! 得た経験 means the experience gained.'],
          ['撮影 berarti pemotretan/syuting.', '撮影 means photography/filming.'],
          ['忘れ物 berarti barang tertinggal.', '忘れ物 means forgotten item.'],
          ['遠足 berarti karyawisata.', '遠足 means school excursion.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V422',
    meaning: ['kenangan balik; mengenang kembali; kilas balik', 'recollection; reminiscence; flashback'],
    usage: [
      'Kata bernuansa tulisan/resmi untuk menoleh kembali dan mengenang masa lalu (学生時代を回想する = mengenang kembali masa mahasiswa). Sangat sering dipakai pula dalam film/novel untuk adegan kilas balik (回想シーン).',
      'A slightly literary or formal word for looking back on the past (学生時代を回想する = reminisce about student days). Also very common in film/fiction for flashback scenes (回想シーン).',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: '当時[とうじ]の出来事[できごと]を回想[かいそう]する', translation: ['mengenang kembali kejadian masa itu', 'to look back on the events of that time'] },
        { ja: '映画[えいが]の回想[かいそう]シーン', translation: ['adegan kilas balik (flashback) dalam film', 'a flashback scene in a movie'] },
      ],
      kanjiLinks: [
        { character: '回', meaning: ['putar; kembali', 'turn; revolve'] },
        { character: '想', meaning: ['renung; pikir', 'think; recall'] },
      ],
    },
    examples: [
      {
        context: ['Wawancara atlet pensiun', 'Retired athlete interview'],
        ja: '元[もと]選手[せんしゅ]はインタビューで、初[はじ]めて優勝[ゆうしょう]した日[ひ]の感動[かんどう]を懐[なつ]かしそうに回想[かいそう]しました。',
        translation: ['Dalam wawancara, mantan atlet itu mengenang kembali keharuan hari pertama ia menjadi juara dengan penuh nostalgia.', 'In the interview, the former athlete nostalgically recalled the thrill of his first championship win.'],
      },
      {
        context: ['Membahas drama televisi', 'Discussing a TV drama'],
        ja: 'このドラマは主人公[しゅじんこう]の少年[しょうねん]時代[じだい]の回想[かいそう]シーンがとても丁寧[ていねい]に描[えが]かれています。',
        translation: ['Drama ini menggambarkan adegan kilas balik masa kecil tokoh utamanya dengan sangat halus.', 'This drama portrays the protagonist’s childhood flashback scenes with great care.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 回想[かいそう].', 'Choose the correct reading for 回想[かいそう].'],
        '回想[かいそう]',
        [
          ['かいそう', 'かいそう'],
          ['まわそう', 'まわそう'],
          ['かいぞう', 'かいぞう'],
          ['げいそう', 'げいそう'],
        ],
        0,
        [
          ['Benar! 回想 dibaca かいそう (tanpa tenten pada そ).', 'Correct! 回想 is read かいそう (unvoiced そ).'],
          ['Memakai on-yomi かい, bukan kun まわ.', 'Uses on-yomi かい, not kun まわ.'],
          ['かいぞう adalah 改造 (modifikasi/perombakan).', 'かいぞう is 改造 (remodeling/modification).'],
          ['回 dibaca かい.', '回 is read かい.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Dalam memoarnya, sang penulis mengenang kembali suasana kota kelahirannya lima puluh tahun silam. Lengkapi kalimatnya.', 'In her memoir, the author looks back on her hometown fifty years ago. Complete the sentence.'],
        '作家[さっか]は最新[さいしん]のエッセイで、五十年[ごじゅうねん]前[まえ]の故郷[ふるさと]の風景[ふうけい]を静[しず]かに（　）しています。',
        [
          ['回想[かいそう]', '回想[かいそう]'],
          ['入学[にゅうがく]', '入学[にゅうがく]'],
          ['卒業[そつぎょう]', '卒業[そつぎょう]'],
          ['成長[せいちょう]', '成長[せいちょう]'],
        ],
        0,
        [
          ['Tepat! 風景を回想しています berarti mengenang kembali pemandangan masa lalu.', 'Spot on! 風景を回想しています means reminiscing about the past scenery.'],
          ['入学 berarti masuk sekolah.', '入学 means school admission.'],
          ['卒業 berarti lulus sekolah.', '卒業 means graduation.'],
          ['成長 berarti bertumbuh.', '成長 means growth.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V423',
    meaning: ['ingatan; memori; mengingat / menghafal', 'memory; remembrance; to memorize'],
    usage: [
      'Menyatakan daya ingat maupun rekaman kejadian/informasi di otak (記憶に残る = tertinggal dalam ingatan, 記憶力がいい = daya ingatnya kuat, 記憶があいまいだ = ingatannya samar-samar). Lebih objektif daripada 思い出 (kenangan emosional).',
      'Refers to cognitive memory or mental retention of facts/events (記憶に残る = remain in memory, 記憶力がいい = have a good memory). More objective than emotional 思い出.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '強[つよ]く記憶[きおく]に残[のこ]る', translation: ['tertanam kuat di dalam ingatan', 'to remain vividly in one’s memory'] },
        { ja: '記憶[きおく]があいまいだ', translation: ['ingatannya samar-samar / agak kabur', 'one’s memory is hazy'] },
      ],
      kanjiLinks: [
        { character: '記', meaning: ['catat', 'record'] },
        { character: '憶', meaning: ['ingat', 'remember'] },
      ],
    },
    examples: [
      {
        context: ['Mengingat kejadian kecil', 'Recalling an early memory'],
        ja: '三歳[さんさい]のときのことはほとんど覚[おぼ]えていませんが、海[うみ]で遊[あそ]んだ場面[ばめん]だけは記憶[きおく]に残[のこ]っています。',
        translation: ['Saya hampir tidak ingat kejadian saat berusia tiga tahun, tetapi adegan bermain di pantai masih tertinggal di ingatan.', 'I barely remember being three years old, yet playing at the beach still remains in my memory.'],
      },
      {
        context: ['Mengonfirmasi detail', 'Checking a detail'],
        ja: 'ずいぶん前[まえ]の話[はなし]なので記憶[きおく]があいまいですが、確[たし]か駅[えき]の北口[きたぐち]だったと思[おも]います。',
        translation: ['Karena sudah lama sekali ingatan saya agak samar, tetapi kalau tidak salah di pintu utara stasiun.', 'It was so long ago that my memory is hazy, but I think it was the north exit of the station.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 記憶[きおく].', 'Choose the correct reading for 記憶[きおく].'],
        '記憶[きおく]',
        [
          ['きおく', 'きおく'],
          ['きろく', 'きろく'],
          ['ぎおく', 'ぎおく'],
          ['きい', 'きい'],
        ],
        0,
        [
          ['Benar! 記憶 dibaca きおく (hati-hati tertukar dengan 記録 きろく = catatan!).', 'Correct! 記憶 is read きおく (don’t mix up with 記録 きろく = record!).'],
          ['きろく adalah 記録 (catatan/rekaman fisik atau data).', 'きろく is 記録 (record/log).'],
          ['記 dibaca き tanpa tenten.', '記 is unvoiced き.'],
          ['憶 dibaca おく, bukan い.', '憶 is read おく, not い.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Teman Anda mampu menghafal wajah dan nama puluhan orang yang baru ditemuinya dalam sekali pertemuan. Lengkapi kalimatnya.', 'Your friend remembers dozens of new names and faces after meeting them once. Complete the sentence.'],
        '一度[いちど]会[あ]った人[ひと]の名前[なまえ]をすぐ覚[おぼ]えられるなんて、本当[ほんとう]に（　）力[りょく]がいいですね。',
        [
          ['記憶[きおく]', '記憶[きおく]'],
          ['記録[きろく]', '記録[きろく]'],
          ['行事[ぎょうじ]', '行事[ぎょうじ]'],
          ['過去[かこ]', '過去[かこ]'],
        ],
        0,
        [
          ['Tepat! 記憶力がいい berarti daya ingatnya sangat bagus.', 'Spot on! 記憶力がいい means having a strong memory.'],
          ['記録 berarti catatan tertulis/rekor, bukan daya ingat otak.', '記録 is a written record or sports record, not mental memory.'],
          ['行事 berarti acara/kegiatan tahunan.', '行事 means event/function.'],
          ['過去 berarti masa lalu.', '過去 means the past.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V424',
    meaning: ['cerita rakyat / dongeng lama; obrolan kisah masa lalu', 'folktale; old story; talking about the old days'],
    usage: [
      'Memiliki dua makna akrab: (1) cerita rakyat/dongeng tradisional seperti Momotaro (日本の昔話 = dongeng rakyat Jepang), dan (2) bercerita tentang kenangan masa lampau bersama teman lama (昔話に花が咲く = asyik mengobrolkan kisah lama).',
      'Has two familiar senses: (1) traditional folktales like Momotaro (日本の昔話), and (2) reminiscing about the past with old friends (昔話に花が咲く = lively talk about old times).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '日本[にほん]の昔話[むかしばなし]', translation: ['cerita rakyat / dongeng tradisional Jepang', 'Japanese folktales'] },
        { ja: '昔話[むかしばなし]に花[はな]が咲[さ]く', translation: ['asyik mengobrolkan kisah masa lalu', 'to have a lively chat about the old days'] },
      ],
      kanjiLinks: [
        { character: '昔', meaning: ['zaman dahulu', 'long ago; old times'] },
        { character: '話', meaning: ['cerita; kisah', 'story; talk'] },
      ],
    },
    examples: [
      {
        context: ['Reuni sekolah', 'School reunion'],
        ja: '十年[じゅうねん]ぶりに同級生[どうきゅうせい]と集[あつ]まって、夜遅[よるおそ]くまで昔話[むかしばなし]で盛[も]り上[あ]がりました。',
        translation: ['Setelah sepuluh tahun akhirnya berkumpul lagi dengan teman sekelas, kami asyik mengobrolkan kisah lama hingga larut malam.', 'Reuniting with classmates after ten years, we talked excitedly about the old days late into the night.'],
      },
      {
        context: ['Membacakan dongeng anak', 'Bedtime reading'],
        ja: '寝[ね]る前[まえ]に、子[こ]どもに「桃太郎[ももたろう]」などの昔話[むかしばなし]を読[よ]み聞[き]かせています。',
        translation: ['Sebelum tidur, saya membacakan dongeng rakyat seperti “Momotaro” untuk anak saya.', 'Before bedtime, I read folktales like “Momotaro” aloud to my child.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 昔話[むかしばなし].', 'Choose the correct reading for 昔話[むかしばなし].'],
        '昔話[むかしばなし]',
        [
          ['むかしばなし', 'むかしばなし'],
          ['むかしはなし', 'むかしはなし'],
          ['せきわ', 'せきわ'],
          ['むかしわ', 'むかしわ'],
        ],
        0,
        [
          ['Benar! 昔話 mengalami rendaku (は → ば): むかしばなし.', 'Correct! 昔話 undergoes rendaku (は → ば): むかしばなし.'],
          ['話 menjadi bersuara ばなし saat bergabung dengan 昔.', '話 becomes voiced ばなし in 昔話.'],
          ['Memakai bacaan kun むかし + ばなし.', 'Uses kun readings むかし + ばなし.'],
          ['Bukan むかしわ.', 'Not むかしわ.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Kakek senang sekali menceritakan kisah zaman mudanya kepada cucu-cucunya saat liburan Tahun Baru. Lengkapi kalimatnya.', 'Grandpa loves telling his grandchildren stories from his youth over New Year’s. Complete the sentence.'],
        'お正月[しょうがつ]に実家[じっか]へ帰[かえ]ると、祖父[そふ]がいつも若[わか]いころの（　）を聞[き]かせてくれます。',
        [
          ['昔話[むかしばなし]', '昔話[むかしばなし]'],
          ['事件[じけん]', '事件[じけん]'],
          ['初回[しょかい]', '初回[しょかい]'],
          ['翌日[よくじつ]', '翌日[よくじつ]'],
        ],
        0,
        [
          ['Tepat! 若いころの昔話 berarti kisah-kisah masa lalu saat masih muda.', 'Spot on! 若いころの昔話 means stories from his younger days.'],
          ['事件 berarti insiden/kasus kriminal.', '事件 means incident/case.'],
          ['初回 berarti sesi/episode pertama.', '初回 means first occasion.'],
          ['翌日 berarti keesokan harinya.', '翌日 means the next day.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V425',
    meaning: ['pada waktu itu; masa itu; saat kejadian tersebut', 'at that time; in those days'],
    usage: [
      'Menunjuk kembali pada suatu periode atau momen di masa lalu yang sedang dibicarakan (当時の写真 = foto pada masa itu, 当時はまだ学生だった = waktu itu saya masih mahasiswa, 大学生当時 = semasa kuliah dulu).',
      'Refers back to a specific past period being discussed (当時の写真 = a photo from those days, 当時はまだ子どもだった = I was still a child back then).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '当時[とうじ]の思い出[おもいで]', translation: ['kenangan pada masa itu', 'memories from those days'] },
        { ja: '当時[とうじ]はまだ珍[めずら]しかった', translation: ['waktu itu masih tergolong langka', 'at that time it was still rare'] },
      ],
      kanjiLinks: [
        { character: '当', meaning: ['tepat di; saat', 'that very; hit'] },
        { character: '時', meaning: ['waktu; masa', 'time'] },
      ],
    },
    examples: [
      {
        context: ['Melihat album foto tua', 'Looking at an old photo album'],
        ja: '二十年[にじゅうねん]前[まえ]の写真[しゃしん]を見[み]ると、当時[とうじ]の流行[りゅうこう]の服[ふく]や髪型[かみがた]がよくわかります。',
        translation: ['Melihat foto dua puluh tahun lalu, tren pakaian dan gaya rambut pada masa itu terlihat jelas.', 'Looking at photos from twenty years ago clearly shows the fashion and hairstyles of those days.'],
      },
      {
        context: ['Bercerita tentang awal belajar', 'Talking about starting out'],
        ja: '日本[にほん]へ来[き]た当時[とうじ]は、駅[えき]の切符[きっぷ]の買[か]い方[かた]もわからなくて緊張[きんちょう]していました。',
        translation: ['Pada waktu baru datang ke Jepang dulu, cara membeli tiket kereta pun saya tidak tahu sehingga merasa gugup.', 'When I first arrived in Japan back then, I didn’t even know how to buy a train ticket and felt nervous.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 当時[とうじ].', 'Choose the correct reading for 当時[とうじ].'],
        '当時[とうじ]',
        [
          ['とうじ', 'とうじ'],
          ['どうじ', 'どうじ'],
          ['あたりじ', 'あたりじ'],
          ['とうとき', 'とうとき'],
        ],
        0,
        [
          ['Benar! 当時 dibaca とうじ (hati-hati beda dengan 同時 どうじ = bersamaan!).', 'Correct! 当時 is read とうじ (distinct from 同時 どうじ = simultaneous!).'],
          ['どうじ adalah 同時 (pada saat bersamaan).', 'どうじ is 同時 (at the same time).'],
          ['Memakai on-yomi とう, bukan kun あたり.', 'Uses on-yomi とう, not kun あたり.'],
          ['Memakai on-yomi じ, bukan kun とき.', 'Uses on-yomi じ, not kun とき.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Saat kafe itu pertama kali dibuka sepuluh tahun silam, waktu itu hanya ada tiga meja kecil. Lengkapi kalimatnya.', 'When the café first opened ten years ago, back then it only had three small tables. Complete the sentence.'],
        'このカフェは十年[じゅうねん]前[まえ]に始[はじ]まりましたが、（　）はテーブルが三[みっ]つだけの小[ちい]さな店[みせ]でした。',
        [
          ['当時[とうじ]', '当時[とうじ]'],
          ['今回[こんかい]', '今回[こんかい]'],
          ['翌日[よくじつ]', '翌日[よくじつ]'],
          ['初回[しょかい]', '初回[しょかい]'],
        ],
        0,
        [
          ['Tepat! 当時は berarti “pada masa itu / waktu itu”.', 'Spot on! 当時は means “at that time / back then”.'],
          ['今回 berarti kali ini (sekarang).', '今回 means this time.'],
          ['翌日 berarti keesokan harinya.', '翌日 means the next day.'],
          ['初回 berarti kesempatan/sesi pertama.', '初回 means first session.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V426',
    meaning: ['masa lalu; masa lampau', 'the past; bygone days'],
    usage: [
      'Menyatakan waktu yang telah berlalu, sering dikontraskan dengan 現在 (masa kini) dan 未来 (masa depan). Sangat sering muncul pula dalam ungkapan statistik atau rekor (過去最高 = tertinggi sepanjang sejarah, 過去のデータ = data masa lalu).',
      'Denotes time gone by, paired with 現在 (present) and 未来 (future). Also frequent in records and data (過去最高 = all-time high, 過去のデータ = past data).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '過去[かこ]の失敗[しっぱい]から学[まな]ぶ', translation: ['belajar dari kegagalan masa lalu', 'to learn from past mistakes'] },
        { ja: '過去[かこ]最高[さいこう]の記録[きろく]', translation: ['rekor tertinggi sepanjang masa', 'an all-time high record'] },
      ],
      kanjiLinks: [
        { character: '過', meaning: ['lewat; lampau', 'pass; exceed'] },
        { character: '去', meaning: ['pergi; berlalu', 'leave; past'] },
      ],
    },
    examples: [
      {
        context: ['Motivasi diri', 'Personal reflection'],
        ja: '過去[かこ]の失敗[しっぱい]をいつまでも悔[く]やむより、これからどうするかを考[かんが]えたほうが前向[まえむ]きです。',
        translation: ['Daripada terus-terusan menyesali kegagalan masa lalu, lebih positif memikirkan langkah ke depan.', 'Rather than dwelling on past failures, it is more constructive to think about what to do next.'],
      },
      {
        context: ['Laporan cuaca', 'Weather report'],
        ja: '今年[ことし]の夏[なつ]は、この地域[ちいき]で過去[かこ]十年[じゅうねん]で一番[いちばん]暑[あつ]い夏[なつ]になりました。',
        translation: ['Musim panas tahun ini menjadi musim panas terpanas dalam sepuluh tahun terakhir di wilayah ini.', 'This summer became the hottest in the past ten years for this region.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 過去[かこ].', 'Choose the correct reading for 過去[かこ].'],
        '過去[かこ]',
        [
          ['かこ', 'かこ'],
          ['かきょ', 'かきょ'],
          ['がこ', 'がこ'],
          ['すぎさり', 'すぎさり'],
        ],
        0,
        [
          ['Benar! 過去 dibaca かこ (去 di sini こ, sedangkan 去年 = きょねん!).', 'Correct! 過去 is read かこ (去 is こ here, unlike きょ in 去年!).'],
          ['去 dibaca こ pada 過去, bukan きょ.', '去 is read こ in 過去, not きょ.'],
          ['過 dibaca か tanpa tenten.', '過 is unvoiced か.'],
          ['Memakai bacaan on かこ.', 'Uses on-yomi かこ.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Jumlah pengunjung festival tahun ini memecahkan rekor terbanyak sepanjang sejarah. Lengkapi kalimatnya.', 'Attendance at this year’s festival broke the all-time record. Complete the sentence.'],
        '今年[ことし]の花火[はなび]大会[たいかい]の来場者[らいじょうしゃ]数[すう]は、（　）最多[さいた]を記録[きろく]しました。',
        [
          ['過去[かこ]', '過去[かこ]'],
          ['翌日[よくじつ]', '翌日[よくじつ]'],
          ['先々月[せんせんげつ]', '先々月[せんせんげつ]'],
          ['前日[ぜんじつ]', '前日[ぜんじつ]'],
        ],
        0,
        [
          ['Tepat! 過去最多 adalah kolokasi baku berita untuk “terbanyak sepanjang sejarah”.', 'Spot on! 過去最多 is the standard news collocation for “all-time highest number”.'],
          ['翌日 berarti keesokan harinya.', '翌日 means the next day.'],
          ['先々月 berarti dua bulan lalu.', '先々月 means the month before last.'],
          ['前日 berarti sehari sebelumnya.', '前日 means the day before.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V427',
    meaning: ['tahun lalu (formal / tertulis)', 'last year (formal / written)'],
    usage: [
      'Padanan yang lebih sopan dan resmi dari 去年 (きょねん). Dipakai luas dalam email bisnis, pidato, pengumuman, berita, dan kartu ucapan Tahun Baru (昨年はお世話になりました = terima kasih atas bantuan Anda tahun lalu).',
      'A more formal, polite equivalent of 去年 (きょねん). Standard in business emails, speeches, news, and New Year greetings (昨年はお世話になりました).',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: '昨年[さくねん]はお世話[せわ]になりました', translation: ['terima kasih atas segala bantuan Anda tahun lalu', 'thank you for all your support last year'] },
        { ja: '昨年[さくねん]と比[くら]べて増[ふ]える', translation: ['meningkat dibandingkan tahun lalu', 'to increase compared to last year'] },
      ],
      nuance: [
        {
          compareTerm: '去年',
          compareReading: 'きょねん',
          diff: [
            '去年[きょねん] adalah kata sehari-hari yang akrab untuk percakapan santai maupun sopan biasa, sedangkan 昨年[さくねん] jauh lebih rapi dan resmi untuk email kerja, laporan berita, presentasi, serta sapaan kepada atasan/klien.',
            '去年[きょねん] is the everyday word for casual and ordinary polite speech, whereas 昨年[さくねん] is preferred in business emails, news reports, presentations, and formal greetings.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '昨', meaning: ['lalu; kemarin', 'previous; yesterday'] },
        { character: '年', meaning: ['tahun', 'year'] },
      ],
    },
    examples: [
      {
        context: ['Salam awal tahun di kantor', 'New Year office greeting'],
        ja: '昨年[さくねん]はいろいろと大変[たいへん]お世話[せわ]になりました。本年[ほんねん]もどうぞよろしくお願いいたします。',
        translation: ['Terima kasih banyak atas segala bantuan Anda tahun lalu. Mohon kerja samanya kembali tahun ini.', 'Thank you very much for all your kindness last year. I look forward to working with you again this year.'],
      },
      {
        context: ['Laporan penjualan', 'Sales report'],
        ja: '昨年[さくねん]の秋[あき]に発売[はつばい]された新商品[しんしょうひん]が、現在[げんざい]も好調[こうちょう]に売[う]れています。',
        translation: ['Produk baru yang dirilis pada musim gugur tahun lalu masih laris terjual hingga saat ini.', 'The new product launched last autumn continues to sell briskly today.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 昨年[さくねん].', 'Choose the correct reading for 昨年[さくねん].'],
        '昨年[さくねん]',
        [
          ['さくねん', 'さくねん'],
          ['きょねん', 'きょねん'],
          ['きのうねん', 'きのうねん'],
          ['ざくねん', 'ざくねん'],
        ],
        0,
        [
          ['Benar! 昨年 dibaca さくねん (sama dengan 昨 pada 昨日 さくじつ).', 'Correct! 昨年 is read さくねん (same 昨 as 昨日 さくじつ).'],
          ['きょねん adalah 去年 (lebih santai/sehari-hari).', 'きょねん is 去年 (everyday equivalent).'],
          ['Memakai on-yomi さく.', 'Uses on-yomi さく.'],
          ['昨 dibaca さく tanpa tenten.', '昨 is unvoiced さく.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Dalam email Tahun Baru kepada klien, kata mana yang paling sopan untuk menyatakan “tahun lalu”?', 'In a New Year email to a client, which word is the most formal choice for “last year”?'],
        '（　）は格別[かくべつ]のご厚情[こうじょう]を賜[たまわ]り、厚[あつ]く御礼[おんれい]申[もう]し上[あ]げます。',
        [
          ['昨年[さくねん]', '昨年[さくねん]'],
          ['先々週[せんせんしゅう]', '先々週[せんせんしゅう]'],
          ['先々月[せんせんげつ]', '先々月[せんせんげつ]'],
          ['昔話[むかしばなし]', '昔話[むかしばなし]'],
        ],
        0,
        [
          ['Tepat! 昨年 paling sesuai untuk surat atau email resmi kepada klien.', 'Spot on! 昨年 is the formal choice for business letters and emails.'],
          ['先々週 berarti dua minggu lalu.', '先々週 means the week before last.'],
          ['先々月 berarti dua bulan lalu.', '先々月 means the month before last.'],
          ['昔話 berarti cerita rakyat/kisah lama.', '昔話 means folktale/old story.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V428',
    meaning: ['dua minggu yang lalu; minggu sebelum minggu lalu', 'the week before last; two weeks ago'],
    usage: [
      'Menunjuk minggu sebelum 先週 (minggu lalu). Urutan waktu mingguan: 先々週 (2 minggu lalu) → 先週 (minggu lalu) → 今週 (minggu ini) → 来週 (minggu depan) → 再来週 (2 minggu lagi). Tanda 々 mengulang kanji 先.',
      'Refers to the week before 先週 (last week). Timeline: 先々週 → 先週 → 今週 → 来週 → 再来週. The iteration mark 々 repeats 先.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '先々週[せんせんしゅう]の土曜日[どようび]', translation: ['hari Sabtu dua minggu yang lalu', 'Saturday the week before last'] },
        { ja: '先々週[せんせんしゅう]から始[はじ]まった', translation: ['sudah dimulai sejak dua minggu lalu', 'started the week before last'] },
      ],
      kanjiLinks: [
        { character: '先', meaning: ['sebelum; terdahulu', 'previous; ahead'] },
        { character: '週', meaning: ['minggu', 'week'] },
      ],
    },
    examples: [
      {
        context: ['Mengecek jadwal pengiriman', 'Checking a shipment'],
        ja: '先々週[せんせんしゅう]注文[ちゅうもん]した本[ほん]が、ようやく今日[きょう]ポストに届[とど]きました。',
        translation: ['Buku yang saya pesan dua minggu lalu akhirnya tiba di kotak pos hari ini.', 'The book I ordered the week before last finally arrived in my mailbox today.'],
      },
      {
        context: ['Obrolan rutin', 'Catching up'],
        ja: '先々週[せんせんしゅう]の日曜日[にちようび]に引[ひ]っ越[こ]しを終[お]えて、やっと新[あたら]しい部屋[へや]に慣[な]れてきました。',
        translation: ['Saya selesai pindahan pada hari Minggu dua minggu lalu, dan akhirnya mulai terbiasa dengan kamar baru.', 'I finished moving on Sunday the week before last and am finally settling into my new place.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 先々週[せんせんしゅう].', 'Choose the correct reading for 先々週[せんせんしゅう].'],
        '先々週[せんせんしゅう]',
        [
          ['せんせんしゅう', 'せんせんしゅう'],
          ['さきさきしゅう', 'さきさきしゅう'],
          ['せんぜんしゅう', 'せんぜんしゅう'],
          ['せんしゅう', 'せんしゅう'],
        ],
        0,
        [
          ['Benar! 先々週 dibaca せんせんしゅう (tanpa tenten pada せ kedua).', 'Correct! 先々週 is read せんせんしゅう (no voicing on the second せ).'],
          ['Memakai on-yomi せん, bukan kun さき.', 'Uses on-yomi せん, not kun さき.'],
          ['Tetap せんせん, tidak berubah menjadi せんぜん.', 'Stays せんせん, never せんぜん.'],
          ['せんしゅう adalah 先週 (minggu lalu).', 'せんしゅう is 先週 (last week).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Jika minggu ini adalah minggu ke-3 suatu bulan, maka minggu ke-1 bulan tersebut disebut…', 'If this week is week 3 of the month, what is week 1 called?'],
        '今週[こんしゅう]（第3週[だいさんしゅう]）→ 先週[せんしゅう]（第2週[だいにしゅう]）→ （　）（第1週[だいいっしゅう]）',
        [
          ['先々週[せんせんしゅう]', '先々週[せんせんしゅう]'],
          ['先々月[せんせんげつ]', '先々月[せんせんげつ]'],
          ['昨年[さくねん]', '昨年[さくねん]'],
          ['前日[ぜんじつ]', '前日[ぜんじつ]'],
        ],
        0,
        [
          ['Tepat! Dua minggu sebelum minggu ini adalah 先々週.', 'Spot on! Two weeks before this week is 先々週.'],
          ['先々月 berarti dua bulan yang lalu.', '先々月 means two months ago.'],
          ['昨年 berarti tahun lalu.', '昨年 means last year.'],
          ['前日 berarti sehari sebelumnya.', '前日 means the previous day.'],
        ],
        { skill: 'meaning' },
      ),
    ],
  },
  {
    id: 'V429',
    meaning: ['dua bulan yang lalu; bulan sebelum bulan lalu', 'the month before last; two months ago'],
    usage: [
      'Menunjuk bulan sebelum 先月 (bulan lalu). Urutan bulanan: 先々月 (2 bulan lalu) → 先月 (bulan lalu) → 今月 (bulan ini) → 来月 (bulan depan) → 再来月 (2 bulan lagi).',
      'Refers to the month before 先月 (last month). Sequence: 先々月 → 先月 → 今月 → 来月 → 再来月.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '先々月[せんせんげつ]の末[まつ]', translation: ['akhir dua bulan yang lalu', 'the end of the month before last'] },
        { ja: '先々月[せんせんげつ]に契約[けいやく]した', translation: ['menandatangani kontrak dua bulan lalu', 'signed the contract the month before last'] },
      ],
      kanjiLinks: [
        { character: '先', meaning: ['sebelum; lalu', 'previous'] },
        { character: '月', meaning: ['bulan', 'month'] },
      ],
    },
    examples: [
      {
        context: ['Mengecek tagihan', 'Checking bills'],
        ja: '先々月[せんせんげつ]の電気代[でんきだい]と今月[こんげつ]の電気代[でんきだい]を比[くら]べてみたら、ずいぶん安[やす]くなっていました。',
        translation: ['Ketika saya bandingkan tagihan listrik dua bulan lalu dengan bulan ini, ternyata turun lumayan banyak.', 'When I compared my electricity bill from the month before last with this month’s, it had dropped quite a bit.'],
      },
      {
        context: ['Menceritakan hobi baru', 'Talking about a new hobby'],
        ja: '先々月[せんせんげつ]から水泳[すいえい]教室[きょうしつ]に通[かよ]い始[はじ]めて、少[すこ]しずつ体力[たいりょく]がついてきました。',
        translation: ['Sejak dua bulan lalu saya mulai rutin ke kelas renang, dan stamina saya perlahan mulai meningkat.', 'I started going to a swimming class the month before last, and my stamina is gradually building up.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 先々月[せんせんげつ].', 'Choose the correct reading for 先々月[せんせんげつ].'],
        '先々月[せんせんげつ]',
        [
          ['せんせんげつ', 'せんせんげつ'],
          ['せんせんがつ', 'せんせんがつ'],
          ['さきさきつき', 'さきさきつき'],
          ['せんぜんげつ', 'せんぜんげつ'],
        ],
        0,
        [
          ['Benar! 先々月 dibaca せんせんげつ (月 dibaca げつ, sama seperti 先月 せんげつ).', 'Correct! 先々月 is read せんせんげつ (げつ, just like 先月).'],
          ['がつ dipakai untuk nama bulan (一月 いちがつ), bukan 先々月.', 'がつ is for named months (一月), not 先々月.'],
          ['Memakai on-yomi せんせんげつ.', 'Uses on-yomi せんせんげつ.'],
          ['Tetap せんせん tanpa tenten pada せ kedua.', 'Stays unvoiced せんせん.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Jika sekarang bulan Mei (5月), maka bulan Maret (3月) disebut…', 'If this month is May, what is March called?'],
        '今月[こんげつ]（5月[ごがつ]）→ 先月[せんげつ]（4月[しがつ]）→ （　）（3月[さんがつ]）',
        [
          ['先々月[せんせんげつ]', '先々月[せんせんげつ]'],
          ['先々週[せんせんしゅう]', '先々週[せんせんしゅう]'],
          ['昨年[さくねん]', '昨年[さくねん]'],
          ['今回[こんかい]', '今回[こんかい]'],
        ],
        0,
        [
          ['Tepat! Dua bulan sebelum Mei adalah Maret = 先々月.', 'Spot on! Two months before May is March = 先々月.'],
          ['先々週 berarti dua minggu lalu.', '先々週 means two weeks ago.'],
          ['昨年 berarti tahun lalu.', '昨年 means last year.'],
          ['今回 berarti kali ini.', '今回 means this time.'],
        ],
        { skill: 'meaning' },
      ),
    ],
  },
  {
    id: 'V430',
    meaning: ['pengalaman pertama kali (mencoba langsung)', 'first-time experience; first try'],
    usage: [
      'Gabungan 初 (pertama kali) + 体験 (mengalami langsung secara nyata). Sangat sering dipakai saat pertama kali mencoba kegiatan baru seperti ski, berkemah, upacara teh, atau tidur di ryokan (スキー初体験 = pengalaman pertama main ski).',
      'Combines 初 (first) + 体験 (hands-on experience). Used when trying a new activity for the very first time such as skiing, camping, or tea ceremony (スキー初体験 = first time skiing).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '雪山[ゆきやま]でのスキー初体験[はつたいけん]', translation: ['pengalaman pertama bermain ski di gunung salju', 'first-time skiing experience in the snowy mountains'] },
        { ja: 'ワクワクする初体験[はつたいけん]', translation: ['pengalaman pertama yang mendebarkan dan seru', 'an exciting first-time experience'] },
      ],
      kanjiLinks: [
        { character: '初', meaning: ['pertama', 'first'] },
        { character: '体', meaning: ['tubuh; langsung', 'body; firsthand'] },
        { character: '験', meaning: ['alami; uji', 'experience; test'] },
      ],
    },
    examples: [
      {
        context: ['Liburan musim dingin', 'Winter vacation'],
        ja: '南国[なんごく]育[そだ]ちの私[わたし]にとって、本物[ほんもの]の雪[ゆき]に触[さわ]ったのは今回[こんかい]が初体験[はつたいけん]でした。',
        translation: ['Bagi saya yang tumbuh di negara tropis, menyentuh salju sungguhan kali ini adalah pengalaman pertama.', 'Having grown up in a tropical country, touching real snow this trip was a first-time experience for me.'],
      },
      {
        context: ['Mencoba lokakarya tradisional', 'Traditional workshop'],
        ja: '京都[きょうと]でろくろを回[まわ]して湯[ゆ]のみを作[つく]る陶芸[とうげい]は、とても楽[たの]しい初体験[はつたいけん]でした。',
        translation: ['Membuat cangkir teh dengan roda tembikar di Kyoto menjadi pengalaman pertama yang sangat seru.', 'Making a teacup on a potter’s wheel in Kyoto was such a fun first-time experience.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 初体験[はつたいけん].', 'Choose the correct reading for 初体験[はつたいけん].'],
        '初体験[はつたいけん]',
        [
          ['はつたいけん', 'はつたいけん'],
          ['しょたいけん', 'しょたいけん'],
          ['はつだいけん', 'はつだいけん'],
          ['はつけいけん', 'はつけいけん'],
        ],
        0,
        [
          ['Benar! 初体験 dibaca はつたいけん (初 di sini kun はつ, beda dengan 初回 しょかい!).', 'Correct! 初体験 is read はつたいけん (kun はつ here, unlike しょ in 初回!).'],
          ['初 pada 初体験 dibaca はつ, bukan しょ.', '初 is read はつ in 初体験, not しょ.'],
          ['体 dibaca たい tanpa tenten.', '体 is unvoiced たい.'],
          ['体 + 験 dibaca たいけん, bukan けいけん.', '体験 is read たいけん, not けいけん.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda baru pertama kali dalam hidup mencoba berkemah di gunung dan tidur di dalam tenda. Lengkapi kalimatnya.', 'For the very first time in your life, you tried camping in the mountains and sleeping in a tent. Complete the sentence.'],
        'テントで寝[ね]るキャンプは私[わたし]にとって（　）でしたが、星空[ほしぞら]がきれいで感動[かんどう]しました。',
        [
          ['初体験[はつたいけん]', '初体験[はつたいけん]'],
          ['忘[わす]れ物[もの]', '忘[わす]れ物[もの]'],
          ['事件[じけん]', '事件[じけん]'],
          ['日誌[にっし]', '日誌[にっし]'],
        ],
        0,
        [
          ['Tepat! 私にとって初体験でした berarti itu pengalaman pertama bagi saya.', 'Spot on! 私にとって初体験でした means it was a first-time experience for me.'],
          ['忘れ物 berarti barang tertinggal.', '忘れ物 means forgotten item.'],
          ['事件 berarti insiden/kasus.', '事件 means incident/case.'],
          ['日誌 berarti buku catatan harian/log.', '日誌 means logbook/diary.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V431',
    meaning: ['sekali; satu kali', 'once; one time'],
    usage: [
      'Menyatakan frekuensi satu kali (一度行ってみる = coba pergi sekali, もう一度 = sekali lagi). Bila digabung dengan も + negatif menjadi 「一度も〜ない」 yang berarti “sama sekali belum/tidak pernah sekali pun”.',
      'Indicates a single occurrence (一度行ってみる = try going once, もう一度 = one more time). With も + negative, 「一度も〜ない」 means “not even once / never”.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '一度[いちど]も行[い]ったことがない', translation: ['belum pernah pergi sekali pun', 'have never been even once'] },
        { ja: 'もう一度[いちど]確認[かくにん]する', translation: ['memeriksa sekali lagi', 'to check one more time'] },
      ],
      kanjiLinks: [
        { character: '一', meaning: ['satu', 'one'] },
        { character: '度', meaning: ['kali; derajat', 'time; degree'] },
      ],
    },
    examples: [
      {
        context: ['Menceritakan tempat yang ingin dikunjungi', 'Dream destination'],
        ja: '北海道[ほっかいどう]にはまだ一度[いちど]も行[い]ったことがないので、いつか雪[ゆき]まつりの時期[じき]に訪[おとず]れたいです。',
        translation: ['Saya belum pernah sekali pun pergi ke Hokkaido, jadi suatu saat ingin berkunjung saat festival salju.', 'I have never been to Hokkaido even once yet, so I want to visit during the Snow Festival someday.'],
      },
      {
        context: ['Meminta pengulangan penjelasan', 'Asking for repetition'],
        ja: 'すみません、今[いま]のところをもう一度[いちど]ゆっくり説明[せつめい]していただけますか。',
        translation: ['Maaf, bisakah Anda menjelaskan bagian barusan sekali lagi secara perlahan?', 'Excuse me, could you please explain that last part slowly one more time?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih kalimat yang tepat untuk menyatakan “saya belum pernah makan natto sekali pun”.', 'Choose the correct sentence for “I have never eaten natto even once”.'],
        '私[わたし]は納豆[なっとう]を（　）食[た]べたことがありません。',
        [
          ['一度[いちど]も', '一度[いちど]も'],
          ['何度[なんど]も', '何度[なんど]も'],
          ['何回[なんかい]か', '何回[なんかい]か'],
          ['今回[こんかい]は', '今回[こんかい]は'],
        ],
        0,
        [
          ['Benar! 「一度も〜ない」 berarti “tidak pernah sekali pun”.', 'Correct! 「一度も〜ない」 means “not even once / never”.'],
          ['何度も biasanya berpasangan dengan kalimat positif (berkali-kali).', '何度も pairs with affirmative verbs (“many times”).'],
          ['何回か berarti “beberapa kali”, tidak cocok dengan bentuk negatif mutlak.', '何回か (“several times”) does not express “never”.'],
          ['今回は berarti “kali ini”.', '今回は means “this time”.'],
        ],
        { skill: 'application' },
      ),
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 一度[いちど].', 'Choose the correct reading for 一度[いちど].'],
        '一度[いちど]',
        [
          ['いちど', 'いちど'],
          ['ひとど', 'ひとど'],
          ['いっと', 'いっと'],
          ['いちと', 'いちと'],
        ],
        0,
        [
          ['Benar! 一度 dibaca いちど (memakai ど bersuara).', 'Correct! 一度 is read いちど (voiced ど).'],
          ['Memakai on-yomi いち, bukan kun ひと.', 'Uses on-yomi いち, not kun ひと.'],
          ['Tidak berubah menjadi いっと.', 'Does not contract to いっと.'],
          ['度 dibaca ど dengan tenten.', '度 is voiced ど.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
    ],
  },
  {
    id: 'V432',
    meaning: ['berkali-kali; berulang kali (menekankan banyaknya)', 'many times; over and over again'],
    usage: [
      'Menekankan bahwa suatu tindakan terjadi sangat sering atau diulang berkali-kali (何度も練習する = berlatih berkali-kali, 何度も同じ映画を見る = menonton film yang sama berulang kali). Partikel も memberi penekanan “begitu seringnya”.',
      'Emphasizes that an action happens repeatedly or many times (何度も練習する = practice over and over). The particle も adds emphasis to the high frequency.',
    ],
    guide: {
      pos: 'adverb',
      collocations: [
        { ja: '何度[なんど]も練習[れんしゅう]する', translation: ['berlatih berkali-kali', 'to practice over and over'] },
        { ja: '何度[なんど]も読[よ]み返[かえ]す', translation: ['membaca ulang berkali-kali', 'to reread many times'] },
      ],
      nuance: [
        {
          compareTerm: '何回か',
          compareReading: 'なんかいか',
          diff: [
            '何度[なんど]も (atau 何回も) memakai も untuk menekankan jumlah yang BANYAK (“berkali-kali / terus-terusan”), sedangkan 何回[なんかい]か memakai か untuk jumlah tak pasti yang relatif sedikit/sedang (“beberapa kali”, sekitar 2–4 kali).',
            '何度[なんど]も uses も to stress high frequency (“many times / repeatedly”), whereas 何回[なんかい]か uses か for a modest, unspecified count (“a few / several times”).',
          ],
        },
      ],
      kanjiLinks: [
        { character: '何', meaning: ['berapa', 'how many'] },
        { character: '度', meaning: ['kali', 'time; occurrence'] },
      ],
    },
    examples: [
      {
        context: ['Latihan pidato', 'Speech practice'],
        ja: '本番[ほんばん]で緊張[きんちょう]しないように、鏡[かがみ]の前[まえ]で何度[なんど]もスピーチの練習[れんしゅう]をしました。',
        translation: ['Agar tidak gugup saat tampil, saya berlatih pidato berkali-kali di depan cermin.', 'So I would not get nervous on stage, I practiced my speech over and over in front of the mirror.'],
      },
      {
        context: ['Buku kesayangan', 'Favorite book'],
        ja: 'この小説[しょうせつ]は本当[ほんとう]に好[す]きで、今[いま]までに何度[なんど]も読[よ]み返[かえ]しています。',
        translation: ['Saya benar-benar menyukai novel ini sampai sejauh ini sudah membacanya ulang berkali-kali.', 'I love this novel so much that I have reread it many times by now.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 何度[なんど]も.', 'Choose the correct reading for 何度[なんど]も.'],
        '何度[なんど]も',
        [
          ['なんども', 'なんども'],
          ['なにども', 'なにども'],
          ['なんとも', 'なんとも'],
          ['なんかいも', 'なんかいも'],
        ],
        0,
        [
          ['Benar! 何度も dibaca なんども.', 'Correct! 何度も is read なんども.'],
          ['何 sebelum 度 dibaca なん, bukan なに.', '何 before 度 is read なん, not なに.'],
          ['なんとも berarti “entah bagaimana / sama sekali (tidak apa-apa)” — beda kanji dan makna!', 'なんとも means “in any way / nothing at all”—different word!'],
          ['なんかいも adalah 何回も (sinonim dekat, tetapi kanjinya 回 bukan 度).', 'なんかいも is 何回も (similar meaning, different kanji 回).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Karena sangat mencintai film itu, Anda sudah menontonnya berulang kali sampai hafal dialognya. Lengkapi kalimatnya.', 'You love that movie so much that you have watched it over and over. Complete the sentence.'],
        'あのアニメ映画[えいが]はセリフを覚[おぼ]えてしまうくらい、映画館[えいがかん]で（　）見[み]ました。',
        [
          ['何度[なんど]も', '何度[なんど]も'],
          ['一度[いちど]も', '一度[いちど]も'],
          ['初回[しょかい]に', '初回[しょかい]に'],
          ['前日[ぜんじつ]に', '前日[ぜんじつ]に'],
        ],
        0,
        [
          ['Tepat! 何度も見ました menekankan menonton berkali-kali.', 'Spot on! 何度も見ました emphasizes watching it many times over.'],
          ['一度も dipakai bersama bentuk negatif (belum pernah sekali pun).', '一度も pairs with negative verbs (“never once”).'],
          ['初回に berarti pada penayangan/sesi pertama.', '初回に means on the first session.'],
          ['前日に berarti sehari sebelumnya.', '前日に means the day before.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V433',
    meaning: ['beberapa kali (sekitar dua–empat kali)', 'several times; a few times'],
    usage: [
      'Menyatakan jumlah kejadian yang tidak disebut persis namun lebih dari sekali dan tidak berlebihan (何回か会ったことがある = pernah bertemu beberapa kali, 何回か練習すれば慣れる = kalau berlatih beberapa kali akan terbiasa).',
      'Indicates an unspecified modest count—more than once, not excessively many (何回か会ったことがある = have met a few times).',
    ],
    guide: {
      pos: 'adverb',
      collocations: [
        { ja: '何回[なんかい]か会[あ]ったことがある', translation: ['pernah bertemu beberapa kali', 'have met a few times'] },
        { ja: '何回[なんかい]か試[ため]してみる', translation: ['mencobanya beberapa kali', 'to try it a few times'] },
      ],
      kanjiLinks: [
        { character: '何', meaning: ['berapa', 'how many'] },
        { character: '回', meaning: ['kali; putaran', 'time; counter for occurrences'] },
      ],
    },
    examples: [
      {
        context: ['Berbicara tentang kota wisata', 'Talking about a destination'],
        ja: '京都[きょうと]には出張[しゅっちょう]で何回[なんかい]か行[い]ったことがありますが、まだ観光[かんこう]はゆっくりできていません。',
        translation: ['Saya pernah pergi ke Kyoto beberapa kali untuk dinas, tetapi belum sempat berwisata santai.', 'I have been to Kyoto a few times on business trips, but I haven’t had time to sightsee yet.'],
      },
      {
        context: ['Mengenalkan kenalan', 'Mentioning an acquaintance'],
        ja: '山田[やまだ]さんとは勉強[べんきょう]会[かい]で何回[なんかい]かお話[はな]ししたことがあります。',
        translation: ['Saya pernah mengobrol beberapa kali dengan Yamada di kelompok belajar.', 'I have spoken with Yamada a few times at study sessions.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 何回[なんかい]か.', 'Choose the correct reading for 何回[なんかい]か.'],
        '何回[なんかい]か',
        [
          ['なんかいか', 'なんかいか'],
          ['なにかいか', 'なにかいか'],
          ['なんがいか', 'なんがいか'],
          ['なんどか', 'なんどか'],
        ],
        0,
        [
          ['Benar! 何回か dibaca なんかいか (回 tetap かい tanpa tenten).', 'Correct! 何回か is read なんかいか (unvoiced かい).'],
          ['何 sebelum 回 dibaca なん, bukan なに.', '何 before 回 is read なん, not なに.'],
          ['なんがい adalah 何階 (lantai berapa)!', 'なんがい is 何階 (which floor)!'],
          ['なんどか adalah 何度か (kanji 度, bukan 回).', 'なんどか is 何度か (different kanji 度).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda tidak sering-sering amat ke restoran itu, hanya pernah mampir beberapa kali bersama rekan kerja. Lengkapi kalimatnya.', 'You don’t go there constantly—just dropped by a few times with coworkers. Complete the sentence.'],
        '駅[えき]の裏[うら]のイタリアンレストランには、同僚[どうりょう]と（　）行[い]ったことがあります。',
        [
          ['何回[なんかい]か', '何回[なんかい]か'],
          ['一度[いちど]も', '一度[いちど]も'],
          ['昨年[さくねん]も', '昨年[さくねん]も'],
          ['過去[かこ]に', '過去[かこ]に'],
        ],
        0,
        [
          ['Tepat! 何回か行ったことがあります berarti pernah pergi beberapa kali.', 'Spot on! 何回か行ったことがあります means have been there a few times.'],
          ['一度も dipakai bersama kalimat negatif (tidak pernah sekali pun).', '一度も requires a negative verb.'],
          ['昨年も berarti tahun lalu juga (kurang cocok dengan 行ったことがある).', '昨年も (“last year too”) does not fit the experience pattern here.'],
          ['過去に berarti di masa lalu, tidak menyatakan frekuensi “beberapa kali”.', '過去に means “in the past”, without expressing “a few times”.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V434',
    meaning: ['kali pertama; sesi perdana; episode perdana', 'first time; first session; premiere episode'],
    usage: [
      'Menyatakan pertemuan, tayangan, pendaftaran, atau putaran pertama dalam suatu rangkaian (初回の授業 = kelas pertama, 初回無料 = gratis untuk pemakaian/sesi pertama, 初回限定 = edisi terbatas cetakan pertama).',
      'Refers to the first session, broadcast, or round in a series (初回の授業 = first class, 初回無料 = free first trial, 初回限定 = first-press limited edition).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '初回[しょかい]の授業[じゅぎょう]', translation: ['pertemuan kelas yang pertama', 'the first class session'] },
        { ja: '初回[しょかい]無料[むりょう]キャンペーン', translation: ['promo gratis untuk pemakaian pertama', 'first-time-free campaign'] },
      ],
      kanjiLinks: [
        { character: '初', meaning: ['pertama; awal', 'first; initial'] },
        { character: '回', meaning: ['kali; sesi', 'time; session'] },
      ],
    },
    examples: [
      {
        context: ['Mendaftar kursus yoga', 'Signing up for a yoga class'],
        ja: 'このヨガ教室[きょうしつ]は初回[しょかい]だけ体験[たいけん]料金[りょうきん]で安[やす]く参加[さんか]できます。',
        translation: ['Di kelas yoga ini, khusus untuk sesi pertama kita bisa ikut dengan tarif uji coba yang murah.', 'At this yoga studio, you can join the first session at a discounted trial rate.'],
      },
      {
        context: ['Menonton serial drama', 'Watching a drama series'],
        ja: '新[あたら]しいドラマの初回[しょかい]がとても面白[おもしろ]かったので、来週[らいしゅう]も必[かなら]ず見[み]ます。',
        translation: ['Episode perdana drama baru itu seru sekali, jadi minggu depan saya pasti menonton lagi.', 'The premiere episode of the new drama was so good that I will definitely watch next week too.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 初回[しょかい].', 'Choose the correct reading for 初回[しょかい].'],
        '初回[しょかい]',
        [
          ['しょかい', 'しょかい'],
          ['はつかい', 'はつかい'],
          ['そかい', 'そかい'],
          ['しょがい', 'しょがい'],
        ],
        0,
        [
          ['Benar! 初回 dibaca しょかい (memakai on-yomi しょ + かい).', 'Correct! 初回 is read しょかい (on-yomi しょ + かい).'],
          ['初 pada 初回 dibaca しょ, bukan はつ (beda dengan 初体験 はつたいけん).', '初 is read しょ in 初回, not はつ.'],
          ['Bukan そかい.', 'Not そかい.'],
          ['回 dibaca かい tanpa tenten.', '回 is unvoiced かい.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Aplikasi musik itu menawarkan gratis bulan pertama khusus pengguna yang baru mendaftar untuk sesi perdana. Lengkapi kalimatnya.', 'The music app offers a free first-time trial for new users. Complete the sentence.'],
        'この動画[どうが]配信[はいしん]サービスは、（　）登録[とうろく]の方[かた]に限[かぎ]り一か月[いっかげつ]無料[むりょう]です。',
        [
          ['初回[しょかい]', '初回[しょかい]'],
          ['前回[ぜんかい]', '前回[ぜんかい]'],
          ['翌日[よくじつ]', '翌日[よくじつ]'],
          ['過去[かこ]', '過去[かこ]'],
        ],
        0,
        [
          ['Tepat! 初回登録 berarti pendaftaran pertama kali.', 'Spot on! 初回登録 means first-time registration.'],
          ['前回 berarti kali sebelumnya.', '前回 means the previous time.'],
          ['翌日 berarti keesokan harinya.', '翌日 means the next day.'],
          ['過去 berarti masa lalu.', '過去 means the past.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V435',
    meaning: ['kali sebelumnya; pertemuan/sesi yang lalu', 'last time; the previous time'],
    usage: [
      'Menunjuk satu kejadian atau sesi tepat sebelum sesi sekarang (前回の会議 = rapat sebelumnya, 前回より上手になった = jadi lebih mahir dari kali lalu). Membentuk trio praktis bersama 今回 (kali ini) dan 次回 (kali berikutnya).',
      'Refers to the occasion or session right before the current one (前回の会議 = the previous meeting, 前回より良い = better than last time). Pairs with 今回 (this time) and 次回 (next time).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '前回[ぜんかい]の会議[かいぎ]のメモ', translation: ['catatan rapat sebelumnya', 'notes from the previous meeting'] },
        { ja: '前回[ぜんかい]より高[たか]い点数[てんすう]', translation: ['nilai yang lebih tinggi daripada kali lalu', 'a higher score than last time'] },
      ],
      kanjiLinks: [
        { character: '前', meaning: ['sebelum', 'previous; before'] },
        { character: '回', meaning: ['kali; sesi', 'time; occasion'] },
      ],
    },
    examples: [
      {
        context: ['Mengevaluasi hasil tes', 'Reviewing test scores'],
        ja: '毎日[まいにち]単語[たんご]を復習[ふくしゅう]したおかげで、前回[ぜんかい]のテストより二十点[にじゅってん]も上[あ]がりました。',
        translation: ['Berkat mengulang kosakata setiap hari, nilai saya naik dua puluh poin dari tes sebelumnya.', 'Thanks to reviewing vocabulary daily, my score jumped twenty points over the previous test.'],
      },
      {
        context: ['Membuka kelas baru', 'Starting a class'],
        ja: 'それでは、前回[ぜんかい]の続[つづ]きから教科書[きょうかしょ]の四十二[よんじゅうに]ページを開[ひら]いてください。',
        translation: ['Kalau begitu, mari lanjutkan dari pertemuan sebelumnya; silakan buka buku paket halaman empat puluh dua.', 'Now let us pick up from last time—please open your textbook to page forty-two.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 前回[ぜんかい].', 'Choose the correct reading for 前回[ぜんかい].'],
        '前回[ぜんかい]',
        [
          ['ぜんかい', 'ぜんかい'],
          ['まえかい', 'まえかい'],
          ['せんかい', 'せんかい'],
          ['ぜんがい', 'ぜんがい'],
        ],
        0,
        [
          ['Benar! 前回 dibaca ぜんかい (hati-hati homofon dengan 全快 = sembuh total!).', 'Correct! 前回 is read ぜんかい (homophone of 全快 = full recovery!).'],
          ['Memakai on-yomi ぜん, bukan kun まえ.', 'Uses on-yomi ぜん, not kun まえ.'],
          ['前 dibaca ぜん dengan tenten.', '前 is voiced ぜん.'],
          ['回 dibaca かい tanpa tenten.', '回 is unvoiced かい.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Guru meminta siswa melanjutkan pembahasan tepat dari materi sesi kemarin/lalu. Lengkapi kalimatnya.', 'The teacher asks the class to continue right from where the previous lesson left off. Complete the sentence.'],
        '今日[きょう]は（　）終[お]わらなかった練習[れんしゅう]問題[もんだい]の続[つづ]きから始[はじ]めましょう。',
        [
          ['前回[ぜんかい]', '前回[ぜんかい]'],
          ['今回[こんかい]', '今回[こんかい]'],
          ['翌日[よくじつ]', '翌日[よくじつ]'],
          ['先々月[せんせんげつ]', '先々月[せんせんげつ]'],
        ],
        0,
        [
          ['Tepat! 前回終わらなかった berarti yang belum selesai pada sesi sebelumnya.', 'Spot on! 前回終わらなかった means what wasn’t finished last time.'],
          ['今回 berarti kali ini (hari ini).', '今回 means this time.'],
          ['翌日 berarti keesokan harinya.', '翌日 means the next day.'],
          ['先々月 berarti dua bulan lalu.', '先々月 means two months ago.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V436',
    meaning: ['kali ini; kesempatan ini', 'this time; on this occasion'],
    usage: [
      'Menunjuk kejadian, proyek, ujian, atau perjalanan yang sedang atau baru saja berlangsung (今回の旅行 = perjalanan kali ini, 今回こそ合格する = kali ini saya pasti lulus!). Lebih rapi daripada 今度 dalam laporan/tulisan.',
      'Refers to the current or just-completed event, trip, or attempt (今回の旅行 = this trip, 今回こそ合格する = I will pass this time for sure!). Cleaner than 今度 in reports and writing.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '今回[こんかい]の旅行[りょこう]', translation: ['perjalanan / wisata kali ini', 'this trip'] },
        { ja: '今回[こんかい]こそ成功[せいこう]させる', translation: ['kali ini harus benar-benar berhasil', 'to make it succeed this time for sure'] },
      ],
      kanjiLinks: [
        { character: '今', meaning: ['sekarang; ini', 'now; this'] },
        { character: '回', meaning: ['kali; sesi', 'time; occasion'] },
      ],
    },
    examples: [
      {
        context: ['Mengevaluasi acara', 'Event wrap-up'],
        ja: '今回[こんかい]の文化祭[ぶんかさい]は天気[てんき]にも恵[めぐ]まれ、大成功[だいせいこう]に終[お]わりました。',
        translation: ['Festival budaya kali ini juga diberkahi cuaca cerah dan berakhir dengan sukses besar.', 'This year’s cultural festival was blessed with great weather and ended in huge success.'],
      },
      {
        context: ['Tekad menghadapi ujian', 'Exam determination'],
        ja: '前回[ぜんかい]は惜[お]しくも不合格[ふごうかく]だったので、今回[こんかい]こそN4に合格[ごうかく]したいです。',
        translation: ['Karena kali lalu sayang sekali belum lulus, kali ini saya benar-benar ingin lulus N4.', 'Last time I narrowly missed passing, so this time I am determined to pass N4.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 今回[こんかい].', 'Choose the correct reading for 今回[こんかい].'],
        '今回[こんかい]',
        [
          ['こんかい', 'こんかい'],
          ['いまかい', 'いまかい'],
          ['こんがい', 'こんがい'],
          ['こんど', 'こんど'],
        ],
        0,
        [
          ['Benar! 今回 dibaca こんかい.', 'Correct! 今回 is read こんかい.'],
          ['Memakai on-yomi こん, bukan kun いま.', 'Uses on-yomi こん, not kun いま.'],
          ['回 dibaca かい tanpa tenten.', '回 is unvoiced かい.'],
          ['こんど adalah 今度 (lain kali / kali ini dalam obrolan santai).', 'こんど is 今度 (next time / this time in speech).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda berterima kasih atas kerja sama seluruh tim dalam proyek yang sedang berjalan ini. Lengkapi kalimatnya.', 'You thank the team for their cooperation on this current project. Complete the sentence.'],
        '（　）のイベント準備[じゅんび]にご協力[きょうりょく]いただき、誠[まこと]にありがとうございました。',
        [
          ['今回[こんかい]', '今回[こんかい]'],
          ['過去[かこ]', '過去[かこ]'],
          ['昔話[むかしばなし]', '昔話[むかしばなし]'],
          ['先々週[せんせんしゅう]', '先々週[せんせんしゅう]'],
        ],
        0,
        [
          ['Tepat! 今回のイベント berarti acara kali ini.', 'Spot on! 今回のイベント means this event.'],
          ['過去 berarti masa lalu secara umum.', '過去 means the past in general.'],
          ['昔話 berarti kisah lama/dongeng.', '昔話 means folktale/old story.'],
          ['先々週 berarti dua minggu lalu.', '先々週 means two weeks ago.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V437',
    meaning: ['sehari sebelumnya; hari sebelum acara (H-1)', 'the day before; the previous day'],
    usage: [
      'Menunjuk satu hari tepat sebelum tanggal acuan tertentu—baik di masa lalu maupun masa depan (出発の前日 = sehari sebelum berangkat, 試験の前日に早寝する = tidur cepat pada H-1 ujian). Berbeda dari 昨日 yang selalu relatif terhadap hari ini.',
      'Refers to the day immediately before a specific reference date, past or future (出発の前日 = the day before departure, 試験の前日 = the day before the exam). Unlike 昨日, which is always relative to today.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '出発[しゅっぱつ]の前日[ぜんじつ]', translation: ['sehari sebelum keberangkatan (H-1)', 'the day before departure'] },
        { ja: '前日[ぜんじつ]までに連絡[れんらく]する', translation: ['menghubungi paling lambat sehari sebelumnya', 'to contact by the day before'] },
      ],
      trap: {
        wrong: ['前日[ぜんじつ]はありがとうございました（＝先日[せんじつ]の意味[いみ]で）', '前日[ぜんじつ]はありがとうございました (meaning “the other day”)'],
        right: ['先日[せんじつ]はありがとうございました ／ 試験[しけん]の前日[ぜんじつ]に準備[じゅんび]した', '先日[せんじつ]はありがとうございました / 試験[しけん]の前日[ぜんじつ]に準備[じゅんび]した'],
        note: [
          'Jangan tertukar antara 前日[ぜんじつ] (sehari tepat sebelum suatu acara/tanggal tertentu) dan 先日[せんじつ] (“beberapa hari yang lalu”, untuk berterima kasih atas pertemuan tempo hari)!',
          'Do not confuse 前日[ぜんじつ] (the day right before a specific event) with 先日[せんじつ] (“the other day”, used when thanking someone for a recent visit)!',
        ],
      },
      kanjiLinks: [
        { character: '前', meaning: ['sebelum', 'before'] },
        { character: '日', meaning: ['hari', 'day'] },
      ],
    },
    examples: [
      {
        context: ['Aturan reservasi hotel', 'Hotel booking policy'],
        ja: '予約[よやく]をキャンセルされる場合[ばあい]は、宿泊[しゅくはく]の前日[ぜんじつ]までにご連絡[れんらく]ください。',
        translation: ['Jika hendak membatalkan reservasi, mohon hubungi kami paling lambat sehari sebelum tanggal menginap.', 'If you need to cancel your reservation, please contact us by the day before your stay.'],
      },
      {
        context: ['Persiapan perjalanan', 'Packing for a trip'],
        ja: '出発[しゅっぱつ]の前日[ぜんじつ]になって慌[あわ]てないよう、荷物[にもつ]は早[はや]めに用意[ようい]しておきました。',
        translation: ['Supaya tidak kelabakan pada H-1 keberangkatan, saya sudah menyiapkan barang bawaan lebih awal.', 'So I wouldn’t scramble the day before departure, I packed my luggage ahead of time.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 前日[ぜんじつ].', 'Choose the correct reading for 前日[ぜんじつ].'],
        '前日[ぜんじつ]',
        [
          ['ぜんじつ', 'ぜんじつ'],
          ['せんじつ', 'せんじつ'],
          ['まえひ', 'まえひ'],
          ['ぜんにち', 'ぜんにち'],
        ],
        0,
        [
          ['Benar! 前日 dibaca ぜんじつ (ぜん bersuara + じつ).', 'Correct! 前日 is read ぜんじつ (voiced ぜん + じつ).'],
          ['せんじつ adalah 先日 (“beberapa hari lalu”).', 'せんじつ is 先日 (“the other day”).'],
          ['Memakai bacaan on ぜんじつ.', 'Uses on-yomi ぜんじつ.'],
          ['ぜんにち adalah 全日 (sepanjang hari / seluruh hari).', 'ぜんにち is 全日 (all day).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Sehari sebelum hari ujian, sebaiknya tidak begadang agar tubuh tetap bugar. Lengkapi kalimatnya.', 'The day before an exam, avoid staying up late so you stay well-rested. Complete the sentence.'],
        '試験[しけん]の（　）は夜更[よふ]かしをせず、しっかり睡眠[すいみん]をとったほうがいいですよ。',
        [
          ['前日[ぜんじつ]', '前日[ぜんじつ]'],
          ['翌日[よくじつ]', '翌日[よくじつ]'],
          ['昨年[さくねん]', '昨年[さくねん]'],
          ['先々週[せんせんしゅう]', '先々週[せんせんしゅう]'],
        ],
        0,
        [
          ['Tepat! 試験の前日 berarti sehari sebelum ujian (H-1).', 'Spot on! 試験の前日 means the day before the exam.'],
          ['翌日 berarti keesokan harinya (sesudah ujian).', '翌日 means the day after.'],
          ['昨年 berarti tahun lalu.', '昨年 means last year.'],
          ['先々週 berarti dua minggu lalu.', '先々週 means two weeks ago.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V438',
    meaning: ['keesokan harinya; hari berikutnya (H+1)', 'the next day; the following day'],
    usage: [
      'Pasangan dari 前日: menunjuk satu hari setelah suatu kejadian atau tanggal tertentu (台風が過ぎた翌日 = keesokan harinya setelah topan berlalu, 注文の翌日に届く = tiba sehari setelah pemesanan). Tidak hanya untuk “besok” dari hari ini (明日).',
      'Counterpart to 前日: refers to the day after a given event or date (台風の翌日 = the day after the typhoon, 注文の翌日に届く = arrives the day after ordering). Distinct from 明日 (tomorrow from today).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '注文[ちゅうもん]の翌日[よくじつ]に届[とど]く', translation: ['tiba pada keesokan hari setelah dipesan', 'to arrive the day after ordering'] },
        { ja: '台風[たいふう]の翌日[よくじつ]', translation: ['keesokan harinya setelah topan', 'the day after the typhoon'] },
      ],
      kanjiLinks: [
        { character: '翌', meaning: ['berikutnya', 'following; next'] },
        { character: '日', meaning: ['hari', 'day'] },
      ],
    },
    examples: [
      {
        context: ['Belanja daring', 'Online shopping'],
        ja: '午前[ごぜん]中[ちゅう]に注文[ちゅうもん]すると、早[はや]ければ翌日[よくじつ]には自宅[じたく]に届[とど]きます。',
        translation: ['Kalau memesan sebelum siang, paling cepat keesokan harinya barang sudah sampai di rumah.', 'If you order in the morning, it arrives at your door as early as the next day.'],
      },
      {
        context: ['Setelah mendaki gunung', 'After hiking'],
        ja: '久[ひさ]しぶりに山登[やまのぼ]りをしたら、翌日[よくじつ]ひどい筋肉痛[きんにくつう]になってしまいました。',
        translation: ['Setelah sekian lama baru mendaki gunung lagi, keesokan harinya otot saya pegal luar biasa.', 'After hiking for the first time in ages, I had terrible muscle soreness the very next day.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 翌日[よくじつ].', 'Choose the correct reading for 翌日[よくじつ].'],
        '翌日[よくじつ]',
        [
          ['よくじつ', 'よくじつ'],
          ['あくるひ', 'あくるひ'],
          ['よくにち', 'よくにち'],
          ['つぎじつ', 'つぎじつ'],
        ],
        0,
        [
          ['Benar! 翌日 dibaca よくじつ (sama seperti 翌朝 よくあさ, 翌月 よくげつ).', 'Correct! 翌日 is read よくじつ (like 翌朝, 翌月).'],
          ['あくるひ ditulis 明くる日 (makna mirip, tetapi bacaan baku 翌日 adalah よくじつ).', 'あくるひ is 明くる日; standard reading of 翌日 is よくじつ.'],
          ['日 di sini dibaca じつ, bukan にち.', '日 is read じつ here, not にち.'],
          ['翌 memakai on-yomi よく.', '翌 uses on-yomi よく.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Badai hujan deras semalaman akhirnya reda, dan pada keesokan harinya langit cerah biru tanpa awan. Lengkapi kalimatnya.', 'The overnight storm passed, and the very next day the sky was crystal blue. Complete the sentence.'],
        '夜中[よなか]に台風[たいふう]が通[とお]り過[す]ぎ、その（　）は雲[くも]ひとつない青空[あおぞら]になりました。',
        [
          ['翌日[よくじつ]', '翌日[よくじつ]'],
          ['前日[ぜんじつ]', '前日[ぜんじつ]'],
          ['昨年[さくねん]', '昨年[さくねん]'],
          ['過去[かこ]', '過去[かこ]'],
        ],
        0,
        [
          ['Tepat! その翌日は berarti “pada keesokan harinya setelah itu”.', 'Spot on! その翌日は means “on the following day”.'],
          ['前日 berarti sehari sebelumnya.', '前日 means the day before.'],
          ['昨年 berarti tahun lalu.', '昨年 means last year.'],
          ['過去 berarti masa lalu.', '過去 means the past.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V439',
    meaning: ['tempat tujuan wisata; kota/daerah yang sedang dikunjungi', 'travel destination; place visited on a trip'],
    usage: [
      'Gabungan 旅 (perjalanan) + 〜先 (tujuan). Merujuk pada tempat atau daerah yang sedang dikunjungi dalam perjalanan wisata (旅先で出会う = bertemu di tempat wisata, 旅先から絵はがきを送る = mengirim kartu pos dari tempat liburan).',
      'Combines 旅 (trip) + 〜先 (destination). Refers to a place one is staying at or visiting while traveling (旅先で出会う = meet while traveling, 旅先から送る = send from one’s trip).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '旅先[たびさき]での出会[であ]い', translation: ['pertemuan berkesan di tempat wisata', 'an encounter while traveling'] },
        { ja: '旅先[たびさき]から絵[え]はがきを送[おく]る', translation: ['mengirim kartu pos dari daerah tujuan liburan', 'to send a postcard from one’s trip'] },
      ],
      kanjiLinks: [
        { character: '旅', meaning: ['perjalanan; wisata', 'travel; journey'] },
        { character: '先', meaning: ['tujuan', 'destination'] },
      ],
    },
    examples: [
      {
        context: ['Kebiasaan saat berlibur', 'Travel habit'],
        ja: '私[わたし]は旅先[たびさき]で必[かなら]ず地元[じもと]のスーパーに寄[よ]って、ご当地[とうち]のお菓子[かし]を探[さが]します。',
        translation: ['Di daerah tujuan wisata, saya selalu mampir ke supermarket lokal untuk mencari camilan khas setempat.', 'Whenever I travel, I always stop by a local supermarket at my destination to look for regional snacks.'],
      },
      {
        context: ['Bertemu orang ramah', 'Meeting kind locals'],
        ja: '旅先[たびさき]で道[みち]に迷[まよ]ったとき、地元[じもと]のおばあさんが親切[しんせつ]に案内[あんない]してくれました。',
        translation: ['Saat tersesat di tempat wisata, seorang nenek setempat dengan ramah mengantar dan menunjukkan jalan.', 'When I got lost at my travel destination, a local grandmother kindly showed me the way.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 旅先[たびさき].', 'Choose the correct reading for 旅先[たびさき].'],
        '旅先[たびさき]',
        [
          ['たびさき', 'たびさき'],
          ['りょせん', 'りょせん'],
          ['たびまえ', 'たびまえ'],
          ['りょさき', 'りょさき'],
        ],
        0,
        [
          ['Benar! 旅先 dibaca たびさき (memakai bacaan kun たび + さき).', 'Correct! 旅先 is read たびさき (kun readings たび + さき).'],
          ['りょ dipakai pada 旅行 (りょこう), bukan 旅先.', 'りょ is used in 旅行, not 旅先.'],
          ['Sufiks tujuan 先 dibaca さき, bukan まえ.', 'Destination suffix 先 is read さき, not まえ.'],
          ['旅 di kata ini dibaca たび.', '旅 is read たび here.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Dari kota yang sedang Anda kunjungi dalam liburan, Anda mengirimkan kartu pos bergambar kepada sahabat. Lengkapi kalimatnya.', 'From the town you are visiting on vacation, you mail a postcard to a friend. Complete the sentence.'],
        '（　）で撮[と]った写真[しゃしん]をプリントして、思い出[おもいで]のアルバムにまとめました。',
        [
          ['旅先[たびさき]', '旅先[たびさき]'],
          ['事件[じけん]', '事件[じけん]'],
          ['日誌[にっし]', '日誌[にっし]'],
          ['卒業[そつぎょう]', '卒業[そつぎょう]'],
        ],
        0,
        [
          ['Tepat! 旅先で撮った写真 berarti foto-foto yang diambil di tempat tujuan wisata.', 'Spot on! 旅先で撮った写真 means photos taken on one’s travels.'],
          ['事件 berarti insiden/kasus kriminal.', '事件 means incident/case.'],
          ['日誌 berarti buku log/jurnal harian.', '日誌 means logbook.'],
          ['卒業 berarti kelulusan sekolah.', '卒業 means graduation.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V440',
    meaning: ['karyawisata; piknik sekolah; darmawisata', 'excursion; school field trip; outing'],
    usage: [
      'Menyatakan perjalanan wisata sehari bersama rombongan sekolah atau TK ke taman, kebun binatang, atau gunung dekat kota (遠足に行く = pergi karyawisata, 遠足のお弁当 = bekal piknik sekolah).',
      'Refers to a day-long school or kindergarten outing to a park, zoo, or nearby hill (遠足に行く = go on a field trip, 遠足のお弁当 = field-trip lunchbox).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '秋[あき]の遠足[えんそく]に行[い]く', translation: ['pergi karyawisata musim gugur', 'to go on an autumn school excursion'] },
        { ja: '遠足[えんそく]のお弁当[べんとう]', translation: ['bekal makan siang karyawisata', 'a field-trip bento lunch'] },
      ],
      kanjiLinks: [
        { character: '遠', meaning: ['jauh', 'far; distant'] },
        { character: '足', meaning: ['kaki; berjalan', 'foot; walk'] },
      ],
    },
    examples: [
      {
        context: ['Kenangan masa SD', 'Elementary school memory'],
        ja: '小学生[しょうがくせい]のころ、遠足[えんそく]の前日[ぜんじつ]はワクワクしすぎていつもなかなか眠[ねむ]れませんでした。',
        translation: ['Waktu SD dulu, sehari sebelum karyawisata saya selalu terlalu bersemangat sampai susah tidur.', 'In elementary school, I was always too excited the night before a field trip to fall asleep.'],
      },
      {
        context: ['Jadwal anak sekolah', 'School schedule'],
        ja: '来週[らいしゅう]の金曜日[きんようび]は動物園[どうぶつえん]への遠足[えんそく]なので、晴[は]れるといいなと思[おも]っています。',
        translation: ['Jumat depan ada karyawisata ke kebun binatang, semoga cuacanya cerah.', 'Next Friday is the school field trip to the zoo, so I hope the weather is sunny.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 遠足[えんそく].', 'Choose the correct reading for 遠足[えんそく].'],
        '遠足[えんそく]',
        [
          ['えんそく', 'えんそく'],
          ['とおあし', 'とおあし'],
          ['えんぞく', 'えんぞく'],
          ['おんそく', 'おんそく'],
        ],
        0,
        [
          ['Benar! 遠足 dibaca えんそく (tanpa tenten pada そ).', 'Correct! 遠足 is read えんそく (unvoiced そ).'],
          ['Memakai bacaan on えん + そく, bukan kun とお + あし.', 'Uses on-yomi えん + そく, not kun readings.'],
          ['足 di sini dibaca そく tanpa tenten.', '足 is unvoiced そく here.'],
          ['おんそく adalah 音速 (kecepatan suara)!', 'おんそく is 音速 (speed of sound)!'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anak-anak SD membawa ransel, botol minum, dan bekal makan siang untuk darmawisata sekolah ke kebun raya. Lengkapi kalimatnya.', 'Elementary students pack backpacks and bentos for a school outing to the botanical garden. Complete the sentence.'],
        '来月[らいげつ]の（　）では、みんなでバスに乗[の]って山[やま]の牧場[ぼくじょう]へ行[い]く予定[よてい]です。',
        [
          ['遠足[えんそく]', '遠足[えんそく]'],
          ['撮影[さつえい]', '撮影[さつえい]'],
          ['事件[じけん]', '事件[じけん]'],
          ['回想[かいそう]', '回想[かいそう]'],
        ],
        0,
        [
          ['Tepat! バスに乗って牧場へ行く遠足 sangat khas karyawisata sekolah.', 'Spot on! A bus outing to a farm is a classic school 遠足.'],
          ['撮影 berarti pemotretan/syuting.', '撮影 means photography/filming.'],
          ['事件 berarti insiden/kasus kriminal.', '事件 means incident/case.'],
          ['回想 berarti mengenang kembali/kilas balik.', '回想 means recollection/flashback.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V441',
    meaning: ['festival; perayaan tradisional meriah', 'festival; traditional celebration'],
    usage: [
      'Menyatakan perayaan tradisional atau festival rakyat yang meriah dengan kios jajanan, kembang api, arak-arakan mikoshi, atau yukata (夏祭り = festival musim panas, お祭りに行く = pergi ke festival). Sering diberi awalan sopan お menjadi お祭り.',
      'Refers to lively traditional or community festivals with food stalls, fireworks, mikoshi parades, or yukata (夏祭り = summer festival, お祭りに行く = go to a festival). Often prefixed with お as お祭り.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '夏[なつ]祭[まつ]りに行[い]く', translation: ['pergi ke festival musim panas', 'to go to a summer festival'] },
        { ja: '地元[じもと]のお祭[まつ]りに参加[さんか]する', translation: ['ikut serta dalam festival daerah setempat', 'to take part in a local festival'] },
      ],
      kanjiLinks: [{ character: '祭', meaning: ['festival; upacara', 'festival; ritual'] }],
    },
    examples: [
      {
        context: ['Liburan musim panas', 'Summer evening'],
        ja: '今年[ことし]の夏[なつ]祭[まつ]りは浴衣[ゆかた]を着[き]て出[で]かけ、屋台[やたい]でたこ焼[や]きやかき氷[ごおり]を食[た]べました。',
        translation: ['Di festival musim panas tahun ini saya mengenakan yukata lalu makan takoyaki dan es serut di kios jajanan.', 'At this year’s summer festival I wore a yukata and ate takoyaki and shaved ice from the stalls.'],
      },
      {
        context: ['Tradisi daerah', 'Local tradition'],
        ja: '秋[あき]になると神社[じんじゃ]で毎年[まいとし]にぎやかなお祭[まつ]りが開[ひら]かれます。',
        translation: ['Setiap musim gugur tiba, festival yang meriah diadakan setiap tahun di kuil Shinto.', 'Every autumn, a lively festival is held at the shrine.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 祭[まつ]り.', 'Choose the correct reading for 祭[まつ]り.'],
        '祭[まつ]り',
        [
          ['まつり', 'まつり'],
          ['さいり', 'さいり'],
          ['まづり', 'まづり'],
          ['ぎょうじ', 'ぎょうじ'],
        ],
        0,
        [
          ['Benar! 祭り dibaca まつり (on-yomi さい dipakai pada kata majemuk seperti 文化祭 ぶんかさい).', 'Correct! 祭り is read まつり (on-yomi さい appears in compounds like 文化祭).'],
          ['さい adalah bacaan on-yomi untuk kata majemuk seperti 文化祭.', 'さい is the on-yomi for compounds like 文化祭.'],
          ['つ tanpa tenten: まつり.', 'Unvoiced つ: まつり.'],
          ['ぎょうじ adalah 行事 (acara/kegiatan rutin).', 'ぎょうじ is 行事 (scheduled event/function).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Malam itu jalanan di depan kuil dipenuhi kios jajanan, suara genderang taiko, dan lampion meriah. Lengkapi kalimatnya.', 'That night the street by the shrine bustled with food stalls, taiko drums, and lanterns. Complete the sentence.'],
        '太鼓[たいこ]の音[おと]が響[ひび]き、神社[じんじゃ]の境内[けいだい]は（　）を楽しむ人[ひと]たちでにぎわっていました。',
        [
          ['お祭[まつ]り', 'お祭[まつ]り'],
          ['日誌[にっし]', '日誌[にっし]'],
          ['忘[わす]れ物[もの]', '忘[わす]れ物[もの]'],
          ['事件[じけん]', '事件[じけん]'],
        ],
        0,
        [
          ['Tepat! Suara taiko dan halaman kuil yang ramai sangat khas お祭り.', 'Spot on! Taiko drums and bustling shrine grounds are classic お祭り scenes.'],
          ['日誌 berarti buku catatan harian/log.', '日誌 means logbook.'],
          ['忘れ物 berarti barang tertinggal.', '忘れ物 means forgotten item.'],
          ['事件 berarti insiden/kasus.', '事件 means incident/case.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V442',
    meaning: ['acara rutin; kegiatan tahunan; upacara sekolah / tradisi', 'event; annual function; scheduled observance'],
    usage: [
      'Menyatakan acara atau tradisi terjadwal yang diselenggarakan sekolah, daerah, atau keluarga secara rutin setiap tahun (学校行事 = acara sekolah seperti upacara masuk/lulus/lomba olahraga, 年中行事 = tradisi tahunan seperti Tahun Baru & Tanabata).',
      'Refers to regular, scheduled events or seasonal observances held by schools, communities, or families (学校行事 = school events, 年中行事 = annual seasonal customs).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '学校[がっこう]の行事[ぎょうじ]に参加[さんか]する', translation: ['mengikuti acara rutin sekolah', 'to participate in a school event'] },
        { ja: '日本[にほん]の年中[ねんちゅう]行事[ぎょうじ]', translation: ['tradisi / perayaan tahunan di Jepang', 'Japan’s annual seasonal events'] },
      ],
      nuance: [
        {
          compareTerm: '祭り',
          compareReading: 'まつり',
          diff: [
            '祭[まつ]り merujuk spesifik pada festival rakyat/kuil yang meriah (kembang api, kios jajanan, arak-arakan), sedangkan 行事[ぎょうじ] adalah istilah payung lebih luas untuk segala acara terjadwal dan seremoni seperti upacara kelulusan, olahraga sekolah, Obon, dan Tahun Baru.',
            '祭[まつ]り specifically evokes lively shrine/town festivals (stalls, parades, fireworks), whereas 行事[ぎょうじ] is the broader umbrella term covering ceremonies, school sports days, graduations, and seasonal observances.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '行', meaning: ['laksanakan; jalan', 'conduct; go'] },
        { character: '事', meaning: ['acara; urusan', 'affair; event'] },
      ],
    },
    examples: [
      {
        context: ['Kalender sekolah', 'School calendar'],
        ja: '入学式[にゅうがくしき]や運動会[うんどうかい]、文化祭[ぶんかさい]など、学校[がっこう]には一年[いちねん]を通[とお]してさまざまな行事[ぎょうじ]があります。',
        translation: ['Mulai dari upacara masuk, hari olahraga, hingga festival budaya, sekolah memiliki beragam acara rutin sepanjang tahun.', 'From entrance ceremonies to sports day and cultural festivals, schools hold various events all year round.'],
      },
      {
        context: ['Tradisi keluarga', 'Family traditions'],
        ja: '大晦日[おおみそか]に年越[としこ]しそばを食[た]べるのは、日本[にほん]の大切[たいせつ]な年中[ねんちゅう]行事[ぎょうじ]の一[ひと]つです。',
        translation: ['Makan soba akhir tahun di malam tahun baru adalah salah satu tradisi tahunan penting di Jepang.', 'Eating year-end soba on New Year’s Eve is one of Japan’s cherished annual customs.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 行事[ぎょうじ].', 'Choose the correct reading for 行事[ぎょうじ].'],
        '行事[ぎょうじ]',
        [
          ['ぎょうじ', 'ぎょうじ'],
          ['こうじ', 'こうじ'],
          ['いきごと', 'いきごと'],
          ['ぎょじ', 'ぎょじ'],
        ],
        0,
        [
          ['Benar! 行事 dibaca ぎょうじ (vokal panjang ぎょう + じ).', 'Correct! 行事 is read ぎょうじ (long ぎょう).'],
          ['こうじ adalah 工事 (pekerjaan konstruksi/perbaikan jalan)!', 'こうじ is 工事 (construction work)!'],
          ['Memakai bacaan on ぎょうじ.', 'Uses on-yomi ぎょうじ.'],
          ['Jangan hilangkan う pada ぎょう.', 'Do not drop the う in ぎょう.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Upacara masuk, lomba olahraga, dan upacara kelulusan termasuk dalam kelompok acara rutin sekolah. Lengkapi kalimatnya.', 'Entrance ceremonies, sports day, and graduation are all scheduled school functions. Complete the sentence.'],
        '保護[ほご]者[しゃ]のみなさま向けに、今年度[こんねんど]の学校[がっこう]（　）の予定表[よていひょう]をお配[くば]りします。',
        [
          ['行事[ぎょうじ]', '行事[ぎょうじ]'],
          ['事件[じけん]', '事件[じけん]'],
          ['忘[わす]れ物[もの]', '忘[わす]れ物[もの]'],
          ['写真集[しゃしんしゅう]', '写真集[しゃしんしゅう]'],
        ],
        0,
        [
          ['Tepat! 学校行事 berarti kegiatan/acara terjadwal sekolah.', 'Spot on! 学校行事 means scheduled school events.'],
          ['事件 berarti insiden/kasus kriminal.', '事件 means incident/case.'],
          ['忘れ物 berarti barang tertinggal.', '忘れ物 means forgotten item.'],
          ['写真集 berarti buku kumpulan foto.', '写真集 means photo book.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V443',
    meaning: ['kejadian; peristiwa (netral: senang, kecil, maupun tak terduga)', 'event; happening; occurrence (neutral)'],
    usage: [
      'Menyatakan segala peristiwa atau kejadian yang dialami dalam hidup—bisa menyenangkan, menyentuh, sepele, atau mengejutkan (うれしい出来事 = kejadian membahagiakan, 忘れられない出来事 = peristiwa tak terlupakan, 毎日の出来事を日記に書く = menulis kejadian harian di buku harian).',
      'Covers any happening or event in daily life—happy, touching, ordinary, or unexpected (うれしい出来事 = happy event, 忘れられない出来事 = unforgettable event).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '忘[わす]れられない出来事[できごと]', translation: ['peristiwa yang tak terlupakan', 'an unforgettable event'] },
        { ja: '今日[きょう]あった出来事[できごと]を話[はな]す', translation: ['menceritakan kejadian yang dialami hari ini', 'to talk about what happened today'] },
      ],
      nuance: [
        {
          compareTerm: '事件',
          compareReading: 'じけん',
          diff: [
            '出来事[できごと] bersifat netral dan luas—cocok untuk hal baik maupun biasa (kejadian lucu di sekolah, pertemuan tak terduga), sedangkan 事件[じけん] hampir selalu merujuk pada insiden serius, tindak kriminal, atau skandal yang masuk berita.',
            '出来事[できごと] is neutral and broad—great for happy or everyday happenings—whereas 事件[じけん] almost always refers to a serious incident, crime, or scandal in the news.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '出', meaning: ['muncul', 'come out'] },
        { character: '来', meaning: ['datang; terjadi', 'come; occur'] },
        { character: '事', meaning: ['perkara; hal', 'matter; thing'] },
      ],
    },
    examples: [
      {
        context: ['Menulis buku harian', 'Keeping a journal'],
        ja: '毎晩[まいばん]寝[ね]る前[まえ]に、その日[ひ]にあったうれしかった出来事[できごと]を三[みっ]つノートに書[か]いています。',
        translation: ['Setiap malam sebelum tidur, saya menuliskan tiga kejadian menyenangkan yang terjadi hari itu di buku catatan.', 'Every night before bed, I jot down three happy things that happened that day in my notebook.'],
      },
      {
        context: ['Berbagi cerita keluarga', 'Family dinner'],
        ja: '夕食[ゆうしょく]の時間[じかん]に、学校[がっこう]や職場[しょくば]での出来事[できごと]をみんなで話[はな]し合[あ]います。',
        translation: ['Saat makan malam, kami sekeluarga saling bercerita tentang kejadian di sekolah maupun kantor.', 'Over dinner, our family talks together about what happened at school and work.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 出来事[できごと].', 'Choose the correct reading for 出来事[できごと].'],
        '出来事[できごと]',
        [
          ['できごと', 'できごと'],
          ['しゅつらいじ', 'しゅつらいじ'],
          ['できこと', 'できこと'],
          ['でくごと', 'でくごと'],
        ],
        0,
        [
          ['Benar! 出来事 dibaca できごと (事 mengalami rendaku menjadi ごと).', 'Correct! 出来事 is read できごと (事 voices to ごと).'],
          ['出来事 memakai bacaan jukujikun でき + ごと, bukan on-yomi.', 'Uses the reading でき + ごと, not on-yomi.'],
          ['事 di sini bersuara ごと, bukan こと.', '事 is voiced ごと here, not こと.'],
          ['出来 dibaca でき, bukan でく.', '出来 is read でき, not でく.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda menulis tentang peristiwa hangat dan membahagiakan saat anjing kecil tersesat berhasil dipertemukan kembali dengan pemiliknya. Pilih kata yang paling tepat.', 'You write about the heartwarming happening when a lost puppy was reunited with its owner. Choose the best word.'],
        '迷子[まいご]の子犬[こいぬ]が無事[ぶじ]に飼[か]い主[ぬし]の見[み]つかったことは、町[まち]のみんなにとってとてもうれしい（　）でした。',
        [
          ['出来事[できごと]', '出来事[できごと]'],
          ['事件[じけん]', '事件[じけん]'],
          ['忘[わす]れ物[もの]', '忘[わす]れ物[もの]'],
          ['日誌[にっし]', '日誌[にっし]'],
        ],
        0,
        [
          ['Tepat! うれしい出来事 alami untuk peristiwa yang menyenangkan.', 'Spot on! うれしい出来事 naturally fits a happy event.'],
          ['事件 merujuk pada kasus kriminal/insiden serius, tidak cocok dengan うれしい.', '事件 refers to a crime or serious incident, clashing with うれしい.'],
          ['忘れ物 berarti barang tertinggal.', '忘れ物 means forgotten item.'],
          ['日誌 berarti buku log/jurnal.', '日誌 means logbook.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V444',
    meaning: ['insiden; kasus (kriminal / serius / mengejutkan)', 'incident; case (criminal / serious)'],
    usage: [
      'Menyatakan kejadian luar biasa yang berdampak besar atau melanggar hukum, terutama kasus kriminal dan investigasi polisi (事件が起きる = terjadi insiden/kasus, 事件を解決する = memecahkan kasus, 殺人事件 = kasus pembunuhan).',
      'Refers to a serious, unusual, or criminal incident, especially police investigations and news reports (事件が起きる = an incident occurs, 事件を解決する = solve a case).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '事件[じけん]が起[お]きる', translation: ['terjadi suatu insiden / kasus', 'an incident / crime occurs'] },
        { ja: '難[むずか]しい事件[じけん]を解決[かいけつ]する', translation: ['memecahkan kasus yang rumit', 'to solve a difficult case'] },
      ],
      kanjiLinks: [
        { character: '事', meaning: ['perkara', 'matter; affair'] },
        { character: '件', meaning: ['kasus; butir', 'case; item'] },
      ],
    },
    examples: [
      {
        context: ['Novel detektif', 'Mystery novel'],
        ja: 'この推理[すいり]小説[しょうせつ]では、名探偵[めいたんてい]がわずか一晩[ひとばん]で複雑[ふくざつ]な事件[じけん]を解決[かいけつ]します。',
        translation: ['Dalam novel detektif ini, sang detektif ulung memecahkan kasus rumit hanya dalam semalam.', 'In this mystery novel, the brilliant detective solves a complex case in a single night.'],
      },
      {
        context: ['Laporan berita', 'News broadcast'],
        ja: '警察[けいさつ]は昨夜[ゆうべ]駅前[えきまえ]で起[お]きた事件[じけん]について、目撃者[もくげきしゃ]から話[はなし]を聞[き]いています。',
        translation: ['Polisi sedang meminta keterangan saksi mata terkait insiden yang terjadi di depan stasiun tadi malam.', 'Police are interviewing witnesses about the incident that occurred in front of the station last night.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 事件[じけん].', 'Choose the correct reading for 事件[じけん].'],
        '事件[じけん]',
        [
          ['じけん', 'じけん'],
          ['しけん', 'しけん'],
          ['ことけん', 'ことけん'],
          ['じげん', 'じげん'],
        ],
        0,
        [
          ['Benar! 事件 dibaca じけん (じ dengan tenten, けん tanpa tenten).', 'Correct! 事件 is read じけん (voiced じ, unvoiced けん).'],
          ['しけん adalah 試験 (ujian)!', 'しけん is 試験 (exam)!'],
          ['Memakai bacaan on じけん.', 'Uses on-yomi じけん.'],
          ['じげん adalah 次元 (dimensi).', 'じげん is 次元 (dimension).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Polisi tengah menyelidiki kasus pencurian yang terjadi di museum malam tadi. Lengkapi kalimatnya.', 'Police are investigating the theft case at the museum last night. Complete the sentence.'],
        '美術館[びじゅつかん]で高価[こうか]な絵[え]が盗[ぬす]まれるという大[おお]きな（　）が起[お]きました。',
        [
          ['事件[じけん]', '事件[じけん]'],
          ['行事[ぎょうじ]', '行事[ぎょうじ]'],
          ['遠足[えんそく]', '遠足[えんそく]'],
          ['お祭[まつ]り', 'お祭[まつ]り'],
        ],
        0,
        [
          ['Tepat! 盗まれる事件 yang melibatkan polisi dan tindak pidana memakai 事件.', 'Spot on! A museum theft is a classic criminal 事件.'],
          ['行事 berarti acara rutin/upacara.', '行事 means scheduled event.'],
          ['遠足 berarti karyawisata sekolah.', '遠足 means school field trip.'],
          ['お祭り berarti festival meriah.', 'お祭り means festival.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V445',
    meaning: ['buku foto; kumpulan / album foto terbitan', 'photo book; photo collection'],
    usage: [
      'Gabungan 写真 (foto) + 〜集 (kumpulan karya). Merujuk pada buku terbitan yang berisi kumpulan karya fotografer tentang alam, satwa, kota, atau figur publik (風景の写真集 = buku foto pemandangan, 写真集を出版する = menerbitkan buku foto).',
      'Combines 写真 (photo) + 〜集 (collection). Refers to a published book of photographs of nature, wildlife, places, or public figures (風景の写真集 = landscape photo book).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '風景[ふうけい]の写真集[しゃしんしゅう]', translation: ['buku kumpulan foto pemandangan', 'a landscape photo book'] },
        { ja: '写真集[しゃしんしゅう]を出版[しゅっぱん]する', translation: ['menerbitkan buku foto', 'to publish a photo book'] },
      ],
      kanjiLinks: [
        { character: '写', meaning: ['salin; potret', 'copy; photograph'] },
        { character: '真', meaning: ['nyata; asli', 'true; real'] },
        { character: '集', meaning: ['kumpulan', 'collection'] },
      ],
    },
    examples: [
      {
        context: ['Di toko buku seni', 'At an art bookstore'],
        ja: '世界中[せかいじゅう]の美[うつく]しい星空[ほしぞら]を集[あつ]めた写真集[しゃしんしゅう]を買[か]って、部屋[へや]に飾[かざ]っています。',
        translation: ['Saya membeli buku kumpulan foto langit berbintang indah dari seluruh dunia lalu memajangnya di kamar.', 'I bought a photo book of stunning starry skies from around the world and display it in my room.'],
      },
      {
        context: ['Karya fotografer favorit', 'Favorite photographer'],
        ja: '好[す]きな写真家[しゃしんか]が北海道[ほっかいどう]の野生[やせい]動物[どうぶつ]を撮[と]った新[あたら]しい写真集[しゃしんしゅう]を出[だ]しました。',
        translation: ['Fotografer favorit saya merilis buku foto terbaru berisi satwa liar Hokkaido.', 'My favorite photographer released a new photo collection of Hokkaido wildlife.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 写真集[しゃしんしゅう].', 'Choose the correct reading for 写真集[しゃしんしゅう].'],
        '写真集[しゃしんしゅう]',
        [
          ['しゃしんしゅう', 'しゃしんしゅう'],
          ['しゃしんあつめ', 'しゃしんあつめ'],
          ['しゃしんじゅう', 'しゃしんじゅう'],
          ['しゃしんしゅ', 'しゃしんしゅ'],
        ],
        0,
        [
          ['Benar! 写真集 dibaca しゃしんしゅう (集 = しゅう dengan vokal panjang).', 'Correct! 写真集 is read しゃしんしゅう (long しゅう).'],
          ['集 sebagai sufiks “kumpulan karya” memakai on-yomi しゅう (seperti 詩集 ししゅう).', 'Suffix 集 (“collection”) uses on-yomi しゅう.'],
          ['集 dibaca しゅう tanpa tenten.', '集 is unvoiced しゅう.'],
          ['Jangan hilangkan う pada しゅう.', 'Do not drop the う in しゅう.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Di rak seni toko buku itu tersusun rapi buku kumpulan foto bangunan bersejarah Kyoto. Lengkapi kalimatnya.', 'The bookstore’s art shelf displays a photo collection of historic Kyoto architecture. Complete the sentence.'],
        '京都[きょうと]の古[ふる]いお寺[てら]や庭園[ていえん]の四季[しき]を収[おさ]めた（　）をプレゼントに選[えら]びました。',
        [
          ['写真集[しゃしんしゅう]', '写真集[しゃしんしゅう]'],
          ['日誌[にっし]', '日誌[にっし]'],
          ['昔話[むかしばなし]', '昔話[むかしばなし]'],
          ['遠足[えんそく]', '遠足[えんそく]'],
        ],
        0,
        [
          ['Tepat! Buku hadiah berisi foto empat musim kuil dan taman adalah 写真集.', 'Spot on! A gift book collecting seasonal photos of temples and gardens is a 写真集.'],
          ['日誌 berarti buku log/jurnal kerja.', '日誌 means logbook.'],
          ['昔話 berarti cerita rakyat/dongeng.', '昔話 means folktale.'],
          ['遠足 berarti karyawisata.', '遠足 means school field trip.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V446',
    meaning: ['pemotretan; pengambilan gambar / syuting; memotret', 'photography; filming; to photograph / shoot'],
    usage: [
      'Lebih resmi dan teknis daripada 写真を撮る, mencakup pemotretan foto maupun perekaman video/film (記念撮影 = foto kenang-kenangan bersama, 撮影禁止 = dilarang memotret/merekam, 映画の撮影 = syuting film).',
      'More formal/broad than 写真を撮る, covering both still photography and video/movie filming (記念撮影 = group commemorative photo, 撮影禁止 = no photography/filming).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '記念[きねん]撮影[さつえい]をする', translation: ['berfoto kenang-kenangan bersama', 'to take a commemorative photo'] },
        { ja: '館内[かんない]は撮影[さつえい]禁止[きんし]です', translation: ['di dalam gedung dilarang memotret/merekam', 'photography is prohibited inside'] },
      ],
      kanjiLinks: [
        { character: '撮', meaning: ['potret; rekam', 'take a photo; film'] },
        { character: '影', meaning: ['bayangan; citra', 'shadow; image'] },
      ],
    },
    examples: [
      {
        context: ['Di dalam museum seni', 'Inside an art museum'],
        ja: 'この展示室[てんじしつ]の作品[さくひん]は、フラッシュを使[つか]わなければ写真[しゃしん]撮影[さつえい]ができます。',
        translation: ['Karya di ruang pameran ini boleh difoto asalkan tidak menggunakan lampu kilat.', 'You may photograph the works in this gallery as long as you do not use flash.'],
      },
      {
        context: ['Acara kelulusan', 'Graduation day'],
        ja: '式[しき]が終[お]わったあと、桜[さくら]の木[き]の下[した]でクラス全員[ぜんいん]で記念[きねん]撮影[さつえい]をしました。',
        translation: ['Seusai upacara, seluruh anggota kelas berfoto kenang-kenangan bersama di bawah pohon sakura.', 'After the ceremony, the whole class took a commemorative group photo under the cherry trees.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 撮影[さつえい].', 'Choose the correct reading for 撮影[さつえい].'],
        '撮影[さつえい]',
        [
          ['さつえい', 'さつえい'],
          ['とるかげ', 'とるかげ'],
          ['さっえい', 'さっえい'],
          ['ざつえい', 'ざつえい'],
        ],
        0,
        [
          ['Benar! 撮影 dibaca さつえい.', 'Correct! 撮影 is read さつえい.'],
          ['Memakai bacaan on さつ + えい, bukan kun とる + かげ.', 'Uses on-yomi さつ + えい, not kun readings.'],
          ['Tetap さつえい (tidak memakai っ kecil).', 'Stays さつえい without small っ.'],
          ['撮 dibaca さつ tanpa tenten.', '撮 is unvoiced さつ.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Di pintu masuk pameran bersejarah terpampang tanda larangan mengambil foto maupun video. Lengkapi kalimatnya.', 'At the entrance to the historic exhibit, a sign prohibits taking photos or video. Complete the sentence.'],
        '展示物[てんじぶつ]保護[ほご]のため、このエリアでのカメラ（　）はご遠慮[えんりょ]ください。',
        [
          ['撮影[さつえい]', '撮影[さつえい]'],
          ['成長[せいちょう]', '成長[せいちょう]'],
          ['卒業[そつぎょう]', '卒業[そつぎょう]'],
          ['入学[にゅうがく]', '入学[にゅうがく]'],
        ],
        0,
        [
          ['Tepat! カメラ撮影はご遠慮ください adalah papan pemberitahuan baku di museum Jepang.', 'Spot on! カメラ撮影はご遠慮ください is standard museum signage in Japan.'],
          ['成長 berarti pertumbuhan.', '成長 means growth.'],
          ['卒業 berarti kelulusan.', '卒業 means graduation.'],
          ['入学 berarti masuk sekolah.', '入学 means school admission.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V447',
    meaning: ['catatan; rekaman; rekor (olahraga); mendokumentasikan', 'record; documentation; athletic record; to record'],
    usage: [
      'Menyatakan catatan/dokumentasi tertulis, foto, maupun data (記録に残す = mengabadikan dalam catatan, 成長を記録する = mencatat perkembangan), sekaligus berarti “rekor” dalam olahraga/cuaca (世界記録 = rekor dunia, 記録を更新する = memecahkan rekor).',
      'Means a written/digital record or log (記録に残す = keep on record, 記録する = document), and also an athletic/weather record (世界記録 = world record, 記録を更新する = break a record).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '旅[たび]の思[おも]い出[で]を記録[きろく]に残[のこ]す', translation: ['mendokumentasikan kenangan perjalanan dalam catatan', 'to keep travel memories on record'] },
        { ja: '自己[じこ]ベストの記録[きろく]を更新[こうしん]する', translation: ['memecahkan rekor pribadi terbaik', 'to break one’s personal-best record'] },
      ],
      kanjiLinks: [
        { character: '記', meaning: ['catat; tulis', 'write down'] },
        { character: '録', meaning: ['rekam; arsip', 'record; register'] },
      ],
    },
    examples: [
      {
        context: ['Mencatat perkembangan belajar', 'Tracking study progress'],
        ja: '毎日[まいにち]の勉強[べんきょう]時間[じかん]をアプリに記録[きろく]すると、モチベーションが続[つづ]きやすくなります。',
        translation: ['Jika mencatat durasi belajar setiap hari di aplikasi, motivasi jadi lebih mudah terjaga.', 'Logging your daily study hours in an app makes it much easier to keep your motivation up.'],
      },
      {
        context: ['Lomba lari', 'Track meet'],
        ja: '練習[れんしゅう]の成果[せいか]が出[で]て、今日[きょう]のマラソン大会[たいかい]で自分[じぶん]の新[しん]記録[きろく]を出[だ]しました！',
        translation: ['Hasil latihan berbuah manis—di lomba maraton hari ini saya mencetak rekor baru pribadi!', 'My training paid off—I set a new personal record at today’s marathon!'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 記録[きろく].', 'Choose the correct reading for 記録[きろく].'],
        '記録[きろく]',
        [
          ['きろく', 'きろく'],
          ['きおく', 'きおく'],
          ['ぎろく', 'ぎろく'],
          ['きとく', 'きとく'],
        ],
        0,
        [
          ['Benar! 記録 dibaca きろく (bedakan dengan 記憶 きおく = ingatan di kepala!).', 'Correct! 記録 is read きろく (distinct from 記憶 きおく = memory in one’s mind!).'],
          ['きおく adalah 記憶 (daya ingat/memori otak).', 'きおく is 記憶 (memory).'],
          ['記 dibaca き tanpa tenten.', '記 is unvoiced き.'],
          ['録 dibaca ろく, bukan とく.', '録 is read ろく, not とく.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Agar bisa melihat kembali pertumbuhan tanaman tomat setiap minggu, siswa mencatat tinggi dan fotonya di buku catatan. Lengkapi kalimatnya.', 'To track the tomato plant’s growth each week, students document its height in a notebook. Complete the sentence.'],
        '理科[りか]の授業[じゅぎょう]で、アサガオの成長[せいちょう]を毎日[まいにち]観察[かんさつ]してノートに（　）しています。',
        [
          ['記録[きろく]', '記録[きろく]'],
          ['卒業[そつぎょう]', '卒業[そつぎょう]'],
          ['入学[にゅうがく]', '入学[にゅうがく]'],
          ['回想[かいそう]', '回想[かいそう]'],
        ],
        0,
        [
          ['Tepat! ノートに記録しています berarti mendokumentasikan/mencatatnya di buku catatan.', 'Spot on! ノートに記録しています means documenting it in a notebook.'],
          ['卒業 berarti lulus sekolah.', '卒業 means graduation.'],
          ['入学 berarti masuk sekolah.', '入学 means enrollment.'],
          ['回想 berarti mengenang masa lalu.', '回想 means reminiscing.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V448',
    meaning: ['buku catatan harian resmi; buku log (kelas / kerja / riset)', 'daily log; logbook; journal (school / work / field)'],
    usage: [
      'Berbeda dari 日記 (buku harian pribadi/curhat), 日誌 adalah catatan harian formal atau faktual tentang aktivitas kelas, kerja, penelitian, atau pelayaran (学級日誌 = buku piket/jurnal kelas, 業務日誌 = log harian kerja, 観察日誌 = catatan observasi).',
      'Unlike a personal diary (日記), 日誌 is a factual or official daily log for school duties, work, research, or voyages (学級日誌 = class logbook, 業務日誌 = daily work log).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '学級[がっきゅう]日誌[にっし]をつける', translation: ['mengisi buku jurnal / log harian kelas', 'to fill out the class logbook'] },
        { ja: '業務[ぎょうむ]日誌[にっし]を提出[ていしゅつ]する', translation: ['menyerahkan laporan log kerja harian', 'to submit the daily work log'] },
      ],
      kanjiLinks: [
        { character: '日', meaning: ['hari', 'day'] },
        { character: '誌', meaning: ['catatan; jurnal', 'journal; record'] },
      ],
    },
    examples: [
      {
        context: ['Piket kelas di sekolah Jepang', 'School class duty'],
        ja: '今日[きょう]の日直[にっちょく]当番[とうばん]なので、放課後[ほうかご]に学級[がっきゅう]日誌[にっし]を書[か]いて先生[せんせい]に出[だ]しました。',
        translation: ['Karena hari ini giliran piket harian saya, sepulang sekolah saya mengisi buku jurnal kelas lalu menyerahkannya kepada guru.', 'Since I am on daily class duty today, I wrote up the class logbook after school and handed it to the teacher.'],
      },
      {
        context: ['Kerja lapangan / magang', 'Internship'],
        ja: 'インターンシップ中[ちゅう]は、毎日[まいにち]学[まな]んだことを実習[じっしゅう]日誌[にっし]にまとめています。',
        translation: ['Selama magang, setiap hari saya merangkum hal yang dipelajari ke dalam buku log praktik.', 'During my internship, I summarize what I learn each day in my training logbook.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 日誌[にっし].', 'Choose the correct reading for 日誌[にっし].'],
        '日誌[にっし]',
        [
          ['にっし', 'にっし'],
          ['にちし', 'にちし'],
          ['にっき', 'にっき'],
          ['にっじ', 'にっじ'],
        ],
        0,
        [
          ['Benar! 日誌 dibaca にっし (dengan っ kecil + し tanpa tenten).', 'Correct! 日誌 is read にっし (small っ + unvoiced し).'],
          ['日 + 誌 berasimilasi menjadi にっし, bukan にちし.', '日 + 誌 assimilates to にっし, not にちし.'],
          ['にっき adalah 日記 (buku harian pribadi).', 'にっき is 日記 (personal diary).'],
          ['誌 dibaca し tanpa tenten.', '誌 is unvoiced し.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Setiap selesai shift kerja, staf menulis catatan serah terima di buku log kerja harian. Lengkapi kalimatnya.', 'At the end of every shift, staff enter handover notes in the daily work log. Complete the sentence.'],
        '次[つぎ]の担当者[たんとうしゃ]に引[ひ]き継[つ]ぐため、仕事[しごと]の終[お]わりに業務[ぎょうむ]（　）を記入[きにゅう]します。',
        [
          ['日誌[にっし]', '日誌[にっし]'],
          ['写真集[しゃしんしゅう]', '写真集[しゃしんしゅう]'],
          ['昔話[むかしばなし]', '昔話[むかしばなし]'],
          ['思[おも]い出[で]話[ばなし]', '思[おも]い出[で]話[ばなし]'],
        ],
        0,
        [
          ['Tepat! 業務日誌 berarti buku log/jurnal kerja harian.', 'Spot on! 業務日誌 means daily work logbook.'],
          ['写真集 berarti buku kumpulan foto.', '写真集 means photo book.'],
          ['昔話 berarti dongeng/kisah lama.', '昔話 means folktale.'],
          ['思い出話 berarti obrolan kenangan.', '思い出話 means reminiscing story.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V449',
    meaning: ['kelulusan; lulus (dari sekolah / universitas)', 'graduation; to graduate'],
    usage: [
      'Menyatakan tamat dari jenjang pendidikan (大学を卒業する = lulus universitas, 卒業式 = upacara wisuda/kelulusan). Perhatian penting: nama sekolah yang ditinggalkan ditandai partikel を (大学を卒業する), BUKAN から!',
      'Refers to completing a school or university program (大学を卒業する = graduate from university, 卒業式 = graduation ceremony). Key grammar point: takes を (大学を卒業する), NOT から!',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '大学[だいがく]を卒業[そつぎょう]する', translation: ['lulus dari universitas', 'to graduate from university'] },
        { ja: '卒業[そつぎょう]式[しき]に出席[しゅっせき]する', translation: ['menghadiri upacara kelulusan / wisuda', 'to attend a graduation ceremony'] },
      ],
      trap: {
        wrong: ['来年[らいねん]の三月[さんがつ]に大学[だいがく]から卒業[そつぎょう]します', '来年[らいねん]の三月[さんがつ]に大学[だいがく]から卒業[そつぎょう]します'],
        right: ['来年[らいねん]の三月[さんがつ]に大学[だいがく]を卒業[そつぎょう]します', '来年[らいねん]の三月[さんがつ]に大学[だいがく]を卒業[そつぎょう]します'],
        note: [
          'Berbeda dari bahasa Indonesia (“lulus DARI”) dan Inggris (“graduate FROM”), 卒業[そつぎょう]する memakai partikel を (高校を卒業する / 大学を卒業する), seperti verba meninggalkan tempat (家を出る).',
          'Unlike English (“graduate FROM”), 卒業[そつぎょう]する takes the particle を (高校を卒業する / 大学を卒業する), just like leaving a place (家を出る).',
        ],
      },
      kanjiLinks: [
        { character: '卒', meaning: ['tamat; selesai', 'finish; graduate'] },
        { character: '業', meaning: ['studi; bidang', 'study; profession'] },
      ],
    },
    examples: [
      {
        context: ['Rencana setelah lulus', 'Post-graduation plans'],
        ja: '来年[らいねん]の春[はる]に大学[だいがく]を卒業[そつぎょう]したら、東京[とうきょう]のIT企業[きぎょう]で働[はたら]く予定[よてい]です。',
        translation: ['Setelah lulus universitas musim semi tahun depan, saya berencana bekerja di perusahaan IT di Tokyo.', 'After graduating from university next spring, I plan to work at an IT company in Tokyo.'],
      },
      {
        context: ['Kenangan kelulusan', 'Graduation memory'],
        ja: '卒業[そつぎょう]アルバムを開[ひら]くたびに、高校[こうこう]時代[じだい]の部活[ぶかつ]の思い出[おもいで]がよみがえります。',
        translation: ['Setiap kali membuka buku tahunan kelulusan, kenangan ekskul semasa SMA kembali terbayang.', 'Every time I open my graduation yearbook, memories of high school club activities come rushing back.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih partikel yang benar untuk “lulus dari SMA” dalam bahasa Jepang.', 'Choose the right particle for “graduated from high school” in Japanese.'],
        '私[わたし]は三年前[さんねんまえ]に地元[じもと]の高校[こうこう]（　）卒業[そつぎょう]しました。',
        [
          ['を', 'を'],
          ['から', 'から'],
          ['に', 'に'],
          ['で', 'で'],
        ],
        0,
        [
          ['Benar! Pola bakunya adalah 「学校を卒業する」 memakai partikel を.', 'Correct! The standard pattern is 「学校を卒業する」 with を.'],
          ['から adalah kesalahan umum karena pengaruh “dari/from”—pakailah を.', 'から is a classic interference mistake from “from”—use を instead.'],
          ['に dipakai untuk 入学する (masuk ke sekolah), bukan 卒業する.', 'に goes with 入学する (entering school), not 卒業する.'],
          ['で tidak dipakai di antara nama sekolah dan 卒業する.', 'で is not used between the school name and 卒業する.'],
        ],
        { skill: 'form' },
      ),
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 卒業[そつぎょう].', 'Choose the correct reading for 卒業[そつぎょう].'],
        '卒業[そつぎょう]',
        [
          ['そつぎょう', 'そつぎょう'],
          ['そっきょう', 'そっきょう'],
          ['ぞつぎょう', 'ぞつぎょう'],
          ['そつごう', 'そつごう'],
        ],
        0,
        [
          ['Benar! 卒業 dibaca そつぎょう.', 'Correct! 卒業 is read そつぎょう.'],
          ['Tidak berubah menjadi っ; tetap そつぎょう.', 'Does not assimilate to っ; stays そつぎょう.'],
          ['卒 dibaca そつ tanpa tenten.', '卒 is unvoiced そつ.'],
          ['業 dibaca ぎょう, bukan ごう.', '業 is read ぎょう, not ごう.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
    ],
  },
  {
    id: 'V450',
    meaning: ['masuk sekolah / universitas; penerimaan siswa baru', 'school admission; enrollment; to enter school'],
    usage: [
      'Lawan kata 卒業. Menyatakan masuk/terdaftar ke jenjang pendidikan baru (大学に入学する = masuk universitas, 入学式 = upacara penerimaan siswa baru, 入学試験 = ujian masuk). Perhatikan partikelnya memakai に (大学に入学する).',
      'Antonym of 卒業. Refers to entering a new school or university (大学に入学する = enroll in university, 入学式 = entrance ceremony). Note that it takes the particle に.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '大学[だいがく]に入学[にゅうがく]する', translation: ['masuk / diterima kuliah di universitas', 'to enter / enroll in a university'] },
        { ja: '入学[にゅうがく]式[しき]の記念[きねん]写真[しゃしん]', translation: ['foto kenangan upacara masuk sekolah', 'entrance-ceremony commemorative photo'] },
      ],
      kanjiLinks: [
        { character: '入', meaning: ['masuk', 'enter'] },
        { character: '学', meaning: ['belajar; sekolah', 'study; school'] },
      ],
    },
    examples: [
      {
        context: ['Musim semi di Jepang', 'Spring in Japan'],
        ja: '日本[にほん]では四月[しがつ]の桜[さくら]が咲[さ]く季節[きせつ]に、多[おお]くの学校[がっこう]で入学[にゅうがく]式[しき]が行[おこな]われます。',
        translation: ['Di Jepang, upacara masuk sekolah di banyak sekolah diadakan pada bulan April saat sakura mekar.', 'In Japan, entrance ceremonies are held at most schools in April when the cherry blossoms bloom.'],
      },
      {
        context: ['Ucapan selamat', 'Congratulating a cousin'],
        ja: '志望[しぼう]していた大学[だいがく]へのご入学[にゅうがく]、誠[まこと]におめでとうございます。',
        translation: ['Selamat atas diterimanya Anda masuk ke universitas impian!', 'Warmest congratulations on entering the university of your choice!'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih partikel yang tepat untuk pasangan 「大学[だいがく]（　）入学[にゅうがく]する」 vs 「大学[だいがく]（　）卒業[そつぎょう]する」.', 'Choose the right particles for entering vs. graduating from university.'],
        '姉[あね]は今年[ことし]大学[だいがく]（　）入学[にゅうがく]し、兄[あに]は大学[だいがく]（　）卒業[そつぎょう]しました。',
        [
          ['に ／ を', 'に / を'],
          ['を ／ に', 'を / に'],
          ['へ ／ から', 'へ / から'],
          ['で ／ を', 'で / を'],
        ],
        0,
        [
          ['Benar! Masuk ke sekolah memakai に (入学する), sedangkan lulus/meninggalkan sekolah memakai を (卒業する).', 'Correct! Entering takes に (大学に入学する), while graduating takes を (大学を卒業する).'],
          ['Terbalik: 入学 memakai に, 卒業 memakai を.', 'Reversed: 入学 takes に, 卒業 takes を.'],
          ['卒業 memakai を, bukan から.', '卒業 takes を, not から.'],
          ['入学 memakai に (titik masuk), bukan で.', '入学 takes に (destination), not で.'],
        ],
        { skill: 'form' },
      ),
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 入学[にゅうがく].', 'Choose the correct reading for 入学[にゅうがく].'],
        '入学[にゅうがく]',
        [
          ['にゅうがく', 'にゅうがく'],
          ['いりがく', 'いりがく'],
          ['にゅがく', 'にゅがく'],
          ['にゅうかく', 'にゅうかく'],
        ],
        0,
        [
          ['Benar! 入学 dibaca にゅうがく (vokal panjang にゅう + がく).', 'Correct! 入学 is read にゅうがく (long にゅう + voiced がく).'],
          ['Memakai on-yomi にゅう, bukan kun いり.', 'Uses on-yomi にゅう, not kun いり.'],
          ['Jangan hilangkan う pada にゅう.', 'Do not drop the う in にゅう.'],
          ['学 dibaca がく dengan tenten.', '学 is voiced がく.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
    ],
  },
  {
    id: 'V451',
    meaning: ['pertumbuhan; perkembangan (fisik / pribadi / usaha); bertumbuh', 'growth; development; to grow / mature'],
    usage: [
      'Menyatakan pertumbuhan fisik anak/tanaman maupun perkembangan kemampuan, kedewasaan batin, atau perusahaan (子どもの成長 = tumbuh kembang anak, 人間として成長する = bertumbuh dewasa sebagai pribadi, 大きく成長する = berkembang pesat).',
      'Covers physical growth of children or plants as well as personal, skill, or business growth (子どもの成長 = a child’s growth, 大きく成長する = grow tremendously).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '子[こ]どもの成長[せいちょう]を喜[よろこ]ぶ', translation: ['bergembira melihat tumbuh kembang anak', 'to delight in a child’s growth'] },
        { ja: '失敗[しっぱい]を通[とお]して大きく成長[せいちょう]する', translation: ['bertumbuh besar melalui kegagalan', 'to grow greatly through failure'] },
      ],
      kanjiLinks: [
        { character: '成', meaning: ['jadi; capai', 'become; achieve'] },
        { character: '長', meaning: ['panjang; dewasa', 'long; grow'] },
      ],
    },
    examples: [
      {
        context: ['Melihat keponakan setelah setahun', 'Seeing a nephew after a year'],
        ja: '一年[いちねん]ぶりに会[あ]った甥[おい]っ子[こ]は背[せ]がぐんと伸[の]びていて、子[こ]どもの成長[せいちょう]の早[はや]さに驚[おどろ]きました。',
        translation: ['Keponakan saya yang baru ketemu lagi setelah setahun tingginya melesat cepat—saya kagum betapa cepatnya anak-anak bertumbuh.', 'My nephew shot up in height since I last saw him a year ago—I was amazed at how fast children grow.'],
      },
      {
        context: ['Refleksi kerja', 'Work reflection'],
        ja: '難[むずか]しい仕事[しごと]を任[まか]されたおかげで、この一年[いちねん]で自分[じぶん]でも大きく成長[せいちょう]できたと感[かん]じます。',
        translation: ['Berkat dipercaya menangani tugas sulit, saya merasa diri saya sendiri banyak berkembang dalam setahun ini.', 'Thanks to being entrusted with challenging work, I feel I have grown a great deal over this past year.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 成長[せいちょう].', 'Choose the correct reading for 成長[せいちょう].'],
        '成長[せいちょう]',
        [
          ['せいちょう', 'せいちょう'],
          ['せいなが', 'せいなが'],
          ['しょうちょう', 'しょうちょう'],
          ['せじょう', 'せじょう'],
        ],
        0,
        [
          ['Benar! 成長 dibaca せいちょう (hati-hati homofon dengan 清聴 = menyimak pidato dengan saksama).', 'Correct! 成長 is read せいちょう.'],
          ['Memakai on-yomi ちょう, bukan kun なが.', 'Uses on-yomi ちょう, not kun なが.'],
          ['しょうちょう adalah 象徴 (simbol/lambang).', 'しょうちょう is 象徴 (symbol).'],
          ['長 dibaca ちょう tanpa tenten dan memakai せい panjang.', 'Uses せい + unvoiced ちょう.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Pengalaman merantau dan bekerja sendiri di kota baru membuat Anda semakin matang dan berkembang. Lengkapi kalimatnya.', 'Living and working independently in a new city helped you mature and grow. Complete the sentence.'],
        '一人暮[ひとりぐ]らしを始[はじ]めてから、苦労[くろう]も多[おお]かったですが人間[にんげん]として少[すこ]し（　）できたと思[おも]います。',
        [
          ['成長[せいちょう]', '成長[せいちょう]'],
          ['撮影[さつえい]', '撮影[さつえい]'],
          ['卒業[そつぎょう]', '卒業[そつぎょう]'],
          ['記録[きろく]', '記録[きろく]'],
        ],
        0,
        [
          ['Tepat! 人間として成長できた berarti berhasil bertumbuh/berkembang sebagai pribadi.', 'Spot on! 人間として成長できた means having grown as a person.'],
          ['撮影 berarti pemotretan.', '撮影 means photography/filming.'],
          ['卒業 berarti lulus sekolah.', '卒業 means graduation.'],
          ['記録 berarti mencatat/rekor.', '記録 means record.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V452',
    meaning: ['penuh nostalgia; bikin kangen / teringat masa lalu yang hangat', 'nostalgic; fondly remembered; bringing back memories'],
    usage: [
      'Menyatakan perasaan hangat saat melihat foto lama, mendengar lagu masa kecil, mencium aroma kampung halaman, atau bertemu teman lama (懐かしい曲 = lagu penuh nostalgia, ああ懐かしい！ = wah jadi nostalgia!). Selalu merujuk pada hal masa lalu yang dikenang manis.',
      'Expresses warm nostalgia triggered by old songs, photos, scents, or reunions (懐かしい曲 = a nostalgic song, ああ懐かしい！ = oh, that brings back memories!). Always looks back fondly on the past.',
    ],
    guide: {
      pos: 'i-adj',
      collocations: [
        { ja: '懐[なつ]かしい歌[うた]を聴[き]く', translation: ['mendengarkan lagu lama yang penuh nostalgia', 'to listen to a nostalgic old song'] },
        { ja: '懐[なつ]かしい顔[かお]に再会[さいかい]する', translation: ['bertemu kembali dengan wajah lama yang dirindukan', 'to reunite with a familiar face from the past'] },
      ],
      nuance: [
        {
          compareTerm: '久しぶり',
          compareReading: 'ひさしぶり',
          diff: [
            '懐[なつ]かしい mengekspresikan RASA HARU/NOSTALGIA pada kenangan masa lalu (lagu, bau, sekolah lama), sedangkan 久[ひさ]しぶり sekadar menyatakan SELANG WAKTU LAMA sejak terakhir kali melakukan sesuatu atau bertemu (久しぶりの雨 = hujan setelah lama kemarau, お久しぶりです = lama tak berjumpa).',
            '懐[なつ]かしい conveys emotional nostalgia for bygone days (songs, scents, old haunts), whereas 久[ひさ]しぶり simply marks a long gap of time since the last occurrence (久しぶりの雨, お久しぶりです).',
          ],
        },
      ],
      kanjiLinks: [{ character: '懐', meaning: ['rindu; kenang', 'nostalgia; yearn'] }],
    },
    examples: [
      {
        context: ['Mendengar lagu lama di radio', 'Hearing an old song'],
        ja: 'カフェで高校[こうこう]時代[じだい]によく聴[き]いていた曲[きょく]が流[なが]れてきて、とても懐[なつ]かしくなりました。',
        translation: ['Di kafe terdengar lagu yang dulu sering saya dengarkan semasa SMA, rasanya jadi sangat bernostalgia.', 'A song I used to listen to all the time in high school came on at the café, filling me with nostalgia.'],
      },
      {
        context: ['Mengunjungi sekolah lama', 'Visiting one’s old school'],
        ja: '十年[じゅうねん]ぶりに小学校[しょうがっこう]の通学路[つうがくろ]を歩[ある]いたら、どの角[かど]も懐[なつ]かしい風景[ふうけい]ばかりでした。',
        translation: ['Saat berjalan di rute menuju SD lagi setelah sepuluh tahun, setiap sudutnya penuh pemandangan nostalgia.', 'Walking my elementary-school route again after ten years, every single corner was filled with nostalgic sights.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 懐[なつ]かしい.', 'Choose the correct reading for 懐[なつ]かしい.'],
        '懐[なつ]かしい',
        [
          ['なつかしい', 'なつかしい'],
          ['はずかしい', 'はずかしい'],
          ['うらやましい', 'うらやましい'],
          ['かなしい', 'かなしい'],
        ],
        0,
        [
          ['Benar! 懐かしい dibaca なつかしい.', 'Correct! 懐かしい is read なつかしい.'],
          ['はずかしい adalah 恥ずかしい (malu).', 'はずかしい is 恥ずかしい (embarrassed).'],
          ['うらやましい adalah 羨ましい (iri).', 'うらやましい is 羨ましい (envious).'],
          ['かなしい adalah 悲しい (sedih).', 'かなしい is 悲しい (sad).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Saat membuka kotak mainan masa kecil, Anda menemukan komik lama dan seketika diliputi rasa nostalgia hangat. Lengkapi kalimatnya.', 'Opening a childhood box, you find an old manga and feel a wave of warm nostalgia. Complete the sentence.'],
        '押[お]し入[い]れの奥[おく]から子[こ]どものころの漫画[まんが]が出[で]てきて、思[おも]わず「ああ、（　）！」と声[こえ]が出[で]ました。',
        [
          ['懐[なつ]かしい', '懐[なつ]かしい'],
          ['珍[めずら]しい', '珍[めずら]しい'],
          ['苦[くる]しい', '苦[くる]しい'],
          ['悔[くや]しい', '悔[くや]しい'],
        ],
        0,
        [
          ['Tepat! 「ああ、懐かしい！」 adalah seruan spontan khas saat teringat kenangan lama.', 'Spot on! 「ああ、懐かしい！」 is the classic exclamation of nostalgia.'],
          ['珍しい berarti langka/jarang.', '珍しい means rare.'],
          ['苦しい berarti sesak/berat.', '苦しい means painful.'],
          ['悔しい berarti kesal/kecewa.', '悔しい means frustrated.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V453',
    meaning: ['setelah sekian lama; lama tak berjumpa / lama tidak melakukan', 'after a long time; long time no see'],
    usage: [
      'Menyatakan selang waktu panjang sejak terakhir kali bertemu atau melakukan sesuatu (お久しぶりです = lama tidak berjumpa!, 久しぶりに映画を見た = setelah sekian lama akhirnya menonton film lagi, 久しぶりの晴れ = cuaca cerah setelah lama hujan). Di depan kata benda memakai の (久しぶりの再会).',
      'Marks a long interval since last meeting or doing something (お久しぶりです = long time no see!, 久しぶりに会う = meet after a long time). Takes の before a noun (久しぶりの再会).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: 'お久[ひさ]しぶりです！', translation: ['lama sekali tidak berjumpa! (sopan)', 'long time no see! (polite)'] },
        { ja: '久[ひさ]しぶりに友達[ともだち]と会[あ]う', translation: ['bertemu teman setelah sekian lama', 'to meet a friend after a long time'] },
      ],
      kanjiLinks: [{ character: '久', meaning: ['lama; panjang', 'long time'] }],
    },
    examples: [
      {
        context: ['Bertemu dosen lama', 'Meeting a former professor'],
        ja: '先生[せんせい]、お久[ひさ]しぶりです！お元気[げんき]でいらっしゃいましたか。',
        translation: ['Pak/Bu Guru, lama sekali tidak berjumpa! Apakah Bapak/Ibu sehat-sehat saja?', 'Professor, it has been such a long time! Have you been keeping well?'],
      },
      {
        context: ['Akhir pekan santai', 'Relaxing weekend'],
        ja: '忙[いそが]しい時期[じき]が終[お]わったので、今日[きょう]は久[ひさ]しぶりにゆっくり温泉[おんせん]へ出[で]かけました。',
        translation: ['Karena masa sibuk sudah lewat, hari ini setelah sekian lama akhirnya saya bisa bersantai ke pemandian air panas.', 'Now that the busy season is over, today I went to relax at a hot spring for the first time in ages.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih partikel yang tepat untuk menghubungkan 久[ひさ]しぶり dengan kata benda 再会[さいかい] (pertemuan kembali).', 'Choose the right particle linking 久[ひさ]しぶり to the noun 再会[さいかい] (reunion).'],
        '高校[こうこう]の同級生[どうきゅうせい]との久[ひさ]しぶり（　）再会[さいかい]を心[こころ]から楽[たの]しみました。',
        [
          ['の', 'の'],
          ['な', 'な'],
          ['に', 'に'],
          ['い', 'い'],
        ],
        0,
        [
          ['Benar! Di depan kata benda dipakai の (久しぶりの再会), sedangkan di depan verba dipakai に (久しぶりに会う).', 'Correct! Use の before a noun (久しぶりの再会), and に before a verb (久しぶりに会う).'],
          ['Di depan kata benda, 久しぶり memakai の, bukan な.', 'Before a noun, 久しぶり takes の, not な.'],
          ['久しぶりに dipakai di depan verba, bukan kata benda.', '久しぶりに modifies a verb, not a noun.'],
          ['久しぶり bukan kata sifat-い.', '久しぶり is not an i-adjective.'],
        ],
        { skill: 'form' },
      ),
      bilingualQ(
        ['Setelah berminggu-minggu hujan terus, hari ini akhirnya cerah kembali. Lengkapi kalimatnya.', 'After weeks of rain, today is finally sunny again. Complete the sentence.'],
        '一週間[いっしゅうかん]ずっと雨[あめ]が続[つづ]いていたので、今日[きょう]は（　）の青空[あおぞら]が気持[きも]ちいいですね。',
        [
          ['久[ひさ]しぶり', '久[ひさ]しぶり'],
          ['前回[ぜんかい]', '前回[ぜんかい]'],
          ['初回[しょかい]', '初回[しょかい]'],
          ['過去[かこ]', '過去[かこ]'],
        ],
        0,
        [
          ['Tepat! 久しぶりの青空 berarti langit biru setelah sekian lama tak muncul.', 'Spot on! 久しぶりの青空 means blue skies after a long stretch without them.'],
          ['前回 berarti kali sebelumnya.', '前回 means last time.'],
          ['初回 berarti sesi pertama.', '初回 means first occasion.'],
          ['過去 berarti masa lalu.', '過去 means the past.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V454',
    meaning: ['barang yang tertinggal / kelupaan dibawa', 'forgotten item; something left behind; lost property'],
    usage: [
      'Menyatakan barang milik sendiri yang lupa dibawa dari rumah atau tertinggal di kereta, kelas, maupun hotel (忘れ物がないか確認する = mengecek apakah ada barang tertinggal, 忘れ物センター = kantor barang hilang di stasiun).',
      'Refers to something you forgot to bring or left behind on a train, in class, or at a hotel (忘れ物がないか確認する = check you didn’t leave anything behind, 忘れ物センター = lost-and-found office).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '忘[わす]れ物[もの]がないか確認[かくにん]する', translation: ['memeriksa apakah ada barang yang tertinggal', 'to check that nothing is left behind'] },
        { ja: '電車[でんしゃ]に忘[わす]れ物[もの]をする', translation: ['meninggalkan barang (kelupaan) di kereta', 'to leave something behind on the train'] },
      ],
      kanjiLinks: [
        { character: '忘', meaning: ['lupa', 'forget'] },
        { character: '物', meaning: ['benda; barang', 'thing; object'] },
      ],
    },
    examples: [
      {
        context: ['Pengumuman kereta Jepang', 'Train announcement'],
        ja: 'まもなく終点[しゅうてん]に到着[とうちゃく]いたします。お降[お]りの際[さい]はお忘[わす]れ物[もの]のないようご注意ください。',
        translation: ['Sebentar lagi kita tiba di stasiun akhir. Saat turun, harap periksa kembali agar tidak ada barang tertinggal.', 'We will soon arrive at the terminal. Please make sure not to leave any belongings behind when getting off.'],
      },
      {
        context: ['Menghubungi stasiun', 'Contacting the station'],
        ja: '特急[とっきゅう]電車[でんしゃ]の網棚[あみだな]に傘[かさ]を置[お]いてきてしまい、駅[えき]の忘[わす]れ物[もの]センターに問[と]い合[あ]わせました。',
        translation: ['Saya kelupaan meninggalkan payung di rak bagasi kereta ekspres, jadi saya menghubungi kantor barang hilang stasiun.', 'I left my umbrella on the express train’s overhead rack, so I contacted the station’s lost-and-found office.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 忘[わす]れ物[もの].', 'Choose the correct reading for 忘[わす]れ物[もの].'],
        '忘[わす]れ物[もの]',
        [
          ['わすれもの', 'わすれもの'],
          ['ぼうぶつ', 'ぼうぶつ'],
          ['わすれぶつ', 'わすれぶつ'],
          ['おとしもの', 'おとしもの'],
        ],
        0,
        [
          ['Benar! 忘れ物 dibaca わすれもの.', 'Correct! 忘れ物 is read わすれもの.'],
          ['Memakai bacaan kun わすれ + もの.', 'Uses kun readings わすれ + もの.'],
          ['物 di sini dibaca もの, bukan ぶつ.', '物 is read もの here, not ぶつ.'],
          ['おとしもの adalah 落とし物 (barang terjatuh/hilang di jalan).', 'おとしもの is 落とし物 (dropped/lost item).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Sebelum keluar kamar hotel saat check-out, Anda mengecek kolong kasur dan laci agar tidak ada barang yang ketinggalan. Lengkapi kalimatnya.', 'Before checking out of the hotel room, you inspect drawers so nothing is left behind. Complete the sentence.'],
        'ホテルをチェックアウトする前[まえ]に、部屋[へや]に（　）がないか引き出しの中[なか]まで見[み]回[まわ]しました。',
        [
          ['忘[わす]れ物[もの]', '忘[わす]れ物[もの]'],
          ['出来事[できごと]', '出来事[できごと]'],
          ['写真集[しゃしんしゅう]', '写真集[しゃしんしゅう]'],
          ['思[おも]い出[で]話[ばなし]', '思[おも]い出[で]話[ばなし]'],
        ],
        0,
        [
          ['Tepat! 忘れ物がないか見回す berarti memeriksa sekeliling agar tak ada barang tertinggal.', 'Spot on! 忘れ物がないか見回す means checking around for any left-behind items.'],
          ['出来事 berarti peristiwa/kejadian.', '出来事 means event/happening.'],
          ['写真集 berarti buku kumpulan foto.', '写真集 means photo book.'],
          ['思い出話 berarti obrolan kenangan.', '思い出話 means reminiscing story.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V455',
    meaning: ['cerita / obrolan tentang kenangan masa lalu', 'reminiscence; story about fond memories'],
    usage: [
      'Gabungan 思い出 (kenangan manis) + 話 (cerita/obrolan, mengalami rendaku → ばなし). Dipakai ketika berkumpul bersama teman lama atau keluarga lalu saling bernostalgia mengenang perjalanan, masa sekolah, atau kejadian lucu bersama (思い出話に花を咲かせる).',
      'Combines 思い出 (memories) + 話 (talk, voiced to ばなし). Used when friends or family gather and share nostalgic stories of school days, trips, or shared times (思い出話で盛り上がる).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '思[おも]い出[で]話[ばなし]で盛[も]り上[あ]がる', translation: ['larut seru dalam obrolan kenangan lama', 'to get lively swapping old memories'] },
        { ja: '学生[がくせい]時代[じだい]の思[おも]い出[で]話[ばなし]', translation: ['cerita kenangan semasa kuliah / sekolah', 'reminiscences of student days'] },
      ],
      kanjiLinks: [
        { character: '思', meaning: ['ingat; pikir', 'think; recall'] },
        { character: '出', meaning: ['muncul kembali', 'come out'] },
        { character: '話', meaning: ['cerita; obrolan', 'story; talk'] },
      ],
    },
    examples: [
      {
        context: ['Reuni kampus', 'College reunion'],
        ja: '同窓会[どうそうかい]で久[ひさ]しぶりに集[あつ]まり、夜[よる]遅[おそ]くまで学生[がくせい]時代[じだい]の思[おも]い出[で]話[ばなし]で盛[も]り上[あ]がりました。',
        translation: ['Kami berkumpul lagi setelah sekian lama di acara reuni dan larut malam mengobrol seru tentang kenangan masa kuliah.', 'Gathering at the reunion after a long time, we stayed up late happily trading memories of our college days.'],
      },
      {
        context: ['Mengunjungi kakek nenek', 'Visiting grandparents'],
        ja: 'アルバムを広[ひろ]げながら家族[かぞく]で思[おも]い出[で]話[ばなし]をする時間[じかん]が大好[だいす]きです。',
        translation: ['Saya sangat menyukai momen berbincang tentang kenangan lama bersama keluarga sambil membuka album foto.', 'I love spending time with my family opening photo albums and reminiscing together.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 思[おも]い出[で]話[ばなし].', 'Choose the correct reading for 思[おも]い出[で]話[ばなし].'],
        '思[おも]い出[で]話[ばなし]',
        [
          ['おもいでばなし', 'おもいでばなし'],
          ['おもいではなし', 'おもいではなし'],
          ['おもいでわ', 'おもいでわ'],
          ['むかしばなし', 'むかしばなし'],
        ],
        0,
        [
          ['Benar! 思い出話 mengalami rendaku (は → ば): おもいでばなし.', 'Correct! 思い出話 undergoes rendaku (は → ば): おもいでばなし.'],
          ['話 berubah menjadi bersuara ばなし pada 思い出話 (sama seperti 昔話).', '話 voices to ばなし in 思い出話 (just like 昔話).'],
          ['Memakai bacaan kun ばなし, bukan on わ.', 'Uses kun ばなし, not on わ.'],
          ['むかしばなし adalah 昔話 (cerita rakyat / kisah zaman dulu).', 'むかしばなし is 昔話 (folktale / old story).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Di kafe bersama sahabat SMA, waktu tiga jam terasa lewat begitu cepat karena asyik mengobrolkan kenangan masa sekolah. Lengkapi kalimatnya.', 'Over coffee with a high school friend, three hours flew by swapping school memories. Complete the sentence.'],
        'カフェで高校[こうこう]の親友[しんゆう]と（　）をしていたら、あっという間[ま]に三時間[さんじかん]もたっていました。',
        [
          ['思[おも]い出[で]話[ばなし]', '思[おも]い出[で]話[ばなし]'],
          ['忘[わす]れ物[もの]', '忘[わす]れ物[もの]'],
          ['事件[じけん]', '事件[じけん]'],
          ['日誌[にっし]', '日誌[にっし]'],
        ],
        0,
        [
          ['Tepat! 親友と思い出話をする berarti bertukar cerita kenangan bersama sahabat.', 'Spot on! 親友と思い出話をする means reminiscing with a close friend.'],
          ['忘れ物 berarti barang tertinggal.', '忘れ物 means forgotten item.'],
          ['事件 berarti insiden/kasus.', '事件 means incident/case.'],
          ['日誌 berarti buku log/jurnal.', '日誌 means logbook.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
];
