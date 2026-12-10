// U16: Komunikasi Bisnis, Keigo Lanjut & Permintaan (V0901-V0960, K251-K270)
export const vocab = {
  V0901: [
    [['丁寧語[ていねいご]を使[つか]う', 'menggunakan bahasa sopan standar', 'to use polite language'], ['尊敬語[そんけいご]と丁寧語[ていねいご]', 'bahasa hormat dan bahasa sopan', 'honorific and polite language']],
    [
      ['Pelatihan', 'Training', '新入[しんにゅう]社員[しゃいん]研修[けんしゅう]で、丁寧語[ていねいご]と謙譲語[けんじょうご]の違[ちが]いを学[まな]びました。', 'Dalam pelatihan karyawan baru, saya mempelajari perbedaan bahasa sopan standar dan bahasa merendah.', 'In new-hire training, I learned the difference between polite and humble language.'],
      ['Etika', 'Etiquette', '初対面[しょたいめん]の相手[あいて]には、まず丁寧語[ていねいご]で落[お]ち着[つ]いて話[はな]すのが基本[きほん]です。', 'Kepada orang yang baru pertama kali ditemui, berbicara tenang dengan bahasa sopan adalah dasarnya.', 'With someone you\'ve just met, speaking calmly in polite language is the baseline.'],
    ],
    ['「です」「ます」を文末[ぶんまつ]につける表現[ひょうげん]を（　）と呼[よ]びます。'],
    { nuance: [['敬語[けいご]', 'けいご', '敬語 adalah payung besar bahasa hormat (terdiri dari 尊敬語, 謙譲語, dan 丁寧語); 丁寧語 khusus bentuk sopan です・ます・お/ご.', '敬語 is the umbrella for all honorifics; 丁寧語 specifically refers to desu/masu polite speech.']] },
  ],
  V0902: [
    [['皆様[みなさま]にお伝[つた]えする', 'menyampaikan kepada hadirin sekalian', 'to inform everyone'], ['会場[かいじょう]の皆様[みなさま]', 'hadirin sekalian di aula', 'everyone in the venue']],
    [
      ['Pidato', 'Speech', '本日[ほんじつ]はお忙[いそが]しい中[なか]、お集[あつ]まりいただき皆様[みなさま]に厚[あつ]く御礼[おんれい]申[もう]し上[あ]げます。', 'Saya mengucapkan terima kasih sebesar-besarnya kepada hadirin sekalian yang berkenan hadir di tengah kesibukan.', 'Thank you very much to everyone for gathering here today despite your busy schedules.'],
      ['Pengumuman', 'Announcement', '関係[かんけい]各社[かくしゃ]の皆様[みなさま]へ、来月[らいげつ]の展示会[てんじかい]のご案内[あんない]をお送[おく]りします。', 'Kepada seluruh rekan perusahaan terkait, kami kirimkan undangan pameran bulan depan.', 'To all partners at related companies, we are sending details of next month\'s exhibition.'],
    ],
    ['ご来場[らいじょう]の（　）、まもなく開演[かいえん]いたしますのでお席[せき]にお着[つ]きください。'],
    { reg: 'polite', nuance: [['皆[みな]さん', 'みなさん', '皆さん adalah bentuk sopan umum; 皆様 lebih tinggi derajat kesopanannya untuk klien, tamu, atau audiens resmi.', '皆さん is standard polite; 皆様 is elevated polite language for clients, guests, and audiences.']] },
  ],
  V0903: [
    [['弊社[へいしゃ]の製品[せいひん]', 'produk perusahaan kami (merendah)', 'our company\'s product'], ['弊社[へいしゃ]担当[たんとう]', 'penanggung jawab dari perusahaan kami', 'our company representative']],
    [
      ['Email Bisnis', 'Business Email', '平素[へいそ]より弊社[へいしゃ]のサービスをご愛顧[あいこ]いただき、誠[まこと]にありがとうございます。', 'Terima kasih sebesar-besarnya atas dukungan Anda terhadap layanan perusahaan kami selama ini.', 'Thank you very much for your continued patronage of our company\'s services.'],
      ['Presentasi', 'Presentation', 'こちらが弊社[へいしゃ]で新[あら]たに開発[かいはつ]したクラウド管理[かんり]システムでございます。', 'Ini adalah sistem manajemen cloud yang baru dikembangkan oleh perusahaan kami.', 'This is the cloud management system newly developed by our company.'],
    ],
    ['（　）では来月[らいげつ]より、東京[とうきょう]本社[ほんしゃ]を新[しん]ビルへ移転[いてん]いたします。'],
    { reg: 'formal', trap: ['弊社の皆様へ', '貴社の皆様へ', '弊社 berarti "perusahaan kami" (merendah), JANGAN dipakai untuk menyebut perusahaan lawan bicara (pakai 貴社/御社).', '弊社 means "our company" (humble); never use it for the listener\'s company (use 貴社/御社).'] },
  ],
  V0904: [
    [['貴社[きしゃ]の益々[ますます]のご発展[はってん]', 'kemajuan perusahaan Anda (surat resmi)', 'your company\'s continued prosperity'], ['貴社[きしゃ]を志望[しぼう]する', 'melamar ke perusahaan Anda (tertulis)', 'to apply to your company (written)']],
    [
      ['Surat Lamaran', 'Cover Letter', '貴社[きしゃ]の環境[かんきょう]への取[と]り組[く]みに深[ふか]く共感[きょうかん]し、応募[おうぼ]いたしました。', 'Saya sangat sejalan dengan inisiatif lingkungan perusahaan Anda dan mengajukan lamaran ini.', 'Deeply resonating with your company\'s environmental initiatives, I am applying for this role.'],
      ['Email Bisnis', 'Business Email', '貴社[きしゃ]よりご依頼[いらい]いただいた見積書[みつもりしょ]を添付[てんぷ]いたします。', 'Bersama ini saya lampirkan surat penawaran yang diminta oleh perusahaan Anda.', 'Please find attached the quotation requested by your company.'],
    ],
    ['メールや履歴書[りれきしょ]などの書面[しょめん]では、相手[あいて]の会社[かいしゃ]を（　）と書[か]きます。'],
    { reg: 'formal', nuance: [['御社[おんしゃ]', 'おんしゃ', '貴社 dipakai dalam bahasa TULISAN (email, CV, surat); 御社 dipakai dalam bahasa LISAN (wawancara, rapat, telepon).', '貴社 is for written communication (emails, résumés); 御社 is for spoken conversation (interviews, calls).']] },
  ],
  V0905: [
    [['御社[おんしゃ]の事業[じぎょう]', 'bisnis perusahaan Anda (lisan)', 'your company\'s business'], ['御社[おんしゃ]に貢献[こうけん]する', 'berkontribusi bagi perusahaan Anda', 'to contribute to your company']],
    [
      ['Wawancara', 'Interview', 'これまで培[つちか]った語学力[ごがくりょく]を生[い]かして、御社[おんしゃ]の海外[かいがい]展開[てんかい]に貢献[こうけん]したいです。', 'Saya ingin memanfaatkan kemampuan bahasa saya untuk berkontribusi pada ekspansi luar negeri perusahaan Anda.', 'Using the language skills I have built, I hope to contribute to your company\'s overseas expansion.'],
      ['Rapat', 'Meeting', '御社[おんしゃ]のご提案[ていあん]を社[しゃ]内[ない]で検討[けんとう]しましたところ、ぜひ前向[まえむ]きに進[すす]めたいとの結論[けつろん]になりました。', 'Setelah kami mengkaji usulan perusahaan Anda di internal, kami menyimpulkan ingin melanjutkannya secara positif.', 'After reviewing your company\'s proposal internally, we decided we would like to move forward.'],
    ],
    ['面接[めんせつ]で「（　）に入社[にゅうしゃ]したら、企画[きかく]部[ぶ]で働[はたら]きたいです」と答[こた]えました。'],
    { reg: 'polite', trap: ['メールに「御社」と書く', 'メールに「貴社」と書く', '御社 hanya untuk percakapan lisan (karena bunyi きしゃ bisa rancu dengan 記者/汽車); di email selalu tulis 貴社.', '御社 is for spoken speech; in written emails and letters, always write 貴社 instead.'] },
  ],
  V0906: [
    [['お名前[なまえ]を伺[うかが]う', 'menanyakan nama Anda (sopan)', 'to ask for your name'], ['お名前[なまえ]をご記入[きにゅう]ください', 'mohon tuliskan nama Anda', 'please write your name']],
    [
      ['Resepsionis', 'Reception', '恐[おそ]れ入[い]りますが、ご予約[よやく]のお名前[なまえ]をフルネームでお伺[うかが]いできますか。', 'Mohon maaf, bolehkah saya menanyakan nama lengkap untuk reservasi Anda?', 'Excuse me, may I ask for the full name under which your reservation was made?'],
      ['Telepon', 'Phone', 'お名前[なまえ]とご所属[しょぞく]をもう一度[いちど]お聞[き]かせ願[ねが]えますでしょうか。', 'Bolehkah Anda menyebutkan nama dan instansi Anda sekali lagi?', 'Could you please tell me your name and affiliation once more?'],
    ],
    ['受付[うけつけ]シートに、会社名[かいしゃめい]と（　）をご記入[きにゅう]ください。'],
    { reg: 'polite' },
  ],
  V0907: [
    [['お電話[でんわ]を差[さ]し上[あ]げる', 'menelepon Anda (merendah)', 'to give you a call'], ['お電話[でんわ]ありがとうございます', 'terima kasih atas telepon Anda', 'thank you for calling']],
    [
      ['Resepsionis', 'Reception', 'お電話[でんわ]ありがとうございます。さくら商事[しょうじ]営業部[えいぎょうぶ]でございます。', 'Terima kasih telah menelepon. Ini Departemen Penjualan Sakura Shoji.', 'Thank you for calling. This is the Sales Department of Sakura Trading.'],
      ['Pesan', 'Message', '先[さき]ほど佐藤[さとう]様[さま]からお電話[でんわ]がございましたので、折[お]り返[かえ]しご連絡[れんらく]ください。', 'Tadi ada telepon dari Bapak/Ibu Sato, jadi mohon hubungi kembali.', 'Mr./Ms. Sato called earlier, so please return their call.'],
    ],
    ['詳細[しょうさい]が決[き]まり次第[しだい]、私[わたくし]から改[あらた]めて（　）いたします。'],
    { reg: 'polite' },
  ],
  V0908: [
    [['お時間[じかん]をいただく', 'meminta waktu Anda (sopan)', 'to take some of your time'], ['お時間[じかん]のあるときに', 'saat Anda memiliki waktu luang', 'whenever you have time']],
    [
      ['Rapat', 'Meeting', 'お忙[いそが]しいところ貴重[きちょう]なお時間[じかん]をいただき、ありがとうございます。', 'Terima kasih telah meluangkan waktu Anda yang berharga di tengah kesibukan.', 'Thank you for giving us your valuable time despite your busy schedule.'],
      ['Email', 'Email', '来週[らいしゅう]の火曜日[かようび]に三十分[さんじゅっぷん]ほどお時間[じかん]を頂戴[ちょうだい]できますでしょうか。', 'Apakah Anda berkenan meluangkan waktu sekitar tiga puluh menit pada hari Selasa depan?', 'Could you spare about thirty minutes next Tuesday?'],
    ],
    ['ご説明[せつめい]に十分[じゅっぷん]ほど（　）をちょうだいしてもよろしいでしょうか。'],
    { reg: 'polite' },
  ],
  V0909: [
    [['お荷物[にもつ]をお預[あず]かりする', 'menitipkan/membawakan barang Anda', 'to look after your luggage'], ['お荷物[にもつ]をお持[も]ちする', 'membawakan barang bawaan Anda', 'to carry your bags']],
    [
      ['Hotel', 'Hotel', 'チェックイン前[まえ]でも、フロントにてお荷物[にもつ]をお預[あず]かりいたします。', 'Bahkan sebelum check-in, kami dapat menitipkan barang bawaan Anda di resepsionis.', 'Even before check-in, we will gladly hold your luggage at the front desk.'],
      ['Kereta', 'Train', '網棚[あみだな]のお荷物[にもつ]をお忘[わす]れにならないよう、ご注意[ちゅうい]ください。', 'Harap berhati-hati agar barang bawaan Anda di rak atas tidak tertinggal.', 'Please be careful not to leave your belongings behind on the overhead rack.'],
    ],
    ['重[おも]そうなお鞄[かばん]ですね。よろしければ（　）をお持[も]ちしましょうか。'],
    { reg: 'polite' },
  ],
  V0910: [
    [['お会計[かいけい]をお願[ねが]いする', 'meminta tagihan / pembayaran', 'to ask for the check'], ['テーブルでお会計[かいけい]', 'pembayaran di meja', 'payment at the table']],
    [
      ['Restoran', 'Restaurant', 'すみません、食事[しょくじ]が終[お]わりましたのでお会計[かいけい]をお願[ねが]いします。', 'Permisi, kami sudah selesai makan, minta tagihannya ya.', 'Excuse me, we\'ve finished our meal—could we have the check, please?'],
      ['Kasir', 'Cashier', 'お会計[かいけい]は出口[でぐち]の横[よこ]にあるレジにて承[うけたまわ]っております。', 'Pembayaran kami layani di meja kasir di sebelah pintu keluar.', 'We take payment at the register beside the exit.'],
    ],
    ['クレジットカードや電子[でんし]マネーでも（　）いただけます。'],
    { reg: 'polite' },
  ],
  V0911: [
    [['メールの件名[けんめい]', 'subjek email', 'email subject line'], ['件名[けんめい]を分[わ]かりやすくする', 'membuat subjek email mudah dipahami', 'to make the subject line clear']],
    [
      ['Email Bisnis', 'Business Email', '相手[あいて]が一目[ひとめ]で用件[ようけん]を把握[はあく]できるよう、件名[けんめい]は簡潔[かんけつ]に書[か]きます。', 'Agar penerima langsung memahami maksudnya sekilas, tulislah subjek email secara ringkas.', 'Write the subject line concisely so the recipient grasps the topic at a glance.'],
      ['Kantor', 'Office', '緊急[きんきゅう]の連絡[れんらく]なので、件名[けんめい]の先頭[せんとう]に【至急[しきゅう]】と入[い]れて送[おく]りました。', 'Karena ini kabar mendesak, saya menambahkan [Urgent] di awal subjek email lalu mengirimnya.', 'Since it was an urgent notice, I put [Urgent] at the front of the subject line before sending.'],
    ],
    ['（　）が空欄[くうらん]のままメールを送[おく]ると、迷惑[めいわく]メールと間違[まちが]われることがあります。'],
  ],
  V0912: [
    [['お手数[てすう]をおかけする', 'merepotkan Anda (sopan)', 'to put you to trouble'], ['お手数[てすう]ですが', 'maaf merepotkan, namun...', 'sorry to trouble you, but...']],
    [
      ['Email Bisnis', 'Business Email', 'お手数[てすう]をおかけしますが、今週末[こんしゅうまつ]までにご確認[かくにん]いただけますでしょうか。', 'Mohon maaf merepotkan Anda, dapatkah Anda memeriksanya paling lambat akhir pekan ini?', 'Sorry to trouble you, but could you please check this by the end of the week?'],
      ['Layanan', 'Service', '書類[しょるい]に一部[いちぶ]不備[ふび]がございましたので、お手数[てすう]ですが再[さい]提出[ていしゅつ]をお願[ねが]いいたします。', 'Terdapat sedikit kekurangan pada dokumen, jadi maaf merepotkan, mohon kirim ulang.', 'There was a minor omission in the form; sorry for the trouble, please resubmit it.'],
    ],
    ['（　）ですが、届[とど]きましたら一言[ひとこと]ご返信[へんしん]いただけますと幸[さいわ]いです。'],
    { reg: 'polite', trap: ['お手数をしてすみません', 'お手数をおかけして申し訳ありません', 'お手数 selalu berpasangan dengan かける / おかけする (memberi kerepotan), bukan する.', 'お手数 pairs with かける / おかけする ("to cause trouble"), never する.'] },
  ],
  V0913: [
    [['不在[ふざい]連絡[れんらく]票[ひょう]', 'slip pemberitahuan paket saat tidak di rumah', 'missed-delivery notice'], ['席[せき]を不在[ふざい]にする', 'sedang tidak di meja', 'to be away from one\'s desk']],
    [
      ['Telepon', 'Phone', '申[もう]し訳[わけ]ございません、担当[たんとう]の田中[たなか]はただいま出張[しゅっちょう]で不在[ふざい]にしております。', 'Mohon maaf, penanggung jawab kami Tanaka saat ini sedang dinas luar sehingga tidak di tempat.', 'I\'m very sorry, but Tanaka is currently away on a business trip.'],
      ['Kurir', 'Delivery', '郵便[ゆうびん]受[う]けに不在[ふざい]連絡[れんらく]票[ひょう]が入[はい]っていたので、スマホから再[さい]配達[はいたつ]を頼[たの]みました。', 'Ada slip paket gagal kirim di kotak pos, jadi saya minta pengantaran ulang lewat ponsel.', 'There was a missed-delivery slip in the mailbox, so I scheduled redelivery on my phone.'],
    ],
    ['部長[ぶちょう]は午後[ごご]から外出[がいしゅつ]しており、本日[ほんじつ]は終日[しゅうじつ]（　）でございます。'],
  ],
  V0914: [
    [['取引先[とりひきさき]を訪問[ほうもん]する', 'mengunjungi klien/mitra bisnis', 'to visit a client company'], ['重要[じゅうよう]な取引先[とりひきさき]', 'mitra bisnis penting', 'key business partner']],
    [
      ['Kantor', 'Office', '午後[ごご]は新製品[しんせいひん]のサンプルを持[も]って、取引先[とりひきさき]へプレゼンに行[い]きます。', 'Siang nanti saya akan membawa sampel produk baru untuk presentasi ke klien.', 'This afternoon I\'m taking new product samples to give a presentation to a client.'],
      ['Etika', 'Etiquette', '取引先[とりひきさき]との信頼[しんらい]関係[かんけい]を築[きず]くには、納期[のうき]を守[まも]ることが何[なに]より大切[たいせつ]です。', 'Untuk membangun kepercayaan dengan mitra bisnis, menepati tenggat adalah yang terpenting.', 'To build trust with business partners, meeting deadlines matters above all.'],
    ],
    ['年末[ねんまつ]の挨拶[あいさつ]回[まわ]りで、一週間[いっしゅうかん]かけて主[おも]な（　）を訪問[ほうもん]しました。'],
  ],
  V0915: [
    [['目上[めうえ]の人[ひと]', 'atasan / orang yang lebih tua', 'one\'s superior / elder'], ['目上[めうえ]に対[たい]する礼儀[れいぎ]', 'tata krama terhadap atasan/senior', 'etiquette toward superiors']],
    [
      ['Etika', 'Etiquette', '日本[にほん]のビジネスでは、目上[めうえ]の方[かた]に「ご苦労様[くろうさま]」と言[い]うのは失礼[しつれい]にあたります。', 'Dalam bisnis Jepang, mengucapkan "gokurosama" kepada atasan dianggap tidak sopan.', 'In Japanese business, saying "gokurosama" to a superior is considered impolite.'],
      ['Budaya', 'Culture', '目上[めうえ]の人[ひと]と名刺[めいし]を交換[こうかん]するときは、相手[あいて]より低[ひく]い位置[いち]で差[さ]し出[だ]します。', 'Saat bertukar kartu nama dengan senior/atasan, serahkan pada posisi lebih rendah dari mereka.', 'When exchanging business cards with a superior, hold yours lower than theirs.'],
    ],
    ['上司[じょうし]や先輩[せんぱい]など（　）の人[ひと]には、自然[しぜん]に敬語[けいご]を使[つか]えるようにしたいです。'],
  ],
  V0916: [
    [['目下[めした]の人[ひと]', 'bawahan / yang lebih muda', 'junior / subordinate'], ['目下[めした]にも丁寧[ていねい]に接[せっ]する', 'bersikap sopan pula kepada bawahan', 'to treat juniors politely too']],
    [
      ['Kepemimpinan', 'Leadership', 'あの課長[かちょう]は目下[めした]の社員[しゃいん]の意見[いけん]にも真剣[しんけん]に耳[みみ]を傾[かたむ]けてくれます。', 'Kepala bagian itu mendengarkan pendapat karyawan junior sekalipun dengan sungguh-sungguh.', 'That section chief listens earnestly even to the opinions of junior staff.'],
      ['Bahasa', 'Language', '「感心[かんしん]する」や「ご苦労様[くろうさま]」は基本的[きほんてき]に目下[めした]に向[む]けて使[つか]う表現[ひょうげん]です。', 'Ungkapan seperti "kanshin suru" dan "gokurosama" pada dasarnya dipakai untuk bawahan/junior.', 'Expressions like "kanshin suru" and "gokurosama" are fundamentally used toward juniors.'],
    ],
    ['自分[じぶん]より年下[としした]や立場[たちば]が下[した]の相手[あいて]を（　）と言[い]います。'],
  ],
  V0917: [
    [['敬意[けいい]を表[あらわ]す', 'menunjukkan rasa hormat mendalam', 'to express deep respect'], ['敬意[けいい]を払[はら]う', 'memberikan penghormatan', 'to pay respect']],
    [
      ['Budaya', 'Culture', '長年[ながねん]地域[ちいき]に貢献[こうけん]してきた方々[かたがた]に、心[こころ]から敬意[けいい]を表[あらわ]します。', 'Saya menyampaikan rasa hormat tulus kepada mereka yang telah lama berkontribusi bagi masyarakat.', 'I express heartfelt respect to those who have contributed to the community for years.'],
      ['Kerja', 'Work', '相手[あいて]の専門[せんもん]知識[ちしき]に敬意[けいい]を払[はら]いながら、丁寧[ていねい]に議論[ぎろん]を進[すす]めました。', 'Sambil menghormati keahlian lawan bicara, kami melanjutkan diskusi dengan santun.', 'We proceeded politely with the discussion while paying respect to the other party\'s expertise.'],
    ],
    ['敬語[けいご]は単[たん]なるルールではなく、相手[あいて]への（　）を言葉[ことば]で表[あらわ]したものです。'],
    { reg: 'formal' },
  ],
  V0918: [
    [['お知恵[ちえ]を拝借[はいしゃく]する', 'meminta saran/kebijaksanaan Anda', 'to borrow your wisdom / advice'], ['資料[しりょう]を拝借[はいしゃく]する', 'meminjam dokumen Anda (merendah)', 'to borrow your materials (humble)']],
    [
      ['Bisnis', 'Business', '企画[きかく]の方向性[ほうこうせい]について、ぜひ部長[ぶちょう]のお知恵[ちえ]を拝借[はいしゃく]したいのですが。', 'Mengenai arah proyek ini, saya sangat ingin memohon masukan dan kebijaksanaan Bapak Kepala Bagian.', 'Regarding the direction of the project, I would love to borrow your wisdom, Manager.'],
      ['Kantor', 'Office', '先日[せんじつ]拝借[はいしゃく]いたしました参考[さんこう]資料[しりょう]を、本日[ほんじつ]お返[かえ]しに参[まい]りました。', 'Hari ini saya datang untuk mengembalikan dokumen referensi yang saya pinjam beberapa hari lalu.', 'I have come today to return the reference materials I borrowed from you the other day.'],
    ],
    ['恐[おそ]れ入[い]りますが、少々[しょうしょう]ペンを（　）してもよろしいでしょうか。'],
    { reg: 'formal', nuance: [['借[か]りる', 'かりる', '拝借する adalah bentuk merendah (謙譲語) sangat formal dari 借りる, cocok untuk klien/atasan atau ungkapan 知恵を拝借する.', '拝借する is the formal humble equivalent of 借りる, used with superiors or in set phrases like 知恵を拝借する.']] },
  ],
  V0919: [
    [['ご了承[りょうしょう]ください', 'mohon pengertian/pemaklumannya', 'please understand / accept this'], ['事前[じぜん]に了承[りょうしょう]を得[え]る', 'mendapat persetujuan sebelumnya', 'to obtain approval in advance']],
    [
      ['Pemberitahuan', 'Notice', 'システムメンテナンスのため深夜[しんや]はサービスを停止[ていし]いたします。あらかじめご了承[りょうしょう]ください。', 'Layanan dihentikan tengah malam untuk pemeliharaan sistem. Mohon pemaklumannya terlebih dahulu.', 'Service will pause overnight for system maintenance. Thank you in advance for your understanding.'],
      ['Bisnis', 'Business', '納期[のうき]を二日[ふつか]延[の]ばすことについて、取引先[とりひきさき]の了承[りょうしょう]を得[え]ました。', 'Kami telah memperoleh persetujuan klien terkait perpanjangan tenggat selama dua hari.', 'We obtained the client\'s consent to extend the deadline by two days.'],
    ],
    ['天候[てんこう]により予定[よてい]が変更[へんこう]になる場合[ばあい]がございますので、何卒[なにとぞ]ご（　）願[ねが]います。'],
    { reg: 'formal', trap: ['お客様に「了承しました」と返事する', 'お客様に「承知いたしました」と返事する', '了承する cenderung bernuansa "mengizinkan/memaklumi" dari pihak setara/atas; saat menerima perintah atasan/klien gunakan 承知いたしました.', '了承 implies granting consent from an equal/higher position; when accepting a client\'s or boss\'s request, say 承知いたしました.'] },
  ],
  V0920: [
    [['温[あたた]かく歓迎[かんげい]する', 'menyambut dengan hangat', 'to welcome warmly'], ['歓迎会[かんげいかい]を開[ひら]く', 'mengadakan pesta penyambutan', 'to hold a welcome party']],
    [
      ['Kantor', 'Office', '来週[らいしゅう]の金曜日[きんようび]に、新[あたら]しく配属[はいぞく]されたメンバーの歓迎会[かんげいかい]を開[ひら]きます。', 'Jumat depan kami akan mengadakan pesta penyambutan untuk anggota yang baru ditempatkan.', 'Next Friday we\'re holding a welcome party for the newly assigned team members.'],
      ['Rekrutmen', 'Hiring', '未経験[みけいけん]の方[かた]でもやる気[き]があれば大[だい]歓迎[かんげい]です。', 'Pelamar tanpa pengalaman pun sangat kami sambut asalkan memiliki semangat.', 'Even applicants without experience are warmly welcomed if they are motivated.'],
    ],
    ['海外[かいがい]からの視察団[しさつだん]を、社員[しゃいん]一同[いちどう]笑顔[えがお]で（　）しました。'],
  ],
  V0921: [
    [['丁寧[ていねい]な接客[せっきゃく]', 'pelayanan pelanggan yang ramah/sopan', 'courteous customer service'], ['接客[せっきゃく]マナー', 'etika pelayanan pelanggan', 'customer service manners']],
    [
      ['Hotel', 'Hotel', 'あの旅館[りょかん]は料理[りょうり]だけでなく、スタッフの細[こま]やかな接客[せっきゃく]も高[たか]く評価[ひょうか]されています。', 'Penginapan tradisional itu dinilai tinggi bukan hanya soal masakannya, tapi juga pelayanan staf yang penuh perhatian.', 'That ryokan is praised not just for its food, but also for its attentive customer service.'],
      ['Paruh Waktu', 'Part-Time Job', '飲食店[いんしょくてん]でのアルバイトを通[つう]じて、接客[せっきゃく]の基本[きほん]と敬語[けいご]が身[み]につきました。', 'Lewat kerja paruh waktu di restoran, saya menguasai dasar pelayanan pelanggan dan keigo.', 'Through my restaurant part-time job, I picked up customer service basics and keigo.'],
    ],
    ['お客様[きゃくさま]の目[め]を見[み]て明[あか]るく挨拶[あいさつ]することが、よい（　）の第一歩[だいいっぽ]です。'],
  ],
  V0922: [
    [['電話[でんわ]応対[おうたい]', 'penanganan telepon bisnis', 'handling telephone calls'], ['クレームに応対[おうたい]する', 'menangani keluhan pelanggan', 'to handle a customer complaint']],
    [
      ['Kantor', 'Office', '受付[うけつけ]では来客[らいきゃく]の応対[おうたい]をしながら、代表[だいひょう]電話[でんわ]も取[と]っています。', 'Di bagian resepsionis, selain melayani tamu yang datang, mereka juga menerima telepon kantor.', 'At reception, staff handle incoming visitors while also answering the main phone line.'],
      ['Pelatihan', 'Training', '落ち着[おちつ]いた声[こえ]のトーンで丁寧[ていねい]に電話[でんわ]応対[おうたい]する練習[れんしゅう]をしました。', 'Kami berlatih menangani telepon dengan nada suara tenang dan bahasa sopan.', 'We practiced handling phone calls politely in a calm tone of voice.'],
    ],
    ['お客様[きゃくさま]からのお問[と]い合[あ]わせに迅速[じんそく]かつ誠実[せいじつ]に（　）しています。'],
    { nuance: [['対応[たいおう]', 'たいおう', '応対 khusus menghadapi orang/tamu/telepon secara langsung; 対応 lebih luas (menangani masalah, sistem, perangkat, maupun pelanggan).', '応対 is specifically dealing face-to-face or by phone with guests/callers; 対応 covers systems, issues, and people.']] },
  ],
  V0923: [
    [['ご連絡[れんらく]いただく', 'menerima kabar dari Anda', 'to hear from you'], ['ご連絡[れんらく]申[もう]し上[あ]げる', 'menghubungi Anda (sangat formal)', 'to contact you (very formal)']],
    [
      ['Email Bisnis', 'Business Email', 'ご不明[ふめい]な点[てん]がございましたら、いつでも担当者[たんとうしゃ]までご連絡[れんらく]ください。', 'Apabila ada hal yang kurang jelas, silakan hubungi penanggung jawab kami kapan saja.', 'If anything is unclear, please feel free to contact our representative anytime.'],
      ['Janji Temu', 'Appointment', '急[きゅう]な予定[よてい]変更[へんこう]で直前[ちょくぜん]のご連絡[れんらく]となり、大変[たいへん]申[もう]し訳[わけ]ございません。', 'Mohon maaf sebesar-besarnya baru mengabari di saat-saat terakhir karena perubahan jadwal mendadak.', 'I sincerely apologize for contacting you at the last minute due to a sudden schedule change.'],
    ],
    ['日程[にってい]が確定[かくてい]いたしましたら、メールにて（　）差[さ]し上[あ]げます。'],
    { reg: 'polite' },
  ],
  V0924: [
    [['ご協力[きょうりょく]に感謝[かんしゃ]する', 'berterima kasih atas kerja sama Anda', 'to thank you for your cooperation'], ['ご協力[きょうりょく]をお願[ねが]いする', 'memohon kerja sama Anda', 'to ask for your cooperation']],
    [
      ['Pengumuman', 'Announcement', '館内[かんない]の節電[せつでん]とごみ分別[ぶんべつ]に、皆様[みなさま]のご協力[きょうりょく]をお願[ねが]いいたします。', 'Kami memohon kerja sama Anda sekalian untuk penghematan listrik dan pemilahan sampah di dalam gedung.', 'We ask for everyone\'s cooperation in saving electricity and sorting trash inside the building.'],
      ['Proyek', 'Project', '関係[かんけい]部署[ぶしょ]のご協力[きょうりょく]のおかげで、無事[ぶじ]にイベントを成功[せいこう]させることができました。', 'Berkat kerja sama departemen terkait, kami berhasil menyukseskan acara ini.', 'Thanks to the cooperation of related departments, we successfully pulled off the event.'],
    ],
    ['アンケート調査[ちょうさ]への温[あたた]かい（　）をいただき、誠[まこと]にありがとうございました。'],
    { reg: 'polite' },
  ],
  V0925: [
    [['お返事[へんじ]をいただく', 'menerima balasan Anda', 'to receive your reply'], ['お返事[へんじ]をお待[ま]ちしております', 'kami menantikan balasan Anda', 'we look forward to your reply']],
    [
      ['Email Bisnis', 'Business Email', 'お忙[いそが]しいところ恐縮[きょうしゅく]ですが、今週[こんしゅう]中[ちゅう]にお返事[へんじ]をいただけますと助[たす]かります。', 'Mohon maaf mengganggu di tengah kesibukan, kami sangat terbantu jika Anda bisa membalas pekan ini.', 'Sorry to impose while you\'re busy, but we\'d appreciate your reply sometime this week.'],
      ['Permintaan Maaf', 'Apology', '確認[かくにん]に時間[じかん]がかかり、お返事[へんじ]が遅[おく]くなりましたことをお詫[わ]び申[もう]し上[あ]げます。', 'Saya memohon maaf karena balasan saya terlambat akibat proses pengecekan yang memakan waktu.', 'I apologize for the delay in replying while we took time to confirm the details.'],
    ],
    ['ご出欠[しゅっけつ]の（　）は、来月[らいげつ]十日[とおか]までにフォームからお送[おく]りください。'],
    { reg: 'polite' },
  ],
  V0926: [
    [['謙遜[けんそん]する', 'bersikap rendah hati', 'to be modest / humble'], ['謙遜[けんそん]の表現[ひょうげん]', 'ungkapan merendah', 'modest expression']],
    [
      ['Budaya', 'Culture', '日本[にほん]では褒[ほ]められたとき、「いえいえ、まだまだです」と謙遜[けんそん]するのが一般的[いっぱんてき]です。', 'Di Jepang, saat dipuji, lazim untuk merendah dengan berkata "Ah tidak, saya masih kurang".', 'In Japan, when praised, it is common to respond modestly with "Not at all, I still have much to learn."'],
      ['Etika', 'Etiquette', '謙遜[けんそん]しすぎるとかえって自信[じしん]がないように見[み]えるので、素直[すなお]に感謝[かんしゃ]を伝[つた]えることも大切[たいせつ]です。', 'Terlalu merendah justru terkesan kurang percaya diri, jadi penting juga menerima pujian dengan tulus.', 'Being overly modest can look like a lack of confidence, so accepting praise graciously matters too.'],
    ],
    ['彼[かれ]は営業[えいぎょう]成績[せいせき]一位[いちい]なのに、「運[うん]がよかっただけです」と（　）していました。'],
  ],
  V0927: [
    [['ファイルを添付[てんぷ]する', 'melampirkan berkas', 'to attach a file'], ['添付[てんぷ]資料[しりょう]', 'dokumen lampiran', 'attached document']],
    [
      ['Email Bisnis', 'Business Email', '昨日[きのう]の会議[かいぎ]の議事録[ぎじろく]をPDFで添付[てんぷ]いたしましたので、ご査収[さしゅう]ください。', 'Notulen rapat kemarin telah saya lampirkan dalam format PDF, silakan diperiksa.', 'I have attached yesterday\'s meeting minutes as a PDF for your review.'],
      ['Kesalahan Umum', 'Common Mistake', '送信[そうしん]ボタンを押[お]す前[まえ]に、ファイルの添付[てんぷ]忘[わす]れがないか必[かなら]ず確認[かくにん]しましょう。', 'Sebelum menekan tombol kirim, pastikan selalu tidak lupa melampirkan berkas.', 'Before hitting send, always double-check that you haven\'t forgotten the file attachment.'],
    ],
    ['詳細[しょうさい]につきましては、（　）のパンフレットをご覧[らん]くださいませ。'],
  ],
  V0928: [
    [['契約書[けいやくしょ]に署名[しょめい]する', 'menandatangani surat kontrak', 'to sign a contract'], ['メールの署名[しょめい]', 'signature (identitas) di akhir email', 'email signature']],
    [
      ['Kontrak', 'Contract', '内容[ないよう]を最後[さいご]までご確認[かくにん]のうえ、こちらに自筆[じひつ]でご署名[しょめい]をお願[ねが]いいたします。', 'Setelah memeriksa isinya hingga akhir, mohon bubuhkan tanda tangan tulisan tangan Anda di sini.', 'After reviewing the entire agreement, please sign by hand here.'],
      ['Email Bisnis', 'Business Email', 'ビジネスメールの末尾[まつび]には、氏名[しめい]や連絡先[れんらくさき]を記[しる]した署名[しょめい]を自動[じどう]挿入[そうにゅう]します。', 'Di bagian akhir email bisnis, disisipkan signature berisi nama dan kontak secara otomatis.', 'At the bottom of business emails, a signature with your name and contact info is inserted automatically.'],
    ],
    ['地域[ちいき]の図書館[としょかん]を残[のこ]すための（　）活動[かつどう]に名前[なまえ]を書[か]きました。'],
  ],
  V0929: [
    [['ご無沙汰[ぶさた]しております', 'sudah lama tidak berkabar/berjumpa', 'it\'s been a long time since we last spoke'], ['ご無沙汰[ぶさた]をお詫[わ]びする', 'memohon maaf karena lama tak menghubungi', 'to apologize for being out of touch']],
    [
      ['Salam Bisnis', 'Business Greeting', '大変[たいへん]ご無沙汰[ぶさた]しております。その節[せつ]はお世話[せわ]になりありがとうございました。', 'Sudah lama sekali tidak berkabar. Terima kasih banyak atas bantuan Anda waktu itu.', 'It has been a long while since I last reached out. Thank you for all your help back then.'],
      ['Surat', 'Letter', '季節[きせつ]の変[か]わり目[め]に、しばらくご無沙汰[ぶさた]していた恩師[おんし]へ近況[きんきょう]報告[ほうこく]の手紙[てがみ]を出[だ]しました。', 'Di pergantian musim, saya mengirim surat kabar terbaru kepada guru yang lama tak saya hubungi.', 'At the turn of the season, I sent a catch-up letter to a mentor I hadn\'t contacted in a while.'],
    ],
    ['「お久しぶりです」をより丁寧[ていねい]にビジネスで言[い]うときは、「（　）しております」を使[つか]います。'],
    { reg: 'formal', nuance: [['お久[ひさ]しぶり', 'おひさしぶり', 'お久しぶり lebih akrab untuk rekan/teman; ご無沙汰しております sangat sopan untuk klien, atasan, atau guru saat lama tak berkabar.', 'お久しぶり is warm/everyday; ご無沙汰しております is formal business etiquette for superiors and clients.']] },
  ],
  V0930: [
    [['お詫[わ]び申[もう]し上[あ]げる', 'memohon maaf sebesar-besarnya', 'to offer one\'s deepest apologies'], ['お詫[わ]びの印[しるし]', 'tanda permohonan maaf', 'token of apology']],
    [
      ['Bisnis', 'Business', '商品[しょうひん]の発送[はっそう]が遅[おく]れ、ご迷惑[めいわく]をおかけしましたことを深[ふか]くお詫[わ]び申[もう]し上[あ]げます。', 'Kami memohon maaf sedalam-dalamnya atas keterlambatan pengiriman produk yang telah merepotkan Anda.', 'We deeply apologize for the inconvenience caused by the delayed shipment.'],
      ['Pemberitahuan', 'Notice', 'システム障害[しょうがい]のお詫[わ]びと復旧[ふっきゅう]のご報告[ほうこく]を公式[こうしき]サイトに掲載[けいさい]しました。', 'Kami memuat permohonan maaf dan laporan pemulihan gangguan sistem di situs resmi.', 'We posted an apology for the system outage and a recovery notice on our official site.'],
    ],
    ['手違[てちが]いで別[べつ]の品[しな]が届[とど]いたため、担当者[たんとうしゃ]が直接[ちょくせつ]（　）に伺[うかが]いました。'],
    { reg: 'formal' },
  ],
  V0931: [
    [['相手[あいて]への配慮[はいりょ]', 'perhatian/pertimbangan terhadap pihak lain', 'consideration for the other party'], ['細[こま]やかな配慮[はいりょ]', 'perhatian yang sangat teliti', 'thoughtful attention to detail']],
    [
      ['Layanan', 'Service', 'アレルギーを持[も]つお客様[きゃくさま]への配慮[はいりょ]として、メニューに原材料[げんざいりょう]を明記[めいき]しています。', 'Sebagai bentuk perhatian bagi tamu yang alergi, kami mencantumkan bahan baku pada menu.', 'Out of consideration for guests with allergies, ingredients are clearly listed on the menu.'],
      ['Kantor', 'Office', '育児[いくじ]や介護[かいご]と両立[りょうりつ]できるよう、勤務[きんむ]時間[じかん]に柔軟[じゅうなん]な配慮[はいりょ]がなされています。', 'Diberikan kebijakan fleksibel pada jam kerja agar selaras dengan pengasuhan anak atau lansia.', 'Flexible work-hour considerations are made to balance childcare or nursing care.'],
    ],
    ['環境[かんきょう]への（　）から、包装[ほうそう]をできるだけシンプルにしています。'],
  ],
  V0932: [
    [['お客様[きゃくさま]を見送[みおく]る', 'mengantar kepergian tamu', 'to see a guest off'], ['計画[けいかく]を見送[みおく]る', 'menangguhkan / menunda rencana', 'to put off / shelve a plan']],
    [
      ['Etika Bisnis', 'Business Etiquette', '来客[らいきゃく]の応対[おうたい]が終[お]わったら、エレベーターの扉[とびら]が閉[し]まるまで丁寧[ていねい]に見送[みおく]ります。', 'Setelah pertemuan dengan tamu selesai, antarkan dengan sopan hingga pintu lift tertutup.', 'After a client visit ends, see them off politely until the elevator doors close.'],
      ['Berita', 'News', '今回[こんかい]の会議[かいぎ]では予算[よさん]が足[た]りず、新[しん]プロジェクトの導入[どうにゅう]を見送[みおく]ることになりました。', 'Dalam rapat kali ini anggaran kurang, sehingga peluncuran proyek baru diputuskan ditangguhkan.', 'Because the budget fell short at this meeting, we decided to postpone launching the new project.'],
    ],
    ['海外[かいがい]へ転勤[てんきん]する同僚[どうりょう]を、空港[くうこう]の出発[しゅっぱつ]ロビーまで（　）ました。', '見送[みおく]り'],
  ],
  V0933: [
    [['先輩[せんぱい]を敬[うやま]う', 'menghormati senior', 'to respect one\'s seniors'], ['相手[あいて]を敬[うやま]う気持[きも]ち', 'rasa hormat kepada lawan bicara', 'feeling of respect for others']],
    [
      ['Budaya', 'Culture', '毎年[まいとし]九月[くがつ]の敬老[けいろう]の日[ひ]は、お年寄[としよ]りを敬[うやま]い長寿[ちょうじゅ]を祝[いわ]う祝日[しゅくじつ]です。', 'Hari Penghormatan Lansia setiap September adalah hari libur untuk menghormati lansia dan merayakan panjang umur.', 'Respect for the Aged Day every September honors elders and celebrates longevity.'],
      ['Etika', 'Etiquette', '立場[たちば]や文化[ぶんか]が違[ちが]っても、お互[たが]いを敬[うやま]う姿勢[しせい]が円滑[えんかつ]な協力[きょうりょく]を生[う]みます。', 'Meski berbeda posisi atau budaya, sikap saling menghormati melahirkan kerja sama yang mulus.', 'Even across different roles or cultures, mutual respect fosters smooth collaboration.'],
    ],
    ['長年[ながねん]この道[みち]を極[きわ]めてきた師匠[ししょう]を、心[こころ]から（　）ています。', '敬[うやま]っ'],
  ],
  V0934: [
    [['電話[でんわ]を取[と]り次[つ]ぐ', 'menyambungkan telepon', 'to put a phone call through'], ['伝言[でんごん]を取[と]り次[つ]ぐ', 'menyampaikan pesan', 'to relay a message']],
    [
      ['Telepon', 'Phone', 'ただいま担当者[たんとうしゃ]にお取[と]り次[つ]ぎいたしますので、少々[しょうしょう]お待[ま]ちくださいませ。', 'Saya akan segera menyambungkan kepada penanggung jawab, mohon tunggu sebentar.', 'I will put you through to the person in charge right away; please hold a moment.'],
      ['Resepsionis', 'Reception', '受付[うけつけ]で来訪者[らいほうしゃ]の名刺[めいし]を預[あず]かり、会議室[かいぎしつ]の部長[ぶちょう]へ取[と]り次[つ]ぎました。', 'Di resepsionis saya menerima kartu nama tamu lalu meneruskannya ke kepala bagian di ruang rapat.', 'At reception I took the visitor\'s business card and notified the manager in the meeting room.'],
    ],
    ['内線[ないせん]番号[ばんごう]を確認[かくにん]して、営業部[えいぎょうぶ]へ電話[でんわ]を（　）ました。', '取[と]り次[つ]ぎ'],
  ],
  V0935: [
    [['名刺[めいし]を差[さ]し出[だ]す', 'menyerahkan kartu nama', 'to present a business card'], ['手[て]を差[さ]し出[だ]す', 'mengulurkan tangan', 'to hold out one\'s hand']],
    [
      ['Etika Bisnis', 'Business Etiquette', '相手[あいて]が読[よ]みやすい向[む]きにして、両手[りょうて]で丁寧[ていねい]に名刺[めいし]を差[さ]し出[だ]します。', 'Hadapkan kartu nama agar mudah dibaca lawan bicara, lalu serahkan dengan sopan memakai kedua tangan.', 'Orient your business card so it faces the recipient and present it politely with both hands.'],
      ['Bantuan', 'Help', '困[こま]っている新入[しんにゅう]社員[しゃいん]に、先輩[せんぱい]がさりげなく助[たす]けの手[て]を差[さ]し出[だ]しました。', 'Senior dengan tenang mengulurkan tangan membantu karyawan baru yang sedang kesulitan.', 'A senior quietly extended a helping hand to the struggling new employee.'],
    ],
    ['空港[くうこう]のカウンターで、係員[かかりいん]にパスポートと航空券[こうくうけん]を（　）ました。', '差[さ]し出[だ]し'],
  ],
  V0936: [
    [['差[さ]し支[つか]えなければ', 'kalau tidak keberatan / tidak mengganggu', 'if you don\'t mind / if it\'s no trouble'], ['業務[ぎょうむ]に差[さ]し支[つか]える', 'mengganggu operasional kerja', 'to interfere with work']],
    [
      ['Sopan Santun', 'Politeness', 'もし差[さ]し支[つか]えなければ、今回[こんかい]の転職[てんしょく]理由[りゆう]をお聞[き]かせいただけますか。', 'Jika tidak keberatan, bolehkah Anda menceritakan alasan pindah kerja kali ini?', 'If you don\'t mind my asking, could you share your reason for changing jobs?'],
      ['Kantor', 'Office', '体調[たいちょう]が悪[わる]いまま無理[むり]をすると、かえって仕事[しごと]に差[さ]し支[つか]えますよ。', 'Memaksakan diri saat badan kurang sehat malah akan mengganggu pekerjaan lho.', 'Pushing yourself while unwell will only end up interfering with your work.'],
    ],
    ['お差[さ]し支[つか]え（　）ば、連絡先[れんらくさき]のメールアドレスを教[おし]えていただけますか。', 'なけれ'],
    { reg: 'polite', nuance: [['構[かま]わなければ', 'かまわなければ', '差し支えなければ jauh lebih halus dan formal daripada 構わなければ saat menanyakan informasi pribadi atau meminta izin di dunia kerja.', '差し支えなければ is much more refined and formal than 構わなければ when asking sensitive questions at work.']] },
  ],
  V0937: [
    [['辞退[じたい]を申[もう]し出[で]る', 'mengajukan pengunduran/penolakan diri', 'to offer to decline'], ['協力[きょうりょく]を申[もう]し出[で]る', 'menawarkan bantuan/kerja sama', 'to volunteer assistance']],
    [
      ['Kantor', 'Office', '人手[ひとで]が足[た]りない部署[ぶしょ]の応援[おうえん]に、彼[かれ]が自分[じぶん]から申[もう]し出[で]てくれました。', 'Ia dengan inisiatif sendiri mengajukan diri membantu departemen yang kekurangan tenaga.', 'He stepped forward on his own to help out the understaffed department.'],
      ['Administrasi', 'Admin', '契約[けいやく]の更新[こうしん]を希望[きぼう]しない場合[ばあい]は、一[いっ]か月[げつ]前[まえ]までに申[もう]し出[で]てください。', 'Jika tidak ingin memperpanjang kontrak, harap mengajukan pemberitahuan paling lambat sebulan sebelumnya.', 'If you do not wish to renew the contract, please notify us at least one month in advance.'],
    ],
    ['何[なに]かお困[こま]りのことがございましたら、遠慮[えんりょ]なく係員[かかりいん]までお（　）ください。', '申[もう]し出[で]'],
  ],
  V0938: [
    [['伝言[でんごん]を申[もう]し伝[つた]える', 'menyampaikan pesan (merendah)', 'to convey a message (humble)'], ['確[たし]かに申[もう]し伝[つた]えます', 'akan saya sampaikan dengan pasti', 'I will certainly pass that along']],
    [
      ['Telepon', 'Phone', '鈴木[すずき]が戻[もど]り次第[しだい]、お電話[でんわ]があった旨[むね]を確[たし]かに申[もう]し伝[つた]えます。', 'Begitu Suzuki kembali, saya pasti akan menyampaikan bahwa Anda telah menelepon.', 'As soon as Suzuki returns, I will be sure to let them know you called.'],
      ['Resepsionis', 'Reception', 'いただいた資料[しりょう]とご伝言[でんごん]は、責任[せきにん]を持[も]って部長[ぶちょう]に申[もう]し伝[つた]えます。', 'Dokumen dan pesan dari Anda akan saya sampaikan dengan penuh tanggung jawab kepada kepala bagian.', 'I will responsibly convey your materials and message to the department manager.'],
    ],
    ['担当[たんとう]の者[もの]が戻[もど]りましたら、折[お]り返[かえ]し連絡[れんらく]するよう（　）ます。', '申[もう]し伝[つた]え'],
    { reg: 'formal' },
  ],
  V0939: [
    [['おっしゃる通[とお]り', 'persis seperti yang Anda katakan', 'just as you say'], ['社長[しゃちょう]がおっしゃる', 'direktur berkata (hormat)', 'the president says (honorific)']],
    [
      ['Rapat', 'Meeting', 'お客様[きゃくさま]のおっしゃる通[とお]り、説明[せつめい]の順番[じゅんばん]を見直[みなお]した方[ほう]が分[わ]かりやすいですね。', 'Persis seperti kata Anda, meninjau ulang urutan penjelasan memang membuatnya lebih mudah dipahami.', 'Just as you say, revising the order of explanation makes it clearer.'],
      ['Kantor', 'Office', '先[さき]ほど課長[かちょう]が、会議[かいぎ]は三時[さんじ]に変更[へんこう]になるとおっしゃっていました。', 'Tadi kepala bagian menyampaikan bahwa rapat diubah menjadi pukul tiga.', 'Earlier the section chief mentioned that the meeting has been moved to three o\'clock.'],
    ],
    ['先生[せんせい]が（　）たアドバイスをノートにメモして、毎日[まいにち]見返[みかえ]しています。', 'おっしゃっ'],
    { reg: 'polite', trap: ['部長は「〜」と申しました', '部長は「〜」とおっしゃいました', 'おっしゃる adalah 尊敬語 (untuk ucapan atasan/klien); 申す adalah 謙譲語 (hanya untuk ucapan diri sendiri/pihak dalam).', 'おっしゃる is honorific (for superiors/clients); 申す is humble (only for yourself or your own in-group).'] },
  ],
  V0940: [
    [['お召[め]し上[あ]がりください', 'silakan menikmati hidangan (hormat)', 'please enjoy your meal (honorific)'], ['お茶[ちゃ]を召[め]し上[あ]がる', 'meminum teh (hormat)', 'to drink tea (honorific)']],
    [
      ['Menjamu Tamu', 'Hosting', '冷[さ]めないうちに、どうぞ温[あたた]かいお茶[ちゃ]とお菓子[かし]をお召[め]し上[あ]がりください。', 'Selagi masih hangat, silakan nikmati teh dan kuenya.', 'Please enjoy the warm tea and sweets before they cool down.'],
      ['Restoran', 'Restaurant', '苦手[にがて]な食材[しょくざい]や召[め]し上[あ]がれないものはございますでしょうか。', 'Apakah ada bahan makanan yang kurang Anda sukai atau tidak bisa Anda konsumsi?', 'Are there any ingredients you dislike or cannot eat?'],
    ],
    ['こちらが当店[とうてん]自慢[じまん]の抹茶[まっちゃ]ケーキでございます。どうぞ（　）ませ。', '召[め]し上[あ]がり'],
    { reg: 'polite', trap: ['社長、お菓子を召し上がってください', '社長、お菓子をどうぞお召し上がりください', 'Bentuk 「お〜ください」 jauh lebih elegan daripada 「〜てください」 saat mempersilakan atasan atau tamu.', 'Using 「お召し上がりください」 is far more polite and natural than 「召し上がってください」 for guests or bosses.'] },
  ],
  V0941: [
    [['お待ちしております', 'kami menantikan (merendah)', 'we are looking forward to / waiting'], ['在籍[ざいせき]しております', 'terdaftar/bekerja di (merendah)', 'I am affiliated with']],
    [
      ['Email Bisnis', 'Business Email', '来週[らいしゅう]お目[め]にかかれますことを、社員[しゃいん]一同[いちどう]心[こころ]よりお待[ま]ちしております。', 'Kami segenap karyawan menantikan pertemuan dengan Anda minggu depan dengan sepenuh hati.', 'All of our staff sincerely look forward to seeing you next week.'],
      ['Kantor', 'Office', '営業部[えいぎょうぶ]で海外[かいがい]案件[あんけん]を担当[たんとう]しております、高橋[たかはし]と申[もう]します。', 'Nama saya Takahashi, menangani proyek luar negeri di Departemen Penjualan.', 'My name is Takahashi; I handle overseas projects in the Sales Department.'],
    ],
    ['本日[ほんじつ]の資料[しりょう]はすでにお手元[てもと]へお送[おく]りして（　）ます。', 'おり'],
    { reg: 'formal', nuance: [['いらっしゃる', 'いらっしゃる', 'おる adalah bentuk merendah/teichogo dari いる (untuk diri sendiri/perusahaan sendiri); いらっしゃる adalah bentuk hormat untuk lawan bicara/atasan.', 'おる is humble/formal-polite for yourself/in-group; いらっしゃる is honorific for the other person.']] },
  ],
  V0942: [
    [['御礼[おんれい]申[もう]し上[あ]げる', 'mengucapkan terima kasih (sangat formal)', 'to express deep gratitude'], ['お詫[わ]び申[もう]し上[あ]げる', 'memohon maaf (sangat formal)', 'to offer a sincere apology']],
    [
      ['Pidato', 'Speech', '平素[へいそ]の格別[かくべつ]のご高配[こうはい]に対し、厚[あつ]く御礼[おんれい]申[もう]し上[あ]げます。', 'Kami menyampaikan terima kasih sebesar-besarnya atas dukungan istimewa Anda selama ini.', 'We express our deepest gratitude for your exceptional continued support.'],
      ['Bisnis', 'Business', '私[わたくし]からは、来期[らいき]の予算[よさん]計画[けいかく]についてご説明[せつめい]申[もう]し上[あ]げます。', 'Dari pihak saya, saya akan memaparkan rencana anggaran periode berikutnya.', 'I will now explain the budget plan for the upcoming term.'],
    ],
    ['新年[しんねん]あけましておめでとうございます。本年[ほんねん]もよろしくお願[ねが]い（　）ます。', '申[もう]し上[あ]げ'],
    { reg: 'formal' },
  ],
  V0943: [
    [['ご連絡[れんらく]差[さ]し上[あ]げる', 'menghubungi Anda (merendah)', 'to contact you (humble)'], ['お送[おく]り差[さ]し上[あ]げる', 'mengirimkan kepada Anda (merendah)', 'to send to you (humble)']],
    [
      ['Email Bisnis', 'Business Email', '最新[さいしん]のカタログが完成[かんせい]いたしましたので、一部[いちぶ]お送[おく]り差[さ]し上[あ]げます。', 'Katalog terbaru telah selesai, jadi kami kirimkan satu eksemplar kepada Anda.', 'Our latest catalog is complete, so I am sending a copy over to you.'],
      ['Etika', 'Etiquette', '取引先[とりひきさき]の社長[しゃちょう]に、季節[きせつ]のご挨拶[あいさつ]として地元[じもと]の銘菓[めいか]を差[さ]し上[あ]げました。', 'Saya mempersembahkan kue khas daerah kepada direktur klien sebagai salam musiman.', 'I presented local specialty sweets to the client company\'s president as a seasonal greeting.'],
    ],
    ['調査[ちょうさ]結果[けっか]がまとまり次第[しだい]、私[わたくし]からご連絡[れんらく]（　）ます。', '差[さ]し上[あ]げ'],
    { reg: 'formal', trap: ['課長にコーヒーを差し上げましょうか', '課長にコーヒーをお持ちしましょうか', '差し上げる kadang terasa "memberi kebaikan dari atas ke bawah" bila dipakai langsung ke atasan; untuk tawaran langsung lebih halus memakai お持ちする / お入れする.', '差し上げる can sound slightly presumptuous directly to a boss; for offering coffee/help, お持ちする or お入れする is smoother.'] },
  ],
  V0944: [
    [['存[ぞん]じております', 'saya mengetahui (merendah)', 'I am aware of (humble)'], ['光栄[こうえい]に存[ぞん]じます', 'saya merasa sangat terhormat', 'I feel greatly honored']],
    [
      ['Perkenalan', 'Introduction', 'お名前[なまえ]はかねてより存[ぞん]じておりましたが、お目[め]にかかるのは初[はじ]めてですね。', 'Nama Anda sudah lama saya ketahui, namun ini pertama kalinya kita bertemu langsung.', 'I have long known of your name, though this is my first time meeting you in person.'],
      ['Email Bisnis', 'Business Email', 'ご多忙[たぼう]のところ恐縮[きょうしゅく]に存[ぞん]じますが、ご検討[けんとう]のほどよろしくお願[ねが]いいたします。', 'Saya merasa sungkan mengganggu di tengah kesibukan Anda, namun mohon pertimbangannya.', 'I regret imposing on your busy schedule, yet I kindly ask for your consideration.'],
    ],
    ['ご一緒[いっしょ]にお仕事[しごと]ができますことを、大変[たいへん]うれしく（　）ます。', '存[ぞん]じ'],
    { reg: 'formal', nuance: [['ご存[ぞん]じ', 'ごぞんじ', '存じる (存じております) adalah merendah (saya tahu/merasa); ご存じです adalah hormat (Anda mengetahui).', '存じる is humble ("I know / feel"); ご存じ is honorific ("you know").']] },
  ],
  V0945: [
    [['お目[め]にかかる', 'bertemu dengan Anda (merendah)', 'to meet you (humble)'], ['またお目[め]にかかりたい', 'ingin berjumpa Anda lagi', 'I hope to see you again']],
    [
      ['Pertemuan', 'Meeting', '本日[ほんじつ]は遠方[えんぽう]よりお越[こ]しいただき、お目[め]にかかれて大変[たいへん]光栄[こうえい]です。', 'Merupakan kehormatan besar dapat bertemu Anda yang telah datang dari jauh hari ini.', 'It is a great honor to meet you today after you traveled all this way.'],
      ['Email Bisnis', 'Business Email', '次回[じかい]東京[とうきょう]へ出張[しゅっちょう]される際[さい]は、ぜひ改[あらた]めてお目[め]にかかりたく存[ぞん]じます。', 'Lain kali saat Anda dinas ke Tokyo, saya sangat berharap dapat berjumpa Anda kembali.', 'Next time you travel to Tokyo on business, I would very much like to meet you again.'],
    ],
    ['半年[はんとし]ぶりに取引先[とりひきさき]の専務[せんむ]に（　）ことができ、有意義[ゆういぎ]な話[はなし]ができました。'],
    { reg: 'formal', trap: ['社長とお会いできて光栄です', '社長にお目にかかれて光栄です', 'お会いする sudah sopan, tetapi お目にかかる adalah bentuk merendah yang jauh lebih formal dan elegan untuk atasan tinggi atau klien VIP.', 'お会いする is polite, but お目にかかる is the higher-grade humble verb for executives and VIP clients.'] },
  ],
  V0946: [
    [['ご注文[ちゅうもん]を承[うけたまわ]る', 'menerima pesanan Anda (merendah)', 'to take your order (humble)'], ['ご予約[よやく]を承[うけたまわ]っております', 'kami menerima reservasi', 'we are accepting reservations']],
    [
      ['Restoran', 'Restaurant', 'お決[き]まりになりましたら、ご注文[ちゅうもん]を承[うけたまわ]りますのでお声[こえ]がけください。', 'Apabila Anda sudah menentukan pilihan, silakan panggil kami untuk menerima pesanan Anda.', 'Once you have decided, please call us and we will be happy to take your order.'],
      ['Layanan', 'Service', 'ギフト用[よう]の無料[むりょう]ラッピングもカウンターにて承[うけたまわ]っております。', 'Pembungkusan kado gratis juga kami layani di konter.', 'We also offer complimentary gift wrapping at the counter.'],
    ],
    ['お問[と]い合[あ]わせは、平日[へいじつ]午前[ごぜん]九時[くじ]から電話[でんわ]にて（　）ております。', '承[うけたまわ]っ'],
    { reg: 'formal' },
  ],
  V0947: [
    [['取[と]り急[いそ]ぎご連絡[れんらく]まで', 'segera mengabari Anda dulu secara singkat', 'just a quick note in haste'], ['取[と]り急[いそ]ぎお礼[れい]まで', 'terima kasih cepat terlebih dahulu', 'a brief thank-you for now']],
    [
      ['Email Bisnis', 'Business Email', '無事[ぶじ]にデータを受領[じゅりょう]いたしました。まずは取[と]り急[いそ]ぎご報告[ほうこく]まで。', 'Data telah kami terima dengan baik. Ini sekadar laporan cepat terlebih dahulu.', 'We have safely received the data. Just sending a quick confirmation for now.'],
      ['Email Bisnis', 'Business Email', '詳細[しょうさい]は改[あらた]めてお送[おく]りしますが、取[と]り急[いそ]ぎ会議[かいぎ]の日時[にちじ]だけお知[し]らせいたします。', 'Rinciannya akan saya kirim menyusul, untuk sementara saya kabarkan tanggal dan jam rapatnya saja dulu.', 'I will send full details later, so for now I\'m just letting you know the meeting time.'],
    ],
    ['資料[しりょう]が揃[そろ]い次第[しだい]正式[せいしき]にご案内[あんない]しますが、（　）日程[にってい]のみお伝[つた]えします。'],
    { reg: 'formal', trap: ['目上に「取り急ぎお詫び申し上げます」', '目上に「まずはお詫び申し上げます」', '取り急ぎ bernuansa "terburu-buru/ringkas", sehingga hindari pemakaiannya pada surat permintaan maaf serius (gunakan まずは atau 略儀ながら).', '取り急ぎ implies haste; avoid using it in serious apologies (use まずは instead).'] },
  ],
  V0948: [
    [['何卒[なにとぞ]よろしくお願[ねが]いいたします', 'mohon dengan sangat bantuannya', 'I humbly ask for your kind favor'], ['何卒[なにとぞ]ご了承[りょうしょう]ください', 'mohon dengan sangat pengertiannya', 'we kindly ask for your understanding']],
    [
      ['Email Bisnis', 'Business Email', '今後[こんご]とも変[か]わらぬご指導[しどう]ご鞭撻[べんたつ]を賜[たまわ]りますよう、何卒[なにとぞ]よろしくお願[ねが]い申[もう]し上[あ]げます。', 'Dengan penuh hormat kami memohon bimbingan dan dukungan Anda yang berkelanjutan di masa mendatang.', 'We humbly ask for your continued guidance and support moving forward.'],
      ['Permintaan', 'Request', 'ご不便[ふべん]をおかけいたしますが、何卒[なにとぞ]ご理解[りかい]のほどお願[ねが]いいたします。', 'Kami mohon maaf atas ketidaknyamanannya, dan memohon pengertian Anda sebesar-besarnya.', 'We apologize for the inconvenience and kindly ask for your understanding.'],
    ],
    ['急[きゅう]なお願いで大変[たいへん]恐縮[きょうしゅく]ですが、（　）ご調整[ちょうせい]いただけますでしょうか。'],
    { reg: 'formal' },
  ],
  V0949: [
    [['誠[まこと]にありがとうございます', 'terima kasih sebesar-besarnya', 'thank you very much indeed'], ['誠[まこと]に申[もう]し訳[わけ]ございません', 'mohon maaf yang sebesar-besarnya', 'I am truly, deeply sorry']],
    [
      ['Bisnis', 'Business', 'このたびは弊社[へいしゃ]製品[せいひん]をお買[か]い上[あ]げいただき、誠[まこと]にありがとうございます。', 'Terima kasih yang sebesar-besarnya telah membeli produk perusahaan kami.', 'Thank you very much indeed for purchasing our company\'s product.'],
      ['Penolakan Halus', 'Polite Refusal', '誠[まこと]に勝手[かって]ながら、来週[らいしゅう]の水曜日[すいようび]は臨時[りんじ]休業[きゅうぎょう]とさせていただきます。', 'Dengan sangat menyesal dan mohon maaf atas ketidaknyamanannya, Rabu depan kami tutup sementara.', 'With sincere apologies for the inconvenience, we will be temporarily closed next Wednesday.'],
    ],
    ['皆様[みなさま]にはご心配[しんぱい]をおかけし、（　）申[もう]し訳[わけ]ございませんでした。'],
    { reg: 'formal', nuance: [['本当[ほんとう]に', 'ほんとうに', '誠に adalah bentuk sangat resmi dari 本当に, lazim dipakai dalam frasa ucapan terima kasih, maaf, atau penolakan bisnis.', '誠に is the highly formal counterpart of 本当に, standard in business thanks, apologies, and notices.']] },
  ],
  V0950: [
    [['少々[しょうしょう]お待[ま]ちください', 'mohon tunggu sebentar', 'please wait just a moment'], ['塩[しお]を少々[しょうしょう]', 'garam secukupnya / sedikit', 'a pinch of salt']],
    [
      ['Layanan', 'Service', '在庫[ざいこ]を確認[かくにん]して参[まい]りますので、こちらで少々[しょうしょう]お待[ま]ちくださいませ。', 'Saya akan memeriksa stok terlebih dahulu, mohon tunggu sebentar di sini.', 'I will go check our stock, so please wait just a moment here.'],
      ['Telepon', 'Phone', 'ただいま別[べつ]の電話[でんわ]に出[で]ておりますので、少々[しょうしょう]お時間[じかん]をいただけますか。', 'Saat ini beliau sedang menerima telepon lain, apakah Anda berkenan menunggu sebentar?', 'They are currently on another call—could you hold for just a moment?'],
    ],
    ['担当[たんとう]の者[もの]と代[か]わりますので、（　）お待[ま]ちいただけますでしょうか。'],
    { reg: 'polite', nuance: [['少[すこ]し', 'すこし', '少々 adalah padanan sopan dari 少し/ちょっと di dunia layanan dan bisnis (juga dipakai di resep masakan untuk takaran sejumput).', '少々 is the polite business version of 少し/ちょっと (also used in recipes to mean "a pinch").']] },
  ],
  V0951: [
    [['あいにく不在[ふざい]', 'sayangnya sedang tidak di tempat', 'unfortunately unavailable / out'], ['あいにくの雨[あめ]', 'sayangnya sedang turun hujan', 'unfortunate rain']],
    [
      ['Telepon', 'Phone', '申し訳[もうしわけ]ございません。あいにく担当[たんとう]の山口[やまぐち]はただいま席[せき]を外[はず]しております。', 'Mohon maaf. Sayangnya Yamaguchi yang menangani hal ini sedang meninggalkan meja.', 'I\'m sorry, but unfortunately Yamaguchi is away from their desk at the moment.'],
      ['Toko', 'Shop', 'お探[さが]しのMサイズは、あいにく昨日[きのう]売[う]り切[き]れてしまいました。', 'Ukuran M yang Anda cari sayangnya baru saja habis terjual kemarin.', 'The size M you\'re looking for unfortunately sold out yesterday.'],
    ],
    ['せっかくお越[こ]しいただいたのに、（　）本日[ほんじつ]は定休日[ていきゅうび]でございます。'],
    { reg: 'polite', nuance: [['残念[ざんねん]ながら', 'ざんねんながら', 'あいにく digunakan khusus saat keadaan kebetulan tidak sesuai harapan lawan bicara (absen, habis, hujan); sangat lembut untuk menolak.', 'あいにく highlights unfortunate timing against someone\'s wishes (absent, sold out, rain) and softens refusals.']] },
  ],
  V0952: [
    [['くれぐれもお気[き]をつけください', 'mohon sangat berhati-hati', 'please be very careful'], ['くれぐれもよろしくお伝[つた]えください', 'sampaikan salam hangat saya', 'please give them my very best regards']],
    [
      ['Email Bisnis', 'Business Email', '寒[さむ]さが厳[きび]しくなって参[まい]りましたので、くれぐれもお体[からだ]をご自愛[じあい]ください。', 'Hawa dingin makin terasa, jadi mohon jaga kesehatan Anda baik-baik.', 'As the cold grows sharper, please take very good care of your health.'],
      ['Perpisahan', 'Farewell', '本社[ほんしゃ]へ戻[もど]られましたら、部長[ぶちょう]にもくれぐれもよろしくお伝[つた]えくださいませ。', 'Setibanya kembali di kantor pusat, tolong sampaikan salam hormat saya kepada Kepala Bagian.', 'When you return to headquarters, please give my warm regards to the department manager.'],
    ],
    ['個人[こじん]情報[じょうほう]の取[と]り扱[あつか]いには、（　）注意[ちゅうい]するようお願[ねが]いします。'],
    { reg: 'polite' },
  ],
  V0953: [
    [['至急[しきゅう]確認[かくにん]する', 'segera memeriksa (mendesak)', 'to check urgently'], ['至急[しきゅう]ご対応[たいおう]願[ねが]います', 'mohon segera ditangani', 'please handle this urgently']],
    [
      ['Kantor', 'Office', 'システムに不具合[ふぐあい]が見[み]つかりましたので、至急[しきゅう]原因[げんいん]を調査[ちょうさ]してください。', 'Ditemukan gangguan pada sistem, jadi tolong segera selidiki penyebabnya.', 'A malfunction was found in the system, so please investigate the cause urgently.'],
      ['Email Bisnis', 'Business Email', '納期[のうき]が明日[あした]に迫[せま]っておりますので、至急[しきゅう]ご返信[へんしん]いただけますと幸[さいわ]いです。', 'Karena tenggat sudah besok, kami sangat berharap balasan segera dari Anda.', 'As the deadline is tomorrow, we would greatly appreciate an urgent reply.'],
    ],
    ['発送[はっそう]先[さき]の住所[じゅうしょ]に誤[あやま]りがあったため、（　）配送[はいそう]会社[がいしゃ]へ連絡[れんらく]しました。'],
    { reg: 'formal', nuance: [['急[いそ]いで', 'いそいで', '急いで bersifat percakapan harian; 至急 adalah kata bisnis/administrasi untuk urgensi tingkat tinggi (sering muncul di subjek email 【至急】).', '急いで is conversational; 至急 is formal business urgency, often tagged as 【至急】 in email subjects.']] },
  ],
  V0954: [
    [['こちらへどうぞ', 'silakan lewat sebelah sini', 'this way, please'], ['こちらの不手際[ふてぎわ]', 'kekeliruan dari pihak kami', 'our oversight / blunder']],
    [
      ['Resepsionis', 'Reception', '会議室[かいぎしつ]へご案内[あんない]いたしますので、どうぞこちらへお進[すす]みください。', 'Saya akan mengantarkan Anda ke ruang rapat, silakan menuju sebelah sini.', 'I will show you to the meeting room; please step this way.'],
      ['Perkenalan', 'Introduction', 'こちらが本日[ほんじつ]よりプロジェクトを担当[たんとう]する新[あたら]しいメンバーの林[はやし]です。', 'Ini adalah Hayashi, anggota baru yang menangani proyek mulai hari ini.', 'This is Hayashi, the new team member joining the project from today.'],
    ],
    ['（　）の手違[てちが]いで書類[しょるい]が抜[ぬ]けておりました。すぐお送[おく]りいたします。'],
    { reg: 'polite' },
  ],
  V0955: [
    [['そちらのご都合[つごう]', 'ketersediaan waktu di pihak Anda', 'your convenience / schedule'], ['そちらへ伺[うかが]う', 'berkunjung ke tempat Anda', 'to visit your office/place']],
    [
      ['Telepon', 'Phone', 'ただいまメールをお送[おく]りしましたが、そちらに無事[ぶじ]届[とど]いておりますでしょうか。', 'Saya baru saja mengirim email, apakah sudah sampai dengan baik di tempat Anda?', 'I just sent the email—has it arrived safely on your end?'],
      ['Janji Temu', 'Appointment', '来週[らいしゅう]の水曜日[すいようび]の午後[ごご]二時[にじ]に、私[わたくし]がそちらへお伺[うかが]いいたします。', 'Rabu depan pukul dua siang saya akan berkunjung ke kantor Anda.', 'I will visit your office next Wednesday at 2 p.m.'],
    ],
    ['（　）のご予定[よてい]に合[あ]わせて会議[かいぎ]の日程[にってい]を調整[ちょうせい]いたします。'],
    { reg: 'polite' },
  ],
  V0956: [
    [['あちらの窓口[まどぐち]', 'loket di sebelah sana (sopan)', 'the counter over there'], ['あちらにお掛[か]けください', 'silakan duduk di sebelah sana', 'please have a seat over there']],
    [
      ['Layanan', 'Service', 'お化粧室[けしょうしつ]は廊下[ろうか]をまっすぐ進[すす]んで、あちらの右手[みぎて]にございます。', 'Toilet berada di sebelah kanan sana setelah berjalan lurus menyusuri koridor.', 'The restroom is down the hall and to the right over there.'],
      ['Pameran', 'Exhibition', 'あちらにいらっしゃるのが、今回[こんかい]の展示[てんじ]を企画[きかく]された山本[やまもと]様[さま]です。', 'Beliau yang berada di sebelah sana adalah Bapak/Ibu Yamamoto, perencana pameran kali ini.', 'The person over there is Mr./Ms. Yamamoto, who curated this exhibition.'],
    ],
    ['お飲[の]み物[もの]をお持[も]ちいたしますので、どうぞ（　）のソファでおくつろぎください。'],
    { reg: 'polite' },
  ],
  V0957: [
    [['いらっしゃいませと迎[むか]える', 'menyambut dengan "selamat datang"', 'to greet with "irasshaimase"'], ['明[あか]るくいらっしゃいませと言[い]う', 'mengucapkan selamat datang dengan ceria', 'to say welcome brightly']],
    [
      ['Restoran', 'Restaurant', '店[みせ]のドアを開[あ]けると、店員[てんいん]が笑顔[えがお]で「いらっしゃいませ、何名[なんめい]様[さま]ですか」と迎[むか]えてくれました。', 'Saat membuka pintu restoran, pelayan menyambut sambil tersenyum, "Selamat datang, untuk berapa orang?"', 'When I opened the restaurant door, staff greeted me with a smile: "Welcome, how many in your party?"'],
      ['Toko', 'Shop', 'いらっしゃいませ。よろしければ季節[きせつ]限定[げんてい]の試食[ししょく]もどうぞ。', 'Selamat datang. Jika berkenan, silakan cicipi sampel edisi musim ini.', 'Welcome! Please feel free to try a sample of our seasonal special.'],
    ],
    ['お客様[きゃくさま]がご来店[らいてん]されたら、まず目[め]を見[み]て「（　）」と挨拶[あいさつ]します。'],
    { reg: 'polite', trap: ['客が「いらっしゃいませ」に返事する', '客は軽く会釈するか無言で店内を見てよい', 'いらっしゃいませ adalah salam satu arah dari staf toko; pelanggan tidak perlu membalas secara lisan (cukup mengangguk ringan).', 'いらっしゃいませ is a one-way greeting from staff; customers don\'t need to reply verbally (a light nod is fine).'] },
  ],
  V0958: [
    [['かしこまりましたと答[こた]える', 'menjawab "baik, dimengerti" (sangat sopan)', 'to reply "certainly"'], ['ただいまかしこまりました', 'baik, segera kami laksanakan', 'certainly, right away']],
    [
      ['Hotel', 'Hotel', '「明朝[みょうちょう]七時[しちじ]にタクシーを一台[いちだい]手配[てはい]してください」「かしこまりました、お名前[なまえ]を伺[うかが]えますか」', '"Tolong pesankan satu taksi jam 7 besok pagi." "Baik, dimengerti, boleh saya tahu nama Anda?"', '"Please arrange a taxi for 7 a.m. tomorrow." "Certainly, may I have your name?"'],
      ['Bisnis', 'Business', '資料[しりょう]の修正[しゅうせい]ですね。かしこまりました、本日[ほんじつ]中[ちゅう]にお送[おく]りいたします。', 'Revisi dokumen, ya. Baik, dimengerti, akan saya kirimkan hari ini juga.', 'Revisions to the document—certainly, I will send them over before the end of the day.'],
    ],
    ['お客様[きゃくさま]のご要望[ようぼう]を伺[うかが]ったら、「了解[りょうかい]です」ではなく「（　）」と答[こた]えます。'],
    { reg: 'formal', nuance: [['承知[しょうち]いたしました', 'しょうちいたしました', 'Keduanya sangat sopan untuk atasan/klien; かしこまりました paling umum di industri layanan/hotel/restoran, 承知いたしました sangat lazim di email kantor.', 'Both are top-tier polite; かしこまりました shines in hospitality/service, while 承知いたしました is standard in office emails.']] },
  ],
  V0959: [
    [['ご苦労様[くろうさま]でした', 'terima kasih atas kerja kerasnya (ke bawahan)', 'thank you for your hard work (to juniors)'], ['配[はい]達[たつ]の方[かた]にご苦労様[くろうさま]', 'mengucapkan terima kasih ke kurir', 'thanking a delivery person']],
    [
      ['Kantor', 'Office', '部長[ぶちょう]は出張[しゅっちょう]から戻[もど]った若手[わかて]社員[しゃいん]に「長旅[ながたび]、ご苦労様[くろうさま]」と労[ねぎら]いました。', 'Kepala bagian menyemangati karyawan muda yang pulang dinas, "Terima kasih atas perjalanan panjangnya."', 'The manager thanked the junior employee back from a trip: "Good work on the long trip."'],
      ['Etika', 'Etiquette', '先輩[せんぱい]や上司[じょうし]には「ご苦労様[くろうさま]」ではなく、「お疲[つか]れ様[さま]でした」を使[つか]いましょう。', 'Kepada senior atau atasan, gunakanlah "otsukaresama deshita" alih-alih "gokurosama".', 'To seniors or bosses, use "otsukaresama deshita" rather than "gokurosama."'],
    ],
    ['目下[めした]の人[ひと]の労[ろう]をねぎらうとき、「（　）でした」と声[こえ]をかけることがあります。'],
    { reg: 'polite', trap: ['上司に「ご苦労様でした」と言う', '上司に「お疲れ様でした」と言う', 'ご苦労様 hanya dari atasan ke bawahan; mengucapkannya kepada atasan/klien dianggap melanggar etika kerja Jepang.', 'ご苦労様 is strictly top-down (superior to junior); always use お疲れ様でした with bosses and peers.'] },
  ],
  V0960: [
    [['折[お]り返[かえ]し電話[でんわ]する', 'segera menelepon balik', 'to call right back'], ['折[お]り返[かえ]しご連絡[れんらく]いたします', 'kami akan segera menghubungi kembali', 'we will get back to you promptly']],
    [
      ['Telepon', 'Phone', '担当[たんとう]の者[もの]が戻[もど]り次第[しだい]、折[お]り返[かえ]しお電話[でんわ]差[さ]し上[あ]げます。', 'Begitu penanggung jawab kembali, kami akan segera menelepon Anda balik.', 'As soon as the person in charge returns, we will call you right back.'],
      ['Kantor', 'Office', '不在[ふざい]着信[ちゃくしん]に気[き]づいたので、会議[かいぎ]の直後[ちょくご]に折[お]り返[かえ]し連絡[れんらく]しました。', 'Begitu menyadari ada panggilan tak terjawab, saya segera menelepon balik tepat setelah rapat.', 'Noticing a missed call, I called back right after the meeting.'],
    ],
    ['確認[かくにん]が終[お]わり次第[しだい]、こちらから（　）メールをお送[おく]りいたします。'],
  ],
};

export const kanji = {
  K251: ['お送[おく]りいただいた企画書[きかくしょ]を、先[さき]ほどありがたく拝見[はいけん]いたしました。', 'Proposal yang Anda kirimkan barusan telah saya baca dengan penuh rasa terima kasih.', 'I just had the honor of reading the proposal you sent over.'],
  K252: ['スケジュール変更[へんこう]の件[けん]、承知[しょうち]いたしました。すぐに社内[しゃない]へ共有[きょうゆう]します。', 'Perihal perubahan jadwal sudah saya pahami. Akan segera saya bagikan ke tim internal.', 'Understood regarding the schedule change. I will share it internally right away.'],
  K253: ['来週[らいしゅう]の水曜日[すいようび]に、ご挨拶[あいさつ]のため御社[おんしゃ]へ伺[うかが]ってもよろしいでしょうか。', 'Apakah Rabu depan saya diperkenankan berkunjung ke perusahaan Anda untuk bersilaturahmi?', 'May I visit your company next Wednesday to pay my respects?'],
  K254: ['地元[じもと]で採[と]れた新鮮[しんせん]な果物[くだもの]ですので、どうぞお召[め]し上[あ]がりくださいませ。', 'Ini buah segar hasil panen daerah setempat, silakan dinikmati.', 'These are fresh locally harvested fruits—please enjoy them.'],
  K255: ['駅[えき]前[まえ]に新[あたら]しくできた和食[わしょく]レストランをご存[ぞん]じでしょうか。', 'Apakah Anda mengetahui restoran masakan Jepang yang baru buka di depan stasiun?', 'Do you happen to know the new Japanese restaurant in front of the station?'],
  K256: ['来月[らいげつ]の国際[こくさい]展示会[てんじかい]には、アジア各地[かくち]から百社[ひゃくしゃ]以上[いじょう]が参加[さんか]します。', 'Lebih dari seratus perusahaan dari seluruh Asia akan berpartisipasi pada pameran internasional bulan depan.', 'Over a hundred companies from across Asia will participate in next month\'s international expo.'],
  K257: ['関係[かんけい]者[しゃ]全員[ぜんいん]の意見[いけん]が一致[いっち]し、新[しん]プランの採用[さいよう]が決[き]まりました。', 'Pendapat seluruh pihak terkait sepakat bulat, sehingga penerapan rencana baru diputuskan.', 'All stakeholders reached unanimous agreement, and the new plan was adopted.'],
  K258: ['お忙[いそが]しい中[なか]、貴重[きちょう]なご意見[いけん]をお聞[き]かせいただき感謝[かんしゃ]いたします。', 'Terima kasih telah menyampaikan pendapat berharga Anda di tengah kesibukan.', 'Thank you for sharing your valuable opinions despite your busy schedule.'],
  K259: ['どんなに急[いそ]いでいるときでも、メールは丁寧[ていねい]な言葉遣[ことばづか]いを心掛[こころが]けています。', 'Seburu-buru apa pun, saya selalu menjaga pilihan kata yang sopan dalam email.', 'No matter how rushed I am, I always aim for polite wording in my emails.'],
  K260: ['社長[しゃちょう]自[みずか]ら玄関[げんかん]まで出[で]て、海外[かいがい]からの賓客[ひんきゃく]を迎[むか]えました。', 'Direktur sendiri turun ke pintu masuk untuk menyambut tamu kehormatan dari luar negeri.', 'The president went out to the entrance in person to welcome the overseas guests.'],
  K261: ['新[あたら]しい支店[してん]の開設[かいせつ]を祝[いわ]い、地元[じもと]の取引先[とりひきさき]を招[まね]いて歓迎[かんげい]の席[せき]を設[もう]けました。', 'Merayakan pembukaan cabang baru, kami mengundang mitra lokal dalam acara penyambutan.', 'To celebrate opening the new branch, we hosted a welcome reception for local partners.'],
  K262: ['受付[うけつけ]で名札[なふだ]を受[う]け取[と]ったら、係員[かかりいん]の案内[あんない]に従[したが]って会場[かいじょう]へお進[すす]みください。', 'Setelah mengambil tanda pengenal di resepsionis, silakan menuju aula mengikuti arahan petugas.', 'After picking up your badge at reception, please follow staff guidance to the hall.'],
  K263: ['長時間[ちょうじかん]議論[ぎろん]しましたが、結局[けっきょく]最初[さいしょ]の案[あん]が一番[いちばん]現実的[げんじつてき]だという結論[けつろん]になりました。', 'Kami berdiskusi panjang, namun akhirnya disimpulkan bahwa usulan pertama paling realistis.', 'We debated for hours, yet in the end concluded the initial proposal was most practical.'],
  K264: ['取引先[とりひきさき]の希望[きぼう]に応[こた]えて、納品[のうひん]の予定[よてい]を三日[みっか]早[はや]めました。', 'Memenuhi permintaan klien, kami memajukan jadwal pengiriman barang tiga hari lebih awal.', 'In response to the client\'s request, we moved the delivery schedule forward by three days.'],
  K265: ['渋滞[じゅうたい]を避[さ]けるため、朝[あさ]のうちに高速[こうそく]道路[どうろ]に乗[の]って展示[てんじ]会場[かいじょう]へ向[む]かいました。', 'Untuk menghindari macet, kami masuk jalan tol sejak pagi menuju lokasi pameran.', 'To avoid traffic jams, we got on the expressway early in the morning toward the expo venue.'],
  K266: ['重要[じゅうよう]な契約書[けいやくしょ]なので、宛先[あてさき]の住所[じゅうしょ]と部署名[ぶしょめい]を二度[にど]確認[かくにん]しました。', 'Karena ini kontrak penting, saya memeriksa alamat dan nama departemen tujuan dua kali.', 'Since it\'s an important contract, I double-checked the recipient\'s address and department name.'],
  K267: ['見積書[みつもりしょ]とスケジュール表[ひょう]をメールに添付[てんぷ]いたしましたので、ご確認ください。', 'Surat penawaran dan tabel jadwal telah saya lampirkan di email, silakan diperiksa.', 'I have attached the quote and schedule to the email for your confirmation.'],
  K268: ['申込書[もうしこみしょ]の最終[さいしゅう]ページに署名[しょめい]と日付[ひづけ]を記入[きにゅう]して提出[ていしゅつ]しました。', 'Saya mengisi tanda tangan dan tanggal di halaman terakhir formulir lalu menyerahkannya.', 'I wrote my signature and date on the final page of the application and submitted it.'],
  K269: ['「どうぞご遠慮[えんりょ]なくお召[め]し上[あ]がりください」とホストが笑顔[えがお]で勧[すす]めてくれました。', '"Silakan dinikmati tanpa sungkan," tawar tuan rumah sambil tersenyum.', '"Please help yourself without holding back," the host offered with a smile.'],
  K270: ['手配[てはい]ミスのお詫[わ]びとして、次回[じかい]のご注文[ちゅうもん]を特別[とくべつ]割引[わりびき]にいたしました。', 'Sebagai permohonan maaf atas kesalahan pemesanan, kami berikan diskon khusus untuk pesanan berikutnya.', 'As an apology for the arrangement error, we applied a special discount to your next order.'],
};
