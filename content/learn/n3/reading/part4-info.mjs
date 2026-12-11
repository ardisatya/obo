/** JLPT N3 Reading — Part 4: 4 Information Retrieval Passages (情報検索 · N3-R13 .. N3-R16) */
export const INFO_PASSAGES = [
  {
    id: 'N3-R13',
    genre: 'info',
    format: 'flyer',
    unitRange: { from: 'U01', to: 'U08' },
    title: {
      id: 'Panduan Paket Keanggotaan Pusat Olahraga Kota Midori',
      en: 'Midori City Sports Center Membership Plans',
    },
    subtitle: {
      id: 'Tabel perbandingan 4 paket gym & kolam renang beserta diskon domisili dan aturan penyewaan.',
      en: 'Comparison table of 4 gym & pool plans with resident discounts and rental fee notes.',
    },
    estimatedMinutes: 5,
    documentHeader: {
      badge: '会員[かいいん]案内[あんない]',
      title: 'みどり市民[しみん]スポーツセンター・月額[げつがく]プラン',
      date: '営業時間[えいぎょうじかん]：7:00〜22:00（水曜[すいよう]定休[ていきゅう]）',
    },
    blocks: [
      {
        type: 'paragraph',
        id: 'p1',
        spans: [
          {
            text: '健康[けんこう]管理[かんり]や体力[たいりょく]づくりといった目的[もくてき]に応[おう]じて、利用[りよう]時間[じかん]帯[たい]や施設[しせつ]に合[あ]わせた四[よっ]つのプランをご用意[ようい]しています。週[しゅう]に一回[いっかい]ぐらいから無理[むり]なく始[はじ]めたい方[かた]にも安心[あんしん]です。',
          },
        ],
        translation: {
          id: 'Sesuai tujuan seperti menjaga kesehatan maupun membentuk stamina, kami menyediakan empat paket yang disesuaikan dengan jam kunjungan dan fasilitas. Cocok dan nyaman pula bagi Anda yang ingin memulai santai dari sekitar seminggu sekali.',
          en: 'Tailored to goals such as health management and building stamina, we offer four plans matched to your preferred hours and facilities. They are also reassuring for beginners starting comfortably around once a week.',
        },
      },
      {
        type: 'table',
        id: 't1',
        caption: 'プラン一覧[いちらん]',
        headers: ['プラン名[めい]', '利用[りよう]時間[じかん]', '対象[たいしょう]施設[しせつ]', '月額[げつがく]料金[りょうきん]'],
        rows: [
          {
            id: 'r1',
            cells: [
              [{ id: 'c1', text: 'A. フルタイム' }],
              [{ text: '全[ぜん]営業[えいぎょう]時間[じかん]' }],
              [{ text: 'ジム・プール・スタジオ' }],
              [{ text: '8,800円[えん]' }],
            ],
            translation: {
              id: 'A. Full-Time · Semua jam buka · Gym, Kolam Renang, Studio · ¥8.800/bln',
              en: 'A. Full-Time · All open hours · Gym, Pool, Studio · ¥8,800/mo',
            },
          },
          {
            id: 'r2',
            cells: [
              [{ id: 'c2', text: 'B. モーニング' }],
              [{ text: '7:00〜11:30' }],
              [{ text: 'ジム・プール' }],
              [{ text: '5,200円[えん]' }],
            ],
            translation: {
              id: 'B. Morning · 07:00–11:30 · Gym, Kolam Renang · ¥5.200/bln',
              en: 'B. Morning · 07:00–11:30 · Gym, Pool · ¥5,200/mo',
            },
          },
          {
            id: 'r3',
            cells: [
              [{ id: 'c3', text: 'C. ナイト＆ホリデー' }],
              [{ text: '平日[へいじつ]18:00〜22:00・土日祝[どにちしゅく]終日[しゅうじつ]' }],
              [{ text: 'ジム・プール' }],
              [{ text: '6,400円[えん]' }],
            ],
            translation: {
              id: 'C. Night & Holiday · Hari kerja 18:00–22:00 & Akhir pekan/libur seharian · Gym, Kolam Renang · ¥6.400/bln',
              en: 'C. Night & Holiday · Weekdays 18:00–22:00 & Weekends/Holidays all day · Gym, Pool · ¥6,400/mo',
            },
          },
          {
            id: 'r4',
            cells: [
              [{ id: 'c4', text: 'D. ライトジム' }],
              [{ text: '全[ぜん]営業[えいぎょう]時間[じかん]' }],
              [{ text: 'ジムのみ（プール不可[ふか]）' }],
              [{ text: '5,800円[えん]' }],
            ],
            translation: {
              id: 'D. Light Gym · Semua jam buka · Hanya Gym (tanpa kolam renang) · ¥5.800/bln',
              en: 'D. Light Gym · All open hours · Gym only (no pool) · ¥5,800/mo',
            },
          },
        ],
      },
      {
        type: 'notes',
        id: 'n1',
        title: 'ご利用[りよう]にあたっての注意[ちゅうい]',
        items: [
          {
            id: 'note1',
            spans: [
              {
                id: 'e_n1',
                text: '※ みどり市[し]に在住[ざいじゅう]または在勤[ざいきん]の方[かた]は、証明書[しょうめいしょ]の提示[ていじ]により月額[げつがく]料金[りょうきん]が毎月[まいつき]800円[えん]引[ひ]きになります。',
              },
            ],
            translation: {
              id: '※ Warga yang tinggal atau bekerja di Kota Midori mendapat potongan ¥800 per bulan dengan menunjukkan kartu bukti.',
              en: '※ Residents or workers in Midori City receive ¥800 off per month upon showing verification.',
            },
          },
          {
            id: 'note2',
            spans: [
              {
                id: 'e_n2',
                text: '※ 入会[にゅうかい]時[じ]に事務[じむ]手数料[てすうりょう]2,000円[えん]が必要[ひつよう]ですが、ウェブから事前[じぜん]登録[とうろく]さえすれば払[はら]わずに済[す]みます。',
              },
            ],
            translation: {
              id: '※ Saat mendaftar diperlukan biaya administrasi ¥2.000, tetapi asal melakukan pra-registrasi lewat web Anda tidak perlu membayarnya.',
              en: '※ A ¥2,000 registration fee applies at sign-up, but as long as you pre-register online, it is waived.',
            },
          },
          {
            id: 'note3',
            spans: [
              {
                id: 'e_n3',
                text: '※ プールを利用[りよう]する場合[ばあい]、安全[あんぜん]基準[きじゅん]に基[もと]づいて水泳帽[すいえいぼう]の着用[ちゃくよう]が必須[ひっす]です（忘[わす]れた方[かた]は受付[うけつけ]で1回[かい]200円[えん]でレンタル可[か]）。月[つき]の途中[とちゅう]で解約[かいやく]したとしても、日割[ひわ]り返金[へんきん]は行[おこな]いません。',
              },
            ],
            translation: {
              id: '※ Untuk memakai kolam renang, berdasarkan standar keselamatan topi renang wajib dikenakan (yang lupa bisa menyewa di resepsionis seharga ¥200 per kali). Sekalipun membatalkan keanggotaan di tengah bulan, tidak ada pengembalian dana prorata harian.',
              en: '※ Based on safety standards, swim caps are mandatory in the pool (¥200 rental at reception if forgotten). Even if you cancel mid-month, prorated refunds are not issued.',
            },
          },
        ],
      },
    ],
    glossary: [
      { term: '定休', reading: 'ていきゅう', meaning: { id: 'hari libur rutin fasilitas', en: 'regular closing day' } },
      { term: '在住・在勤', reading: 'ざいじゅう・ざいきん', meaning: { id: 'berdomisili / bekerja di wilayah tsb', en: 'residing / working in the city' } },
      { term: '提示', reading: 'ていじ', meaning: { id: 'menunjukkan (dokumen/kartu)', en: 'presentation / showing (an ID)' } },
      { term: '事務手数料', reading: 'じむてすうりょう', meaning: { id: 'biaya administrasi pendaftaran', en: 'registration/admin fee' } },
      { term: '日割り', reading: 'ひわり', meaning: { id: 'perhitungan prorata harian', en: 'prorated daily calculation' } },
    ],
    grammarLinks: [
      {
        objectiveId: 'G076',
        pattern: '〜といった',
        note: {
          id: 'Memberikan contoh tujuan olahraga seperti menjaga kesehatan dan kebugaran.',
          en: 'Lists example goals such as health management and stamina building.',
        },
      },
      {
        objectiveId: 'G100',
        pattern: '〜くらい / 〜ぐらい',
        note: {
          id: 'Menunjukkan frekuensi minimal yang ringan untuk pemula (週に一回ぐらいから).',
          en: 'Expresses a light starting frequency for beginners (around once a week).',
        },
      },
      {
        objectiveId: 'G016',
        pattern: '〜によって / 〜により',
        note: {
          id: 'Menjelaskan syarat cara memperoleh potongan harga (証明書の提示により).',
          en: 'Specifies the formal means to receive the resident discount.',
        },
      },
      {
        objectiveId: 'G053',
        pattern: '〜さえ〜ば',
        note: {
          id: 'Menegaskan satu syarat cukup untuk bebas biaya admin: asal pra-registrasi web.',
          en: 'States the sole sufficient condition to waive the admin fee.',
        },
      },
      {
        objectiveId: 'G097',
        pattern: '〜に基づいて',
        note: {
          id: 'Menunjukkan aturan wajib topi renang didasarkan pada standar keselamatan.',
          en: 'States the swim cap requirement is based on safety standards.',
        },
      },
      {
        objectiveId: 'G061',
        pattern: '〜としても',
        note: {
          id: 'Menjelaskan syarat tegas: sekalipun berhenti di tengah bulan, tidak ada refund harian.',
          en: 'Clarifies a firm policy: even if canceling mid-month, no prorated refund applies.',
        },
      },
    ],
    questions: [
      {
        id: 'N3-R13-Q1',
        skill: 'info-search',
        prompt: '山田[やまだ]さんは平日[へいじつ]の仕事[しごと]が終[お]わった夜[よる]19時[じ]ごろと、日曜日[にちようび]の午後[ごご]にプールで泳[およ]ぎたいです。スタジオは使[つか]いません。一番[いちばん]安[やす]いプランはどれですか。',
        promptTranslation: {
          id: 'Yamada ingin berenang pada malam hari kerja sekitar pukul 19:00 dan Minggu siang tanpa memakai studio. Paket manakah yang paling murah?',
          en: 'Yamada wants to swim around 7 PM on weekdays and on Sunday afternoons without using the studio. Which plan is cheapest?',
        },
        options: [
          { id: 'a', text: 'A. フルタイム' },
          { id: 'b', text: 'B. モーニング' },
          { id: 'c', text: 'C. ナイト＆ホリデー' },
          { id: 'd', text: 'D. ライトジム' },
        ],
        correctOptionId: 'c',
        evidenceSpanIds: ['c3', 'c4'],
        explanation: {
          id: 'Yamada ingin berenang malam hari kerja (19:00) dan Minggu siang tanpa studio. Paket D lebih murah tetapi tidak mencakup kolam renang, dan B hanya pagi hari. Paket termurah yang memenuhi semua syarat adalah C (¥6.400).',
          en: 'Yamada wants weekday evenings (19:00) and Sunday afternoon pool access without studio classes. D excludes the pool and B is morning-only, making C (¥6,400) the cheapest match.',
        },
        optionFeedback: {
          a: { id: 'Paket A memang memenuhi syarat, tetapi harganya ¥8.800 (lebih mahal karena termasuk studio).', en: 'Plan A works but costs ¥8,800 because it includes studio classes.' },
          b: { id: 'Paket B hanya berlaku pukul 7:00–11:30 pagi.', en: 'Plan B is only valid 7:00–11:30 AM.' },
          c: { id: 'Tepat! Mencakup malam hari kerja (18:00–22:00), akhir pekan seharian, serta kolam renang seharga ¥6.400.', en: 'Correct! Covers weekday evenings, all-day weekends, and pool access for ¥6,400.' },
          d: { id: 'Jebakan! Paket D hanya untuk gym dan melarang akses kolam renang (プール不可).', en: 'Trap! Plan D is gym-only and excludes the pool.' },
        },
      },
      {
        id: 'N3-R13-Q2',
        skill: 'info-search',
        prompt: '隣[となり]の市[し]に住[す]んでいるが、みどり市[し]の会社[かいしゃ]に勤[つと]めている佐藤[さとう]さんが、ウェブから事前[じぜん]登録[とうろく]して「B. モーニング」に入会[にゅうかい]します。最初[さいしょ]の月[つき]に支払[しはら]う合計[ごうけい]金額[きんがく]はいくらですか。',
        promptTranslation: {
          id: 'Sato tinggal di kota sebelah tetapi bekerja di perusahaan di Kota Midori, lalu mendaftar Paket B. Morning lewat pra-registrasi web. Berapa total biaya bulan pertama?',
          en: 'Sato lives in a neighboring city but works in Midori City and signs up for Plan B via online pre-registration. What is the first month’s total?',
        },
        options: [
          { id: 'a', text: '4,400円[えん]' },
          { id: 'b', text: '5,200円[えん]' },
          { id: 'c', text: '6,400円[えん]' },
          { id: 'd', text: '7,200円[えん]' },
        ],
        correctOptionId: 'a',
        evidenceSpanIds: ['c2', 'e_n1', 'e_n2'],
        explanation: {
          id: 'Paket B bertarif ¥5.200. Karena Sato bekerja di Kota Midori (在勤), ia berhak diskon ¥800 menjadi ¥4.400. Karena pra-registrasi via web, biaya administrasi ¥2.000 gratis.',
          en: 'Plan B is ¥5,200. Working in Midori City qualifies for the ¥800 discount (¥4,400), and online pre-registration waives the ¥2,000 admin fee.',
        },
        optionFeedback: {
          a: { id: 'Tepat! ¥5.200 − ¥800 (diskon pekerja Kota Midori) + ¥0 (bebas biaya admin web) = ¥4.400.', en: 'Correct! ¥5,200 − ¥800 + ¥0 admin fee = ¥4,400.' },
          b: { id: 'Lupa catatan ※ pertama: yang bekerja (在勤) di Kota Midori juga mendapat potongan ¥800.', en: 'Missed note 1: people working in Midori City also get ¥800 off.' },
          c: { id: 'Biaya admin ¥2.000 dibebaskan jika pra-registrasi lewat web.', en: 'The ¥2,000 admin fee is waived with web pre-registration.' },
          d: { id: 'Ini harga tanpa diskon domisili/kerja dan masih ditambah biaya admin.', en: 'Neither discount nor fee waiver was applied.' },
        },
      },
      {
        id: 'N3-R13-Q3',
        skill: 'match',
        prompt: 'この案内[あんない]の内容[ないよう]と合[あ]っているものはどれですか。',
        promptTranslation: {
          id: 'Pernyataan manakah yang sesuai dengan isi panduan ini?',
          en: 'Which statement matches the information in this flyer?',
        },
        options: [
          { id: 'a', text: '水曜日[すいようび]の午前中[ごぜんちゅう]は、モーニングプランの人[ひと]だけ利用[りよう]できる。' },
          { id: 'b', text: 'みどり市[し]に住[す]んでいる人[ひと]しか割引[わりびき]を受[う]けられない。' },
          { id: 'c', text: '月[つき]の途中[とちゅう]で解約[かいやく]すれば、残[のこ]りの日数[にっすう]分[ぶん]が返金[へんきん]される。' },
          { id: 'd', text: '水泳帽[すいえいぼう]を忘[わす]れた場合[ばあい]は、受付[うけつけ]で借[か]りてプールを利用[りよう]できる。' },
        ],
        correctOptionId: 'd',
        evidenceSpanIds: ['e_n3'],
        explanation: {
          id: 'Catatan ※ ketiga menyebut pengunjung yang lupa membawa topi renang dapat menyewanya di resepsionis seharga ¥200.',
          en: 'Note 3 confirms visitors who forget a swim cap can rent one at reception for ¥200.',
        },
        optionFeedback: {
          a: { id: 'Header menyebut hari Rabu adalah hari libur rutin fasilitas (水曜定休).', en: 'The header specifies Wednesdays are regular closing days.' },
          b: { id: 'Yang bekerja (在勤) di Kota Midori juga mendapat potongan ¥800.', en: 'People who work in Midori City also qualify.' },
          c: { id: 'Catatan ※ ketiga menegaskan tidak ada pengembalian dana prorata harian jika berhenti tengah bulan.', en: 'Note 3 states no prorated refunds are given for mid-month cancellation.' },
          d: { id: 'Tepat! Sesuai catatan ※ ketiga.', en: 'Correct! Matches note 3 directly.' },
        },
      },
    ],
  },
  {
    id: 'N3-R14',
    genre: 'info',
    format: 'flyer',
    unitRange: { from: 'U08', to: 'U14' },
    title: {
      id: 'Brosur Tiket Terusan Kereta Wisata Wilayah Aoba',
      en: 'Aoba Region Sightseeing Rail Pass Guide',
    },
    subtitle: {
      id: 'Perbandingan 3 jenis tiket bebas naik-turun, syarat ekspres terbatas, dan periode berlaku.',
      en: 'Comparison of 3 unlimited rail passes, limited-express surcharge rules, and valid dates.',
    },
    estimatedMinutes: 5,
    documentHeader: {
      badge: 'お得[とく]なきっぷ',
      title: 'あおば鉄道[てつどう]・フリーパス案内[あんない]',
      date: '発売[はつばい]期間[きかん]：4月[しがつ]〜11月[じゅういちがつ]にかけて',
    },
    blocks: [
      {
        type: 'paragraph',
        id: 'p1',
        spans: [
          {
            text: '観光客[かんこうきゃく]に限[かぎ]らず、地元[じもと]の方[かた]の日帰[ひがえ]り旅行[りょこう]にも使[つか]えるフリーパスです。路線[ろせん]に沿[そ]って名所[めいしょ]を巡[めぐ]ることができ、季節[きせつ]が移[うつ]り変[か]わるにしたがって車窓[しゃそう]の景色[けしき]も変化[へんか]します。自然[しぜん]とともにのんびり旅[たび]するなら鉄道[てつどう]に限[かぎ]ります。',
          },
        ],
        translation: {
          id: 'Tiket terusan ini tidak terbatas untuk wisatawan luar saja, melainkan juga bisa dipakai perjalanan sehari warga lokal untuk berkeliling tempat wisata di sepanjang jalur kereta. Seiring bergantinya musim, pemandangan dari jendela kereta pun berubah. Untuk perjalanan santai menyatu bersama alam, kereta api adalah pilihan terbaik.',
          en: 'Not limited to tourists, these rail passes can also be used by local residents for day trips along the railway line. As the seasons shift, the scenery outside the train window changes too. For a relaxed journey surrounded by nature, nothing beats taking the train.',
        },
      },
      {
        type: 'table',
        id: 't1',
        caption: 'フリーパス比較[ひかく]表[ひょう]',
        headers: ['パス名[めい]', '有効[ゆうこう]期間[きかん]', '対象[たいしょう]エリア・特典[とくてん]', '大人[おとな]料金[りょうきん]'],
        rows: [
          {
            id: 'r1',
            cells: [
              [{ id: 'p_1', text: '① 市内[しない]1日[にち]パス' }],
              [{ text: '当日[とうじつ]限[かぎ]り' }],
              [{ text: '市内[しない]区間[くかん]の普通[ふつう]列車[れっしゃ]＋路線[ろせん]バス乗[の]り放題[ほうだい]' }],
              [{ text: '1,200円[えん]' }],
            ],
            translation: {
              id: '① Pass Kota 1 Hari · Berlaku hari itu saja · Kereta biasa dalam kota + bus jalur bebas naik-turun · ¥1.200',
              en: '① City 1-Day Pass · Same day only · Unlimited city local trains + local buses · ¥1,200',
            },
          },
          {
            id: 'r2',
            cells: [
              [{ id: 'p_2', text: '② 山[やま]と海[うみ]2日[ふつか]パス' }],
              [{ text: '連続[れんぞく]2日間[ふつかかん]' }],
              [{ text: '全線[ぜんせん]の普通[ふつう]列車[れっしゃ]＋観光[かんこう]船[せん]1回[かい]無料[むりょう]' }],
              [{ text: '2,800円[えん]' }],
            ],
            translation: {
              id: '② Pass Gunung & Laut 2 Hari · 2 hari berturut-turut · Semua jalur kereta biasa + 1x kapal wisata gratis · ¥2.800',
              en: '② Mountain & Sea 2-Day Pass · 2 consecutive days · All-line local trains + 1 free sightseeing boat ride · ¥2,800',
            },
          },
          {
            id: 'r3',
            cells: [
              [{ id: 'p_3', text: '③ ワイド3日[みっか]パス' }],
              [{ text: '連続[れんぞく]3日間[みっかかん]' }],
              [{ text: '全線[ぜんせん]の普通[ふつう]・特急[とっきゅう]列車[れっしゃ]＋提携[ていけい]美術館[びじゅつかん]入館[にゅうかん]割引[わりびき]' }],
              [{ text: '4,500円[えん]' }],
            ],
            translation: {
              id: '③ Wide 3-Day Pass · 3 hari berturut-turut · Semua kereta biasa & ekspres terbatas + diskon museum mitra · ¥4.500',
              en: '③ Wide 3-Day Pass · 3 consecutive days · All local & limited-express trains + partner museum discounts · ¥4,500',
            },
          },
        ],
      },
      {
        type: 'notes',
        id: 'n1',
        title: '購入[こうにゅう]・利用[りよう]ルール',
        items: [
          {
            id: 'note1',
            spans: [
              {
                id: 'e_n1',
                text: '※ ①と②のパスで特急[とっきゅう]列車[れっしゃ]に乗[の]る場合[ばあい]は、別[べつ]に特急券[とっきゅうけん]（片道[かたみち]700円[えん]）の購入[こうにゅう]が必要[ひつよう]です。',
              },
            ],
            translation: {
              id: '※ Jika menaiki kereta ekspres terbatas dengan pass ① atau ②, perlu membeli tiket ekspres terpisah (¥700 sekali jalan).',
              en: '※ Riding a limited-express train with pass ① or ② requires buying a separate express ticket (¥700 one-way).',
            },
          },
          {
            id: 'note2',
            spans: [
              {
                id: 'e_n2',
                text: '※ ②と③の有効[ゆうこう]期間[きかん]は「連続[れんぞく]した日[ひ]」に限[かぎ]ります（土曜[どよう]と月曜[げつよう]のように間[あいだ]を空[あ]けて使[つか]うことはできません）。',
              },
            ],
            translation: {
              id: '※ Masa berlaku ② dan ③ terbatas pada hari berturut-turut (tidak dapat dipakai berselang seperti Sabtu dan Senin).',
              en: '※ Validity for ② and ③ is strictly consecutive days (cannot skip a day such as Saturday and Monday).',
            },
          },
          {
            id: 'note3',
            spans: [
              {
                id: 'e_n3',
                text: '※ 出発[しゅっぱつ]日[び]の3日[みっか]前[まえ]までにアプリで購入[こうにゅう]すると、いずれのパスも200円[えん]引[ひ]きになります。',
              },
            ],
            translation: {
              id: '※ Jika dibeli melalui aplikasi paling lambat 3 hari sebelum tanggal berangkat, semua jenis pass mendapat potongan ¥200.',
              en: '※ Purchasing via the app at least 3 days before departure saves ¥200 on any pass.',
            },
          },
        ],
      },
    ],
    glossary: [
      { term: '車窓', reading: 'しゃそう', meaning: { id: 'pemandangan dari jendela kereta', en: 'train window view' } },
      { term: '乗り放題', reading: 'のりほうだい', meaning: { id: 'bebas naik-turun sepuasnya', en: 'unlimited rides' } },
      { term: '特急列車', reading: 'とっきゅうれっしゃ', meaning: { id: 'kereta ekspres terbatas', en: 'limited-express train' } },
      { term: '連続', reading: 'れんぞく', meaning: { id: 'berturut-turut tanpa jeda', en: 'consecutive' } },
      { term: '提携', reading: 'ていけい', meaning: { id: 'mitra kerja sama', en: 'partner / affiliated' } },
    ],
    grammarLinks: [
      {
        objectiveId: 'G064',
        pattern: '〜にかけて',
        note: {
          id: 'Menyatakan rentang musim penjualan tiket dari April hingga November.',
          en: 'Indicates the sales span running from April through November.',
        },
      },
      {
        objectiveId: 'G077',
        pattern: '〜に限らず',
        note: {
          id: 'Menegaskan pass tidak terbatas bagi wisatawan saja, warga lokal juga boleh memakainya.',
          en: 'Clarifies the passes are open to locals as well, not limited to tourists.',
        },
      },
      {
        objectiveId: 'G098',
        pattern: '〜に沿って',
        note: {
          id: 'Menjelaskan rute wisata yang menyusuri sepanjang jalur rel kereta (路線に沿って).',
          en: 'Describes touring sights positioned along the rail line.',
        },
      },
      {
        objectiveId: 'G079',
        pattern: '〜にしたがって',
        note: {
          id: 'Menunjukkan perubahan pemandangan jendela seiring pergantian musim.',
          en: 'Expresses changing window views as seasons progress.',
        },
      },
      {
        objectiveId: 'G080',
        pattern: '〜とともに',
        note: {
          id: 'Menyatakan perjalanan santai yang menyatu bersama alam (自然とともに).',
          en: 'Describes traveling unhurriedly together with nature.',
        },
      },
      {
        objectiveId: 'G139',
        pattern: '〜に限る',
        note: {
          id: 'Rekomendasi mantap: kereta api adalah pilihan terbaik untuk wisata santai.',
          en: 'Gives an emphatic recommendation: nothing beats traveling by rail.',
        },
      },
    ],
    questions: [
      {
        id: 'N3-R14-Q1',
        skill: 'info-search',
        prompt: 'リンさんは土曜日[どようび]と日曜日[にちようび]の二日間[ふつかかん]、全線[ぜんせん]の普通[ふつう]列車[れっしゃ]に乗[の]り、さらに観光[かんこう]船[せん]にも乗[の]りたいです。特急[とっきゅう]列車[れっしゃ]は使[つか]いません。出発[しゅっぱつ]の5日[いつか]前[まえ]にアプリで買[か]う場合[ばあい]、一番[いちばん]適[てき]したパスといくらかかるかを選[えら]んでください。',
        promptTranslation: {
          id: 'Rin ingin naik kereta biasa seluruh jalur plus kapal wisata selama Sabtu–Minggu tanpa ekspres terbatas, dan membeli lewat aplikasi 5 hari sebelumnya. Pilih pass paling sesuai dan biayanya.',
          en: 'Rin wants all-line local trains plus a sightseeing boat over Saturday–Sunday without limited express, buying on the app 5 days ahead. Choose the best pass and price.',
        },
        options: [
          { id: 'a', text: '① 市内[しない]1日[にち]パス・1,000円[えん]' },
          { id: 'b', text: '② 山[やま]と海[うみ]2日[ふつか]パス・2,600円[えん]' },
          { id: 'c', text: '② 山[やま]と海[うみ]2日[ふつか]パス・2,800円[えん]' },
          { id: 'd', text: '③ ワイド3日[みっか]パス・4,300円[えん]' },
        ],
        correctOptionId: 'b',
        evidenceSpanIds: ['p_2', 'e_n3'],
        explanation: {
          id: 'Pass ② mencakup 2 hari berturut-turut, seluruh jalur kereta biasa, serta 1x kapal wisata gratis (¥2.800). Karena dibeli lewat aplikasi 5 hari sebelumnya (memenuhi syarat minimal 3 hari sebelumnya), dipotong ¥200 menjadi ¥2.600.',
          en: 'Pass ② covers 2 consecutive days, all local trains, and 1 free boat ride (¥2,800). Buying via app 5 days ahead earns the ¥200 discount → ¥2,600.',
        },
        optionFeedback: {
          a: { id: 'Pass ① hanya berlaku 1 hari di dalam kota dan tidak mencakup kapal wisata.', en: 'Pass ① is 1-day city-only with no sightseeing boat.' },
          b: { id: 'Tepat! ¥2.800 − ¥200 (diskon aplikasi H-3) = ¥2.600.', en: 'Correct! ¥2,800 − ¥200 early app discount = ¥2,600.' },
          c: { id: 'Lupa catatan ※ ketiga: pembelian lewat aplikasi 5 hari sebelum berangkat mendapat potongan ¥200.', en: 'Missed note 3: purchasing 5 days early on the app takes ¥200 off.' },
          d: { id: 'Pass ③ tidak mencakup kapal wisata gratis dan lebih mahal.', en: 'Pass ③ does not include the boat ride and costs much more.' },
        },
      },
      {
        id: 'N3-R14-Q2',
        skill: 'info-search',
        prompt: 'ケンさんは「② 山[やま]と海[うみ]2日[ふつか]パス」を当日[とうじつ]駅[えき]で買[か]い、往路[おうろ]（行[い]き）と復路[ふくろ]（帰[かえ]り）の2回[かい]とも特急[とっきゅう]列車[れっしゃ]に乗[の]る予定[よてい]です。合計[ごうけい]でいくら払[はら]いますか。',
        promptTranslation: {
          id: 'Ken membeli "② Pass Gunung & Laut 2 Hari" pada hari keberangkatan di stasiun dan berencana naik kereta ekspres terbatas 2 kali (pergi dan pulang). Berapa total yang harus dibayar?',
          en: 'Ken buys Pass ② at the station on departure day and plans to ride limited-express trains both outbound and return. What is his total cost?',
        },
        options: [
          { id: 'a', text: '2,800円[えん]' },
          { id: 'b', text: '3,500円[えん]' },
          { id: 'c', text: '4,200円[えん]' },
          { id: 'd', text: '4,500円[えん]' },
        ],
        correctOptionId: 'c',
        evidenceSpanIds: ['p_2', 'e_n1'],
        explanation: {
          id: 'Pass ② dibeli hari-H di stasiun (¥2.800, tanpa diskon aplikasi). Naik ekspres terbatas 2 kali (pergi-pulang) memerlukan 2 tiket ekspres @ ¥700 = ¥1.400. Total: ¥2.800 + ¥1.400 = ¥4.200.',
          en: 'Station purchase on the day costs ¥2,800. Two limited-express rides (outbound + return) add 2 × ¥700 = ¥1,400, totaling ¥4,200.',
        },
        optionFeedback: {
          a: { id: 'Pass ② belum mencakup tiket ekspres terbatas.', en: 'Pass ② does not include limited-express tickets.' },
          b: { id: 'Baru menghitung 1 kali perjalanan ekspres (¥700), padahal Ken naik pergi DAN pulang (2 kali).', en: 'Only added one express ride (¥700) instead of both outbound and return.' },
          c: { id: 'Tepat! ¥2.800 + (¥700 × 2) = ¥4.200.', en: 'Correct! ¥2,800 + ¥1,400 = ¥4,200.' },
          d: { id: '¥4.500 adalah harga Pass ③, bukan total Ken.', en: '¥4,500 is the price of Pass ③.' },
        },
      },
      {
        id: 'N3-R14-Q3',
        skill: 'match',
        prompt: 'このフリーパスのルールについて、正[ただ]しいものはどれですか。',
        promptTranslation: {
          id: 'Manakah pernyataan yang benar mengenai aturan tiket terusan ini?',
          en: 'Which statement is correct regarding the rules for these rail passes?',
        },
        options: [
          { id: 'a', text: '地元[じもと]に住[す]んでいる人[ひと]は購入[こうにゅう]できない。' },
          { id: 'b', text: '②のパスは土曜日[どようび]と月曜日[げつようび]に分[わ]けて使[つか]うことができる。' },
          { id: 'c', text: '12月[じゅうにがつ]の冬休[ふゆやす]みにも発売[はつばい]されている。' },
          { id: 'd', text: '③のパスなら、追加[ついか]料金[りょうきん]なしで特急[とっきゅう]列車[れっしゃ]に乗[の]れる。' },
        ],
        correctOptionId: 'd',
        evidenceSpanIds: ['p_3', 'e_n1', 'e_n2'],
        explanation: {
          id: 'Tabel menunjukkan Pass ③ sudah mencakup kereta biasa dan ekspres terbatas (普通・特急列車), sehingga tidak perlu membeli tiket ekspres terpisah.',
          en: 'The table shows Pass ③ includes both local and limited-express trains with no extra express surcharge.',
        },
        optionFeedback: {
          a: { id: 'Paragraf pembuka menyatakan warga lokal juga dapat memakainya (観光客に限らず).', en: 'Opening text explicitly welcomes local residents.' },
          b: { id: 'Catatan ※ kedua melarang pemakaian berselang hari (harus berturut-turut).', en: 'Note 2 explicitly forbids skipping days.' },
          c: { id: 'Header menyebut penjualan hanya berlangsung dari April sampai November.', en: 'The header specifies sales run from April through November.' },
          d: { id: 'Tepat! Hanya ① dan ② yang butuh tiket ekspres terpisah; ③ sudah termasuk.', en: 'Correct! Pass ③ covers limited-express trains.' },
        },
      },
    ],
  },
  {
    id: 'N3-R15',
    genre: 'info',
    format: 'flyer',
    unitRange: { from: 'U11', to: 'U16' },
    title: {
      id: 'Jadwal Lokakarya Karier & Konsultasi CV Pusat Internasional',
      en: 'International Center Career Workshop & Resume Clinic',
    },
    subtitle: {
      id: 'Daftar 4 sesi persiapan kerja di Jepang beserta syarat bahasa, kapasitas, dan cara daftar.',
      en: 'Schedule of 4 Japan job-hunting sessions with language requirements, capacity, and registration rules.',
    },
    estimatedMinutes: 5,
    documentHeader: {
      badge: 'キャリア支援[しえん]',
      title: '留学生[りゅうがくせい]・外国人[がいこくじん]向[む]け就職[しゅうしょく]ワークショップ',
      date: '開催[かいさい]：9月[くがつ]第[だい]2週[しゅう]（会場[かいじょう]：国際[こくさい]センター3F）',
    },
    blocks: [
      {
        type: 'paragraph',
        id: 'p1',
        spans: [
          {
            text: '日本[にほん]での就職[しゅうしょく]活動[かつどう]をめぐって不安[ふあん]を感[かん]じる方[かた]のために、履歴書[りれきしょ]の書[か]き方[かた]ばかりでなく、面接[めんせつ]マナーや業界[ぎょうかい]研究[けんきゅう]まで学[まな]べる無料[むりょう]講座[こうざ]です。一人[ひとり]で悩[なや]むよりむしろ参加者[さんかしゃ]同士[どうし]で話[はな]し合[あ]うことで、情報[じょうほう]ばかりか自信[じしん]も得[え]られます。',
          },
        ],
        translation: {
          id: 'Bagi Anda yang merasa cemas seputar pencarian kerja di Jepang, ini adalah kursus gratis di mana Anda dapat belajar bukan hanya cara menulis resume, melainkan juga etika wawancara hingga riset industri. Daripada resah sendirian, dengan saling berdiskusi sesama peserta Anda bisa memperoleh bukan cuma informasi, melainkan juga rasa percaya diri.',
          en: 'For those anxious about job hunting in Japan, this free series teaches not only resume writing, but also interview etiquette and industry research. Rather than worrying alone, talking together with fellow participants gives you not just information, but confidence as well.',
        },
      },
      {
        type: 'table',
        id: 't1',
        caption: 'セッション一覧[いちらん]',
        headers: ['セッション', '日時[にちじ]', '形式[けいしき]・定員[ていいん]', '対象[たいしょう]・持[も]ち物[もの]'],
        rows: [
          {
            id: 'r1',
            cells: [
              [{ id: 's1', text: '1. 履歴書[りれきしょ]の添削[てんさく]会[かい]' }],
              [{ text: '火曜[かよう] 14:00〜15:30' }],
              [{ text: '対面[たいめん]のみ（12名[めい]）' }],
              [{ text: 'N3以上[いじょう]・下書[したが]き持参[じさん]' }],
            ],
            translation: {
              id: '1. Klinik Koreksi Resume · Selasa 14:00–15:30 · Tatap muka saja (12 org) · Min. N3 · Bawa draf resume',
              en: '1. Resume Review Clinic · Tue 14:00–15:30 · In-person only (12 seats) · N3+ · Bring draft',
            },
          },
          {
            id: 'r2',
            cells: [
              [{ id: 's2', text: '2. ビジネス敬語[けいご]と面接[めんせつ]練習[れんしゅう]' }],
              [{ text: '水曜[すいよう] 18:30〜20:00' }],
              [{ text: '対面[たいめん]のみ（10名[めい]）' }],
              [{ text: 'N3以上[いじょう]・スーツ不要[ふよう]' }],
            ],
            translation: {
              id: '2. Keigo Bisnis & Latihan Wawancara · Rabu 18:30–20:00 · Tatap muka saja (10 org) · Min. N3 · Tidak perlu jas',
              en: '2. Business Keigo & Mock Interviews · Wed 18:30–20:00 · In-person only (10 seats) · N3+ · No suit needed',
            },
          },
          {
            id: 'r3',
            cells: [
              [{ id: 's3', text: '3. IT・製造業[せいぞうぎょう]の説明会[せつめいかい]' }],
              [{ text: '木曜[もくよう] 19:00〜20:30' }],
              [{ text: 'オンライン（定員[ていいん]なし）' }],
              [{ text: 'レベル不問[ふもん]（英語[えいご]通訳[つうやく]あり）' }],
            ],
            translation: {
              id: '3. Sesi Info Industri IT & Manufaktur · Kamis 19:00–20:30 · Online (tanpa batas) · Semua level (ada penerjemah Inggris)',
              en: '3. IT & Manufacturing Briefing · Thu 19:00–20:30 · Online (no cap) · Any level (English interpretation)',
            },
          },
          {
            id: 'r4',
            cells: [
              [{ id: 's4', text: '4. 個別[こべつ]キャリア相談[そうだん]（30分[ぷん]）' }],
              [{ text: '土曜[どよう] 10:00〜16:00' }],
              [{ text: '対面[たいめん]／オンライン選択[せんたく]可[か]（8名[めい]）' }],
              [{ text: 'セッション1〜3のいずれか参加[さんか]者[しゃ]' }],
            ],
            translation: {
              id: '4. Konsultasi Karier Privat (30 mnt) · Sabtu 10:00–16:00 · Bisa tatap muka/online (8 org) · Khusus peserta salah satu Sesi 1–3',
              en: '4. 1-on-1 Career Consultation (30 min) · Sat 10:00–16:00 · In-person or online (8 slots) · Must attend at least one of Sessions 1–3',
            },
          },
        ],
      },
      {
        type: 'notes',
        id: 'n1',
        title: 'お申[もう]し込[こ]み方法[ほうほう]',
        items: [
          {
            id: 'note1',
            spans: [
              {
                id: 'e_n1',
                text: '※ 参加[さんか]にあたり、各[かく]セッション開催[かいさい]の2日前[ふつかまえ]までに専用[せんよう]フォームよりご登録[とうろく]願[ねが]います（先着順[せんちゃくじゅん]）。',
              },
            ],
            translation: {
              id: '※ Untuk berpartisipasi, mohon mendaftar lewat formulir khusus paling lambat 2 hari sebelum tiap sesi (siapa cepat dia dapat).',
              en: '※ To attend, please register via the dedicated form at least 2 days before each session (first-come, first-served).',
            },
          },
          {
            id: 'note2',
            spans: [
              {
                id: 'e_n2',
                text: '※ 1人[ひとり]いくつでも申[もう]し込[こ]めますが、キャンセルされる場合[ばあい]は前日[ぜんじつ]の17時[じ]までにメールで連絡[れんらく]しないわけにはいきません（無断[むだん]欠席[けっせき]は次回[じかい]参加[さんか]不可[ふか]）。',
              },
            ],
            translation: {
              id: '※ Satu orang boleh mendaftar berapa pun sesi, tetapi jika batal hadir wajib memberi tahu lewat email paling lambat pukul 17.00 sehari sebelumnya (absen tanpa kabar tidak diperbolehkan ikut acara berikutnya).',
              en: '※ You may register for multiple sessions, but cancellations must be emailed by 17:00 the day before (no-shows are barred from future workshops).',
            },
          },
        ],
      },
    ],
    glossary: [
      { term: '添削', reading: 'てんさく', meaning: { id: 'koreksi dan perbaikan tulisan', en: 'editing / proofreading' } },
      { term: '持参', reading: 'じさん', meaning: { id: 'membawa sendiri dari rumah', en: 'bringing along oneself' } },
      { term: 'レベル不問', reading: 'レベルふもん', meaning: { id: 'tidak mensyaratkan level tertentu', en: 'no level requirement' } },
      { term: '先着順', reading: 'せんちゃくじゅん', meaning: { id: 'berdasarkan urutan pendaftar pertama', en: 'first-come, first-served' } },
      { term: '無断欠席', reading: 'むだんけっせき', meaning: { id: 'tidak hadir tanpa pemberitahuan', en: 'unannounced absence / no-show' } },
    ],
    grammarLinks: [
      {
        objectiveId: 'G115',
        pattern: '〜をめぐって',
        note: {
          id: 'Menunjukkan kekhawatiran yang berpusat seputar topik pencarian kerja di Jepang.',
          en: 'Centers on anxieties surrounding job hunting in Japan.',
        },
      },
      {
        objectiveId: 'G072',
        pattern: '〜ばかりでなく',
        note: {
          id: 'Menekankan cakupan materi luas bukan hanya CV, tetapi juga wawancara dan riset industri.',
          en: 'Emphasizes breadth: not only resumes, but interviews and industry research too.',
        },
      },
      {
        objectiveId: 'G084',
        pattern: '〜よりむしろ',
        note: {
          id: 'Membandingkan dan menganjurkan diskusi bersama daripada cemas sendirian.',
          en: 'Recommends discussing together rather than worrying alone.',
        },
      },
      {
        objectiveId: 'G031',
        pattern: '〜あう',
        note: {
          id: 'Kata kerja majemuk 話し合う menekankan komunikasi timbal balik antar peserta.',
          en: 'Compound verb 話し合う highlights mutual discussion among participants.',
        },
      },
      {
        objectiveId: 'G073',
        pattern: '〜ばかりか',
        note: {
          id: 'Menambahkan manfaat emosional (percaya diri) di luar informasi praktis.',
          en: 'Adds confidence on top of practical information.',
        },
      },
      {
        objectiveId: 'G049',
        pattern: '〜ないわけにはいかない',
        note: {
          id: 'Menegaskan kewajiban melapor pembatalan paling lambat H-1 pukul 17:00.',
          en: 'Stresses the obligation to email cancellations by 17:00 the day before.',
        },
      },
    ],
    questions: [
      {
        id: 'N3-R15-Q1',
        skill: 'info-search',
        prompt: 'ディナさんは日本語[にほんご]がN3レベルで、平日[へいじつ]は17時[じ]まで大学[だいがく]の授業[じゅぎょう]があります。会場[かいじょう]へ直接[ちょくせつ]行[い]って面接[めんせつ]の練習[れんしゅう]をしたいのですが、参加[さんか]できるセッションはどれですか。',
        promptTranslation: {
          id: 'Dina berlevel bahasa Jepang N3 dan kuliah hingga pukul 17:00 di hari kerja. Ia ingin hadir langsung di lokasi untuk berlatih wawancara. Sesi manakah yang dapat ia ikuti?',
          en: 'Dina has N3 Japanese and university classes until 5 PM on weekdays. She wants in-person interview practice. Which session can she join?',
        },
        options: [
          { id: 'a', text: '1. 履歴書[りれきしょ]の添削[てんさく]会[かい]' },
          { id: 'b', text: '2. ビジネス敬語[けいご]と面接[めんせつ]練習[れんしゅう]' },
          { id: 'c', text: '3. IT・製造業[せいぞうぎょう]の説明会[せつめいかい]' },
          { id: 'd', text: '4. 個別[こべつ]キャリア相談[そうだん]' },
        ],
        correctOptionId: 'b',
        evidenceSpanIds: ['s2'],
        explanation: {
          id: 'Sesi 2 berlangsung Rabu pukul 18:30–20:00 (setelah kuliah Dina selesai jam 17:00), tatap muka langsung, level N3 ke atas, dan fokus latihan wawancara.',
          en: 'Session 2 runs Wednesday 18:30–20:00 (after Dina’s 17:00 class), is in-person, accepts N3+, and focuses on interview practice.',
        },
        optionFeedback: {
          a: { id: 'Sesi 1 diadakan pukul 14:00–15:30, bentrok dengan kuliah Dina.', en: 'Session 1 is at 14:00–15:30, conflicting with Dina’s classes.' },
          b: { id: 'Tepat! Memenuhi waktu malam, format tatap muka, level N3, dan topik wawancara.', en: 'Correct! Fits evening timing, in-person format, N3 level, and interview focus.' },
          c: { id: 'Sesi 3 adalah sesi informasi industri daring, bukan latihan wawancara tatap muka.', en: 'Session 3 is an online industry briefing, not in-person interview practice.' },
          d: { id: 'Sesi 4 hanya boleh diikuti jika sudah mengikuti salah satu dari Sesi 1–3.', en: 'Session 4 requires attending at least one of Sessions 1–3.' },
        },
      },
      {
        id: 'N3-R15-Q2',
        skill: 'info-search',
        prompt: 'アレックスさんは日本語[にほんご]がN4レベルで、今週[こんしゅう]は地方[ちほう]にいるためオンラインでしか参加[さんか]できません。アレックスさんが土曜[どよう]の「4. 個別[こべつ]キャリア相談[そうだん]」を受[う]けるには、どうすればよいですか。',
        promptTranslation: {
          id: 'Alex berlevel N4 dan minggu ini sedang di daerah sehingga hanya bisa ikut secara daring. Bagaimana cara Alex agar bisa mengikuti Sesi 4 (Konsultasi Karier Privat) hari Sabtu?',
          en: 'Alex is N4 level and out of town this week, so he can only attend online. How can he attend Session 4 on Saturday?',
        },
        options: [
          { id: 'a', text: '木曜[もくよう]のセッション3と土曜[どよう]のセッション4の両方[りょうほう]を申[もう]し込[こ]む。' },
          { id: 'b', text: 'セッション4だけをオンラインで申[もう]し込[こ]めば参加[さんか]できる。' },
          { id: 'c', text: '火曜[かよう]のセッション1にオンラインで参加[さんか]してから申[もう]し込[こ]む。' },
          { id: 'd', text: 'N3以上[いじょう]ではないので、どのセッションにも参加[さんか]できない。' },
        ],
        correctOptionId: 'a',
        evidenceSpanIds: ['s3', 's4'],
        explanation: {
          id: 'Syarat Sesi 4 adalah mengikuti minimal satu dari Sesi 1–3. Karena Alex berlevel N4 dan hanya bisa online, ia dapat ikut Sesi 3 (online, semua level) lalu ikut Sesi 4 (bisa online).',
          en: 'Session 4 requires attending one of Sessions 1–3. Since Alex is N4 and online-only, he can register for Session 3 (online, any level) plus Session 4 (online option).',
        },
        optionFeedback: {
          a: { id: 'Tepat! Sesi 3 terbuka semua level secara daring dan memenuhi syarat menuju Sesi 4.', en: 'Correct! Session 3 is online for any level and unlocks Session 4.' },
          b: { id: 'Tidak bisa daftar Sesi 4 saja tanpa ikut salah satu Sesi 1–3.', en: 'Cannot take Session 4 without attending one of Sessions 1–3.' },
          c: { id: 'Sesi 1 hanya tatap muka (対面のみ) dan mensyaratkan N3 ke atas.', en: 'Session 1 is in-person only and requires N3+.' },
          d: { id: 'Sesi 3 tidak mensyaratkan level bahasa (レベル不問) dan tersedia penerjemah Inggris.', en: 'Session 3 has no JLPT level requirement.' },
        },
      },
      {
        id: 'N3-R15-Q3',
        skill: 'match',
        prompt: '申[もう]し込[こ]みと参加[さんか]のルールについて、正[ただ]しいものはどれですか。',
        promptTranslation: {
          id: 'Pernyataan manakah yang benar mengenai aturan pendaftaran dan partisipasi?',
          en: 'Which statement is correct regarding registration and participation rules?',
        },
        options: [
          { id: 'a', text: '1人[ひとり]につき1つのセッションしか申[もう]し込[こ]めない。' },
          { id: 'b', text: 'セッション2に参加[さんか]するときは、必[かなら]ずスーツを着[き]て行[い]く。' },
          { id: 'c', text: 'キャンセルする場合[ばあい]は、前日[ぜんじつ]の夕方[ゆうがた]5時[じ]までにメールで連絡[れんらく]する。' },
          { id: 'd', text: '開催[かいさい]当日[とうじつ]の朝[あさ]でもフォームから申[もう]し込[こ]める。' },
        ],
        correctOptionId: 'c',
        evidenceSpanIds: ['e_n1', 'e_n2'],
        explanation: {
          id: 'Catatan ※ kedua menyebut pembatalan harus dilaporkan via email paling lambat pukul 17.00 (jam 5 sore) sehari sebelumnya.',
          en: 'Note 2 states cancellations must be emailed by 17:00 (5 PM) the day prior.',
        },
        optionFeedback: {
          a: { id: 'Satu orang boleh mendaftar berapa pun sesi (いくつでも申し込めます).', en: 'One person may apply for multiple sessions.' },
          b: { id: 'Tabel Sesi 2 menyebut jas tidak diperlukan (スーツ不要).', en: 'Session 2 explicitly states no suit is needed.' },
          c: { id: 'Tepat! Sesuai catatan ※ kedua (前日の17時までにメールで連絡).', en: 'Correct! Matches note 2 directly.' },
          d: { id: 'Pendaftaran harus dilakukan minimal 2 hari sebelumnya (2日前までに).', en: 'Registration closes 2 days before each session.' },
        },
      },
    ],
  },
  {
    id: 'N3-R16',
    genre: 'info',
    format: 'flyer',
    unitRange: { from: 'U14', to: 'U20' },
    title: {
      id: 'Layanan Pengiriman & Penitipan Koper Bandara Sakura',
      en: 'Sakura Airport Luggage Delivery & Storage Counter',
    },
    subtitle: {
      id: 'Tabel pilihan layanan antar koper hari yang sama, keesokan hari, dan loker sementara beserta batas jam serah.',
      en: 'Service table for same-day hotel delivery, next-day nationwide shipping, and short-term storage.',
    },
    estimatedMinutes: 5,
    documentHeader: {
      badge: '手荷物[てにもつ]サービス',
      title: 'さくら空港[くうこう]・手[て]ぶら観光[かんこう]カウンター',
      date: '受付[うけつけ]時間[じかん]：6:30〜21:00（年中[ねんじゅう]無休[むきゅう]）',
    },
    blocks: [
      {
        type: 'paragraph',
        id: 'p1',
        spans: [
          {
            text: '重[おも]いスーツケースを預[あず]けて身軽[みがる]に観光[かんこう]を楽[たの]しめます。手頃[てごろ]な料金[りょうきん]のわりには対応[たいおう]エリアが広[ひろ]く、驚[おどろ]いたことには初回[しょかい]利用者[りようしゃ]の9割[わり]がリピーターになるほど好評[こうひょう]です。行[い]き先[さき]や時間[じかん]次第[しだい]でお選[えら]びください。',
          },
        ],
        translation: {
          id: 'Anda dapat menitipkan koper berat dan menikmati wisata dengan ringan. Dibanding tarifnya yang terjangkau area layanannya luas, dan mengejutkannya sangat diminati hingga 90% pengguna pertama menjadi pelanggan setia. Silakan pilih paket sesuai tujuan dan waktu Anda.',
          en: 'Drop off your heavy suitcase and enjoy hands-free sightseeing. For its affordable pricing the coverage area is wide, and surprisingly it is so well received that 90% of first-time users become repeat customers. Please choose depending on your destination and timing.',
        },
      },
      {
        type: 'table',
        id: 't1',
        caption: 'サービス料金[りょうきん]・締切[しめきり]',
        headers: ['プラン', '受付[うけつけ]締切[しめきり]', '受[う]け取[と]り目安[めやす]', '基本[きほん]料金[りょうきん]（1個[こ]）'],
        rows: [
          {
            id: 'r1',
            cells: [
              [{ id: 'l1', text: 'A. 当日[とうじつ]ホテル配送[はいそう]（市内[しない]）' }],
              [{ text: '午前[ごぜん]11:30まで' }],
              [{ text: '当日[とうじつ]18:00までにはホテル着[ちゃく]' }],
              [{ text: '1,600円[えん]' }],
            ],
            translation: {
              id: 'A. Antar Hotel Hari Sama (Dalam Kota) · Batas 11:30 pagi · Tiba di hotel paling lambat 18:00 hari sama · ¥1.600',
              en: 'A. Same-Day Hotel Delivery (City) · Cutoff 11:30 AM · Arrives at hotel by 18:00 same day · ¥1,600',
            },
          },
          {
            id: 'r2',
            cells: [
              [{ id: 'l2', text: 'B. 翌日[よくじつ]全国[ぜんこく]配送[はいそう]' }],
              [{ text: '午後[ごご]17:00まで' }],
              [{ text: '翌日[よくじつ]午前[ごぜん]〜夕方[ゆうがた]' }],
              [{ text: '2,100円[えん]' }],
            ],
            translation: {
              id: 'B. Antar Nasional Esok Hari · Batas 17:00 sore · Tiba esok hari pagi–sore · ¥2.100',
              en: 'B. Next-Day Nationwide Delivery · Cutoff 17:00 · Arrives next day morning–evening · ¥2,100',
            },
          },
          {
            id: 'r3',
            cells: [
              [{ id: 'l3', text: 'C. 一時[いちじ]預[あず]かり（空港[くうこう]内[ない]）' }],
              [{ text: '随時[ずいじ]受付[うけつけ]' }],
              [{ text: '当日[とうじつ]21:00まで引[ひ]き取[と]り可[か]' }],
              [{ text: '700円[えん]／1日[にち]' }],
            ],
            translation: {
              id: 'C. Penitipan Sementara (Dalam Bandara) · Diterima kapan saja · Bisa diambil s.d. 21:00 hari sama · ¥700/hari',
              en: 'C. Short-Term Storage (In Airport) · Anytime · Pickup until 21:00 same day · ¥700/day',
            },
          },
        ],
      },
      {
        type: 'notes',
        id: 'n1',
        title: 'ご注意[ちゅうい]',
        items: [
          {
            id: 'note1',
            spans: [
              {
                id: 'e_n1',
                text: '※ 縦[たて]・横[よこ]・高[たか]さの合計[ごうけい]が160cmを超[こ]える大型[おおがた]スーツケースは、いずれのプランも追加[ついか]料金[りょうきん]400円[えん]がかかります。',
              },
            ],
            translation: {
              id: '※ Koper besar dengan total panjang+lebar+tinggi melebihi 160 cm dikenakan biaya tambahan ¥400 untuk semua paket.',
              en: '※ Oversized suitcases exceeding 160 cm combined length+width+height incur a ¥400 surcharge on all plans.',
            },
          },
          {
            id: 'note2',
            spans: [
              {
                id: 'e_n2',
                text: '※ 悪天候[あくてんこう]や交通[こうつう]渋滞[じゅうたい]により、到着[とうちゃく]が遅[おく]れる可能性[かのうせい]があります。配送[はいそう]が完了[かんりょう]次第[しだい]、登録[とうろく]メールへ通知[つうち]をお送[おく]りします。',
              },
            ],
            translation: {
              id: '※ Ada kemungkinan keterlambatan akibat cuaca buruk atau kemacetan lalu lintas. Segera setelah pengiriman selesai, notifikasi akan dikirim ke email terdaftar.',
              en: '※ Delays may occur due to severe weather or traffic congestion. As soon as delivery completes, a notification email is sent.',
            },
          },
          {
            id: 'note3',
            spans: [
              {
                id: 'e_n3',
                text: '※ 貴重品[きちょうひん]（パスポート・現金[げんきん]・パソコン等[とう]）はお預[あず]かりできません。万[まん]が一[いち]中[なか]に入[い]れていたとしたら、破損[はそん]時[じ]の補償[ほしょう]対象外[たいしょうがい]となります。',
              },
            ],
            translation: {
              id: '※ Barang berharga (paspor, uang tunai, laptop, dsb.) tidak dapat dititipkan. Seandainya pun telanjur dimasukkan ke dalam koper, barang tersebut di luar cakupan ganti rugi bila rusak.',
              en: '※ Valuables (passports, cash, laptops, etc.) cannot be accepted. Supposing they are placed inside anyway, they are excluded from damage compensation.',
            },
          },
        ],
      },
    ],
    glossary: [
      { term: '手ぶら', reading: 'てぶら', meaning: { id: 'tangan kosong; tanpa membawa barang berat', en: 'hands-free; empty-handed' } },
      { term: '手頃', reading: 'てごろ', meaning: { id: 'terjangkau; pas di kantong', en: 'reasonable; affordable' } },
      { term: '随時', reading: 'ずいじ', meaning: { id: 'kapan saja selama jam buka', en: 'at any time' } },
      { term: '貴重品', reading: 'きちょうひん', meaning: { id: 'barang berharga', en: 'valuables' } },
      { term: '補償対象外', reading: 'ほしょうたいしょうがい', meaning: { id: 'di luar cakupan ganti rugi', en: 'excluded from compensation' } },
    ],
    grammarLinks: [
      {
        objectiveId: 'G059',
        pattern: '〜わりには',
        note: {
          id: 'Menunjukkan nilai lebih: dibanding tarif terjangkau, jangkauan layanannya luas.',
          en: 'Contrasts affordable pricing with unexpectedly wide service coverage.',
        },
      },
      {
        objectiveId: 'G041',
        pattern: '〜ことに（は）',
        note: {
          id: 'Menekankan rasa kagum bahwa 90% pengguna baru kembali memakainya.',
          en: 'Expresses surprise at the 90% repeat-customer rate.',
        },
      },
      {
        objectiveId: 'G099',
        pattern: '〜ほど（程度）',
        note: {
          id: 'Menunjukkan tingkat kepopuleran yang sangat tinggi (リピーターになるほど好評).',
          en: 'Illustrates the degree of popularity through the high repeat rate.',
        },
      },
      {
        objectiveId: 'G089',
        pattern: '〜次第で',
        note: {
          id: 'Menyatakan pilihan paket terbaik bergantung pada tujuan dan waktu serah.',
          en: 'States that the best plan depends on destination and drop-off time.',
        },
      },
      {
        objectiveId: 'G093',
        pattern: '〜可能性がある',
        note: {
          id: 'Memberitahukan kemungkinan keterlambatan karena cuaca atau macet.',
          en: 'Warns about the possibility of weather or traffic delays.',
        },
      },
      {
        objectiveId: 'G117',
        pattern: '〜とすれば / 〜としたら',
        note: {
          id: 'Mengandaikan kasus barang berharga dimasukkan ke koper dan akibat hukumnya.',
          en: 'Sets up the hypothetical case of packing valuables inside luggage.',
        },
      },
    ],
    questions: [
      {
        id: 'N3-R16-Q1',
        skill: 'info-search',
        prompt: 'マヤさんは午前[ごぜん]10時[じ]にさくら空港[くうこう]へ到着[とうちゃく]し、市内[しない]のホテルへ当日[とうじつ]中[ちゅう]に大型[おおがた]スーツケース（合計[ごうけい]170cm）を1個[こ]送[おく]りたいです。料金[りょうきん]はいくらですか。',
        promptTranslation: {
          id: 'Maya tiba di Bandara Sakura pukul 10:00 pagi dan ingin mengirim 1 koper besar (total 170 cm) ke hotel dalam kota di hari yang sama. Berapa biayanya?',
          en: 'Maya arrives at Sakura Airport at 10:00 AM and wants same-day city hotel delivery for one 170 cm suitcase. How much will it cost?',
        },
        options: [
          { id: 'a', text: '1,600円[えん]' },
          { id: 'b', text: '2,100円[えん]' },
          { id: 'c', text: '2,500円[えん]' },
          { id: 'd', text: '2,000円[えん]' },
        ],
        correctOptionId: 'd',
        evidenceSpanIds: ['l1', 'e_n1'],
        explanation: {
          id: 'Maya tiba pukul 10:00 (sebelum batas 11:30 Paket A = ¥1.600). Karena ukuran kopernya 170 cm (> 160 cm), catatan ※ pertama menambah biaya koper besar ¥400 sehingga totalnya ¥2.000.',
          en: 'Maya arrives at 10:00 (before Plan A’s 11:30 cutoff, ¥1,600). Her 170 cm suitcase exceeds 160 cm, adding ¥400 → ¥2,000.',
        },
        optionFeedback: {
          a: { id: 'Lupa catatan ※ pertama: koper 170 cm melebihi batas 160 cm sehingga kena tambahan ¥400.', en: 'Missed note 1: 170 cm exceeds 160 cm, adding ¥400.' },
          b: { id: '¥2.100 adalah tarif dasar Paket B (esok hari), bukan hari sama.', en: '¥2,100 is Plan B’s base fee for next-day delivery.' },
          c: { id: '¥2.500 adalah tarif Paket B ditambah biaya koper besar.', en: '¥2,500 would be Plan B + oversized surcharge.' },
          d: { id: 'Tepat! ¥1.600 (Paket A) + ¥400 (koper besar > 160 cm) = ¥2.000.', en: 'Correct! ¥1,600 + ¥400 oversized fee = ¥2,000.' },
        },
      },
      {
        id: 'N3-R16-Q2',
        skill: 'info-search',
        prompt: 'ケンジさんは午後[ごご]13時[じ]に空港[くうこう]に着[つ]きます。市内[しない]のホテルへ当日[とうじつ]中[ちゅう]に届[とど]けてほしいと思[おも]っていますが、このカウンターでできることはどれですか。',
        promptTranslation: {
          id: 'Kenji tiba di bandara pukul 13:00 dan berharap kopernya diantar ke hotel dalam kota di hari yang sama. Pilihan apa yang dapat ia gunakan di loket ini?',
          en: 'Kenji arrives at 1:00 PM hoping for same-day city hotel delivery. What can he do at this counter?',
        },
        options: [
          { id: 'a', text: 'Aプランを使[つか]って当日[とうじつ]18時[じ]までにホテルへ送[おく]る。' },
          { id: 'b', text: 'Aプランは締切[しめきり]後[ご]なので、Bプランで翌日[よくじつ]に送[おく]るか、Cプランで一時[いちじ]預[あず]かりを利用[りよう]する。' },
          { id: 'c', text: '追加[ついか]料金[りょうきん]400円[えん]を払[はら]えば、13時[じ]でもAプランで当日[とうじつ]配送[はいそう]してもらえる。' },
          { id: 'd', text: '13時[じ]は休憩[きゅうけい]時間[じかん]なので、カウンター自体[じたい]が閉[し]まっている。' },
        ],
        correctOptionId: 'b',
        evidenceSpanIds: ['l1', 'l2', 'l3'],
        explanation: {
          id: 'Batas serah Paket A adalah pukul 11:30 pagi, jadi pada pukul 13:00 sudah lewat. Kenji bisa memakai Paket B (batas 17:00 untuk esok hari) atau menitipkan sementara lewat Paket C.',
          en: 'Plan A closes at 11:30 AM, so 13:00 misses the cutoff. Kenji can use Plan B (17:00 cutoff for next day) or store his bag with Plan C.',
        },
        optionFeedback: {
          a: { id: 'Pukul 13:00 sudah melewati batas pukul 11:30 untuk Paket A.', en: '13:00 is past Plan A’s 11:30 AM cutoff.' },
          b: { id: 'Tepat! Hanya B (hingga 17:00) dan C (kapan saja) yang tersedia pada pukul 13:00.', en: 'Correct! Only Plans B and C remain available at 13:00.' },
          c: { id: 'Tambahan ¥400 adalah untuk ukuran koper > 160 cm, bukan perpanjangan batas waktu.', en: 'The ¥400 surcharge is for oversized bags, not late cutoffs.' },
          d: { id: 'Loket buka terus pukul 06:30–21:00 tanpa tutup istirahat.', en: 'The counter operates continuously from 06:30 to 21:00.' },
        },
      },
      {
        id: 'N3-R16-Q3',
        skill: 'match',
        prompt: 'このサービスの注意[ちゅうい]事項[じこう]について、正[ただ]しいものはどれですか。',
        promptTranslation: {
          id: 'Pernyataan manakah yang benar mengenai catatan perhatian layanan ini?',
          en: 'Which statement is correct regarding this service’s notices?',
        },
        options: [
          { id: 'a', text: '配送[はいそう]が完了[かんりょう]したら、登録[とうろく]メールへ知[し]らせが届[とど]く。' },
          { id: 'b', text: 'ノートパソコンはスーツケースに入[い]れたまま預[あず]けても補償[ほしょう]される。' },
          { id: 'c', text: 'どんな天気[てんき]でも必[かなら]ず時間[じかん]どおりに到着[とうちゃく]する。' },
          { id: 'd', text: 'Cプランの荷物[にもつ]は深夜[しんや]23時[じ]まで引[ひ]き取[と]れる。' },
        ],
        correctOptionId: 'a',
        evidenceSpanIds: ['e_n2', 'e_n3'],
        explanation: {
          id: 'Catatan ※ kedua menyatakan notifikasi akan langsung dikirim ke email terdaftar segera setelah pengiriman selesai.',
          en: 'Note 2 confirms an email notification is sent as soon as delivery finishes.',
        },
        optionFeedback: {
          a: { id: 'Tepat! 「配送が完了次第、登録メールへ通知をお送りします」.', en: 'Correct! Directly matches note 2.' },
          b: { id: 'Laptop termasuk barang berharga yang tidak boleh dititipkan dan di luar cakupan ganti rugi.', en: 'Laptops are valuables that cannot be accepted and are excluded from compensation.' },
          c: { id: 'Catatan ※ kedua memperingatkan adanya kemungkinan keterlambatan karena cuaca buruk/macet.', en: 'Note 2 warns that bad weather or traffic may cause delays.' },
          d: { id: 'Batas pengambilan Paket C adalah pukul 21:00, bukan 23:00.', en: 'Plan C pickup ends at 21:00, not 23:00.' },
        },
      },
    ],
  },
];
