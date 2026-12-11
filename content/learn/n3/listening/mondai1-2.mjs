/** JLPT N3 Listening — Mondai 1 (task · 課題理解) & Mondai 2 (point · ポイント理解) · N3-L01..N3-L04 */
export const MONDAI_1_2_SETS = [
  {
    id: 'N3-L01',
    mondai: 'task',
    difficulty: 'intermediate',
    audioSpeed: 1.0,
    unitRange: { from: 'U01', to: 'U08' },
    title: {
      id: 'Persiapan Pameran, Pengiriman & Pendaftaran Kelas',
      en: 'Exhibition Prep, Parcel Handling & Class Registration',
    },
    subtitle: {
      id: 'Menangkap revisi instruksi berlapis dan tindakan pertama yang harus dikerjakan.',
      en: 'Track multi-step instruction revisions and identify the first required action.',
    },
    estimatedMinutes: 6,
    glossary: [
      { term: 'パンフレット', reading: 'パンフレット', meaning: { id: 'brosur acara', en: 'brochure / pamphlet' } },
      { term: '案内板', reading: 'あんないばん', meaning: { id: 'papan petunjuk arah', en: 'guide signboard' } },
      { term: '名札', reading: 'なふだ', meaning: { id: 'tanda nama (name tag)', en: 'name badge / tag' } },
      { term: '振込', reading: 'ふりこみ', meaning: { id: 'transfer bank', en: 'bank transfer' } },
      { term: '精算書類', reading: 'せいさんしょるい', meaning: { id: 'dokumen klaim biaya dinas', en: 'expense reimbursement documents' } },
    ],
    grammarLinks: [
      {
        objectiveId: 'G003',
        pattern: '〜ないうちに',
        note: {
          id: 'Menyelesaikan tugas lebih dulu sebelum situasi berubah (混まないうちに).',
          en: 'Completing a task before conditions change (before it gets crowded).',
        },
      },
      {
        objectiveId: 'G011',
        pattern: '〜てからでないと',
        note: {
          id: 'Menunjukkan syarat mutlak urutan kerja sebelum tahap berikutnya boleh dijalankan.',
          en: 'Expresses a strict sequence prerequisite before the next step.',
        },
      },
      {
        objectiveId: 'G009',
        pattern: '〜ことになっている',
        note: {
          id: 'Menjelaskan aturan tetap yang berlaku di kantor atau pusat kursus.',
          en: 'Explains established rules at the office or culture center.',
        },
      },
      {
        objectiveId: 'G017',
        pattern: '〜とのことだ',
        note: {
          id: 'Menyampaikan info dari percetakan mengenai jam kedatangan brosur.',
          en: 'Relays information from the printing company about delivery time.',
        },
      },
      {
        objectiveId: 'G055',
        pattern: '〜ずに済む',
        note: {
          id: 'Tugas yang tidak perlu lagi dilakukan karena sudah ditangani orang lain.',
          en: 'Tasks avoided because someone else already handled them.',
        },
      },
      {
        objectiveId: 'G129',
        pattern: '〜ちゃう / 〜とく / 〜てる',
        note: {
          id: 'Kontraksi percakapan alami di tempat kerja (回しておく / 並べておく).',
          en: 'Natural workplace spoken contractions like 〜とく.',
        },
      },
    ],
    questions: [
      {
        id: 'N3-L01-Q1',
        mondai: 'task',
        prompt: '男[おとこ]の人[ひと]はこのあと、まず何[なに]をしますか。',
        promptTranslation: {
          id: 'Apa yang akan dilakukan pria itu pertama kali setelah ini?',
          en: 'What will the man do first after this?',
        },
        turns: [
          {
            id: 't1',
            role: 'narrator',
            section: 'intro',
            text: '展示会[てんじかい]の会場[かいじょう]で、女[おんな]の先輩[せんぱい]と男[おとこ]の後輩[こうはい]が準備[じゅんび]について話[はな]しています。男[おとこ]の人[ひと]はこのあと、まず何[なに]をしますか。',
            translation: {
              id: 'Di aula pameran, senior wanita dan junior pria membicarakan persiapan. Apa yang akan dilakukan pria itu pertama kali setelah ini?',
              en: 'At an exhibition hall, a senior female colleague and a junior male colleague are discussing setup. What will the man do first?',
            },
            pauseAfterMs: 650,
          },
          {
            id: 't2',
            role: 'male',
            section: 'dialogue',
            text: '先輩[せんぱい]、受付[うけつけ]の机[つくえ]と椅子[いす]は全部[ぜんぶ]並[なら]べ終[お]わりました。次[つぎ]は会場[かいじょう]の案内[あんない]パンフレットを机[つくえ]の上[うえ]に並[なら]べといたほうがいいですか。',
            translation: {
              id: 'Kak, meja dan kursi resepsionis sudah selesai semua saya tata. Selanjutnya apakah sebaiknya saya susun dulu brosur panduan acara di atas meja?',
              en: 'Senpai, I finished setting up all the reception tables and chairs. Should I go ahead and lay out the event brochures on the tables next?',
            },
            pauseAfterMs: 380,
          },
          {
            id: 't3',
            role: 'female',
            section: 'dialogue',
            text: 'ありがとう、助[たす]かるわ。でもさっき印刷[いんさつ]会社[がいしゃ]から連絡[れんらく]があって、パンフレットが届[とど]くのは十時[じゅうじ]ごろになるとのことなの。それより、案内[あんない]板[ばん]を入口[いりぐち]に立[た]ててくれる？',
            translation: {
              id: 'Terima kasih, sangat membantu. Tapi barusan percetakan mengabari katanya brosur baru tiba sekitar jam sepuluh. Daripada itu, bisa bantu pasang papan petunjuk di pintu masuk?',
              en: 'Thanks, that helps a lot. Actually, the printer just let us know the brochures won’t arrive until around ten. Instead, could you put up the signboards at the entrance?',
            },
            pauseAfterMs: 380,
          },
          {
            id: 't4',
            role: 'male',
            section: 'dialogue',
            text: 'わかりました。あ、それからスタッフ全員[ぜんいん]の名札[なふだ]もまだ作[つく]っていないんですが、そちらを先[さき]に済[す]ませてから案内[あんない]板[ばん]を出[だ]しましょうか。',
            translation: {
              id: 'Baik. Oh, lalu tanda nama semua staf juga belum dibuat, apakah saya bereskan itu dulu baru memasang papan petunjuk?',
              en: 'Got it. Oh, and I haven’t made the staff name tags yet—should I finish those before putting out the signboards?',
            },
            pauseAfterMs: 380,
          },
          {
            id: 't5',
            role: 'female',
            section: 'dialogue',
            text: '名札[なふだ]はさっき総務[そうむ]の人[ひと]が人数[にんずう]分[ぶん]持[も]ってきてくれたから、もう作[つく]らずに済[す]んだよ。お客[きゃく]さんが来[き]て入口[いりぐち]が混[こ]まないうちに、案内[あんない]板[ばん]をお願[ねが]い。',
            translation: {
              id: 'Tanda nama tadi sudah dibawakan bagian umum sesuai jumlah staf, jadi tidak usah buat lagi. Tolong pasang papan petunjuk dulu selagi pengunjung belum datang dan pintu masuk belum ramai.',
              en: 'General affairs already brought enough name tags for everyone, so you don’t need to make them. Please set up the signboards before visitors arrive and crowd the entrance.',
            },
            pauseAfterMs: 420,
          },
          {
            id: 't6',
            role: 'male',
            section: 'dialogue',
            text: 'なるほど、了解[りょうかい]です。すぐ倉庫[そうこ]から案内[あんない]板[ばん]を運[はこ]んで立[た]ててきます。',
            translation: {
              id: 'Oh begitu, siap. Saya segera ambil papan petunjuk dari gudang dan memasangnya.',
              en: 'Got it, understood. I’ll grab the signboards from storage and set them up right away.',
            },
            pauseAfterMs: 600,
          },
          {
            id: 't7',
            role: 'narrator',
            section: 'question',
            text: '男[おとこ]の人[ひと]はこのあと、まず何[なに]をしますか。',
            translation: {
              id: 'Apa yang akan dilakukan pria itu pertama kali setelah ini?',
              en: 'What will the man do first after this?',
            },
            pauseAfterMs: 300,
          },
        ],
        options: [
          { id: 'a', text: '受付[うけつけ]の机[つくえ]を並[なら]べる', visualId: 'table-setup' },
          { id: 'b', text: 'パンフレットを机[つくえ]に並[なら]べる', visualId: 'brochure-stack' },
          { id: 'c', text: 'スタッフの名札[なふだ]を作[つく]る', visualId: 'name-badge' },
          { id: 'd', text: '入口[いりぐち]に案内[あんない]板[ばん]を立[た]てる', visualId: 'entrance-sign' },
        ],
        audioOnlyOptions: false,
        correctOptionId: 'd',
        evidenceTurnIds: ['t3', 't5'],
        explanation: {
          id: 'Meja sudah selesai, brosur baru datang jam 10, dan tanda nama sudah dibawakan bagian umum. Senior meminta memasang papan petunjuk di pintu masuk selagi belum ramai (入口が混まないうちに).',
          en: 'Tables are done, brochures arrive at 10, and name tags were already delivered. The senior asks him to set up the entrance signboards before it gets crowded.',
        },
        optionFeedback: {
          a: { id: 'Meja resepsionis sudah selesai ditata (並べ終わりました).', en: 'He already finished arranging the tables.' },
          b: { id: 'Brosur baru tiba dari percetakan sekitar pukul 10.', en: 'The brochures have not arrived yet.' },
          c: { id: 'Tanda nama sudah dibawakan bagian umum (作らずに済んだよ).', en: 'General affairs already brought the name tags.' },
          d: { id: 'Tepat! 「入口が混まないうちに、案内板をお願い」 adalah perintah pertama.', en: 'Correct! Setting up the entrance signboards is his immediate task.' },
        },
      },
      {
        id: 'N3-L01-Q2',
        mondai: 'task',
        prompt: '女[おんな]の人[ひと]は、このあと最初[さいしょ]に何[なに]をしなければなりませんか。',
        promptTranslation: {
          id: 'Apa yang harus dilakukan wanita itu paling awal setelah ini?',
          en: 'What must the woman do first after this?',
        },
        turns: [
          {
            id: 't1',
            role: 'narrator',
            section: 'intro',
            text: 'カルチャーセンターで、女[おんな]の人[ひと]と受付[うけつけ]の職員[しょくいん]が話[はな]しています。女[おんな]の人[ひと]は、このあと最初[さいしょ]に何[なに]をしなければなりませんか。',
            translation: {
              id: 'Di pusat kursus, seorang wanita dan staf resepsionis sedang berbicara. Apa yang harus dilakukan wanita itu paling awal setelah ini?',
              en: 'At a culture center, a woman and a receptionist are talking. What must the woman do first?',
            },
            pauseAfterMs: 650,
          },
          {
            id: 't2',
            role: 'female',
            section: 'dialogue',
            text: 'すみません、来月[らいげつ]から始[はじ]まる週末[しゅうまつ]の陶芸[とうげい]教室[きょうしつ]に申[もう]し込[こ]みたいんですが、今[いま]こちらの窓口[まどぐち]で受講料[じゅこうりょう]を払[はら]えばよろしいですか。',
            translation: {
              id: 'Permisi, saya ingin mendaftar kelas keramik akhir pekan yang mulai bulan depan. Apakah saya cukup membayar biaya kursusnya sekarang di loket ini?',
              en: 'Excuse me, I’d like to sign up for the weekend pottery class starting next month. Should I pay the tuition here at the counter now?',
            },
            pauseAfterMs: 380,
          },
          {
            id: 't3',
            role: 'male',
            section: 'dialogue',
            text: 'お問[と]い合[あ]わせありがとうございます。当[とう]センターを初[はじ]めてご利用[りよう]の方[かた]は、まず会員[かいいん]カードを作[つく]ってからでないとお申[もう]し込[こ]みいただけないことになっているんです。',
            translation: {
              id: 'Terima kasih atas pertanyaannya. Aturan di pusat kami, bagi pengguna baru pendaftaran belum bisa diproses sebelum membuat kartu anggota terlebih dahulu.',
              en: 'Thank you for asking. Under our policy, first-time visitors cannot register until they create a membership card first.',
            },
            pauseAfterMs: 380,
          },
          {
            id: 't4',
            role: 'female',
            section: 'dialogue',
            text: 'そうなんですね。道具[どうぐ]はまだ買[か]っていないんですが、今日[きょう]すぐ用意[ようい]する必要[ひつよう]はありますか。それとも、まず登録[とうろく]用紙[ようし]を書[か]けばよろしいですか。',
            translation: {
              id: 'Oh begitu ya. Saya belum membeli peralatannya, apakah perlu disiapkan hari ini? Atau saya isi formulir pendaftarannya dulu saja?',
              en: 'I see. I haven’t bought any tools yet—do I need them today, or should I fill out the registration form first?',
            },
            pauseAfterMs: 380,
          },
          {
            id: 't5',
            role: 'male',
            section: 'dialogue',
            text: '道具[どうぐ]は教室[きょうしつ]で貸[か]し出[だ]しますのでご安心[あんしん]ください。まずは、こちらの用紙[ようし]にお名前[なまえ]などをご記入[きにゅう]いただき、身分[みぶん]証明書[しょうめいしょ]をお見[み]せください。受講料[じゅこうりょう]はそのあと銀行[ぎんこう]振込[ふりこみ]になります。',
            translation: {
              id: 'Peralatan dipinjamkan di kelas jadi tenang saja. Pertama-tama silakan isi nama dan data Anda di formulir ini lalu tunjukkan kartu identitas. Biaya kursus dibayarkan sesudahnya lewat transfer bank.',
              en: 'Tools are lent out in class, so no worries. First, please fill in your name on this form and show your ID. Tuition will be paid afterward by bank transfer.',
            },
            pauseAfterMs: 420,
          },
          {
            id: 't6',
            role: 'female',
            section: 'dialogue',
            text: 'わかりました。では、すぐ記入[きにゅう]して保険証[ほけんしょう]をお見[み]せしますね。',
            translation: {
              id: 'Baik. Kalau begitu saya segera isi dan tunjukkan kartu asuransi saya ya.',
              en: 'Understood. I’ll fill it out right now and show you my insurance card.',
            },
            pauseAfterMs: 600,
          },
          {
            id: 't7',
            role: 'narrator',
            section: 'question',
            text: '女[おんな]の人[ひと]は、このあと最初[さいしょ]に何[なに]をしなければなりませんか。',
            translation: {
              id: 'Apa yang harus dilakukan wanita itu paling awal setelah ini?',
              en: 'What must the woman do first after this?',
            },
            pauseAfterMs: 300,
          },
        ],
        options: [
          { id: 'a', text: '銀行[ぎんこう]へ行[い]って受講料[じゅこうりょう]を振[ふ]り込[こ]む', visualId: 'bank-transfer' },
          { id: 'b', text: '受付[うけつけ]で現金[げんきん]を支払[しはら]う', visualId: 'cash-counter' },
          { id: 'c', text: '登録[とうろく]用紙[ようし]を書[か]いて身分[みぶん]証明書[しょうめいしょ]を見[み]せる', visualId: 'form-id-card' },
          { id: 'd', text: '陶芸[とうげい]の道具[どうぐ]を買[か]いに行[い]く', visualId: 'pottery-tools' },
        ],
        audioOnlyOptions: false,
        correctOptionId: 'c',
        evidenceTurnIds: ['t3', 't5'],
        explanation: {
          id: 'Pendaftar baru wajib membuat kartu anggota terlebih dahulu (会員カードを作ってからでないと): mengisi formulir pendaftaran dan menunjukkan identitas. Peralatan dipinjamkan dan transfer bank dilakukan sesudahnya.',
          en: 'First-time users must create a membership card first by filling out the form and showing ID before transferring tuition.',
        },
        optionFeedback: {
          a: { id: 'Transfer bank dilakukan SESUDAH pembuatan kartu anggota (そのあと).', en: 'Bank transfer comes afterward.' },
          b: { id: 'Pembayaran bukan tunai di loket melainkan transfer bank nanti.', en: 'Payment is via bank transfer later, not cash at the desk.' },
          c: { id: 'Tepat! Langkah pertama adalah mengisi formulir dan menunjukkan kartu identitas.', en: 'Correct! Filling out the form and showing ID is step one.' },
          d: { id: 'Peralatan keramik dipinjamkan di kelas, tidak perlu membeli.', en: 'Pottery tools are lent out in class.' },
        },
      },
      {
        id: 'N3-L01-Q3',
        mondai: 'task',
        prompt: '男[おとこ]の人[ひと]は書類[しょるい]をいつまでにどこへ出[だ]しますか。',
        promptTranslation: {
          id: 'Paling lambat kapan dan ke mana pria itu harus menyerahkan dokumennya?',
          en: 'By when and where must the man submit the documents?',
        },
        turns: [
          {
            id: 't1',
            role: 'narrator',
            section: 'intro',
            text: '会社[かいしゃ]で男[おとこ]の社員[しゃいん]と女[おんな]の上司[じょうし]が話[はな]しています。男[おとこ]の人[ひと]は書類[しょるい]をいつまでにどこへ出[だ]しますか。',
            translation: {
              id: 'Di kantor, karyawan pria dan atasan wanita sedang berbicara. Paling lambat kapan dan ke mana pria itu harus menyerahkan dokumennya?',
              en: 'At an office, a male employee and his female manager are speaking. By when and where must he submit the documents?',
            },
            pauseAfterMs: 650,
          },
          {
            id: 't2',
            role: 'male',
            section: 'dialogue',
            text: '課長[かちょう]、先週[せんしゅう]の福岡[ふくおか]出張[しゅっちょう]の精算[せいさん]書類[しょるい]がまとまったんですが、今週[こんしゅう]の金曜日[きんようび]までに経理部[けいりぶ]へ持[も]って行[い]けばよろしいでしょうか。',
            translation: {
              id: 'Bu Kepala Seksi, dokumen klaim biaya dinas ke Fukuoka minggu lalu sudah beres. Apakah cukup saya bawa ke bagian keuangan paling lambat Jumat minggu ini?',
              en: 'Manager, I finished the expense report from last week’s Fukuoka trip. Should I bring it to Accounting by this Friday?',
            },
            pauseAfterMs: 380,
          },
          {
            id: 't3',
            role: 'female',
            section: 'dialogue',
            text: 'お疲[つか]れ様[さま]。あ、今月[こんげつ]は月末[げつまつ]の営業日[えいぎょうび]が早[はや]いから、経理部[けいりぶ]の締切[しめきり]は木曜日[もくようび]の午後[ごご]三時[さんじ]に変更[へんこう]になったのよ。',
            translation: {
              id: 'Terima kasih kerja kerasnya. Oh, bulan ini hari kerja akhir bulannya lebih cepat, jadi batas dari bagian keuangan berubah ke Kamis jam 3 sore.',
              en: 'Good work. Oh, because the last business day falls early this month, Accounting’s deadline moved to Thursday at 3 PM.',
            },
            pauseAfterMs: 380,
          },
          {
            id: 't4',
            role: 'male',
            section: 'dialogue',
            text: 'あっ、木曜日[もくようび]だったんですね！教[おし]えていただきありがとうございます。では明日[あした]の午後[ごご]にでも、直接[ちょくせつ]経理部[けいりぶ]の窓口[まどぐち]へ出[だ]してきます。',
            translation: {
              id: 'Wah, ternyata hari Kamis ya! Terima kasih sudah memberi tahu. Kalau begitu besok siang saya serahkan langsung ke loket bagian keuangan.',
              en: 'Oh, Thursday! Thank you for letting me know. Then I’ll hand it directly to the Accounting counter tomorrow afternoon.',
            },
            pauseAfterMs: 380,
          },
          {
            id: 't5',
            role: 'female',
            section: 'dialogue',
            text: 'ちょっと待[ま]って、先[さき]に私[わたし]の承認[しょうにん]印[いん]が要[い]るのよ。木曜[もくよう]の午前[ごぜん]は私[わたし]が外出[がいしゅつ]してるから、水曜日[すいようび]の夕方[ゆうがた]までに私[わたし]の机[つくえ]に出[だ]してくれる？経理[けいり]へは私[わたし]から回[まわ]しとくよ。',
            translation: {
              id: 'Tunggu sebentar, itu butuh stempel persetujuan saya dulu. Kamis pagi saya dinas luar, jadi bisa taruh di meja saya paling lambat Rabu sore? Ke bagian keuangan nanti saya teruskan.',
              en: 'Hold on, it needs my approval stamp first. I’m out of the office Thursday morning, so please leave it on my desk by Wednesday evening. I’ll forward it to Accounting for you.',
            },
            pauseAfterMs: 420,
          },
          {
            id: 't6',
            role: 'male',
            section: 'dialogue',
            text: '承知[しょうち]しました。領収書[りょうしゅうしょ]を貼[は]り直[なお]して、水曜日[すいようび]の夕方[ゆうがた]までに必[かなら]ず課長[かちょう]の机[つくえ]へお届[とど]けします。',
            translation: {
              id: 'Siap mengerti. Saya tempel ulang kuitansinya lalu pasti saya antarkan ke meja Ibu paling lambat Rabu sore.',
              en: 'Understood. I’ll neatly reattach the receipts and make sure it’s on your desk by Wednesday evening.',
            },
            pauseAfterMs: 600,
          },
          {
            id: 't7',
            role: 'narrator',
            section: 'question',
            text: '男[おとこ]の人[ひと]は書類[しょるい]をいつまでにどこへ出[だ]しますか。',
            translation: {
              id: 'Paling lambat kapan dan ke mana pria itu harus menyerahkan dokumennya?',
              en: 'By when and where must the man submit the documents?',
            },
            pauseAfterMs: 300,
          },
        ],
        options: [
          { id: 'a', text: '水曜日[すいようび]までに課長[かちょう]の机[つくえ]', visualId: 'wed-manager-desk' },
          { id: 'b', text: '木曜日[もくようび]までに経理部[けいりぶ]の窓口[まどぐち]', visualId: 'thu-accounting' },
          { id: 'c', text: '金曜日[きんようび]までに経理部[けいりぶ]の窓口[まどぐち]', visualId: 'fri-accounting' },
          { id: 'd', text: '木曜日[もくようび]までに課長[かちょう]の机[つくえ]', visualId: 'thu-manager-desk' },
        ],
        audioOnlyOptions: false,
        correctOptionId: 'a',
        evidenceTurnIds: ['t5', 't6'],
        explanation: {
          id: 'Meskipun batas akhir bagian keuangan adalah Kamis jam 3, kepala seksi dinas luar Kamis pagi dan harus memberi stempel dulu, sehingga pria itu harus menaruhnya di meja kepala seksi paling lambat Rabu sore.',
          en: 'Even though Accounting’s deadline is Thursday, the manager is out Thursday morning and needs to stamp it first, so he must leave it on her desk by Wednesday evening.',
        },
        optionFeedback: {
          a: { id: 'Tepat! 「水曜日の夕方までに私の机に出してくれる？」 adalah tugas akhir pria itu.', en: 'Correct! Wednesday evening to the manager’s desk.' },
          b: { id: 'Kamis ke bagian keuangan akan diurus oleh kepala seksi (私から回しとくよ).', en: 'The manager will forward it to Accounting.' },
          c: { id: 'Jumat adalah perkiraan awal pria yang sudah dikoreksi.', en: 'Friday was his initial mistaken assumption.' },
          d: { id: 'Untuk meja kepala seksi tenggatnya Rabu sore, bukan Kamis.', en: 'The manager asked for it by Wednesday evening, not Thursday.' },
        },
      },
    ],
  },
  {
    id: 'N3-L02',
    mondai: 'task',
    difficulty: 'advanced',
    audioSpeed: 1.02,
    unitRange: { from: 'U11', to: 'U18' },
    title: {
      id: 'Koordinasi Proyek & Penjadwalan Ulang Pertemuan',
      en: 'Project Coordination & Rescheduling a Client Meeting',
    },
    subtitle: {
      id: 'Memilih langkah paling tepat dengan pola Keigo, tenggat 〜までには, dan tindak lanjut 〜次第.',
      en: 'Follow polite workplace coordination involving deadlines and conditional follow-ups.',
    },
    estimatedMinutes: 5,
    glossary: [
      { term: '修正版', reading: 'しゅうせいばん', meaning: { id: 'versi revisi', en: 'revised version' } },
      { term: '差し替える', reading: 'さしかえる', meaning: { id: 'mengganti (slide/halaman)', en: 'to replace / swap out' } },
      { term: '共有フォルダ', reading: 'きょうゆうフォルダ', meaning: { id: 'folder bersama', en: 'shared folder' } },
      { term: '同席する', reading: 'どうせきする', meaning: { id: 'turut hadir mendampingi', en: 'to attend together' } },
      { term: '日程調整', reading: 'にっていちょうせい', meaning: { id: 'penyesuaian jadwal', en: 'schedule coordination' } },
    ],
    grammarLinks: [
      {
        objectiveId: 'G108',
        pattern: '〜ていただけないでしょうか',
        note: {
          id: 'Meminta bantuan rekan secara halus dalam situasi proyek mendesak.',
          en: 'Politely requesting urgent help from a colleague.',
        },
      },
      {
        objectiveId: 'G122',
        pattern: '〜次第',
        note: {
          id: 'Tindakan yang harus langsung dilakukan segera setelah kondisi terpenuhi.',
          en: 'Immediate follow-up action once a milestone completes.',
        },
      },
      {
        objectiveId: 'G124',
        pattern: '〜までには',
        note: {
          id: 'Menegaskan batas paling lambat sebelum acara penting dimulai.',
          en: 'Setting a strict latest deadline before an event.',
        },
      },
      {
        objectiveId: 'G008',
        pattern: '〜とおりに',
        note: {
          id: 'Menjalankan instruksi sesuai arahan kepala bagian (部長の指示どおりに).',
          en: 'Following instructions exactly as requested.',
        },
      },
      {
        objectiveId: 'G010',
        pattern: '〜ように頼む',
        note: {
          id: 'Menyampaikan permintaan klien agar jadwal pertemuan diubah.',
          en: 'Relaying the client’s request to reschedule.',
        },
      },
      {
        objectiveId: 'G048',
        pattern: '〜わけにはいかない',
        note: {
          id: 'Tidak bisa sembarangan menyetujui jadwal sebelum mengecek rekan yang ikut hadir.',
          en: 'Cannot confirm a meeting time without checking a key colleague’s schedule.',
        },
      },
    ],
    questions: [
      {
        id: 'N3-L02-Q1',
        mondai: 'task',
        prompt: '女[おんな]の人[ひと]は、デザイナーから図[ず]が届[とど]いたあと何[なに]をしますか。',
        promptTranslation: {
          id: 'Apa yang akan dilakukan wanita itu setelah menerima diagram dari desainer?',
          en: 'What will the woman do after receiving the diagram from the designer?',
        },
        turns: [
          {
            id: 't1',
            role: 'narrator',
            section: 'intro',
            text: '会社[かいしゃ]で男[おとこ]の人[ひと]と女[おんな]の人[ひと]が明後日[あさって]のプレゼン資料[しりょう]について話[はな]しています。女[おんな]の人[ひと]は、デザイナーから図[ず]が届[とど]いたあと何[なに]をしますか。',
            translation: {
              id: 'Di kantor, seorang pria dan wanita membicarakan materi presentasi lusa. Apa yang akan dilakukan wanita itu setelah menerima diagram dari desainer?',
              en: 'At an office, a man and woman discuss slides for the presentation the day after tomorrow. What will the woman do after receiving the diagram?',
            },
            pauseAfterMs: 650,
          },
          {
            id: 't2',
            role: 'male',
            section: 'dialogue',
            text: '高橋[たかはし]さん、明後日[あさって]のプレゼン資料[しりょう]なんですが、五[ご]ページ目[め]の図[ず]の修正[しゅうせい]版[ばん]、デザイナーから届[とど]き次第[しだい]、差[さ]し替[か]えていただけないでしょうか。',
            translation: {
              id: 'Bu Takahashi, soal materi presentasi lusa, begitu versi revisi diagram halaman 5 tiba dari desainer, bisakah Anda langsung menggantinya?',
              en: 'Takahashi-san, for the presentation slides the day after tomorrow, as soon as the revised page-5 diagram arrives from the designer, could you swap it in?',
            },
            pauseAfterMs: 380,
          },
          {
            id: 't3',
            role: 'female',
            section: 'dialogue',
            text: 'はい、もちろんです。今朝[けさ]の打[う]ち合[あ]わせの指示[しじ]どおりにレイアウトも整[ととの]えておきますね。差[さ]し替[か]えたら、そのまま参加者[さんかしゃ]分[ぶん]を印刷[いんさつ]まで済[す]ませておきましょうか。',
            translation: {
              id: 'Ya, tentu saja. Tata letaknya juga saya rapikan sesuai arahan rapat pagi ini ya. Setelah diganti, apakah saya cetak sekalian untuk semua peserta?',
              en: 'Sure. I’ll tidy up the layout just as instructed in this morning’s meeting too. Once I swap it in, should I go ahead and print copies for all attendees?',
            },
            pauseAfterMs: 380,
          },
          {
            id: 't4',
            role: 'male',
            section: 'dialogue',
            text: 'いや、印刷[いんさつ]は部長[ぶちょう]の最終[さいしゅう]確認[かくにん]が終[お]わってからにするよ。もしかすると表現[ひょうげん]を直[なお]すかもしれないからね。差[さ]し替[か]えたら、明日[あした]の午前[ごぜん]までには共有[きょうゆう]フォルダへ入[い]れておいてくれる？',
            translation: {
              id: 'Jangan dulu, cetak dilakukan setelah pemeriksaan akhir kepala bagian selesai karena mungkin masih ada kalimat yang direvisi. Setelah diganti, tolong masukkan ke folder bersama paling lambat besok pagi ya.',
              en: 'No, we’ll print after the department head’s final check in case any wording needs tweaking. Once replaced, could you put it in the shared folder by tomorrow morning?',
            },
            pauseAfterMs: 380,
          },
          {
            id: 't5',
            role: 'female',
            section: 'dialogue',
            text: 'わかりました。では印刷[いんさつ]はせず、共有[きょうゆう]フォルダに保存[ほぞん]したらチャットでお知[し]らせしますね。',
            translation: {
              id: 'Baik. Kalau begitu tidak saya cetak, begitu tersimpan di folder bersama saya kabari lewat chat ya.',
              en: 'Got it. I won’t print it then—I’ll message you in chat once it’s saved in the shared folder.',
            },
            pauseAfterMs: 600,
          },
          {
            id: 't6',
            role: 'narrator',
            section: 'question',
            text: '女[おんな]の人[ひと]は、デザイナーから図[ず]が届[とど]いたあと何[なに]をしますか。',
            translation: {
              id: 'Apa yang akan dilakukan wanita itu setelah menerima diagram dari desainer?',
              en: 'What will the woman do after receiving the diagram from the designer?',
            },
            pauseAfterMs: 300,
          },
        ],
        options: [
          { id: 'a', text: '図[ず]を差[さ]し替[か]えて、すぐ全員[ぜんいん]分[ぶん]を印刷[いんさつ]する', visualId: 'slide-print' },
          { id: 'b', text: '図[ず]を差[さ]し替[か]えて、共有[きょうゆう]フォルダに入[い]れる', visualId: 'slide-cloud-folder' },
          { id: 'c', text: '部長[ぶちょう]にデザイナーの連絡先[れんらくさき]を伝[つた]える', visualId: 'designer-contact' },
          { id: 'd', text: 'デザイナーに五[ご]ページ目[め]の削除[さくじょ]を頼[たの]む', visualId: 'slide-delete' },
        ],
        audioOnlyOptions: false,
        correctOptionId: 'b',
        evidenceTurnIds: ['t2', 't4', 't5'],
        explanation: {
          id: 'Pencetakan ditunda sampai kepala bagian memeriksa. Tugas wanita itu setelah diagram tiba adalah menggantinya di slide lalu mengunggah ke folder bersama paling lambat besok pagi.',
          en: 'Printing waits for the manager’s review; she swaps in the diagram and uploads the file to the shared folder by tomorrow morning.',
        },
        optionFeedback: {
          a: { id: 'Pencetakan ditolak dulu sampai kepala bagian mengecek (部長の最終確認が終わってから).', en: 'Printing must wait until the department head reviews it.' },
          b: { id: 'Tepat! Mengganti gambar lalu memasukkannya ke folder bersama.', en: 'Correct! Swap the diagram and place it in the shared folder.' },
          c: { id: 'Tidak diminta dalam dialog.', en: 'Not requested in the dialogue.' },
          d: { id: 'Halaman 5 direvisi, bukan dihapus.', en: 'Page 5 is revised, not deleted.' },
        },
      },
      {
        id: 'N3-L02-Q2',
        mondai: 'task',
        prompt: '男[おとこ]の人[ひと]は、このあとまず誰[だれ]に連絡[れんらく]しますか。',
        promptTranslation: {
          id: 'Siapa yang akan dihubungi pria itu pertama kali setelah ini?',
          en: 'Whom will the man contact first after this?',
        },
        turns: [
          {
            id: 't1',
            role: 'narrator',
            section: 'intro',
            text: '女[おんな]の人[ひと]と男[おとこ]の人[ひと]が取引先[とりひきさき]との打[う]ち合[あ]わせについて話[はな]しています。男[おとこ]の人[ひと]は、このあとまず誰[だれ]に連絡[れんらく]しますか。',
            translation: {
              id: 'Seorang wanita dan pria membicarakan rapat dengan klien. Siapa yang akan dihubungi pria itu pertama kali setelah ini?',
              en: 'A woman and a man are discussing a client meeting. Whom will the man contact first?',
            },
            pauseAfterMs: 650,
          },
          {
            id: 't2',
            role: 'female',
            section: 'dialogue',
            text: 'さっき取引先[とりひきさき]の森[もり]さんからメールがあって、来週[らいしゅう]火曜[かよう]の打[う]ち合[あ]わせを水曜[すいよう]の午後[ごご]に変更[へんこう]してほしいように頼[たの]まれたのよ。',
            translation: {
              id: 'Barusan ada email dari Pak Mori pihak klien yang meminta rapat Selasa minggu depan diubah ke Rabu siang.',
              en: 'Mori-san from our client just emailed asking to move next Tuesday’s meeting to Wednesday afternoon.',
            },
            pauseAfterMs: 380,
          },
          {
            id: 't3',
            role: 'male',
            section: 'dialogue',
            text: '水曜[すいよう]の午後[ごご]ですか。僕[ぼく]と先輩[せんぱい]の予定[よてい]は空[あ]いていますし、会議室[かいぎしつ]も取[と]れそうですから、すぐ森[もり]さんに承知[しょうち]したと返信[へんしん]しましょうか。',
            translation: {
              id: 'Rabu siang ya. Jadwal saya dan Kakak kosong, ruang rapat juga tampaknya bisa dipesan, jadi apakah saya langsung balas ke Pak Mori bahwa kita setuju?',
              en: 'Wednesday afternoon? Both your schedule and mine are open and we can likely book a room, so should I reply to Mori-san right away to confirm?',
            },
            pauseAfterMs: 380,
          },
          {
            id: 't4',
            role: 'female',
            section: 'dialogue',
            text: 'ちょっと待[ま]って。今回[こんかい]は技術[ぎじゅつ]面[めん]の説明[せつめい]で技術部[ぎじゅつぶ]の田中[たなか]さんにも同席[どうせき]してもらうことになっているから、勝手[かって]に決[き]めるわけにはいかないわ。先[さき]に田中[たなか]さんの都合[つごう]を聞[き]いてくれる？',
            translation: {
              id: 'Sebentar. Kali ini Pak Tanaka dari divisi teknik dijadwalkan ikut mendampingi untuk penjelasan teknis, jadi kita tidak bisa memutuskan sepihak. Bisa tanya ketersediaan Pak Tanaka dulu?',
              en: 'Hold on. Tanaka-san from Engineering is supposed to join us for the technical explanation, so we can’t decide without him. Could you check Tanaka-san’s availability first?',
            },
            pauseAfterMs: 380,
          },
          {
            id: 't5',
            role: 'male',
            section: 'dialogue',
            text: 'あっ、そうでしたね。失礼[しつれい]しました。田中[たなか]さんの返事[へんじ]がわかり次第[しだい]、会議室[かいぎしつ]を予約[よやく]して森[もり]さんへ連絡[れんらく]します。',
            translation: {
              id: 'Oh, benar juga ya. Maaf saya hampir lupa. Begitu jawaban Pak Tanaka jelas, saya pesan ruang rapat lalu hubungi Pak Mori.',
              en: 'Oh, right! My mistake. As soon as I hear back from Tanaka-san, I’ll book the room and reply to Mori-san.',
            },
            pauseAfterMs: 600,
          },
          {
            id: 't6',
            role: 'narrator',
            section: 'question',
            text: '男[おとこ]の人[ひと]は、このあとまず誰[だれ]に連絡[れんらく]しますか。',
            translation: {
              id: 'Siapa yang akan dihubungi pria itu pertama kali setelah ini?',
              en: 'Whom will the man contact first after this?',
            },
            pauseAfterMs: 300,
          },
        ],
        options: [
          { id: 'a', text: '取引先[とりひきさき]の森[もり]さん', visualId: 'client-call' },
          { id: 'b', text: '会議室[かいぎしつ]の受付[うけつけ]担当[たんとう]', visualId: 'room-booking' },
          { id: 'c', text: '営業部[えいぎょうぶ]の部長[ぶちょう]', visualId: 'sales-manager' },
          { id: 'd', text: '技術部[ぎじゅつぶ]の田中[たなか]さん', visualId: 'engineer-schedule' },
        ],
        audioOnlyOptions: false,
        correctOptionId: 'd',
        evidenceTurnIds: ['t4', 't5'],
        explanation: {
          id: 'Sebelum memesan ruang rapat dan membalas Pak Mori, mereka wajib memastikan jadwal Pak Tanaka dari divisi teknik terlebih dahulu (先に田中さんの都合を聞いてくれる？).',
          en: 'Before booking the room and replying to Mori-san, he must first check Tanaka-san’s schedule in Engineering.',
        },
        optionFeedback: {
          a: { id: 'Pak Mori baru dibalas SETELAH jadwal Pak Tanaka dipastikan.', en: 'Mori-san will be replied to afterward.' },
          b: { id: 'Pemesanan ruang rapat dilakukan setelah Pak Tanaka memberi jawaban.', en: 'Room booking happens after Tanaka-san replies.' },
          c: { id: 'Kepala bagian penjualan tidak disebut.', en: 'The sales manager is not mentioned.' },
          d: { id: 'Tepat! Pak Tanaka dihubungi lebih dulu untuk mengecek ketersediaan Rabu siang.', en: 'Correct! Tanaka-san is contacted first.' },
        },
      },
    ],
  },
  {
    id: 'N3-L03',
    mondai: 'point',
    difficulty: 'intermediate',
    audioSpeed: 1.0,
    unitRange: { from: 'U02', to: 'U10' },
    title: {
      id: 'Alasan Pindah Gym, Ulasan Restoran & Kebiasaan Membaca',
      en: 'Switching Gyms, Restaurant Review & Reading Habits',
    },
    subtitle: {
      id: 'Menangkap alasan inti dan kontras evaluasi di balik pilihan pembicara (parafrase N3).',
      en: 'Capture core reasons and nuanced contrasts behind speakers’ choices.',
    },
    estimatedMinutes: 6,
    glossary: [
      { term: '月謝', reading: 'げっしゃ', meaning: { id: 'iuran bulanan (gym/kursus)', en: 'monthly membership fee' } },
      { term: '設備', reading: 'せつび', meaning: { id: 'peralatan; fasilitas', en: 'equipment; facilities' } },
      { term: '電子書籍', reading: 'でんししょせき', meaning: { id: 'buku elektronik (e-book)', en: 'e-book' } },
      { term: '収納', reading: 'しゅうのう', meaning: { id: 'penyimpanan barang', en: 'storage' } },
      { term: '居心地', reading: 'いごこち', meaning: { id: 'kenyamanan suasana tempat', en: 'comfort / coziness of a place' } },
    ],
    grammarLinks: [
      {
        objectiveId: 'G057',
        pattern: '〜ものの',
        note: {
          id: 'Menghubungkan pengakuan kelebihan gym lama dengan alasan utama pindah.',
          en: 'Conceding a positive point before revealing the main deciding factor.',
        },
      },
      {
        objectiveId: 'G035',
        pattern: '〜だらけ',
        note: {
          id: 'Keluhan mesin gym yang penuh antrean di jam pulang kerja (待ち時間だらけ).',
          en: 'Complaining that machines were constantly full of wait times.',
        },
      },
      {
        objectiveId: 'G025',
        pattern: '〜せいか',
        note: {
          id: 'Menduga penyebab sepinya gym baru karena agak jauh dari stasiun.',
          en: 'Speculating that the short walk keeps the new gym quieter.',
        },
      },
      {
        objectiveId: 'G054',
        pattern: '〜ずに',
        note: {
          id: 'Berolahraga tanpa perlu menunggu antrean alat (待たずに運動できる).',
          en: 'Working out without having to wait for machines.',
        },
      },
      {
        objectiveId: 'G047',
        pattern: '〜とは限らない',
        note: {
          id: 'Menyatakan bahwa e-book atau kafe berating tinggi belum tentu selalu unggul.',
          en: 'Stating high ratings or e-books are not always cheaper or better.',
        },
      },
      {
        objectiveId: 'G085',
        pattern: '〜づらい',
        note: {
          id: 'Menggambarkan ruang kafe yang sempit sehingga kurang nyaman mengobrol lama.',
          en: 'Describing tight seating that makes chatting comfortably difficult.',
        },
      },
    ],
    questions: [
      {
        id: 'N3-L03-Q1',
        mondai: 'point',
        prompt: '男[おとこ]の人[ひと]はどうして新[あたら]しいジムに変[か]えましたか。',
        promptTranslation: {
          id: 'Mengapa pria itu pindah ke gym yang baru?',
          en: 'Why did the man switch to a new gym?',
        },
        turns: [
          {
            id: 't1',
            role: 'narrator',
            section: 'intro',
            text: '男[おとこ]の人[ひと]と女[おんな]の人[ひと]がスポーツジムについて話[はな]しています。男[おとこ]の人[ひと]はどうして新[あたら]しいジムに変[か]えましたか。',
            translation: {
              id: 'Seorang pria dan wanita membicarakan gym. Mengapa pria itu pindah ke gym baru?',
              en: 'A man and woman are talking about gyms. Why did the man switch to a new gym?',
            },
            pauseAfterMs: 650,
          },
          {
            id: 't2',
            role: 'female',
            section: 'dialogue',
            text: 'あれ、駅前[えきまえ]のスポーツジムをやめて、別[べつ]の所[ところ]に変[か]えたんだって？月謝[げっしゃ]が高[たか]かったとか、設備[せつび]が古[ふる]かったの？',
            translation: {
              id: 'Eh, dengar-dengar kamu berhenti dari gym depan stasiun dan pindah ke tempat lain? Apakah biaya bulanannya mahal atau alatnya sudah tua?',
              en: 'Hey, I heard you quit the gym by the station and switched? Was the monthly fee too expensive or the equipment old?',
            },
            pauseAfterMs: 380,
          },
          {
            id: 't3',
            role: 'male',
            section: 'dialogue',
            text: 'いや、料金[りょうきん]はわりと安[やす]かったし設備[せつび]も新[あたら]しかったものの、夕方[ゆうがた]は人[ひと]が多[おお]すぎて、使[つか]いたいマシンがいつも待[ま]ち時間[じかん]だらけだったんだ。',
            translation: {
              id: 'Bukan, biayanya lumayan murah dan alatnya juga baru, tapi sore hari orangnya terlalu ramai sehingga alat yang ingin kupakai selalu penuh antrean.',
              en: 'No, the fee was pretty reasonable and the machines were new, yet in the evening it was so crowded that every machine I wanted had long waits.',
            },
            pauseAfterMs: 380,
          },
          {
            id: 't4',
            role: 'female',
            section: 'dialogue',
            text: 'ああ、仕事[しごと]帰[がえ]りの時間[じかん]帯[たい]は混[こ]むよね。それで、今度[こんど]の所[ところ]は空[す]いてるの？',
            translation: {
              id: 'Oh, jam pulang kerja memang padat ya. Terus, tempat barunya lebih sepi?',
              en: 'Right, after-work hours get packed. So is the new place quieter?',
            },
            pauseAfterMs: 380,
          },
          {
            id: 't5',
            role: 'male',
            section: 'dialogue',
            text: 'うん、駅[えき]から十分[じゅっぷん]ほど歩[ある]くせいか利用者[りようしゃ]が少[すく]なくて、待[ま]たずにすぐ運動[うんどう]できるから本当[ほんとう]に助[たす]かってるよ。',
            translation: {
              id: 'Ya, mungkin karena agak jalan kaki sekitar 10 menit dari stasiun, penggunanya lebih sedikit jadi aku bisa langsung latihan tanpa antre, benar-benar terbantu.',
              en: 'Yeah, maybe because it’s about a ten-minute walk from the station, fewer people go there so I can work out right away without waiting.',
            },
            pauseAfterMs: 600,
          },
          {
            id: 't6',
            role: 'narrator',
            section: 'question',
            text: '男[おとこ]の人[ひと]はどうして新[あたら]しいジムに変[か]えましたか。',
            translation: {
              id: 'Mengapa pria itu pindah ke gym yang baru?',
              en: 'Why did the man switch to a new gym?',
            },
            pauseAfterMs: 300,
          },
        ],
        options: [
          { id: 'a', text: '前[まえ]のジムの月謝[げっしゃ]が高[たか]すぎたから' },
          { id: 'b', text: '前[まえ]のジムの設備[せつび]が古[ふる]くて壊[こわ]れていたから' },
          { id: 'c', text: '前[まえ]のジムは夕方[ゆうがた]に混[こ]んでいてマシンを使[つか]いにくかったから' },
          { id: 'd', text: '新[あたら]しいジムのほうが駅[えき]に近[ちか]くて便利[べんり]だから' },
        ],
        audioOnlyOptions: false,
        correctOptionId: 'c',
        evidenceTurnIds: ['t3', 't5'],
        explanation: {
          id: 'Gym lama sebenarnya murah dan alatnya baru, tetapi selalu penuh di sore hari sehingga harus menunggu lama memakai alat (いつも待ち時間だらけ).',
          en: 'The old gym was cheap with new gear, but evening crowds meant constant waits for machines.',
        },
        optionFeedback: {
          a: { id: 'Ia membantah soal biaya: justru gym lama lumayan murah (料金はわりと安かった).', en: 'He says the old gym was actually fairly cheap.' },
          b: { id: 'Alat di gym lama justru baru (設備も新しかった).', en: 'The equipment was actually new.' },
          c: { id: 'Tepat! Padatnya pengunjung di sore hari adalah alasan utamanya pindah.', en: 'Correct! Evening crowding and wait times drove the switch.' },
          d: { id: 'Terbalik! Gym lama di depan stasiun, sedangkan gym baru jalan kaki 10 menit dari stasiun.', en: 'Reversed! The old gym was by the station; the new one is a 10-minute walk away.' },
        },
      },
      {
        id: 'N3-L03-Q2',
        mondai: 'point',
        prompt: '女[おんな]の人[ひと]は、最近[さいきん]電子[でんし]書籍[しょせき]をよく使[つか]う一番[いちばん]の理由[りゆう]は何[なん]だと言[い]っていますか。',
        promptTranslation: {
          id: 'Menurut wanita itu, apa alasan terbesarnya sering memakai e-book belakangan ini?',
          en: 'What does the woman say is her biggest reason for using e-books lately?',
        },
        turns: [
          {
            id: 't1',
            role: 'narrator',
            section: 'intro',
            text: '男[おとこ]の人[ひと]と女[おんな]の人[ひと]が本[ほん]の読[よ]み方[かた]について話[はな]しています。女[おんな]の人[ひと]は、最近[さいきん]電子[でんし]書籍[しょせき]をよく使[つか]う一番[いちばん]の理由[りゆう]は何[なん]だと言[い]っていますか。',
            translation: {
              id: 'Seorang pria dan wanita membicarakan cara membaca buku. Menurut wanita itu, apa alasan terbesarnya sering memakai e-book belakangan ini?',
              en: 'A man and woman are discussing reading habits. What is the woman’s main reason for using e-books lately?',
            },
            pauseAfterMs: 650,
          },
          {
            id: 't2',
            role: 'male',
            section: 'dialogue',
            text: '佐藤[さとう]さん、前[まえ]はずっと紙[かみ]の本[ほん]派[は]だったよね。最近[さいきん]タブレットで小説[しょうせつ]を読[よ]んでるけど、やっぱり値段[ねだん]が安[やす]いから？',
            translation: {
              id: 'Sato, dulu kamu selalu tim buku kertas kan? Belakangan kamu baca novel di tablet, apakah karena harganya lebih murah?',
              en: 'Sato, you always preferred paper books before, right? Lately you read novels on a tablet—is it because they’re cheaper?',
            },
            pauseAfterMs: 380,
          },
          {
            id: 't3',
            role: 'female',
            section: 'dialogue',
            text: 'セールもあるけど、全部[ぜんぶ]が安[やす]いとは限[かぎ]らないよ。一番[いちばん]の理由[りゆう]は、部屋[へや]の本棚[ほんだな]がもういっぱいになって、これ以上[いじょう]置[お]く場所[ばしょ]がないことかな。',
            translation: {
              id: 'Memang ada diskon, tapi belum tentu semuanya murah. Alasan terbesarnya sih karena rak buku di kamarku sudah penuh dan tidak ada tempat lagi.',
              en: 'There are sales, though not everything is cheaper. The biggest reason is that my bookshelf at home is full and I have no more space.',
            },
            pauseAfterMs: 380,
          },
          {
            id: 't4',
            role: 'male',
            section: 'dialogue',
            text: 'なるほど、収納[しゅうのう]の問題[もんだい]か。でも電車[でんしゃ]で通勤[つうきん]するときも荷物[にもつ]が軽[かる]くなって便利[べんり]そうだね。',
            translation: {
              id: 'Oh begitu, masalah penyimpanan ya. Tapi saat naik kereta komuter pun tas jadi lebih ringan dan tampak praktis ya.',
              en: 'Ah, a storage issue. Still, having a lighter bag on your train commute sounds really handy too.',
            },
            pauseAfterMs: 380,
          },
          {
            id: 't5',
            role: 'female',
            section: 'dialogue',
            text: 'うん、それも確[たし]かに助[たす]かるよ。ただ、特[とく]に気[き]に入[い]った作品[さくひん]だけは今[いま]でも紙[かみ]で買[か]うようにしてるんだ。',
            translation: {
              id: 'Ya, itu memang terbantu juga sih. Hanya saja, khusus karya yang paling kusukai, sampai sekarang pun tetap kubeli versi cetaknya.',
              en: 'Yeah, that definitely helps too. Though for books I really love, I still make sure to buy paper copies.',
            },
            pauseAfterMs: 600,
          },
          {
            id: 't6',
            role: 'narrator',
            section: 'question',
            text: '女[おんな]の人[ひと]は、最近[さいきん]電子[でんし]書籍[しょせき]をよく使[つか]う一番[いちばん]の理由[りゆう]は何[なん]だと言[い]っていますか。',
            translation: {
              id: 'Menurut wanita itu, apa alasan terbesarnya sering memakai e-book belakangan ini?',
              en: 'What does the woman say is her biggest reason for using e-books lately?',
            },
            pauseAfterMs: 300,
          },
        ],
        options: [
          { id: 'a', text: '部屋[へや]に本[ほん]を置[お]くスペースがもうないから' },
          { id: 'b', text: '紙[かみ]の本[ほん]より必[かなら]ず値段[ねだん]が安[やす]いから' },
          { id: 'c', text: '通勤[つうきん]のとき荷物[にもつ]を軽[かる]くしたいから' },
          { id: 'd', text: '紙[かみ]の本[ほん]の文字[もじ]が小[ちい]さくて読[よ]みにくいから' },
        ],
        audioOnlyOptions: false,
        correctOptionId: 'a',
        evidenceTurnIds: ['t3'],
        explanation: {
          id: 'Wanita itu menjawab langsung bahwa alasan nomor satunya adalah rak buku di kamar sudah penuh sehingga tidak ada ruang lagi untuk menyimpan buku.',
          en: 'She explicitly states her number-one reason is that her bookshelf is full with no space left.',
        },
        optionFeedback: {
          a: { id: 'Tepat! 「一番の理由は、部屋の本棚がもういっぱいになって、これ以上置く場所がないこと」.', en: 'Correct! Directly matches her stated main reason.' },
          b: { id: 'Ia justru menyangkal dengan 「全部が安いとは限らない」.', en: 'She refutes this: not all e-books are cheaper.' },
          c: { id: 'Tas ringan hanya komentar tambahan dari si pria, bukan alasan utama.', en: 'A lighter bag was added by the man as a secondary perk.' },
          d: { id: 'Ukuran huruf tidak pernah dibahas.', en: 'Font size is not mentioned.' },
        },
      },
      {
        id: 'N3-L03-Q3',
        mondai: 'point',
        prompt: '二人[ふたり]は、新[あたら]しくできたカフェについてどう評価[ひょうか]していますか。',
        promptTranslation: {
          id: 'Bagaimana penilaian keduanya terhadap kafe yang baru buka?',
          en: 'How do the two speakers evaluate the newly opened cafe?',
        },
        turns: [
          {
            id: 't1',
            role: 'narrator',
            section: 'intro',
            text: '女[おんな]の人[ひと]と男[おとこ]の人[ひと]が駅[えき]の近[ちか]くのカフェについて話[はな]しています。二人[ふたり]は、このカフェについてどう評価[ひょうか]していますか。',
            translation: {
              id: 'Seorang wanita dan pria membicarakan kafe dekat stasiun. Bagaimana penilaian keduanya terhadap kafe tersebut?',
              en: 'A woman and man are talking about a cafe near the station. What is their shared assessment of it?',
            },
            pauseAfterMs: 650,
          },
          {
            id: 't2',
            role: 'female',
            section: 'dialogue',
            text: '先週[せんしゅう]駅前[えきまえ]にできたカフェ、もう行[い]ってみた？ネットの評価[ひょうか]がすごく高[たか]くて、週末[しゅうまつ]は行列[ぎょうれつ]ができてるらしいよ。',
            translation: {
              id: 'Sudah coba kafe yang buka depan stasiun minggu lalu? Rating-nya di internet tinggi banget dan kabarnya akhir pekan sampai antre panjang lho.',
              en: 'Have you tried the cafe that opened by the station last week? Its online rating is super high and I heard lines form on weekends.',
            },
            pauseAfterMs: 380,
          },
          {
            id: 't3',
            role: 'male',
            section: 'dialogue',
            text: 'うん、昨日[きのう]の夕方[ゆうがた]に行[い]ったよ。季節[きせつ]のケーキは本当[ほんとう]においしかったんだけど、席[せき]の間[あいだ]がかなり狭[せま]くて、ゆっくり話[はな]しづらかったな。',
            translation: {
              id: 'Ya, kemarin sore aku ke sana. Kue musimannya memang enak banget, tapi jarak antar kursinya sempit sekali jadi agak susah ngobrol santai.',
              en: 'Yeah, I went yesterday evening. The seasonal cake was genuinely delicious, though the seats are so close together it was hard to chat comfortably.',
            },
            pauseAfterMs: 380,
          },
          {
            id: 't4',
            role: 'female',
            section: 'dialogue',
            text: 'あ、それわかる！私[わたし]も同[おな]じことを思[おも]った。隣[となり]の声[こえ]が近[ちか]くて落[お]ち着[つ]かないよね。今度[こんど]からはテイクアウトで買[か]って帰[かえ]るほうがよさそうだね。',
            translation: {
              id: 'Oh, aku paham! Aku juga berpikiran sama. Suara meja sebelah dekat sekali jadi kurang tenang ya. Lain kali kayaknya lebih enak beli bungkus bawa pulang saja.',
              en: 'Oh, I totally get that! I thought the exact same thing—the next table is so close it’s hard to relax. Next time it’d be better to just get takeout.',
            },
            pauseAfterMs: 380,
          },
          {
            id: 't5',
            role: 'male',
            section: 'dialogue',
            text: 'うん、家[いえ]で好[す]きな紅茶[こうちゃ]と一緒[いっしょ]に食[た]べるのが一番[いちばん]だね。',
            translation: {
              id: 'Ya, makan di rumah bareng teh favorit memang paling pas deh.',
              en: 'Yeah, enjoying it at home with our favorite tea is definitely best.',
            },
            pauseAfterMs: 600,
          },
          {
            id: 't6',
            role: 'narrator',
            section: 'question',
            text: '二人[ふたり]は、新[あたら]しくできたカフェについてどう評価[ひょうか]していますか。',
            translation: {
              id: 'Bagaimana penilaian keduanya terhadap kafe yang baru buka?',
              en: 'How do the two speakers evaluate the newly opened cafe?',
            },
            pauseAfterMs: 300,
          },
        ],
        options: [
          { id: 'a', text: 'ケーキの味[あじ]はいまいちだが、店内[てんない]が広[ひろ]くて居心地[いごこち]がよい' },
          { id: 'b', text: 'ケーキはおいしいが、席[せき]が狭[せま]いのでテイクアウトのほうがよさそうだ' },
          { id: 'c', text: 'ネットの評価[ひょうか]どおり、長居[ながい]して話[はな]すのに最適[さいてき]だ' },
          { id: 'd', text: '味[あじ]も雰囲気[ふんいき]も不満[ふまん]なので、二度[にど]と行[い]きたくない' },
        ],
        audioOnlyOptions: false,
        correctOptionId: 'b',
        evidenceTurnIds: ['t3', 't4'],
        explanation: {
          id: 'Keduanya sepakat kuenya enak tetapi jarak tempat duduknya sempit sehingga kurang nyaman mengobrol di tempat, lebih cocok dibeli bawa pulang (テイクアウト).',
          en: 'Both agree the cake is delicious, but tight seating makes takeout the better choice.',
        },
        optionFeedback: {
          a: { id: 'Terbalik total: kuenya enak, justru kursinya yang sempit.', en: 'Completely reversed: the cake is great, the seating is tight.' },
          b: { id: 'Tepat! Merangkum sepakatnya kedua pembicara pada t3 dan t4.', en: 'Correct! Captures both speakers’ shared conclusion.' },
          c: { id: 'Mereka merasa kurang tenang untuk mengobrol lama.', en: 'They found it not relaxing enough for a long chat.' },
          d: { id: 'Mereka tetap ingin membeli kuenya lagi lewat takeout.', en: 'They still plan to buy the cake as takeout.' },
        },
      },
    ],
  },
  {
    id: 'N3-L04',
    mondai: 'point',
    difficulty: 'advanced',
    audioSpeed: 1.02,
    unitRange: { from: 'U11', to: 'U18' },
    title: {
      id: 'Pengumuman Gangguan Kereta & Wawancara Toko Lokal',
      en: 'Train Service Disruption & Local Shop Interview',
    },
    subtitle: {
      id: 'Memahami informasi formal pengumuman publik dan alasan keputusan bisnis dalam dialog cepat.',
      en: 'Extract key details from public transit announcements and fast-paced interviews.',
    },
    estimatedMinutes: 5,
    glossary: [
      { term: '見合わせる', reading: 'みあわせる', meaning: { id: 'menghentikan sementara (operasi)', en: 'to temporarily suspend service' } },
      { term: '再開', reading: 'さいかい', meaning: { id: 'dimulai kembali (operasi)', en: 'resumption of service' } },
      { term: '急行', reading: 'きゅうこう', meaning: { id: 'kereta ekspres', en: 'express train' } },
      { term: '心苦しい', reading: 'こころぐるしい', meaning: { id: 'berat hati; merasa bersalah', en: 'painful to the conscience; reluctant' } },
      { term: '食品ロス', reading: 'しょくひんロス', meaning: { id: 'limbah / pemborosan makanan', en: 'food waste' } },
    ],
    grammarLinks: [
      {
        objectiveId: 'G015',
        pattern: '〜に関して',
        note: {
          id: 'Pengumuman resmi mengenai situasi operasional jalur kereta.',
          en: 'Formal announcement framing the status of rail operations.',
        },
      },
      {
        objectiveId: 'G056',
        pattern: '〜恐れがある',
        note: {
          id: 'Peringatan resmi adanya risiko peron makin padat akibat penundaan.',
          en: 'Formal warning about the risk of platform crowding.',
        },
      },
      {
        objectiveId: 'G093',
        pattern: '〜可能性がある',
        note: {
          id: 'Peringatan resmi potensi keterlambatan tambahan pada pengumuman stasiun.',
          en: 'Official transit warning about the possibility of further delays.',
        },
      },
      {
        objectiveId: 'G071',
        pattern: '〜だけでなく',
        note: {
          id: 'Menyebut dua tujuan yang dicapai sekaligus oleh kebijakan toko roti.',
          en: 'Connects two simultaneous goals achieved by the bakery’s policy.',
        },
      },
      {
        objectiveId: 'G075',
        pattern: '〜に加えて',
        note: {
          id: 'Menambahkan harga terjangkau di atas tujuan utama mengurangi limbah.',
          en: 'Adds affordability on top of reducing food waste.',
        },
      },
      {
        objectiveId: 'G116',
        pattern: '〜から言うと',
        note: {
          id: 'Melihat manfaat paket roti dari sudut pandang pelanggan.',
          en: 'Framing the set’s value from the customer’s perspective.',
        },
      },
    ],
    questions: [
      {
        id: 'N3-L04-Q1',
        mondai: 'point',
        prompt: '今[いま]、急行[きゅうこう]列車[れっしゃ]についてアナウンスが伝[つた]えていることは何[なん]ですか。',
        promptTranslation: {
          id: 'Apa yang disampaikan pengumuman mengenai kereta ekspres saat ini?',
          en: 'What is the announcement currently stating about express trains?',
        },
        turns: [
          {
            id: 't1',
            role: 'narrator',
            section: 'intro',
            text: '駅[えき]でアナウンスを聞[き]いています。今[いま]、急行[きゅうこう]列車[れっしゃ]についてアナウンスが伝[つた]えていることは何[なん]ですか。',
            translation: {
              id: 'Anda mendengarkan pengumuman di stasiun. Apa yang disampaikan mengenai kereta ekspres saat ini?',
              en: 'You are listening to a station announcement. What does it say about express trains right now?',
            },
            pauseAfterMs: 650,
          },
          {
            id: 't2',
            role: 'female',
            section: 'dialogue',
            text: 'お客様[きゃくさま]に運行[うんこう]状況[じょうきょう]に関[かん]してお知[し]らせいたします。先[さき]ほど強風[きょうふう]のため運転[うんてん]を見合[みあ]わせておりました中央線[ちゅうおうせん]は、ただいま普通[ふつう]列車[れっしゃ]のみ運転[うんてん]を再開[さいかい]いたしました。',
            translation: {
              id: 'Pemberitahuan kepada para penumpang mengenai situasi operasi. Jalur Chuo yang sempat menghentikan operasi akibat angin kencang, saat ini baru kembali mengoperasikan kereta biasa saja.',
              en: 'Attention passengers regarding service status. The Chuo Line, which had suspended service due to strong winds, has just resumed local train service only.',
            },
            pauseAfterMs: 420,
          },
          {
            id: 't3',
            role: 'female',
            section: 'dialogue',
            text: 'なお、急行[きゅうこう]列車[れっしゃ]につきましては、線路[せんろ]の安全[あんぜん]確認[かくにん]を続[つづ]けているため、再開[さいかい]までさらに三十分[さんじゅっぷん]ほどかかる可能性[かのうせい]があります。ホームが大変[たいへん]混雑[こんざつ]する恐[おそ]れがありますので、お急[いそ]ぎのお客様[きゃくさま]は普通[ふつう]列車[れっしゃ]をご利用[りよう]ください。',
            translation: {
              id: 'Sementara itu, untuk kereta ekspres, karena pemeriksaan keselamatan rel masih berlangsung, kemungkinan masih memerlukan sekitar 30 menit lagi hingga beroperasi kembali. Karena peron berisiko sangat padat, penumpang yang terburu-buru harap memakai kereta biasa.',
              en: 'Regarding express trains, because track safety checks are still underway, it may take another 30 minutes before service resumes. As platforms may become heavily crowded, passengers in a hurry are asked to use local trains.',
            },
            pauseAfterMs: 600,
          },
          {
            id: 't4',
            role: 'narrator',
            section: 'question',
            text: '今[いま]、急行[きゅうこう]列車[れっしゃ]についてアナウンスが伝[つた]えていることは何[なん]ですか。',
            translation: {
              id: 'Apa yang disampaikan pengumuman mengenai kereta ekspres saat ini?',
              en: 'What is the announcement currently stating about express trains?',
            },
            pauseAfterMs: 300,
          },
        ],
        options: [
          { id: 'a', text: '普通[ふつう]列車[れっしゃ]と同時[どうじ]にただいま運転[うんてん]を再開[さいかい]した' },
          { id: 'b', text: '今日[きょう]は終日[しゅうじつ]運転[うんてん]を中止[ちゅうし]することが決[き]まった' },
          { id: 'c', text: 'お急[いそ]ぎの客[きゃく]のために臨時[りんじ]で本数[ほんすう]を増[ふ]やしている' },
          { id: 'd', text: '安全[あんぜん]確認[かくにん]のため、再開[さいかい]まであと三十分[さんじゅっぷん]ほどかかるかもしれない' },
        ],
        audioOnlyOptions: false,
        correctOptionId: 'd',
        evidenceTurnIds: ['t2', 't3'],
        explanation: {
          id: 'Baru kereta biasa saja yang kembali beroperasi; kereta ekspres masih dalam pemeriksaan keamanan rel dan mungkin butuh sekitar 30 menit lagi.',
          en: 'Only local trains have resumed; express trains are still undergoing safety checks and may take about 30 more minutes.',
        },
        optionFeedback: {
          a: { id: 'Hanya kereta biasa (普通列車のみ) yang baru kembali jalan.', en: 'Only local trains have resumed so far.' },
          b: { id: 'Bukan dibatalkan seharian, melainkan menunggu sekitar 30 menit.', en: 'It is delayed around 30 minutes, not canceled all day.' },
          c: { id: 'Penumpang yang terburu-buru justru diminta naik kereta biasa.', en: 'Hurried passengers are advised to take local trains.' },
          d: { id: 'Tepat! 「再開までさらに三十分ほどかかる可能性があります」.', en: 'Correct! Matches the 30-minute possibility directly.' },
        },
      },
      {
        id: 'N3-L04-Q2',
        mondai: 'point',
        prompt: 'このパン屋[や]が夕方[ゆうがた]の「おまかせセット」を始[はじ]めた目的[もくてき]は何[なん]ですか。',
        promptTranslation: {
          id: 'Apa tujuan toko roti ini memulai "paket pilihan toko" di sore hari?',
          en: 'What is the bakery’s goal in starting its evening "surprise bread set"?',
        },
        turns: [
          {
            id: 't1',
            role: 'narrator',
            section: 'intro',
            text: 'テレビのインタビューで、パン屋[や]の店長[てんちょう]が話[はな]しています。このパン屋[や]が夕方[ゆうがた]の「おまかせセット」を始[はじ]めた目的[もくてき]は何[なん]ですか。',
            translation: {
              id: 'Dalam wawancara TV, manajer toko roti sedang berbicara. Apa tujuan toko roti ini memulai "paket pilihan toko" di sore hari?',
              en: 'In a TV interview, a bakery manager is speaking. What is the purpose of starting the evening surprise set?',
            },
            pauseAfterMs: 650,
          },
          {
            id: 't2',
            role: 'female',
            section: 'dialogue',
            text: '夕方[ゆうがた]五時[ごじ]から販売[はんばい]している「おまかせセット」、仕事[しごと]帰[がえ]りの方[かた]にとても人気[にんき]ですね。どんなきっかけで始[はじ]められたんですか。',
            translation: {
              id: '"Paket pilihan toko" yang dijual mulai jam 5 sore populer sekali di kalangan pekerja pulang kerja ya. Apa yang melatarbelakangi Anda memulainya?',
              en: 'Your evening surprise set starting at 5 PM is hugely popular with commuters. What inspired you to start it?',
            },
            pauseAfterMs: 380,
          },
          {
            id: 't3',
            role: 'male',
            section: 'dialogue',
            text: '実[じつ]は雨[あめ]の日[ひ]などにどうしてもパンが余[あま]ってしまい、朝[あさ]から焼[や]いたものを捨[す]てるのが心苦[こころぐる]しかったんです。食品[しょくひん]ロスを減[へ]らすだけでなく、普段[ふだん]自分[じぶん]では選[えら]ばないパンの味[あじ]をお客[きゃく]さんに知[し]ってもらいたくて始[はじ]めました。',
            translation: {
              id: 'Sebenarnya pada hari hujan roti sering tersisa dan rasanya berat hati membuang roti yang sudah dipanggang sejak pagi. Saya memulainya bukan hanya untuk mengurangi limbah makanan, tetapi juga agar pelanggan mengenal rasa roti yang biasanya tidak mereka pilih sendiri.',
              en: 'Honestly, on rainy days bread inevitably remained unsold, and throwing away loaves baked since morning hurt. I started it not only to cut food waste, but also to let customers discover flavors they wouldn’t normally pick themselves.',
            },
            pauseAfterMs: 380,
          },
          {
            id: 't4',
            role: 'female',
            section: 'dialogue',
            text: 'なるほど。お客[きゃく]さんの立場[たちば]から言[い]うと、手頃[てごろ]な値段[ねだん]に加[くわ]えて、袋[ふくろ]を開[あ]ける楽[たの]しみもありますね。',
            translation: {
              id: 'Begitu ya. Dilihat dari sudut pandang pelanggan, selain harganya terjangkau, ada juga keseruan saat membuka kantongnya.',
              en: 'I see. From a customer’s standpoint, in addition to the affordable price, there’s the fun of opening the bag.',
            },
            pauseAfterMs: 380,
          },
          {
            id: 't5',
            role: 'male',
            section: 'dialogue',
            text: 'ええ、「次[つぎ]はこのパンを単品[たんぴん]で買[か]います」と言[い]ってくださる常連[じょうれん]さんも増[ふ]えましたよ。',
            translation: {
              id: 'Ya, pelanggan tetap yang berkata "lain kali saya beli roti ini satuan ya" juga semakin bertambah.',
              en: 'Yes, we’ve even gained regulars who say they’ll buy a specific loaf individually next time.',
            },
            pauseAfterMs: 600,
          },
          {
            id: 't6',
            role: 'narrator',
            section: 'question',
            text: 'このパン屋[や]が夕方[ゆうがた]の「おまかせセット」を始[はじ]めた目的[もくてき]は何[なん]ですか。',
            translation: {
              id: 'Apa tujuan toko roti ini memulai "paket pilihan toko" di sore hari?',
              en: 'What is the bakery’s goal in starting its evening "surprise bread set"?',
            },
            pauseAfterMs: 300,
          },
        ],
        options: [
          { id: 'a', text: '夕方[ゆうがた]のレジ作業[さぎょう]を短[みじか]くして早[はや]く閉店[へいてん]するため' },
          { id: 'b', text: '余[あま]ったパンの廃棄[はいき]を減[へ]らし、いろいろな味[あじ]を知[し]ってもらうため' },
          { id: 'c', text: 'テレビの取材[しゅざい]を増[ふ]やして新[あたら]しい支店[してん]を出[だ]すため' },
          { id: 'd', text: '雨[あめ]の日[ひ]だけ値段[ねだん]を高[たか]くして利益[りえき]を上[あ]げるため' },
        ],
        audioOnlyOptions: false,
        correctOptionId: 'b',
        evidenceTurnIds: ['t3'],
        explanation: {
          id: 'Dengan pola 〜だけでなく, manajer menyebut dua tujuan: mengurangi pemborosan makanan (食品ロスを減らす) dan mengenalkan berbagai rasa roti yang biasa jarang dipilih pelanggan.',
          en: 'Using 〜だけでなく, the manager gives two goals: reducing food waste and introducing customers to unfamiliar bread flavors.',
        },
        optionFeedback: {
          a: { id: 'Tutup lebih cepat tidak pernah disebut.', en: 'Closing early is never mentioned.' },
          b: { id: 'Tepat! Merangkum kedua tujuan di t3 secara persis.', en: 'Correct! Captures both stated goals accurately.' },
          c: { id: 'Membuka cabang baru tidak dibahas.', en: 'Opening a new branch is not mentioned.' },
          d: { id: 'Menaikkan harga di hari hujan tidak ada dalam wawancara.', en: 'Raising prices on rainy days is not stated.' },
        },
      },
    ],
  },
];
