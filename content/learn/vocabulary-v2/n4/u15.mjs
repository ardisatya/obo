// JLPT N4 Unit 15 — Rumah tangga, persiapan & perbaikan (Household, Prep & Repairs)
// Single-source bilingual authored module (35 items: V491–V525).
import { bilingualQ } from '../bilingual-unit.mjs';

export default [
  {
    id: 'V491',
    meaning: ['membereskan; merapikan; menyingkirkan (ke tempatnya)', 'to tidy up; to put away; to clear away'],
    usage: [
      'Verba transitif (他動詞) untuk tindakan merapikan kamar, meja, atau mengembalikan barang yang sudah dipakai ke tempatnya (机の上を片付ける = membereskan meja). Dapat pula berarti menyelesaikan tugas yang menumpuk (仕事を片付ける).',
      'Transitive verb for tidying a room or putting used items back in place (机の上を片付ける = clear off the desk). Also used figuratively for finishing off pending tasks (仕事を片付ける).',
    ],
    guide: {
      pos: 'verb-2',
      transitivity: 'transitive',
      pair: { term: '片付く', reading: 'かたづく', role: 'intransitive' },
      collocations: [
        { ja: '食後[しょくご]の食器[しょっき]を片付[かたづ]ける', translation: ['membereskan peralatan makan setelah makan', 'to clear the dishes after a meal'] },
        { ja: '使[つか]った道具[どうぐ]を元[もと]の場所[ばしょ]に片付[かたづ]ける', translation: ['mengembalikan alat yang dipakai ke tempat semula', 'to put used tools back where they belong'] },
      ],
      trap: {
        wrong: ['部屋を片付く', '部屋を片付く'],
        right: ['部屋を片付ける / 部屋が片付く', '部屋を片付ける / 部屋が片付く'],
        note: [
          'Hati-hati bacaan 付 di sini mengalami rendaku menjadi づ (かたづける), bukan かたつける. Gunakan partikel を karena transitif; bila subjeknya kamar yang sudah rapi, pakai pasangannya 片付く (部屋が片付く).',
          'Watch the voiced reading づ in かたづける (not かたつける). Use を with this transitive verb; when the room itself becomes tidy, switch to intransitive 片付く (部屋が片付く).',
        ],
      },
      kanjiLinks: [
        { character: '片', meaning: ['sebelah; satu sisi', 'one side; piece'] },
        { character: '付', meaning: ['meletakkan; menempel', 'attach; put in place'] },
      ],
    },
    examples: [
      {
        context: ['Di rumah', 'At home'],
        ja: 'お客[きゃく]さんが来[く]る前[まえ]に、リビングのおもちゃを全部[ぜんぶ]片付[かたづ]けました。',
        translation: ['Sebelum tamu datang, saya membereskan semua mainan di ruang keluarga.', 'Before the guests arrived, I put away all the toys in the living room.'],
      },
      {
        context: ['Di kantor', 'At the office'],
        ja: '退社[たいしゃ]する前[まえ]に、机[つくえ]の上[うえ]の書類[しょるい]をきれいに片付[かたづ]けておきます。',
        translation: ['Sebelum pulang kerja, saya merapikan dokumen di atas meja dengan rapi.', 'Before leaving work, I tidy up the documents on my desk.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 片付[かたづ]ける.', 'Choose the correct reading for 片付[かたづ]ける.'],
        '片付[かたづ]ける',
        [
          ['かたづける', 'かたづける'],
          ['かたつける', 'かたつける'],
          ['へんづける', 'へんづける'],
          ['かたづく', 'かたづく'],
        ],
        0,
        [
          ['Benar! 片付ける dibaca かたづける dengan rendaku づ.', 'Correct! 片付ける is read かたづける with voiced づ.'],
          ['付 mengalami rendaku menjadi づ, bukan つ.', '付 voices to づ here, not つ.'],
          ['片 di kata ini memakai bacaan kun かた, bukan へん.', '片 takes the kun-reading かた here, not へん.'],
          ['かたづく adalah bentuk intransitif 片付く.', 'かたづく is the intransitive verb 片付く.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Setelah selesai makan malam, Anda meminta anak Anda membereskan piring-piring di meja. Lengkapi kalimatnya.', 'After dinner, you ask your child to clear the plates from the table. Complete the sentence.'],
        'ご飯[はん]が終[お]わったら、お皿[さら]を流[なが]しまで（　）ね。',
        [
          ['片付[かたづ]けて', '片付[かたづ]けて'],
          ['片付[かたづ]いて', '片付[かたづ]いて'],
          ['乾[かわ]いて', '乾[かわ]いて'],
          ['壊[こわ]れて', '壊[こわ]れて'],
        ],
        0,
        [
          ['Benar! お皿を片付ける memakai verba transitif dengan partikel を.', 'Correct! お皿を片付ける uses the transitive verb with を.'],
          ['片付く adalah verba intransitif (dipakai dengan が), tidak cocok dengan お皿を.', '片付く is intransitive (takes が), so it does not fit お皿を.'],
          ['乾く berarti mengering (intransitif).', '乾く means to dry (intransitive).'],
          ['壊れる berarti rusak (intransitif).', '壊れる means to break (intransitive).'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V492',
    meaning: ['menjadi rapi; beres; terselesaikan', 'to be tidied up; to be put in order; to be settled'],
    usage: [
      'Verba intransitif (自動詞) pasangan dari 片付ける. Menyatakan keadaan ruangan, barang, atau urusan yang sudah rapi atau selesai dengan sendirinya / sebagai hasil tindakan (部屋が片付いた = kamar sudah rapi).',
      'Intransitive counterpart of 片付ける. Describes a room, belongings, or matter being in order or wrapped up (部屋が片付いた = the room is tidy now).',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'intransitive',
      pair: { term: '片付ける', reading: 'かたづける', role: 'transitive' },
      collocations: [
        { ja: '引[ひ]っ越[こ]しの荷物[にもつ]がようやく片付[かたづ]く', translation: ['barang pindahan akhirnya beres', 'moving boxes are finally put away'] },
        { ja: '面倒[めんどう]な問題[もんだい]が片付[かたづ]く', translation: ['masalah yang merepotkan terselesaikan', 'a troublesome issue gets settled'] },
      ],
      kanjiLinks: [
        { character: '片', meaning: ['sebelah; satu sisi', 'one side; piece'] },
        { character: '付', meaning: ['menempel; beres', 'attach; settle'] },
      ],
    },
    examples: [
      {
        context: ['Setelah pindah rumah', 'After moving'],
        ja: '週末[しゅうまつ]にみんなで協力[きょうりょく]したので、段[だん]ボール箱[ばこ]がやっと片付[かたづ]きました。',
        translation: ['Karena akhir pekan kemarin kami bekerja sama, kardus-kardus akhirnya beres.', 'Everyone pitched in over the weekend, so the cardboard boxes are finally cleared away.'],
      },
      {
        context: ['Di kantor', 'At the office'],
        ja: '急[いそ]ぎの仕事[しごと]が全部[ぜんぶ]片付[かたづ]いたら、早[はや]めに帰[かえ]るつもりです。',
        translation: ['Kalau semua pekerjaan mendesak sudah beres, saya berencana pulang lebih awal.', 'Once all the urgent work is taken care of, I plan to head home early.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih pasangan verba yang tepat untuk kalimat "akhirnya kamar menjadi rapi".', 'Choose the right verb for "the room finally got tidy".'],
        '掃除[そうじ]を続[つづ]けたおかげで、部屋[へや]がすっきり（　）。',
        [
          ['片付[かたづ]きました', '片付[かたづ]きました'],
          ['片付[かたづ]けました', '片付[かたづ]けました'],
          ['汚[よご]しました', '汚[よご]しました'],
          ['壊[こわ]しました', '壊[こわ]しました'],
        ],
        0,
        [
          ['Benar! Karena subjeknya 部屋が, gunakan bentuk intransitif 片付きました.', 'Correct! With 部屋が as subject, use the intransitive 片付きました.'],
          ['片付けました adalah transitif (memerlukan objek dengan を).', '片付けました is transitive (needs a direct object with を).'],
          ['汚しました berarti mengotori.', '汚しました means dirtied.'],
          ['壊しました berarti merusak.', '壊しました means broke (transitive).'],
        ],
        { skill: 'form' },
      ),
      bilingualQ(
        ['Teman mengajak mampir ke rumah Anda, tetapi Anda menjawab barang pindahan belum beres. Lengkapi kalimatnya.', 'A friend asks to drop by, and you explain your moving luggage is not unpacked yet. Complete the sentence.'],
        'まだ引[ひ]っ越[こ]しの荷物[にもつ]が（　）ので、来週[らいしゅう]来[き]てもらえますか。',
        [
          ['片付[かたづ]いていない', '片付[かたづ]いていない'],
          ['片付[かたづ]けていない', '片付[かたづ]けていない'],
          ['残[のこ]していない', '残[のこ]していない'],
          ['取[と]り消[け]していない', '取[と]り消[け]していない'],
        ],
        0,
        [
          ['Benar! 荷物が片付いていない berarti barang-barang masih belum beres.', 'Correct! 荷物が片付いていない means the luggage is not put away yet.'],
          ['片付けていない membutuhkan partikel を (荷物を片付けていない).', '片付けていない requires を (荷物を片付けていない).'],
          ['残していない berarti tidak menyisakan.', '残していない means have not left behind.'],
          ['取り消していない berarti belum membatalkan.', '取り消していない means have not canceled.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V493',
    meaning: ['pembersihan (fasilitas / gedung / tempat umum)', 'cleaning; sanitation; janitorial work'],
    usage: [
      'Menyebut kegiatan pembersihan secara lebih resmi atau terorganisasi, terutama di hotel, stasiun, rumah sakit, gedung kantor, dan taman (館内を清掃する = membersihkan gedung). Dapat dipakai bersama する.',
      'Refers to organized or formal cleaning, especially in hotels, stations, hospitals, office buildings, and parks (館内を清掃する = clean the building). Pairs with する.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '客室[きゃくしつ]の清掃[せいそう]を行[おこな]う', translation: ['melakukan pembersihan kamar hotel', 'to clean guest rooms'] },
        { ja: '地域[ちいき]の清掃[せいそう]活動[かつどう]に参加[さんか]する', translation: ['ikut kegiatan kerja bakti pembersihan lingkungan', 'to join a local neighborhood cleanup'] },
      ],
      nuance: [
        {
          compareTerm: '掃除',
          compareReading: 'そうじ',
          diff: [
            '掃除 dipakai dalam percakapan sehari-hari untuk bersih-bersih rumah atau kamar sendiri (部屋を掃除する). 清掃 bernuansa lebih formal/resmi, lazim untuk papan pengumuman (清掃中 = sedang dibersihkan), petugas gedung, atau kerja bakti lingkungan.',
            '掃除 is the everyday word for cleaning one’s home or room. 清掃 sounds more formal and institutional, used on signs (清掃中 = Cleaning in progress), for building maintenance, and community cleanups.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '清', meaning: ['bersih; jernih', 'clean; pure'] },
        { character: '掃', meaning: ['menyapu', 'sweep'] },
      ],
    },
    examples: [
      {
        context: ['Di hotel', 'At a hotel'],
        ja: '午前[ごぜん]十時[じゅうじ]から午後[ごご]二時[にじ]まで、客室[きゃくしつ]の清掃[せいそう]を行[おこな]っています。',
        translation: ['Dari pukul 10 pagi sampai 2 siang, sedang dilakukan pembersihan kamar tamu.', 'Guest room cleaning takes place from 10 a.m. to 2 p.m.'],
      },
      {
        context: ['Kerja bakti warga', 'Community cleanup'],
        ja: '日曜日[にちようび]の朝[あさ]、町内[ちょうない]のみんなで公園[こうえん]の清掃[せいそう]をしました。',
        translation: ['Minggu pagi, seluruh warga setempat membersihkan taman bersama-sama.', 'On Sunday morning, the whole neighborhood cleaned up the park together.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 清掃[せいそう].', 'Choose the correct reading for 清掃[せいそう].'],
        '清掃[せいそう]',
        [
          ['せいそう', 'せいそう'],
          ['そうじ', 'そうじ'],
          ['せいしょう', 'せいしょう'],
          ['しょうそう', 'しょうそう'],
        ],
        0,
        [
          ['Benar! 清掃 dibaca せいそう.', 'Correct! 清掃 is read せいそう.'],
          ['そうじ adalah bacaan 掃除, bukan 清掃.', 'そうじ is the reading of 掃除, not 清掃.'],
          ['掃 dibaca そう, bukan しょう.', '掃 is read そう, not しょう.'],
          ['清 dibaca せい, bukan しょう.', '清 is read せい, not しょう.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Di depan toilet stasiun terdapat papan kuning yang menandakan petugas sedang membersihkan ruangan. Lengkapi tulisannya.', 'Outside the station restroom is a yellow sign indicating staff are cleaning inside. Complete the sign.'],
        'ただいまスタッフによる（　）中[ちゅう]です。しばらくお待[ま]ちください。',
        [
          ['清掃[せいそう]', '清掃[せいそう]'],
          ['収納[しゅうのう]', '収納[しゅうのう]'],
          ['修理[しゅうり]', '修理[しゅうり]'],
          ['留守[るす]', '留守[るす]'],
        ],
        0,
        [
          ['Benar! 清掃中 adalah tulisan standar papan "sedang dibersihkan" di fasilitas umum.', 'Correct! 清掃中 is the standard sign for "Cleaning in progress" in public facilities.'],
          ['収納 berarti penyimpanan.', '収納 means storage.'],
          ['修理 berarti perbaikan.', '修理 means repair.'],
          ['留守 berarti sedang tidak ada di rumah.', '留守 means away from home.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V494',
    meaning: ['mesin cuci', 'washing machine'],
    usage: [
      'Menyebut mesin cuci pakaian di rumah maupun di tempat binatu (コインランドリー). Kolokasi paling alami untuk menyalakan mesin cuci adalah 洗濯機を回す (memutar/menjalankan mesin cuci).',
      'Refers to a clothes washing machine. The most natural verb for running it is 洗濯機を回す (literally "to spin the washing machine").',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '洗濯機[せんたくき]を回[まわ]す', translation: ['menjalankan mesin cuci', 'to run the washing machine'] },
        { ja: '洗濯機[せんたくき]から服[ふく]を取[と]り出[だ]す', translation: ['mengeluarkan pakaian dari mesin cuci', 'to take clothes out of the washing machine'] },
      ],
      kanjiLinks: [
        { character: '洗', meaning: ['mencuci', 'wash'] },
        { character: '濯', meaning: ['membilas', 'rinse'] },
        { character: '機', meaning: ['mesin', 'machine'] },
      ],
    },
    examples: [
      {
        context: ['Di apartemen', 'In an apartment'],
        ja: '夜[よる]遅[おそ]くに洗濯機[せんたくき]を回[まわ]すと、隣[となり]の部屋[へや]に迷惑[めいわく]がかかります。',
        translation: ['Kalau menyalakan mesin cuci larut malam, bisa mengganggu kamar sebelah.', 'Running the washing machine late at night bothers the neighbors next door.'],
      },
      {
        context: ['Membeli elektronik', 'Buying appliances'],
        ja: '古[ふる]い洗濯機[せんたくき]が壊[こわ]れたので、乾燥[かんそう]機能[きのう]つきに買[か]い替[か]えました。',
        translation: ['Karena mesin cuci lama rusak, saya menggantinya dengan yang memiliki fungsi pengering.', 'My old washing machine broke, so I replaced it with a washer-dryer.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 洗濯機[せんたくき].', 'Choose the correct reading for 洗濯機[せんたくき].'],
        '洗濯機[せんたくき]',
        [
          ['せんたくき', 'せんたくき'],
          ['せんたっき', 'せんたっき'],
          ['せんたくぎ', 'せんたくぎ'],
          ['あらたくき', 'あらたくき'],
        ],
        0,
        [
          ['Benar! Bacaan baku 洗濯機 adalah せんたくき (meski dalam percakapan cepat kadang terdengar せんたっき).', 'Correct! The standard reading of 洗濯機 is せんたくき (even though casual speech sometimes contracts it to せんたっき).'],
          ['せんたっき adalah pelafalan kasual, bukan bacaan kamus yang baku.', 'せんたっき is a casual pronunciation, not the standard dictionary reading.'],
          ['機 dibaca き tanpa tenten.', '機 is unvoiced き.'],
          ['洗 di kata majemuk ini memakai bacaan on せん.', '洗 takes its on-reading せん in this compound.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Pagi-pagi Anda memasukkan kemeja dan handuk kotor untuk dicuci sebelum berangkat kerja. Lengkapi kalimatnya.', 'Early in the morning, you load dirty shirts and towels to wash before work. Complete the sentence.'],
        '出勤[しゅっきん]前[まえ]に、たまったタオルを（　）に入[い]れて回[まわ]しました。',
        [
          ['洗濯機[せんたくき]', '洗濯機[せんたくき]'],
          ['押[お]し入[い]れ', '押[お]し入[い]れ'],
          ['引[ひ]き出[だ]し', '引[ひ]き出[だ]し'],
          ['棚[たな]', '棚[たな]'],
        ],
        0,
        [
          ['Benar! 洗濯機に入れて回す berarti memasukkan ke mesin cuci lalu menjalankannya.', 'Correct! 洗濯機に入れて回す means putting laundry in the washing machine and running it.'],
          ['押し入れ adalah lemari tanam gaya Jepang.', '押し入れ is a built-in Japanese closet.'],
          ['引き出し adalah laci.', '引き出し means drawer.'],
          ['棚 adalah rak.', '棚 means shelf.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V495',
    meaning: ['cucian piring; barang yang harus dicuci', 'dishes to wash; washing-up'],
    usage: [
      'Paling sering mengacu pada tumpukan piring, gelas, dan panci kotor di bak cuci setelah makan (洗い物をする = mencuci piring). Kadang juga dipakai untuk pakaian yang harus dicuci.',
      'Most commonly refers to dirty dishes, glasses, and cookware waiting in the sink after a meal (洗い物をする = do the dishes), though it can occasionally refer to laundry.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '夕飯[ゆうはん]のあとで洗[あら]い物[もの]をする', translation: ['mencuci piring setelah makan malam', 'to do the dishes after dinner'] },
        { ja: '流[なが]しに洗[あら]い物[もの]がたまる', translation: ['cucian piring menumpuk di bak cuci', 'dishes pile up in the sink'] },
      ],
      kanjiLinks: [
        { character: '洗', meaning: ['mencuci', 'wash'] },
        { character: '物', meaning: ['benda; barang', 'thing; item'] },
      ],
    },
    examples: [
      {
        context: ['Pembagian tugas rumah', 'Sharing chores'],
        ja: '今日[きょう]は料理[りょうり]を作[つく]ってもらったので、洗[あら]い物[もの]は私[わたし]がやります。',
        translation: ['Hari ini kamu yang memasak, jadi bagian cuci piring saya yang kerjakan.', 'You cooked today, so I’ll take care of the washing-up.'],
      },
      {
        context: ['Di dapur', 'In the kitchen'],
        ja: '冬[ふゆ]の洗[あら]い物[もの]は水[みず]が冷[つめ]たいので、ゴム手袋[てぶくろ]を使[つか]っています。',
        translation: ['Di musim dingin air untuk mencuci piring dingin, jadi saya memakai sarung tangan karet.', 'The water is cold for doing dishes in winter, so I wear rubber gloves.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 洗[あら]い物[もの].', 'Choose the correct reading for 洗[あら]い物[もの].'],
        '洗[あら]い物[もの]',
        [
          ['あらいもの', 'あらいもの'],
          ['せんいもの', 'せんいもの'],
          ['あらいぶつ', 'あらいぶつ'],
          ['せんたくもの', 'せんたくもの'],
        ],
        0,
        [
          ['Benar! 洗い物 dibaca あらいもの.', 'Correct! 洗い物 is read あらいもの.'],
          ['洗 di sini memakai bacaan kun あら(い).', '洗 takes the kun-reading あら(い) here.'],
          ['物 dibaca もの, bukan ぶつ.', '物 is read もの, not ぶつ.'],
          ['せんたくもの adalah 洗濯物 (cucian baju).', 'せんたくもの is 洗濯物 (laundry).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Karena lelah pulang kerja, tumpukan piring kotor di bak cuci dapur belum sempat dicuci. Lengkapi kalimatnya.', 'Exhausted after work, you left dirty dishes piling up in the kitchen sink. Complete the sentence.'],
        'きのうは疲[つか]れて寝[ね]てしまったので、台所[だいどころ]に（　）がたまっています。',
        [
          ['洗[あら]い物[もの]', '洗[あら]い物[もの]'],
          ['材料[ざいりょう]', '材料[ざいりょう]'],
          ['道具[どうぐ]', '道具[どうぐ]'],
          ['電源[でんげん]', '電源[でんげん]'],
        ],
        0,
        [
          ['Benar! 台所に洗い物がたまっている berarti cucian piring menumpuk di dapur.', 'Correct! 台所に洗い物がたまっている means dishes have piled up in the kitchen.'],
          ['材料 adalah bahan masakan atau material.', '材料 means ingredients or materials.'],
          ['道具 adalah peralatan/perkakas.', '道具 means tools.'],
          ['電源 adalah daya listrik/tombol daya.', '電源 means power supply.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V496',
    meaning: ['menjemur; mengeringkan di udara terbuka', 'to hang out to dry; to air out; to sun-dry'],
    usage: [
      'Menyatakan tindakan menggantung atau meletakkan cucian, futon, atau bahan makanan di bawah sinar matahari / angin agar kering (洗濯物を干す = menjemur cucian, 布団を干す = menjemur futon).',
      'Describes hanging laundry, airing out futons, or drying food outdoors in the sun or breeze (洗濯物を干す = hang out laundry, 布団を干す = air out a futon).',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'transitive',
      collocations: [
        { ja: 'ベランダに布団[ふとん]を干[ほ]す', translation: ['menjemur futon di balkon', 'to air out a futon on the balcony'] },
        { ja: '雨[あめ]の日[ひ]は部屋[へや]の中[なか]に洗濯物[せんたくもの]を干[ほ]す', translation: ['menjemur cucian di dalam ruangan saat hujan', 'to hang laundry indoors on rainy days'] },
      ],
      kanjiLinks: [
        { character: '干', meaning: ['kering; menjemur', 'dry; air out'] },
      ],
    },
    examples: [
      {
        context: ['Pagi yang cerah', 'On a sunny morning'],
        ja: 'よく晴[は]れているので、朝[あさ]のうちに布団[ふとん]をベランダに干[ほ]しました。',
        translation: ['Karena sangat cerah, pagi-pagi saya sudah menjemur futon di balkon.', 'It’s so clear today that I hung the futon out on the balcony this morning.'],
      },
      {
        context: ['Saat musim hujan', 'During the rainy season'],
        ja: '梅雨[つゆ]の時期[じき]は外[そと]に干[ほ]せないので、室内[しつない]に干[ほ]して扇風機[せんぷうき]を当[あ]てます。',
        translation: ['Saat musim hujan tidak bisa menjemur di luar, jadi saya menjemur di dalam ruangan dan menyalakan kipas angin.', 'During the rainy season I can’t dry clothes outside, so I hang them indoors with a fan blowing on them.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 干[ほ]す.', 'Choose the correct reading for 干[ほ]す.'],
        '干[ほ]す',
        [
          ['ほす', 'ほす'],
          ['かわす', 'かわす'],
          ['かんす', 'かんす'],
          ['たす', 'たす'],
        ],
        0,
        [
          ['Benar! 干す dibaca ほす.', 'Correct! 干す is read ほす.'],
          ['かわす bukan bacaan 干す (mengeringkan adalah 乾かす).', 'かわす is not 干す (to dry is 乾かす).'],
          ['かん adalah bacaan on untuk 干, bukan bacaan verba 干す.', 'かん is an on-reading of 干, not the verb reading.'],
          ['たす adalah 足す (menambahkan).', 'たす is 足す (to add).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda selesai mencuci dan ingin menggantung kemeja basah di balkon sebelum berangkat. Lengkapi kalimatnya.', 'You finished washing clothes and want to hang the wet shirts on the balcony before leaving. Complete the sentence.'],
        '家[いえ]を出[で]る前[まえ]に、洗[あら]ったばかりのシャツをベランダに（　）おきます。',
        [
          ['干[ほ]して', '干[ほ]して'],
          ['畳[たた]んで', '畳[たた]んで'],
          ['捨[す]てて', '捨[す]てて'],
          ['壊[こわ]して', '壊[こわ]して'],
        ],
        0,
        [
          ['Benar! シャツをベランダに干しておく berarti menjemur kemeja di balkon terlebih dahulu.', 'Correct! シャツをベランダに干しておく means hanging the shirts out on the balcony ahead of time.'],
          ['畳む berarti melipat (dilakukan setelah kering).', '畳む means to fold (done after drying).'],
          ['捨てる berarti membuang.', '捨てる means to throw away.'],
          ['壊す berarti merusak.', '壊す means to break.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V497',
    meaning: ['mengering; menjadi kering (pakaian / rambut / tanah)', 'to get dry; to dry up'],
    usage: [
      'Verba intransitif (自動詞) pasangan dari 乾かす. Menyatakan suatu benda basah yang berubah menjadi kering secara alami atau setelah dijemur (洗濯物が乾く = cucian mengering, 地面が乾く = tanah mengering).',
      'Intransitive counterpart of 乾かす. Expresses that a wet object becomes dry naturally or after hanging out (洗濯物が乾く = the laundry dries, 地面が乾く = the ground dries).',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'intransitive',
      pair: { term: '乾かす', reading: 'かわかす', role: 'transitive' },
      collocations: [
        { ja: '風[かぜ]が強[つよ]くて洗濯物[せんたくもの]がすぐ乾[かわ]く', translation: ['angin kencang membuat cucian cepat kering', 'the strong wind makes the laundry dry quickly'] },
        { ja: 'ペンキが完全[かんぜん]に乾[かわ]くまで触[さわ]らない', translation: ['tidak menyentuh sampai cat benar-benar kering', 'not to touch until the paint is completely dry'] },
      ],
      nuance: [
        {
          compareTerm: '渇く',
          compareReading: 'かわく',
          diff: [
            'Keduanya dibaca かわく, tetapi kanji 乾く dipakai untuk benda/permukaan yang mengering dari air (服が乾く, 髪が乾く), sedangkan 渇く khusus untuk rasa haus pada tenggorokan (喉が渇く = haus).',
            'Both are read かわく, but 乾く is for objects or surfaces drying out (clothes, hair, paint), while 渇く is specifically for feeling thirsty (喉が渇く).',
          ],
        },
      ],
      kanjiLinks: [
        { character: '乾', meaning: ['kering', 'dry'] },
      ],
    },
    examples: [
      {
        context: ['Mengecek jemuran', 'Checking the laundry'],
        ja: '厚手[あつで]のジーンズは冬[ふゆ]だとなかなか乾[かわ]きません。',
        translation: ['Celana jins yang tebal sulit kering saat musim dingin.', 'Thick jeans take a long time to dry in winter.'],
      },
      {
        context: ['Mengecat rak', 'Painting a shelf'],
        ja: '塗[ぬ]り直[なお]した棚[たな]のペンキが乾[かわ]くまで、一晩[ひとばん]そのまま置[お]いておきます。',
        translation: ['Saya membiarkan rak yang baru dicat ulang semalaman sampai catnya kering.', 'I’ll leave the repainted shelf overnight until the paint dries.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih kanji dan bentuk verba yang tepat untuk kalimat "baju yang basah akhirnya kering".', 'Choose the right kanji and verb form for "the wet clothes finally dried".'],
        '日[ひ]の当[あ]たる場所[ばしょ]に干[ほ]したら、二時間[にじかん]ほどでタオルが（　）。',
        [
          ['乾[かわ]きました', '乾[かわ]きました'],
          ['乾[かわ]かしました', '乾[かわ]かしました'],
          ['渇[かわ]きました', '渇[かわ]きました'],
          ['汚[よご]れました', '汚[よご]れました'],
        ],
        0,
        [
          ['Benar! タオルが乾きました memakai verba intransitif 乾く untuk benda yang mengering.', 'Correct! タオルが乾きました uses intransitive 乾く for an object drying.'],
          ['乾かしました adalah transitif (memerlukan partikel を).', '乾かしました is transitive (requires を).'],
          ['渇く khusus untuk tenggorokan haus (喉が渇く), bukan handuk.', '渇く is for thirst (喉が渇く), not towels.'],
          ['汚れました berarti menjadi kotor.', '汚れました means got dirty.'],
        ],
        { skill: 'form' },
      ),
      bilingualQ(
        ['Hujan sudah reda, tetapi tanah di lapangan masih belum cukup kering untuk dipakai bermain sepak bola. Lengkapi kalimatnya.', 'The rain stopped, yet the field ground is still not dry enough for soccer. Complete the sentence.'],
        '雨[あめ]は止[や]みましたが、グラウンドの土[つち]がまだ（　）いません。',
        [
          ['乾[かわ]いて', '乾[かわ]いて'],
          ['乾[かわ]かして', '乾[かわ]かして'],
          ['干[ほ]して', '干[ほ]して'],
          ['畳[たた]んで', '畳[たた]んで'],
        ],
        0,
        [
          ['Benar! 土がまだ乾いていません berarti tanahnya masih belum kering.', 'Correct! 土がまだ乾いていません means the ground is not dry yet.'],
          ['乾かして adalah bentuk transitif.', '乾かして is the transitive form.'],
          ['干して berarti menjemur (transitif).', '干して means hanging out to dry (transitive).'],
          ['畳んで berarti melipat.', '畳んで means folding.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V498',
    meaning: ['mengeringkan (dengan pengering / kipas / handuk)', 'to dry (something)'],
    usage: [
      'Verba transitif (他動詞) pasangan dari 乾く. Menyatakan tindakan aktif mengeringkan sesuatu dengan hair dryer, mesin pengering, atau angin (ドライヤーで髪を乾かす = mengeringkan rambut dengan hair dryer).',
      'Transitive counterpart of 乾く. Expresses actively drying something using a hair dryer, dryer, or airflow (ドライヤーで髪を乾かす = blow-dry one’s hair).',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'transitive',
      pair: { term: '乾く', reading: 'かわく', role: 'intransitive' },
      collocations: [
        { ja: 'ドライヤーで髪[かみ]を乾[かわ]かす', translation: ['mengeringkan rambut dengan pengering rambut', 'to dry one’s hair with a hair dryer'] },
        { ja: '雨[あめ]にぬれた靴[くつ]を新聞紙[しんぶんし]で乾[かわ]かす', translation: ['mengeringkan sepatu yang basah hujan dengan koran', 'to dry rain-soaked shoes using newspaper'] },
      ],
      kanjiLinks: [
        { character: '乾', meaning: ['kering', 'dry'] },
      ],
    },
    examples: [
      {
        context: ['Sehabis mandi', 'After a bath'],
        ja: '髪[かみ]を乾[かわ]かさないまま寝[ね]ると、風邪[かぜ]を引[ひ]きやすいですよ。',
        translation: ['Kalau tidur tanpa mengeringkan rambut, Anda mudah masuk angin.', 'If you go to sleep without drying your hair, you can easily catch a cold.'],
      },
      {
        context: ['Pulang kehujanan', 'Coming home in the rain'],
        ja: 'ぬれた傘[かさ]は玄関[げんかん]で広[ひろ]げて乾[かわ]かしてから閉[と]じます。',
        translation: ['Payung yang basah saya buka dan keringkan di pintu masuk dulu sebelum dilipat.', 'I open my wet umbrella in the entryway to dry it before closing it up.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bentuk transitif yang tepat untuk "mengeringkan rambut dengan hair dryer".', 'Choose the correct transitive form for "to dry hair with a hair dryer".'],
        'お風呂[ふろ]から出[で]たら、すぐドライヤーで髪[かみ]を（　）。',
        [
          ['乾[かわ]かします', '乾[かわ]かします'],
          ['乾[かわ]きます', '乾[かわ]きます'],
          ['片付[かたづ]きます', '片付[かたづ]きます'],
          ['残[のこ]ります', '残[のこ]ります'],
        ],
        0,
        [
          ['Benar! 髪を乾かす memakai verba transitif dengan partikel を.', 'Correct! 髪を乾かす uses the transitive verb with を.'],
          ['乾きます adalah intransitif (dipakai dengan が, misalnya 髪が乾きます).', '乾きます is intransitive (used with が, as in 髪が乾きます).'],
          ['片付きます berarti menjadi rapi (intransitif).', '片付きます means becomes tidy (intransitive).'],
          ['残ります berarti tersisa (intransitif).', '残ります means remains (intransitive).'],
        ],
        { skill: 'form' },
      ),
      bilingualQ(
        ['Sepatu olahraga Anda basah terkena hujan sehingga Anda meletakkannya di depan kipas angin agar cepat kering. Lengkapi kalimatnya.', 'Your sneakers got soaked in the rain, so you place them in front of a fan to dry them quickly. Complete the sentence.'],
        '明日[あした]も履[は]きたいので、扇風機[せんぷうき]の風[かぜ]で運動靴[うんどうぐつ]を（　）います。',
        [
          ['乾[かわ]かして', '乾[かわ]かして'],
          ['乾[かわ]いて', '乾[かわ]いて'],
          ['汚[よご]して', '汚[よご]して'],
          ['取[と]り付[つ]けて', '取[と]り付[つ]けて'],
        ],
        0,
        [
          ['Benar! 運動靴を乾かしています berarti sedang mengeringkan sepatu olahraga.', 'Correct! 運動靴を乾かしています means drying the sneakers.'],
          ['乾いて adalah bentuk intransitif.', '乾いて is the intransitive form.'],
          ['汚して berarti mengotori.', '汚して means making dirty.'],
          ['取り付けて berarti memasang.', '取り付けて means attaching/installing.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V499',
    meaning: ['melipat (pakaian / futon / payung / kursi lipat)', 'to fold (clothes, futon, umbrella)'],
    usage: [
      'Menyatakan tindakan melipat benda fleksibel atau yang bisa dilipat seperti pakaian, handuk, futon, maupun payung (洗濯物を畳む = melipat cucian, 布団を畳む = melipat futon). Juga dipakai secara kiasan dalam 店を畳む (menutup usaha toko).',
      'Means folding clothes, towels, futons, or collapsible items like umbrellas (洗濯物を畳む = fold laundry, 布団を畳む = fold up a futon). Idiomatically, 店を畳む means to close down a shop.',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'transitive',
      collocations: [
        { ja: '乾[かわ]いた洗濯物[せんたくもの]を畳[たた]む', translation: ['melipat cucian yang sudah kering', 'to fold dry laundry'] },
        { ja: '朝[あさ]起[お]きたら布団[ふとん]を畳[たた]んで押[お]し入[い]れにしまう', translation: ['melipat futon saat bangun pagi dan menyimpannya di lemari tanam', 'to fold the futon upon waking and put it in the closet'] },
      ],
      kanjiLinks: [
        { character: '畳', meaning: ['melipat; tikar tatami', 'fold; tatami mat'] },
      ],
    },
    examples: [
      {
        context: ['Pekerjaan rumah', 'Household chores'],
        ja: '取[と]り込[こ]んだ洗濯物[せんたくもの]は、しわにならないうちにすぐ畳[たた]みます。',
        translation: ['Cucian yang sudah diangkat langsung saya lipat sebelum kusut.', 'I fold the laundry as soon as I bring it in so it doesn’t wrinkle.'],
      },
      {
        context: ['Di dalam bus', 'On a bus'],
        ja: '混[こ]んでいるバスに乗[の]るときは、ベビーカーを畳[たた]むようにしています。',
        translation: ['Saat naik bus yang padat, saya berusaha melipat kereta dorong bayi.', 'When boarding a crowded bus, I make sure to fold up the stroller.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 畳[たた]む.', 'Choose the correct reading for 畳[たた]む.'],
        '畳[たた]む',
        [
          ['たたむ', 'たたむ'],
          ['たたみむ', 'たたみむ'],
          ['じょうむ', 'じょうむ'],
          ['つつむ', 'つつむ'],
        ],
        0,
        [
          ['Benar! 畳む dibaca たたむ.', 'Correct! 畳む is read たたむ.'],
          ['たたみ adalah kata benda 畳 (tikar tatami); verbanya adalah たたむ.', 'たたみ is the noun 畳 (tatami mat); the verb is たたむ.'],
          ['じょう adalah satuan hitung tikar tatami (六畳), bukan verba.', 'じょう is the counter for tatami mats, not the verb reading.'],
          ['つつむ adalah 包む (membungkus).', 'つつむ is 包む (to wrap).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Sebelum memasukkan baju ke dalam koper untuk perjalanan, Anda melipatnya rapi agar muat lebih banyak. Lengkapi kalimatnya.', 'Before packing clothes into your suitcase for a trip, you fold them neatly to save space. Complete the sentence.'],
        'スーツケースにたくさん入[はい]るように、服[ふく]を小[ちい]さく（　）入[い]れました。',
        [
          ['畳[たた]んで', '畳[たた]んで'],
          ['干[ほ]して', '干[ほ]して'],
          ['直[なお]して', '直[なお]して'],
          ['捨[す]てて', '捨[す]てて'],
        ],
        0,
        [
          ['Benar! 服を小さく畳んで入れる berarti melipat baju kecil-kecil lalu memasukkannya.', 'Correct! 服を小さく畳んで入れる means folding clothes compactly and packing them.'],
          ['干して berarti menjemur.', '干して means hanging out to dry.'],
          ['直して berarti memperbaiki.', '直して means fixing.'],
          ['捨てて berarti membuang.', '捨てて means throwing away.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V500',
    meaning: ['penyimpanan; ruang simpan', 'storage; putting away'],
    usage: [
      'Menyebut baik tindakan menata/menyimpan barang ke dalam lemari/kotak (季節の服を収納する) maupun kapasitas/ruang penyimpanan pada rumah atau furnitur (収納が多い部屋 = kamar dengan banyak ruang penyimpanan).',
      'Refers both to storing items neatly inside closets/boxes (季節の服を収納する) and to storage space itself in real estate or furniture (収納が多い部屋 = a room with plenty of storage).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '冬物[ふゆもの]のコートを箱[はこ]に収納[しゅうのう]する', translation: ['menyimpan mantel musim dingin di dalam kotak', 'to store winter coats in a box'] },
        { ja: '収納[しゅうのう]スペースを上手[じょうず]に使[つか]う', translation: ['memanfaatkan ruang penyimpanan dengan baik', 'to make good use of storage space'] },
      ],
      kanjiLinks: [
        { character: '収', meaning: ['menampung; menyimpan', 'take in; store'] },
        { character: '納', meaning: ['memasukkan; menyimpan', 'put away; supply'] },
      ],
    },
    examples: [
      {
        context: ['Mencari apartemen', 'Apartment hunting'],
        ja: '荷物[にもつ]が多[おお]いので、収納[しゅうのう]が広[ひろ]いアパートを探[さが]しています。',
        translation: ['Karena barang saya banyak, saya mencari apartemen yang ruang penyimpanannya luas.', 'I have a lot of belongings, so I’m looking for an apartment with ample storage.'],
      },
      {
        context: ['Menata kamar', 'Organizing a room'],
        ja: 'ベッドの下[した]のスペースも、本[ほん]や季節[きせつ]の服[ふく]の収納[しゅうのう]に役立[やくだ]ちます。',
        translation: ['Ruang di bawah tempat tidur juga berguna untuk menyimpan buku dan pakaian musiman.', 'The space under the bed is also useful for storing books and seasonal clothes.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 収納[しゅうのう].', 'Choose the correct reading for 収納[しゅうのう].'],
        '収納[しゅうのう]',
        [
          ['しゅうのう', 'しゅうのう'],
          ['しゅのう', 'しゅのう'],
          ['しゅうな', 'しゅうな'],
          ['おさのう', 'おさのう'],
        ],
        0,
        [
          ['Benar! 収納 dibaca しゅうのう dengan dua bunyi panjang.', 'Correct! 収納 is read しゅうのう with two long vowels.'],
          ['収 dibaca panjang しゅう, bukan しゅ.', '収 has a long vowel しゅう, not しゅ.'],
          ['納 dibaca のう, bukan な.', '納 is read のう, not な.'],
          ['Di kata majemuk ini 収 memakai bacaan on しゅう, bukan kun おさ.', '収 takes its on-reading しゅう in this compound.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda membeli kotak plastik lipat agar pakaian musim dingin tertata rapi di dalam lemari. Lengkapi kalimatnya.', 'You buy collapsible plastic boxes to keep winter clothes neatly stored in the closet. Complete the sentence.'],
        '押[お]し入[い]れの中[なか]を整理[せいり]するために、プラスチックの（　）ケースを買[か]いました。',
        [
          ['収納[しゅうのう]', '収納[しゅうのう]'],
          ['清掃[せいそう]', '清掃[せいそう]'],
          ['修理[しゅうり]', '修理[しゅうり]'],
          ['留守[るす]', '留守[るす]'],
        ],
        0,
        [
          ['Benar! 収納ケース adalah kotak penyimpanan.', 'Correct! 収納ケース means storage case / storage bin.'],
          ['清掃 berarti pembersihan.', '清掃 means cleaning.'],
          ['修理 berarti perbaikan.', '修理 means repair.'],
          ['留守 berarti tidak berada di rumah.', '留守 means absence from home.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V501',
    meaning: ['lemari tanam (bergaya Jepang dengan pintu geser)', 'built-in Japanese closet (oshiire)'],
    usage: [
      'Lemari tanam berdinding dalam dengan pintu geser (fusuma) yang khas pada kamar beralas tatami (和室), umumnya terdiri dari dua tingkat (上段 dan 下段) untuk menyimpan futon dan kotak barang.',
      'A deep built-in closet with sliding doors typical of Japanese-style rooms, usually divided into upper and lower shelves designed to hold futons and storage boxes.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '押[お]し入[い]れに布団[ふとん]をしまう', translation: ['menyimpan futon ke dalam lemari tanam', 'to put the futon away in the built-in closet'] },
        { ja: '押[お]し入[い]れの奥[おく]から古[ふる]いアルバムを出[だ]す', translation: ['mengeluarkan album lama dari bagian dalam lemari tanam', 'to pull an old photo album out from the back of the closet'] },
      ],
      kanjiLinks: [
        { character: '押', meaning: ['mendorong', 'push'] },
        { character: '入', meaning: ['memasukkan', 'put in'] },
      ],
    },
    examples: [
      {
        context: ['Pergantian musim', 'Changing seasons'],
        ja: '暖[あたた]かくなったので、冬用[ふゆよう]の毛布[もうふ]を押[お]し入[い]れの上[うえ]の段[だん]にしまいました。',
        translation: ['Karena cuaca sudah hangat, saya menyimpan selimut musim dingin di tingkat atas lemari tanam.', 'Now that it’s warm, I put the winter blankets on the upper shelf of the oshiire closet.'],
      },
      {
        context: ['Membersihkan rumah', 'Cleaning the house'],
        ja: '押[お]し入[い]れの中[なか]は湿気[しっけ]がたまりやすいので、ときどき戸[と]を開[あ]けて風[かぜ]を通[とお]します。',
        translation: ['Di dalam lemari tanam mudah lembap, jadi sesekali saya membuka pintunya agar angin masuk.', 'Moisture builds up easily inside the built-in closet, so I open the sliding doors occasionally to air it out.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 押[お]し入[い]れ.', 'Choose the correct reading for 押[お]し入[い]れ.'],
        '押[お]し入[い]れ',
        [
          ['おしいれ', 'おしいれ'],
          ['おしはいれ', 'おしはいれ'],
          ['ひきいれ', 'ひきいれ'],
          ['おしにゅうれ', 'おしにゅうれ'],
        ],
        0,
        [
          ['Benar! 押し入れ dibaca おしいれ.', 'Correct! 押し入れ is read おしいれ.'],
          ['入 di sini dibaca いれ (dari 入れる), bukan はいれ.', '入 is read いれ (from 入れる), not はいれ.'],
          ['押 dibaca おし, bukan ひき (引き出し adalah laci).', '押 is read おし, not ひき (引き出し means drawer).'],
          ['Kata ini memakai bacaan kun おしいれ, bukan にゅう.', 'This word uses the kun-reading おしいれ, not にゅう.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Tamu menginap di kamar bergaya Jepang sehingga Anda mengambil kasur futon cadangan dari lemari berpintu geser. Lengkapi kalimatnya.', 'A guest is staying in the Japanese-style room, so you take out a spare futon from the sliding-door closet. Complete the sentence.'],
        'お客様[きゃくさま]用[よう]の布団[ふとん]を和室[わしつ]の（　）から出[だ]しておきました。',
        [
          ['押[お]し入[い]れ', '押[お]し入[い]れ'],
          ['洗濯機[せんたくき]', '洗濯機[せんたくき]'],
          ['引[ひ]き出[だ]し', '引[ひ]き出[だ]し'],
          ['電源[でんげん]', '電源[でんげん]'],
        ],
        0,
        [
          ['Benar! 押し入れ adalah lemari tanam kamar Jepang tempat menyimpan futon.', 'Correct! 押し入れ is the built-in Japanese closet where futons are kept.'],
          ['洗濯機 adalah mesin cuci.', '洗濯機 means washing machine.'],
          ['引き出し adalah laci (terlalu kecil untuk futon).', '引き出し means drawer (too small for a futon).'],
          ['電源 adalah daya listrik.', '電源 means power supply.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V502',
    meaning: ['laci', 'drawer'],
    usage: [
      'Menyebut laci pada meja belajar, meja kerja, lemari pakaian, atau lemari dapur yang dibuka dengan cara ditarik (引き出しを開ける/閉める).',
      'Refers to a sliding drawer in a desk, dresser, or kitchen cabinet (引き出しを開ける/閉める = open/close a drawer).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '机[つくえ]の引[ひ]き出[だ]しを整理[せいり]する', translation: ['merapikan laci meja', 'to organize a desk drawer'] },
        { ja: '引[ひ]き出[だ]しからハサミとペンを取[と]り出[だ]す', translation: ['mengambil gunting dan pulpen dari laci', 'to take scissors and a pen out of the drawer'] },
      ],
      kanjiLinks: [
        { character: '引', meaning: ['menarik', 'pull'] },
        { character: '出', meaning: ['mengeluarkan', 'take out'] },
      ],
    },
    examples: [
      {
        context: ['Di meja belajar', 'At a study desk'],
        ja: 'パスポートや通帳[つうちょう]など大事[だいじ]なものは、鍵[かぎ]のかかる引[ひ]き出[だ]しにしまってあります。',
        translation: ['Barang penting seperti paspor dan buku tabungan disimpan di laci yang bisa dikunci.', 'Valuables like my passport and bankbook are kept in a lockable drawer.'],
      },
      {
        context: ['Di dapur', 'In the kitchen'],
        ja: 'スプーンとフォークは、シンクの横[よこ]の二段目[にだんめ]の引[ひ]き出[だ]しに入[はい]っています。',
        translation: ['Sendok dan garpu ada di laci tingkat kedua di sebelah bak cuci.', 'The spoons and forks are in the second drawer next to the sink.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 引[ひ]き出[だ]し.', 'Choose the correct reading for 引[ひ]き出[だ]し.'],
        '引[ひ]き出[だ]し',
        [
          ['ひきだし', 'ひきだし'],
          ['ひきでし', 'ひきでし'],
          ['おしいれ', 'おしいれ'],
          ['いんだし', 'いんだし'],
        ],
        0,
        [
          ['Benar! 引き出し dibaca ひきだし.', 'Correct! 引き出し is read ひきだし.'],
          ['出 di sini berasal dari 出す sehingga dibaca だし, bukan でし.', '出 comes from 出す so it is read だし, not でし.'],
          ['おしいれ adalah 押し入れ (lemari tanam).', 'おしいれ is 押し入れ (built-in closet).'],
          ['引 di kata ini memakai bacaan kun ひき, bukan いん.', '引 takes the kun-reading ひき here, not いん.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Rekan kerja menanyakan letak stempel kantor, dan Anda menjawab benda itu ada di dalam laci paling kanan meja. Lengkapi kalimatnya.', 'A coworker asks where the office stamp is, and you say it is inside the rightmost desk drawer. Complete the sentence.'],
        '印鑑[いんかん]なら、私[わたし]の机[つくえ]の一番[いちばん]右[みぎ]の（　）に入[はい]っていますよ。',
        [
          ['引[ひ]き出[だ]し', '引[ひ]き出[だ]し'],
          ['押[お]し入[い]れ', '押[お]し入[い]れ'],
          ['洗[あら]い物[もの]', '洗[あら]い物[もの]'],
          ['修理[しゅうり]', '修理[しゅうり]'],
        ],
        0,
        [
          ['Benar! 机の一番右の引き出し berarti laci meja paling kanan.', 'Correct! 机の一番右の引き出し means the rightmost desk drawer.'],
          ['押し入れ adalah lemari tanam besar untuk futon.', '押し入れ is a large built-in closet for futons.'],
          ['洗い物 adalah cucian piring.', '洗い物 means dishes to wash.'],
          ['修理 adalah perbaikan.', '修理 means repair.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V503',
    meaning: ['rak', 'shelf; rack'],
    usage: [
      'Menyebut rak terbuka untuk menata buku, piring, barang dagangan di toko, maupun rak bagasi di atas kursi kereta (本棚 = rak buku, 網棚 = rak bagasi kereta).',
      'Refers to an open shelf for books, dishes, store merchandise, or overhead train luggage racks (本棚 = bookshelf, 網棚 = overhead rack).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '壁[かべ]に木[き]の棚[たな]を取[と]り付[つ]ける', translation: ['memasang rak kayu di dinding', 'to mount a wooden shelf on the wall'] },
        { ja: '棚[たな]の上[うえ]のほこりを拭[ふ]く', translation: ['mengelap debu di atas rak', 'to wipe dust off the top of the shelf'] },
      ],
      kanjiLinks: [
        { character: '棚', meaning: ['rak', 'shelf'] },
      ],
    },
    examples: [
      {
        context: ['Di supermarket', 'At the supermarket'],
        ja: '台風[たいふう]の前[まえ]の日[ひ]は、パンや水[みず]の棚[たな]がほとんど空[から]になっていました。',
        translation: ['Sehari sebelum topan, rak roti dan air minum hampir kosong seluruhnya.', 'The day before the typhoon, the bread and water shelves were nearly empty.'],
      },
      {
        context: ['Di ruang kerja', 'In a study'],
        ja: '一番[いちばん]上[うえ]の棚[たな]は手[て]が届[とど]かないので、椅子[いす]に乗[の]って本[ほん]を取[と]りました。',
        translation: ['Karena rak paling atas tidak terjangkau tangan, saya naik ke kursi untuk mengambil buku.', 'I couldn’t reach the top shelf, so I stood on a chair to get the book.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 棚[たな].', 'Choose the correct reading for 棚[たな].'],
        '棚[たな]',
        [
          ['たな', 'たな'],
          ['だな', 'だな'],
          ['はこ', 'はこ'],
          ['まど', 'まど'],
        ],
        0,
        [
          ['Benar! Saat berdiri sendiri 棚 dibaca たな (menjadi だな hanya dalam kata majemuk seperti 本棚).', 'Correct! Standalone 棚 is read たな (it voices to だな only in compounds like 本棚).'],
          ['だな dipakai dalam kata majemuk seperti 本棚 (ほんだな), bukan saat berdiri sendiri.', 'だな occurs in compounds like 本棚, not when standalone.'],
          ['はこ adalah 箱 (kotak).', 'はこ is 箱 (box).'],
          ['まど adalah 窓 (jendela).', 'まど is 窓 (window).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Di dapur yang sempit, Anda menata botol bumbu di papan rak dinding supaya mudah diambil saat memasak. Lengkapi kalimatnya.', 'In a compact kitchen, you line up spice bottles on a wall shelf so they are easy to reach while cooking. Complete the sentence.'],
        '調味料[ちょうみりょう]はすぐ取[と]れるように、コンロの横[よこ]の（　）に並[なら]べてあります。',
        [
          ['棚[たな]', '棚[たな]'],
          ['針[はり]', '針[はり]'],
          ['布[ぬの]', '布[ぬの]'],
          ['鍵[かぎ]', '鍵[かぎ]'],
        ],
        0,
        [
          ['Benar! コンロの横の棚に並べる berarti menata di rak samping kompor.', 'Correct! コンロの横の棚に並べる means arranging them on the shelf next to the stove.'],
          ['針 adalah jarum.', '針 means needle.'],
          ['布 adalah kain.', '布 means cloth.'],
          ['鍵 adalah kunci.', '鍵 means key.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V504',
    meaning: ['alat; perkakas; perlengkapan', 'tool; implement; instrument; utensil'],
    usage: [
      'Menyebut alat atau perkakas yang dipakai untuk melakukan suatu pekerjaan: perkakas rumah tangga (大工道具), peralatan dapur (料理の道具), peralatan olahraga, maupun perlengkapan melukis.',
      'Refers broadly to tools, implements, or gear used for a task, including hand tools, cooking utensils, painting supplies, and sports equipment.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '料理[りょうり]の道具[どうぐ]をそろえる', translation: ['melengkapi peralatan memasak', 'to gather cooking utensils'] },
        { ja: '道具[どうぐ]を大切[たいせつ]に扱[あつか]う', translation: ['memperlakukan peralatan dengan hati-hati', 'to take good care of one’s tools'] },
      ],
      kanjiLinks: [
        { character: '道', meaning: ['jalan; cara', 'way; path'] },
        { character: '具', meaning: ['alat; perlengkapan', 'tool; equipment'] },
      ],
    },
    examples: [
      {
        context: ['Merakit furnitur', 'Assembling furniture'],
        ja: '机[つくえ]を組[く]み立[た]てるのに必要[ひつよう]な道具[どうぐ]は、すべて箱[はこ]の中[なか]に入[はい]っていました。',
        translation: ['Semua alat yang diperlukan untuk merakit meja sudah ada di dalam kotak.', 'All the tools needed to assemble the desk were included inside the box.'],
      },
      {
        context: ['Pelajaran seni', 'Art class'],
        ja: '使[つか]い終[お]わった絵[え]の道具[どうぐ]は、きれいに洗[あら]ってから片付[かたづ]けてください。',
        translation: ['Cuci bersih peralatan melukis yang sudah dipakai sebelum dibereskan.', 'Please wash the painting tools thoroughly before putting them away.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 道具[どうぐ].', 'Choose the correct reading for 道具[どうぐ].'],
        '道具[どうぐ]',
        [
          ['どうぐ', 'どうぐ'],
          ['どうく', 'どうく'],
          ['みちぐ', 'みちぐ'],
          ['とうぐ', 'とうぐ'],
        ],
        0,
        [
          ['Benar! 道具 dibaca どうぐ.', 'Correct! 道具 is read どうぐ.'],
          ['具 dibaca bersuara ぐ, bukan く.', '具 is voiced ぐ, not く.'],
          ['道 di kata majemuk ini dibaca どう, bukan みち.', '道 takes the on-reading どう in this compound.'],
          ['道 dibaca どう (bersuara), bukan とう.', '道 is voiced どう, not とう.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Untuk berkemah pertama kalinya, Anda meminjam tenda dan perlengkapan masak dari teman alih-alih membeli semuanya. Lengkapi kalimatnya.', 'For your first camping trip, you borrow a tent and gear from a friend instead of buying everything. Complete the sentence.'],
        '初[はじ]めてのキャンプなので、テントなどの（　）は友達[ともだち]に借[か]りました。',
        [
          ['道具[どうぐ]', '道具[どうぐ]'],
          ['材料[ざいりょう]', '材料[ざいりょう]'],
          ['留守[るす]', '留守[るす]'],
          ['清掃[せいそう]', '清掃[せいそう]'],
        ],
        0,
        [
          ['Benar! テントなどの道具 berarti perlengkapan seperti tenda.', 'Correct! テントなどの道具 means gear/equipment such as a tent.'],
          ['材料 adalah bahan mentah atau bahan makanan.', '材料 means ingredients or raw materials.'],
          ['留守 berarti sedang tidak di rumah.', '留守 means away from home.'],
          ['清掃 berarti pembersihan.', '清掃 means cleaning.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V505',
    meaning: ['bahan (masakan / bangunan / kerajinan)', 'ingredients; materials'],
    usage: [
      'Menyebut bahan yang digunakan untuk memasak (カレーの材料 = bahan kari) maupun bahan bangunan/kerajinan yang bentuk dasarnya masih dikenali (家具の材料 = bahan kayu furnitur).',
      'Refers to cooking ingredients (カレーの材料 = curry ingredients) as well as physical building or crafting materials (家具の材料 = materials for furniture).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: 'スーパーで夕食[ゆうしょく]の材料[ざいりょう]を買[か]う', translation: ['membeli bahan makan malam di supermarket', 'to buy ingredients for dinner at the supermarket'] },
        { ja: 'レシピを見[み]て必要[ひつよう]な材料[ざいりょう]を確認[かくにん]する', translation: ['melihat resep untuk memastikan bahan yang diperlukan', 'to check the recipe for required ingredients'] },
      ],
      nuance: [
        {
          compareTerm: '原料',
          compareReading: 'げんりょう',
          diff: [
            '材料 dipakai untuk bahan masakan sehari-hari dan material yang wujudnya diolah secara fisik (sayuran, kayu, kain). 原料 lebih menekankan bahan baku industri yang berubah wujud secara kimiawi (susu sebagai 原料 keju, minyak bumi sebagai 原料 plastik).',
            '材料 covers everyday cooking ingredients and physical crafting/building materials. 原料 refers to raw materials transformed chemically or industrially (milk as the raw material for cheese, crude oil for plastic).',
          ],
        },
      ],
      kanjiLinks: [
        { character: '材', meaning: ['kayu; bahan', 'timber; material'] },
        { character: '料', meaning: ['bahan; biaya', 'material; fee'] },
      ],
    },
    examples: [
      {
        context: ['Membuat kue', 'Baking'],
        ja: 'ケーキを作[つく]る前[まえ]に、小麦粉[こむぎこ]や卵[たまご]などの材料[ざいりょう]を全部[ぜんぶ]計[はか]っておきます。',
        translation: ['Sebelum membuat kue, saya menimbang semua bahan seperti tepung terigu dan telur terlebih dahulu.', 'Before baking a cake, I measure out all the ingredients like flour and eggs in advance.'],
      },
      {
        context: ['Di toko perlengkapan DIY', 'At a DIY store'],
        ja: '本棚[ほんだな]を手作[てづく]りするため、ホームセンターで木[き]の材料[ざいりょう]を買[か]ってきました。',
        translation: ['Untuk membuat rak buku sendiri, saya membeli bahan kayu di toko perkakas.', 'To build a bookshelf by hand, I bought wooden materials at the home improvement store.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 材料[ざいりょう].', 'Choose the correct reading for 材料[ざいりょう].'],
        '材料[ざいりょう]',
        [
          ['ざいりょう', 'ざいりょう'],
          ['さいりょう', 'さいりょう'],
          ['ざいりょ', 'ざいりょ'],
          ['げんりょう', 'げんりょう'],
        ],
        0,
        [
          ['Benar! 材料 dibaca ざいりょう.', 'Correct! 材料 is read ざいりょう.'],
          ['材 dibaca bersuara ざい, bukan さい.', '材 is voiced ざい, not さい.'],
          ['料 dibaca panjang りょう, bukan りょ.', '料 has a long vowel りょう, not りょ.'],
          ['げんりょう adalah 原料 (bahan baku industri).', 'げんりょう is 原料 (raw material).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Di kelas memasak, instruktur meminta peserta memeriksa daftar sayur dan bumbu sebelum mulai memotong. Lengkapi kalimatnya.', 'In cooking class, the instructor asks students to check the list of vegetables and seasonings before chopping. Complete the sentence.'],
        '料理[りょうり]を始[はじ]める前[まえ]に、机[つくえ]の上[うえ]に（　）が全部[ぜんぶ]そろっているか見[み]ましょう。',
        [
          ['材料[ざいりょう]', '材料[ざいりょう]'],
          ['修理[しゅうり]', '修理[しゅうり]'],
          ['収納[しゅうのう]', '収納[しゅうのう]'],
          ['電源[でんげん]', '電源[でんげん]'],
        ],
        0,
        [
          ['Benar! 材料が全部そろっているか見る berarti memastikan semua bahan masakan sudah lengkap.', 'Correct! 材料が全部そろっているか見る means checking that all the ingredients are ready.'],
          ['修理 berarti perbaikan.', '修理 means repair.'],
          ['収納 berarti penyimpanan.', '収納 means storage.'],
          ['電源 berarti daya listrik.', '電源 means power supply.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V506',
    meaning: ['kain', 'cloth; fabric'],
    usage: [
      'Menyebut lembaran kain dari katun, sutra, linen, atau bahan tekstil lain untuk menjahit, membungkus, atau mengelap (布で拭く = mengelap dengan kain, 布を切る = memotong kain).',
      'Refers to woven fabric or a piece of cloth used for sewing, wrapping, or wiping (布で拭く = wipe with a cloth, 布を切る = cut fabric).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '柔[やわ]らかい布[ぬの]でメガネを拭[ふ]く', translation: ['mengelap kacamata dengan kain lembut', 'to wipe glasses with a soft cloth'] },
        { ja: '花柄[はながら]の布[ぬの]でエプロンを縫[ぬ]う', translation: ['menjahit celemek dari kain bermotif bunga', 'to sew an apron from floral fabric'] },
      ],
      kanjiLinks: [
        { character: '布', meaning: ['kain', 'cloth; fabric'] },
      ],
    },
    examples: [
      {
        context: ['Merawat laptop', 'Caring for a laptop'],
        ja: 'パソコンの画面[がめん]にほこりが付[つ]いたので、乾[かわ]いた布[ぬの]でそっと拭[ふ]きました。',
        translation: ['Karena layar laptop berdebu, saya mengelapnya pelan-pelan dengan kain kering.', 'Dust settled on the laptop screen, so I gently wiped it with a dry cloth.'],
      },
      {
        context: ['Kerajinan jahit', 'Sewing craft'],
        ja: '手芸[しゅげい]店[てん]で丈夫[じょうぶ]な布[ぬの]を買[か]って、買[か]い物[もの]バッグを作[つく]りました。',
        translation: ['Saya membeli kain yang kuat di toko kerajinan lalu membuat tas belanja.', 'I bought sturdy fabric at a craft shop and made a shopping tote.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 布[ぬの].', 'Choose the correct reading for 布[ぬの].'],
        '布[ぬの]',
        [
          ['ぬの', 'ぬの'],
          ['ふ', 'ふ'],
          ['いと', 'いと'],
          ['かわ', 'かわ'],
        ],
        0,
        [
          ['Benar! Saat berdiri sendiri 布 dibaca ぬの.', 'Correct! Standalone 布 is read ぬの.'],
          ['ふ adalah bacaan on dalam kata seperti 布団 (ふとん) atau 財布 (さいふ).', 'ふ is the on-reading in compounds like 布団 or 財布.'],
          ['いと adalah 糸 (benang).', 'いと is 糸 (thread).'],
          ['かわ adalah 革/皮 (kulit).', 'かわ is 革/皮 (leather/skin).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Untuk membersihkan lensa kamera agar tidak tergores, Anda mengelapnya perlahan memakai selembar kain halus. Lengkapi kalimatnya.', 'To clean a camera lens without scratching it, you wipe it gently with a fine piece of cloth. Complete the sentence.'],
        'カメラのレンズは傷[きず]がつきやすいので、専用[せんよう]の（　）で拭[ふ]いてください。',
        [
          ['布[ぬの]', '布[ぬの]'],
          ['針[はり]', '針[はり]'],
          ['棚[たな]', '棚[たな]'],
          ['鍵[かぎ]', '鍵[かぎ]'],
        ],
        0,
        [
          ['Benar! 専用の布で拭く berarti mengelap dengan kain khusus.', 'Correct! 専用の布で拭く means wiping with a dedicated cloth.'],
          ['針 adalah jarum.', '針 means needle.'],
          ['棚 adalah rak.', '棚 means shelf.'],
          ['鍵 adalah kunci.', '鍵 means key.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V507',
    meaning: ['benang', 'thread; yarn; string'],
    usage: [
      'Menyebut benang jahit, benang wol, maupun tali halus (針に糸を通す = memasukkan benang ke jarum, 糸を切る = memotong benang).',
      'Refers to sewing thread, yarn, or fine string (針に糸を通す = thread a needle, 糸を切る = cut the thread).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '針[はり]の穴[あな]に糸[いと]を通[とお]す', translation: ['memasukkan benang ke lubang jarum', 'to thread a needle'] },
        { ja: 'ボタンが取[と]れたので同[おな]じ色[いろ]の糸[いと]で縫[ぬ]う', translation: ['menjahit kancing yang lepas dengan benang sewarna', 'to sew a loose button with matching thread'] },
      ],
      kanjiLinks: [
        { character: '糸', meaning: ['benang', 'thread'] },
      ],
    },
    examples: [
      {
        context: ['Memperbaiki kemeja', 'Mending a shirt'],
        ja: 'コートの袖[そで]の糸[いと]がほつれていたので、はさみできれいに切[き]りました。',
        translation: ['Benang di lengan mantel terurai, jadi saya memotongnya rapi dengan gunting.', 'A thread on the coat sleeve was frayed, so I trimmed it neatly with scissors.'],
      },
      {
        context: ['Merajut', 'Knitting'],
        ja: '祖母[そぼ]は太[ふと]い毛[け]の糸[いと]を使[つか]って、冬用[ふゆよう]のマフラーを編[あ]んでくれました。',
        translation: ['Nenek merajutkan syal musim dingin untuk saya memakai benang wol yang tebal.', 'My grandmother knitted me a winter scarf using thick woolen yarn.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 糸[いと].', 'Choose the correct reading for 糸[いと].'],
        '糸[いと]',
        [
          ['いと', 'いと'],
          ['ぬの', 'ぬの'],
          ['はり', 'はり'],
          ['し', 'し'],
        ],
        0,
        [
          ['Benar! 糸 dibaca いと.', 'Correct! 糸 is read いと.'],
          ['ぬの adalah 布 (kain).', 'ぬの is 布 (cloth).'],
          ['はり adalah 針 (jarum).', 'はり is 針 (needle).'],
          ['し adalah bacaan on dalam kata seperti 絹糸 atau 綿糸.', 'し is the on-reading in certain compounds, not the standalone word.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Kancing kemeja putih Anda lepas sehingga Anda menyiapkan jarum dan benang putih untuk menjahitnya kembali. Lengkapi kalimatnya.', 'A button fell off your white shirt, so you prepare a needle and white thread to sew it back on. Complete the sentence.'],
        'シャツのボタンを付[つ]け直[なお]すために、針[はり]と白[しろ]い（　）を用意[ようい]しました。',
        [
          ['糸[いと]', '糸[いと]'],
          ['棚[たな]', '棚[たな]'],
          ['鍵[かぎ]', '鍵[かぎ]'],
          ['電源[でんげん]', '電源[でんげん]'],
        ],
        0,
        [
          ['Benar! 針と白い糸 berarti jarum dan benang putih.', 'Correct! 針と白い糸 means a needle and white thread.'],
          ['棚 adalah rak.', '棚 means shelf.'],
          ['鍵 adalah kunci.', '鍵 means key.'],
          ['電源 adalah daya listrik.', '電源 means power supply.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V508',
    meaning: ['jarum (jahit / jam / suntik)', 'needle; clock hand; pin'],
    usage: [
      'Menyebut jarum jahit (縫い針), jarum jam (時計の針), jarum suntik (注射の針), maupun mata kail pancing (釣り針).',
      'Refers to a sewing needle (縫い針), a clock hand (時計の針), a syringe needle (注射の針), or a fishhook (釣り針).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '針[はり]に糸[いと]を通[とお]す', translation: ['memasukkan benang ke jarum', 'to thread a needle'] },
        { ja: '時計[とけい]の針[はり]が十二時[じゅうにじ]を指[さ]す', translation: ['jarum jam menunjuk pukul dua belas', 'the hands of the clock point to twelve'] },
      ],
      kanjiLinks: [
        { character: '針', meaning: ['jarum', 'needle'] },
      ],
    },
    examples: [
      {
        context: ['Menjahit di rumah', 'Sewing at home'],
        ja: '部屋[へや]が暗[くら]いと針[はり]の穴[あな]が見[み]えにくいので、スタンドライトをつけました。',
        translation: ['Kalau kamar gelap lubang jarum susah terlihat, jadi saya menyalakan lampu meja.', 'It’s hard to see the eye of the needle in a dim room, so I turned on the desk lamp.'],
      },
      {
        context: ['Mengecek jam dinding', 'Checking a wall clock'],
        ja: '電池[でんち]が切[き]れたらしく、壁[かべ]の時計[とけい]の針[はり]が止[と]まったままです。',
        translation: ['Tampaknya baterainya habis; jarum jam dinding berhenti bergerak.', 'The battery seems to have died—the hands on the wall clock have stopped moving.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 針[はり].', 'Choose the correct reading for 針[はり].'],
        '針[はり]',
        [
          ['はり', 'はり'],
          ['かぎ', 'かぎ'],
          ['ぬの', 'ぬの'],
          ['しん', 'しん'],
        ],
        0,
        [
          ['Benar! 針 dibaca はり.', 'Correct! 針 is read はり.'],
          ['かぎ adalah 鍵 (kunci).', 'かぎ is 鍵 (key).'],
          ['ぬの adalah 布 (kain).', 'ぬの is 布 (cloth).'],
          ['しん adalah bacaan on dalam kata majemuk seperti 方針 atau 秒針.', 'しん is the on-reading in compounds like 方針 or 秒針.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Setelah selesai menjahit kancing, Anda menyimpan jarum kembali ke bantalannya agar tidak hilang atau terinjak. Lengkapi kalimatnya.', 'After sewing a button, you stick the needle back into the pincushion so it does not get lost or stepped on. Complete the sentence.'],
        '使[つか]い終[お]わった（　）は危[あぶ]ないので、必[かなら]ず針山[はりやま]に刺[さ]しておきます。',
        [
          ['針[はり]', '針[はり]'],
          ['布[ぬの]', '布[ぬの]'],
          ['棚[たな]', '棚[たな]'],
          ['洗[あら]い物[もの]', '洗[あら]い物[もの]'],
        ],
        0,
        [
          ['Benar! 使い終わった針は危ない berarti jarum yang sudah selesai dipakai berbahaya jika dibiarkan tergeletak.', 'Correct! 使い終わった針は危ない means used needles are dangerous if left loose.'],
          ['布 adalah kain.', '布 means cloth.'],
          ['棚 adalah rak.', '棚 means shelf.'],
          ['洗い物 adalah cucian piring.', '洗い物 means dishes to wash.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V509',
    meaning: ['gunting', 'scissors'],
    usage: [
      'Alat pemotong kertas, kain, atau kemasan. Lazim ditulis dalam hiragana はさみ atau katakana ハサミ (kanji 鋏 jarang dipakai dalam tulisan sehari-hari). Biasa dipakai bersama partikel で untuk alat (はさみで切る = memotong dengan gunting).',
      'Scissors for cutting paper, cloth, or packaging. Usually written in hiragana はさみ or katakana ハサミ (the kanji 鋏 is rare). Uses で as the instrument marker (はさみで切る = cut with scissors).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: 'はさみで紙[かみ]をまっすぐ切[き]る', translation: ['memotong kertas lurus dengan gunting', 'to cut paper straight with scissors'] },
        { ja: 'キッチン用[よう]のはさみで袋[ふくろ]を開[あ]ける', translation: ['membuka kemasan dengan gunting dapur', 'to open a package with kitchen scissors'] },
      ],
    },
    examples: [
      {
        context: ['Membuka paket', 'Opening a parcel'],
        ja: '手[て]では開[あ]けにくいので、はさみでテープを切[き]って箱[はこ]を開[あ]けました。',
        translation: ['Karena susah dibuka dengan tangan, saya memotong selotip dengan gunting untuk membuka kotak.', 'It was hard to open by hand, so I cut the tape with scissors to open the box.'],
      },
      {
        context: ['Di pesawat', 'On a plane'],
        ja: 'はさみなどの刃物[はもの]は、飛行機[ひこうき]の機内[きない]には持[も]ち込[こ]めません。',
        translation: ['Benda tajam seperti gunting tidak boleh dibawa masuk ke kabin pesawat.', 'Sharp items such as scissors cannot be carried into the airplane cabin.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih partikel yang tepat untuk menyatakan "memotong benang dengan gunting".', 'Choose the right particle for "to cut thread with scissors".'],
        '長[なが]すぎる糸[いと]を、はさみ（　）短[みじか]く切[き]りました。',
        [
          ['で', 'で'],
          ['に', 'に'],
          ['を', 'を'],
          ['へ', 'へ'],
        ],
        0,
        [
          ['Benar! Partikel で menandai alat yang digunakan (はさみで切る).', 'Correct! で marks the tool or instrument used (はさみで切る).'],
          ['に tidak dipakai untuk menandai alat potong.', 'に is not used to mark a cutting instrument.'],
          ['を menandai objek yang dipotong (糸を), bukan alatnya.', 'を marks the object being cut (糸を), not the tool.'],
          ['へ menandai arah tujuan.', 'へ marks direction.'],
        ],
        { skill: 'form' },
      ),
      bilingualQ(
        ['Label harga pada baju baru tidak bisa dilepas dengan tangan, jadi Anda meminjam alat pemotong kecil dari teman. Lengkapi kalimatnya.', 'The price tag on a new shirt will not tear off by hand, so you borrow a cutting tool from a friend. Complete the sentence.'],
        '値札[ねふだ]のタグが切[き]れないので、ちょっと（　）を貸[か]してもらえますか。',
        [
          ['はさみ', 'はさみ'],
          ['棚[たな]', '棚[たな]'],
          ['鍵[かぎ]', '鍵[かぎ]'],
          ['留守[るす]', '留守[るす]'],
        ],
        0,
        [
          ['Benar! はさみを貸してもらう berarti meminjam gunting untuk memotong label.', 'Correct! はさみを貸してもらう means borrowing scissors to cut off the tag.'],
          ['棚 adalah rak.', '棚 means shelf.'],
          ['鍵 adalah kunci.', '鍵 means key.'],
          ['留守 berarti sedang tidak berada di rumah.', '留守 means away from home.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V510',
    meaning: ['perbaikan; reparasi; servis', 'repair; mending; servicing'],
    usage: [
      'Menyebut kegiatan memperbaiki mesin, barang elektronik, kendaraan, sepatu, atau bagian bangunan yang rusak (パソコンを修理する = memperbaiki laptop, 修理に出す = mengirim ke tempat servis). Dapat ditambah する.',
      'Refers to repairing broken machines, electronics, vehicles, shoes, or building fixtures (パソコンを修理する = repair a laptop, 修理に出す = send in for repair). Pairs with する.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '壊[こわ]れた時計[とけい]を修理[しゅうり]に出[だ]す', translation: ['menyerahkan jam yang rusak untuk diperbaiki', 'to send a broken watch in for repair'] },
        { ja: '修理[しゅうり]代[だい]を見積[みつ]もってもらう', translation: ['meminta perkiraan biaya perbaikan', 'to get an estimate for the repair cost'] },
      ],
      kanjiLinks: [
        { character: '修', meaning: ['memperbaiki; merawat', 'mend; discipline'] },
        { character: '理', meaning: ['mengatur; menata', 'arrange; logic'] },
      ],
    },
    examples: [
      {
        context: ['Di toko elektronik', 'At an electronics shop'],
        ja: '保証[ほしょう]期間[きかん]のあいだなら、無料[むりょう]で修理[しゅうり]してもらえます。',
        translation: ['Selama masa garansi, Anda bisa mendapat perbaikan gratis.', 'As long as it is within the warranty period, you can have it repaired for free.'],
      },
      {
        context: ['Di bengkel sepeda', 'At a bike shop'],
        ja: 'ブレーキの調子[ちょうし]が悪[わる]かったので、駅前[えきまえ]の店[みせ]で修理[しゅうり]してもらいました。',
        translation: ['Karena remnya bermasalah, saya memperbaikinya di bengkel depan stasiun.', 'The brakes were acting up, so I had them repaired at the shop in front of the station.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 修理[しゅうり].', 'Choose the correct reading for 修理[しゅうり].'],
        '修理[しゅうり]',
        [
          ['しゅうり', 'しゅうり'],
          ['しゅり', 'しゅり'],
          ['しょうり', 'しょうり'],
          ['そうり', 'そうり'],
        ],
        0,
        [
          ['Benar! 修理 dibaca しゅうり dengan vokal panjang しゅう.', 'Correct! 修理 is read しゅうり with a long しゅう.'],
          ['修 dibaca panjang しゅう, bukan しゅ.', '修 has a long vowel しゅう, not しゅ.'],
          ['しょうり adalah 勝利 (kemenangan).', 'しょうり is 勝利 (victory).'],
          ['そうり adalah 総理 (perdana menteri).', 'そうり is 総理 (prime minister).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Layar ponsel Anda retak setelah terjatuh sehingga Anda membawanya ke pusat servis untuk diperbaiki. Lengkapi kalimatnya.', 'Your phone screen cracked after a drop, so you bring it to a service center to be fixed. Complete the sentence.'],
        'スマホの画面[がめん]が割[わ]れたので、店[みせ]に（　）に出[だ]しました。',
        [
          ['修理[しゅうり]', '修理[しゅうり]'],
          ['清掃[せいそう]', '清掃[せいそう]'],
          ['収納[しゅうのう]', '収納[しゅうのう]'],
          ['材料[ざいりょう]', '材料[ざいりょう]'],
        ],
        0,
        [
          ['Benar! 修理に出す adalah ungkapan baku untuk memasukkan barang ke tempat servis.', 'Correct! 修理に出す is the standard phrase for sending an item in for repair.'],
          ['清掃 berarti pembersihan.', '清掃 means cleaning.'],
          ['収納 berarti penyimpanan.', '収納 means storage.'],
          ['材料 berarti bahan.', '材料 means ingredients/materials.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V511',
    meaning: ['merusak; memecahkan; membuat rusak', 'to break; to destroy; to ruin (transitive)'],
    usage: [
      'Verba transitif (他動詞) pasangan dari 壊れる. Menyatakan tindakan seseorang yang merusak benda/mesin (おもちゃを壊す = merusak mainan). Juga dipakai dalam ungkapan 体を壊す / お腹を壊す (jatuh sakit / sakit perut).',
      'Transitive counterpart of 壊れる. Expresses someone breaking or damaging an object/machine (おもちゃを壊す = break a toy). Also used idiomatically in 体を壊す (ruin one’s health) and お腹を壊す (upset one’s stomach).',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'transitive',
      pair: { term: '壊れる', reading: 'こわれる', role: 'intransitive' },
      collocations: [
        { ja: 'うっかり借[か]りたカメラを壊[こわ]す', translation: ['tidak sengaja merusak kamera pinjaman', 'to accidentally break a borrowed camera'] },
        { ja: '無理[むり]をして体[からだ]を壊[こわ]す', translation: ['memaksakan diri hingga jatuh sakit', 'to overwork and ruin one’s health'] },
      ],
      kanjiLinks: [
        { character: '壊', meaning: ['rusak; hancur', 'break; demolish'] },
      ],
    },
    examples: [
      {
        context: ['Di rumah', 'At home'],
        ja: '椅子[いす]の上[うえ]で飛[と]び跳[は]ねていたら、弟[おとうと]が椅子[いす]の脚[あし]を壊[こわ]してしまいました。',
        translation: ['Saat melompat-lompat di atas kursi, adik laki-laki saya tidak sengaja mematahkan kaki kursinya.', 'While jumping on the chair, my little brother accidentally broke one of its legs.'],
      },
      {
        context: ['Menjaga kesehatan', 'Taking care of health'],
        ja: '睡眠[すいみん]不足[ぶそく]が続[つづ]くと体[からだ]を壊[こわ]すので、早[はや]めに休[やす]んでください。',
        translation: ['Kalau kurang tidur terus-terusan Anda bisa jatuh sakit, jadi beristirahatlah lebih awal.', 'Ongoing lack of sleep will ruin your health, so please get some rest early.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih verba transitif yang tepat untuk "tidak sengaja merusak komputer kantor".', 'Choose the right transitive verb for "accidentally broke the office computer".'],
        'コーヒーをこぼして、会社[かいしゃ]のパソコンを（　）しまいました。',
        [
          ['壊[こわ]して', '壊[こわ]して'],
          ['壊[こわ]れて', '壊[こわ]れて'],
          ['乾[かわ]いて', '乾[かわ]いて'],
          ['片付[かたづ]いて', '片付[かたづ]いて'],
        ],
        0,
        [
          ['Benar! パソコンを壊す memakai verba transitif karena subjek pelaku menyebabkan kerusakannya.', 'Correct! パソコンを壊す uses the transitive verb since the speaker caused the damage.'],
          ['壊れて adalah intransitif (cocok dengan パソコンが壊れて).', '壊れて is intransitive (matches パソコンが壊れて).'],
          ['乾いて berarti mengering.', '乾いて means dried.'],
          ['片付いて berarti menjadi rapi.', '片付いて means became tidy.'],
        ],
        { skill: 'form' },
      ),
      bilingualQ(
        ['Anda mengingatkan rekan kerja yang lembur terus agar tidak sampai merusak kesehatannya. Lengkapi kalimatnya.', 'You warn a coworker who keeps working overtime not to ruin their health. Complete the sentence.'],
        '毎日[まいにち]残業[ざんぎょう]ばかりしていると、体[からだ]を（　）よ。',
        [
          ['壊[こわ]します', '壊[こわ]します'],
          ['直[なお]します', '直[なお]します'],
          ['畳[たた]みます', '畳[たた]みます'],
          ['干[ほ]します', '干[ほ]します'],
        ],
        0,
        [
          ['Benar! 体を壊す adalah ungkapan umum untuk jatuh sakit / merusak kesehatan.', 'Correct! 体を壊す is a common idiom meaning to ruin one’s health / fall ill.'],
          ['直す berarti memperbaiki.', '直す means to fix.'],
          ['畳む berarti melipat.', '畳む means to fold.'],
          ['干す berarti menjemur.', '干す means to hang out to dry.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V512',
    meaning: ['rusak; patah; tidak berfungsi', 'to break; to be broken; to break down (intransitive)'],
    usage: [
      'Verba intransitif (自動詞) pasangan dari 壊す. Menyatakan suatu benda, mesin, atau alat menjadi rusak tanpa menonjolkan pelaku (エアコンが壊れた = AC-nya rusak, 壊れている = sedang dalam keadaan rusak).',
      'Intransitive counterpart of 壊す. States that an object or machine broke down without focusing on who broke it (エアコンが壊れた = the AC broke, 壊れている = is broken).',
    ],
    guide: {
      pos: 'verb-2',
      transitivity: 'intransitive',
      pair: { term: '壊す', reading: 'こわす', role: 'transitive' },
      collocations: [
        { ja: '夏[なつ]の真[ま]っ最中[さいちゅう]にエアコンが壊[こわ]れる', translation: ['AC rusak di tengah puncak musim panas', 'the air conditioner breaks down in mid-summer'] },
        { ja: 'ジッパーが壊[こわ]れて閉[し]まらない', translation: ['ritsletingnya rusak dan tidak bisa ditutup', 'the zipper is broken and won’t close'] },
      ],
      kanjiLinks: [
        { character: '壊', meaning: ['rusak; hancur', 'break; break down'] },
      ],
    },
    examples: [
      {
        context: ['Di gedung apartemen', 'In an apartment building'],
        ja: 'エレベーターが壊[こわ]れているので、今日[きょう]は五階[ごかい]まで階段[かいだん]で上[あ]がりました。',
        translation: ['Karena lift sedang rusak, hari ini saya naik tangga sampai lantai lima.', 'The elevator is out of order, so I took the stairs up to the fifth floor today.'],
      },
      {
        context: ['Di dapur', 'In the kitchen'],
        ja: '十年[じゅうねん]使[つか]った冷蔵庫[れいぞうこ]がついに壊[こわ]れてしまい、新[あたら]しいのを買[か]いました。',
        translation: ['Kulkas yang sudah dipakai sepuluh tahun akhirnya rusak, jadi saya membeli yang baru.', 'The refrigerator I used for ten years finally broke down, so I bought a new one.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bentuk verba yang tepat untuk menyatakan keadaan "mesin cuci sedang rusak".', 'Choose the right verb form to express "the washing machine is broken".'],
        'きのうから洗濯機[せんたくき]が（　）ので、コインランドリーへ行[い]きました。',
        [
          ['壊[こわ]れている', '壊[こわ]れている'],
          ['壊[こわ]している', '壊[こわ]している'],
          ['直[なお]している', '直[なお]している'],
          ['残[のこ]している', '残[のこ]している'],
        ],
        0,
        [
          ['Benar! 洗濯機が壊れている menyatakan keadaan rusak dengan verba intransitif 壊れる.', 'Correct! 洗濯機が壊れている expresses the broken state using intransitive 壊れる.'],
          ['壊している adalah transitif (memerlukan partikel を).', '壊している is transitive (requires を).'],
          ['直している berarti sedang memperbaiki.', '直している means is fixing.'],
          ['残している berarti sedang menyisakan.', '残している means is leaving behind.'],
        ],
        { skill: 'form' },
      ),
      bilingualQ(
        ['Payung lipat Anda terkena angin topan hingga tulangnya patah dan tidak bisa dipakai lagi. Lengkapi kalimatnya.', 'Your folding umbrella got caught in strong wind and snapped so it can no longer be used. Complete the sentence.'],
        '強[つよ]い風[かぜ]にあおられて、傘[かさ]の骨[ほね]が（　）しまいました。',
        [
          ['壊[こわ]れて', '壊[こわ]れて'],
          ['壊[こわ]して', '壊[こわ]して'],
          ['乾[かわ]いて', '乾[かわ]いて'],
          ['汚[よご]して', '汚[よご]して'],
        ],
        0,
        [
          ['Benar! 傘の骨が壊れてしまった memakai verba intransitif karena subjeknya 骨が.', 'Correct! 傘の骨が壊れてしまった uses the intransitive verb with subject 骨が.'],
          ['壊して adalah transitif.', '壊して is transitive.'],
          ['乾いて berarti mengering.', '乾いて means dried.'],
          ['汚して berarti mengotori (transitif).', '汚して means dirtied (transitive).'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V513',
    meaning: ['memperbaiki; membetulkan; mengoreksi', 'to fix; to repair; to correct'],
    usage: [
      'Verba transitif (他動詞) pasangan dari 直る. Dipakai untuk memperbaiki benda rusak (時計を直す), mengoreksi kesalahan/tulisan (間違いを直す), maupun memperbaiki kebiasaan (生活習慣を直す). Juga menjadi sufiks 〜直す yang berarti "melakukan ulang" (書き直す, やり直す).',
      'Transitive counterpart of 直る. Used for fixing broken objects (時計を直す), correcting mistakes/writing (間違いを直す), or fixing habits. Also acts as a verb suffix 〜直す meaning "to redo" (書き直す = rewrite).',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'transitive',
      pair: { term: '直る', reading: 'なおる', role: 'intransitive' },
      collocations: [
        { ja: '作文[さくぶん]の間違[まちが]いを直[なお]す', translation: ['mengoreksi kesalahan dalam karangan', 'to correct mistakes in an essay'] },
        { ja: '悪[わる]い癖[くせ]を直[なお]す', translation: ['memperbaiki kebiasaan buruk', 'to break a bad habit'] },
      ],
      nuance: [
        {
          compareTerm: '治す',
          compareReading: 'なおす',
          diff: [
            'Keduanya dibaca なおす, tetapi 直す dipakai untuk benda, mesin, kesalahan, sikap, atau kebiasaan (機械を直す, 間違いを直す). 治す khusus untuk menyembuhkan penyakit atau luka (病気を治す, けがを治す).',
            'Both are read なおす, but 直す is for fixing objects, errors, or habits, whereas 治す is specifically for curing illnesses or healing injuries (病気を治す).',
          ],
        },
      ],
      kanjiLinks: [
        { character: '直', meaning: ['lurus; memperbaiki', 'straight; fix'] },
      ],
    },
    examples: [
      {
        context: ['Di kelas menulis', 'In a writing class'],
        ja: '先生[せんせい]に指摘[してき]された漢字[かんじ]の間違[まちが]いを、赤[あか]いペンで直[なお]しました。',
        translation: ['Saya membetulkan kesalahan kanji yang ditunjukkan guru memakai pulpen merah.', 'I corrected the kanji mistakes the teacher pointed out using a red pen.'],
      },
      {
        context: ['Di rumah', 'At home'],
        ja: 'ぐらぐらしていた椅子[いす]のねじを締[し]めて、自分[じぶん]で直[なお]しました。',
        translation: ['Saya mengencangkan sekrup kursi yang goyang dan memperbaikinya sendiri.', 'I tightened the screws on the wobbly chair and fixed it myself.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih kanji yang tepat untuk "mengoreksi kesalahan pada laporan".', 'Choose the right kanji for "to correct mistakes in a report".'],
        '提出[ていしゅつ]する前[まえ]に、レポートの誤字[ごじ]を（　）おきます。',
        [
          ['直[なお]して', '直[なお]して'],
          ['治[なお]して', '治[なお]して'],
          ['壊[こわ]して', '壊[こわ]して'],
          ['残[のこ]して', '残[のこ]して'],
        ],
        0,
        [
          ['Benar! 直す dipakai untuk membetulkan kesalahan tulisan atau benda rusak.', 'Correct! 直す is used for correcting errors or fixing objects.'],
          ['治す khusus untuk menyembuhkan penyakit atau luka.', '治す is only for curing illness or healing injuries.'],
          ['壊す berarti merusak.', '壊す means to break.'],
          ['残す berarti menyisakan.', '残す means to leave behind.'],
        ],
        { skill: 'form' },
      ),
      bilingualQ(
        ['Rantai sepeda Anda lepas di tengah jalan sehingga Anda berhenti sejenak di pinggir untuk membetulkannya. Lengkapi kalimatnya.', 'Your bicycle chain slipped off midway, so you pull over to fix it. Complete the sentence.'],
        '自転車[じてんしゃ]のチェーンが外[はず]れたので、道[みち]のはしに止[と]めて（　）ました。',
        [
          ['直[なお]し', '直[なお]し'],
          ['汚[よご]し', '汚[よご]し'],
          ['干[ほ]し', '干[ほ]し'],
          ['取[と]り消[け]し', '取[と]り消[け]し'],
        ],
        0,
        [
          ['Benar! 直しました berarti memperbaikinya.', 'Correct! 直しました means fixed it.'],
          ['汚しました berarti mengotorinya.', '汚しました means dirtied it.'],
          ['干しました berarti menjemurnya.', '干しました means hung it out to dry.'],
          ['取り消しました berarti membatalkannya.', '取り消しました means canceled it.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V514',
    meaning: ['mengotori; menodai', 'to make dirty; to stain; to soil (transitive)'],
    usage: [
      'Verba transitif (他動詞) pasangan dari 汚れる. Menyatakan tindakan seseorang yang menyebabkan pakaian, lantai, tangan, atau lingkungan menjadi kotor (服を汚す = mengotori baju, 川を汚す = mencemari sungai).',
      'Transitive counterpart of 汚れる. Expresses making clothes, floors, hands, or the environment dirty (服を汚す = stain one’s clothes, 川を汚す = pollute a river).',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'transitive',
      pair: { term: '汚れる', reading: 'よごれる', role: 'intransitive' },
      collocations: [
        { ja: 'ソースをこぼしてテーブルクロスを汚[よご]す', translation: ['menumpahkan saus hingga mengotori taplak meja', 'to spill sauce and stain the tablecloth'] },
        { ja: '借[か]りた本[ほん]を汚[よご]さないようにカバーをかける', translation: ['menyampul buku pinjaman agar tidak mengotorinya', 'to put a cover on a borrowed book so as not to soil it'] },
      ],
      kanjiLinks: [
        { character: '汚', meaning: ['kotor; noda', 'dirty; stain'] },
      ],
    },
    examples: [
      {
        context: ['Makan mi', 'Eating noodles'],
        ja: 'カレーうどんを食[た]べるときは、シャツを汚[よご]さないようにエプロンをつけます。',
        translation: ['Saat makan udon kari, saya memakai celemek supaya tidak mengotori kemeja.', 'When eating curry udon, I wear a bib so I don’t stain my shirt.'],
      },
      {
        context: ['Di perpustakaan', 'At the library'],
        ja: '図書館[としょかん]の本[ほん]を汚[よご]さないよう、飲[の]み物[もの]は机[つくえ]から離[はな]して置[お]きました。',
        translation: ['Agar tidak mengotori buku perpustakaan, saya menaruh minuman agak jauh dari meja.', 'To avoid staining the library book, I set my drink away from the desk.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 汚[よご]す.', 'Choose the correct reading for 汚[よご]す.'],
        '汚[よご]す',
        [
          ['よごす', 'よごす'],
          ['きたす', 'きたす'],
          ['よごれる', 'よごれる'],
          ['おす', 'おす'],
        ],
        0,
        [
          ['Benar! 汚す dibaca よごす.', 'Correct! 汚す is read よごす.'],
          ['きた(ない) adalah bacaan adjektiva 汚い, bukan verba 汚す.', 'きた(ない) is for the adjective 汚い, not the verb 汚す.'],
          ['よごれる adalah bentuk intransitif 汚れる.', 'よごれる is the intransitive verb 汚れる.'],
          ['おす adalah 押す (mendorong).', 'おす is 押す (to push).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Saat melukis dengan cat air, Anda membentangkan koran lama di lantai supaya cat tidak mengotori ruangan. Lengkapi kalimatnya.', 'While painting with watercolors, you spread old newspapers on the floor so paint does not dirty the room. Complete the sentence.'],
        '絵[え]の具[ぐ]で床[ゆか]を（　）ように、古[ふる]い新聞紙[しんぶんし]を敷[し]きました。',
        [
          ['汚[よご]さない', '汚[よご]さない'],
          ['汚[よご]れない', '汚[よご]れない'],
          ['乾[かわ]かない', '乾[かわ]かない'],
          ['片付[かたづ]かない', '片付[かたづ]かない'],
        ],
        0,
        [
          ['Benar! 床を汚さないように memakai verba transitif dengan partikel を.', 'Correct! 床を汚さないように uses the transitive verb with を.'],
          ['汚れない adalah intransitif (memerlukan 床が汚れない).', '汚れない is intransitive (requires 床が汚れない).'],
          ['乾かない berarti tidak mengering.', '乾かない means does not dry.'],
          ['片付かない berarti tidak menjadi rapi.', '片付かない means does not get tidy.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V515',
    meaning: ['menjadi kotor; ternoda', 'to get dirty; to become stained (intransitive)'],
    usage: [
      'Verba intransitif (自動詞) pasangan dari 汚す. Menyatakan keadaan benda, pakaian, tangan, atau udara yang menjadi kotor (手が汚れる = tangan kotor, 窓が汚れている = jendela kotor).',
      'Intransitive counterpart of 汚す. Describes clothes, hands, surfaces, or air becoming dirty (手が汚れる = hands get dirty, 窓が汚れている = the window is dirty).',
    ],
    guide: {
      pos: 'verb-2',
      transitivity: 'intransitive',
      pair: { term: '汚す', reading: 'よごす', role: 'transitive' },
      collocations: [
        { ja: '庭仕事[にわしごと]で手[て]が泥[どろ]だらけに汚[よご]れる', translation: ['tangan menjadi kotor berlumpur karena berkebun', 'hands get covered in mud from gardening'] },
        { ja: '雨[あめ]のあとで車[くるま]のボディが汚[よご]れている', translation: ['bodi mobil kotor sehabis hujan', 'the car body is dirty after the rain'] },
      ],
      kanjiLinks: [
        { character: '汚', meaning: ['kotor; noda', 'dirty; stained'] },
      ],
    },
    examples: [
      {
        context: ['Pulang bermain', 'Coming home from play'],
        ja: '公園[こうえん]で転[ころ]んだので、ズボンのひざが泥[どろ]で汚[よご]れてしまいました。',
        translation: ['Karena terjatuh di taman, bagian lutut celana jadi kotor terkena lumpur.', 'I fell at the park, so the knees of my pants got stained with mud.'],
      },
      {
        context: ['Membersihkan rumah', 'Housecleaning'],
        ja: '台所[だいどころ]の換気扇[かんきせん]が油[あぶら]でだいぶ汚[よご]れているので、週末[しゅうまつ]に洗[あら]います。',
        translation: ['Kipas pembuangan dapur sudah cukup kotor oleh minyak, jadi akhir pekan ini akan saya cuci.', 'The kitchen exhaust fan is pretty dirty with grease, so I’ll wash it this weekend.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bentuk intransitif yang tepat untuk "kaca jendela kotor karena hujan dan debu".', 'Choose the right intransitive form for "the window glass got dirty from rain and dust".'],
        '台風[たいふう]のあと、窓[まど]ガラスがひどく（　）います。',
        [
          ['汚[よご]れて', '汚[よご]れて'],
          ['汚[よご]して', '汚[よご]して'],
          ['壊[こわ]して', '壊[こわ]して'],
          ['直[なお]して', '直[なお]して'],
        ],
        0,
        [
          ['Benar! 窓ガラスが汚れている memakai verba intransitif 汚れる dengan subjek が.', 'Correct! 窓ガラスが汚れている uses intransitive 汚れる with が.'],
          ['汚している adalah transitif (memerlukan partikel を).', '汚している is transitive (requires を).'],
          ['壊している adalah transitif (sedang merusak).', '壊している is transitive (breaking).'],
          ['直している berarti sedang memperbaiki.', '直している means fixing.'],
        ],
        { skill: 'form' },
      ),
      bilingualQ(
        ['Karena akan berkebun dan memindahkan tanah, Anda memakai pakaian lama yang tidak masalah jika terkena noda. Lengkapi kalimatnya.', 'Since you will be gardening with soil, you wear old clothes you do not mind getting dirty. Complete the sentence.'],
        '庭[にわ]の草抜[くさぬ]きをするので、（　）いい古[ふる]いTシャツに着替[きが]えました。',
        [
          ['汚[よご]れても', '汚[よご]れても'],
          ['汚[よご]しても', '汚[よご]しても'],
          ['壊[こわ]しても', '壊[こわ]しても'],
          ['取[と]り消[け]しても', '取[と]り消[け]しても'],
        ],
        0,
        [
          ['Benar! 汚れてもいい服 adalah ungkapan alami untuk "baju yang tidak apa-apa kotor".', 'Correct! 汚れてもいい服 is the natural phrase for "clothes it’s okay to get dirty".'],
          ['汚しても bernuansa sengaja mengotori, kurang alami dibanding 汚れても.', '汚しても implies intentionally dirtying it and is less natural than 汚れても here.'],
          ['壊しても berarti meski dirusak.', '壊しても means even if broken.'],
          ['取り消しても berarti meski dibatalkan.', '取り消しても means even if canceled.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V516',
    meaning: ['mengganti; menukar (suku cadang / baterai / barang lama dengan yang baru)', 'to replace; to exchange; to swap out'],
    usage: [
      'Menyatakan tindakan mencabut atau menyingkirkan barang lama/habis/cacat lalu menggantinya dengan yang baru (電池を取り替える = mengganti baterai, シーツを取り替える = mengganti seprai, 商品を取り替える = menukar barang cacat).',
      'Expresses removing an old, used-up, or defective item and putting a new one in its place (電池を取り替える = replace batteries, シーツを取り替える = change bedsheets, 商品を取り替える = exchange merchandise).',
    ],
    guide: {
      pos: 'verb-2',
      transitivity: 'transitive',
      collocations: [
        { ja: 'リモコンの電池[でんち]を新[あたら]しいものに取[と]り替[か]える', translation: ['mengganti baterai remote dengan yang baru', 'to replace the remote batteries with new ones'] },
        { ja: '毎週[まいしゅう]日曜[にちよう]にシーツを取[と]り替[か]える', translation: ['mengganti seprai setiap hari Minggu', 'to change the bedsheets every Sunday'] },
      ],
      kanjiLinks: [
        { character: '取', meaning: ['mengambil', 'take'] },
        { character: '替', meaning: ['mengganti; menukar', 'replace; exchange'] },
      ],
    },
    examples: [
      {
        context: ['Di rumah', 'At home'],
        ja: '玄関[げんかん]の電球[でんきゅう]が切[き]れたので、長持[ながも]ちするLEDに取[と]り替[か]えました。',
        translation: ['Karena bola lampu pintu depan putus, saya menggantinya dengan LED yang awet.', 'The entryway lightbulb burned out, so I replaced it with a long-lasting LED.'],
      },
      {
        context: ['Berbelanja', 'Shopping'],
        ja: '買[か]ったシャツにほつれがあったので、レシートを持[も]って店[みせ]で取[と]り替[か]えてもらいました。',
        translation: ['Karena kemeja yang dibeli ada jahitan lepas, saya membawa struk untuk menukarnya di toko.', 'The shirt I bought had a loose seam, so I brought the receipt and had it exchanged at the store.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 取[と]り替[か]える.', 'Choose the correct reading for 取[と]り替[か]える.'],
        '取[と]り替[か]える',
        [
          ['とりかえる', 'とりかえる'],
          ['とりかえす', 'とりかえす'],
          ['とりつける', 'とりつける'],
          ['とりけす', 'とりけす'],
        ],
        0,
        [
          ['Benar! 取り替える dibaca とりかえる.', 'Correct! 取り替える is read とりかえる.'],
          ['とりかえす adalah 取り返す (merebut kembali).', 'とりかえす is 取り返す (to take back).'],
          ['とりつける adalah 取り付ける (memasang).', 'とりつける is 取り付ける (to install/attach).'],
          ['とりけす adalah 取り消す (membatalkan).', 'とりけす is 取り消す (to cancel).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Filter pemurni udara sudah dipakai enam bulan dan mulai berdebu sehingga Anda menggantinya dengan filter baru. Lengkapi kalimatnya.', 'The air purifier filter has been used for six months and is dusty, so you swap it for a fresh one. Complete the sentence.'],
        '空気[くうき]清浄機[せいじょうき]のフィルターが汚[よご]れたので、半年[はんとし]ごとに新[あたら]しいものに（　）います。',
        [
          ['取[と]り替[か]えて', '取[と]り替[か]えて'],
          ['取[と]り消[け]して', '取[と]り消[け]して'],
          ['残[のこ]して', '残[のこ]して'],
          ['畳[たた]んで', '畳[たた]んで'],
        ],
        0,
        [
          ['Benar! 新しいものに取り替える berarti menggantinya dengan yang baru.', 'Correct! 新しいものに取り替える means replacing it with a new one.'],
          ['取り消す berarti membatalkan.', '取り消す means to cancel.'],
          ['残す berarti menyisakan.', '残す means to leave behind.'],
          ['畳む berarti melipat.', '畳む means to fold.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V517',
    meaning: ['membuang; menyingkirkan; meninggalkan (harapan / kebiasaan)', 'to throw away; to discard; to abandon'],
    usage: [
      'Menyatakan tindakan membuang sampah atau barang yang tidak dipakai lagi (ごみを捨てる = membuang sampah). Secara abstrak juga dipakai untuk melepaskan atau menyerah pada sesuatu (夢を捨てる = melepaskan impian).',
      'Means throwing away trash or unwanted items (ごみを捨てる = take out/throw away trash). Figuratively used for giving up something abstract (夢を捨てる = abandon a dream).',
    ],
    guide: {
      pos: 'verb-2',
      transitivity: 'transitive',
      collocations: [
        { ja: '燃[も]えるごみを決[き]まった曜日[ようび]に捨[す]てる', translation: ['membuang sampah yang dapat dibakar pada hari yang ditentukan', 'to put out burnable trash on the designated day'] },
        { ja: '賞味[しょうみ]期限[きげん]が切[き]れた食品[しょくひん]を捨[す]てる', translation: ['membuang makanan yang sudah kedaluwarsa', 'to throw out expired food'] },
      ],
      kanjiLinks: [
        { character: '捨', meaning: ['membuang', 'discard; throw away'] },
      ],
    },
    examples: [
      {
        context: ['Aturan sampah di Jepang', 'Trash rules in Japan'],
        ja: 'ペットボトルはラベルとキャップを外[はず]して、資源[しげん]ごみとして捨[す]てます。',
        translation: ['Botol plastik dilepas label dan tutupnya, lalu dibuang sebagai sampah daur ulang.', 'Remove the label and cap from plastic bottles and dispose of them as recyclables.'],
      },
      {
        context: ['Beres-beres lemari', 'Decluttering a closet'],
        ja: '何年[なんねん]も着[き]ていない服[ふく]は思[おも]い切[き]って捨[す]てることにしました。',
        translation: ['Saya memutuskan memberanikan diri membuang baju-baju yang bertahun-tahun tidak dipakai.', 'I made up my mind to throw away clothes I hadn’t worn in years.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 捨[す]てる.', 'Choose the correct reading for 捨[す]てる.'],
        '捨[す]てる',
        [
          ['すてる', 'すてる'],
          ['たてる', 'たてる'],
          ['しゃてる', 'しゃてる'],
          ['ひろてる', 'ひろてる'],
        ],
        0,
        [
          ['Benar! 捨てる dibaca すてる.', 'Correct! 捨てる is read すてる.'],
          ['たてる adalah 建てる/立てる (membangun/mendirikan).', 'たてる is 建てる/立てる (to build/stand up).'],
          ['しゃ adalah bacaan on dalam kata seperti 四捨五入, bukan verba 捨てる.', 'しゃ is the on-reading in compounds, not the verb reading.'],
          ['ひろ(う) adalah 拾う (memungut), kebalikan dari 捨てる.', 'ひろ(う) is 拾う (to pick up), the opposite of 捨てる.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Di taman tidak ada tempat sampah sehingga pengunjung diminta membawa pulang bungkus makanannya alih-alih membuang sembarangan. Lengkapi kalimatnya.', 'There are no trash cans in the park, so visitors are asked not to litter there. Complete the sentence.'],
        'この公園[こうえん]にごみを（　）ないで、家[いえ]まで持[も]ち帰[かえ]ってください。',
        [
          ['捨[す]て', '捨[す]て'],
          ['残[のこ]さ', '残[のこ]さ'],
          ['直[なお]さ', '直[なお]さ'],
          ['乾[かわ]かさ', '乾[かわ]かさ'],
        ],
        0,
        [
          ['Benar! ごみを捨てないで berarti jangan membuang sampah (di sini).', 'Correct! ごみを捨てないで means please do not throw away trash (here).'],
          ['残さないで berarti jangan menyisakan (biasa untuk makanan di piring).', '残さないで means don’t leave leftovers (usually food).'],
          ['直さないで berarti jangan memperbaiki.', '直さないで means don’t fix.'],
          ['乾かさないで berarti jangan mengeringkan.', '乾かさないで means don’t dry.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V518',
    meaning: ['menyisakan; meninggalkan (pesan / catatan / kesan)', 'to leave behind; to save; to leave unfinished (transitive)'],
    usage: [
      'Verba transitif (他動詞) pasangan dari 残る. Dipakai untuk menyisakan makanan/barang (ご飯を残す = menyisakan nasi, 家族の分を残す = menyisakan bagian keluarga) maupun meninggalkan pesan atau catatan (メモを残す, 記録を残す).',
      'Transitive counterpart of 残る. Used for leaving food behind or setting a share aside (ご飯を残す, 家族の分を残す) as well as leaving a message, record, or impression (メモを残す, 記録を残す).',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'transitive',
      pair: { term: '残る', reading: 'のこる', role: 'intransitive' },
      collocations: [
        { ja: '机[つくえ]の上[うえ]に伝言[でんごん]のメモを残[のこ]す', translation: ['meninggalkan catatan pesan di atas meja', 'to leave a note on the desk'] },
        { ja: '出[だ]された料理[りょうり]を残[のこ]さずに食[た]べる', translation: ['menghabiskan makanan yang disajikan tanpa menyisakan', 'to eat all the food served without leaving leftovers'] },
      ],
      kanjiLinks: [
        { character: '残', meaning: ['sisa; tinggal', 'remain; leave behind'] },
      ],
    },
    examples: [
      {
        context: ['Makan bersama keluarga', 'Family meal'],
        ja: '帰[かえ]りが遅[おそ]い父[ちち]の分[ぶん]のおかずを、冷蔵庫[れいぞうこ]に少[すこ]し残[のこ]しておきました。',
        translation: ['Saya sudah menyisakan sedikit lauk di kulkas untuk ayah yang pulang telat.', 'I saved some side dishes in the fridge for my dad, who is coming home late.'],
      },
      {
        context: ['Di telepon', 'On the phone'],
        ja: '何度[なんど]かけても出[で]なかったので、留守番[るすばん]電話[でんわ]にメッセージを残[のこ]しました。',
        translation: ['Karena tidak diangkat meski ditelepon berkali-kali, saya meninggalkan pesan di mesin penjawab.', 'Nobody answered no matter how many times I called, so I left a message on the answering machine.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih verba transitif yang tepat untuk "meninggalkan pesan di resepsi".', 'Choose the right transitive verb for "left a message at reception".'],
        '担当者[たんとうしゃ]が不在[ふざい]だったので、受付[うけつけ]に名前[なまえ]と用件[ようけん]を（　）きました。',
        [
          ['残[のこ]して', '残[のこ]して'],
          ['残[のこ]って', '残[のこ]って'],
          ['捨[す]てて', '捨[す]てて'],
          ['壊[こわ]して', '壊[こわ]して'],
        ],
        0,
        [
          ['Benar! 名前と用件を残す memakai verba transitif dengan partikel を.', 'Correct! 名前と用件を残す uses the transitive verb with を.'],
          ['残って adalah intransitif (cocok dengan 名前が残って).', '残って is intransitive (matches 名前が残って).'],
          ['捨てて berarti membuang.', '捨てて means throwing away.'],
          ['壊して berarti merusak.', '壊して means breaking.'],
        ],
        { skill: 'form' },
      ),
      bilingualQ(
        ['Porsi ramennya terlalu besar sehingga Anda terpaksa menyisakan sebagian karena sudah terlalu kenyang. Lengkapi kalimatnya.', 'The ramen portion was huge, so you ended up leaving some behind because you were too full. Complete the sentence.'],
        'おなかがいっぱいになってしまい、せっかくのラーメンを少[すこ]し（　）しまいました。',
        [
          ['残[のこ]して', '残[のこ]して'],
          ['残[のこ]って', '残[のこ]って'],
          ['干[ほ]して', '干[ほ]して'],
          ['直[なお]して', '直[なお]して'],
        ],
        0,
        [
          ['Benar! ラーメンを少し残してしまう berarti tidak sengaja menyisakan sedikit ramen.', 'Correct! ラーメンを少し残してしまう means regrettably leaving some ramen uneaten.'],
          ['残って adalah intransitif (tidak cocok dengan ラーメンを).', '残って is intransitive (does not match ラーメンを).'],
          ['干して berarti menjemur.', '干して means hanging out to dry.'],
          ['直して berarti memperbaiki.', '直して means fixing.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V519',
    meaning: ['tersisa; tertinggal; tetap tinggal', 'to remain; to be left over; to stay behind (intransitive)'],
    usage: [
      'Verba intransitif (自動詞) pasangan dari 残す. Menyatakan sesuatu yang masih tersisa (時間が残る = waktu tersisa, 料理が残る = makanan tersisa), seseorang yang tetap tinggal di tempat (学校に残る), atau kenangan/bekas yang membekas (記憶に残る).',
      'Intransitive counterpart of 残る. Describes things left over (時間が残る = time remains, 料理が残る = leftovers remain), someone staying behind (学校に残る), or memories/traces lasting (記憶に残る).',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'intransitive',
      pair: { term: '残す', reading: 'のこす', role: 'transitive' },
      collocations: [
        { ja: 'テストの時間[じかん]があと十分[じゅっぷん]残[のこ]る', translation: ['waktu ujian masih tersisa sepuluh menit lagi', 'ten minutes remain on the test'] },
        { ja: '旅[たび]の思[おも]い出[で]が心[こころ]に残[のこ]る', translation: ['kenangan perjalanan membekas di hati', 'memories of the trip stay in one’s heart'] },
      ],
      kanjiLinks: [
        { character: '残', meaning: ['sisa; tinggal', 'remain; stay'] },
      ],
    },
    examples: [
      {
        context: ['Setelah pesta', 'After a party'],
        ja: 'パーティーのあとでサンドイッチがたくさん残[のこ]ったので、みんなで分[わ]けて持[も]ち帰[かえ]りました。',
        translation: ['Karena setelah pesta masih banyak sandwich tersisa, kami membaginya untuk dibawa pulang.', 'A lot of sandwiches were left over after the party, so we split them up to take home.'],
      },
      {
        context: ['Di sekolah', 'At school'],
        ja: '放課後[ほうかご]も教室[きょうしつ]に残[のこ]って、文化祭[ぶんかさい]のポスターを作[つく]りました。',
        translation: ['Sepulang sekolah saya tetap tinggal di kelas untuk membuat poster festival budaya.', 'I stayed behind in the classroom after school to make posters for the cultural festival.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih verba intransitif yang tepat untuk "di kulkas masih tersisa sedikit susu".', 'Choose the right intransitive verb for "a little milk is still left in the fridge".'],
        '冷蔵庫[れいぞうこ]に牛乳[ぎゅうにゅう]が少[すこ]し（　）いますから、買[か]わなくても大丈夫[だいじょうぶ]です。',
        [
          ['残[のこ]って', '残[のこ]って'],
          ['残[のこ]して', '残[のこ]して'],
          ['壊[こわ]れて', '壊[こわ]れて'],
          ['乾[かわ]いて', '乾[かわ]いて'],
        ],
        0,
        [
          ['Benar! 牛乳が残っている memakai verba intransitif 残る dengan subjek が.', 'Correct! 牛乳が残っている uses intransitive 残る with が.'],
          ['残している adalah transitif (memerlukan partikel を).', '残している is transitive (requires を).'],
          ['壊れている berarti sedang rusak.', '壊れている means is broken.'],
          ['乾いている berarti sedang kering.', '乾いている means is dry.'],
        ],
        { skill: 'form' },
      ),
      bilingualQ(
        ['Walaupun sudah bertahun-tahun berlalu, kalimat penyemangat dari guru itu masih membekas kuat di ingatan Anda. Lengkapi kalimatnya.', 'Even years later, the teacher’s encouraging words still remain vivid in your memory. Complete the sentence.'],
        '卒業[そつぎょう]のときにもらった先生[せんせい]の言葉[ことば]は、今[いま]でも強[つよ]く印象[いんしょう]に（　）います。',
        [
          ['残[のこ]って', '残[のこ]って'],
          ['残[のこ]して', '残[のこ]して'],
          ['汚[よご]れて', '汚[よご]れて'],
          ['片付[かたづ]いて', '片付[かたづ]いて'],
        ],
        0,
        [
          ['Benar! 印象に残る adalah kolokasi baku untuk "membekas / berkesan kuat".', 'Correct! 印象に残る is the standard collocation for "leave a lasting impression".'],
          ['残して adalah transitif (biasanya memakai 印象を残す).', '残して is transitive (used as 印象を残す).'],
          ['汚れて berarti menjadi kotor.', '汚れて means got dirty.'],
          ['片付いて berarti menjadi rapi.', '片付いて means got tidy.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V520',
    meaning: ['memasang; menempelkan (perangkat / rak / komponen)', 'to install; to mount; to attach; to fit'],
    usage: [
      'Menyatakan tindakan memasang alat, komponen, atau perlengkapan pada suatu tempat agar menempel atau siap dipakai (エアコンを取り付ける = memasang AC, 壁にフックを取り付ける = memasang gantungan di dinding).',
      'Expresses installing, mounting, or attaching a device, fixture, or part onto something (エアコンを取り付ける = install an air conditioner, 壁にフックを取り付ける = mount a hook on the wall).',
    ],
    guide: {
      pos: 'verb-2',
      transitivity: 'transitive',
      collocations: [
        { ja: '天井[てんじょう]に新[あたら]しい照明[しょうめい]を取[と]り付[つ]ける', translation: ['memasang lampu baru di langit-langit', 'to install a new light fixture on the ceiling'] },
        { ja: '玄関[げんかん]に防犯[ぼうはん]カメラを取[と]り付[つ]ける', translation: ['memasang kamera keamanan di pintu depan', 'to mount a security camera at the entrance'] },
      ],
      kanjiLinks: [
        { character: '取', meaning: ['mengambil', 'take'] },
        { character: '付', meaning: ['menempelkan; memasang', 'attach; affix'] },
      ],
    },
    examples: [
      {
        context: ['Pindah apartemen', 'Moving apartments'],
        ja: '引[ひ]っ越[こ]したばかりの部屋[へや]に、業者[ぎょうしゃ]に頼[たの]んでエアコンを取[と]り付[つ]けてもらいました。',
        translation: ['Saya meminta teknisi memasang AC di kamar yang baru saja saya tempati.', 'I had a technician install an air conditioner in the room I just moved into.'],
      },
      {
        context: ['Di sepeda', 'On a bicycle'],
        ja: '夜道[よみち]でも安心[あんしん]して走[はし]れるように、自転車[じてんしゃ]に明[あか]るいライトを取[と]り付[つ]けました。',
        translation: ['Saya memasang lampu yang terang di sepeda agar aman berkendara saat malam.', 'I mounted a bright light on my bike so I can ride safely at night.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 取[と]り付[つ]ける.', 'Choose the correct reading for 取[と]り付[つ]ける.'],
        '取[と]り付[つ]ける',
        [
          ['とりつける', 'とりつける'],
          ['とりづける', 'とりづける'],
          ['とりかえる', 'とりかえる'],
          ['とりけす', 'とりけす'],
        ],
        0,
        [
          ['Benar! 取り付ける dibaca とりつける tanpa tenten pada つ.', 'Correct! 取り付ける is read とりつける with unvoiced つ.'],
          ['Berbeda dengan 片付ける (かたづける), 取り付ける memakai つ tanpa tenten.', 'Unlike 片付ける (かたづける), 取り付ける keeps つ unvoiced.'],
          ['とりかえる adalah 取り替える (mengganti).', 'とりかえる is 取り替える (to replace).'],
          ['とりけす adalah 取り消す (membatalkan).', 'とりけす is 取り消す (to cancel).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Karena kamar mandi belum ada gantungan handuk, Anda membeli rak kecil dan memasangnya di dinding. Lengkapi kalimatnya.', 'Because the bathroom lacks a towel rack, you buy a small bar and mount it on the wall. Complete the sentence.'],
        'タオルを掛[か]ける場所[ばしょ]がなかったので、洗面所[せんめんじょ]の壁[かべ]にバーを（　）ました。',
        [
          ['取[と]り付[つ]け', '取[と]り付[つ]け'],
          ['取[と]り消[け]し', '取[と]り消[け]し'],
          ['片付[かたづ]け', '片付[かたづ]け'],
          ['乾[かわ]かし', '乾[かわ]かし'],
        ],
        0,
        [
          ['Benar! 壁にバーを取り付ける berarti memasang palang gantungan di dinding.', 'Correct! 壁にバーを取り付ける means mounting a bar on the wall.'],
          ['取り消す berarti membatalkan.', '取り消す means to cancel.'],
          ['片付ける berarti membereskan.', '片付ける means to tidy up.'],
          ['乾かす berarti mengeringkan.', '乾かす means to dry.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V521',
    meaning: ['membatalkan; mencabut (pesanan / reservasi / ucapan / izin)', 'to cancel; to revoke; to retract'],
    usage: [
      'Menyatakan tindakan membatalkan reservasi, pesanan, janji, atau menarik kembali ucapan/keputusan yang sudah dibuat (予約を取り消す = membatalkan reservasi, 発言を取り消す = menarik ucapan). Lebih resmi daripada キャンセルする.',
      'Means canceling a reservation, order, or appointment, or retracting a statement or license (予約を取り消す = cancel a booking, 発言を取り消す = retract a remark). Slightly more formal than キャンセルする.',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'transitive',
      collocations: [
        { ja: 'ホテルの予約[よやく]を前日[ぜんじつ]までに取[と]り消[け]す', translation: ['membatalkan reservasi hotel paling lambat sehari sebelumnya', 'to cancel a hotel reservation by the day before'] },
        { ja: '先[さき]ほどの発言[はつげん]を取[と]り消[け]す', translation: ['menarik kembali pernyataan tadi', 'to retract one’s earlier statement'] },
      ],
      kanjiLinks: [
        { character: '取', meaning: ['mengambil', 'take'] },
        { character: '消', meaning: ['menghapus; menghilangkan', 'erase; extinguish'] },
      ],
    },
    examples: [
      {
        context: ['Belanja daring', 'Online shopping'],
        ja: 'サイズを間違[まちが]えて注文[ちゅうもん]してしまったので、発送[はっそう]前[まえ]に取[と]り消[け]しました。',
        translation: ['Karena salah memilih ukuran saat memesan, saya membatalkannya sebelum dikirim.', 'I accidentally ordered the wrong size, so I canceled it before it shipped.'],
      },
      {
        context: ['Di klinik', 'At a clinic'],
        ja: '急[きゅう]な出張[しゅっちょう]が入[はい]ったため、歯医者[はいしゃ]の予約[よやく]を取[と]り消[け]して別[べつ]の日[ひ]に変[か]えました。',
        translation: ['Karena mendadak ada dinas luar, saya membatalkan janji dokter gigi dan memindahkannya ke hari lain.', 'An unexpected business trip came up, so I canceled my dentist appointment and moved it to another day.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 取[と]り消[け]す.', 'Choose the correct reading for 取[と]り消[け]す.'],
        '取[と]り消[け]す',
        [
          ['とりけす', 'とりけす'],
          ['とりしょうす', 'とりしょうす'],
          ['とりかえる', 'とりかえる'],
          ['とりつける', 'とりつける'],
        ],
        0,
        [
          ['Benar! 取り消す dibaca とりけす.', 'Correct! 取り消す is read とりけす.'],
          ['消 di sini memakai bacaan kun け(す), bukan しょう.', '消 takes the kun-reading け(す) here, not しょう.'],
          ['とりかえる adalah 取り替える (mengganti).', 'とりかえる is 取り替える (to replace).'],
          ['とりつける adalah 取り付ける (memasang).', 'とりつける is 取り付ける (to install).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Karena badai salju perjalanan Anda batal, sehingga Anda menelepon penginapan untuk membatalkan pesanan kamar. Lengkapi kalimatnya.', 'A snowstorm ruins your travel plans, so you call the inn to cancel your room booking. Complete the sentence.'],
        '大雪[おおゆき]で列車[れっしゃ]が止[と]まったので、旅館[りょかん]に電話[でんわ]して予約[よやく]を（　）ました。',
        [
          ['取[と]り消[け]し', '取[と]り消[け]し'],
          ['取[と]り替[か]え', '取[と]り替[か]え'],
          ['取[と]り付[つ]け', '取[と]り付[つ]け'],
          ['片付[かたづ]け', '片付[かたづ]け'],
        ],
        0,
        [
          ['Benar! 予約を取り消す berarti membatalkan reservasi.', 'Correct! 予約を取り消す means to cancel a reservation.'],
          ['取り替える berarti mengganti barang.', '取り替える means to replace/swap.'],
          ['取り付ける berarti memasang perangkat.', '取り付ける means to install.'],
          ['片付ける berarti membereskan.', '片付ける means to tidy up.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V522',
    meaning: ['daya listrik; sumber daya; tombol power', 'power supply; electrical power; power button'],
    usage: [
      'Menyebut sumber daya listrik atau tombol power pada komputer, ponsel, TV, dan peralatan rumah tangga. Kolokasi wajib: 電源を入れる (menyalakan power), 電源を切る (mematikan power), 電源が落ちる (mati mendadak / kehabisan daya).',
      'Refers to the power supply or power switch on electronics and appliances. Key collocations: 電源を入れる (turn on the power), 電源を切る (turn off the power), 電源が落ちる (power shuts off unexpectedly).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '映画館[えいがかん]ではスマホの電源[でんげん]を切[き]る', translation: ['mematikan daya ponsel di bioskop', 'to turn off one’s phone power in a movie theater'] },
        { ja: 'パソコンの電源[でんげん]を入[い]れてメールを確認[かくにん]する', translation: ['menyalakan laptop untuk mengecek email', 'to power on the computer and check email'] },
      ],
      trap: {
        wrong: ['電源を閉める', '電源を閉める'],
        right: ['電源を切る / 電源を入れる', '電源を切る / 電源を入れる'],
        note: [
          'Untuk menyalakan/mematikan 電源, bahasa Jepang memakai 電源を入れる (menyalakan) dan 電源を切る (mematikan)—bukan 電源を開ける atau 電源を閉める.',
          'Use 電源を入れる (turn on) and 電源を切る (turn off)—never 開ける or 閉める.',
        ],
      },
      kanjiLinks: [
        { character: '電', meaning: ['listrik', 'electricity'] },
        { character: '源', meaning: ['sumber', 'source; origin'] },
      ],
    },
    examples: [
      {
        context: ['Di dalam kereta', 'On a train'],
        ja: '優先席[ゆうせんせき]の近[ちか]くでは、混雑[こんざつ]時[じ]に携帯電話[けいたいでんわ]の電源[でんげん]をお切[き]りください。',
        translation: ['Di dekat kursi prioritas, harap matikan daya ponsel saat kereta padat.', 'Near priority seats, please switch off your mobile phone when the train is crowded.'],
      },
      {
        context: ['Mengatasi gangguan laptop', 'Troubleshooting a laptop'],
        ja: 'パソコンが固[かた]まって動[うご]かないので、一度[いちど]電源[でんげん]を切[き]ってから入[い]れ直[なお]しました。',
        translation: ['Karena laptop macet dan tidak bergerak, saya mematikan dayanya sekali lalu menyalakannya ulang.', 'The laptop froze up, so I turned the power off once and turned it back on.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih verba pasangan yang tepat untuk "mematikan daya televisi sebelum tidur".', 'Choose the right verb collocation for "turn off the TV power before bed".'],
        '寝[ね]る前[まえ]に、テレビとストーブの電源[でんげん]を（　）ください。',
        [
          ['切[き]って', '切[き]って'],
          ['閉[し]めて', '閉[し]めて'],
          ['止[と]めて', '止[と]めて'],
          ['抜[ぬ]いて', '抜[ぬ]いて'],
        ],
        0,
        [
          ['Benar! 電源を切る adalah kolokasi baku untuk mematikan daya listrik/tombol power.', 'Correct! 電源を切る is the standard collocation for switching off the power.'],
          ['閉める dipakai untuk pintu atau jendela, bukan 電源.', '閉める is for doors or windows, not 電源.'],
          ['止める bukan pasangan standar untuk 電源 (lebih cocok untuk mesin/mobil).', '止める is not the standard verb for 電源.'],
          ['抜く dipakai untuk mencabut steker (コンセントを抜く), bukan tombol 電源.', '抜く is used for unplugging a cord (コンセントを抜く), not switching off 電源.'],
        ],
        { skill: 'form' },
      ),
      bilingualQ(
        ['Di kafe Anda mencari kursi dekat dinding yang menyediakan stopkontak daya listrik untuk mengisi baterai laptop. Lengkapi kalimatnya.', 'At a cafe, you look for a wall seat that offers a power outlet to charge your laptop. Complete the sentence.'],
        'パソコンで作業[さぎょう]したいので、カフェで（　）が使[つか]える席[せき]を選[えら]びました。',
        [
          ['電源[でんげん]', '電源[でんげん]'],
          ['修理[しゅうり]', '修理[しゅうり]'],
          ['清掃[せいそう]', '清掃[せいそう]'],
          ['留守[るす]', '留守[るす]'],
        ],
        0,
        [
          ['Benar! 電源が使える席 berarti kursi yang menyediakan daya listrik/colokan.', 'Correct! 電源が使える席 means a seat with access to electrical power.'],
          ['修理 berarti perbaikan.', '修理 means repair.'],
          ['清掃 berarti pembersihan.', '清掃 means cleaning.'],
          ['留守 berarti sedang tidak berada di rumah.', '留守 means away from home.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V523',
    meaning: ['kunci (pintu / gembok / pemecahan masalah)', 'key; lock'],
    usage: [
      'Menyebut anak kunci maupun mekanisme kunci pintu/sepeda/loker (鍵をかける = mengunci, 鍵を開ける = membuka kunci). Secara kiasan juga berarti "kunci keberhasilan" (成功の鍵).',
      'Refers to both a physical key and a lock on a door, bike, or locker (鍵をかける = lock up, 鍵を開ける = unlock). Figuratively means the "key" to success (成功の鍵).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '出[で]かける前[まえ]に玄関[げんかん]の鍵[かぎ]をかける', translation: ['mengunci pintu depan sebelum pergi keluar', 'to lock the front door before going out'] },
        { ja: '自転車[じてんしゃ]の鍵[かぎ]をなくして困[こま]る', translation: ['kesulitan karena menghilangkan kunci sepeda', 'to be in trouble after losing one’s bike key'] },
      ],
      trap: {
        wrong: ['玄関の鍵を閉める', '玄関の鍵を閉める'],
        right: ['玄関の鍵をかける', '玄関の鍵をかける'],
        note: [
          'Jangan menerjemahkan "mengunci pintu" menjadi 鍵を閉める! Kolokasi yang benar dalam bahasa Jepang adalah 鍵をかける (mengunci) dan 鍵を開ける (membuka kunci).',
          'Do not say 鍵を閉める for "to lock"! The natural Japanese collocation is always 鍵をかける (lock) and 鍵を開ける (unlock).',
        ],
      },
      kanjiLinks: [
        { character: '鍵', meaning: ['kunci', 'key; lock'] },
      ],
    },
    examples: [
      {
        context: ['Keluar rumah', 'Leaving the house'],
        ja: '駅[えき]に向[む]かう途中[とちゅう]で、玄関[げんかん]の鍵[かぎ]をかけたかどうか不安[ふあん]になりました。',
        translation: ['Di tengah jalan ke stasiun, saya tiba-tiba cemas apakah tadi sudah mengunci pintu depan atau belum.', 'On my way to the station, I started worrying about whether I had locked the front door.'],
      },
      {
        context: ['Di hotel', 'At a hotel'],
        ja: '外出[がいしゅつ]するときは、部屋[へや]の鍵[かぎ]をフロントに預[あず]けてください。',
        translation: ['Saat pergi keluar, harap titipkan kunci kamar di resepsionis.', 'Please leave your room key at the front desk whenever you go out.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih verba yang benar untuk menyatakan "mengunci pintu kamar".', 'Choose the correct verb for "to lock the room door".'],
        '最後[さいご]に部屋[へや]を出[で]る人[ひと]は、必[かなら]ず鍵[かぎ]を（　）帰[かえ]ってください。',
        [
          ['かけて', 'かけて'],
          ['閉[し]めて', '閉[し]めて'],
          ['切[き]って', '切[き]って'],
          ['畳[たた]んで', '畳[たた]んで'],
        ],
        0,
        [
          ['Benar! 鍵をかける adalah kolokasi wajib untuk "mengunci".', 'Correct! 鍵をかける is the required collocation for "to lock".'],
          ['閉める dipakai untuk pintu (ドアを閉める), bukan 鍵.', '閉める is used with doors (ドアを閉める), not 鍵.'],
          ['切る dipakai untuk 電源 (電源を切る).', '切る is used with power (電源を切る).'],
          ['畳む berarti melipat.', '畳む means to fold.'],
        ],
        { skill: 'form' },
      ),
      bilingualQ(
        ['Saat pulang malam Anda merogoh tas dan sadar kunci rumah tertinggal di meja kantor. Lengkapi kalimatnya.', 'Arriving home at night, you reach into your bag and realize you left your house key on your office desk. Complete the sentence.'],
        '会社[かいしゃ]に家[いえ]の（　）を忘[わす]れてしまい、中[なか]に入[はい]れませんでした。',
        [
          ['鍵[かぎ]', '鍵[かぎ]'],
          ['針[はり]', '針[はり]'],
          ['糸[いと]', '糸[いと]'],
          ['布[ぬの]', '布[ぬの]'],
        ],
        0,
        [
          ['Benar! 家の鍵を忘れる berarti lupa membawa kunci rumah.', 'Correct! 家の鍵を忘れる means leaving the house key behind.'],
          ['針 adalah jarum.', '針 means needle.'],
          ['糸 adalah benang.', '糸 means thread.'],
          ['布 adalah kain.', '布 means cloth.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V524',
    meaning: ['tidak berada di rumah; absen (di rumah)', 'absence; being away from home'],
    usage: [
      'Menyatakan keadaan tidak ada orang di rumah atau penghuni rumah sedang bepergian (留守にする = meninggalkan rumah / sedang keluar, 留守の間に = selama tidak di rumah). Kata turunannya 留守番 (るすばん) berarti menjaga rumah saat orang lain pergi.',
      'Expresses being away from home or nobody being home (留守にする = be out, 留守の間に = while away). The compound 留守番 means house-sitting (and 留守番電話 = answering machine).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '週末[しゅうまつ]は旅行[りょこう]で家[いえ]を留守[るす]にする', translation: ['tidak berada di rumah pada akhir pekan karena bepergian', 'to be away from home over the weekend on a trip'] },
        { ja: '留守[るす]の間[あいだ]に荷物[にもつ]が届[とど]く', translation: ['paket datang saat sedang tidak di rumah', 'a package arrives while no one is home'] },
      ],
      kanjiLinks: [
        { character: '留', meaning: ['tinggal; menetap', 'stay; remain'] },
        { character: '守', meaning: ['menjaga', 'guard; watch over'] },
      ],
    },
    examples: [
      {
        context: ['Menerima kiriman kurir', 'Parcel delivery'],
        ja: '昼間[ひるま]は留守[るす]にしていることが多[おお]いので、配達[はいたつ]は夜[よる]の時間[じかん]を指定[してい]しました。',
        translation: ['Karena siang hari saya sering tidak di rumah, saya memilih jadwal pengiriman malam.', 'I’m usually out during the day, so I scheduled the delivery for the evening.'],
      },
      {
        context: ['Bertetangga', 'With neighbors'],
        ja: '三日間[みっかかん]留守[るす]にするので、隣[となり]の人[ひと]に花[はな]の水[みず]やりをお願[ねが]いしました。',
        translation: ['Karena saya tidak di rumah selama tiga hari, saya meminta tolong tetangga menyirami bunga.', 'I’ll be away for three days, so I asked my neighbor to water the flowers.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 留守[るす].', 'Choose the correct reading for 留守[るす].'],
        '留守[るす]',
        [
          ['るす', 'るす'],
          ['りゅうしゅ', 'りゅうしゅ'],
          ['るしゅ', 'るしゅ'],
          ['とめもり', 'とめもり'],
        ],
        0,
        [
          ['Benar! 留守 dibaca るす.', 'Correct! 留守 is read るす.'],
          ['Di kata 留守 bacaan on yang dipakai adalah るす, bukan りゅうしゅ.', 'In 留守, the established reading is るす, not りゅうしゅ.'],
          ['守 di kata ini dibaca す, bukan しゅ.', '守 is read す here, not しゅ.'],
          ['Kata ini tidak memakai bacaan kun とめもり.', 'This word does not use kun-readings.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Kurir datang saat Anda sedang keluar, sehingga di kotak surat terdapat kertas pemberitahuan paket gagal kirim. Lengkapi kalimatnya.', 'A courier came while you were out, leaving a missed-delivery slip in your mailbox. Complete the sentence.'],
        '私[わたし]が（　）の間[あいだ]に宅配便[たくはいびん]が来[き]たようで、ポストに不在票[ふざいひょう]が入[はい]っていました。',
        [
          ['留守[るす]', '留守[るす]'],
          ['収納[しゅうのう]', '収納[しゅうのう]'],
          ['修理[しゅうり]', '修理[しゅうり]'],
          ['清掃[せいそう]', '清掃[せいそう]'],
        ],
        0,
        [
          ['Benar! 留守の間に berarti selama saya tidak berada di rumah.', 'Correct! 留守の間に means while I was away from home.'],
          ['収納 berarti penyimpanan.', '収納 means storage.'],
          ['修理 berarti perbaikan.', '修理 means repair.'],
          ['清掃 berarti pembersihan.', '清掃 means cleaning.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V525',
    meaning: ['mempersiapkan; bersiap-siap', 'to prepare; to get ready'],
    usage: [
      'Verba golongan 3 (する動詞) untuk menyiapkan segala hal sebelum acara, perjalanan, ujian, atau kegiatan dimulai (旅行の準備をする / 旅行を準備する, 食事を準備する).',
      'Group 3 する-verb for preparing everything needed before an event, trip, exam, or activity begins (旅行を準備する, 食事を準備する).',
    ],
    guide: {
      pos: 'verb-3',
      transitivity: 'transitive',
      collocations: [
        { ja: '会議[かいぎ]の資料[しりょう]を前日[ぜんじつ]までに準備[じゅんび]する', translation: ['mempersiapkan materi rapat paling lambat sehari sebelumnya', 'to prepare meeting handouts by the day before'] },
        { ja: '明日[あした]の遠足[えんそく]のために荷物[にもつ]を準備[じゅんび]する', translation: ['mempersiapkan barang bawaan untuk karyawisata besok', 'to pack and prepare gear for tomorrow’s excursion'] },
      ],
      nuance: [
        {
          compareTerm: '用意する',
          compareReading: 'よういする',
          diff: [
            '準備する mencakup persiapan menyeluruh—baik benda, kondisi fisik/mental, maupun rangkaian tahap (運動前の準備体操, 試験の準備). 用意する lebih berfokus menyediakan barang atau uang konkret agar siap dipakai (お茶を用意する, 小銭を用意する).',
            '準備する covers broader preparation including mental/physical readiness and multi-step planning (warm-ups, exam prep). 用意する focuses more narrowly on having specific tangible items or money on hand (serving tea, preparing exact change).',
          ],
        },
      ],
      kanjiLinks: [
        { character: '準', meaning: ['standar; menyamakan', 'standard; semi-'] },
        { character: '備', meaning: ['menyediakan; bersiap', 'provide; prepare'] },
      ],
    },
    examples: [
      {
        context: ['Sebelum presentasi', 'Before a presentation'],
        ja: '質問[しつもん]されても困[こま]らないように、データや図[ず]をしっかり準備[じゅんび]しておきました。',
        translation: ['Supaya tidak bingung jika ditanya, saya sudah mempersiapkan data dan diagram dengan matang.', 'So I wouldn’t be caught off guard by questions, I prepared the data and charts thoroughly.'],
      },
      {
        context: ['Sebelum berenang', 'Before swimming'],
        ja: 'プールに入[はい]る前[まえ]は、けがをしないように必[かなら]ず準備[じゅんび]体操[たいそう]をします。',
        translation: ['Sebelum masuk kolam renang, selalu lakukan pemanasan agar tidak cedera.', 'Before getting into the pool, always do warm-up exercises so you don’t get injured.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 準備[じゅんび]する.', 'Choose the correct reading for 準備[じゅんび]する.'],
        '準備[じゅんび]する',
        [
          ['じゅんびする', 'じゅんびする'],
          ['しゅんびする', 'しゅんびする'],
          ['じゅんぴする', 'じゅんぴする'],
          ['よういする', 'よういする'],
        ],
        0,
        [
          ['Benar! 準備する dibaca じゅんびする.', 'Correct! 準備する is read じゅんびする.'],
          ['準 dibaca bersuara じゅん, bukan しゅん.', '準 is voiced じゅん, not しゅん.'],
          ['備 dibaca び (bersuara), bukan ぴ.', '備 is voiced び, not ぴ.'],
          ['よういする adalah bacaan 用意する.', 'よういする is the reading of 用意する.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Minggu depan Anda akan berangkat studi ke luar negeri, jadi malam ini Anda mulai menata dokumen dan baju ke dalam koper. Lengkapi kalimatnya.', 'Next week you leave to study abroad, so tonight you start preparing your documents and clothes in your suitcase. Complete the sentence.'],
        '来週[らいしゅう]から留学[りゅうがく]なので、今夜[こんや]のうちに必要[ひつよう]な書類[しょるい]と服[ふく]を（　）つもりです。',
        [
          ['準備[じゅんび]する', '準備[じゅんび]する'],
          ['取[と]り消[け]す', '取[と]り消[け]す'],
          ['捨[す]てる', '捨[す]てる'],
          ['壊[こわ]す', '壊[こわ]す'],
        ],
        0,
        [
          ['Benar! 書類と服を準備する berarti mempersiapkan dokumen dan pakaian.', 'Correct! 書類と服を準備する means preparing documents and clothes.'],
          ['取り消す berarti membatalkan.', '取り消す means to cancel.'],
          ['捨てる berarti membuang.', '捨てる means to throw away.'],
          ['壊す berarti merusak.', '壊す means to break.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
];
