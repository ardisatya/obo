// Authored guides; feedback follows the final question and option order in u15-u20.mjs.
export default {
G096: {
        teaching: {
            goal: 'Menjelaskan kegiatan yang sedang berlangsung dengan ています.',
            situation: 'Teman menelepon saat kamu sedang belajar. Kamu dapat mengatakannya dengan:',
            meaning: 'Vています dipakai ketika suatu kegiatan sedang berlangsung pada waktu yang dibicarakan. Bentuk ini tidak hanya menamai kegiatannya, tetapi juga menampilkan proses yang belum selesai saat itu. Kata seperti 今[いま] membantu memperjelas bahwa waktunya adalah sekarang.\n\nBentuk ています berasal dari て形 + います, bukan dari bentuk ます yang langsung diberi ています. Untuk kegiatan rutin atau keadaan hasil perubahan, ています dapat memiliki makna lain; konteks dan jenis kata kerja menentukan penafsirannya.',
            meaningSpotlight: {
                heading: 'Belajar yang benar-benar sedang terjadi',
                interpretation: 'Pada kalimat ini, 今 menentukan waktu “sekarang”, 日本語を menyebut bahan yang dipelajari, dan 勉強しています menyatakan proses belajar yang sedang berjalan. Kalimat ini belum mengatakan kapan kegiatan belajar akan selesai.'
            },
            formation: {
                steps: [
                    {
                        from: '食[た]べる',
                        to: '食[た]べています。',
                        note: 'Bentuk kamus → て形 → ています. Kelompok I mengikuti perubahan akhiran (書く→書いて、読む→読んで); Kelompok II membuang る (食べる→食べて); Kelompok III memakai する→して、来る→来て. Setelah itu semuanya diikuti います.'
                    }
                ],
                rows: [
                    {
                        base: '書[か]く',
                        formed: '書[か]いています。',
                        note: 'Kelompok I: 書[か]く → 書[か]いています. Terapkan て形＋います sesuai perubahan bentuk kelompoknya.'
                    },
                    {
                        base: '読[よ]む',
                        formed: '読[よ]んでいます。',
                        note: 'Kelompok I: 読[よ]む → 読[よ]んでいます. Terapkan て形＋います sesuai perubahan bentuk kelompoknya.'
                    },
                    {
                        base: '食[た]べる',
                        formed: '食[た]べています。',
                        note: 'Kelompok II: 食[た]べる → 食[た]べています. Terapkan て形＋います sesuai perubahan bentuk kelompoknya.'
                    },
                    {
                        base: 'する',
                        formed: 'しています。',
                        note: 'Kelompok III: する → しています. Terapkan て形＋います sesuai perubahan bentuk kelompoknya.'
                    },
                    {
                        base: '来[く]る',
                        formed: '来[き]ています。',
                        note: 'Kelompok III: 来[く]る → 来[き]ています. Terapkan て形＋います sesuai perubahan bentuk kelompoknya.'
                    },
                    {
                        base: '買[か]う',
                        formed: '買[か]っています。',
                        note: 'Kelompok I (う): 買う→買って; う・つ・る berubah menjadi って sebelum います/いません.'
                    },
                    {
                        base: '泳[およ]ぐ',
                        formed: '泳[およ]いでいます。',
                        note: 'Kelompok I (ぐ): 泳ぐ→泳いで; ぐ berubah menjadi いで.'
                    }
                ],
                note: 'Bentuk kamus → て形 → ています. Kelompok I mengikuti perubahan akhiran (書く→書いて、読む→読んで); Kelompok II membuang る (食べる→食べて); Kelompok III memakai する→して、来る→来て. Setelah itu semuanya diikuti います.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Teman menelepon saat kamu sedang belajar.',
                    ja: '今[いま]、日本語[にほんご]を勉強[べんきょう]しています。',
                    translation: 'Sekarang saya sedang belajar bahasa Jepang.',
                    note: 'Gabungan 勉強して + います menunjukkan kegiatan sedang berlangsung, bukan sekadar rencana belajar.'
                },
                {
                    kind: 'dialogue',
                    context: 'Teman menelepon ketika kamu sedang beraktivitas.',
                    ja: 'A：今[いま]、何[なに]をしていますか。\nB：本[ほん]を読[よ]んでいます。',
                    translation: 'A: Sedang apa? B: Sedang membaca buku.',
                    note: 'Pertanyaan 何をしていますか meminta kegiatan saat ini; 読んでいます menjawab bahwa membaca sedang berlangsung.'
                },
                {
                    kind: 'reading',
                    context: 'Aktivitas anggota keluarga di rumah.',
                    ja: '弟[おとうと]は部屋[へや]で寝[ね]ています。母[はは]は料理[りょうり]しています。',
                    translation: 'Adik sedang tidur di kamar. Ibu sedang memasak.',
                    note: '寝ています menunjukkan adik sedang tidur, sedangkan 料理しています menunjukkan ibu sedang memasak pada saat yang dibahas.'
                }
            ],
            usage: {
                when: 'Pakai untuk menjawab “sedang melakukan apa?” saat aktivitas berlangsung.',
                nuance: 'Pada kata kerja kegiatan, bentuk ini biasanya menekankan proses. Bandingkan dengan 勉強します yang lebih mudah dibaca sebagai kebiasaan atau kegiatan yang akan dilakukan.'
            },
            mistakes: [
                {
                    wrong: '勉強[べんきょう]しますています。',
                    right: '今[いま]、日本語[にほんご]を勉強[べんきょう]しています。',
                    reason: 'Gunakan て形＋います: 勉強して＋います, bukan ますています.'
                }
            ],
            contrast: {
                title: 'Sedang berlangsung atau kebiasaan',
                left: {
                    ja: '今[いま]、日本語[にほんご]を勉強[べんきょう]しています。',
                    translation: 'Sekarang saya sedang belajar bahasa Jepang.',
                    note: '勉強しています menyebut kegiatan yang sedang berjalan sekarang.'
                },
                right: {
                    ja: '毎日[まいにち]、日本語[にほんご]を勉強[べんきょう]します。',
                    translation: 'Saya belajar bahasa Jepang setiap hari.',
                    note: '勉強します dengan 毎日 menyebut rutinitas, tidak harus sedang dilakukan saat berbicara.'
                },
                takeaway: 'Penanda waktu dan ています membantu membedakan proses saat ini dari kebiasaan.'
            },
            summary: [
                'て形 + います dapat menyatakan kegiatan yang sedang berlangsung.',
                'Perhatikan pembentukan て形 menurut Kelompok I, II, dan III.',
                'Baca konteks waktu: 今 mendukung arti “sedang”.'
            ],
            production: {
                prompt: 'Teman menelepon ketika kamu sedang memasak. Tulis satu kalimat untuk menjelaskan kegiatanmu.',
                sample: '今[いま]、料理[りょうり]しています。',
                translation: 'Sekarang saya sedang memasak.',
                note: 'Ubah 料理する menjadi 料理しています; gunakan 今 bila ingin menegaskan waktu sekarang.'
            }
        },
        questionFeedback: [
            [
                'Tepat. 勉強しています menyoroti proses belajar yang berlangsung saat ini, bukan kebiasaan belajar setiap hari.',
                'Bentuk ini kurang tepat. Gunakan て形＋います: 勉強して＋います, bukan ますています.',
                'Kalimat ini berarti “Saya belajar bahasa Jepang setiap hari.”, berbeda dengan makna yang ditanyakan.',
                'Bentuk “読[よ]んでいます。” merupakan contoh lain dan tidak menyatakan makna spesifik yang diminta.'
            ],
            [
                'Tidak tepat. Vています（進行） mempunyai konstruksi dan fungsi tertentu; perubahan harus mengikuti contoh formasi.',
                'Tepat. Vています dapat menyatakan tindakan yang tengah berlangsung. Bentuknya Vて＋います; kata 今 sering membantu menunjukkan makna progresif.',
                'Tidak tepat. Gunakan て形＋います: 勉強して＋います, bukan ますています.',
                'Tidak sama: ています dengan 今 menekankan proses saat ini; ます dengan 毎日 menunjukkan kebiasaan.'
            ],
            [
                'Bentuk ini tidak disarankan. Gunakan て形＋います: 勉強して＋います, bukan ますています.',
                'Bentuk “読[よ]んでいます。” tidak menyampaikan makna pembanding yang diminta.',
                'Benar. “毎日[まいにち]、日本語[にほんご]を勉強[べんきょう]します。” cocok dengan makna yang diminta. ています dengan 今 menekankan proses saat ini; ます dengan 毎日 menunjukkan kebiasaan.',
                'Bukan pilihan ini. “今[いま]、日本語[にほんご]を勉強[べんきょう]しています。” berarti “Sekarang saya sedang belajar bahasa Jepang.”.'
            ]
        ]
    },
    G097: {
        teaching: {
            goal: 'Menyatakan kebiasaan yang berulang dengan ています.',
            situation: 'Kamu menjelaskan pekerjaan yang sudah lama dijalani. Kamu dapat mengatakannya dengan:',
            meaning: 'Vています juga dapat menggambarkan pekerjaan, kebiasaan, atau kegiatan yang berlangsung secara berulang dalam suatu periode. Artinya tidak selalu “sedang melakukan itu persis sekarang”. Misalnya, seseorang yang bekerja di bank tetap dapat mengatakan 働いています ketika sedang berada di rumah.\n\nPola bentuknya sama dengan ています untuk kegiatan yang berlangsung; perbedaannya muncul dari konteks seperti pekerjaan, tempat tinggal, dan frekuensi 毎週[まいしゅう].',
            meaningSpotlight: {
                heading: 'Pekerjaan yang terus dijalani',
                interpretation: 'Dalam kalimat ini, 私は adalah topik, 銀行で menunjukkan tempat bekerja, dan 働いています menggambarkan pekerjaan yang dijalani. Kalimat itu bukan pernyataan bahwa pembicara sedang bekerja di bank pada detik ia berbicara.'
            },
            formation: {
                steps: [
                    {
                        from: '住[す]む',
                        to: '住[す]んでいます。',
                        note: 'Gunakan て形 + います untuk kegiatan berkelanjutan: 働く→働いています (I), 教える→教えています (II), 勉強する→勉強しています dan 来る→来ています (III). Penanda waktu seperti 毎週 menuntun pembacaan sebagai kebiasaan.'
                    }
                ],
                rows: [
                    {
                        base: '働[はたら]く',
                        formed: '働[はたら]いています。',
                        note: 'Kelompok I: 働[はたら]く → 働[はたら]いています. Terapkan て形＋います sesuai perubahan bentuk kelompoknya.'
                    },
                    {
                        base: '教[おし]える',
                        formed: '教[おし]えています。',
                        note: 'Kelompok II: 教[おし]える → 教[おし]えています. Terapkan て形＋います sesuai perubahan bentuk kelompoknya.'
                    },
                    {
                        base: '勉強[べんきょう]する',
                        formed: '勉強[べんきょう]しています。',
                        note: 'Kelompok III: 勉強[べんきょう]する → 勉強[べんきょう]しています. Terapkan て形＋います sesuai perubahan bentuk kelompoknya.'
                    },
                    {
                        base: '毎週[まいしゅう]来[く]る',
                        formed: '毎週[まいしゅう]来[き]ています。',
                        note: 'Kelompok III: 毎週[まいしゅう]来[く]る → 毎週[まいしゅう]来[き]ています. Terapkan て形＋います sesuai perubahan bentuk kelompoknya.'
                    }
                ],
                note: 'Gunakan て形 + います untuk kegiatan berkelanjutan: 働く→働いています (I), 教える→教えています (II), 勉強する→勉強しています dan 来る→来ています (III). Penanda waktu seperti 毎週 menuntun pembacaan sebagai kebiasaan.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu menjelaskan pekerjaan yang sudah lama dijalani.',
                    ja: '私[わたし]は銀行[ぎんこう]で働[はたら]いています。',
                    translation: 'Saya bekerja di bank.',
                    note: '働いています menyatakan pekerjaan atau keadaan bekerja yang berlanjut dari waktu ke waktu.'
                },
                {
                    kind: 'dialogue',
                    context: 'Berkenalan dan menanyakan tempat bekerja.',
                    ja: 'A：どこで働[はたら]いていますか。\nB：東京[とうきょう]で働[はたら]いています。',
                    translation: 'A: Bekerja di mana? B: Di Tokyo.',
                    note: 'Pertanyaan どこで membatasi informasi pada lokasi; jawaban 東京で働いています menyebut tempat kerja, bukan kegiatan sesaat.'
                },
                {
                    kind: 'reading',
                    context: 'Catatan kebiasaan belajar mingguan.',
                    ja: '毎週[まいしゅう]、日本語[にほんご]を勉強[べんきょう]しています。週末[しゅうまつ]も復習[ふくしゅう]します。',
                    translation: 'Setiap minggu saya belajar bahasa Jepang. Akhir pekan juga mengulang.',
                    note: '毎週 menunjukkan pengulangan, sehingga 勉強しています menjelaskan kebiasaan yang dijaga secara berkelanjutan.'
                }
            ],
            usage: {
                when: 'Pakai saat menjelaskan pekerjaan, rutinitas yang terus dilakukan, atau aktivitas yang berulang.',
                nuance: 'Pembicara mungkin sedang beristirahat ketika mengatakan 働いています. Jika ingin menunjukkan kegiatan yang tengah dilakukan, tambahkan konteks seperti 今.'
            },
            mistakes: [
                {
                    wrong: '毎日[まいにち]働[はたら]いている今[いま]。',
                    right: '私[わたし]は銀行[ぎんこう]で働[はたら]いています。',
                    reason: 'Urutan ini tidak membentuk kalimat alami untuk menjelaskan pekerjaan; gunakan 働いています sebagai predikat.'
                }
            ],
            contrast: {
                title: 'Rutinitas atau kegiatan saat ini',
                left: {
                    ja: '私[わたし]は銀行[ぎんこう]で働[はたら]いています。',
                    translation: 'Saya bekerja di bank.',
                    note: '銀行で働いています mengidentifikasi pekerjaan yang dijalani.'
                },
                right: {
                    ja: '今[いま]、書類[しょるい]を書[か]いています。',
                    translation: 'Sekarang saya sedang menulis dokumen.',
                    note: '今、書類を書いています menggambarkan kegiatan menulis dokumen yang sedang terjadi.'
                },
                takeaway: 'Bentuknya sama; informasi waktu dan jenis kegiatan menentukan arti ています.'
            },
            summary: [
                'ています dapat menyatakan kebiasaan atau pekerjaan yang berkelanjutan.',
                'Bentuknya tetap て形 + います untuk semua kelompok kata kerja.',
                'Konteks frekuensi atau pekerjaan membedakannya dari kegiatan sesaat.'
            ],
            production: {
                prompt: 'Tuliskan satu kalimat tentang kegiatan rutin yang kamu lakukan setiap minggu.',
                sample: '毎週[まいしゅう]、日本語[にほんご]を勉強[べんきょう]しています。',
                translation: 'Setiap minggu saya belajar bahasa Jepang.',
                note: 'Gunakan 毎週 bila konteks rutinnya perlu ditegaskan; ています tidak otomatis bermakna “sedang sekarang”.'
            }
        },
        questionFeedback: [
            [
                'Bentuk “通[かよ]っています。” merupakan contoh lain dan tidak menyatakan makna spesifik yang diminta.',
                'Tepat. 働いています menyatakan pekerjaan sebagai kegiatan berkelanjutan, bukan harus bekerja persis saat kalimat diucapkan.',
                'Bentuk ini kurang tepat. Urutan ini tidak membentuk kalimat alami untuk menjelaskan pekerjaan; gunakan 働いています sebagai predikat.',
                'Kalimat ini berarti “Sekarang saya sedang menulis dokumen.”, berbeda dengan makna yang ditanyakan.'
            ],
            [
                'Tidak sama: っています dapat berarti kebiasaan/keadaan berlanjut atau proses saat ini; konteks yang menentukan.',
                'Tidak tepat. Vています（習慣） mempunyai konstruksi dan fungsi tertentu; perubahan harus mengikuti contoh formasi.',
                'Tepat. Vています tidak selalu berarti “sedang” pada detik ini; dengan konteks pekerjaan, kebiasaan, atau kegiatan berulang, bentuk ini menggambarkan keadaan yang berlanjut dari waktu ke waktu.',
                'Tidak tepat. Urutan ini tidak membentuk kalimat alami untuk menjelaskan pekerjaan; gunakan 働いています sebagai predikat.'
            ],
            [
                'Bukan pilihan ini. “私[わたし]は銀行[ぎんこう]で働[はたら]いています。” berarti “Saya bekerja di bank.”.',
                'Bentuk ini tidak disarankan. Urutan ini tidak membentuk kalimat alami untuk menjelaskan pekerjaan; gunakan 働いています sebagai predikat.',
                'Bentuk “通[かよ]っています。” tidak menyampaikan makna pembanding yang diminta.',
                'Benar. “今[いま]、書類[しょるい]を書[か]いています。” cocok dengan makna yang diminta. っています dapat berarti kebiasaan/keadaan berlanjut atau proses saat ini; konteks yang menentukan.'
            ]
        ]
    },
    G098: {
        teaching: {
            goal: 'Memahami ています sebagai keadaan hasil suatu perubahan.',
            situation: 'Kamu menjelaskan bahwa kamu sudah menikah. Kamu dapat mengatakannya dengan:',
            meaning: 'Sebagian kata kerja menunjukkan perubahan menuju suatu keadaan, misalnya 知る (menjadi tahu), 結婚する (menikah), dan 着る (mengenakan). Bersama ています, fokusnya bisa jatuh pada keadaan hasil perubahan yang masih berlaku, bukan proses perubahannya.\n\nKarena itu 結婚しています berarti “berstatus sudah menikah”, bukan “sedang melangsungkan pernikahan”. Makna ています perlu dibaca bersama sifat kata kerjanya; tidak semua verba membentuk keadaan hasil dengan cara yang sama.',
            meaningSpotlight: {
                heading: 'Hasil perubahan yang masih berlaku',
                interpretation: 'kalimat ini menyampaikan status pembicara sekarang: pernikahan sudah terjadi dan status menikah masih berlaku. 私は menentukan orang yang dibahas, sedangkan 結婚しています menyebut keadaannya.'
            },
            formation: {
                steps: [
                    {
                        from: '知[し]る',
                        to: '知[し]っています。',
                        note: 'Bentuk て形 + います tetap dipakai: 知る→知っています (I), 着る→着ています (II), 結婚する→結婚しています (III). Pembentukan sama seperti pola proses, tetapi bacaan maknanya bergantung verba. 来ています dapat berarti seseorang sudah datang dan berada di tempat.'
                    }
                ],
                rows: [
                    {
                        base: '知[し]る',
                        formed: '知[し]っています。',
                        note: 'Kelompok I: 知[し]る → 知[し]っています. Terapkan て形＋います (hasil/status bergantung verba) sesuai perubahan bentuk kelompoknya.'
                    },
                    {
                        base: '着[き]る',
                        formed: '着[き]ています。',
                        note: 'Kelompok II: 着[き]る → 着[き]ています. Terapkan て形＋います (hasil/status bergantung verba) sesuai perubahan bentuk kelompoknya.'
                    },
                    {
                        base: '結婚[けっこん]する',
                        formed: '結婚[けっこん]しています。',
                        note: 'Kelompok III: 結婚[けっこん]する → 結婚[けっこん]しています. Terapkan て形＋います (hasil/status bergantung verba) sesuai perubahan bentuk kelompoknya.'
                    },
                    {
                        base: '来[く]る',
                        formed: '来[き]ています。',
                        note: 'Kelompok III (来る): 来ています dapat menggambarkan sudah datang dan kini berada di tempat, bila konteks mendukung.'
                    }
                ],
                note: 'Bentuk て形 + います tetap dipakai: 知る→知っています (I), 着る→着ています (II), 結婚する→結婚しています (III). Pembentukan sama seperti pola proses, tetapi bacaan maknanya bergantung verba. 来ています dapat berarti seseorang sudah datang dan berada di tempat.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu menjelaskan bahwa kamu sudah menikah.',
                    ja: '私[わたし]は結婚[けっこん]しています。',
                    translation: 'Saya sudah menikah.',
                    note: '結婚しています menyatakan status setelah peristiwa menikah, bukan berlangsungnya upacara.'
                },
                {
                    kind: 'dialogue',
                    context: 'Memastikan apakah seseorang mengenal orang lain.',
                    ja: 'A：その人[ひと]を知[し]っていますか。\nB：はい、知[し]っています。',
                    translation: 'A: Kenal orang itu? B: Ya, saya kenal.',
                    note: '知っています menandai keadaan sudah mengetahui orang itu; untuk menyatakan belum tahu, lazimnya gunakan 知りません.'
                },
                {
                    kind: 'reading',
                    context: 'Informasi singkat tentang keluarga.',
                    ja: '兄[あに]は結婚[けっこん]しています。今[いま]、大阪[おおさか]に住[す]んでいます。',
                    translation: 'Kakak laki-laki saya sudah menikah. Sekarang tinggal di Osaka.',
                    note: '結婚しています memberi status kakak, dan 住んでいます menyebut tempat tinggal yang masih berlaku.'
                }
            ],
            usage: {
                when: 'Pakai untuk menjelaskan status atau keadaan yang merupakan hasil tindakan atau perubahan.',
                nuance: 'Kata kerja seperti 知る memiliki pemakaian khusus: negatif keadaan “tidak tahu” biasanya 知りません, bukan 知っていません dalam konteks biasa.'
            },
            mistakes: [
                {
                    wrong: '今[いま]、結婚[けっこん]します。',
                    right: '私[わたし]は結婚[けっこん]しています。',
                    reason: 'Ini berarti akan/berniat menikah sekarang, bukan secara langsung memberi tahu status sudah menikah.'
                }
            ],
            contrast: {
                title: 'Status sekarang atau peristiwa lampau',
                left: {
                    ja: '私[わたし]は結婚[けっこん]しています。',
                    translation: 'Saya sudah menikah.',
                    note: '結婚しています menunjukkan bahwa status menikah masih berlaku.'
                },
                right: {
                    ja: '昨日[きのう]、結婚[けっこん]しました。',
                    translation: 'Kemarin saya menikah.',
                    note: '結婚しました hanya melaporkan peristiwa menikah yang telah terjadi.'
                },
                takeaway: 'Lampau ました berfokus pada kejadian; ています dapat menyoroti hasilnya sekarang.'
            },
            summary: [
                'て形 + います dapat menandai hasil perubahan yang masih berlaku.',
                'Jenis kata kerja menentukan apakah artinya proses atau status.',
                '結婚しています menekankan status; 結婚しました menekankan kejadian.'
            ],
            production: {
                prompt: 'Tulis satu kalimat yang menjelaskan status seseorang yang sudah menikah.',
                sample: '姉[あね]は結婚[けっこん]しています。',
                translation: 'Kakak perempuan saya sudah menikah.',
                note: 'Pilih 結婚しています untuk menyatakan status yang masih berlaku, bukan hanya tanggal peristiwa.'
            }
        },
        questionFeedback: [
            [
                'Kalimat ini berarti “Kemarin saya menikah.”, berbeda dengan makna yang ditanyakan.',
                'Bentuk “結婚[けっこん]しています。” merupakan contoh lain dan tidak menyatakan makna spesifik yang diminta.',
                'Tepat. 結婚しています menyatakan status menikah sekarang; tidak berarti upacara pernikahan sedang berlangsung.',
                'Bentuk ini kurang tepat. Ini berarti akan/berniat menikah sekarang, bukan secara langsung memberi tahu status sudah menikah.'
            ],
            [
                'Tidak tepat. Ini berarti akan/berniat menikah sekarang, bukan secara langsung memberi tahu status sudah menikah.',
                'Tidak sama: しました menyatakan peristiwa lampau; しています menyatakan keadaan hasil yang masih ada.',
                'Tidak tepat. Vています（結果状態） mempunyai konstruksi dan fungsi tertentu; perubahan harus mengikuti contoh formasi.',
                'Tepat. Pada verba yang menyatakan perubahan keadaan, Vています dapat menunjukkan hasil yang masih berlaku, bukan proses yang sedang berlangsung. Misalnya 結婚しています atau 知っています.'
            ],
            [
                'Benar. “昨日[きのう]、結婚[けっこん]しました。” cocok dengan makna yang diminta. しました menyatakan peristiwa lampau; しています menyatakan keadaan hasil yang masih ada.',
                'Bukan pilihan ini. “私[わたし]は結婚[けっこん]しています。” berarti “Saya sudah menikah.”.',
                'Bentuk ini tidak disarankan. Ini berarti akan/berniat menikah sekarang, bukan secara langsung memberi tahu status sudah menikah.',
                'Bentuk “結婚[けっこん]しています。” tidak menyampaikan makna pembanding yang diminta.'
            ]
        ]
    },
    G099: {
        teaching: {
            goal: 'Menyangkal keadaan atau aktivitas dengan ていません.',
            situation: 'Kamu ditanya apakah sekarang sedang menonton televisi. Kamu dapat mengatakannya dengan:',
            meaning: 'Vていません adalah bentuk negatif sopan dari Vています. Untuk kata kerja kegiatan, pola ini menyatakan bahwa suatu aktivitas tidak sedang berlangsung pada waktu yang dibicarakan. Ini berbeda dari Vません yang sering digunakan untuk kebiasaan, keputusan, atau tindakan yang tidak dilakukan.\n\nBentuk negatif di sini berada pada います → いません; て形 kata kerjanya tidak diubah kembali. Dengan kata kerja yang mengungkapkan keadaan hasil, arti negatif juga harus dibaca sesuai konteks.',
            meaningSpotlight: {
                heading: 'Menyangkal kegiatan yang sedang berlangsung',
                interpretation: 'Pada kalimat ini, 今 membatasi pernyataan pada saat ini. 見ていません memberi informasi bahwa kegiatan menonton televisi tidak sedang berlangsung, bukan bahwa pembicara tidak pernah menonton televisi.'
            },
            formation: {
                steps: [
                    {
                        from: '食[た]べています',
                        to: '食[た]べていません。',
                        note: 'Buat て形 terlebih dahulu, kemudian tambahkan いません: 書く→書いていません (I), 食べる→食べていません (II), する→していません / 来る→来ていません (III). Jika sudah memiliki ています, ubah hanya います menjadi いません.'
                    }
                ],
                rows: [
                    {
                        base: '書[か]く',
                        formed: '書[か]いていません。',
                        note: 'Kelompok I: 書[か]く → 書[か]いていません. Terapkan て形＋いません sesuai perubahan bentuk kelompoknya.'
                    },
                    {
                        base: '読[よ]む',
                        formed: '読[よ]んでいません。',
                        note: 'Kelompok I: 読[よ]む → 読[よ]んでいません. Terapkan て形＋いません sesuai perubahan bentuk kelompoknya.'
                    },
                    {
                        base: '食[た]べる',
                        formed: '食[た]べていません。',
                        note: 'Kelompok II: 食[た]べる → 食[た]べていません. Terapkan て形＋いません sesuai perubahan bentuk kelompoknya.'
                    },
                    {
                        base: 'する',
                        formed: 'していません。',
                        note: 'Kelompok III: する → していません. Terapkan て形＋いません sesuai perubahan bentuk kelompoknya.'
                    },
                    {
                        base: '来[く]る',
                        formed: '来[き]ていません。',
                        note: 'Kelompok III: 来[く]る → 来[き]ていません. Terapkan て形＋いません sesuai perubahan bentuk kelompoknya.'
                    },
                    {
                        base: '買[か]う',
                        formed: '買[か]っていません。',
                        note: 'Kelompok I (う): 買う→買って; う・つ・る berubah menjadi って sebelum います/いません.'
                    },
                    {
                        base: '泳[およ]ぐ',
                        formed: '泳[およ]いでいません。',
                        note: 'Kelompok I (ぐ): 泳ぐ→泳いで; ぐ berubah menjadi いで.'
                    }
                ],
                note: 'Buat て形 terlebih dahulu, kemudian tambahkan いません: 書く→書いていません (I), 食べる→食べていません (II), する→していません / 来る→来ていません (III). Jika sudah memiliki ています, ubah hanya います menjadi いません.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu ditanya apakah sekarang sedang menonton televisi.',
                    ja: '今[いま]、テレビを見[み]ていません。',
                    translation: 'Sekarang saya tidak sedang menonton televisi.',
                    note: '見ていません menyangkal aktivitas menonton yang sedang berlangsung pada waktu sekarang.'
                },
                {
                    kind: 'dialogue',
                    context: 'Teman menanyakan apakah kamu sudah tidur.',
                    ja: 'A：今[いま]、寝[ね]ていますか。\nB：いいえ、寝[ね]ていません。',
                    translation: 'A: Sedang tidur? B: Tidak.',
                    note: '寝ていません membantah dugaan bahwa kamu sedang tidur; tidak menyatakan kebiasaan tidur secara umum.'
                },
                {
                    kind: 'reading',
                    context: 'Mengamati cuaca dari jendela.',
                    ja: '今[いま]、雨[あめ]は降[ふ]っていません。空[そら]は明[あか]るいです。',
                    translation: 'Sekarang tidak sedang hujan. Langit cerah.',
                    note: '降っていません mengatakan hujan tidak sedang turun, dan kalimat tentang langit memberi keadaan pendukung.'
                }
            ],
            usage: {
                when: 'Pakai untuk menyatakan bahwa suatu kegiatan tidak sedang terjadi dalam situasi tertentu.',
                nuance: 'Jangan menyimpulkan “tidak pernah” dari ていません saja. Untuk kebiasaan negatif, bentuk Vません dan kata frekuensi bisa lebih cocok.'
            },
            mistakes: [
                {
                    wrong: '見[み]てませんいます。',
                    right: '今[いま]、テレビを見[み]ていません。',
                    reason: 'Negasi ditempatkan pada います menjadi いません: 見ていません.'
                }
            ],
            contrast: {
                title: 'Tidak sedang atau tidak biasa',
                left: {
                    ja: '今[いま]、テレビを見[み]ていません。',
                    translation: 'Sekarang saya tidak sedang menonton televisi.',
                    note: '今、テレビを見ていません membicarakan aktivitas saat ini.'
                },
                right: {
                    ja: 'テレビを見[み]ません。',
                    translation: 'Saya tidak menonton TV.',
                    note: 'テレビを見ません dapat menyatakan kebiasaan tidak menonton atau keputusan tidak menonton.'
                },
                takeaway: 'Pilih ていません untuk menyangkal proses; pilih ません sesuai kebiasaan atau keputusan.'
            },
            summary: [
                'ていません adalah negatif sopan dari ています.',
                'Pertahankan て形 dan ubah います → いません.',
                'Makna “tidak sedang” berbeda dari kebiasaan “tidak melakukan”.'
            ],
            production: {
                prompt: 'Jawab dengan sopan bahwa kamu tidak sedang membaca buku sekarang.',
                sample: '今[いま]、本[ほん]を読[よ]んでいません。',
                translation: 'Sekarang saya tidak sedang membaca buku.',
                note: 'Gunakan 読んでいません, bukan 読みません, bila maksudnya hanya aktivitas saat ini.'
            }
        },
        questionFeedback: [
            [
                'Bentuk ini kurang tepat. Negasi ditempatkan pada います menjadi いません: 見ていません.',
                'Kalimat ini berarti “Saya tidak menonton TV.”, berbeda dengan makna yang ditanyakan.',
                'Bentuk “働[はたら]いていません。” merupakan contoh lain dan tidak menyatakan makna spesifik yang diminta.',
                'Tepat. 今 memperjelas bahwa aktivitas menonton tidak sedang terjadi saat ini.'
            ],
            [
                'Tepat. Vていません adalah bentuk sopan negatif dari Vています. Sesuai jenis kata kerja dan konteks, bentuk ini dapat menyangkal proses berlangsung atau keadaan berkelanjutan.',
                'Tidak tepat. Negasi ditempatkan pada います menjadi いません: 見ていません.',
                'Tidak sama: ません menyangkal nonlampau biasa/kebiasaan; ていません dapat menegaskan tidak sedang berlangsung.',
                'Tidak tepat. Vていません mempunyai konstruksi dan fungsi tertentu; perubahan harus mengikuti contoh formasi.'
            ],
            [
                'Bentuk “働[はたら]いていません。” tidak menyampaikan makna pembanding yang diminta.',
                'Benar. “テレビを見[み]ません。” cocok dengan makna yang diminta. ません menyangkal nonlampau biasa/kebiasaan; ていません dapat menegaskan tidak sedang berlangsung.',
                'Bukan pilihan ini. “今[いま]、テレビを見[み]ていません。” berarti “Sekarang saya tidak sedang menonton televisi.”.',
                'Bentuk ini tidak disarankan. Negasi ditempatkan pada います menjadi いません: 見ていません.'
            ]
        ]
    },
    G100: {
        teaching: {
            goal: 'Menyatakan suka melakukan suatu kegiatan dengan のが好き.',
            situation: 'Kamu menceritakan hobi membaca. Kamu dapat mengatakannya dengan:',
            meaning: 'Vるのが好きです menyatakan bahwa suatu kegiatan menjadi hal yang disukai. の setelah klausa kata kerja mengubah “melakukan sesuatu” menjadi satu kesatuan yang dapat dinilai dengan 好きです. Bentuk yang dipakai di depan の ialah bentuk biasa nonlampau, bukan bentuk ます.\n\nPartikel が menandai hal yang disukai; は dapat dipakai untuk menyatakan topik orang yang memiliki kesukaan tersebut. Pola ini berbeda dari Nが好きです, yang menyebut benda atau kategori sebagai objek kesukaan.',
            meaningSpotlight: {
                heading: 'Membaca sebagai kegiatan yang disukai',
                interpretation: 'Dalam kalimat ini, 私は menetapkan pembicara sebagai topik. 本を読む adalah kegiatan membaca buku; の mengubah seluruh kegiatan itu menjadi hal yang dinilai, dan が好きです menyatakan bahwa kegiatan tersebut disukai.'
            },
            formation: {
                steps: [
                    {
                        from: '泳[およ]ぐ',
                        to: '泳[およ]ぐのが好[す]きです。',
                        note: 'Susun [klausa bentuk biasa nonlampau] + の + が好きです. Kelompok I memakai 読む・書く, Kelompok II memakai 食べる, dan Kelompok III memakai する・来る tanpa perubahan tambahan sebelum の.'
                    }
                ],
                rows: [
                    {
                        base: '書[か]く',
                        formed: '書[か]くのが好[す]きです。',
                        note: 'Kelompok I: 書[か]く → 書[か]くのが好[す]きです. Terapkan bentuk kamus＋のが好きです sesuai perubahan bentuk kelompoknya.'
                    },
                    {
                        base: '読[よ]む',
                        formed: '読[よ]むのが好[す]きです。',
                        note: 'Kelompok I: 読[よ]む → 読[よ]むのが好[す]きです. Terapkan bentuk kamus＋のが好きです sesuai perubahan bentuk kelompoknya.'
                    },
                    {
                        base: '食[た]べる',
                        formed: '食[た]べるのが好[す]きです。',
                        note: 'Kelompok II: 食[た]べる → 食[た]べるのが好[す]きです. Terapkan bentuk kamus＋のが好きです sesuai perubahan bentuk kelompoknya.'
                    },
                    {
                        base: 'する',
                        formed: 'するのが好[す]きです。',
                        note: 'Kelompok III: する → するのが好[す]きです. Terapkan bentuk kamus＋のが好きです sesuai perubahan bentuk kelompoknya.'
                    },
                    {
                        base: '来[く]る',
                        formed: '来[く]るのが好[す]きです。',
                        note: 'Kelompok III: 来[く]る → 来[く]るのが好[す]きです. Terapkan bentuk kamus＋のが好きです sesuai perubahan bentuk kelompoknya.'
                    }
                ],
                note: 'Susun [klausa bentuk biasa nonlampau] + の + が好きです. Kelompok I memakai 読む・書く, Kelompok II memakai 食べる, dan Kelompok III memakai する・来る tanpa perubahan tambahan sebelum の.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu menceritakan hobi membaca.',
                    ja: '私[わたし]は本[ほん]を読[よ]むのが好[す]きです。',
                    translation: 'Saya suka membaca buku.',
                    note: 'Yang disukai adalah kegiatan 読む, bukan hanya benda 本; fungsi ini muncul setelah penambahan の.'
                },
                {
                    kind: 'dialogue',
                    context: 'Dua teman membicarakan hobi.',
                    ja: 'A：何[なに]をするのが好[す]きですか。\nB：絵[え]を描[か]くのが好[す]きです。',
                    translation: 'A: Suka melakukan apa? B: Saya suka menggambar.',
                    note: '絵を描くの menjadikan menggambar sebagai kegiatan yang disukai, lalu が好きです menyatakan penilaiannya.'
                },
                {
                    kind: 'reading',
                    context: 'Catatan singkat tentang hobi kakak.',
                    ja: '姉[あね]は料理[りょうり]するのが好[す]きです。日曜日[にちようび]によく作[つく]ります。',
                    translation: 'Kakak perempuan saya suka memasak. Hari Minggu sering membuat masakan.',
                    note: '料理するのが好き menggambarkan kesukaan memasak, sedangkan kalimat kedua memperlihatkan contoh kegiatan yang dilakukannya.'
                }
            ],
            usage: {
                when: 'Pakai ketika menyebut suka melakukan kegiatan, termasuk hobi atau aktivitas sehari-hari.',
                nuance: 'Suka suatu kegiatan tidak otomatis menyatakan mahir melakukannya. の bisa menominalkan klausa lebih panjang, bukan hanya satu kata kerja.'
            },
            mistakes: [
                {
                    wrong: '本[ほん]を読[よ]むが好[す]きです。',
                    right: '私[わたし]は本[ほん]を読[よ]むのが好[す]きです。',
                    reason: 'Klausa kata kerja tidak langsung diikuti が好き; nominasikan dengan の: 読むのが好き.'
                }
            ],
            contrast: {
                title: 'Menyukai kegiatan atau bendanya',
                left: {
                    ja: '私[わたし]は本[ほん]を読[よ]むのが好[す]きです。',
                    translation: 'Saya suka membaca buku.',
                    note: '本を読むのが好きです menilai kegiatan membaca buku.'
                },
                right: {
                    ja: '本[ほん]が好[す]きです。',
                    translation: 'Saya suka buku.',
                    note: '本が好きです menilai buku sebagai benda atau kategori yang disukai.'
                },
                takeaway: 'Gunakan Vるの bila fokusnya kegiatan, bukan sekadar objek. '
            },
            summary: [
                'Vるの menjadikan sebuah kegiatan sebagai hal yang dibicarakan.',
                'Gunakan bentuk biasa nonlampau sebelum の, lalu が好きです.',
                'Bedakan kesukaan terhadap kegiatan dari kesukaan terhadap benda.'
            ],
            production: {
                prompt: 'Tulis kegiatan yang kamu sukai saat akhir pekan menggunakan のが好きです.',
                sample: '週末[しゅうまつ]に料理[りょうり]するのが好[す]きです。',
                translation: 'Saya suka memasak pada akhir pekan.',
                note: 'Bentuklah klausa kegiatan dahulu, misalnya 音楽を聞く, lalu tambahkan のが好きです.'
            }
        },
        questionFeedback: [
            [
                'Tepat. 読[よ]むの merujuk pada aktivitas membaca itu sendiri, bukan pada bukunya sebagai barang.',
                'Bentuk ini kurang tepat. Klausa kata kerja tidak langsung diikuti が好き; nominasikan dengan の: 読むのが好き.',
                'Kalimat ini berarti “Saya suka buku.”, berbeda dengan makna yang ditanyakan.',
                'Bentuk “料理[りょうり]するのが好[す]きです。” merupakan contoh lain dan tidak menyatakan makna spesifik yang diminta.'
            ],
            [
                'Tidak tepat. Vるのが好き mempunyai konstruksi dan fungsi tertentu; perubahan harus mengikuti contoh formasi.',
                'Tepat. Vる＋の mengubah klausa kegiatan menjadi sesuatu yang dapat dibicarakan sebagai “hal melakukan V”. Karena 好き biasanya memakai が, hasilnya Vるのが好きです.',
                'Tidak tepat. Klausa kata kerja tidak langsung diikuti が好き; nominasikan dengan の: 読むのが好き.',
                'Tidak sama: Nが好き menyukai benda; Vるのが好き menyukai aktivitas.'
            ],
            [
                'Bentuk ini tidak disarankan. Klausa kata kerja tidak langsung diikuti が好き; nominasikan dengan の: 読むのが好き.',
                'Bentuk “料理[りょうり]するのが好[す]きです。” tidak menyampaikan makna pembanding yang diminta.',
                'Benar. “本[ほん]が好[す]きです。” cocok dengan makna yang diminta. Nが好き menyukai benda; Vるのが好き menyukai aktivitas.',
                'Bukan pilihan ini. “私[わたし]は本[ほん]を読[よ]むのが好[す]きです。” berarti “Saya suka membaca buku.”.'
            ]
        ]
    },
    G101: {
        teaching: {
            goal: 'Menyatakan kegiatan yang belum selesai dengan まだ〜ていません.',
            situation: 'Kamu ditanya apakah sudah mengerjakan PR. Kamu dapat mengatakannya dengan:',
            meaning: 'まだ + Vていません menyatakan sesuatu belum terjadi, belum selesai, atau belum mencapai keadaan yang diharapkan sampai saat pembicaraan. まだ membawa makna “masih belum”; karena itu, bentuk ini sering muncul saat menanggapi pertanyaan もう〜ましたか (“sudah ...?”).\n\nUntuk pekerjaan yang belum selesai, verbanya harus sesuai: 終わっていません berarti “belum selesai”, sedangkan 食べていません berarti “belum makan”. Jangan mengartikan seluruh pola sebagai “sedang tidak melakukan”; まだ menambahkan nuansa waktu yang belum terpenuhi.',
            meaningSpotlight: {
                heading: 'Belum selesai sampai sekarang',
                interpretation: 'Kalimat ini menyatakan PR sebagai topik, sementara まだ終わっていません menjelaskan bahwa status selesai belum tercapai hingga sekarang. Kalimat tidak berarti PR tersebut tidak akan pernah selesai.'
            },
            formation: {
                steps: [
                    {
                        from: '食[た]べる',
                        to: 'まだ食[た]べていません。',
                        note: 'Susun まだ + [Vて形 + いません]. Contoh: 書く→まだ書いていません (I), 食べる→まだ食べていません (II), する→まだしていません / 来る→まだ来ていません (III). Untuk “belum selesai”, pilih 終わる→終わっていません.'
                    }
                ],
                rows: [
                    {
                        base: '書[か]く',
                        formed: 'まだ書[か]いていません。',
                        note: 'Kelompok I: 書[か]く → まだ書[か]いていません. Terapkan て形＋いません dengan まだ sesuai perubahan bentuk kelompoknya.'
                    },
                    {
                        base: '読[よ]む',
                        formed: 'まだ読[よ]んでいません。',
                        note: 'Kelompok I: 読[よ]む → まだ読[よ]んでいません. Terapkan て形＋いません dengan まだ sesuai perubahan bentuk kelompoknya.'
                    },
                    {
                        base: '食[た]べる',
                        formed: 'まだ食[た]べていません。',
                        note: 'Kelompok II: 食[た]べる → まだ食[た]べていません. Terapkan て形＋いません dengan まだ sesuai perubahan bentuk kelompoknya.'
                    },
                    {
                        base: 'する',
                        formed: 'まだしていません。',
                        note: 'Kelompok III: する → まだしていません. Terapkan て形＋いません dengan まだ sesuai perubahan bentuk kelompoknya.'
                    },
                    {
                        base: '来[く]る',
                        formed: 'まだ来[き]ていません。',
                        note: 'Kelompok III: 来[く]る → まだ来[き]ていません. Terapkan て形＋いません dengan まだ sesuai perubahan bentuk kelompoknya.'
                    }
                ],
                note: 'Susun まだ + [Vて形 + いません]. Contoh: 書く→まだ書いていません (I), 食べる→まだ食べていません (II), する→まだしていません / 来る→まだ来ていません (III). Untuk “belum selesai”, pilih 終わる→終わっていません.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu ditanya apakah sudah mengerjakan PR.',
                    ja: '宿題[しゅくだい]はまだ終[お]わっていません。',
                    translation: 'PR saya belum selesai.',
                    note: 'まだ menambahkan gagasan bahwa penyelesaian PR masih dinantikan atau belum tercapai.'
                },
                {
                    kind: 'dialogue',
                    context: 'Percakapan setelah ditanya apakah sudah makan siang.',
                    ja: 'A：もう昼[ひる]ご飯[はん]を食[た]べましたか。\nB：いいえ、まだ食[た]べていません。',
                    translation: 'A: Sudah makan siang? B: Belum.',
                    note: 'Pertanyaan memakai もう〜ましたか, sedangkan jawaban まだ食べていません mengungkap bahwa makan siang belum dilakukan.'
                },
                {
                    kind: 'reading',
                    context: 'Catatan perkembangan membaca buku.',
                    ja: '本[ほん]を読[よ]んでいます。でも、まだ全部[ぜんぶ]読[よ]んでいません。',
                    translation: 'Saya sedang membaca buku. Tetapi belum membaca semuanya.',
                    note: '読んでいます menyebut kegiatan membaca yang berlangsung; まだ全部読んでいません menegaskan bahwa seluruh isi buku belum tuntas.'
                }
            ],
            usage: {
                when: 'Pakai saat menjawab pertanyaan tentang sesuatu yang sudah atau belum selesai.',
                nuance: 'まだ〜ていません sering mengisyaratkan kemungkinan hal itu akan dilakukan nanti, tetapi bukan janji pasti.'
            },
            mistakes: [
                {
                    wrong: 'まだ終[お]わりました。',
                    right: '宿題[しゅくだい]はまだ終[お]わっていません。',
                    reason: 'まだ dengan pernyataan sudah selesai biasanya bertentangan; gunakan まだ終わっていません untuk “belum”.'
                }
            ],
            contrast: {
                title: 'Belum selesai atau sudah selesai',
                left: {
                    ja: '宿題[しゅくだい]はまだ終[お]わっていません。',
                    translation: 'PR saya belum selesai.',
                    note: 'まだ終わっていません menyatakan penyelesaian PR belum tercapai.'
                },
                right: {
                    ja: '宿題[しゅくだい]はもう終[お]わりました。',
                    translation: 'PR saya sudah selesai.',
                    note: 'もう終わりました menyatakan PR telah selesai.'
                },
                takeaway: 'まだ + negatif berlawanan dengan もう + lampau positif untuk status pencapaian.'
            },
            summary: [
                'まだ〜ていません berarti sesuatu belum terjadi atau belum selesai.',
                'Bentuk dasarnya て形 + いません untuk semua kelompok verba.',
                'Pasangkan dengan pertanyaan もう〜ましたか dan jawaban yang sesuai.'
            ],
            production: {
                prompt: 'Sampaikan bahwa kamu belum mengerjakan laporan yang diminta.',
                sample: 'レポートはまだ書[か]いていません。',
                translation: 'Saya belum menulis laporan.',
                note: 'Pilih kata kerja sesuai maksud: まだ書いていません untuk laporan yang belum ditulis, bukan otomatis 終わっていません.'
            }
        },
        questionFeedback: [
            [
                'Bentuk “まだ届[とど]いていません。” merupakan contoh lain dan tidak menyatakan makna spesifik yang diminta.',
                'Tepat. まだ menekankan “sampai saat ini belum”, sementara 終わっていません menyebut status belum selesai.',
                'Bentuk ini kurang tepat. まだ dengan pernyataan sudah selesai biasanya bertentangan; gunakan まだ終わっていません untuk “belum”.',
                'Kalimat ini berarti “PR saya sudah selesai.”, berbeda dengan makna yang ditanyakan.'
            ],
            [
                'Tidak sama: まだ〜ていません berarti belum; もう〜ました berarti sudah.',
                'Tidak tepat. まだVていません mempunyai konstruksi dan fungsi tertentu; perubahan harus mengikuti contoh formasi.',
                'Tepat. まだ＋Vていません menandai tindakan atau keadaan yang belum tercapai hingga sekarang, dengan kemungkinan berubah kemudian. Ini berbeda dari negatif biasa tanpa まだ.',
                'Tidak tepat. まだ dengan pernyataan sudah selesai biasanya bertentangan; gunakan まだ終わっていません untuk “belum”.'
            ],
            [
                'Bukan pilihan ini. “宿題[しゅくだい]はまだ終[お]わっていません。” berarti “PR saya belum selesai.”.',
                'Bentuk ini tidak disarankan. まだ dengan pernyataan sudah selesai biasanya bertentangan; gunakan まだ終わっていません untuk “belum”.',
                'Bentuk “まだ届[とど]いていません。” tidak menyampaikan makna pembanding yang diminta.',
                'Benar. “宿題[しゅくだい]はもう終[お]わりました。” cocok dengan makna yang diminta. まだ〜ていません berarti belum; もう〜ました berarti sudah.'
            ]
        ]
    },
    G102: {
        teaching: {
            goal: 'Menyatakan tindakan yang sudah dilakukan dengan もう〜ました.',
            situation: 'Kamu memberi tahu teman bahwa kamu sudah sarapan. Kamu dapat mengatakannya dengan:',
            meaning: 'もう + Vました menyatakan bahwa tindakan sudah dilakukan pada waktu pembicaraan atau lebih awal dari batas yang sedang dipertimbangkan. もう memberi nuansa “sudah”, sedangkan Vました adalah bentuk lampau sopan yang menyatakan tindakan terjadi.\n\nPola ini sering dipakai untuk memberi kabar tentang tugas atau kebutuhan yang telah dipenuhi. Dalam percakapan, もう〜ましたか meminta konfirmasi apakah tindakan sudah terlaksana; jawaban negatif yang sesuai sering menggunakan まだ〜ていません.',
            meaningSpotlight: {
                heading: 'Sarapan sudah dilakukan',
                interpretation: 'Kalimat ini mengabarkan bahwa sarapan telah dilakukan. 朝ご飯を adalah hal yang dimakan, 食べました menyatakan tindakan lampau, dan もう menegaskan bahwa pembicara tidak lagi menunggu waktu sarapan.'
            },
            formation: {
                steps: [
                    {
                        from: '行[い]く',
                        to: 'もう行[い]きました。',
                        note: 'Susun もう + Vました. Gunakan bentuk lampau dari ます: 書きます→書きました (I), 食べます→食べました (II), します→しました dan 来ます→来ました (III). もう tidak mengubah konjugasi kata kerja.'
                    }
                ],
                rows: [
                    {
                        base: '書[か]きます',
                        formed: 'もう書[か]きました。',
                        note: 'Kelompok I: 書[か]きます → もう書[か]きました. Terapkan bentuk ました sesuai perubahan bentuk kelompoknya.'
                    },
                    {
                        base: '読[よ]みます',
                        formed: 'もう読[よ]みました。',
                        note: 'Kelompok I: 読[よ]みます → もう読[よ]みました. Terapkan bentuk ました sesuai perubahan bentuk kelompoknya.'
                    },
                    {
                        base: '食[た]べます',
                        formed: 'もう食[た]べました。',
                        note: 'Kelompok II: 食[た]べます → もう食[た]べました. Terapkan bentuk ました sesuai perubahan bentuk kelompoknya.'
                    },
                    {
                        base: 'します',
                        formed: 'もうしました。',
                        note: 'Kelompok III: します → もうしました. Terapkan bentuk ました sesuai perubahan bentuk kelompoknya.'
                    },
                    {
                        base: '来[き]ます',
                        formed: 'もう来[き]ました。',
                        note: 'Kelompok III: 来[き]ます → もう来[き]ました. Terapkan bentuk ました sesuai perubahan bentuk kelompoknya.'
                    }
                ],
                note: 'Susun もう + Vました. Gunakan bentuk lampau dari ます: 書きます→書きました (I), 食べます→食べました (II), します→しました dan 来ます→来ました (III). もう tidak mengubah konjugasi kata kerja.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu memberi tahu teman bahwa kamu sudah sarapan.',
                    ja: 'もう朝[あさ]ご飯[はん]を食[た]べました。',
                    translation: 'Saya sudah sarapan.',
                    note: 'もう menekankan bahwa kegiatan sarapan sudah tercapai, bukan hanya mengabarkan makan pada waktu lampau.'
                },
                {
                    kind: 'dialogue',
                    context: 'Teman menanyakan perkembangan laporan.',
                    ja: 'A：もうレポートを書[か]きましたか。\nB：はい、もう書[か]きました。',
                    translation: 'A: Sudah menulis laporan? B: Ya, sudah.',
                    note: 'もう書きました membenarkan bahwa penulisan laporan telah dilaksanakan; 書きました adalah bentuk lampau sopan.'
                },
                {
                    kind: 'reading',
                    context: 'Pesan keluarga mengenai kepulangan ibu.',
                    ja: '母[はは]はもう帰[かえ]りました。今[いま]、家[いえ]にいます。',
                    translation: 'Ibu sudah pulang. Sekarang ada di rumah.',
                    note: 'もう帰りました menunjukkan ibu sudah pulang, lalu 今、家にいます memberi akibat yang terlihat sekarang.'
                }
            ],
            usage: {
                when: 'Pakai ketika mengonfirmasi atau melaporkan sesuatu yang sudah dikerjakan.',
                nuance: 'Perhatikan beda もう + positif lampau dan まだ + negatif: keduanya berbicara tentang status pencapaian, tetapi hasilnya berlawanan.'
            },
            mistakes: [
                {
                    wrong: 'もう食[た]べませんでした。',
                    right: 'もう朝[あさ]ご飯[はん]を食[た]べました。',
                    reason: 'Ini berarti “sudah tidak makan” dalam konteks lampau tertentu, bukan jawaban sederhana bahwa kegiatan sudah selesai; gunakan もう食べました.'
                }
            ],
            contrast: {
                title: 'Sudah atau belum',
                left: {
                    ja: 'もう朝[あさ]ご飯[はん]を食[た]べました。',
                    translation: 'Saya sudah sarapan.',
                    note: 'もう食べました menyatakan sarapan telah dilakukan.'
                },
                right: {
                    ja: 'まだ朝[あさ]ご飯[はん]を食[た]べていません。',
                    translation: 'Saya belum sarapan.',
                    note: 'まだ食べていません menyatakan sarapan belum dilakukan sampai sekarang.'
                },
                takeaway: 'Jawaban “sudah” dan “belum” memakai konstruksi berbeda, bukan sekadar mengganti はい dengan いいえ.'
            },
            summary: [
                'もう〜ました menyatakan tindakan yang sudah terlaksana.',
                'Vました dibentuk dari Vます menurut kelompok kata kerja.',
                'Untuk “belum”, gunakan まだ〜ていません.'
            ],
            production: {
                prompt: 'Tulis bahwa kamu sudah mengirim pesan kepada teman.',
                sample: 'もう友達[ともだち]にメッセージを送[おく]りました。',
                translation: 'Saya sudah mengirim pesan kepada teman.',
                note: 'Gunakan もう sebelum bentuk lampau sopan; pastikan tindakan yang dimaksud memang sudah terjadi.'
            }
        },
        questionFeedback: [
            [
                'Kalimat ini berarti “Saya belum sarapan.”, berbeda dengan makna yang ditanyakan.',
                'Bentuk “もう終[お]わりました。” merupakan contoh lain dan tidak menyatakan makna spesifik yang diminta.',
                'Tepat. もう menekankan pencapaian tindakan; 食べました menandai kejadian lampau yang sudah terjadi.',
                'Bentuk ini kurang tepat. Ini berarti “sudah tidak makan” dalam konteks lampau tertentu, bukan jawaban sederhana bahwa kegiatan sudah selesai; gunakan もう食べました.'
            ],
            [
                'Tidak tepat. Ini berarti “sudah tidak makan” dalam konteks lampau tertentu, bukan jawaban sederhana bahwa kegiatan sudah selesai; gunakan もう食べました.',
                'Tidak sama: もう〜ました menunjukkan sudah; まだ〜ていません menunjukkan belum.',
                'Tidak tepat. もうVました mempunyai konstruksi dan fungsi tertentu; perubahan harus mengikuti contoh formasi.',
                'Tepat. もう＋Vました menyatakan bahwa suatu tindakan sudah terjadi sebelum saat pembicaraan. Dapat digunakan untuk menjawab pertanyaan apakah sesuatu sudah dilakukan.'
            ],
            [
                'Benar. “まだ朝[あさ]ご飯[はん]を食[た]べていません。” cocok dengan makna yang diminta. もう〜ました menunjukkan sudah; まだ〜ていません menunjukkan belum.',
                'Bukan pilihan ini. “もう朝[あさ]ご飯[はん]を食[た]べました。” berarti “Saya sudah sarapan.”.',
                'Bentuk ini tidak disarankan. Ini berarti “sudah tidak makan” dalam konteks lampau tertentu, bukan jawaban sederhana bahwa kegiatan sudah selesai; gunakan もう食べました.',
                'Bentuk “もう終[お]わりました。” tidak menyampaikan makna pembanding yang diminta.'
            ]
        ]
    },
    G103: {
        teaching: {
            goal: 'Menyatakan keinginan melakukan tindakan dengan たいです.',
            situation: 'Kamu menceritakan rencana wisata ke Jepang. Kamu dapat mengatakannya dengan:',
            meaning: 'Vたいです menunjukkan keinginan pembicara untuk melakukan tindakan tertentu. Bentuknya berasal dari pangkal ます + たい; bukan dengan menambahkan たい setelah bentuk kamus. Dalam kalimat, たい berperilaku seperti い-adjektiva sehingga dapat berubah menjadi たくない (tidak ingin) dan たかった (ingin pada masa lalu).\n\nPada level ini, たいです paling aman digunakan untuk keinginan diri sendiri atau pertanyaan langsung kepada lawan bicara. Untuk menyatakan keinginan orang ketiga, bahasa Jepang biasanya memerlukan bentuk atau informasi lain.',
            meaningSpotlight: {
                heading: 'Keinginan pergi, bukan rencana pasti',
                interpretation: 'Kalimat ini berisi tujuan 日本へ dan keinginan 行きたいです dari 行く. Pembicara menyatakan ingin pergi ke Jepang; ia belum mengatakan bahwa tiket sudah dipesan atau rencana itu pasti terwujud.'
            },
            formation: {
                steps: [
                    {
                        from: '食[た]べます',
                        to: '食[た]べたいです。',
                        note: 'Hilangkan ます dari bentuk sopan lalu tambah たいです: 書きます→書きたいです (I), 食べます→食べたいです (II), します→したいです dan 来ます→来たいです (III). Perhatikan 来たい dibaca きたい.'
                    }
                ],
                rows: [
                    {
                        base: '書[か]きます',
                        formed: '書[か]きたいです。',
                        note: 'Kelompok I: 書[か]きます → 書[か]きたいです. Terapkan pangkal ます＋たいです sesuai perubahan bentuk kelompoknya.'
                    },
                    {
                        base: '読[よ]みます',
                        formed: '読[よ]みたいです。',
                        note: 'Kelompok I: 読[よ]みます → 読[よ]みたいです. Terapkan pangkal ます＋たいです sesuai perubahan bentuk kelompoknya.'
                    },
                    {
                        base: '食[た]べます',
                        formed: '食[た]べたいです。',
                        note: 'Kelompok II: 食[た]べます → 食[た]べたいです. Terapkan pangkal ます＋たいです sesuai perubahan bentuk kelompoknya.'
                    },
                    {
                        base: 'します',
                        formed: 'したいです。',
                        note: 'Kelompok III: します → したいです. Terapkan pangkal ます＋たいです sesuai perubahan bentuk kelompoknya.'
                    },
                    {
                        base: '来[き]ます',
                        formed: '来[き]たいです。',
                        note: 'Kelompok III: 来[き]ます → 来[き]たいです. Terapkan pangkal ます＋たいです sesuai perubahan bentuk kelompoknya.'
                    }
                ],
                note: 'Hilangkan ます dari bentuk sopan lalu tambah たいです: 書きます→書きたいです (I), 食べます→食べたいです (II), します→したいです dan 来ます→来たいです (III). Perhatikan 来たい dibaca きたい.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu menceritakan rencana wisata ke Jepang.',
                    ja: '日本[にほん]へ行[い]きたいです。',
                    translation: 'Saya ingin pergi ke Jepang.',
                    note: '行きたいです menjelaskan keinginan pribadi; 行きます akan lebih langsung menyatakan tindakan atau rencana.'
                },
                {
                    kind: 'dialogue',
                    context: 'Menanyakan kegiatan yang ingin dilakukan akhir pekan.',
                    ja: 'A：週末[しゅうまつ]、何[なに]をしたいですか。\nB：映画[えいが]を見[み]たいです。',
                    translation: 'A: Akhir pekan ingin melakukan apa? B: Ingin menonton film.',
                    note: '何をしたいですか meminta keinginan, dan 見たいです menyebut keinginan menonton film.'
                },
                {
                    kind: 'reading',
                    context: 'Rencana wisata yang masih berupa harapan.',
                    ja: '来年[らいねん]、京都[きょうと]へ行[い]きたいです。古[ふる]いお寺[てら]を見[み]たいです。',
                    translation: 'Tahun depan saya ingin pergi ke Kyoto. Saya ingin melihat kuil tua.',
                    note: 'Dua たいです menyatakan hal yang diinginkan: pergi ke Kyoto dan melihat kuil tua.'
                }
            ],
            usage: {
                when: 'Gunakan untuk mengungkapkan keinginan melakukan aktivitas atau menanyakan keinginan lawan bicara.',
                nuance: 'たい tidak sama dengan keputusan pasti; pilih ます atau pola rencana lain bila komitmen tindakannya yang utama.'
            },
            mistakes: [
                {
                    wrong: '行[い]くたいです。',
                    right: '日本[にほん]へ行[い]きたいです。',
                    reason: 'Ambil pangkal ます 行き, lalu tambahkan たいです; jangan tempelkan pada bentuk kamus 行く.'
                }
            ],
            contrast: {
                title: 'Keinginan atau pernyataan kegiatan',
                left: {
                    ja: '日本[にほん]へ行[い]きたいです。',
                    translation: 'Saya ingin pergi ke Jepang.',
                    note: '行きたいです menyatakan hasrat pergi ke Jepang.'
                },
                right: {
                    ja: '日本[にほん]へ行[い]きます。',
                    translation: 'Saya pergi/akan pergi ke Jepang.',
                    note: '行きます menyatakan akan pergi atau pergi sebagai kegiatan.'
                },
                takeaway: 'たい menunjukkan apa yang diinginkan; ます tidak dengan sendirinya menyampaikan keinginan.'
            },
            summary: [
                'たいです menyatakan keinginan pembicara melakukan sesuatu.',
                'Bentuknya pangkal ます + たいです di Kelompok I, II, dan III.',
                'Keinginan berbeda dari keputusan atau rencana yang sudah pasti.'
            ],
            production: {
                prompt: 'Tuliskan satu kegiatan yang benar-benar ingin kamu lakukan ketika berada di Jepang.',
                sample: '日本[にほん]でお寺[てら]を見[み]たいです。',
                translation: 'Saya ingin melihat kuil di Jepang.',
                note: 'Ambil pangkal ます yang benar sebelum menambahkan たいです; contoh 見ます→見たいです.'
            }
        },
        questionFeedback: [
            [
                'Bentuk ini kurang tepat. Ambil pangkal ます 行き, lalu tambahkan たいです; jangan tempelkan pada bentuk kamus 行く.',
                'Kalimat ini berarti “Saya pergi/akan pergi ke Jepang.”, berbeda dengan makna yang ditanyakan.',
                'Bentuk “見[み]たいです。” merupakan contoh lain dan tidak menyatakan makna spesifik yang diminta.',
                'Tepat. 行きたいです menyatakan hasrat bepergian, bukan rencana yang sudah dipastikan.'
            ],
            [
                'Tepat. たいです melekat pada pangkal ます kata kerja untuk menyatakan keinginan pembicara melakukan tindakan. Untuk membahas keinginan orang lain secara pasti, perlu berhati-hati karena keinginan mereka tidak diketahui langsung.',
                'Tidak tepat. Ambil pangkal ます 行き, lalu tambahkan たいです; jangan tempelkan pada bentuk kamus 行く.',
                'Tidak sama: 行きたい menyatakan keinginan; 行きます menyatakan kegiatan atau rencana.',
                'Tidak tepat. Vたいです mempunyai konstruksi dan fungsi tertentu; perubahan harus mengikuti contoh formasi.'
            ],
            [
                'Bentuk “見[み]たいです。” tidak menyampaikan makna pembanding yang diminta.',
                'Benar. “日本[にほん]へ行[い]きます。” cocok dengan makna yang diminta. 行きたい menyatakan keinginan; 行きます menyatakan kegiatan atau rencana.',
                'Bukan pilihan ini. “日本[にほん]へ行[い]きたいです。” berarti “Saya ingin pergi ke Jepang.”.',
                'Bentuk ini tidak disarankan. Ambil pangkal ます 行き, lalu tambahkan たいです; jangan tempelkan pada bentuk kamus 行く.'
            ]
        ]
    },
    G104: {
        teaching: {
            goal: 'Menyatakan tidak ingin melakukan suatu tindakan.',
            situation: 'Kamu menolak ajakan keluar karena ingin beristirahat. Kamu dapat mengatakannya dengan:',
            meaning: 'Vたくないです adalah bentuk negatif dari Vたいです. Ubah akhir たい menjadi たくない; hasilnya menyatakan tidak adanya keinginan melakukan sesuatu, bukan ketidakmampuan atau larangan.\n\nKeinginan bisa berubah sesuai situasi, misalnya karena lelah hari ini. Karena itu jangan langsung menafsirkan Vたくないです sebagai “tidak akan pernah melakukan V”. Sama seperti たいです, pola ini secara alami dipakai untuk menyebut keinginan diri sendiri atau bertanya kepada lawan bicara.',
            meaningSpotlight: {
                heading: 'Tidak ingin pergi hari ini',
                interpretation: 'Kalimat ini menjadikan 今日 sebagai konteks waktu, lalu 出かけたくないです menyatakan pembicara tidak ingin bepergian hari ini. Kalimat tidak menyatakan bahwa ia dilarang keluar atau benar-benar tidak jadi keluar.'
            },
            formation: {
                steps: [
                    {
                        from: '食[た]べたい',
                        to: '食[た]べたくないです。',
                        note: 'Buat pangkal ます + たい, kemudian ubah たい→たくないです: 書きます→書きたくないです (I), 食べます→食べたくないです (II), します→したくないです dan 来ます→来たくないです (III).'
                    }
                ],
                rows: [
                    {
                        base: '書[か]きます',
                        formed: '書[か]きたくないです。',
                        note: 'Kelompok I: 書[か]きます → 書[か]きたくないです. Terapkan pangkal ます＋たくないです sesuai perubahan bentuk kelompoknya.'
                    },
                    {
                        base: '読[よ]みます',
                        formed: '読[よ]みたくないです。',
                        note: 'Kelompok I: 読[よ]みます → 読[よ]みたくないです. Terapkan pangkal ます＋たくないです sesuai perubahan bentuk kelompoknya.'
                    },
                    {
                        base: '食[た]べます',
                        formed: '食[た]べたくないです。',
                        note: 'Kelompok II: 食[た]べます → 食[た]べたくないです. Terapkan pangkal ます＋たくないです sesuai perubahan bentuk kelompoknya.'
                    },
                    {
                        base: 'します',
                        formed: 'したくないです。',
                        note: 'Kelompok III: します → したくないです. Terapkan pangkal ます＋たくないです sesuai perubahan bentuk kelompoknya.'
                    },
                    {
                        base: '来[き]ます',
                        formed: '来[き]たくないです。',
                        note: 'Kelompok III: 来[き]ます → 来[き]たくないです. Terapkan pangkal ます＋たくないです sesuai perubahan bentuk kelompoknya.'
                    }
                ],
                note: 'Buat pangkal ます + たい, kemudian ubah たい→たくないです: 書きます→書きたくないです (I), 食べます→食べたくないです (II), します→したくないです dan 来ます→来たくないです (III).'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu menolak ajakan keluar karena ingin beristirahat.',
                    ja: '今日[きょう]は出[で]かけたくないです。',
                    translation: 'Hari ini saya tidak ingin keluar.',
                    note: 'たくない menunjukkan penolakan pada tingkat keinginan pribadi, bukan fakta sudah atau belum pergi.'
                },
                {
                    kind: 'dialogue',
                    context: 'Menolak makanan pedas dengan sopan.',
                    ja: 'A：辛[から]い料理[りょうり]を食[た]べたいですか。\nB：いいえ、食[た]べたくないです。',
                    translation: 'A: Mau makan makanan pedas? B: Tidak mau.',
                    note: '食べたくないです menjawab pertanyaan tentang keinginan makan, bukan menyatakan makanan itu tidak boleh dimakan.'
                },
                {
                    kind: 'reading',
                    context: 'Catatan saat merasa lelah.',
                    ja: '今日[きょう]は疲[つか]れています。何[なに]もしたくないです。',
                    translation: 'Hari ini saya lelah. Saya tidak ingin melakukan apa pun.',
                    note: '何もしたくないです menggambarkan keinginan untuk tidak melakukan apa pun karena lelah; ini bukan laporan kegiatan lampau.'
                }
            ],
            usage: {
                when: 'Gunakan saat menyatakan kamu tidak ingin melakukan kegiatan tertentu.',
                nuance: 'Dalam penolakan ajakan, ungkapan langsung たくない bisa terasa tegas; alasan atau ungkapan yang lebih lunak sering membantu.'
            },
            mistakes: [
                {
                    wrong: '出[で]かけたいじゃありません。',
                    right: '今日[きょう]は出[で]かけたくないです。',
                    reason: 'たい berperilaku seperti い-adjektiva; negatifnya たくない, bukan たいじゃありません.'
                }
            ],
            contrast: {
                title: 'Tidak ingin atau tidak melakukan',
                left: {
                    ja: '今日[きょう]は出[で]かけたくないです。',
                    translation: 'Hari ini saya tidak ingin keluar.',
                    note: '出かけたくないです menjelaskan perasaan atau keinginan hari ini.'
                },
                right: {
                    ja: '今日[きょう]は出[で]かけません。',
                    translation: 'Hari ini saya tidak keluar.',
                    note: '出かけません menyatakan keputusan atau kebiasaan tidak keluar, tanpa menyebut keinginan.'
                },
                takeaway: 'たくない berbicara tentang keinginan; ません tentang tindakan atau keputusan.'
            },
            summary: [
                'たくないです adalah negatif dari たいです.',
                'Bentuk pangkal ます + たくないです untuk setiap kelompok kata kerja.',
                '“Tidak ingin” berbeda dari “tidak melakukan” atau “tidak boleh”.'
            ],
            production: {
                prompt: 'Tulis bahwa hari ini kamu tidak ingin menonton film.',
                sample: '今日[きょう]は映画[えいが]を見[み]たくないです。',
                translation: 'Hari ini saya tidak ingin menonton film.',
                note: 'Gunakan 見ます→見たい→見たくないです, dan bedakan dengan 見ません.'
            }
        },
        questionFeedback: [
            [
                'Tepat. 出かけたくない menyatakan pilihan pribadi pembicara untuk tidak pergi.',
                'Bentuk ini kurang tepat. たい berperilaku seperti い-adjektiva; negatifnya たくない, bukan たいじゃありません.',
                'Kalimat ini berarti “Hari ini saya tidak keluar.”, berbeda dengan makna yang ditanyakan.',
                'Bentuk “行[い]きたくないです。” merupakan contoh lain dan tidak menyatakan makna spesifik yang diminta.'
            ],
            [
                'Tidak tepat. Vたくないです mempunyai konstruksi dan fungsi tertentu; perubahan harus mengikuti contoh formasi.',
                'Tepat. Negatif たい dibuat dengan mengubah akhiran い menjadi くない: たくないです. Ini menyatakan keengganan, bukan ketidakmampuan atau larangan.',
                'Tidak tepat. たい berperilaku seperti い-adjektiva; negatifnya たくない, bukan たいじゃありません.',
                'Tidak sama: たくない menunjukkan tidak ingin; ません menyatakan tidak melakukan.'
            ],
            [
                'Bentuk ini tidak disarankan. たい berperilaku seperti い-adjektiva; negatifnya たくない, bukan たいじゃありません.',
                'Bentuk “行[い]きたくないです。” tidak menyampaikan makna pembanding yang diminta.',
                'Benar. “今日[きょう]は出[で]かけません。” cocok dengan makna yang diminta. たくない menunjukkan tidak ingin; ません menyatakan tidak melakukan.',
                'Bukan pilihan ini. “今日[きょう]は出[で]かけたくないです。” berarti “Hari ini saya tidak ingin keluar.”.'
            ]
        ]
    },
    G105: {
        teaching: {
            goal: 'Menyatakan ingin memiliki barang dengan がほしい.',
            situation: 'Kamu melihat sepeda baru dan ingin memilikinya. Kamu dapat mengatakannya dengan:',
            meaning: 'Nがほしいです menyatakan keinginan memiliki atau mendapatkan sesuatu. Unsur yang diinginkan berupa kata benda dan ditandai が. ほしい merupakan い-adjektiva, sehingga dapat berubah menjadi ほしくないです untuk “tidak menginginkan”.\n\nJika yang diinginkan adalah suatu tindakan, gunakan Vたいです, bukan menempelkan ほしい setelah kata kerja begitu saja. Dalam kalimat dasar, pembicara biasanya menyatakan keinginannya sendiri.',
            meaningSpotlight: {
                heading: 'Sepeda sebagai benda yang diinginkan',
                interpretation: 'Kalimat ini mengidentifikasi sepeda baru sebagai benda yang diinginkan. 新しい menerangkan 自転車, sedangkan が menandai seluruh frasa benda tersebut sebagai hal yang diinginkan pembicara.'
            },
            formation: {
                steps: [
                    {
                        from: '本[ほん]',
                        to: '本[ほん]がほしいです。',
                        note: 'Susun [nama benda] + がほしいです; sifat boleh menerangkan benda seperti 新しい自転車. Untuk negatif, ubah ほしい→ほしくないです. Tidak ada perubahan Kelompok I–III karena predikatnya bukan kata kerja.'
                    }
                ],
                rows: [
                    {
                        base: '本[ほん]',
                        formed: '本[ほん]がほしいです。',
                        note: 'Kata benda 本 diikuti がほしいです untuk menyebut buku yang diinginkan.'
                    },
                    {
                        base: '時間[じかん]',
                        formed: '時間[じかん]がほしいです。',
                        note: '時間 juga dapat menjadi hal yang diinginkan: ingin waktu luang atau waktu tambahan.'
                    }
                ],
                note: 'Susun [nama benda] + がほしいです; sifat boleh menerangkan benda seperti 新しい自転車. Untuk negatif, ubah ほしい→ほしくないです. Tidak ada perubahan Kelompok I–III karena predikatnya bukan kata kerja.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu melihat sepeda baru dan ingin memilikinya.',
                    ja: '新[あたら]しい自転車[じてんしゃ]がほしいです。',
                    translation: 'Saya ingin sepeda baru.',
                    note: 'が menandai sepeda sebagai objek keinginan; ini bukan pernyataan sudah memilikinya.'
                },
                {
                    kind: 'dialogue',
                    context: 'Percakapan tentang hadiah ulang tahun.',
                    ja: 'A：誕生日[たんじょうび]に何[なに]がほしいですか。\nB：新[あたら]しいかばんがほしいです。',
                    translation: 'A: Saat ulang tahun ingin apa? B: Ingin tas baru.',
                    note: '何がほしいですか menanyakan benda yang diinginkan; jawaban menyebut tas baru dengan がほしいです.'
                },
                {
                    kind: 'reading',
                    context: 'Kebutuhan perangkat untuk kegiatan sehari-hari.',
                    ja: '今[いま]、新[あたら]しいパソコンがほしいです。毎日[まいにち]使[つか]います。',
                    translation: 'Sekarang saya ingin komputer baru. Saya memakainya setiap hari.',
                    note: 'パソコンがほしい menyebut benda yang diinginkan, sementara 毎日使います menjelaskan rencana pemakaiannya.'
                }
            ],
            usage: {
                when: 'Pakai saat mengungkap ingin memiliki atau menerima barang, waktu, atau sesuatu yang dapat diperlakukan sebagai benda.',
                nuance: 'ほしい bisa digunakan untuk 時間がほしい (ingin waktu lebih), tidak harus benda fisik. Untuk aksi membeli gunakan 買いたいです.'
            },
            mistakes: [
                {
                    wrong: '自転車[じてんしゃ]をほしいです。',
                    right: '新[あたら]しい自転車[じてんしゃ]がほしいです。',
                    reason: 'Pola dasar ほしいです menandai barang yang diinginkan dengan が.'
                }
            ],
            contrast: {
                title: 'Ingin benda atau ingin melakukan pembelian',
                left: {
                    ja: '新[あたら]しい自転車[じてんしゃ]がほしいです。',
                    translation: 'Saya ingin sepeda baru.',
                    note: '自転車がほしいです menekankan keinginan memiliki sepeda.'
                },
                right: {
                    ja: '自転車[じてんしゃ]を買[か]いたいです。',
                    translation: 'Saya ingin membeli sepeda.',
                    note: '自転車を買いたいです menekankan keinginan melakukan kegiatan membeli sepeda.'
                },
                takeaway: 'ほしい menilai benda; たい menilai tindakan yang ingin dilakukan.'
            },
            summary: [
                'Nがほしいです menyatakan ingin memiliki atau memperoleh N.',
                'N ditandai が dan ほしい berperilaku seperti い-adjektiva.',
                'Gunakan Vたいです bila fokusnya tindakan yang ingin dilakukan.'
            ],
            production: {
                prompt: 'Sebutkan satu benda yang ingin kamu miliki sekarang dengan がほしいです.',
                sample: '新[あたら]しい本[ほん]がほしいです。',
                translation: 'Saya ingin buku baru.',
                note: 'Beri が pada kata benda yang diinginkan; jangan gunakan を sebelum ほしいです pada pola dasar ini.'
            }
        },
        questionFeedback: [
            [
                'Bentuk “時間[じかん]がほしいです。” merupakan contoh lain dan tidak menyatakan makna spesifik yang diminta.',
                'Tepat. 自転車 adalah benda yang diinginkan, bukan kegiatan yang ingin dilakukan.',
                'Bentuk ini kurang tepat. Pola dasar ほしいです menandai barang yang diinginkan dengan が.',
                'Kalimat ini berarti “Saya ingin membeli sepeda.”, berbeda dengan makna yang ditanyakan.'
            ],
            [
                'Tidak sama: Nがほしい untuk benda, Vたい untuk keinginan melakukan kegiatan.',
                'Tidak tepat. Nがほしいです mempunyai konstruksi dan fungsi tertentu; perubahan harus mengikuti contoh formasi.',
                'Tepat. ほしい adalah い-adjektiva yang menyatakan keinginan memiliki sesuatu. Barang yang diinginkan umumnya ditandai が. Gunakan Vたい untuk keinginan melakukan tindakan.',
                'Tidak tepat. Pola dasar ほしいです menandai barang yang diinginkan dengan が.'
            ],
            [
                'Bukan pilihan ini. “新[あたら]しい自転車[じてんしゃ]がほしいです。” berarti “Saya ingin sepeda baru.”.',
                'Bentuk ini tidak disarankan. Pola dasar ほしいです menandai barang yang diinginkan dengan が.',
                'Bentuk “時間[じかん]がほしいです。” tidak menyampaikan makna pembanding yang diminta.',
                'Benar. “自転車[じてんしゃ]を買[か]いたいです。” cocok dengan makna yang diminta. Nがほしい untuk benda, Vたい untuk keinginan melakukan kegiatan.'
            ]
        ]
    },
    G106: {
        teaching: {
            goal: 'Menyatakan pilihan yang akhirnya diputuskan dengan にする.',
            situation: 'Kamu memutuskan menu setelah melihat beberapa pilihan. Kamu dapat mengatakannya dengan:',
            meaning: 'Nにします menyatakan keputusan memilih suatu opsi dari beberapa kemungkinan. Pola ini sering dipakai saat memesan makanan, memilih minuman, atau memutuskan satu barang. に menandai opsi yang ditetapkan, dan します menunjukkan tindakan memutuskan.\n\nPola ini berbeda dari Nが好きです: seseorang dapat memilih kari hari ini meskipun biasanya lebih suka ramen. Pilihan yang dibuat tidak harus menggambarkan kesukaan umum.',
            meaningSpotlight: {
                heading: 'Memilih menu setelah mempertimbangkan',
                interpretation: 'Kalimat ini menempatkan pembicara sebagai topik dan カレー sebagai pilihan yang akhirnya diputuskan. にします menunjukkan keputusan pada situasi ini, bukan menyatakan bahwa kari selalu makanan favoritnya.'
            },
            formation: {
                steps: [
                    {
                        from: 'お茶[ちゃ]',
                        to: 'お茶[ちゃ]にします。',
                        note: 'Susun [opsi benda/nomina] + にします: お茶にします、これにします. Bentuk ini memakai する sebagai verba “memutuskan” dalam konstruksi tetap; karena bukan konjugasi verba input, tidak diperlukan tabel Kelompok I–III.'
                    }
                ],
                rows: [
                    {
                        base: 'お茶[ちゃ]',
                        formed: 'お茶[ちゃ]にします。',
                        note: 'お茶にします memutuskan pilihan minuman teh dalam suatu situasi.'
                    },
                    {
                        base: 'これ',
                        formed: 'これにします。',
                        note: 'これにします menunjuk salah satu barang yang dipilih tanpa mengulang nama bendanya.'
                    }
                ],
                note: 'Susun [opsi benda/nomina] + にします: お茶にします、これにします. Bentuk ini memakai する sebagai verba “memutuskan” dalam konstruksi tetap; karena bukan konjugasi verba input, tidak diperlukan tabel Kelompok I–III.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu memutuskan menu setelah melihat beberapa pilihan.',
                    ja: '私[わたし]はカレーにします。',
                    translation: 'Saya pilih kari.',
                    note: 'カレーにします menandai keputusan memesan kari setelah melihat pilihan.'
                },
                {
                    kind: 'dialogue',
                    context: 'Pelayan menanyakan pesanan.',
                    ja: 'A：何[なに]にしますか。\nB：ラーメンにします。',
                    translation: 'A: Mau pilih apa? B: Saya pilih ramen.',
                    note: '何にしますか meminta keputusan, dan ラーメンにします menyebut pilihan akhirnya.'
                },
                {
                    kind: 'reading',
                    context: 'Membaca menu dan memilih makan siang.',
                    ja: 'メニューを見[み]ます。今日[きょう]は魚[さかな]にします。',
                    translation: 'Saya melihat menu. Hari ini saya memilih ikan.',
                    note: 'Setelah melihat menu, 魚にします menunjukkan bahwa pembicara akhirnya memilih ikan.'
                }
            ],
            usage: {
                when: 'Pakai saat membuat pilihan konkret, terutama dalam situasi transaksi atau pemesanan.',
                nuance: 'Untuk menyatakan rencana tindakan dengan kata kerja, jangan langsung memakai bentuk Nにする tanpa membedakan fungsi; di sini pelajaran berfokus pada pemilihan benda atau opsi.'
            },
            mistakes: [
                {
                    wrong: 'カレーがします。',
                    right: '私[わたし]はカレーにします。',
                    reason: 'がします bukan pola untuk memilih menu; gunakan カレーにします.'
                }
            ],
            contrast: {
                title: 'Keputusan atau kesukaan',
                left: {
                    ja: '私[わたし]はカレーにします。',
                    translation: 'Saya pilih kari.',
                    note: 'カレーにします menyatakan pilihan saat ini.'
                },
                right: {
                    ja: 'カレーが好[す]きです。',
                    translation: 'Saya suka kari.',
                    note: 'カレーが好きです menyatakan selera terhadap kari secara umum.'
                },
                takeaway: 'Keputusan yang dibuat hari ini tidak selalu sama dengan kesukaan tetap.'
            },
            summary: [
                'Nにします menyatakan keputusan memilih satu opsi.',
                'Pilihan ditandai に dan diikuti します.',
                'Bedakan keputusan sesaat dari kesukaan umum が好きです.'
            ],
            production: {
                prompt: 'Kamu sedang memesan minuman. Putuskan memilih teh dengan pola にします.',
                sample: 'お茶[ちゃ]にします。',
                translation: 'Saya memilih teh.',
                note: 'Letakkan pilihan sebelum にします: お茶にします, bukan お茶をします.'
            }
        },
        questionFeedback: [
            [
                'Kalimat ini berarti “Saya suka kari.”, berbeda dengan makna yang ditanyakan.',
                'Bentuk “これにします。” merupakan contoh lain dan tidak menyatakan makna spesifik yang diminta.',
                'Tepat. カレーにします menunjukkan keputusan saat ini; bukan hanya kesukaan umum terhadap kari.',
                'Bentuk ini kurang tepat. がします bukan pola untuk memilih menu; gunakan カレーにします.'
            ],
            [
                'Tidak tepat. がします bukan pola untuk memilih menu; gunakan カレーにします.',
                'Tidak sama: にします menyatakan pilihan yang diambil; が好き menyatakan kesukaan.',
                'Tidak tepat. Nにする（選択） mempunyai konstruksi dan fungsi tertentu; perubahan harus mengikuti contoh formasi.',
                'Tepat. Nにする berarti memilih atau memutuskan salah satu opsi, sering dipakai saat memesan makanan. Pilihan ini dapat berubah dibanding rencana sebelumnya.'
            ],
            [
                'Benar. “カレーが好[す]きです。” cocok dengan makna yang diminta. にします menyatakan pilihan yang diambil; が好き menyatakan kesukaan.',
                'Bukan pilihan ini. “私[わたし]はカレーにします。” berarti “Saya pilih kari.”.',
                'Bentuk ini tidak disarankan. がします bukan pola untuk memilih menu; gunakan カレーにします.',
                'Bentuk “これにします。” tidak menyampaikan makna pembanding yang diminta.'
            ]
        ]
    },
    G107: {
        teaching: {
            goal: 'Memberikan alasan dengan から.',
            situation: 'Kamu menjelaskan mengapa hari ini tidak pergi ke taman. Kamu dapat mengatakannya dengan:',
            meaning: 'から setelah sebuah klausa menjelaskan alasan mengapa sesuatu terjadi atau mengapa pembicara mengambil keputusan tertentu. Urutannya umumnya [alasan] + から、[hasil/keputusan]. Dalam percakapan, alasan + から dapat berdiri sebagai jawaban singkat saat akibatnya sudah diketahui.\n\nUntuk gaya sopan, kata benda dan な-adjektiva biasanya diikuti です sebelum から (雨ですから、静かですから). い-adjektiva dapat langsung diikuti から, dan kata kerja dapat memakai bentuk biasa atau bentuk sopan sesuai gaya kalimat.',
            meaningSpotlight: {
                heading: 'Hujan sebagai alasan tidak pergi',
                interpretation: 'Kalimat ini memuat dua gagasan: 雨ですから memberi alasan bahwa cuaca hujan, sedangkan 公園に行きません menunjukkan keputusan tidak pergi ke taman. から menghubungkan sebab dengan keputusan.'
            },
            formation: {
                steps: [
                    {
                        from: '忙[いそが]しい',
                        to: '忙[いそが]しいから休[やす]みます。',
                        note: 'Susun [klausa alasan] + から + [hasil]. Contoh bentuk sopan: 雨ですから (kata benda), 静かですから (な-adjektiva), 寒いですから (い-adjektiva), 忙しいですから, 行きませんから (kata kerja). Dalam gaya biasa: 雨だから、静かだから、寒いから、行かないから.'
                    }
                ],
                rows: [
                    {
                        base: '忙[いそが]しい',
                        formed: '忙[いそが]しいから休[やす]みます。',
                        note: '忙しい adalah い-adjektiva; dalam bentuk biasa dapat langsung diikuti から untuk memberikan alasan.'
                    },
                    {
                        base: '寒[さむ]い',
                        formed: '寒[さむ]いから帰[かえ]ります。',
                        note: '寒いから帰ります memberi alasan dingin untuk keputusan pulang.'
                    },
                    {
                        base: '雨[あめ]です',
                        formed: '雨[あめ]ですから、行[い]きません。',
                        note: 'Kata benda: 雨です + から; dalam gaya biasa dapat digunakan 雨だから.'
                    },
                    {
                        base: '静[しず]かです',
                        formed: '静[しず]かですから、勉強[べんきょう]できます。',
                        note: 'な-adjektiva: 静かです + から; dalam gaya biasa 静かだから.'
                    },
                    {
                        base: '行[い]きません',
                        formed: '行[い]きませんから、待[ま]たないでください。',
                        note: 'Kata kerja: akhir sopan 行きません dapat diikuti から untuk memberi alasan.'
                    }
                ],
                note: 'Susun [klausa alasan] + から + [hasil]. Contoh bentuk sopan: 雨ですから (kata benda), 静かですから (な-adjektiva), 寒いですから (い-adjektiva), 忙しいですから, 行きませんから (kata kerja). Dalam gaya biasa: 雨だから、静かだから、寒いから、行かないから.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu menjelaskan mengapa hari ini tidak pergi ke taman.',
                    ja: '雨[あめ]ですから、公園[こうえん]に行[い]きません。',
                    translation: 'Karena hujan, saya tidak pergi ke taman.',
                    note: '雨ですから membuat alasan eksplisit; tanpa から hubungan sebab antara hujan dan keputusan tidak pergi tidak dinyatakan langsung.'
                },
                {
                    kind: 'dialogue',
                    context: 'Teman menanyakan kenapa kamu tidak ikut.',
                    ja: 'A：どうして行[い]きませんか。\nB：忙[いそが]しいですから。',
                    translation: 'A: Mengapa tidak pergi? B: Karena sibuk.',
                    note: '忙しいですから menyebut alasan “sibuk”; hasil “tidak pergi” tidak diulang karena sudah ada dalam pertanyaan.'
                },
                {
                    kind: 'reading',
                    context: 'Belajar karena besok ada ujian.',
                    ja: '明日[あした]は試験[しけん]ですから、今日[きょう]は勉強[べんきょう]します。',
                    translation: 'Karena besok ujian, hari ini saya belajar.',
                    note: '試験ですから memberi sebab; 今日勉強します menyebut tindakan yang diambil karena ujian besok.'
                }
            ],
            usage: {
                when: 'Pakai untuk memberikan alasan atau menjelaskan keputusan dan akibat secara jelas.',
                nuance: 'から dapat terasa cukup langsung. Dalam jawaban sopan, penjelasan singkat dengan ですから tetap lazim; sebab dan akibat harus berkaitan secara logis.'
            },
            mistakes: [
                {
                    wrong: '雨[あめ]から公園[こうえん]に行[い]きません。',
                    right: '雨[あめ]ですから、公園[こうえん]に行[い]きません。',
                    reason: 'から setelah kata benda saja dapat bermakna titik awal; untuk alasan nominal gunakan 雨だから atau 雨ですから.'
                }
            ],
            contrast: {
                title: 'Alasan disebut atau tidak',
                left: {
                    ja: '雨[あめ]ですから、公園[こうえん]に行[い]きません。',
                    translation: 'Karena hujan, saya tidak pergi ke taman.',
                    note: '雨ですから、公園に行きません memberi alasan hujan.'
                },
                right: {
                    ja: '公園[こうえん]に行[い]きません。',
                    translation: 'Saya tidak pergi ke taman.',
                    note: '公園に行きません hanya menyatakan keputusan, tanpa menyebut sebabnya.'
                },
                takeaway: 'Tambahkan klausa + から saat alasan perlu dinyatakan.'
            },
            summary: [
                'から menyambungkan alasan dengan hasil atau keputusan.',
                'Sesuaikan predikat sebelum から: N/なAですから dan いA/Verba + から sesuai gaya.',
                'Dalam jawaban singkat, hasil boleh tidak diulang bila sudah jelas.'
            ],
            production: {
                prompt: 'Jelaskan mengapa kamu akan belajar malam ini: besok ada ujian.',
                sample: '明日[あした]は試験[しけん]ですから、今夜[こんや]勉強[べんきょう]します。',
                translation: 'Karena besok ada ujian, saya akan belajar malam ini.',
                note: 'Gunakan 明日は試験ですから、今夜勉強します agar alasan mendahului kegiatan.'
            }
        },
        questionFeedback: [
            [
                'Bentuk ini kurang tepat. から setelah kata benda saja dapat bermakna titik awal; untuk alasan nominal gunakan 雨だから atau 雨ですから.',
                'Kalimat ini berarti “Saya tidak pergi ke taman.”, berbeda dengan makna yang ditanyakan.',
                'Bentuk “寒[さむ]いから帰[かえ]ります。” merupakan contoh lain dan tidak menyatakan makna spesifik yang diminta.',
                'Tepat. 雨ですから memperkenalkan sebab; 公園に行きません adalah keputusan sebagai akibat.'
            ],
            [
                'Tepat. から setelah kalimat menjelaskan alasan. Dalam gaya sopan, kata benda dan な-adjektiva dapat memakai ですから; pada bentuk biasa gunakan だから.',
                'Tidak tepat. から setelah kata benda saja dapat bermakna titik awal; untuk alasan nominal gunakan 雨だから atau 雨ですから.',
                'Tidak sama: Dengan から, pembicara menjelaskan alasan; tanpa から hanya menyatakan keputusan.',
                'Tidak tepat. 〜から（理由） mempunyai konstruksi dan fungsi tertentu; perubahan harus mengikuti contoh formasi.'
            ],
            [
                'Bentuk “寒[さむ]いから帰[かえ]ります。” tidak menyampaikan makna pembanding yang diminta.',
                'Benar. “公園[こうえん]に行[い]きません。” cocok dengan makna yang diminta. Dengan から, pembicara menjelaskan alasan; tanpa から hanya menyatakan keputusan.',
                'Bukan pilihan ini. “雨[あめ]ですから、公園[こうえん]に行[い]きません。” berarti “Karena hujan, saya tidak pergi ke taman.”.',
                'Bentuk ini tidak disarankan. から setelah kata benda saja dapat bermakna titik awal; untuk alasan nominal gunakan 雨だから atau 雨ですから.'
            ]
        ]
    },
    G108: {
        teaching: {
            goal: 'Menanyakan alasan dengan どうして atau なぜ.',
            situation: 'Teman tidak masuk kelas dan kamu ingin tahu alasannya. Kamu dapat mengatakannya dengan:',
            meaning: 'どうして dan なぜ digunakan untuk bertanya tentang alasan suatu peristiwa atau keputusan. Keduanya dapat diterjemahkan “mengapa”. どうして terasa umum dan alami dalam percakapan sehari-hari, sedangkan なぜ sering terdengar lebih netral atau bernuansa penjelasan.\n\nKata tanya diletakkan pada kalimat yang peristiwanya ingin dijelaskan. Jawabannya biasanya menyebut alasan secara langsung, dengan atau tanpa から sesuai konteks.',
            meaningSpotlight: {
                heading: 'Meminta sebab, bukan cara',
                interpretation: 'Kalimat ini menanyakan alasan seseorang tidak hadir atau mengambil libur kemarin. 昨日 memberi waktu, 休みました menunjukkan peristiwa lampau, dan どうして meminta penyebabnya, bukan jadwal atau cara melakukannya.'
            },
            formation: {
                steps: [
                    {
                        from: 'どうして',
                        to: 'どうして行[い]きませんか。',
                        note: 'Pola dasar: どうして／なぜ + [kalimat tanya tentang peristiwa]? Contoh: どうして行きませんか、なぜ遅れましたか. Gunakan bentuk lampau bila menanyakan sebab suatu kejadian yang sudah terjadi.'
                    }
                ],
                rows: [
                    {
                        base: 'どうして',
                        formed: 'どうして行[い]きませんか。',
                        note: 'どうして ditempatkan sebelum peristiwa yang alasannya ditanyakan.'
                    },
                    {
                        base: 'なぜ',
                        formed: 'なぜ遅[おく]れましたか。',
                        note: 'なぜ juga menanyakan alasan, dan 遅れました menempatkan peristiwa pada masa lampau.'
                    }
                ],
                note: 'Pola dasar: どうして／なぜ + [kalimat tanya tentang peristiwa]? Contoh: どうして行きませんか、なぜ遅れましたか. Gunakan bentuk lampau bila menanyakan sebab suatu kejadian yang sudah terjadi.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Teman tidak masuk kelas dan kamu ingin tahu alasannya.',
                    ja: 'どうして昨日[きのう]休[やす]みましたか。',
                    translation: 'Mengapa kemarin tidak masuk?',
                    note: 'どうして mengubah fokus pertanyaan menjadi penyebab tidak hadir kemarin, bukan fakta apakah ia hadir.'
                },
                {
                    kind: 'dialogue',
                    context: 'Menanyakan sebab teman tidak masuk.',
                    ja: 'A：どうして休[やす]みましたか。\nB：病気[びょうき]でした。',
                    translation: 'A: Mengapa tidak masuk? B: Saya sakit.',
                    note: '病気でした menjawab dengan alasan sakit; jawaban tidak harus mengulang kata どうして.'
                },
                {
                    kind: 'reading',
                    context: 'Pertandingan dibatalkan karena hujan.',
                    ja: '昨日[きのう]は雨[あめ]でした。なぜ試合[しあい]がありませんでしたか。雨[あめ]だからです。',
                    translation: 'Kemarin hujan. Mengapa tidak ada pertandingan? Karena hujan.',
                    note: 'なぜ meminta alasan pertandingan tidak ada, dan 雨だからです mengungkap sebabnya secara eksplisit.'
                }
            ],
            usage: {
                when: 'Gunakan saat kamu ingin mengetahui alasan seseorang melakukan atau tidak melakukan sesuatu.',
                nuance: 'Pertanyaan どうして bisa terdengar menuntut penjelasan dalam situasi sensitif; perhatikan nada dan hubungan dengan lawan bicara.'
            },
            mistakes: [
                {
                    wrong: 'どうやって昨日[きのう]休[やす]みましたか。',
                    right: 'どうして昨日[きのう]休[やす]みましたか。',
                    reason: 'どうやって menanyakan cara, bukan sebab; untuk alasan gunakan どうして atau なぜ.'
                }
            ],
            contrast: {
                title: 'Mengapa atau bagaimana',
                left: {
                    ja: 'どうして昨日[きのう]休[やす]みましたか。',
                    translation: 'Mengapa kemarin tidak masuk?',
                    note: 'どうして昨日休みましたか meminta alasan tidak hadir.'
                },
                right: {
                    ja: 'どうやって学校[がっこう]へ行[い]きますか。',
                    translation: 'Bagaimana cara pergi ke sekolah?',
                    note: 'どうやって学校へ行きますか meminta cara atau sarana perjalanan ke sekolah.'
                },
                takeaway: 'どうして／なぜ bertanya sebab; どうやって bertanya cara.'
            },
            summary: [
                'どうして dan なぜ menanyakan penyebab atau alasan.',
                'Peristiwanya tetap dikonjugasikan sesuai waktu dan kesopanan.',
                'Bedakan pertanyaan alasan dari pertanyaan cara どうやって.'
            ],
            production: {
                prompt: 'Tanyakan mengapa temanmu pulang lebih awal kemarin.',
                sample: 'どうして昨日[きのう]早[はや]く帰[かえ]りましたか。',
                translation: 'Mengapa kemarin pulang lebih awal?',
                note: 'Letakkan どうして sebelum kejadian yang hendak ditanyakan alasannya; gunakan bentuk lampau untuk peristiwa kemarin.'
            }
        },
        questionFeedback: [
            [
                'Tepat. Pertanyaan meminta alasan tidak hadir kemarin; jawaban lazim memakai からです atau penjelasan sebab.',
                'Bentuk ini kurang tepat. どうやって menanyakan cara, bukan sebab; untuk alasan gunakan どうして atau なぜ.',
                'Kalimat ini berarti “Bagaimana cara pergi ke sekolah?”, berbeda dengan makna yang ditanyakan.',
                'Bentuk “なぜ遅[おく]れましたか。” merupakan contoh lain dan tidak menyatakan makna spesifik yang diminta.'
            ],
            [
                'Tidak tepat. 〜どうして・なぜ mempunyai konstruksi dan fungsi tertentu; perubahan harus mengikuti contoh formasi.',
                'Tepat. どうして dan なぜ menanyakan alasan. どうして umum dalam percakapan; なぜ cenderung terdengar lebih formal atau analitis, tergantung konteks.',
                'Tidak tepat. どうやって menanyakan cara, bukan sebab; untuk alasan gunakan どうして atau なぜ.',
                'Tidak sama: どうして bertanya mengapa, どうやって bertanya bagaimana caranya.'
            ],
            [
                'Bentuk ini tidak disarankan. どうやって menanyakan cara, bukan sebab; untuk alasan gunakan どうして atau なぜ.',
                'Bentuk “なぜ遅[おく]れましたか。” tidak menyampaikan makna pembanding yang diminta.',
                'Benar. “どうやって学校[がっこう]へ行[い]きますか。” cocok dengan makna yang diminta. どうして bertanya mengapa, どうやって bertanya bagaimana caranya.',
                'Bukan pilihan ini. “どうして昨日[きのう]休[やす]みましたか。” berarti “Mengapa kemarin tidak masuk?”.'
            ]
        ]
    },
    G109: {
        teaching: {
            goal: 'Menerangkan kata benda dengan klausa bentuk kamus.',
            situation: 'Kamu menunjuk buku yang akan dibeli nanti. Kamu dapat mengatakannya dengan:',
            meaning: 'Kata kerja bentuk biasa dapat diletakkan sebelum kata benda untuk menjelaskan benda mana atau orang seperti apa yang dimaksud. Dalam pola Vる + N, klausa penerang memakai bentuk biasa nonlampau; bentuk ini bisa berkaitan dengan kebiasaan atau kejadian yang belum terjadi, bergantung penanda waktu.\n\nKata benda yang diterangkan datang setelah seluruh klausa, dan partikel yang menentukan perannya dalam kalimat utama datang setelah kata benda tersebut. Tidak ada kata penghubung khusus seperti “yang” dalam bahasa Indonesia.',
            meaningSpotlight: {
                heading: 'Klausa sebelum buku yang dimaksud',
                interpretation: 'Kalimat ini berarti “buku yang akan saya beli besok adalah ini”. 明日買う menerangkan 本, sedangkan 本はこれです adalah kerangka kalimat utamanya. Bentuk 買う tidak lampau karena pembelian ditempatkan pada besok.'
            },
            formation: {
                steps: [
                    {
                        from: '読[よ]む',
                        to: '読[よ]む本[ほん]',
                        note: 'Susun [klausa bentuk biasa nonlampau] + N. Contohnya 書く人 (I), 食べる人 (II), する人／来る人 (III). Gunakan bentuk kamus, bukan ます, sebelum nomina. Letakkan は・が・を setelah frasa nomina lengkap bila diperlukan.'
                    }
                ],
                rows: [
                    {
                        base: '書[か]く',
                        formed: '書[か]く人[ひと]',
                        note: 'Kelompok I: 書[か]く → 書[か]く人[ひと]. Terapkan bentuk biasa nonlampau＋N sesuai perubahan bentuk kelompoknya.'
                    },
                    {
                        base: '読[よ]む',
                        formed: '読[よ]む人[ひと]',
                        note: 'Kelompok I: 読[よ]む → 読[よ]む人[ひと]. Terapkan bentuk biasa nonlampau＋N sesuai perubahan bentuk kelompoknya.'
                    },
                    {
                        base: '食[た]べる',
                        formed: '食[た]べる人[ひと]',
                        note: 'Kelompok II: 食[た]べる → 食[た]べる人[ひと]. Terapkan bentuk biasa nonlampau＋N sesuai perubahan bentuk kelompoknya.'
                    },
                    {
                        base: 'する',
                        formed: 'する人[ひと]',
                        note: 'Kelompok III: する → する人[ひと]. Terapkan bentuk biasa nonlampau＋N sesuai perubahan bentuk kelompoknya.'
                    },
                    {
                        base: '来[く]る',
                        formed: '来[く]る人[ひと]',
                        note: 'Kelompok III: 来[く]る → 来[く]る人[ひと]. Terapkan bentuk biasa nonlampau＋N sesuai perubahan bentuk kelompoknya.'
                    }
                ],
                note: 'Susun [klausa bentuk biasa nonlampau] + N. Contohnya 書く人 (I), 食べる人 (II), する人／来る人 (III). Gunakan bentuk kamus, bukan ます, sebelum nomina. Letakkan は・が・を setelah frasa nomina lengkap bila diperlukan.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu menunjuk buku yang akan dibeli nanti.',
                    ja: '明日[あした]買[か]う本[ほん]はこれです。',
                    translation: 'Buku yang akan saya beli besok adalah ini.',
                    note: '明日買う menjawab “buku yang mana”, sedangkan これです menunjukkan buku yang dimaksud.'
                },
                {
                    kind: 'dialogue',
                    context: 'Memilih buku berdasarkan kegiatan besok.',
                    ja: 'A：どの本[ほん]ですか。\nB：明日[あした]読[よ]む本[ほん]です。',
                    translation: 'A: Buku yang mana? B: Buku yang akan dibaca besok.',
                    note: '明日読む本 menggunakan kegiatan membaca besok untuk membedakan buku yang sedang dibahas.'
                },
                {
                    kind: 'reading',
                    context: 'Memutuskan film akhir pekan.',
                    ja: '週末[しゅうまつ]に見[み]る映画[えいが]を決[き]めました。とても楽[たの]しみです。',
                    translation: 'Saya sudah menentukan film yang akan ditonton akhir pekan. Saya sangat menantikannya.',
                    note: '週末に見る menerangkan 映画; を muncul setelah 映画 karena keseluruhan frasa menjadi objek 決めました.'
                }
            ],
            usage: {
                when: 'Pakai untuk memperjelas orang atau benda melalui kegiatan yang biasa dilakukan atau akan dilakukan.',
                nuance: 'Bentuk nonlampau tidak otomatis berarti “sedang sekarang”. Perhatikan 明日 atau 週末 dan hubungan klausa penerang dengan kata benda.'
            },
            mistakes: [
                {
                    wrong: '明日[あした]買[か]います本[ほん]。',
                    right: '明日[あした]買[か]う本[ほん]はこれです。',
                    reason: 'Sebelum kata benda gunakan bentuk biasa 買う, bukan bentuk sopan 買います.'
                }
            ],
            contrast: {
                title: 'Kegiatan mendatang atau sudah terjadi',
                left: {
                    ja: '明日[あした]買[か]う本[ほん]はこれです。',
                    translation: 'Buku yang akan saya beli besok adalah ini.',
                    note: '明日買う本 memakai 買う untuk pembelian yang belum terjadi.'
                },
                right: {
                    ja: '昨日[きのう]買[か]った本[ほん]です。',
                    translation: 'Ini buku yang saya beli kemarin.',
                    note: '昨日買った本 memakai 買った untuk pembelian yang sudah terjadi.'
                },
                takeaway: 'Waktu klausa penerang ditentukan oleh bentuk verba dan konteks, bukan oleh kata benda 本.'
            },
            summary: [
                'Klausa bentuk biasa nonlampau dapat menerangkan nomina secara langsung.',
                'Letakkan seluruh klausa sebelum N, lalu partikel kalimat utama setelah N.',
                'Gunakan Vた + N untuk peristiwa yang sudah selesai.'
            ],
            production: {
                prompt: 'Buat frasa “film yang akan saya tonton besok” dengan klausa penerang.',
                sample: '明日[あした]見[み]る映画[えいが]はこれです。',
                translation: 'Film yang akan saya tonton besok adalah ini.',
                note: 'Tempatkan 明日見る langsung sebelum 映画: tidak perlu の atau こと di antara keduanya.'
            }
        },
        questionFeedback: [
            [
                'Bentuk “作[つく]る料理[りょうり]” merupakan contoh lain dan tidak menyatakan makna spesifik yang diminta.',
                'Tepat. 明日買う menerangkan 本: buku mana yang sedang dibicarakan; bukan kalimat terpisah “besok membeli”.',
                'Bentuk ini kurang tepat. Sebelum kata benda gunakan bentuk biasa 買う, bukan bentuk sopan 買います.',
                'Kalimat ini berarti “Ini buku yang saya beli kemarin.”, berbeda dengan makna yang ditanyakan.'
            ],
            [
                'Tidak sama: Vる＋N menerangkan tindakan nonlampau; Vた＋N menerangkan kejadian lampau.',
                'Tidak tepat. Vる＋N mempunyai konstruksi dan fungsi tertentu; perubahan harus mengikuti contoh formasi.',
                'Tepat. Klausa kata kerja bentuk biasa dapat diletakkan langsung sebelum kata benda untuk menerangkannya. Vる＋N sering menjelaskan tindakan nonlampau atau masa depan yang berkaitan dengan N.',
                'Tidak tepat. Sebelum kata benda gunakan bentuk biasa 買う, bukan bentuk sopan 買います.'
            ],
            [
                'Bukan pilihan ini. “明日[あした]買[か]う本[ほん]はこれです。” berarti “Buku yang akan saya beli besok adalah ini.”.',
                'Bentuk ini tidak disarankan. Sebelum kata benda gunakan bentuk biasa 買う, bukan bentuk sopan 買います.',
                'Bentuk “作[つく]る料理[りょうり]” tidak menyampaikan makna pembanding yang diminta.',
                'Benar. “昨日[きのう]買[か]った本[ほん]です。” cocok dengan makna yang diminta. Vる＋N menerangkan tindakan nonlampau; Vた＋N menerangkan kejadian lampau.'
            ]
        ]
    },
    G110: {
        teaching: {
            goal: 'Menerangkan kata benda dengan kejadian yang sudah dilakukan.',
            situation: 'Kamu menunjukkan foto yang diambil kemarin. Kamu dapat mengatakannya dengan:',
            meaning: 'Vた + N digunakan ketika kata benda diterangkan oleh tindakan yang telah terjadi. Kata kerja dalam klausa penerang memakai bentuk lampau biasa (た形), bukan bentuk sopan ました. Dengan demikian pembicara dapat membedakan, misalnya, buku yang sudah dibeli dan buku yang akan dibeli.\n\nKlausa penerang menempel langsung sebelum kata benda. Setelah frasa itu terbentuk, seluruh frasa dapat menjadi topik, objek, atau bagian lain dari kalimat utama.',
            meaningSpotlight: {
                heading: 'Foto yang sudah diambil kemarin',
                interpretation: 'Kalimat ini menyatakan foto yang dimaksud adalah hasil pemotretan kemarin. 昨日撮った menerangkan 写真, kemudian はこれです menjelaskan bahwa foto itulah yang sedang ditunjuk.'
            },
            formation: {
                steps: [
                    {
                        from: '買[か]った',
                        to: '買[か]った本[ほん]',
                        note: 'Susun [klausa bentuk lampau biasa Vた] + N: 書く→書いた人、読む→読んだ人 (I); 食べる→食べた人 (II); する→した人、来る→来た人 (III). Kelompok I mengikuti perubahan bunyi た形, termasuk 行く→行った.'
                    }
                ],
                rows: [
                    {
                        base: '書[か]く',
                        formed: '書[か]いた人[ひと]',
                        note: 'Kelompok I: 書[か]く → 書[か]いた人[ひと]. Terapkan た形＋N sesuai perubahan bentuk kelompoknya.'
                    },
                    {
                        base: '読[よ]む',
                        formed: '読[よ]んだ人[ひと]',
                        note: 'Kelompok I: 読[よ]む → 読[よ]んだ人[ひと]. Terapkan た形＋N sesuai perubahan bentuk kelompoknya.'
                    },
                    {
                        base: '食[た]べる',
                        formed: '食[た]べた人[ひと]',
                        note: 'Kelompok II: 食[た]べる → 食[た]べた人[ひと]. Terapkan た形＋N sesuai perubahan bentuk kelompoknya.'
                    },
                    {
                        base: 'する',
                        formed: 'した人[ひと]',
                        note: 'Kelompok III: する → した人[ひと]. Terapkan た形＋N sesuai perubahan bentuk kelompoknya.'
                    },
                    {
                        base: '来[く]る',
                        formed: '来[き]た人[ひと]',
                        note: 'Kelompok III: 来[く]る → 来[き]た人[ひと]. Terapkan た形＋N sesuai perubahan bentuk kelompoknya.'
                    }
                ],
                note: 'Susun [klausa bentuk lampau biasa Vた] + N: 書く→書いた人、読む→読んだ人 (I); 食べる→食べた人 (II); する→した人、来る→来た人 (III). Kelompok I mengikuti perubahan bunyi た形, termasuk 行く→行った.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu menunjukkan foto yang diambil kemarin.',
                    ja: '昨日[きのう]撮[と]った写真[しゃしん]はこれです。',
                    translation: 'Foto yang saya ambil kemarin adalah ini.',
                    note: '撮った menyatakan tindakan mengambil foto telah terjadi sebelum saat kalimat diucapkan.'
                },
                {
                    kind: 'dialogue',
                    context: 'Memilih kue berdasarkan siapa yang membuatnya.',
                    ja: 'A：どのケーキですか。\nB：母[はは]が作[つく]ったケーキです。',
                    translation: 'A: Kue yang mana? B: Kue yang dibuat ibu.',
                    note: '母が作った adalah klausa penerang “yang dibuat ibu”; が menunjukkan pelaku di dalam klausa.'
                },
                {
                    kind: 'reading',
                    context: 'Membaca buku yang dibeli kemarin.',
                    ja: '昨日[きのう]買[か]った本[ほん]を読[よ]んでいます。とてもおもしろいです。',
                    translation: 'Saya sedang membaca buku yang dibeli kemarin. Sangat menarik.',
                    note: '昨日買った menerangkan 本 yang menjadi objek 読んでいます; kedua verba memiliki fungsi dan waktu yang berbeda.'
                }
            ],
            usage: {
                when: 'Gunakan saat mengidentifikasi orang atau barang lewat tindakan yang sudah selesai.',
                nuance: 'Jangan menempelkan ました langsung ke nomina dalam klausa penerang dasar. Partikel pada kalimat utama diletakkan setelah nomina yang diterangkan.'
            },
            mistakes: [
                {
                    wrong: '昨日[きのう]撮[と]りました写真[しゃしん]。',
                    right: '昨日[きのう]撮[と]った写真[しゃしん]はこれです。',
                    reason: 'Bentuk sopan 撮りました tidak dipakai langsung sebelum kata benda; ubah ke 撮った.'
                }
            ],
            contrast: {
                title: 'Sudah terjadi atau belum',
                left: {
                    ja: '昨日[きのう]撮[と]った写真[しゃしん]はこれです。',
                    translation: 'Foto yang saya ambil kemarin adalah ini.',
                    note: '昨日撮った写真 menyebut foto yang telah diambil kemarin.'
                },
                right: {
                    ja: '明日[あした]撮[と]る写真[しゃしん]です。',
                    translation: 'Ini foto yang akan diambil besok.',
                    note: '明日撮る写真 menyebut foto yang akan diambil besok.'
                },
                takeaway: 'た形 memberi waktu lampau pada klausa penerang; bentuk kamus memberi nonlampau.'
            },
            summary: [
                'Vた + N menerangkan nomina melalui peristiwa yang telah terjadi.',
                'Gunakan た形 Kelompok I, II, dan III sebelum nomina.',
                'Partikel kalimat utama datang setelah seluruh frasa nomina.'
            ],
            production: {
                prompt: 'Tulis frasa “buku yang saya baca kemarin” lalu jadikan kalimat sederhana.',
                sample: '昨日[きのう]読[よ]んだ本[ほん]はこれです。',
                translation: 'Buku yang saya baca kemarin adalah ini.',
                note: 'Gunakan 昨日読んだ本; jangan memakai 昨日読みました本.'
            }
        },
        questionFeedback: [
            [
                'Kalimat ini berarti “Ini foto yang akan diambil besok.”, berbeda dengan makna yang ditanyakan.',
                'Bentuk “会[あ]った人[ひと]” merupakan contoh lain dan tidak menyatakan makna spesifik yang diminta.',
                'Tepat. 昨日撮った menerangkan foto berdasarkan kejadian mengambilnya di masa lalu.',
                'Bentuk ini kurang tepat. Bentuk sopan 撮りました tidak dipakai langsung sebelum kata benda; ubah ke 撮った.'
            ],
            [
                'Tidak tepat. Bentuk sopan 撮りました tidak dipakai langsung sebelum kata benda; ubah ke 撮った.',
                'Tidak sama: Vた＋N untuk kejadian lampau; Vる＋N untuk nonlampau.',
                'Tidak tepat. Vた＋N mempunyai konstruksi dan fungsi tertentu; perubahan harus mengikuti contoh formasi.',
                'Tepat. Vた＋N menjadikan klausa lampau sebagai keterangan kata benda. Gunakan bentuk biasa た, meskipun kalimat utama berakhir dengan です.'
            ],
            [
                'Benar. “明日[あした]撮[と]る写真[しゃしん]です。” cocok dengan makna yang diminta. Vた＋N untuk kejadian lampau; Vる＋N untuk nonlampau.',
                'Bukan pilihan ini. “昨日[きのう]撮[と]った写真[しゃしん]はこれです。” berarti “Foto yang saya ambil kemarin adalah ini.”.',
                'Bentuk ini tidak disarankan. Bentuk sopan 撮りました tidak dipakai langsung sebelum kata benda; ubah ke 撮った.',
                'Bentuk “会[あ]った人[ひと]” tidak menyampaikan makna pembanding yang diminta.'
            ]
        ]
    },
    G111: {
        teaching: {
            goal: 'Meletakkan い-adjektiva langsung sebelum kata benda.',
            situation: 'Kamu menggambarkan rumah yang sedang dilihat. Kamu dapat mengatakannya dengan:',
            meaning: 'い-adjektiva dapat langsung ditempatkan sebelum kata benda untuk menjelaskan cirinya, misalnya 大きい家 (rumah besar) atau 新しい本 (buku baru). Bentuk dasarnya berakhir dengan い dan tidak membutuhkan な atau の sebelum nomina.\n\nFrasa adjektiva + nomina dapat menjadi bagian dari kalimat lengkap. Jika adjektivanya ditempatkan sebagai predikat, susunannya berubah menjadi Nは大きいです. Jangan mencampuradukkan pola penerang sebelum nomina dengan pola predikat.',
            meaningSpotlight: {
                heading: 'Sifat besar yang melekat pada rumah',
                interpretation: 'Kalimat ini mengungkap kesan bahwa rumah yang dilihat berukuran besar. 大きい langsung menerangkan 家, sedangkan ですね mengundang persetujuan atau menunjukkan kesan kepada lawan bicara.'
            },
            formation: {
                steps: [
                    {
                        from: '新[あたら]しい',
                        to: '新[あたら]しい本[ほん]',
                        note: 'Susun い-adjektiva + N: 新しい本、安い店、大きい家. Tidak perlu penghubung tambahan. Khusus いい “baik”, bentuk yang dipakai sebelum nomina tetap いい本, tetapi perubahan lain memakai dasar よい.'
                    }
                ],
                rows: [
                    {
                        base: '新[あたら]しい',
                        formed: '新[あたら]しい本[ほん]',
                        note: '新しい langsung diikuti 本 karena merupakan い-adjektiva.'
                    },
                    {
                        base: '安[やす]い',
                        formed: '安[やす]い店[みせ]',
                        note: '安い langsung menerangkan 店 tanpa tambahan な atau の.'
                    }
                ],
                note: 'Susun い-adjektiva + N: 新しい本、安い店、大きい家. Tidak perlu penghubung tambahan. Khusus いい “baik”, bentuk yang dipakai sebelum nomina tetap いい本, tetapi perubahan lain memakai dasar よい.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu menggambarkan rumah yang sedang dilihat.',
                    ja: '大[おお]きい家[いえ]ですね。',
                    translation: 'Rumah yang besar, ya.',
                    note: 'Dalam 大きい家, 大きい adalah sifat yang melekat pada nomina 家, bukan predikat terpisah.'
                },
                {
                    kind: 'dialogue',
                    context: 'Menjelaskan seperti apa tas yang dimaksud.',
                    ja: 'A：どんなかばんですか。\nB：小[ちい]さいかばんです。',
                    translation: 'A: Tas seperti apa? B: Tas kecil.',
                    note: '小さいかばん menempatkan sifat kecil langsung sebelum kata benda yang diterangkan.'
                },
                {
                    kind: 'reading',
                    context: 'Membeli bunga berwarna merah.',
                    ja: '赤[あか]い花[はな]を買[か]いました。きれいな花[はな]です。',
                    translation: 'Saya membeli bunga merah. Bunganya indah.',
                    note: '赤い menerangkan 花 pada kalimat pertama; きれいな pada kalimat berikut menunjukkan bahwa jenis adjektivanya berbeda.'
                }
            ],
            usage: {
                when: 'Pakai untuk menamai orang atau benda sekaligus memberi ciri dengan い-adjektiva.',
                nuance: 'Banyak kata sifat berakhir い, tetapi jangan klasifikasikan semua kata berdasarkan huruf terakhir saja: きれい termasuk な-adjektiva.'
            },
            mistakes: [
                {
                    wrong: '大[おお]きいな家[いえ]。',
                    right: '大[おお]きい家[いえ]ですね。',
                    reason: 'い-adjektiva biasa tidak menggunakan な sebelum kata benda.'
                }
            ],
            contrast: {
                title: 'い-adjektiva atau な-adjektiva',
                left: {
                    ja: '大[おお]きい家[いえ]ですね。',
                    translation: 'Rumah yang besar, ya.',
                    note: '大きい家 memakai い-adjektiva langsung sebelum nomina.'
                },
                right: {
                    ja: '静[しず]かな家[いえ]です。',
                    translation: 'Ini rumah yang tenang.',
                    note: '静かな家 memerlukan な antara sifat dan nomina.'
                },
                takeaway: 'Jenis adjektiva menentukan apakah penghubung な diperlukan.'
            },
            summary: [
                'い-adjektiva langsung menerangkan nomina tanpa な atau の.',
                'Frasa sifat + nomina dapat diikuti partikel untuk kalimat lengkap.',
                'Bandingkan dengan な-adjektiva yang memerlukan な sebelum N.'
            ],
            production: {
                prompt: 'Tulis frasa “buku baru” dan buat satu kalimat tentang buku itu.',
                sample: '新[あたら]しい本[ほん]です。',
                translation: 'Ini buku baru.',
                note: 'Letakkan 新しい tepat sebelum 本; jangan memakai 新しいな本.'
            }
        },
        questionFeedback: [
            [
                'Bentuk ini kurang tepat. い-adjektiva biasa tidak menggunakan な sebelum kata benda.',
                'Kalimat ini berarti “Ini rumah yang tenang.”, berbeda dengan makna yang ditanyakan.',
                'Bentuk “安[やす]い店[みせ]” merupakan contoh lain dan tidak menyatakan makna spesifik yang diminta.',
                'Tepat. 大きい menerangkan 家 secara langsung, sehingga pembaca tahu rumah seperti apa yang dimaksud.'
            ],
            [
                'Tepat. い-adjektiva langsung menerangkan kata benda tanpa の atau な tambahan. Akhiran い tetap ada, kecuali ketika sifatnya diubah ke bentuk lain.',
                'Tidak tepat. い-adjektiva biasa tidak menggunakan な sebelum kata benda.',
                'Tidak sama: い-adjektiva＋N tanpa な; な-adjektiva＋な＋N.',
                'Tidak tepat. い形容詞＋N mempunyai konstruksi dan fungsi tertentu; perubahan harus mengikuti contoh formasi.'
            ],
            [
                'Bentuk “安[やす]い店[みせ]” tidak menyampaikan makna pembanding yang diminta.',
                'Benar. “静[しず]かな家[いえ]です。” cocok dengan makna yang diminta. い-adjektiva＋N tanpa な; な-adjektiva＋な＋N.',
                'Bukan pilihan ini. “大[おお]きい家[いえ]ですね。” berarti “Rumah yang besar, ya.”.',
                'Bentuk ini tidak disarankan. い-adjektiva biasa tidak menggunakan な sebelum kata benda.'
            ]
        ]
    },
    G112: {
        teaching: {
            goal: 'Menghubungkan な-adjektiva dengan kata benda memakai な.',
            situation: 'Kamu sedang mencari kafe yang tenang. Kamu dapat mengatakannya dengan:',
            meaning: 'な-adjektiva memerlukan な ketika langsung menerangkan kata benda. Contohnya 静かなカフェ (kafe tenang) dan 便利な町 (kota yang praktis). な bukan bagian dari nama tempat, melainkan unsur yang menghubungkan sifat dengan nomina.\n\nKetika な-adjektiva menjadi predikat, bentuknya berbeda: このカフェは静かです, tanpa な sebelum です. Karena itu, perhatikan apakah kata sifat sedang menerangkan nomina atau menutup kalimat.',
            meaningSpotlight: {
                heading: 'Menghubungkan tenang dengan kafe',
                interpretation: 'Kalimat ini menyatakan bahwa pembicara menyukai kafe yang tenang. 静かな menerangkan jenis kafe, lalu keseluruhan 静かなカフェ ditandai が sebagai hal yang disukai.'
            },
            formation: {
                steps: [
                    {
                        from: '便利[べんり]',
                        to: '便利[べんり]な店[みせ]',
                        note: 'Susun bentuk dasar な-adjektiva + な + N: 静かなカフェ、便利な町、有名な店. Pada predikat, gunakan 静かです. Catatan: きれい, meskipun berakhir huruf い, juga termasuk な-adjektiva: きれいな部屋.'
                    }
                ],
                rows: [
                    {
                        base: '便利[べんり]',
                        formed: '便利[べんり]な店[みせ]',
                        note: '便利 membutuhkan な ketika menerangkan 店 secara langsung.'
                    },
                    {
                        base: '元気[げんき]',
                        formed: '元気[げんき]な子[こ]',
                        note: '元気な子 membentuk frasa “anak yang sehat/ceria”; 元気 adalah な-adjektiva.'
                    }
                ],
                note: 'Susun bentuk dasar な-adjektiva + な + N: 静かなカフェ、便利な町、有名な店. Pada predikat, gunakan 静かです. Catatan: きれい, meskipun berakhir huruf い, juga termasuk な-adjektiva: きれいな部屋.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu sedang mencari kafe yang tenang.',
                    ja: '静[しず]かなカフェが好[す]きです。',
                    translation: 'Saya suka kafe yang tenang.',
                    note: 'な menghubungkan sifat 静か dengan カフェ, bukan menandai subjek atau kesukaan.'
                },
                {
                    kind: 'dialogue',
                    context: 'Menggambarkan suatu kota.',
                    ja: 'A：どんな町[まち]ですか。\nB：便利[べんり]な町[まち]です。',
                    translation: 'A: Kota seperti apa? B: Kota yang praktis.',
                    note: '便利な町 adalah frasa nomina dengan 便利 sebagai sifat; tidak sama dengan 便利です yang menjadi predikat.'
                },
                {
                    kind: 'reading',
                    context: 'Mengenalkan toko yang terkenal.',
                    ja: 'ここは有名[ゆうめい]な店[みせ]です。おいしいケーキがあります。',
                    translation: 'Ini toko yang terkenal. Ada kue lezat.',
                    note: '有名な menerangkan 店 sebelum kalimat berikut menyebut bahwa di sana ada kue yang lezat.'
                }
            ],
            usage: {
                when: 'Pakai ketika な-adjektiva langsung diikuti kata benda yang dijelaskan sifatnya.',
                nuance: 'Bedakan posisi sebelum nomina dan akhir predikat; menambahkan な tepat sebelum です adalah kesalahan umum pada pola sopan dasar.'
            },
            mistakes: [
                {
                    wrong: '静[しず]かカフェが好[す]きです。',
                    right: '静[しず]かなカフェが好[す]きです。',
                    reason: 'Bentuk な-adjektiva sebelum kata benda memerlukan な: 静かなカフェ.'
                }
            ],
            contrast: {
                title: 'Sifat sebelum nomina atau predikat',
                left: {
                    ja: '静[しず]かなカフェが好[す]きです。',
                    translation: 'Saya suka kafe yang tenang.',
                    note: '静かなカフェが好きです menerangkan jenis kafe yang disukai.'
                },
                right: {
                    ja: 'このカフェは静[しず]かです。',
                    translation: 'Kafe ini tenang.',
                    note: 'このカフェは静かです menyampaikan bahwa kafe tertentu tenang.'
                },
                takeaway: 'な diperlukan sebelum kata benda, tetapi tidak sebelum です pada predikat sopan.'
            },
            summary: [
                'な-adjektiva + な + N digunakan untuk menerangkan nomina.',
                'Pada predikat sopan gunakan な-adjektiva + です tanpa な.',
                'Kata seperti きれい tetap termasuk な-adjektiva.'
            ],
            production: {
                prompt: 'Tuliskan frasa “kota yang ramai” menggunakan な-adjektiva.',
                sample: 'にぎやかな町[まち]です。',
                translation: 'Ini kota yang ramai.',
                note: 'Gunakan にぎやかな町; jangan menambahkan です di tengah frasa.'
            }
        },
        questionFeedback: [
            [
                'Tepat. 静かな membatasi jenis kafe yang disukai; な berfungsi sebagai penghubung sifat ke kata benda.',
                'Bentuk ini kurang tepat. Bentuk な-adjektiva sebelum kata benda memerlukan な: 静かなカフェ.',
                'Kalimat ini berarti “Kafe ini tenang.”, berbeda dengan makna yang ditanyakan.',
                'Bentuk “元気[げんき]な子[こ]” merupakan contoh lain dan tidak menyatakan makna spesifik yang diminta.'
            ],
            [
                'Tidak tepat. な形容詞な＋N mempunyai konstruksi dan fungsi tertentu; perubahan harus mengikuti contoh formasi.',
                'Tepat. な-adjektiva biasanya memerlukan な ketika langsung menerangkan kata benda, misalnya 静かな場所. Saat menjadi predikat sopan, gunakan 静かです tanpa な.',
                'Tidak tepat. Bentuk な-adjektiva sebelum kata benda memerlukan な: 静かなカフェ.',
                'Tidak sama: 静かな＋N menerangkan benda; 静かです menjadi predikat.'
            ],
            [
                'Bentuk ini tidak disarankan. Bentuk な-adjektiva sebelum kata benda memerlukan な: 静かなカフェ.',
                'Bentuk “元気[げんき]な子[こ]” tidak menyampaikan makna pembanding yang diminta.',
                'Benar. “このカフェは静[しず]かです。” cocok dengan makna yang diminta. 静かな＋N menerangkan benda; 静かです menjadi predikat.',
                'Bukan pilihan ini. “静[しず]かなカフェが好[す]きです。” berarti “Saya suka kafe yang tenang.”.'
            ]
        ]
    },
    G113: {
        teaching: {
            goal: 'Menilai seseorang mahir dalam suatu keterampilan dengan が上手.',
            situation: 'Kamu memuji kemampuan kakak menggambar. Kamu dapat mengatakannya dengan:',
            meaning: 'Nが上手です digunakan untuk menilai bahwa seseorang terampil dalam suatu bidang atau kegiatan. Orang yang dinilai dapat dijadikan topik dengan は, sedangkan が menandai bidang keterampilannya, misalnya 絵、料理 atau 日本語.\n\n上手 adalah な-adjektiva, tetapi dalam pola predikat diikuti です tanpa な. Ungkapan ini lebih alami untuk memuji orang lain; untuk diri sendiri, pernyataan langsung “saya 上手” bisa terdengar menyombongkan diri.',
            meaningSpotlight: {
                heading: 'Menilai keterampilan menggambar kakak',
                interpretation: 'Kalimat ini memberi tahu bahwa kakak perempuan adalah orang yang dinilai, sementara 絵が menunjukkan bidang menggambar. 上手です menyampaikan penilaian bahwa kemampuan menggambarnya baik.'
            },
            formation: {
                steps: [
                    {
                        from: '料理[りょうり]',
                        to: '料理[りょうり]が上手[じょうず]です。',
                        note: 'Susun [orang]は + [bidang/kegiatan]が + 上手です: 姉は絵が上手です、父は料理が上手です. 上手 adalah な-adjektiva; untuk menerangkan nomina gunakan 上手な人.'
                    }
                ],
                rows: [
                    {
                        base: '料理[りょうり]',
                        formed: '料理[りょうり]が上手[じょうず]です。',
                        note: '料理が menyebut bidang keterampilan memasak yang dinilai dengan 上手です.'
                    },
                    {
                        base: '日本語[にほんご]',
                        formed: '日本語[にほんご]が上手[じょうず]です。',
                        note: '日本語が menyebut keterampilan bahasa yang dinilai dengan 上手です.'
                    }
                ],
                note: 'Susun [orang]は + [bidang/kegiatan]が + 上手です: 姉は絵が上手です、父は料理が上手です. 上手 adalah な-adjektiva; untuk menerangkan nomina gunakan 上手な人.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu memuji kemampuan kakak menggambar.',
                    ja: '姉[あね]は絵[え]が上手[じょうず]です。',
                    translation: 'Kakak perempuan saya pandai menggambar.',
                    note: '絵が上手です menilai keterampilan pada bidang gambar, bukan sekadar menyatakan kakak menyukai gambar.'
                },
                {
                    kind: 'dialogue',
                    context: 'Teman memuji kemampuan bernyanyi.',
                    ja: 'A：田中[たなか]さんは歌[うた]が上手[じょうず]ですね。\nB：そうですね。',
                    translation: 'A: Tanaka pandai bernyanyi, ya. B: Benar.',
                    note: '歌が上手ですね adalah pujian terhadap kemampuan bernyanyi, dan そうですね menyatakan persetujuan.'
                },
                {
                    kind: 'reading',
                    context: 'Profil singkat keterampilan ayah.',
                    ja: '父[ちち]は料理[りょうり]が上手[じょうず]です。日曜日[にちようび]によく作[つく]ります。',
                    translation: 'Ayah pandai memasak. Hari Minggu sering memasak.',
                    note: '料理が上手 menilai keterampilan memasak; よく作ります kemudian memberi kebiasaan yang mendukung gambaran itu.'
                }
            ],
            usage: {
                when: 'Pakai untuk memuji atau menilai kemampuan orang lain pada bidang tertentu.',
                nuance: 'Kesukaan dan kemampuan berbeda: seseorang bisa 好き tetapi belum tentu 上手. Untuk menyebut diri sendiri, gunakan ungkapan yang lebih rendah hati jika situasinya memerlukan.'
            },
            mistakes: [
                {
                    wrong: '絵[え]を上手[じょうず]です。',
                    right: '姉[あね]は絵[え]が上手[じょうず]です。',
                    reason: 'Bidang keterampilan pada 上手です umumnya ditandai が, bukan を.'
                }
            ],
            contrast: {
                title: 'Mahir atau suka',
                left: {
                    ja: '姉[あね]は絵[え]が上手[じょうず]です。',
                    translation: 'Kakak perempuan saya pandai menggambar.',
                    note: '絵が上手です menilai kemampuan menggambar.'
                },
                right: {
                    ja: '姉[あね]は絵[え]が好[す]きです。',
                    translation: 'Kakak perempuan saya suka menggambar.',
                    note: '絵が好きです menyatakan kesukaan pada gambar atau menggambar sesuai konteks.'
                },
                takeaway: '上手 menilai keterampilan; 好き menilai kesukaan.'
            },
            summary: [
                '上手です menilai keterampilan atau kemahiran.',
                'Gunakan [orang]は[bidang]が上手です.',
                'Jangan menyamakan penilaian mahir dengan suka.'
            ],
            production: {
                prompt: 'Puji keterampilan temanmu memasak dengan satu kalimat sopan.',
                sample: '友達[ともだち]は料理[りょうり]が上手[じょうず]です。',
                translation: 'Teman saya pandai memasak.',
                note: 'Sebut teman sebagai topik, 料理 sebagai bidang dengan が, lalu 上手です.'
            }
        },
        questionFeedback: [
            [
                'Bentuk “日本語[にほんご]が上手[じょうず]です。” merupakan contoh lain dan tidak menyatakan makna spesifik yang diminta.',
                'Tepat. 絵が上手 menyebut bidang keterampilan menggambar; bukan mengatakan kakak menyukai gambar.',
                'Bentuk ini kurang tepat. Bidang keterampilan pada 上手です umumnya ditandai が, bukan を.',
                'Kalimat ini berarti “Kakak perempuan saya suka menggambar.”, berbeda dengan makna yang ditanyakan.'
            ],
            [
                'Tidak sama: 上手 menilai kemampuan; 好き menyatakan kesukaan.',
                'Tidak tepat. 〜が上手です mempunyai konstruksi dan fungsi tertentu; perubahan harus mengikuti contoh formasi.',
                'Tepat. 上手[じょうず] adalah な-adjektiva untuk keterampilan yang baik. Aktivitas atau bidang yang dikuasai biasa ditandai が. Saat memuji orang lain, pola ini terasa alami.',
                'Tidak tepat. Bidang keterampilan pada 上手です umumnya ditandai が, bukan を.'
            ],
            [
                'Bukan pilihan ini. “姉[あね]は絵[え]が上手[じょうず]です。” berarti “Kakak perempuan saya pandai menggambar.”.',
                'Bentuk ini tidak disarankan. Bidang keterampilan pada 上手です umumnya ditandai が, bukan を.',
                'Bentuk “日本語[にほんご]が上手[じょうず]です。” tidak menyampaikan makna pembanding yang diminta.',
                'Benar. “姉[あね]は絵[え]が好[す]きです。” cocok dengan makna yang diminta. 上手 menilai kemampuan; 好き menyatakan kesukaan.'
            ]
        ]
    },
    G114: {
        teaching: {
            goal: 'Menyatakan kurang mahir dengan が下手.',
            situation: 'Kamu mengakui kemampuan berenangmu belum baik. Kamu dapat mengatakannya dengan:',
            meaning: 'Nが下手です atau Vるのが下手です menyatakan bahwa seseorang kurang terampil dalam suatu bidang atau kegiatan. Untuk kegiatan berupa klausa, の mengubah kegiatan itu menjadi hal yang dinilai, kemudian が下手です menunjukkan kurangnya keterampilan.\n\n下手 adalah kebalikan keterampilan dari 上手, bukan kebalikan kesukaan dari 好き. Karena ini penilaian yang bisa terasa negatif, berhati-hatilah ketika menggunakannya untuk orang lain.',
            meaningSpotlight: {
                heading: 'Tidak mahir berenang, tetapi boleh tetap suka',
                interpretation: 'Kalimat ini menetapkan pembicara sebagai topik, lalu 泳ぐの menjadikan “berenang” sebagai kegiatan yang dinilai. が下手です mengungkap bahwa pembicara menganggap kemampuan berenangnya kurang baik.'
            },
            formation: {
                steps: [
                    {
                        from: '歌[うた]',
                        to: '歌[うた]が下手[へた]です。',
                        note: 'Untuk bidang berupa kata benda: 歌が下手です. Untuk kegiatan: [V bentuk kamus] + のが下手です, misalnya 泳ぐのが下手です (I), 食べるのが下手です (II), するのが下手です dan 来るのが下手です (III; gunakan konteks yang masuk akal).'
                    }
                ],
                rows: [
                    {
                        base: '歌[うた]',
                        formed: '歌[うた]が下手[へた]です。',
                        note: '歌が下手 menyatakan kemampuan bernyanyi yang kurang baik sebagai penilaian keterampilan.'
                    },
                    {
                        base: '料理[りょうり]',
                        formed: '料理[りょうり]が下手[へた]です。',
                        note: '料理が下手 menyatakan kemampuan memasak yang kurang baik, bukan rasa tidak suka pada makanan.'
                    },
                    {
                        base: '泳[およ]ぐ',
                        formed: '泳[およ]ぐのが下手[へた]です。',
                        note: 'Kelompok I: bentuk kamus 泳ぐ langsung diikuti のが下手です.'
                    },
                    {
                        base: '説明[せつめい]する',
                        formed: '説明[せつめい]するのが下手[へた]です。',
                        note: 'Kelompok III (する): “kurang pandai menjelaskan”; gunakan Vるの untuk kegiatan.'
                    },
                    {
                        base: '時間[じかん]どおりに来[く]る',
                        formed: '時間[じかん]どおりに来[く]るのが下手[へた]です。',
                        note: 'Kelompok III (来る): “kurang pandai datang tepat waktu”; contoh sesuai kegiatan.'
                    },
                    {
                        base: '歌[うた]う',
                        formed: '歌[うた]うのが下手[へた]です。',
                        note: 'Kelompok I: 歌うの menjadikan “bernyanyi” kegiatan yang dinilai.'
                    },
                    {
                        base: '絵[え]を描[か]く',
                        formed: '絵[え]を描[か]くのが下手[へた]です。',
                        note: 'Kelompok I: klausa kegiatan lengkap diikuti のが下手です.'
                    },
                    {
                        base: '人[ひと]の名前[なまえ]を覚[おぼ]える',
                        formed: '人[ひと]の名前[なまえ]を覚[おぼ]えるのが下手[へた]です。',
                        note: 'Kelompok II: kurang mahir mengingat nama orang; seluruh klausa menjadi kegiatan yang dinilai.'
                    }
                ],
                note: 'Untuk bidang berupa kata benda: 歌が下手です. Untuk kegiatan: [V bentuk kamus] + のが下手です, misalnya 泳ぐのが下手です (I), 食べるのが下手です (II), するのが下手です dan 来るのが下手です (III; gunakan konteks yang masuk akal).'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu mengakui kemampuan berenangmu belum baik.',
                    ja: '私[わたし]は泳[およ]ぐのが下手[へた]です。',
                    translation: 'Saya kurang pandai berenang.',
                    note: '泳ぐの mengubah tindakan berenang menjadi kegiatan yang dievaluasi; 下手 tidak berarti pembicara membenci renang.'
                },
                {
                    kind: 'dialogue',
                    context: 'Berbicara tentang kemampuan olahraga.',
                    ja: 'A：スポーツは得意[とくい]ですか。\nB：いいえ、運動[うんどう]が下手[へた]です。',
                    translation: 'A: Pandai olahraga? B: Tidak, saya kurang mahir berolahraga.',
                    note: '運動が下手です menilai keterampilan berolahraga; jawaban いいえ menyatakan tidak menganggap diri mahir.'
                },
                {
                    kind: 'reading',
                    context: 'Menyukai bernyanyi meskipun belum mahir.',
                    ja: '私[わたし]は歌[うた]が下手[へた]です。でも、歌[うた]うのは好[す]きです。',
                    translation: 'Saya kurang pandai bernyanyi. Tetapi saya suka menyanyi.',
                    note: '歌が下手です dan 歌うのは好きです tidak bertentangan: kemampuan rendah dan kesukaan tetap bisa berjalan bersama.'
                }
            ],
            usage: {
                when: 'Pakai untuk mengakui keterampilan diri yang belum baik atau menilai kemampuan secara hati-hati.',
                nuance: 'Kurang mahir bukan berarti tidak mampu sama sekali. Pada orang lain, ungkapan 下手 bisa terdengar tajam; pertimbangkan hubungan dan situasi.'
            },
            mistakes: [
                {
                    wrong: '泳[およ]ぐを下手[へた]です。',
                    right: '私[わたし]は泳[およ]ぐのが下手[へた]です。',
                    reason: 'Kegiatan harus dibentuk sebagai nomina dengan の sebelum が下手, bukan memakai を.'
                }
            ],
            contrast: {
                title: 'Kurang mahir atau tidak suka',
                left: {
                    ja: '私[わたし]は泳[およ]ぐのが下手[へた]です。',
                    translation: 'Saya kurang pandai berenang.',
                    note: '泳ぐのが下手です menilai kemampuan berenang yang kurang baik.'
                },
                right: {
                    ja: '私[わたし]は泳[およ]ぐのが嫌[きら]いです。',
                    translation: 'Saya tidak suka berenang.',
                    note: '泳ぐのが嫌いです menyatakan tidak menyukai kegiatan berenang.'
                },
                takeaway: '下手 tentang tingkat keterampilan; 嫌い tentang rasa tidak suka.'
            },
            summary: [
                '下手 menyatakan kurang mahir, bukan tidak suka.',
                'Bidang memakai Nが下手; kegiatan memakai Vるのが下手.',
                'Gunakan penilaian ini secara hati-hati ketika membicarakan orang lain.'
            ],
            production: {
                prompt: 'Tulis satu kalimat tentang kegiatan yang menurutmu belum kamu kuasai dengan baik.',
                sample: '私[わたし]は歌[うた]うのが下手[へた]です。',
                translation: 'Saya kurang pandai bernyanyi.',
                note: 'Jika memilih kata kerja, tambahkan の setelah bentuk kamus sebelum が下手です.'
            }
        },
        questionFeedback: [
            [
                'Kalimat ini berarti “Saya tidak suka berenang.”, berbeda dengan makna yang ditanyakan.',
                'Bentuk “料理[りょうり]が下手[へた]です。” merupakan contoh lain dan tidak menyatakan makna spesifik yang diminta.',
                'Tepat. 泳ぐの menjadi aktivitas berenang; が下手 menilai tingkat keterampilan pembicara.',
                'Bentuk ini kurang tepat. Kegiatan harus dibentuk sebagai nomina dengan の sebelum が下手, bukan memakai を.'
            ],
            [
                'Tidak tepat. Kegiatan harus dibentuk sebagai nomina dengan の sebelum が下手, bukan memakai を.',
                'Tidak sama: 下手 menyatakan kemampuan kurang, 嫌い menyatakan tidak suka.',
                'Tidak tepat. 〜が下手です mempunyai konstruksi dan fungsi tertentu; perubahan harus mengikuti contoh formasi.',
                'Tepat. 下手[へた] adalah な-adjektiva untuk keterampilan yang kurang baik. Gunakan が setelah bidang atau kegiatan yang dinominalisasi; pernyataan tentang kemampuan orang lain bisa terasa sensitif.'
            ],
            [
                'Benar. “私[わたし]は泳[およ]ぐのが嫌[きら]いです。” cocok dengan makna yang diminta. 下手 menyatakan kemampuan kurang, 嫌い menyatakan tidak suka.',
                'Bukan pilihan ini. “私[わたし]は泳[およ]ぐのが下手[へた]です。” berarti “Saya kurang pandai berenang.”.',
                'Bentuk ini tidak disarankan. Kegiatan harus dibentuk sebagai nomina dengan の sebelum が下手, bukan memakai を.',
                'Bentuk “料理[りょうり]が下手[へた]です。” tidak menyampaikan makna pembanding yang diminta.'
            ]
        ]
    },
    G115: {
        teaching: {
            goal: 'Membandingkan dua unsur dengan pola AはBより〜.',
            situation: 'Kamu membandingkan kecepatan kereta dan bus. Kamu dapat mengatakannya dengan:',
            meaning: 'Pola AはBより〜 menyatakan bahwa A memiliki sifat tertentu pada tingkat yang lebih tinggi daripada B. A adalah hal utama yang dinilai, sedangkan B sesudah より menjadi titik pembanding. Sifat yang dipakai harus sesuai dengan perbandingannya, misalnya 速い (cepat), 安い (murah), atau 大きい (besar).\n\nより tidak berarti “lebih” jika berdiri sendiri tanpa sifat pembanding. Susunan ini juga tidak berarti B buruk; hanya menyatakan perbedaan pada satu ukuran tertentu.',
            meaningSpotlight: {
                heading: 'Kereta dibandingkan dengan bus',
                interpretation: 'Kalimat ini membahas kereta sebagai topik. バスより menjadikan bus sebagai standar pembanding, sedangkan 速いです menyatakan bahwa kereta lebih cepat pada perbandingan ini.'
            },
            formation: {
                steps: [
                    {
                        from: '日本[にほん]・インドネシア',
                        to: '日本[にほん]はインドネシアより寒[さむ]いです。',
                        note: 'Susun AはBより + adjです: 電車はバスより速いです. Bisa juga memakai sifat な-adjektiva seperti 便利です. Letakkan より setelah unsur pembanding B, bukan setelah A.'
                    }
                ],
                rows: [
                    {
                        base: '日本[にほん]・インドネシア',
                        formed: '日本[にほん]はインドネシアより寒[さむ]いです。',
                        note: 'Jepang menjadi topik, Indonesia pembanding sesudah より, dan 寒い menjadi ukuran perbandingan.'
                    },
                    {
                        base: '今日[きょう]・昨日[きのう]',
                        formed: '今日[きょう]は昨日[きのう]より暑[あつ]いです。',
                        note: '今日 dibandingkan dengan 昨日 menurut sifat 暑い; kedua unsurnya adalah waktu.'
                    }
                ],
                note: 'Susun AはBより + adjです: 電車はバスより速いです. Bisa juga memakai sifat な-adjektiva seperti 便利です. Letakkan より setelah unsur pembanding B, bukan setelah A.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu membandingkan kecepatan kereta dan bus.',
                    ja: '電車[でんしゃ]はバスより速[はや]いです。',
                    translation: 'Kereta lebih cepat daripada bus.',
                    note: 'より menunjukkan bus sebagai pembanding; kereta dinilai lebih cepat pada sifat 速い.'
                },
                {
                    kind: 'dialogue',
                    context: 'Membandingkan ukuran dua kota.',
                    ja: 'A：東京[とうきょう]は大阪[おおさか]より大[おお]きいですか。\nB：はい、大[おお]きいです。',
                    translation: 'A: Tokyo lebih besar daripada Osaka? B: Ya.',
                    note: '東京は大阪より大きいです membandingkan ukuran pada contoh ini, bukan mengatakan Tokyo lebih baik dalam segala hal.'
                },
                {
                    kind: 'reading',
                    context: 'Memilih tas yang ringan dan murah.',
                    ja: 'このかばんはあのかばんより軽[かる]いです。値段[ねだん]も安[やす]いです。',
                    translation: 'Tas ini lebih ringan daripada yang itu. Harganya juga murah.',
                    note: 'より軽い menilai berat relatif terhadap tas lain, lalu 値段も安い menambahkan keunggulan harga.'
                }
            ],
            usage: {
                when: 'Pakai saat membandingkan dua hal berdasarkan satu sifat atau ukuran yang jelas.',
                nuance: 'Hati-hati dengan arah perbandingan: membalik A dan B tanpa mengganti sifat akan membalik maknanya.'
            },
            mistakes: [
                {
                    wrong: '電車[でんしゃ]よりバスは速[はや]いです。',
                    right: '電車[でんしゃ]はバスより速[はや]いです。',
                    reason: 'Ini membalik siapa yang lebih cepat; tempatkan unsur yang ingin dinilai sebelum は.'
                }
            ],
            contrast: {
                title: 'Sudut pembanding dibalik',
                left: {
                    ja: '電車[でんしゃ]はバスより速[はや]いです。',
                    translation: 'Kereta lebih cepat daripada bus.',
                    note: '電車はバスより速いです menekankan kereta sebagai pihak yang lebih cepat.'
                },
                right: {
                    ja: 'バスは電車[でんしゃ]より遅[おそ]いです。',
                    translation: 'Bus lebih lambat daripada kereta.',
                    note: 'バスは電車より遅いです menyampaikan perbandingan setara dengan sifat berlawanan.'
                },
                takeaway: 'Arah A/B dapat dibalik jika sifatnya juga disesuaikan.'
            },
            summary: [
                'AはBより〜 membandingkan A terhadap B pada sifat tertentu.',
                'より ditempatkan setelah B sebagai standar pembanding.',
                'Pastikan arah pembanding dan sifat yang dipilih konsisten.'
            ],
            production: {
                prompt: 'Bandingkan sepeda dan mobil dari segi kecepatan dengan pola より.',
                sample: '車[くるま]は自転車[じてんしゃ]より速[はや]いです。',
                translation: 'Mobil lebih cepat daripada sepeda.',
                note: 'Tempatkan benda yang lebih cepat sebelum は; benda pembanding sesudah より.'
            }
        },
        questionFeedback: [
            [
                'Bentuk ini kurang tepat. Ini membalik siapa yang lebih cepat; tempatkan unsur yang ingin dinilai sebelum は.',
                'Kalimat ini berarti “Bus lebih lambat daripada kereta.”, berbeda dengan makna yang ditanyakan.',
                'Bentuk “今日[きょう]は昨日[きのう]より暑[あつ]いです。” merupakan contoh lain dan tidak menyatakan makna spesifik yang diminta.',
                'Tepat. 電車 yang disebut lebih cepat, bukan バス, karena バス ditempatkan setelah より sebagai pembanding dasar.'
            ],
            [
                'Tepat. Dalam pola AはBより形容詞, A adalah hal yang dinilai, sedangkan B adalah patokan “daripada”. Sifat setelahnya menentukan aspek yang dibandingkan.',
                'Tidak tepat. Ini membalik siapa yang lebih cepat; tempatkan unsur yang ingin dinilai sebelum は.',
                'Tidak sama: Keduanya bisa menggambarkan perbandingan yang sama bila sifat dan arah dibalik dengan benar.',
                'Tidak tepat. AはBより〜 mempunyai konstruksi dan fungsi tertentu; perubahan harus mengikuti contoh formasi.'
            ],
            [
                'Bentuk “今日[きょう]は昨日[きのう]より暑[あつ]いです。” tidak menyampaikan makna pembanding yang diminta.',
                'Benar. “バスは電車[でんしゃ]より遅[おそ]いです。” cocok dengan makna yang diminta. Keduanya bisa menggambarkan perbandingan yang sama bila sifat dan arah dibalik dengan benar.',
                'Bukan pilihan ini. “電車[でんしゃ]はバスより速[はや]いです。” berarti “Kereta lebih cepat daripada bus.”.',
                'Bentuk ini tidak disarankan. Ini membalik siapa yang lebih cepat; tempatkan unsur yang ingin dinilai sebelum は.'
            ]
        ]
    },
    G116: {
        teaching: {
            goal: 'Menanyakan mana yang lebih unggul di antara dua pilihan.',
            situation: 'Kamu ingin tahu teman lebih suka kopi atau teh. Kamu dapat mengatakannya dengan:',
            meaning: 'AとBと、どちらが〜ですか menanyakan mana yang lebih sesuai dengan sebuah sifat di antara dua pilihan yang disebutkan. どちら berarti “yang mana dari dua itu”, sedangkan が menandai pilihan yang akan dinilai. Jawabannya sering menggunakan Aのほうが〜です.\n\nDalam percakapan santai, どっち adalah bentuk yang lebih kasual. Untuk pertanyaan dengan lebih dari dua pilihan, biasanya dibutuhkan konstruksi lain seperti どれ atau 一番.',
            meaningSpotlight: {
                heading: 'Memilih antara kopi dan teh',
                interpretation: 'Kalimat ini membatasi pilihan pada kopi dan teh. どちらが好きですか kemudian menanyakan pilihan yang lebih disukai, bukan meminta daftar semua minuman favorit.'
            },
            formation: {
                steps: [
                    {
                        from: '犬[いぬ]・猫[ねこ]',
                        to: '犬[いぬ]と猫[ねこ]と、どちらが好[す]きですか。',
                        note: 'Susun AとBと、どちらが + sifatですか. Jawaban: Aのほうが + sifatです. Contoh: 電車のほうが速いです. Untuk gaya lebih santai, どっちが dapat menggantikan どちらが.'
                    }
                ],
                rows: [
                    {
                        base: '犬[いぬ]・猫[ねこ]',
                        formed: '犬[いぬ]と猫[ねこ]と、どちらが好[す]きですか。',
                        note: '犬 dan 猫 menjadi dua opsi yang dibandingkan dengan どちらが.'
                    },
                    {
                        base: '夏[なつ]・冬[ふゆ]',
                        formed: '夏[なつ]と冬[ふゆ]と、どちらが好[す]きですか。',
                        note: '夏 dan 冬 juga dapat menjadi pasangan pilihan untuk pertanyaan kesukaan.'
                    }
                ],
                note: 'Susun AとBと、どちらが + sifatですか. Jawaban: Aのほうが + sifatです. Contoh: 電車のほうが速いです. Untuk gaya lebih santai, どっちが dapat menggantikan どちらが.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu ingin tahu teman lebih suka kopi atau teh.',
                    ja: 'コーヒーとお茶[ちゃ]と、どちらが好[す]きですか。',
                    translation: 'Antara kopi dan teh, mana yang lebih disukai?',
                    note: 'どちら mengarahkan pertanyaan pada dua minuman yang sudah disebut, bukan minuman lain.'
                },
                {
                    kind: 'dialogue',
                    context: 'Memilih transportasi yang lebih cepat.',
                    ja: 'A：バスと電車[でんしゃ]と、どちらが速[はや]いですか。\nB：電車[でんしゃ]のほうが速[はや]いです。',
                    translation: 'A: Bus dan kereta, mana yang lebih cepat? B: Kereta lebih cepat.',
                    note: 'Jawaban 電車のほうが速いです memilih kereta dan menyatakan sifat yang dijadikan dasar pilihan.'
                },
                {
                    kind: 'reading',
                    context: 'Dua warna kaus yang sedang dipertimbangkan.',
                    ja: '赤[あか]いシャツと青[あお]いシャツがあります。どちらがいいですか。',
                    translation: 'Ada kemeja merah dan biru. Pilih yang mana?',
                    note: '赤いシャツ dan 青いシャツ menjadi dua opsi, lalu どちらがいいですか meminta pilihan di antara keduanya.'
                }
            ],
            usage: {
                when: 'Pakai untuk menanyakan pilihan atau perbandingan sifat antara tepat dua hal.',
                nuance: 'Jika ingin menanyakan favorit dari banyak pilihan, 何が一番好きですか lebih cocok daripada どちらが.'
            },
            mistakes: [
                {
                    wrong: 'コーヒーとお茶[ちゃ]と、どれが好[す]きですか。',
                    right: 'コーヒーとお茶[ちゃ]と、どちらが好[す]きですか。',
                    reason: 'どれ untuk memilih dari beberapa benda; untuk membandingkan tepat dua pilihan, どちら lebih alami.'
                }
            ],
            contrast: {
                title: 'Dua pilihan atau pertanyaan umum',
                left: {
                    ja: 'コーヒーとお茶[ちゃ]と、どちらが好[す]きですか。',
                    translation: 'Antara kopi dan teh, mana yang lebih disukai?',
                    note: 'どちらが好きですか meminta memilih di antara kopi dan teh.'
                },
                right: {
                    ja: 'コーヒーが好[す]きですか。',
                    translation: 'Apakah kamu suka kopi?',
                    note: 'コーヒーが好きですか hanya menanyakan apakah kopi disukai.'
                },
                takeaway: 'どちら membandingkan dua opsi; tanpa どちら pertanyaannya bukan pemilihan dua arah.'
            },
            summary: [
                'どちらが menanyakan satu pilihan dari dua opsi.',
                'Sebut AとBと terlebih dahulu bila opsinya belum jelas.',
                'Jawaban dapat memakai Aのほうが〜です.'
            ],
            production: {
                prompt: 'Tanyakan kepada teman: antara anjing dan kucing, mana yang lebih disukai?',
                sample: '犬[いぬ]と猫[ねこ]と、どちらが好[す]きですか。',
                translation: 'Antara anjing dan kucing, mana yang lebih disukai?',
                note: 'Sebut kedua hewan dengan と lalu gunakan どちらが好きですか.'
            }
        },
        questionFeedback: [
            [
                'Tepat. どちら membatasi pertanyaan pada dua pilihan yang sudah disebut, bukan meminta jenis minuman baru.',
                'Bentuk ini kurang tepat. どれ untuk memilih dari beberapa benda; untuk membandingkan tepat dua pilihan, どちら lebih alami.',
                'Kalimat ini berarti “Apakah kamu suka kopi?”, berbeda dengan makna yang ditanyakan.',
                'Bentuk “夏[なつ]と冬[ふゆ]と、どちらが好[す]きですか。” merupakan contoh lain dan tidak menyatakan makna spesifik yang diminta.'
            ],
            [
                'Tidak tepat. AとBとどちらが〜 mempunyai konstruksi dan fungsi tertentu; perubahan harus mengikuti contoh formasi.',
                'Tepat. AとBとどちらが〜 menanyakan pilihan antara dua hal. Jawaban sering memakai Aのほうが〜 untuk menunjukkan yang lebih disukai atau lebih kuat.',
                'Tidak tepat. どれ untuk memilih dari beberapa benda; untuk membandingkan tepat dua pilihan, どちら lebih alami.',
                'Tidak sama: どちらが membandingkan dua alternatif, が好きですか menanyakan kesukaan pada satu hal.'
            ],
            [
                'Bentuk ini tidak disarankan. どれ untuk memilih dari beberapa benda; untuk membandingkan tepat dua pilihan, どちら lebih alami.',
                'Bentuk “夏[なつ]と冬[ふゆ]と、どちらが好[す]きですか。” tidak menyampaikan makna pembanding yang diminta.',
                'Benar. “コーヒーが好[す]きですか。” cocok dengan makna yang diminta. どちらが membandingkan dua alternatif, が好きですか menanyakan kesukaan pada satu hal.',
                'Bukan pilihan ini. “コーヒーとお茶[ちゃ]と、どちらが好[す]きですか。” berarti “Antara kopi dan teh, mana yang lebih disukai?”.'
            ]
        ]
    },
    G117: {
        teaching: {
            goal: 'Menyatakan yang paling unggul dalam kelompok dengan 一番.',
            situation: 'Kamu memberi tahu makanan yang paling kamu sukai. Kamu dapat mengatakannya dengan:',
            meaning: '一番[いちばん] sebelum kata sifat atau ungkapan penilaian menunjukkan tingkat tertinggi di antara suatu kelompok. Jika membahas kesukaan, 一番好き berarti “paling suka”, sedangkan 一番高い berarti “paling tinggi/mahal” menurut konteks.\n\nKelompok pembanding perlu jelas, misalnya 果物では “di antara buah”. Tanpa kelompok yang jelas, “paling” dapat sulit ditafsirkan. Berbeda dari AはBより, 一番 biasanya membandingkan lebih dari sekadar dua hal.',
            meaningSpotlight: {
                heading: 'Stroberi paling disukai di kelompok buah',
                interpretation: 'Kalimat ini menetapkan buah-buahan sebagai kelompok pembanding. いちごが menandai stroberi sebagai pilihan, dan 一番好きです menyatakan bahwa stroberi berada di urutan tertinggi dalam kesukaan pembicara.'
            },
            formation: {
                steps: [
                    {
                        from: '山[やま]・高[たか]い',
                        to: '一番[いちばん]高[たか]い山[やま]',
                        note: 'Susun [kelompok]では + Nが一番 + sifatです. Untuk menerangkan kata benda: 一番高い山, 一番安い店. 一番 mendahului sifat atau penilaian, bukan ditempelkan setelah nomina.'
                    }
                ],
                rows: [
                    {
                        base: '山[やま]・高[たか]い',
                        formed: '一番[いちばん]高[たか]い山[やま]',
                        note: '一番高い langsung menerangkan 山 untuk menunjukkan gunung yang paling tinggi.'
                    },
                    {
                        base: '友達[ともだち]・速[はや]い',
                        formed: '一番[いちばん]速[はや]い友達[ともだち]',
                        note: '一番速い menerangkan 友達; grup pembanding teman perlu jelas dari konteks.'
                    }
                ],
                note: 'Susun [kelompok]では + Nが一番 + sifatです. Untuk menerangkan kata benda: 一番高い山, 一番安い店. 一番 mendahului sifat atau penilaian, bukan ditempelkan setelah nomina.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu memberi tahu makanan yang paling kamu sukai.',
                    ja: '果物[くだもの]では、いちごが一番[いちばん]好[す]きです。',
                    translation: 'Di antara buah-buahan, saya paling suka stroberi.',
                    note: '一番 bukan sekadar berarti “suka”; ia menambahkan tingkat tertinggi di dalam kelompok buah.'
                },
                {
                    kind: 'dialogue',
                    context: 'Menanyakan makanan favorit.',
                    ja: 'A：何[なに]が一番[いちばん]好[す]きですか。\nB：りんごが一番[いちばん]好[す]きです。',
                    translation: 'A: Paling suka apa? B: Saya paling suka apel.',
                    note: '何が一番好きですか meminta pilihan teratas, dan りんごが一番好きです memberi jawaban konkret.'
                },
                {
                    kind: 'reading',
                    context: 'Membandingkan harga tiga toko.',
                    ja: 'この三[みっ]つの店[みせ]では、あの店[みせ]が一番[いちばん]安[やす]いです。',
                    translation: 'Di antara tiga toko ini, toko yang di sana paling murah.',
                    note: 'この三つの店では menetapkan tiga toko sebagai kelompok, dan 一番安い memilih toko paling murah.'
                }
            ],
            usage: {
                when: 'Pakai ketika memilih unsur dengan sifat atau nilai paling tinggi dalam suatu kelompok.',
                nuance: 'Kelompok pembanding tidak harus diucapkan bila jelas dari konteks, tetapi menuliskannya membantu pembelajar memahami batas perbandingan.'
            },
            mistakes: [
                {
                    wrong: 'いちごが一番[いちばん]より好[す]きです。',
                    right: '果物[くだもの]では、いちごが一番[いちばん]好[す]きです。',
                    reason: '一番 tidak digabung dengan より dengan cara ini; 一番 sendiri sudah menunjukkan tingkat tertinggi.'
                }
            ],
            contrast: {
                title: 'Paling dalam kelompok atau lebih antara dua',
                left: {
                    ja: '果物[くだもの]では、いちごが一番[いちばん]好[す]きです。',
                    translation: 'Di antara buah-buahan, saya paling suka stroberi.',
                    note: '果物では、いちごが一番好きです menyatakan favorit dari kelompok buah.'
                },
                right: {
                    ja: 'いちごのほうが好[す]きです。',
                    translation: 'Saya lebih suka stroberi.',
                    note: 'いちごのほうが好きです menyatakan stroberi lebih disukai dibanding opsi lain yang sudah diketahui.'
                },
                takeaway: '一番 memilih tingkat tertinggi; のほうが mengunggulkan salah satu pihak dalam perbandingan.'
            },
            summary: [
                '一番 menyatakan tingkat tertinggi di suatu kelompok.',
                'Tempatkan 一番 sebelum kata sifat atau ungkapan penilaian.',
                'Tentukan kelompok pembanding agar makna “paling” jelas.'
            ],
            production: {
                prompt: 'Sebutkan buah yang paling kamu sukai dibanding buah lain.',
                sample: '果物[くだもの]では、りんごが一番[いちばん]好[す]きです。',
                translation: 'Di antara buah-buahan, saya paling suka apel.',
                note: 'Gunakan 果物では + nama buah が一番好きです agar kelompok pembanding jelas.'
            }
        },
        questionFeedback: [
            [
                'Bentuk “一番[いちばん]速[はや]い友達[ともだち]” merupakan contoh lain dan tidak menyatakan makna spesifik yang diminta.',
                'Tepat. 果物では membatasi pilihan pada buah; いちごが一番好き menandai stroberi sebagai favorit utama.',
                'Bentuk ini kurang tepat. 一番 tidak digabung dengan より dengan cara ini; 一番 sendiri sudah menunjukkan tingkat tertinggi.',
                'Kalimat ini berarti “Saya lebih suka stroberi.”, berbeda dengan makna yang ditanyakan.'
            ],
            [
                'Tidak sama: のほうが membandingkan terhadap alternatif tertentu; 一番 memilih paling unggul dari kelompok.',
                'Tidak tepat. 〜が一番〜 mempunyai konstruksi dan fungsi tertentu; perubahan harus mengikuti contoh formasi.',
                'Tepat. 一番[いちばん] sebelum sifat atau ekspresi perbandingan menunjukkan derajat paling tinggi dalam suatu kelompok. Kelompok pembanding dapat ditandai で atau では.',
                'Tidak tepat. 一番 tidak digabung dengan より dengan cara ini; 一番 sendiri sudah menunjukkan tingkat tertinggi.'
            ],
            [
                'Bukan pilihan ini. “果物[くだもの]では、いちごが一番[いちばん]好[す]きです。” berarti “Di antara buah-buahan, saya paling suka stroberi.”.',
                'Bentuk ini tidak disarankan. 一番 tidak digabung dengan より dengan cara ini; 一番 sendiri sudah menunjukkan tingkat tertinggi.',
                'Bentuk “一番[いちばん]速[はや]い友達[ともだち]” tidak menyampaikan makna pembanding yang diminta.',
                'Benar. “いちごのほうが好[す]きです。” cocok dengan makna yang diminta. のほうが membandingkan terhadap alternatif tertentu; 一番 memilih paling unggul dari kelompok.'
            ]
        ]
    },
    G118: {
        teaching: {
            goal: 'Menyatakan perubahan menjadi suatu sifat い-adjektiva.',
            situation: 'Kamu merasa cuaca mulai berubah saat musim panas. Kamu dapat mengatakannya dengan:',
            meaning: 'い-adjektiva + くなる menyatakan bahwa suatu keadaan mengalami perubahan. Kata kerja なる menunjukkan proses “menjadi”, sedangkan adjektiva menjelaskan keadaan akhirnya. Untuk menyatakan perubahan yang sudah terjadi, gunakan くなりました.\n\nPola ini berbeda dari 〜いです, yang hanya menyatakan sifat pada suatu saat. Ada bentuk khusus yang harus diingat: いい→よくなる, bukan いくなる.',
            meaningSpotlight: {
                heading: 'Cuaca berubah menjadi panas',
                interpretation: 'Kalimat ini menunjukkan bahwa cuaca hari ini telah berubah menjadi panas. 暑く adalah hasil perubahan adjektiva 暑い, sedangkan なりました menyatakan perubahan itu sudah terjadi.'
            },
            formation: {
                steps: [
                    {
                        from: '寒[さむ]い',
                        to: '寒[さむ]くなります。',
                        note: 'Ubah akhir い-adjektiva い→く, lalu tambah なります／なりました: 寒い→寒くなります, 大きい→大きくなりました. Pengecualian penting: いい→よくなります.'
                    }
                ],
                rows: [
                    {
                        base: '寒[さむ]い',
                        formed: '寒[さむ]くなります。',
                        note: 'Akhir 寒い berubah menjadi 寒く sebelum なります.'
                    },
                    {
                        base: '大[おお]きい',
                        formed: '大[おお]きくなります。',
                        note: '大きい berubah menjadi 大きく sebelum なります untuk menyatakan perubahan ukuran.'
                    },
                    {
                        base: 'いい',
                        formed: 'よくなります。',
                        note: 'Pengecualian いい menggunakan dasar よい, sehingga menjadi よくなります.'
                    }
                ],
                note: 'Ubah akhir い-adjektiva い→く, lalu tambah なります／なりました: 寒い→寒くなります, 大きい→大きくなりました. Pengecualian penting: いい→よくなります.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu merasa cuaca mulai berubah saat musim panas.',
                    ja: '今日[きょう]は暑[あつ]くなりました。',
                    translation: 'Hari ini menjadi panas.',
                    note: '暑くなりました menonjolkan perubahan suhu, tidak hanya menginformasikan bahwa hari ini panas.'
                },
                {
                    kind: 'dialogue',
                    context: 'Membicarakan perubahan cuaca baru-baru ini.',
                    ja: 'A：最近[さいきん]、寒[さむ]くなりましたね。\nB：そうですね。',
                    translation: 'A: Akhir-akhir ini jadi dingin, ya. B: Benar.',
                    note: '最近 dan 寒くなりました mengungkap cuaca sekarang lebih dingin daripada sebelumnya.'
                },
                {
                    kind: 'reading',
                    context: 'Melihat perkembangan anak.',
                    ja: '子[こ]どもは背[せ]が高[たか]くなりました。もう中学生[ちゅうがくせい]です。',
                    translation: 'Anak itu bertambah tinggi. Sekarang sudah SMP.',
                    note: '背が高くなりました menyatakan tinggi badan anak meningkat, lalu 中学生です memberi konteks perkembangannya.'
                }
            ],
            usage: {
                when: 'Pakai untuk menyatakan sifat yang meningkat, menurun, atau berubah ke keadaan tertentu.',
                nuance: 'なる adalah kata kerja, sehingga perubahan waktu terjadi pada なります／なりました, bukan pada adjektiva yang sudah diubah ke く.'
            },
            mistakes: [
                {
                    wrong: '暑[あつ]いになりました。',
                    right: '今日[きょう]は暑[あつ]くなりました。',
                    reason: 'い-adjektiva memakai くなる, bukan になる.'
                }
            ],
            contrast: {
                title: 'Menjadi panas atau sedang panas',
                left: {
                    ja: '今日[きょう]は暑[あつ]くなりました。',
                    translation: 'Hari ini menjadi panas.',
                    note: '暑くなりました menonjolkan perubahan ke keadaan panas.'
                },
                right: {
                    ja: '今日[きょう]は暑[あつ]いです。',
                    translation: 'Hari ini panas.',
                    note: '暑いです hanya menyebut keadaan panas saat ini.'
                },
                takeaway: 'Gunakan くなる jika yang ingin disampaikan adalah perubahannya.'
            },
            summary: [
                'い-adjektiva berubah い→く sebelum なる.',
                'なる berkonjugasi mengikuti waktu: なります／なりました.',
                'Ingat bentuk khusus いい→よくなる.'
            ],
            production: {
                prompt: 'Katakan bahwa kamar menjadi lebih terang setelah lampu dinyalakan.',
                sample: '電気[でんき]をつけました。部屋[へや]が明[あか]るくなりました。',
                translation: 'Saya menyalakan lampu. Kamar menjadi lebih terang.',
                note: 'Gunakan 明るい→明るくなりました untuk hasil perubahan, bukan 明るいになりました.'
            }
        },
        questionFeedback: [
            [
                'Kalimat ini berarti “Hari ini panas.”, berbeda dengan makna yang ditanyakan.',
                'Bentuk “大[おお]きくなります。” merupakan contoh lain dan tidak menyatakan makna spesifik yang diminta.',
                'Tepat. 暑くなりました menyatakan terjadi perubahan menuju keadaan panas, bukan hanya kondisi panas sejak awal.',
                'Bentuk ini kurang tepat. い-adjektiva memakai くなる, bukan になる.'
            ],
            [
                'Tidak tepat. い-adjektiva memakai くなる, bukan になる.',
                'Tidak sama: 暑いです menyatakan keadaan; 暑くなりました menekankan proses perubahan.',
                'Tidak tepat. い形容詞くなる mempunyai konstruksi dan fungsi tertentu; perubahan harus mengikuti contoh formasi.',
                'Tepat. い-adjektiva＋くなる menyatakan perubahan keadaan. Ubah い terakhir menjadi く lalu tambahkan なる, dan pilih bentuk waktunya sesuai konteks.'
            ],
            [
                'Benar. “今日[きょう]は暑[あつ]いです。” cocok dengan makna yang diminta. 暑いです menyatakan keadaan; 暑くなりました menekankan proses perubahan.',
                'Bukan pilihan ini. “今日[きょう]は暑[あつ]くなりました。” berarti “Hari ini menjadi panas.”.',
                'Bentuk ini tidak disarankan. い-adjektiva memakai くなる, bukan になる.',
                'Bentuk “大[おお]きくなります。” tidak menyampaikan makna pembanding yang diminta.'
            ]
        ]
    },
    G119: {
        teaching: {
            goal: 'Menyatakan perubahan menjadi suatu sifat な-adjektiva.',
            situation: 'Kamu menceritakan kota yang kini lebih ramai. Kamu dapat mengatakannya dengan:',
            meaning: 'な-adjektiva + に + なる menyatakan perubahan keadaan, misalnya 静かになる (menjadi tenang) atau 便利になる (menjadi praktis). Kata sifat berada pada bentuk dasarnya, lalu に menandai keadaan baru. Tidak digunakan な pada posisi ini.\n\nPola yang sama juga dapat digunakan dengan kata benda (学生になる, menjadi pelajar). Perubahan waktu dan kesopanan tetap diungkapkan oleh なる: なります atau なりました.',
            meaningSpotlight: {
                heading: 'Kota berubah menjadi ramai',
                interpretation: 'Kalimat ini menyebut kota ini sebagai topik. にぎやかに menandai keadaan yang menjadi hasil perubahan, sedangkan なりました menyatakan bahwa perubahan menjadi ramai telah terjadi.'
            },
            formation: {
                steps: [
                    {
                        from: '静[しず]か',
                        to: '静[しず]かになります。',
                        note: 'Susun bentuk dasar な-adjektiva + に + なる: 静か→静かになります, 便利→便利になりました. Untuk kata benda: 学生→学生になります. Jangan gunakan 静かなになります; な hanya dipakai sebelum nomina.'
                    }
                ],
                rows: [
                    {
                        base: '静[しず]か',
                        formed: '静[しず]かになります。',
                        note: '静かに adalah bentuk hasil perubahan, bukan 静かな sebelum kata benda.'
                    },
                    {
                        base: '便利[べんり]',
                        formed: '便利[べんり]になります。',
                        note: '便利に diikuti なります untuk menyatakan perubahan menjadi lebih praktis.'
                    },
                    {
                        base: '学生[がくせい]',
                        formed: '学生[がくせい]になります。',
                        note: 'Kata benda: Nに＋なります juga berarti menjadi anggota kategori baru.'
                    }
                ],
                note: 'Susun bentuk dasar な-adjektiva + に + なる: 静か→静かになります, 便利→便利になりました. Untuk kata benda: 学生→学生になります. Jangan gunakan 静かなになります; な hanya dipakai sebelum nomina.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu menceritakan kota yang kini lebih ramai.',
                    ja: 'この町[まち]はにぎやかになりました。',
                    translation: 'Kota ini menjadi ramai.',
                    note: 'にぎやかになりました memberitahu ada perubahan tingkat keramaian, bukan sekadar kota itu ramai.'
                },
                {
                    kind: 'dialogue',
                    context: 'Mengomentari fasilitas stasiun yang membaik.',
                    ja: 'A：この駅[えき]は便利[べんり]になりましたね。\nB：そうですね。',
                    translation: 'A: Stasiun ini jadi lebih praktis, ya. B: Iya.',
                    note: '便利になりました menunjukkan perubahan kemudahan menggunakan stasiun dari kondisi sebelumnya.'
                },
                {
                    kind: 'reading',
                    context: 'Perubahan kawasan setelah toko baru dibuka.',
                    ja: '新[あたら]しい店[みせ]ができました。町[まち]はにぎやかになりました。',
                    translation: 'Sebuah toko baru dibuka. Kota menjadi ramai.',
                    note: '新しい店ができました memberi pemicu perubahan, dan にぎやかになりました menyebut hasilnya.'
                }
            ],
            usage: {
                when: 'Pakai ketika sebuah benda, tempat, atau orang berubah menjadi sifat な-adjektiva atau kategori kata benda.',
                nuance: 'Bedakan に yang menandai hasil perubahan dengan な yang menghubungkan adjektiva ke nomina.'
            },
            mistakes: [
                {
                    wrong: 'にぎやかななりました。',
                    right: 'この町[まち]はにぎやかになりました。',
                    reason: 'Untuk perubahan sifat, gunakan にぎやかに, bukan にぎやかな.'
                }
            ],
            contrast: {
                title: 'Menjadi ramai atau memang ramai',
                left: {
                    ja: 'この町[まち]はにぎやかになりました。',
                    translation: 'Kota ini menjadi ramai.',
                    note: 'にぎやかになりました menyatakan perubahan ke keadaan ramai.'
                },
                right: {
                    ja: 'この町[まち]はにぎやかです。',
                    translation: 'Kota ini ramai.',
                    note: 'にぎやかです hanya menyatakan keadaan sekarang.'
                },
                takeaway: 'Tambahkan に + なる jika perubahan itu yang ingin ditekankan.'
            },
            summary: [
                'な-adjektiva + に + なる menyatakan perubahan keadaan.',
                'Kata benda juga dapat memakai Nになる.',
                'Jangan gunakan な sebelum なる; な dipakai ketika menerangkan nomina.'
            ],
            production: {
                prompt: 'Tulis bahwa lingkungan rumahmu menjadi lebih tenang.',
                sample: 'この町[まち]は静[しず]かになりました。',
                translation: 'Kota ini menjadi tenang.',
                note: 'Gunakan 静かになりました, bukan 静かなりました atau 静かくなりました.'
            }
        },
        questionFeedback: [
            [
                'Bentuk ini kurang tepat. Untuk perubahan sifat, gunakan にぎやかに, bukan にぎやかな.',
                'Kalimat ini berarti “Kota ini ramai.”, berbeda dengan makna yang ditanyakan.',
                'Bentuk “便利[べんり]になります。” merupakan contoh lain dan tidak menyatakan makna spesifik yang diminta.',
                'Tepat. にぎやかになりました mengungkap perubahan dari kurang ramai ke keadaan lebih ramai.'
            ],
            [
                'Tepat. な-adjektiva dan kata benda menggunakan に＋なる untuk menyatakan perubahan keadaan. な tidak dipakai sebelum に.',
                'Tidak tepat. Untuk perubahan sifat, gunakan にぎやかに, bukan にぎやかな.',
                'Tidak sama: にぎやかです menyatakan keadaan; にぎやかになりました mengisahkan perubahan.',
                'Tidak tepat. な形容詞になる mempunyai konstruksi dan fungsi tertentu; perubahan harus mengikuti contoh formasi.'
            ],
            [
                'Bentuk “便利[べんり]になります。” tidak menyampaikan makna pembanding yang diminta.',
                'Benar. “この町[まち]はにぎやかです。” cocok dengan makna yang diminta. にぎやかです menyatakan keadaan; にぎやかになりました mengisahkan perubahan.',
                'Bukan pilihan ini. “この町[まち]はにぎやかになりました。” berarti “Kota ini menjadi ramai.”.',
                'Bentuk ini tidak disarankan. Untuk perubahan sifat, gunakan にぎやかに, bukan にぎやかな.'
            ]
        ]
    },
    G120: {
        teaching: {
            goal: 'Mengungkapkan perkiraan dengan でしょう.',
            situation: 'Kamu melihat awan gelap dan memperkirakan hujan. Kamu dapat mengatakannya dengan:',
            meaning: 'でしょう digunakan untuk menyampaikan perkiraan atau dugaan yang belum dipastikan. Ia ditempatkan di akhir predikat yang diperkirakan. Dalam tulisan atau situasi sopan, bentuk ini dapat melembutkan kepastian suatu prediksi.\n\nUntuk verba gunakan bentuk biasa seperti 降るでしょう; untuk い-adjektiva gunakan 寒いでしょう; untuk な-adjektiva dan nomina, biasanya bentuk dasarnya langsung diikuti でしょう (静かでしょう、雨でしょう), tanpa だです. でしょう juga bisa dipakai untuk mencari persetujuan, bergantung intonasi.',
            meaningSpotlight: {
                heading: 'Perkiraan besok hujan',
                interpretation: 'Kalimat ini menetapkan besok sebagai waktu pembicaraan. 雨でしょう menunjukkan perkiraan bahwa cuaca besok hujan, bukan laporan pengamatan yang sudah pasti saat ini.'
            },
            formation: {
                steps: [
                    {
                        from: '晴[は]れ',
                        to: '晴[は]れるでしょう。',
                        note: 'Susun predikat bentuk biasa + でしょう: 降るでしょう (I), 食べるでしょう (II), するでしょう／来るでしょう (III), 寒いでしょう (いA), 静かでしょう (なA), 雨でしょう (N). Jangan memakai ですでしょう.'
                    }
                ],
                rows: [
                    {
                        base: '書[か]く',
                        formed: '書[か]くでしょう。',
                        note: 'Kelompok I: 書[か]く → 書[か]くでしょう. Terapkan bentuk biasa＋でしょう sesuai perubahan bentuk kelompoknya.'
                    },
                    {
                        base: '読[よ]む',
                        formed: '読[よ]むでしょう。',
                        note: 'Kelompok I: 読[よ]む → 読[よ]むでしょう. Terapkan bentuk biasa＋でしょう sesuai perubahan bentuk kelompoknya.'
                    },
                    {
                        base: '食[た]べる',
                        formed: '食[た]べるでしょう。',
                        note: 'Kelompok II: 食[た]べる → 食[た]べるでしょう. Terapkan bentuk biasa＋でしょう sesuai perubahan bentuk kelompoknya.'
                    },
                    {
                        base: 'する',
                        formed: 'するでしょう。',
                        note: 'Kelompok III: する → するでしょう. Terapkan bentuk biasa＋でしょう sesuai perubahan bentuk kelompoknya.'
                    },
                    {
                        base: '来[く]る',
                        formed: '来[く]るでしょう。',
                        note: 'Kelompok III: 来[く]る → 来[く]るでしょう. Terapkan bentuk biasa＋でしょう sesuai perubahan bentuk kelompoknya.'
                    },
                    {
                        base: '寒[さむ]い',
                        formed: '寒[さむ]いでしょう。',
                        note: 'い-adjektiva: bentuk dasarnya langsung diikuti でしょう.'
                    },
                    {
                        base: '静[しず]か',
                        formed: '静[しず]かでしょう。',
                        note: 'な-adjektiva: bentuk dasar tanpa だ dan tanpa です sebelum でしょう.'
                    },
                    {
                        base: '雨[あめ]',
                        formed: '雨[あめ]でしょう。',
                        note: 'Kata benda: gunakan Nでしょう, bukan Nですでしょう.'
                    }
                ],
                note: 'Susun predikat bentuk biasa + でしょう: 降るでしょう (I), 食べるでしょう (II), するでしょう／来るでしょう (III), 寒いでしょう (いA), 静かでしょう (なA), 雨でしょう (N). Jangan memakai ですでしょう.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu melihat awan gelap dan memperkirakan hujan.',
                    ja: '明日[あした]は雨[あめ]でしょう。',
                    translation: 'Besok mungkin hujan.',
                    note: 'でしょう membedakan prakiraan besok dari pernyataan fakta yang dipastikan.'
                },
                {
                    kind: 'dialogue',
                    context: 'Menanyakan perkiraan dingin besok.',
                    ja: 'A：明日[あした]は寒[さむ]いでしょうか。\nB：たぶん寒[さむ]いでしょう。',
                    translation: 'A: Besok kira-kira dingin? B: Mungkin dingin.',
                    note: '寒いでしょうか adalah pertanyaan sopan mengenai dugaan; たぶん寒いでしょう menyebut tingkat keyakinan yang tidak mutlak.'
                },
                {
                    kind: 'reading',
                    context: 'Melihat langit gelap sebelum hujan.',
                    ja: '空[そら]が暗[くら]いです。もうすぐ雨[あめ]が降[ふ]るでしょう。',
                    translation: 'Langit gelap. Sepertinya sebentar lagi hujan.',
                    note: '空が暗い memberi petunjuk, dan 降るでしょう menyatakan dugaan bahwa hujan akan turun.'
                }
            ],
            usage: {
                when: 'Pakai saat memperkirakan keadaan atau kejadian yang belum pasti.',
                nuance: 'Perkiraan bukan jaminan. Hindari memperlakukan でしょう sebagai pengganti masa depan yang selalu pasti; lihat tanda konteks seperti たぶん.'
            },
            mistakes: [
                {
                    wrong: '明日[あした]は雨[あめ]ですでしょう。',
                    right: '明日[あした]は雨[あめ]でしょう。',
                    reason: 'Untuk dugaan dengan predikat kata benda gunakan 雨でしょう, bukan 雨ですでしょう.'
                }
            ],
            contrast: {
                title: 'Dugaan atau pernyataan',
                left: {
                    ja: '明日[あした]は雨[あめ]でしょう。',
                    translation: 'Besok mungkin hujan.',
                    note: '明日は雨でしょう menyatakan prediksi cuaca.'
                },
                right: {
                    ja: '明日[あした]は雨[あめ]です。',
                    translation: 'Besok hujan.',
                    note: '明日は雨です menyatakannya lebih tegas sebagai informasi.'
                },
                takeaway: 'でしょう menurunkan tingkat kepastian dibanding pernyataan langsung.'
            },
            summary: [
                'でしょう menandai dugaan atau prediksi yang tidak sepenuhnya pasti.',
                'Gunakan bentuk biasa V/いA serta bentuk dasar なA/N sebelum でしょう.',
                'Bedakan dugaan dari pernyataan yang disampaikan sebagai fakta.'
            ],
            production: {
                prompt: 'Perkirakan bahwa besok temanmu mungkin datang.',
                sample: '明日[あした]、友達[ともだち]が来[く]るでしょう。',
                translation: 'Besok mungkin teman saya datang.',
                note: 'Gunakan 来るでしょう untuk dugaan mendatang, bukan 来ますでしょう.'
            }
        },
        questionFeedback: [
            [
                'Tepat. Pembicara melihat tanda-tanda cuaca dan menyampaikan prediksi, bukan kabar pasti.',
                'Bentuk ini kurang tepat. Untuk dugaan dengan predikat kata benda gunakan 雨でしょう, bukan 雨ですでしょう.',
                'Kalimat ini berarti “Besok hujan.”, berbeda dengan makna yang ditanyakan.',
                'Bentuk “寒[さむ]いでしょう。” merupakan contoh lain dan tidak menyatakan makna spesifik yang diminta.'
            ],
            [
                'Tidak tepat. 〜でしょう（推量） mempunyai konstruksi dan fungsi tertentu; perubahan harus mengikuti contoh formasi.',
                'Tepat. でしょう menyampaikan perkiraan atau dugaan yang cukup masuk akal tetapi tidak dipastikan. Bentuk ini juga bisa dipakai untuk meminta persetujuan dengan intonasi berbeda; di sini fokusnya dugaan.',
                'Tidak tepat. Untuk dugaan dengan predikat kata benda gunakan 雨でしょう, bukan 雨ですでしょう.',
                'Tidak sama: です terdengar sebagai pernyataan; でしょう memberi jarak ketidakpastian.'
            ],
            [
                'Bentuk ini tidak disarankan. Untuk dugaan dengan predikat kata benda gunakan 雨でしょう, bukan 雨ですでしょう.',
                'Bentuk “寒[さむ]いでしょう。” tidak menyampaikan makna pembanding yang diminta.',
                'Benar. “明日[あした]は雨[あめ]です。” cocok dengan makna yang diminta. です terdengar sebagai pernyataan; でしょう memberi jarak ketidakpastian.',
                'Bukan pilihan ini. “明日[あした]は雨[あめ]でしょう。” berarti “Besok mungkin hujan.”.'
            ]
        ]
    },
    G121: {
        teaching: {
            goal: 'Menghubungkan dua deskripsi sifat dengan くて atau で.',
            situation: 'Kamu menjelaskan bahwa sebuah kamar luas dan bersih. Kamu dapat mengatakannya dengan:',
            meaning: 'Untuk menggabungkan dua sifat dalam satu kalimat, い-adjektiva mengubah akhiran い menjadi くて, sedangkan な-adjektiva memakai で. Dengan demikian, kedua sifat menerangkan hal yang sama tanpa harus mengulang topik dan です.\n\nSifat pertama berada dalam bentuk penghubung, sedangkan predikat terakhir menentukan akhir kalimat dan tingkat kesopanannya. Jangan menyamakan で pada な-adjektiva dengan partikel tempat kegiatan, meskipun bentuk tulisannya sama.',
            meaningSpotlight: {
                heading: 'Luas dan bersih dalam satu deskripsi',
                interpretation: 'Kalimat ini menggambarkan satu kamar dengan dua sifat: luas dan bersih. 広い berubah menjadi 広くて untuk menghubungkan deskripsi pertama, sedangkan きれいです menutup kalimat sebagai sifat kedua.'
            },
            formation: {
                steps: [
                    {
                        from: '安[やす]い',
                        to: '安[やす]くて',
                        note: 'Untuk い-adjektiva: 広い→広くて、安い→安くて, dan いい→よくて. Untuk な-adjektiva: 静か→静かで、便利→便利で. Setelah bentuk penghubung, letakkan sifat kedua sebagai predikat.'
                    }
                ],
                rows: [
                    {
                        base: '安[やす]い',
                        formed: '安[やす]くて',
                        note: '安い berubah menjadi 安くて sebagai penghubung ke sifat selanjutnya.'
                    },
                    {
                        base: '便利[べんり]',
                        formed: '便利[べんり]で',
                        note: '便利 adalah な-adjektiva; gunakan 便利で untuk menyambungkan deskripsi.'
                    },
                    {
                        base: 'いい',
                        formed: 'よくて',
                        note: 'Pengecualian いい: gunakan よくて, bukan いくて.'
                    }
                ],
                note: 'Untuk い-adjektiva: 広い→広くて、安い→安くて, dan いい→よくて. Untuk な-adjektiva: 静か→静かで、便利→便利で. Setelah bentuk penghubung, letakkan sifat kedua sebagai predikat.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu menjelaskan bahwa sebuah kamar luas dan bersih.',
                    ja: 'この部屋[へや]は広[ひろ]くて、きれいです。',
                    translation: 'Kamar ini luas dan bersih.',
                    note: '広くて tidak berdiri sebagai predikat akhir; bentuk itu menghubungkan sifat luas ke きれいです.'
                },
                {
                    kind: 'dialogue',
                    context: 'Menjelaskan kualitas sebuah hotel.',
                    ja: 'A：どんなホテルですか。\nB：安[やす]くて、便利[べんり]です。',
                    translation: 'A: Hotelnya seperti apa? B: Murah dan praktis.',
                    note: '安くて menghubungkan sifat murah, lalu 便利です menambah kesan hotel yang mudah digunakan atau dijangkau.'
                },
                {
                    kind: 'reading',
                    context: 'Memperkenalkan suasana lingkungan.',
                    ja: 'この町[まち]は静[しず]かで、住[す]みやすいです。人[ひと]も親切[しんせつ]です。',
                    translation: 'Kota ini tenang dan nyaman ditinggali. Orang-orangnya juga ramah.',
                    note: '静かで menghubungkan sifat lingkungan yang tenang dengan 住みやすいです; orang-orangnya juga dijelaskan ramah.'
                }
            ],
            usage: {
                when: 'Pakai untuk merangkai dua ciri yang sama-sama berlaku pada orang, benda, atau tempat.',
                nuance: 'Pola penghubung ini lazim untuk sifat yang mendukung deskripsi; jika dua sifat ingin dipertentangkan, gunakan が atau けど.'
            },
            mistakes: [
                {
                    wrong: '広[ひろ]いで、きれいです。',
                    right: 'この部屋[へや]は広[ひろ]くて、きれいです。',
                    reason: '広い adalah い-adjektiva, jadi bentuk penghubungnya 広くて, bukan 広いで.'
                }
            ],
            contrast: {
                title: 'Penghubung い-adjektiva atau な-adjektiva',
                left: {
                    ja: 'この部屋[へや]は広[ひろ]くて、きれいです。',
                    translation: 'Kamar ini luas dan bersih.',
                    note: '広くて adalah perubahan dari い-adjektiva 広い.'
                },
                right: {
                    ja: 'この部屋[へや]は静[しず]かで、きれいです。',
                    translation: 'Kamar ini tenang dan bersih.',
                    note: '静かで adalah perubahan dari な-adjektiva 静か.'
                },
                takeaway: 'Pilih くて untuk い-adjektiva dan で untuk な-adjektiva.'
            },
            summary: [
                'い-adjektiva memakai くて untuk menyambung sifat.',
                'な-adjektiva memakai で; adjektiva kedua menutup kalimat.',
                'Ingat pengecualian いい→よくて dan bedakan sambungan dari pertentangan.'
            ],
            production: {
                prompt: 'Jelaskan sebuah kafe yang murah dan tenang dalam satu kalimat.',
                sample: 'このカフェは安[やす]くて、静[しず]かです。',
                translation: 'Kafe ini murah dan tenang.',
                note: 'Gunakan 安くて、静かです: ubah hanya sifat pertama menjadi penghubung.'
            }
        },
        questionFeedback: [
            [
                'Bentuk “便利[べんり]で” merupakan contoh lain dan tidak menyatakan makna spesifik yang diminta.',
                'Tepat. 広くて menghubungkan sifat pertama ke きれいです; waktu dan kesopanan berada pada predikat terakhir.',
                'Bentuk ini kurang tepat. 広い adalah い-adjektiva, jadi bentuk penghubungnya 広くて, bukan 広いで.',
                'Kalimat ini berarti “Kamar ini tenang dan bersih.”, berbeda dengan makna yang ditanyakan.'
            ],
            [
                'Tidak sama: い-adjektiva memakai くて; な-adjektiva memakai で.',
                'Tidak tepat. い形容詞くて・な形容詞で mempunyai konstruksi dan fungsi tertentu; perubahan harus mengikuti contoh formasi.',
                'Tepat. い-adjektiva mengubah い menjadi くて, sedangkan な-adjektiva menggunakan で untuk menghubungkan deskripsi. Penghubungan ini menyajikan sifat-sifat terkait tanpa harus membuat kalimat terpisah.',
                'Tidak tepat. 広い adalah い-adjektiva, jadi bentuk penghubungnya 広くて, bukan 広いで.'
            ],
            [
                'Bukan pilihan ini. “この部屋[へや]は広[ひろ]くて、きれいです。” berarti “Kamar ini luas dan bersih.”.',
                'Bentuk ini tidak disarankan. 広い adalah い-adjektiva, jadi bentuk penghubungnya 広くて, bukan 広いで.',
                'Bentuk “便利[べんり]で” tidak menyampaikan makna pembanding yang diminta.',
                'Benar. “この部屋[へや]は静[しず]かで、きれいです。” cocok dengan makna yang diminta. い-adjektiva memakai くて; な-adjektiva memakai で.'
            ]
        ]
    },
    G122: {
        teaching: {
            goal: 'Menyatakan pengalaman pernah melakukan sesuatu dengan たことがある.',
            situation: 'Kamu menceritakan pengalaman mengunjungi Jepang. Kamu dapat mengatakannya dengan:',
            meaning: 'Vたことがあります menyatakan pengalaman pernah melakukan suatu hal setidaknya sekali sampai saat pembicaraan. Yang ditanyakan bukan kapan tepatnya peristiwa berlangsung, melainkan apakah pengalaman tersebut dimiliki.\n\nBentuk dasarnya adalah た形 + ことがある. こと menjadikan peristiwa sebagai hal yang dialami, dan あります menyatakan keberadaan pengalaman tersebut. Negatifnya ialah Vたことがありません: “belum pernah”.',
            meaningSpotlight: {
                heading: 'Pernah pergi ke Jepang',
                interpretation: 'Kalimat ini menyebut pengalaman pergi ke Jepang. 行った adalah た形 dari 行く; ことがあります menandai bahwa pengalaman itu pernah terjadi, tanpa menetapkan tanggal atau jumlah kunjungan.'
            },
            formation: {
                steps: [
                    {
                        from: '食[た]べた',
                        to: '食[た]べたことがあります。',
                        note: 'Susun Vた + ことがあります: 書く→書いたことがあります, 読む→読んだことがあります (I); 食べる→食べたことがあります (II); する→したことがあります dan 来る→来たことがあります (III). Pengecualian 行く→行った harus diingat.'
                    }
                ],
                rows: [
                    {
                        base: '書[か]く',
                        formed: '書[か]いたことがあります。',
                        note: 'Kelompok I: 書[か]く → 書[か]いたことがあります. Terapkan た形＋ことがあります sesuai perubahan bentuk kelompoknya.'
                    },
                    {
                        base: '読[よ]む',
                        formed: '読[よ]んだことがあります。',
                        note: 'Kelompok I: 読[よ]む → 読[よ]んだことがあります. Terapkan た形＋ことがあります sesuai perubahan bentuk kelompoknya.'
                    },
                    {
                        base: '食[た]べる',
                        formed: '食[た]べたことがあります。',
                        note: 'Kelompok II: 食[た]べる → 食[た]べたことがあります. Terapkan た形＋ことがあります sesuai perubahan bentuk kelompoknya.'
                    },
                    {
                        base: 'する',
                        formed: 'したことがあります。',
                        note: 'Kelompok III: する → したことがあります. Terapkan た形＋ことがあります sesuai perubahan bentuk kelompoknya.'
                    },
                    {
                        base: '来[く]る',
                        formed: '来[き]たことがあります。',
                        note: 'Kelompok III: 来[く]る → 来[き]たことがあります. Terapkan た形＋ことがあります sesuai perubahan bentuk kelompoknya.'
                    }
                ],
                note: 'Susun Vた + ことがあります: 書く→書いたことがあります, 読む→読んだことがあります (I); 食べる→食べたことがあります (II); する→したことがあります dan 来る→来たことがあります (III). Pengecualian 行く→行った harus diingat.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu menceritakan pengalaman mengunjungi Jepang.',
                    ja: '日本[にほん]へ行[い]ったことがあります。',
                    translation: 'Saya pernah pergi ke Jepang.',
                    note: '行ったことがあります menjelaskan pengalaman hidup, bukan laporan satu perjalanan pada tanggal tertentu.'
                },
                {
                    kind: 'dialogue',
                    context: 'Menanyakan pengalaman melihat Gunung Fuji.',
                    ja: 'A：富士山[ふじさん]を見[み]たことがありますか。\nB：はい、あります。',
                    translation: 'A: Pernah melihat Gunung Fuji? B: Ya.',
                    note: '見たことがありますか menanyakan apakah pengalaman itu pernah terjadi; はい、あります menjawab dengan singkat.'
                },
                {
                    kind: 'reading',
                    context: 'Membedakan pengalaman ke Osaka dan Kyoto.',
                    ja: '私[わたし]は大阪[おおさか]へ行[い]ったことがあります。でも、京都[きょうと]へはまだ行[い]ったことがありません。',
                    translation: 'Saya pernah pergi ke Osaka. Tetapi belum pernah ke Kyoto.',
                    note: '行ったことがあります menyatakan pernah ke Osaka, sedangkan 行ったことがありません menunjukkan belum pernah ke Kyoto.'
                }
            ],
            usage: {
                when: 'Pakai saat membicarakan pengalaman hidup atau menanyakan apakah seseorang pernah melakukan suatu kegiatan.',
                nuance: 'Bukan semua kejadian lampau perlu ことがあります. Jika tanggal atau satu peristiwa tertentu yang utama, gunakan kalimat lampau biasa.'
            },
            mistakes: [
                {
                    wrong: '日本[にほん]へ行[い]きましたことがあります。',
                    right: '日本[にほん]へ行[い]ったことがあります。',
                    reason: 'Sebelum ことがあります gunakan bentuk lampau biasa 行った, bukan 行きました.'
                }
            ],
            contrast: {
                title: 'Pengalaman atau satu kejadian lampau',
                left: {
                    ja: '日本[にほん]へ行[い]ったことがあります。',
                    translation: 'Saya pernah pergi ke Jepang.',
                    note: '日本へ行ったことがあります menegaskan pernah punya pengalaman ke Jepang.'
                },
                right: {
                    ja: '去年[きょねん]、日本[にほん]へ行[い]きました。',
                    translation: 'Tahun lalu saya pergi ke Jepang.',
                    note: '去年、日本へ行きました menceritakan kunjungan tertentu tahun lalu.'
                },
                takeaway: 'Pilih ことがあります untuk “pernah”; pilih lampau biasa untuk kejadian spesifik.'
            },
            summary: [
                'Vたことがあります menyatakan pengalaman pernah melakukan sesuatu.',
                'Gunakan た形 Kelompok I, II, dan III sebelum ことがあります.',
                'Untuk belum pernah, gunakan Vたことがありません.'
            ],
            production: {
                prompt: 'Tulis satu pengalaman yang pernah kamu alami menggunakan たことがあります.',
                sample: '日本[にほん]の料理[りょうり]を食[た]べたことがあります。',
                translation: 'Saya pernah makan masakan Jepang.',
                note: 'Pastikan verba berubah menjadi た形 terlebih dahulu: 食べる→食べたことがあります.'
            }
        },
        questionFeedback: [
            [
                'Kalimat ini berarti “Tahun lalu saya pergi ke Jepang.”, berbeda dengan makna yang ditanyakan.',
                'Bentuk “見[み]たことがあります。” merupakan contoh lain dan tidak menyatakan makna spesifik yang diminta.',
                'Tepat. 行ったことがあります menunjukkan pengalaman pernah ke Jepang setidaknya sekali, tanpa menyebut tanggal perjalanan.',
                'Bentuk ini kurang tepat. Sebelum ことがあります gunakan bentuk lampau biasa 行った, bukan 行きました.'
            ],
            [
                'Tidak tepat. Sebelum ことがあります gunakan bentuk lampau biasa 行った, bukan 行きました.',
                'Tidak sama: Vました menceritakan kejadian tertentu; Vたことがあります menyatakan pengalaman.',
                'Tidak tepat. Vたことがあります mempunyai konstruksi dan fungsi tertentu; perubahan harus mengikuti contoh formasi.',
                'Tepat. Vたことがあります menyatakan bahwa seseorang memiliki pengalaman pernah melakukan suatu hal. Fokusnya pengalaman hidup, bukan kapan persis kegiatan itu terjadi.'
            ],
            [
                'Benar. “去年[きょねん]、日本[にほん]へ行[い]きました。” cocok dengan makna yang diminta. Vました menceritakan kejadian tertentu; Vたことがあります menyatakan pengalaman.',
                'Bukan pilihan ini. “日本[にほん]へ行[い]ったことがあります。” berarti “Saya pernah pergi ke Jepang.”.',
                'Bentuk ini tidak disarankan. Sebelum ことがあります gunakan bentuk lampau biasa 行った, bukan 行きました.',
                'Bentuk “見[み]たことがあります。” tidak menyampaikan makna pembanding yang diminta.'
            ]
        ]
    },
    G123: {
        teaching: {
            goal: 'Menyatakan kegiatan setelah suatu peristiwa menggunakan た後で.',
            situation: 'Kamu menjelaskan rencana setelah makan malam. Kamu dapat mengatakannya dengan:',
            meaning: 'Vた後で menyatakan bahwa satu tindakan dilakukan setelah tindakan pertama selesai. Kata kerja sebelum 後で memakai た形 karena peristiwa itu menjadi titik acuan yang sudah selesai lebih dahulu. Namun, bentuk た di sini tidak berarti seluruh kalimat pasti terjadi pada masa lampau; kegiatan sesudahnya bisa berupa rencana masa depan.\n\nPola ini membuat urutan kegiatan lebih jelas: selesaikan A, lalu lakukan B. Untuk kata benda, 後で juga dapat muncul dalam konstruksi seperti 食事の後で.',
            meaningSpotlight: {
                heading: 'Belajar sesudah makan malam',
                interpretation: 'Kalimat ini menetapkan makan malam sebagai kegiatan pertama. 食べた後で berarti “sesudah makan selesai”, sedangkan 勉強します menyatakan kegiatan belajar yang menyusul.'
            },
            formation: {
                steps: [
                    {
                        from: '終[お]わった',
                        to: '終[お]わった後[あと]で',
                        note: 'Susun Vた + 後で + kalimat lanjutan. Kelompok I: 書く→書いた後で, 読む→読んだ後で; II: 食べる→食べた後で; III: する→した後で, 来る→来た後で. Gunakan た形 meskipun kegiatan berikutnya direncanakan untuk besok.'
                    }
                ],
                rows: [
                    {
                        base: '書[か]く',
                        formed: '書[か]いた後[あと]で',
                        note: 'Kelompok I: 書[か]く → 書[か]いた後[あと]で. Terapkan た形＋後で sesuai perubahan bentuk kelompoknya.'
                    },
                    {
                        base: '読[よ]む',
                        formed: '読[よ]んだ後[あと]で',
                        note: 'Kelompok I: 読[よ]む → 読[よ]んだ後[あと]で. Terapkan た形＋後で sesuai perubahan bentuk kelompoknya.'
                    },
                    {
                        base: '食[た]べる',
                        formed: '食[た]べた後[あと]で',
                        note: 'Kelompok II: 食[た]べる → 食[た]べた後[あと]で. Terapkan た形＋後で sesuai perubahan bentuk kelompoknya.'
                    },
                    {
                        base: 'する',
                        formed: 'した後[あと]で',
                        note: 'Kelompok III: する → した後[あと]で. Terapkan た形＋後で sesuai perubahan bentuk kelompoknya.'
                    },
                    {
                        base: '来[く]る',
                        formed: '来[き]た後[あと]で',
                        note: 'Kelompok III: 来[く]る → 来[き]た後[あと]で. Terapkan た形＋後で sesuai perubahan bentuk kelompoknya.'
                    }
                ],
                note: 'Susun Vた + 後で + kalimat lanjutan. Kelompok I: 書く→書いた後で, 読む→読んだ後で; II: 食べる→食べた後で; III: する→した後で, 来る→来た後で. Gunakan た形 meskipun kegiatan berikutnya direncanakan untuk besok.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu menjelaskan rencana setelah makan malam.',
                    ja: '晩[ばん]ご飯[はん]を食[た]べた後[あと]で、勉強[べんきょう]します。',
                    translation: 'Setelah makan malam, saya belajar.',
                    note: '食べた後で memberi batas urutan: belajar dimulai setelah makan malam selesai.'
                },
                {
                    kind: 'dialogue',
                    context: 'Merencanakan waktu berjalan-jalan.',
                    ja: 'A：いつ散歩[さんぽ]しますか。\nB：昼[ひる]ご飯[はん]を食[た]べた後[あと]で散歩[さんぽ]します。',
                    translation: 'A: Kapan jalan-jalan? B: Saya jalan-jalan setelah makan siang.',
                    note: '食べた後で menjadi penanda urutan sehingga 散歩します dijadwalkan setelah makan siang.'
                },
                {
                    kind: 'reading',
                    context: 'Kegiatan setelah pelajaran berakhir.',
                    ja: '授業[じゅぎょう]が終[お]わった後[あと]で、図書館[としょかん]に行[い]きます。そこで宿題[しゅくだい]をします。',
                    translation: 'Setelah kelas selesai, saya pergi ke perpustakaan. Di sana mengerjakan PR.',
                    note: '授業が終わった後で menandai akhir kelas sebagai acuan; setelah itu pembicara pergi ke perpustakaan dan mengerjakan PR.'
                }
            ],
            usage: {
                when: 'Pakai untuk menjelaskan kegiatan kedua yang dilakukan setelah kegiatan pertama selesai.',
                nuance: 'Kegiatan kedua tidak harus langsung menyusul tanpa jeda; 後で terutama menunjukkan urutan, bukan durasi jeda yang tepat.'
            },
            mistakes: [
                {
                    wrong: '食[た]べる後[あと]で勉強[べんきょう]します。',
                    right: '晩[ばん]ご飯[はん]を食[た]べた後[あと]で、勉強[べんきょう]します。',
                    reason: 'Gunakan た形 sebelum 後で: 食べた後で, bukan 食べる後で.'
                }
            ],
            contrast: {
                title: 'Sesudah atau sebelum',
                left: {
                    ja: '晩[ばん]ご飯[はん]を食[た]べた後[あと]で、勉強[べんきょう]します。',
                    translation: 'Setelah makan malam, saya belajar.',
                    note: '食べた後で勉強します menyatakan belajar setelah makan.'
                },
                right: {
                    ja: '食[た]べる前[まえ]に勉強[べんきょう]します。',
                    translation: 'Saya belajar sebelum makan.',
                    note: '食べる前に勉強します menyatakan belajar sebelum makan.'
                },
                takeaway: 'Sesudah memakai Vた後で; sebelum memakai Vる前に.'
            },
            summary: [
                'Vた後で menyatakan urutan: kegiatan pertama selesai lalu kegiatan kedua.',
                'Pakai た形 Kelompok I, II, dan III sebelum 後で.',
                'Bentuk た pada klausa pertama tidak memaksa seluruh kalimat bernilai lampau.'
            ],
            production: {
                prompt: 'Tulis rencana belajar setelah mandi malam.',
                sample: 'シャワーを浴[あ]びた後[あと]で、勉強[べんきょう]します。',
                translation: 'Setelah mandi, saya belajar.',
                note: 'Gunakan kata kerja た形 untuk mandi sebelum 後で, lalu sebutkan kegiatan belajar.'
            }
        },
        questionFeedback: [
            [
                'Bentuk ini kurang tepat. Gunakan た形 sebelum 後で: 食べた後で, bukan 食べる後で.',
                'Kalimat ini berarti “Saya belajar sebelum makan.”, berbeda dengan makna yang ditanyakan.',
                'Bentuk “帰[かえ]った後[あと]で” merupakan contoh lain dan tidak menyatakan makna spesifik yang diminta.',
                'Tepat. 食べた後で menjadikan makan malam sebagai tahap yang selesai lebih dulu. Kegiatan belajar datang sesudahnya.'
            ],
            [
                'Tepat. Vた後で menunjukkan kegiatan yang dilakukan setelah peristiwa pertama. Bentuk た menandai peristiwa yang dijadikan acuan, walaupun keseluruhan kalimat membicarakan masa depan.',
                'Tidak tepat. Gunakan た形 sebelum 後で: 食べた後で, bukan 食べる後で.',
                'Tidak sama: た後で menandai sesudah; る前に menandai sebelum.',
                'Tidak tepat. Vた後で mempunyai konstruksi dan fungsi tertentu; perubahan harus mengikuti contoh formasi.'
            ],
            [
                'Bentuk “帰[かえ]った後[あと]で” tidak menyampaikan makna pembanding yang diminta.',
                'Benar. “食[た]べる前[まえ]に勉強[べんきょう]します。” cocok dengan makna yang diminta. た後で menandai sesudah; る前に menandai sebelum.',
                'Bukan pilihan ini. “晩[ばん]ご飯[はん]を食[た]べた後[あと]で、勉強[べんきょう]します。” berarti “Setelah makan malam, saya belajar.”.',
                'Bentuk ini tidak disarankan. Gunakan た形 sebelum 後で: 食べた後で, bukan 食べる後で.'
            ]
        ]
    },
    G124: {
        teaching: {
            goal: 'Menghubungkan dua gagasan yang berlawanan dengan が.',
            situation: 'Kamu menjelaskan bahwa kamar murah tetapi kecil. Kamu dapat mengatakannya dengan:',
            meaning: 'が di antara dua klausa dapat menghubungkan gagasan yang berlawanan atau berbeda dari harapan, setara dengan “tetapi/namun”. Klausa pertama menyampaikan satu fakta atau penilaian, lalu が mengantar informasi lain yang memberi kontras.\n\nDalam konstruksi sopan, が biasanya mengikuti predikat sopan seperti 安いです atau 便利です. Ini berbeda dari partikel が yang menandai subjek di dalam klausa; keduanya sama tulisan, tetapi posisinya dan fungsinya berbeda.',
            meaningSpotlight: {
                heading: 'Murah, tetapi ada kekurangannya',
                interpretation: 'Kalimat ini menggambarkan kamar yang murah, lalu menambahkan kekurangan berupa ukuran sempit. 安いですが adalah klausa pertama dengan penghubung, sementara 狭いです adalah informasi yang dikontraskan.'
            },
            formation: {
                steps: [
                    {
                        from: '好[す]きです',
                        to: '好[す]きですが、難[むずか]しいです。',
                        note: 'Susun [klausa pertama berpredikat sopan] + が、+ [klausa kedua]. Contoh 安いですが、狭いです; 便利ですが、高いです; 好きですが、難しいです. Tempatkan が setelah predikat, bukan sebelum です.'
                    }
                ],
                rows: [
                    {
                        base: '好[す]きです',
                        formed: '好[す]きですが、難[むずか]しいです。',
                        note: '好きですが menghubungkan kesukaan dengan informasi yang terasa berlawanan, yaitu kesulitan.'
                    },
                    {
                        base: '便利[べんり]です',
                        formed: '便利[べんり]ですが、高[たか]いです。',
                        note: '便利ですが menampilkan kelebihan lebih dahulu, lalu 高いです mengungkap kekurangan.'
                    }
                ],
                note: 'Susun [klausa pertama berpredikat sopan] + が、+ [klausa kedua]. Contoh 安いですが、狭いです; 便利ですが、高いです; 好きですが、難しいです. Tempatkan が setelah predikat, bukan sebelum です.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu menjelaskan bahwa kamar murah tetapi kecil.',
                    ja: 'この部屋[へや]は安[やす]いですが、狭[せま]いです。',
                    translation: 'Kamar ini murah, tetapi sempit.',
                    note: 'が setelah です menghubungkan dua evaluasi, bukan menjadi penanda subjek kamar.'
                },
                {
                    kind: 'dialogue',
                    context: 'Menilai sebuah restoran.',
                    ja: 'A：その店[みせ]はどうですか。\nB：おいしいですが、高[たか]いです。',
                    translation: 'A: Toko itu bagaimana? B: Enak, tapi mahal.',
                    note: 'おいしいですが、高いです menyatakan makanan lezat, tetapi harganya menjadi pertimbangan yang berlawanan.'
                },
                {
                    kind: 'reading',
                    context: 'Membicarakan kelebihan dan kekurangan kota.',
                    ja: 'この町[まち]は静[しず]かですが、駅[えき]から遠[とお]いです。',
                    translation: 'Kota ini tenang, tetapi jauh dari stasiun.',
                    note: '静かですが、駅から遠いです memperlihatkan suasana tenang sebagai kelebihan, namun jarak stasiun sebagai kekurangan.'
                }
            ],
            usage: {
                when: 'Pakai saat menggabungkan dua pernyataan yang kontras secara alami.',
                nuance: 'が juga dapat dipakai sebagai pengantar yang lebih lunak dalam tuturan lain, tetapi latihan ini khusus menghubungkan dua informasi berlawanan.'
            },
            mistakes: [
                {
                    wrong: 'この部屋[へや]は安[やす]いが狭[せま]いです。',
                    right: 'この部屋[へや]は安[やす]いですが、狭[せま]いです。',
                    reason: 'Dalam gaya sopan yang konsisten untuk contoh ini, gunakan 安いですが, bukan mencampur bentuk biasa dan sopan tanpa alasan.'
                }
            ],
            contrast: {
                title: 'が penghubung atau penanda subjek',
                left: {
                    ja: 'この部屋[へや]は安[やす]いですが、狭[せま]いです。',
                    translation: 'Kamar ini murah, tetapi sempit.',
                    note: '安いですが、狭いです memakai が untuk menghubungkan dua klausa.'
                },
                right: {
                    ja: 'この部屋[へや]が安[やす]いです。',
                    translation: 'Kamar ini yang murah.',
                    note: 'この部屋が安いです memakai が untuk menandai subjek yang dipilih atau disoroti.'
                },
                takeaway: 'Lihat posisi が: setelah predikat berarti penghubung; setelah nomina dapat menandai subjek.'
            },
            summary: [
                'が setelah klausa dapat berarti “tetapi/namun”.',
                'Hubungkan dua predikat yang memiliki kontras jelas.',
                'Bedakan が penghubung klausa dari が penanda subjek.'
            ],
            production: {
                prompt: 'Jelaskan bahwa sebuah hotel praktis lokasinya, tetapi mahal.',
                sample: 'このホテルは便利[べんり]ですが、高[たか]いです。',
                translation: 'Hotel ini praktis, tetapi mahal.',
                note: 'Buat dua predikat sopan lalu sambungkan dengan が、: 便利ですが、高いです jika maksudnya praktis tetapi mahal.'
            }
        },
        questionFeedback: [
            [
                'Tepat. 安いですが memberi penilaian positif, lalu 狭いです menambahkan fakta yang berlawanan dengan harapan.',
                'Bentuk ini kurang tepat. Dalam gaya sopan yang konsisten untuk contoh ini, gunakan 安いですが, bukan mencampur bentuk biasa dan sopan tanpa alasan.',
                'Kalimat ini berarti “Kamar ini yang murah.”, berbeda dengan makna yang ditanyakan.',
                'Bentuk “便利[べんり]ですが、高[たか]いです。” merupakan contoh lain dan tidak menyatakan makna spesifik yang diminta.'
            ],
            [
                'Tidak tepat. 〜が（逆接） mempunyai konstruksi dan fungsi tertentu; perubahan harus mengikuti contoh formasi.',
                'Tepat. が di antara dua klausa dapat berarti “tetapi/namun”. Penggunaan ini berbeda dari が yang menandai subjek setelah kata benda.',
                'Tidak tepat. Dalam gaya sopan yang konsisten untuk contoh ini, gunakan 安いですが, bukan mencampur bentuk biasa dan sopan tanpa alasan.',
                'Tidak sama: が setelah klausa menghubungkan pertentangan; が setelah nomina dapat menandai subjek.'
            ],
            [
                'Bentuk ini tidak disarankan. Dalam gaya sopan yang konsisten untuk contoh ini, gunakan 安いですが, bukan mencampur bentuk biasa dan sopan tanpa alasan.',
                'Bentuk “便利[べんり]ですが、高[たか]いです。” tidak menyampaikan makna pembanding yang diminta.',
                'Benar. “この部屋[へや]が安[やす]いです。” cocok dengan makna yang diminta. が setelah klausa menghubungkan pertentangan; が setelah nomina dapat menandai subjek.',
                'Bukan pilihan ini. “この部屋[へや]は安[やす]いですが、狭[せま]いです。” berarti “Kamar ini murah, tetapi sempit.”.'
            ]
        ]
    },
    G125: {
        teaching: {
            goal: 'Membatasi jumlah atau unsur dengan だけ.',
            situation: 'Kamu mengatakan bahwa kamu hanya membeli satu buku. Kamu dapat mengatakannya dengan:',
            meaning: 'だけ ditempatkan tepat setelah unsur yang ingin dibatasi dan berarti “hanya/sebatas”. Unsurnya bisa jumlah, benda, orang, atau durasi. Karena itu posisi だけ menentukan apa yang dibatasi dalam kalimat.\n\nPola ini tidak selalu menandakan jumlah sedikit secara mutlak; pembicara hanya menyatakan batas yang relevan. Partikel seperti を atau が dapat muncul setelah frasa yang dibatasi, misalnya 水だけを飲みます, sedangkan bentuk 水だけ飲みます juga umum.',
            meaningSpotlight: {
                heading: 'Membatasi jumlah buku menjadi satu',
                interpretation: 'Kalimat ini mengatakan bahwa pembicara membeli buku sebanyak satu eksemplar saja. だけ langsung mengikuti 一冊, jadi fokus pembatasannya adalah jumlah buku yang dibeli.'
            },
            formation: {
                steps: [
                    {
                        from: '一人[ひとり]',
                        to: '一人[ひとり]だけ',
                        note: 'Susun [unsur yang dibatasi] + だけ, lalu lanjutkan kalimat: 一人だけ、水だけ、一時間だけ. Jika yang dibatasi adalah objek, partikel objek dapat tetap muncul sesuai susunan kalimat, misalnya 水だけを飲みます.'
                    }
                ],
                rows: [
                    {
                        base: '一人[ひとり]',
                        formed: '一人[ひとり]だけ',
                        note: '一人だけ berarti hanya satu orang; pembatasan tepat pada jumlah orang.'
                    },
                    {
                        base: '水[みず]',
                        formed: '水[みず]だけ',
                        note: '水だけ membatasi pilihan pada air dan tidak menyebut minuman lain.'
                    }
                ],
                note: 'Susun [unsur yang dibatasi] + だけ, lalu lanjutkan kalimat: 一人だけ、水だけ、一時間だけ. Jika yang dibatasi adalah objek, partikel objek dapat tetap muncul sesuai susunan kalimat, misalnya 水だけを飲みます.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu mengatakan bahwa kamu hanya membeli satu buku.',
                    ja: '本[ほん]を一冊[いっさつ]だけ買[か]いました。',
                    translation: 'Saya hanya membeli satu buku.',
                    note: '一冊だけ membatasi jumlah pembelian, bukan menyatakan hanya ada satu buku di dunia.'
                },
                {
                    kind: 'dialogue',
                    context: 'Memilih hanya air minum.',
                    ja: 'A：何[なに]を飲[の]みますか。\nB：水[みず]だけ飲[の]みます。',
                    translation: 'A: Minum apa? B: Hanya air.',
                    note: '水だけ membatasi jenis minuman yang diminum; unsur yang dikecualikan adalah minuman lain.'
                },
                {
                    kind: 'reading',
                    context: 'Jadwal belajar pendek hari ini.',
                    ja: '今日[きょう]は一時間[いちじかん]だけ勉強[べんきょう]します。明日[あした]は二時間[にじかん]です。',
                    translation: 'Hari ini saya belajar satu jam saja. Besok dua jam.',
                    note: '一時間だけ membatasi durasi belajar hari ini; perbandingan dua jam untuk besok memperjelas batas tersebut.'
                }
            ],
            usage: {
                when: 'Pakai untuk membatasi jumlah, orang, barang, kegiatan, atau waktu yang relevan.',
                nuance: 'Jangan otomatis menerjemahkan だけ sebagai “cuma sedikit”. “Hanya” menunjukkan batas, bukan penilaian terhadap besarnya jumlah.'
            },
            mistakes: [
                {
                    wrong: '本[ほん]だけを一冊[いっさつ]買[か]いました。',
                    right: '本[ほん]を一冊[いっさつ]だけ買[か]いました。',
                    reason: 'Kalimat ini justru membatasi jenis barang pada buku; untuk membatasi jumlah menjadi satu, letakkan だけ setelah 一冊.'
                }
            ],
            contrast: {
                title: 'Dengan atau tanpa pembatasan',
                left: {
                    ja: '本[ほん]を一冊[いっさつ]だけ買[か]いました。',
                    translation: 'Saya hanya membeli satu buku.',
                    note: '一冊だけ買いました menegaskan jumlahnya sebatas satu.'
                },
                right: {
                    ja: '本[ほん]を一冊[いっさつ]買[か]いました。',
                    translation: 'Saya membeli satu buku.',
                    note: '一冊買いました melaporkan membeli satu buku tanpa menekankan “hanya”.'
                },
                takeaway: 'だけ menambahkan fokus pembatasan pada informasi yang sudah disebut.'
            },
            summary: [
                'だけ berarti “hanya” untuk unsur yang tepat berada sebelumnya.',
                'Posisi だけ menentukan apakah yang dibatasi jumlah, benda, atau waktu.',
                'Kalimat tanpa だけ tidak memiliki penekanan pembatasan yang sama.'
            ],
            production: {
                prompt: 'Tulis bahwa kamu belajar hanya selama 30 menit hari ini.',
                sample: '今日[きょう]は三十分[さんじゅっぷん]だけ勉強[べんきょう]します。',
                translation: 'Hari ini saya belajar hanya selama 30 menit.',
                note: 'Letakkan だけ setelah durasi 三十分, bukan di awal kalimat.'
            }
        },
        questionFeedback: [
            [
                'Bentuk “水[みず]だけ” merupakan contoh lain dan tidak menyatakan makna spesifik yang diminta.',
                'Tepat. 一冊だけ menekankan jumlah pembelian hanya satu; bukan tidak membeli barang apa pun.',
                'Bentuk ini kurang tepat. Kalimat ini justru membatasi jenis barang pada buku; untuk membatasi jumlah menjadi satu, letakkan だけ setelah 一冊.',
                'Kalimat ini berarti “Saya membeli satu buku.”, berbeda dengan makna yang ditanyakan.'
            ],
            [
                'Tidak sama: Tanpa だけ jumlah disebut sebagai informasi; だけ menegaskan batas eksklusif.',
                'Tidak tepat. 〜だけ mempunyai konstruksi dan fungsi tertentu; perubahan harus mengikuti contoh formasi.',
                'Tepat. だけ menandai pembatasan “hanya” pada unsur sebelumnya. Tempatkan だけ setelah jumlah atau kata benda yang ingin dibatasi.',
                'Tidak tepat. Kalimat ini justru membatasi jenis barang pada buku; untuk membatasi jumlah menjadi satu, letakkan だけ setelah 一冊.'
            ],
            [
                'Bukan pilihan ini. “本[ほん]を一冊[いっさつ]だけ買[か]いました。” berarti “Saya hanya membeli satu buku.”.',
                'Bentuk ini tidak disarankan. Kalimat ini justru membatasi jenis barang pada buku; untuk membatasi jumlah menjadi satu, letakkan だけ setelah 一冊.',
                'Bentuk “水[みず]だけ” tidak menyampaikan makna pembanding yang diminta.',
                'Benar. “本[ほん]を一冊[いっさつ]買[か]いました。” cocok dengan makna yang diminta. Tanpa だけ jumlah disebut sebagai informasi; だけ menegaskan batas eksklusif.'
            ]
        ]
    },
    G126: {
        teaching: {
            goal: 'Menyatakan keharusan dalam percakapan dengan ないといけません.',
            situation: 'Kamu ingat bahwa kamu harus pulang sebelum malam. Kamu dapat mengatakannya dengan:',
            meaning: 'Vないといけません menyatakan bahwa suatu tindakan perlu atau wajib dilakukan. Walaupun ada bentuk negatif ない, makna keseluruhan pola justru “harus melakukan V”. Secara harfiah, gagasannya mendekati “kalau tidak melakukan V, tidak boleh/tidak baik”.\n\nUngkapan ini umum dalam percakapan dan terasa lebih lisan dibanding なければなりません. Kebalikannya bukan Vないといけません dengan makna “tidak boleh”; untuk “tidak perlu”, gunakan pola lain seperti なくてもいいです.',
            meaningSpotlight: {
                heading: 'Harus pulang agar tidak terlambat',
                interpretation: 'Kalimat ini menyatakan pembicara perlu pulang sekarang. 帰らない adalah bentuk negatif biasa dari 帰る, tetapi ketika diikuti といけません, seluruh pola mengungkap kewajiban untuk pulang.'
            },
            formation: {
                steps: [
                    {
                        from: '行[い]かない',
                        to: '行[い]かないといけません。',
                        note: 'Buat ない形 lebih dulu, lalu tambahkan といけません: 書く→書かないといけません, 買う→買わないといけません (I); 食べる→食べないといけません (II); する→しないといけません dan 来る→来ないといけません (III). Perhatikan う→わ dan 来ない dibaca こない.'
                    }
                ],
                rows: [
                    {
                        base: '書[か]く',
                        formed: '書[か]かないといけません。',
                        note: 'Kelompok I: 書[か]く → 書[か]かないといけません. Terapkan ない形＋といけません sesuai perubahan bentuk kelompoknya.'
                    },
                    {
                        base: '読[よ]む',
                        formed: '読[よ]まないといけません。',
                        note: 'Kelompok I: 読[よ]む → 読[よ]まないといけません. Terapkan ない形＋といけません sesuai perubahan bentuk kelompoknya.'
                    },
                    {
                        base: '買[か]う',
                        formed: '買[か]わないといけません。',
                        note: 'Kelompok I: 買[か]う → 買[か]わないといけません. Terapkan ない形＋といけません sesuai perubahan bentuk kelompoknya.'
                    },
                    {
                        base: '食[た]べる',
                        formed: '食[た]べないといけません。',
                        note: 'Kelompok II: 食[た]べる → 食[た]べないといけません. Terapkan ない形＋といけません sesuai perubahan bentuk kelompoknya.'
                    },
                    {
                        base: 'する',
                        formed: 'しないといけません。',
                        note: 'Kelompok III: する → しないといけません. Terapkan ない形＋といけません sesuai perubahan bentuk kelompoknya.'
                    },
                    {
                        base: '来[く]る',
                        formed: '来[こ]ないといけません。',
                        note: 'Kelompok III: 来[く]る → 来[こ]ないといけません. Terapkan ない形＋といけません sesuai perubahan bentuk kelompoknya.'
                    }
                ],
                note: 'Buat ない形 lebih dulu, lalu tambahkan といけません: 書く→書かないといけません, 買う→買わないといけません (I); 食べる→食べないといけません (II); する→しないといけません dan 来る→来ないといけません (III). Perhatikan う→わ dan 来ない dibaca こない.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu ingat bahwa kamu harus pulang sebelum malam.',
                    ja: 'もう帰[かえ]らないといけません。',
                    translation: 'Saya harus pulang sekarang.',
                    note: 'Walau mengandung 帰らない, kalimat menuntut tindakan pulang, bukan melarangnya.'
                },
                {
                    kind: 'dialogue',
                    context: 'Berpamitan ketika harus pulang.',
                    ja: 'A：もう行[い]きますか。\nB：はい、帰[かえ]らないといけません。',
                    translation: 'A: Sudah mau pergi? B: Ya, saya harus pulang.',
                    note: '帰らないといけません dipakai sebagai alasan menjawab pertanyaan apakah pembicara sudah akan pergi.'
                },
                {
                    kind: 'reading',
                    context: 'Menyiapkan diri untuk aktivitas esok pagi.',
                    ja: '明日[あした]は早[はや]く起[お]きないといけません。今夜[こんや]は早[はや]く寝[ね]ます。',
                    translation: 'Besok saya harus bangun pagi. Malam ini tidur lebih awal.',
                    note: '早く起きないといけません menyatakan kewajiban bangun pagi; rencana tidur lebih awal menjadi langkah pendukung.'
                }
            ],
            usage: {
                when: 'Pakai untuk menyampaikan hal yang harus dilakukan dalam situasi sehari-hari.',
                nuance: 'Karena kewajibannya bisa berasal dari keadaan, bukan selalu aturan resmi, pola ini cocok untuk kebutuhan praktis seperti harus pulang atau bangun.'
            },
            mistakes: [
                {
                    wrong: '帰[かえ]るといけません。',
                    right: 'もう帰[かえ]らないといけません。',
                    reason: 'Pola kewajiban memakai negatif biasa 帰らない sebelum といけません.'
                }
            ],
            contrast: {
                title: 'Harus atau tidak perlu',
                left: {
                    ja: 'もう帰[かえ]らないといけません。',
                    translation: 'Saya harus pulang sekarang.',
                    note: '帰らないといけません menyatakan keharusan pulang.'
                },
                right: {
                    ja: 'もう帰[かえ]らなくてもいいです。',
                    translation: 'Sekarang tidak perlu pulang.',
                    note: '帰らなくてもいいです menyatakan bahwa pulang tidak wajib.'
                },
                takeaway: 'Bentuk negatif pada kedua pola tidak membuat maknanya sama; baca seluruh konstruksi.'
            },
            summary: [
                'Vないといけません menyatakan kewajiban melakukan V.',
                'Bentuk ない形 sesuai Kelompok I, II, dan III dahulu.',
                'Bedakan keharusan dari tidak wajib (なくてもいいです).'
            ],
            production: {
                prompt: 'Tulis bahwa besok kamu harus belajar untuk ujian.',
                sample: '明日[あした]は試験[しけん]ですから、勉強[べんきょう]しないといけません。',
                translation: 'Karena besok ada ujian, saya harus belajar.',
                note: 'Gunakan 勉強しないといけません; jangan mengubahnya menjadi 勉強しませんといけません.'
            }
        },
        questionFeedback: [
            [
                'Kalimat ini berarti “Sekarang tidak perlu pulang.”, berbeda dengan makna yang ditanyakan.',
                'Bentuk “勉強[べんきょう]しないといけません。” merupakan contoh lain dan tidak menyatakan makna spesifik yang diminta.',
                'Tepat. 帰らないといけません berarti “harus pulang”, bukan “tidak boleh pulang”, meskipun terdapat bentuk negatif 帰らない.',
                'Bentuk ini kurang tepat. Pola kewajiban memakai negatif biasa 帰らない sebelum といけません.'
            ],
            [
                'Tidak tepat. Pola kewajiban memakai negatif biasa 帰らない sebelum といけません.',
                'Tidak sama: ないといけません adalah harus; なくてもいい adalah tidak wajib.',
                'Tidak tepat. 〜ないといけません mempunyai konstruksi dan fungsi tertentu; perubahan harus mengikuti contoh formasi.',
                'Tepat. Vないといけません menyatakan kewajiban dalam gaya yang lebih lisan daripada なければなりません. Secara makna, tindakan perlu dilakukan agar tidak timbul masalah.'
            ],
            [
                'Benar. “もう帰[かえ]らなくてもいいです。” cocok dengan makna yang diminta. ないといけません adalah harus; なくてもいい adalah tidak wajib.',
                'Bukan pilihan ini. “もう帰[かえ]らないといけません。” berarti “Saya harus pulang sekarang.”.',
                'Bentuk ini tidak disarankan. Pola kewajiban memakai negatif biasa 帰らない sebelum といけません.',
                'Bentuk “勉強[べんきょう]しないといけません。” tidak menyampaikan makna pembanding yang diminta.'
            ]
        ]
    },
    G127: {
        teaching: {
            goal: 'Membentuk pertanyaan biasa tanpa ですか atau ますか.',
            situation: 'Kamu menanyakan rencana teman dekat lewat pesan. Kamu dapat mengatakannya dengan:',
            meaning: 'Dalam percakapan akrab, pertanyaan dapat dibentuk dari predikat gaya biasa dengan intonasi bertanya, tanpa ですか atau ますか. Dalam teks percakapan, tanda tanya membantu pembaca memahami maksudnya. Pola ini dipakai kepada teman dekat atau orang yang hubungannya santai.\n\nBentuk predikat tetap menyesuaikan waktu dan negatif: 行く？ (pergi?), 行った？ (sudah pergi?), 行かない？ (tidak pergi?/mau pergi?). Pada kata benda dan な-adjektiva, bentuk tanya santai sering langsung memakai nomina atau sifatnya, misalnya 暇？.',
            meaningSpotlight: {
                heading: 'Pertanyaan akrab tanpa か',
                interpretation: 'Kalimat ini menanyakan apakah teman akan pergi ke sekolah besok. 行く adalah bentuk biasa nonlampau; tanpa か pun kalimat terbaca sebagai pertanyaan karena konteks dan intonasi tanya.'
            },
            formation: {
                steps: [
                    {
                        from: '食[た]べる',
                        to: '食[た]べる？',
                        note: 'Gunakan bentuk biasa sesuai maksud: 書く？・食べる？・する？・来る？. Untuk lampau: 書いた？、食べた？、した？、来た？. Dalam percakapan santai, nomina atau な-adjektiva juga dapat langsung menjadi pertanyaan seperti 暇？.'
                    }
                ],
                rows: [
                    {
                        base: '書[か]く',
                        formed: '書[か]く？',
                        note: 'Kelompok I: 書[か]く → 書[か]く？. Terapkan bentuk biasa＋intonasi tanya sesuai perubahan bentuk kelompoknya.'
                    },
                    {
                        base: '読[よ]む',
                        formed: '読[よ]む？',
                        note: 'Kelompok I: 読[よ]む → 読[よ]む？. Terapkan bentuk biasa＋intonasi tanya sesuai perubahan bentuk kelompoknya.'
                    },
                    {
                        base: '食[た]べる',
                        formed: '食[た]べる？',
                        note: 'Kelompok II: 食[た]べる → 食[た]べる？. Terapkan bentuk biasa＋intonasi tanya sesuai perubahan bentuk kelompoknya.'
                    },
                    {
                        base: 'する',
                        formed: 'する？',
                        note: 'Kelompok III: する → する？. Terapkan bentuk biasa＋intonasi tanya sesuai perubahan bentuk kelompoknya.'
                    },
                    {
                        base: '来[く]る',
                        formed: '来[く]る？',
                        note: 'Kelompok III: 来[く]る → 来[く]る？. Terapkan bentuk biasa＋intonasi tanya sesuai perubahan bentuk kelompoknya.'
                    }
                ],
                note: 'Gunakan bentuk biasa sesuai maksud: 書く？・食べる？・する？・来る？. Untuk lampau: 書いた？、食べた？、した？、来た？. Dalam percakapan santai, nomina atau な-adjektiva juga dapat langsung menjadi pertanyaan seperti 暇？.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu menanyakan rencana teman dekat lewat pesan.',
                    ja: '明日[あした]、学校[がっこう]に行[い]く？',
                    translation: 'Besok pergi ke sekolah?',
                    note: '行く？ tetap kata kerja nonlampau; yang membuatnya menjadi pertanyaan dalam percakapan adalah intonasi dan konteks.'
                },
                {
                    kind: 'dialogue',
                    context: 'Mengecek apakah teman senggang hari ini.',
                    ja: 'A：今日[きょう]、暇[ひま]？\nB：うん、暇[ひま]だよ。',
                    translation: 'A: Hari ini senggang? B: Iya.',
                    note: '暇？ merupakan pertanyaan akrab tentang ketersediaan waktu; だよ pada jawaban menambah penegasan santai.'
                },
                {
                    kind: 'reading',
                    context: 'Isi pesan dari seorang teman.',
                    ja: '友達[ともだち]からメールが来[き]た。「明日[あした]、会[あ]う？」と書[か]いてあった。',
                    translation: 'Saya mendapat surel dari teman. Tertulis, “Besok ketemu?”',
                    note: '明日、会う？ menunjukkan pertanyaan sederhana melalui bentuk biasa 会う tanpa akhiran sopan.'
                }
            ],
            usage: {
                when: 'Pakai dengan teman dekat atau dalam situasi santai, bukan sebagai bentuk default kepada atasan.',
                nuance: 'Tanpa intonasi atau tanda baca, bentuk seperti 行く bisa ditafsirkan sebagai pernyataan. Konteks dan hubungan pembicara menentukan kesopanan.'
            },
            mistakes: [
                {
                    wrong: '明日[あした]、学校[がっこう]に行[い]くだ？',
                    right: '明日[あした]、学校[がっこう]に行[い]く？',
                    reason: 'だ tidak ditambahkan setelah kata kerja 行く; cukup 行く？.'
                }
            ],
            contrast: {
                title: 'Gaya akrab atau sopan',
                left: {
                    ja: '明日[あした]、学校[がっこう]に行[い]く？',
                    translation: 'Besok pergi ke sekolah?',
                    note: '行く？ adalah pertanyaan santai dengan bentuk biasa.'
                },
                right: {
                    ja: '明日[あした]、学校[がっこう]に行[い]きますか。',
                    translation: 'Besok pergi ke sekolah? (sopan)',
                    note: '行きますか memakai bentuk sopan untuk menanyakan hal yang sama.'
                },
                takeaway: 'Pilih gaya pertanyaan berdasarkan hubungan dengan lawan bicara.'
            },
            summary: [
                'Pertanyaan akrab bisa memakai bentuk biasa tanpa か.',
                'Gunakan bentuk kamus, lampau, atau negatif sesuai waktu dan maksud.',
                'Hindari bentuk ini dalam situasi yang memerlukan kesopanan tinggi.'
            ],
            production: {
                prompt: 'Tanyakan kepada teman dekat apakah ia sudah makan hari ini.',
                sample: '今日[きょう]、もうご飯[はん]を食[た]べた？',
                translation: 'Hari ini sudah makan?',
                note: 'Gunakan bentuk lampau biasa 食べた？ dengan konteks 今日, bukan bentuk sopan ましたか.'
            }
        },
        questionFeedback: [
            [
                'Bentuk ini kurang tepat. だ tidak ditambahkan setelah kata kerja 行く; cukup 行く？.',
                'Kalimat ini berarti “Besok pergi ke sekolah? (sopan)”, berbeda dengan makna yang ditanyakan.',
                'Bentuk “忙[いそが]しい？” merupakan contoh lain dan tidak menyatakan makna spesifik yang diminta.',
                'Tepat. 行く？ adalah pertanyaan meskipun tidak ada か; nada dan tanda tanya dalam tulisan membantu membedakannya.'
            ],
            [
                'Tepat. Pertanyaan gaya biasa sering memakai bentuk biasa predikat dengan intonasi bertanya tanpa か, terutama dalam percakapan akrab. Untuk kata benda, だ biasanya dihilangkan dalam pertanyaan langsung seperti 学生？',
                'Tidak tepat. だ tidak ditambahkan setelah kata kerja 行く; cukup 行く？.',
                'Tidak sama: 行く？ untuk hubungan akrab; 行きますか untuk situasi sopan.',
                'Tidak tepat. 普通形の疑問文 mempunyai konstruksi dan fungsi tertentu; perubahan harus mengikuti contoh formasi.'
            ],
            [
                'Bentuk “忙[いそが]しい？” tidak menyampaikan makna pembanding yang diminta.',
                'Benar. “明日[あした]、学校[がっこう]に行[い]きますか。” cocok dengan makna yang diminta. 行く？ untuk hubungan akrab; 行きますか untuk situasi sopan.',
                'Bukan pilihan ini. “明日[あした]、学校[がっこう]に行[い]く？” berarti “Besok pergi ke sekolah?”.',
                'Bentuk ini tidak disarankan. だ tidak ditambahkan setelah kata kerja 行く; cukup 行く？.'
            ]
        ]
    },
    G128: {
        teaching: {
            goal: 'Menyatakan tidak terlalu dengan あまり〜ない.',
            situation: 'Kamu memberi tahu bahwa kamu jarang menonton televisi. Kamu dapat mengatakannya dengan:',
            meaning: 'あまり bersama predikat negatif menyatakan tingkat atau frekuensi yang tidak tinggi: “tidak begitu/tidak terlalu”. Untuk kegiatan, pola ini sering berarti tidak sering; untuk sifat, artinya tidak terlalu memiliki sifat tersebut.\n\nPola dasarnya adalah あまり + bentuk negatif, misalnya あまり見ません atau あまり難しくないです. Jangan menyamakan あまり dengan 全然 karena あまり masih memungkinkan jumlah atau tingkat tertentu.',
            meaningSpotlight: {
                heading: 'Tidak terlalu sering menonton televisi',
                interpretation: 'Kalimat ini menyampaikan kebiasaan pembicara yang jarang menonton televisi. あまり melemahkan frekuensi 見ません menjadi “tidak terlalu sering”, bukan menyatakan sama sekali tidak pernah.'
            },
            formation: {
                steps: [
                    {
                        from: '高[たか]い',
                        to: 'あまり高[たか]くないです。',
                        note: 'Letakkan あまり sebelum predikat negatif: 書きません／食べません／しません／来ません untuk kata kerja Kelompok I, II, III; 高くないです untuk い-adjektiva; 好きじゃありません untuk な-adjektiva. Bentuk positif biasa tidak cocok dengan arti dasar ini.'
                    }
                ],
                rows: [
                    {
                        base: '書[か]きます',
                        formed: 'あまり書[か]きません。',
                        note: 'Kelompok I: 書[か]きます → あまり書[か]きません. Terapkan predikat negatif bersama あまり sesuai perubahan bentuk kelompoknya.'
                    },
                    {
                        base: '読[よ]みます',
                        formed: 'あまり読[よ]みません。',
                        note: 'Kelompok I: 読[よ]みます → あまり読[よ]みません. Terapkan predikat negatif bersama あまり sesuai perubahan bentuk kelompoknya.'
                    },
                    {
                        base: '食[た]べます',
                        formed: 'あまり食[た]べません。',
                        note: 'Kelompok II: 食[た]べます → あまり食[た]べません. Terapkan predikat negatif bersama あまり sesuai perubahan bentuk kelompoknya.'
                    },
                    {
                        base: 'します',
                        formed: 'あまりしません。',
                        note: 'Kelompok III: します → あまりしません. Terapkan predikat negatif bersama あまり sesuai perubahan bentuk kelompoknya.'
                    },
                    {
                        base: '来[き]ます',
                        formed: 'あまり来[き]ません。',
                        note: 'Kelompok III: 来[き]ます → あまり来[き]ません. Terapkan predikat negatif bersama あまり sesuai perubahan bentuk kelompoknya.'
                    },
                    {
                        base: '難[むずか]しい',
                        formed: 'あまり難[むずか]しくないです。',
                        note: 'い-adjektiva: い→くないです; あまり menunjukkan tidak terlalu sulit.'
                    },
                    {
                        base: '好[す]き',
                        formed: 'あまり好[す]きじゃありません。',
                        note: 'な-adjektiva: gunakan bentuk negatif じゃありません.'
                    }
                ],
                note: 'Letakkan あまり sebelum predikat negatif: 書きません／食べません／しません／来ません untuk kata kerja Kelompok I, II, III; 高くないです untuk い-adjektiva; 好きじゃありません untuk な-adjektiva. Bentuk positif biasa tidak cocok dengan arti dasar ini.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu memberi tahu bahwa kamu jarang menonton televisi.',
                    ja: 'テレビはあまり見[み]ません。',
                    translation: 'Saya tidak terlalu sering menonton TV.',
                    note: 'あまり memberi batas frekuensi yang rendah; tetap mungkin pembicara kadang-kadang menonton.'
                },
                {
                    kind: 'dialogue',
                    context: 'Membahas selera makanan pedas.',
                    ja: 'A：辛[から]い料理[りょうり]は好[す]きですか。\nB：あまり好[す]きじゃありません。',
                    translation: 'A: Suka makanan pedas? B: Tidak terlalu.',
                    note: 'あまり好きじゃありません menunjukkan tingkat kesukaan yang rendah, tidak selalu kebencian kuat.'
                },
                {
                    kind: 'reading',
                    context: 'Memberi rekomendasi buku yang cukup mudah.',
                    ja: 'この本[ほん]はあまり難[むずか]しくないです。毎日[まいにち]少[すこ]し読[よ]みます。',
                    translation: 'Buku ini tidak terlalu sulit. Saya membaca sedikit tiap hari.',
                    note: 'あまり難しくない berarti bukunya tidak terlalu sulit; kalimat berikut menunjukkan pembicara membacanya sedikit demi sedikit.'
                }
            ],
            usage: {
                when: 'Pakai untuk menyampaikan frekuensi atau kadar yang relatif rendah tanpa meniadakannya sepenuhnya.',
                nuance: 'Untuk membicarakan benda atau kegiatan yang benar-benar tidak ada atau tidak pernah, pilih ungkapan seperti 全然〜ない sesuai konteks.'
            },
            mistakes: [
                {
                    wrong: 'テレビはあまり見[み]ます。',
                    right: 'テレビはあまり見[み]ません。',
                    reason: 'Dalam pola N5 ini, あまり membutuhkan predikat negatif seperti 見ません.'
                }
            ],
            contrast: {
                title: 'Tidak terlalu atau sama sekali tidak',
                left: {
                    ja: 'テレビはあまり見[み]ません。',
                    translation: 'Saya tidak terlalu sering menonton TV.',
                    note: 'あまり見ません menyatakan jarang atau tidak sering menonton.'
                },
                right: {
                    ja: 'テレビは全然[ぜんぜん]見[み]ません。',
                    translation: 'Saya sama sekali tidak menonton TV.',
                    note: '全然見ません memberi penekanan bahwa tidak menonton sama sekali.'
                },
                takeaway: 'あまり adalah penyangkalan sebagian; 全然 lebih kuat.'
            },
            summary: [
                'あまり biasanya dipakai dengan predikat negatif.',
                'Maknanya “tidak terlalu” atau “tidak begitu sering”.',
                'Lebih lemah daripada 全然〜ない.'
            ],
            production: {
                prompt: 'Tulis kalimat bahwa kamu tidak terlalu sering makan makanan manis.',
                sample: '甘[あま]い物[もの]はあまり食[た]べません。',
                translation: 'Saya tidak terlalu sering makan makanan manis.',
                note: 'Gunakan あまり + 食べません, bukan あまり食べます untuk arti dasar “tidak terlalu sering”.'
            }
        },
        questionFeedback: [
            [
                'Tepat. あまり見ません menunjukkan kebiasaan menonton TV relatif sedikit, bukan tidak pernah.',
                'Bentuk ini kurang tepat. Dalam pola N5 ini, あまり membutuhkan predikat negatif seperti 見ません.',
                'Kalimat ini berarti “Saya sama sekali tidak menonton TV.”, berbeda dengan makna yang ditanyakan.',
                'Bentuk “あまり行[い]きません。” merupakan contoh lain dan tidak menyatakan makna spesifik yang diminta.'
            ],
            [
                'Tidak tepat. 〜あまり〜ない mempunyai konstruksi dan fungsi tertentu; perubahan harus mengikuti contoh formasi.',
                'Tepat. あまり biasanya dipakai dengan predikat negatif untuk menyatakan kadar atau frekuensi yang tidak tinggi: “tidak begitu/tidak terlalu”. Bukan berarti nol sama sekali.',
                'Tidak tepat. Dalam pola N5 ini, あまり membutuhkan predikat negatif seperti 見ません.',
                'Tidak sama: あまり〜ない menyatakan tidak terlalu; 全然〜ない menyatakan sama sekali tidak.'
            ],
            [
                'Bentuk ini tidak disarankan. Dalam pola N5 ini, あまり membutuhkan predikat negatif seperti 見ません.',
                'Bentuk “あまり行[い]きません。” tidak menyampaikan makna pembanding yang diminta.',
                'Benar. “テレビは全然[ぜんぜん]見[み]ません。” cocok dengan makna yang diminta. あまり〜ない menyatakan tidak terlalu; 全然〜ない menyatakan sama sekali tidak.',
                'Bukan pilihan ini. “テレビはあまり見[み]ません。” berarti “Saya tidak terlalu sering menonton TV.”.'
            ]
        ]
    },
    G129: {
        teaching: {
            goal: 'Menyatakan sama sekali tidak dengan 全然〜ない.',
            situation: 'Kamu menjelaskan bahwa hari ini sama sekali tidak punya waktu. Kamu dapat mengatakannya dengan:',
            meaning: '全然[ぜんぜん] + predikat negatif memberi penekanan yang kuat pada ketiadaan atau tingkat yang dianggap nol: “sama sekali tidak”. Dalam pelajaran dasar, gunakan bersama bentuk negatif, misalnya 全然ありません dan 全然分かりません.\n\nDalam percakapan modern, 全然 kadang dipakai bersama bentuk positif, tetapi pola itu bukan fokus N5 ini. Untuk membandingkan kadar, あまり〜ない biasanya lebih lunak daripada 全然〜ない.',
            meaningSpotlight: {
                heading: 'Sama sekali tidak punya waktu',
                interpretation: 'Kalimat ini menyatakan bahwa pembicara tidak memiliki waktu luang hari ini. 全然 memperkuat ありません sehingga yang ditekankan bukan sekadar waktu yang sedikit, melainkan ketiadaan waktu yang dirasakan.'
            },
            formation: {
                steps: [
                    {
                        from: '分[わ]かる',
                        to: '全然[ぜんぜん]分[わ]かりません。',
                        note: 'Susun 全然 + [predikat negatif]: 書きません (I), 食べません (II), しません／来ません (III), 時間がありません (keberadaan), 分かりません (pemahaman). Bentuk negatif tetap mengikuti kelompok katanya.'
                    }
                ],
                rows: [
                    {
                        base: '書[か]きます',
                        formed: '全然[ぜんぜん]書[か]きません。',
                        note: 'Kelompok I: 書[か]きます → 全然[ぜんぜん]書[か]きません. Terapkan predikat negatif bersama 全然 sesuai perubahan bentuk kelompoknya.'
                    },
                    {
                        base: '読[よ]みます',
                        formed: '全然[ぜんぜん]読[よ]みません。',
                        note: 'Kelompok I: 読[よ]みます → 全然[ぜんぜん]読[よ]みません. Terapkan predikat negatif bersama 全然 sesuai perubahan bentuk kelompoknya.'
                    },
                    {
                        base: '食[た]べます',
                        formed: '全然[ぜんぜん]食[た]べません。',
                        note: 'Kelompok II: 食[た]べます → 全然[ぜんぜん]食[た]べません. Terapkan predikat negatif bersama 全然 sesuai perubahan bentuk kelompoknya.'
                    },
                    {
                        base: 'します',
                        formed: '全然[ぜんぜん]しません。',
                        note: 'Kelompok III: します → 全然[ぜんぜん]しません. Terapkan predikat negatif bersama 全然 sesuai perubahan bentuk kelompoknya.'
                    },
                    {
                        base: '来[き]ます',
                        formed: '全然[ぜんぜん]来[き]ません。',
                        note: 'Kelompok III: 来[き]ます → 全然[ぜんぜん]来[き]ません. Terapkan predikat negatif bersama 全然 sesuai perubahan bentuk kelompoknya.'
                    },
                    {
                        base: '難[むずか]しい',
                        formed: '全然[ぜんぜん]難[むずか]しくないです。',
                        note: 'い-adjektiva: negatif くないです digabung dengan 全然 untuk penekanan kuat.'
                    },
                    {
                        base: '分[わ]かる',
                        formed: '全然[ぜんぜん]分[わ]かりません。',
                        note: 'Kelompok I: 分かる berubah menjadi 分かりません dan diikuti penegasan 全然.'
                    }
                ],
                note: 'Susun 全然 + [predikat negatif]: 書きません (I), 食べません (II), しません／来ません (III), 時間がありません (keberadaan), 分かりません (pemahaman). Bentuk negatif tetap mengikuti kelompok katanya.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu menjelaskan bahwa hari ini sama sekali tidak punya waktu.',
                    ja: '今日[きょう]は全然[ぜんぜん]時間[じかん]がありません。',
                    translation: 'Hari ini saya sama sekali tidak punya waktu.',
                    note: '全然 menegaskan ketiadaan waktu pada situasi hari ini, bukan kekurangan waktu yang ringan.'
                },
                {
                    kind: 'dialogue',
                    context: 'Menjawab apakah memahami bahasa Jepang.',
                    ja: 'A：日本語[にほんご]が分[わ]かりますか。\nB：いいえ、全然[ぜんぜん]分[わ]かりません。',
                    translation: 'A: Mengerti bahasa Jepang? B: Tidak, sama sekali tidak.',
                    note: '全然分かりません merupakan penolakan yang kuat terhadap tingkat pemahaman pada konteks ini.'
                },
                {
                    kind: 'reading',
                    context: 'Membahas hari kerja yang melelahkan.',
                    ja: '昨日[きのう]は忙[いそが]しかったです。全然[ぜんぜん]休[やす]みませんでした。',
                    translation: 'Kemarin sibuk. Saya sama sekali tidak beristirahat.',
                    note: '全然休みませんでした menunjukkan bahwa pada hari sibuk kemarin pembicara sama sekali tidak beristirahat.'
                }
            ],
            usage: {
                when: 'Pakai untuk menegaskan ketidakadaan atau ketidakmampuan secara kuat dalam konteks tertentu.',
                nuance: 'Klaim “sama sekali tidak” dapat terdengar mutlak; gunakan あまり jika yang dimaksud hanya sedikit atau jarang.'
            },
            mistakes: [
                {
                    wrong: '全然[ぜんぜん]時間[じかん]があります。',
                    right: '今日[きょう]は全然[ぜんぜん]時間[じかん]がありません。',
                    reason: 'Kalimat positif dengan 全然 dapat muncul dalam percakapan tertentu, tetapi tidak menyatakan “sama sekali tidak”; untuk makna ini gunakan negatif.'
                }
            ],
            contrast: {
                title: 'Tidak ada atau tidak banyak',
                left: {
                    ja: '今日[きょう]は全然[ぜんぜん]時間[じかん]がありません。',
                    translation: 'Hari ini saya sama sekali tidak punya waktu.',
                    note: '全然時間がありません menekankan ketiadaan waktu.'
                },
                right: {
                    ja: '今日[きょう]はあまり時間[じかん]がありません。',
                    translation: 'Hari ini saya tidak punya banyak waktu.',
                    note: 'あまり時間がありません menyatakan waktu tidak banyak, tetapi mungkin masih ada sedikit.'
                },
                takeaway: '全然 lebih tegas daripada あまり dalam konstruksi negatif dasar.'
            },
            summary: [
                '全然〜ない menegaskan “sama sekali tidak”.',
                'Letakkan 全然 sebelum predikat negatif yang dikonjugasikan benar.',
                'Gunakan あまり untuk pernyataan negatif yang lebih lunak.'
            ],
            production: {
                prompt: 'Tulis bahwa kemarin kamu sama sekali tidak belajar.',
                sample: '昨日[きのう]は全然[ぜんぜん]勉強[べんきょう]しませんでした。',
                translation: 'Kemarin saya sama sekali tidak belajar.',
                note: 'Gabungkan 全然 dengan bentuk lampau negatif 勉強しませんでした.'
            }
        },
        questionFeedback: [
            [
                'Bentuk “全然[ぜんぜん]寝[ね]ませんでした。” merupakan contoh lain dan tidak menyatakan makna spesifik yang diminta.',
                'Tepat. 全然 memperkuat ありません sehingga yang disampaikan bukan sekadar waktu sedikit, melainkan tidak ada waktu sama sekali.',
                'Bentuk ini kurang tepat. Kalimat positif dengan 全然 dapat muncul dalam percakapan tertentu, tetapi tidak menyatakan “sama sekali tidak”; untuk makna ini gunakan negatif.',
                'Kalimat ini berarti “Hari ini saya tidak punya banyak waktu.”, berbeda dengan makna yang ditanyakan.'
            ],
            [
                'Tidak sama: 全然〜ない lebih tegas daripada あまり〜ない.',
                'Tidak tepat. 〜全然〜ない mempunyai konstruksi dan fungsi tertentu; perubahan harus mengikuti contoh formasi.',
                'Tepat. 全然＋negatif menekankan tingkat nol atau sangat rendah: “sama sekali tidak”. Dalam bahasa percakapan modern 全然 kadang dipakai bersama bentuk positif, tetapi pola N5 yang dipelajari adalah bentuk negatif.',
                'Tidak tepat. Kalimat positif dengan 全然 dapat muncul dalam percakapan tertentu, tetapi tidak menyatakan “sama sekali tidak”; untuk makna ini gunakan negatif.'
            ],
            [
                'Bukan pilihan ini. “今日[きょう]は全然[ぜんぜん]時間[じかん]がありません。” berarti “Hari ini saya sama sekali tidak punya waktu.”.',
                'Bentuk ini tidak disarankan. Kalimat positif dengan 全然 dapat muncul dalam percakapan tertentu, tetapi tidak menyatakan “sama sekali tidak”; untuk makna ini gunakan negatif.',
                'Bentuk “全然[ぜんぜん]寝[ね]ませんでした。” tidak menyampaikan makna pembanding yang diminta.',
                'Benar. “今日[きょう]はあまり時間[じかん]がありません。” cocok dengan makna yang diminta. 全然〜ない lebih tegas daripada あまり〜ない.'
            ]
        ]
    },
    G130: {
        teaching: {
            goal: 'Menyebut sesuatu atau seseorang yang belum ditentukan dengan 〜か.',
            situation: 'Kamu mendengar suara dari luar dan bertanya apakah ada seseorang. Kamu dapat mengatakannya dengan:',
            meaning: 'Kata tanya yang ditambah か membentuk kata tak tentu seperti 誰か (seseorang), 何か (sesuatu), dan どこか (suatu tempat). Bentuk ini tidak lagi meminta identitas tertentu; ia menyebut kemungkinan orang, benda, atau tempat yang belum ditentukan.\n\nPartikel kalimat bergantung fungsinya: 誰かいますか menanyakan keberadaan seseorang, 何か飲みますか menawarkan sesuatu, dan どこかへ行きます menyatakan pergi ke suatu tempat yang belum pasti.',
            meaningSpotlight: {
                heading: 'Seseorang di luar, tetapi tidak diketahui siapa',
                interpretation: 'Kalimat ini menanyakan apakah ada seseorang di luar. 外に menandai lokasi, 誰か berarti orang yang belum diketahui identitasnya, dan いますか meminta konfirmasi keberadaan. Kalimat ini tidak menanyakan nama orang itu.'
            },
            formation: {
                steps: [
                    {
                        from: '何[なに]',
                        to: '何[なに]か食[た]べます。',
                        note: 'Gabungkan kata tanya dengan か: 誰→誰か (seseorang), 何→何か (sesuatu), どこ→どこか (suatu tempat). Setelahnya, pilih partikel dan predikat sesuai peran, misalnya 誰かいますか dan どこかへ行きたいです.'
                    }
                ],
                rows: [
                    {
                        base: '何[なに]',
                        formed: '何[なに]か食[た]べます。',
                        note: '何か menyebut sesuatu yang belum ditentukan; 食べます tetap menjadi predikatnya.'
                    },
                    {
                        base: 'どこ',
                        formed: 'どこかへ行[い]きます。',
                        note: 'どこかへ menyatakan tujuan tempat yang belum ditentukan.'
                    }
                ],
                note: 'Gabungkan kata tanya dengan か: 誰→誰か (seseorang), 何→何か (sesuatu), どこ→どこか (suatu tempat). Setelahnya, pilih partikel dan predikat sesuai peran, misalnya 誰かいますか dan どこかへ行きたいです.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu mendengar suara dari luar dan bertanya apakah ada seseorang.',
                    ja: '外[そと]に誰[だれ]かいますか。',
                    translation: 'Apakah ada seseorang di luar?',
                    note: '誰か adalah kata tak tentu: siapa orangnya tidak ditentukan dalam pertanyaan ini.'
                },
                {
                    kind: 'dialogue',
                    context: 'Menawarkan minuman tanpa menentukan jenisnya.',
                    ja: 'A：何[なに]か飲[の]みますか。\nB：はい、お茶[ちゃ]をください。',
                    translation: 'A: Mau minum sesuatu? B: Ya, teh, tolong.',
                    note: '何か飲みますか menawarkan sesuatu untuk diminum secara umum; jawaban memilih teh secara spesifik.'
                },
                {
                    kind: 'reading',
                    context: 'Merencanakan pergi saat hari libur.',
                    ja: '休[やす]みの日[ひ]にどこかへ行[い]きたいです。まだ決[き]めていません。',
                    translation: 'Saat libur saya ingin pergi ke suatu tempat. Belum memutuskan.',
                    note: 'どこかへ行きたいです menunjukkan ingin bepergian ke suatu tempat, tetapi まだ決めていません menegaskan tujuannya belum dipilih.'
                }
            ],
            usage: {
                when: 'Pakai saat menyebut seseorang, sesuatu, atau suatu tempat yang belum diketahui atau belum dipilih.',
                nuance: 'Bentuk ini berbeda dari kata tanya biasa: 誰か dapat berarti “seseorang”, sedangkan 誰が meminta identitas “siapa”.'
            },
            mistakes: [
                {
                    wrong: '外[そと]に誰[だれ]いますか。',
                    right: '外[そと]に誰[だれ]かいますか。',
                    reason: 'Untuk menanyakan ada seseorang atau tidak, gunakan 誰かいますか; 誰がいますか bertanya siapa orangnya.'
                }
            ],
            contrast: {
                title: 'Seseorang atau siapa',
                left: {
                    ja: '外[そと]に誰[だれ]かいますか。',
                    translation: 'Apakah ada seseorang di luar?',
                    note: '誰かいますか menanyakan ada/tidaknya orang yang tidak ditentukan.'
                },
                right: {
                    ja: '外[そと]に誰[だれ]がいますか。',
                    translation: 'Siapa yang ada di luar?',
                    note: '誰がいますか menanyakan identitas orang yang berada di sana.'
                },
                takeaway: 'Tambahan か mengubah kata tanya menjadi kata tak tentu.'
            },
            summary: [
                'Kata tanya + か membentuk kata tak tentu.',
                '誰か = seseorang; 何か = sesuatu; どこか = suatu tempat.',
                'Bedakan pertanyaan keberadaan tak tentu dari pertanyaan identitas biasa.'
            ],
            production: {
                prompt: 'Katakan bahwa kamu ingin makan sesuatu, tetapi belum memilih makanan.',
                sample: '何[なに]か食[た]べたいです。',
                translation: 'Saya ingin makan sesuatu.',
                note: 'Gunakan 何か食べたいです; 何か tidak meminta jawaban “apa” di sini.'
            }
        },
        questionFeedback: [
            [
                'Kalimat ini berarti “Siapa yang ada di luar?”, berbeda dengan makna yang ditanyakan.',
                'Bentuk “どこかへ行[い]きます。” merupakan contoh lain dan tidak menyatakan makna spesifik yang diminta.',
                'Tepat. 誰か tidak menanyakan “siapa” melainkan menyebut kemungkinan ada seseorang yang identitasnya belum diketahui.',
                'Bentuk ini kurang tepat. Untuk menanyakan ada seseorang atau tidak, gunakan 誰かいますか; 誰がいますか bertanya siapa orangnya.'
            ],
            [
                'Tidak tepat. Untuk menanyakan ada seseorang atau tidak, gunakan 誰かいますか; 誰がいますか bertanya siapa orangnya.',
                'Tidak sama: 誰か menandai orang tidak tertentu; 誰が menanyakan identitas pelaku.',
                'Tidak tepat. 〜何か・誰か・どこか mempunyai konstruksi dan fungsi tertentu; perubahan harus mengikuti contoh formasi.',
                'Tepat. 何か・誰か・どこか adalah kata tanya＋か yang berubah menjadi kata tak tentu, misalnya “sesuatu”, “seseorang”, dan “suatu tempat”. Tidak lagi meminta identitas spesifik seperti 何・誰・どこ.'
            ],
            [
                'Benar. “外[そと]に誰[だれ]がいますか。” cocok dengan makna yang diminta. 誰か menandai orang tidak tertentu; 誰が menanyakan identitas pelaku.',
                'Bukan pilihan ini. “外[そと]に誰[だれ]かいますか。” berarti “Apakah ada seseorang di luar?”.',
                'Bentuk ini tidak disarankan. Untuk menanyakan ada seseorang atau tidak, gunakan 誰かいますか; 誰がいますか bertanya siapa orangnya.',
                'Bentuk “どこかへ行[い]きます。” tidak menyampaikan makna pembanding yang diminta.'
            ]
        ]
    },
    G131: {
        teaching: {
            goal: 'Menyatakan tidak ada apa pun atau siapa pun dengan 〜も＋negatif.',
            situation: 'Kamu mencari orang di ruang kelas kosong. Kamu dapat mengatakannya dengan:',
            meaning: '誰も + negatif menyatakan “tidak ada siapa pun”, sedangkan 何も + negatif menyatakan “tidak ada apa pun/tidak melakukan apa pun” sesuai predikatnya. Untuk lokasi, どこにも + negatif berarti “tidak di mana pun”.\n\nDalam pola dasar ini, kata tanya + も dipadukan dengan predikat negatif. Tanpa negatif, maknanya dapat berbeda atau kalimat menjadi tidak sesuai dengan tujuan “tidak ada satu pun”.',
            meaningSpotlight: {
                heading: 'Tidak ada seorang pun di kelas',
                interpretation: 'Kalimat ini menyatakan ruang kelas sebagai lokasi yang sedang dibicarakan. 誰も bersama いません berarti tidak ada seorang pun di ruangan itu; は pada 教室には menonjolkan lokasi kelas sebagai topik atau kontras.'
            },
            formation: {
                steps: [
                    {
                        from: '何[なに]も',
                        to: '何[なに]も食[た]べません。',
                        note: 'Gunakan 誰も + いません (orang), 何も + ありません／Vません (benda atau kegiatan), dan どこにも + 行きません (lokasi). Kata kerja di akhir harus negatif: 誰もいます tidak memberikan arti “tidak ada siapa pun”.'
                    }
                ],
                rows: [
                    {
                        base: '何[なに]も',
                        formed: '何[なに]も食[た]べません。',
                        note: '何も harus dipadukan dengan negatif 食べません untuk berarti tidak makan apa pun.'
                    },
                    {
                        base: 'どこにも',
                        formed: 'どこにも行[い]きません。',
                        note: 'どこにも diikuti 行きません berarti tidak pergi ke mana pun.'
                    }
                ],
                note: 'Gunakan 誰も + いません (orang), 何も + ありません／Vません (benda atau kegiatan), dan どこにも + 行きません (lokasi). Kata kerja di akhir harus negatif: 誰もいます tidak memberikan arti “tidak ada siapa pun”.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu mencari orang di ruang kelas kosong.',
                    ja: '教室[きょうしつ]には誰[だれ]もいません。',
                    translation: 'Di ruang kelas tidak ada siapa pun.',
                    note: '誰も dan いません bekerja sebagai satu pola penyangkalan menyeluruh terhadap keberadaan orang.'
                },
                {
                    kind: 'dialogue',
                    context: 'Menanyakan apakah ada barang yang dibeli.',
                    ja: 'A：何[なに]か買[か]いましたか。\nB：いいえ、何[なに]も買[か]いませんでした。',
                    translation: 'A: Membeli sesuatu? B: Tidak, saya tidak membeli apa pun.',
                    note: '何も買いませんでした menyatakan kemarin tidak membeli apa pun, bukan hanya tidak membeli satu jenis barang.'
                },
                {
                    kind: 'reading',
                    context: 'Menggambarkan ruangan kosong.',
                    ja: '部屋[へや]には誰[だれ]もいません。机[つくえ]の上[うえ]にも何[なに]もありません。',
                    translation: 'Tidak ada siapa pun di kamar. Di meja juga tidak ada apa-apa.',
                    note: '誰もいません meniadakan keberadaan orang, dan 何もありません meniadakan benda di atas meja.'
                }
            ],
            usage: {
                when: 'Pakai saat ingin menegaskan tidak ada orang, benda, atau tempat mana pun yang memenuhi pernyataan.',
                nuance: 'Perhatikan bahwa partikel yang menyertai kata tak tentu bervariasi: どこにも memerlukan に untuk fungsi lokasi, sementara 誰も tidak selalu memerlukan partikel lain.'
            },
            mistakes: [
                {
                    wrong: '誰[だれ]もいます。',
                    right: '教室[きょうしつ]には誰[だれ]もいません。',
                    reason: 'Untuk menyatakan “tidak ada siapa pun”, gunakan 誰も＋predikat negatif, bukan afirmatif います.'
                }
            ],
            contrast: {
                title: 'Tidak seorang pun atau seseorang',
                left: {
                    ja: '教室[きょうしつ]には誰[だれ]もいません。',
                    translation: 'Di ruang kelas tidak ada siapa pun.',
                    note: '誰もいません meniadakan keberadaan orang sama sekali.'
                },
                right: {
                    ja: '教室[きょうしつ]に誰[だれ]かいます。',
                    translation: 'Ada seseorang di ruang kelas.',
                    note: '誰かいます menyatakan ada seseorang, tanpa menentukan identitasnya.'
                },
                takeaway: '〜も + negatif dan 〜か + positif menghasilkan makna berlawanan.'
            },
            summary: [
                '誰も／何も／どこにも dengan negatif meniadakan seluruh unsur.',
                'Pilih kata tak tentu sesuai orang, benda, atau tempat.',
                '〜か menyebut sesuatu yang ada/tak tentu; 〜も + negatif menyangkal semuanya.'
            ],
            production: {
                prompt: 'Tulis bahwa kemarin kamu tidak membeli apa pun di toko.',
                sample: '昨日[きのう]、店[みせ]で何[なに]も買[か]いませんでした。',
                translation: 'Kemarin saya tidak membeli apa pun di toko.',
                note: 'Gunakan 何も買いませんでした; jangan menggunakan 何か untuk makna “tidak ada apa pun”.'
            }
        },
        questionFeedback: [
            [
                'Bentuk ini kurang tepat. Untuk menyatakan “tidak ada siapa pun”, gunakan 誰も＋predikat negatif, bukan afirmatif います.',
                'Kalimat ini berarti “Ada seseorang di ruang kelas.”, berbeda dengan makna yang ditanyakan.',
                'Bentuk “どこにも行[い]きません。” merupakan contoh lain dan tidak menyatakan makna spesifik yang diminta.',
                'Tepat. 誰も dipasangkan dengan いません sehingga seluruh orang dikecualikan; も sendiri tidak otomatis berarti “tidak”.'
            ],
            [
                'Tepat. 誰も＋negatif berarti “tidak ada siapa pun”, 何も＋negatif berarti “tidak ada apa pun”, dan どこにも＋negatif berarti “tidak di mana pun”. Untuk 何も, bacaan umumnya なにも.',
                'Tidak tepat. Untuk menyatakan “tidak ada siapa pun”, gunakan 誰も＋predikat negatif, bukan afirmatif います.',
                'Tidak sama: 誰か＋positif menyatakan keberadaan seseorang; 誰も＋negatif menyatakan tidak ada siapa pun.',
                'Tidak tepat. 〜何も・誰も＋否定 mempunyai konstruksi dan fungsi tertentu; perubahan harus mengikuti contoh formasi.'
            ],
            [
                'Bentuk “どこにも行[い]きません。” tidak menyampaikan makna pembanding yang diminta.',
                'Benar. “教室[きょうしつ]に誰[だれ]かいます。” cocok dengan makna yang diminta. 誰か＋positif menyatakan keberadaan seseorang; 誰も＋negatif menyatakan tidak ada siapa pun.',
                'Bukan pilihan ini. “教室[きょうしつ]には誰[だれ]もいません。” berarti “Di ruang kelas tidak ada siapa pun.”.',
                'Bentuk ini tidak disarankan. Untuk menyatakan “tidak ada siapa pun”, gunakan 誰も＋predikat negatif, bukan afirmatif います.'
            ]
        ]
    },
    G132: {
        teaching: {
            goal: 'Memperkenalkan nama benda atau orang dengan という.',
            situation: 'Kamu memperkenalkan teman yang bernama Yuki. Kamu dapat mengatakannya dengan:',
            meaning: 'NというN memperkenalkan seseorang atau sesuatu berdasarkan nama atau sebutannya. Bagian sebelum という menyatakan nama yang digunakan, sedangkan nomina setelahnya menyatakan jenis orang atau bendanya, misalnya ゆきという友達 atau 「花」というカフェ.\n\nという tidak sama dengan の. の menunjukkan hubungan antar-nomina seperti kepemilikan atau afiliasi, sedangkan という memperkenalkan sebutan atau nama. Pada pelajaran ini, cukup gunakan pola penamaan yang konkret.',
            meaningSpotlight: {
                heading: 'Teman yang bernama Yuki',
                interpretation: 'Kalimat ini menyatakan bahwa pembicara memiliki teman yang bernama Yuki. ゆき adalah nama, という menghubungkannya dengan kategori 友達, dan がいます menyatakan keberadaan teman tersebut.'
            },
            formation: {
                steps: [
                    {
                        from: 'さくら・店[みせ]',
                        to: 'さくらという店[みせ]',
                        note: 'Susun [nama/sebutan] + という + [jenis orang atau benda]: さくらという店、山田という人、「だるま」という人形. Nama muncul sebelum という, kategori orang/benda sesudahnya.'
                    }
                ],
                rows: [
                    {
                        base: 'さくら・店[みせ]',
                        formed: 'さくらという店[みせ]',
                        note: 'Nama さくら ditempatkan sebelum という, sedangkan 店 mengidentifikasi jenis tempat.'
                    },
                    {
                        base: '山田[やまだ]・人[ひと]',
                        formed: '山田[やまだ]という人[ひと]',
                        note: '山田という人 menyebut orang yang bernama Yamada, bukan orang yang memiliki Yamada.'
                    }
                ],
                note: 'Susun [nama/sebutan] + という + [jenis orang atau benda]: さくらという店、山田という人、「だるま」という人形. Nama muncul sebelum という, kategori orang/benda sesudahnya.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu memperkenalkan teman yang bernama Yuki.',
                    ja: 'ゆきという友達[ともだち]がいます。',
                    translation: 'Saya punya teman bernama Yuki.',
                    note: 'という membuat nama ゆき menjadi keterangan bagi 友達, bukan menyatakan Yuki memiliki teman.'
                },
                {
                    kind: 'dialogue',
                    context: 'Memperkenalkan boneka tradisional.',
                    ja: 'A：これは何[なん]ですか。\nB：「だるま」という人形[にんぎょう]です。',
                    translation: 'A: Ini apa? B: Boneka yang disebut “daruma”.',
                    note: '「だるま」という人形 menjelaskan jenis benda yang disebut daruma; nama atau sebutannya muncul sebelum という.'
                },
                {
                    kind: 'reading',
                    context: 'Mengenalkan kafe dekat stasiun.',
                    ja: '駅[えき]の近[ちか]くに「花[はな]」というカフェがあります。小[ちい]さい店[みせ]です。',
                    translation: 'Dekat stasiun ada kafe bernama “Hana”. Tokonya kecil.',
                    note: '「花」というカフェ menyebut nama usaha, dan 小さい店です memberi informasi tambahan tentang toko itu.'
                }
            ],
            usage: {
                when: 'Pakai saat memperkenalkan nama orang, toko, tempat, atau objek yang belum dikenal lawan bicara.',
                nuance: 'という memperkenalkan nama yang dipakai, sedangkan の dapat menunjukkan relasi kepemilikan atau keterkaitan.'
            },
            mistakes: [
                {
                    wrong: 'ゆきのいう友達[ともだち]がいます。',
                    right: 'ゆきという友達[ともだち]がいます。',
                    reason: 'Nama dalam pola ini diikuti という secara utuh, bukan のいう.'
                }
            ],
            contrast: {
                title: 'Bernama Yuki atau teman Yuki',
                left: {
                    ja: 'ゆきという友達[ともだち]がいます。',
                    translation: 'Saya punya teman bernama Yuki.',
                    note: 'ゆきという友達 mengacu pada teman yang bernama Yuki.'
                },
                right: {
                    ja: 'ゆきの友達[ともだち]がいます。',
                    translation: 'Saya punya teman dari/yang berteman dengan Yuki.',
                    note: 'ゆきの友達 mengacu pada orang yang menjadi teman Yuki.'
                },
                takeaway: 'という memperkenalkan nama, sedangkan の menjelaskan hubungan.'
            },
            summary: [
                'NというN berarti N yang bernama atau disebut demikian.',
                'Letakkan nama sebelum という dan kategori sesudahnya.',
                'Bedakan penamaan dengan hubungan NのN.'
            ],
            production: {
                prompt: 'Perkenalkan satu toko yang namanya kamu ketahui dengan pola という.',
                sample: '「さくら」という店[みせ]があります。',
                translation: 'Ada toko bernama Sakura.',
                note: 'Letakkan nama toko sebelum という dan jenis tempat 店 atau カフェ sesudahnya.'
            }
        },
        questionFeedback: [
            [
                'Tepat. ゆき adalah nama; という menghubungkannya dengan 友達 sehingga jelas siapa yang sedang dimaksud.',
                'Bentuk ini kurang tepat. Nama dalam pola ini diikuti という secara utuh, bukan のいう.',
                'Kalimat ini berarti “Saya punya teman dari/yang berteman dengan Yuki.”, berbeda dengan makna yang ditanyakan.',
                'Bentuk “山田[やまだ]という人[ひと]” merupakan contoh lain dan tidak menyatakan makna spesifik yang diminta.'
            ],
            [
                'Tidak tepat. 〜という（名前） mempunyai konstruksi dan fungsi tertentu; perubahan harus mengikuti contoh formasi.',
                'Tepat. NというN menghubungkan nama atau sebutan dengan orang atau benda yang diberi nama. Pada tahap ini, cukup pahami artinya “yang disebut/bernama”, bukan semua pemakaian tingkat lanjut という.',
                'Tidak tepat. Nama dalam pola ini diikuti という secara utuh, bukan のいう.',
                'Tidak sama: ゆきという友達 adalah teman bernama Yuki; ゆきの友達 adalah teman milik/teman dari Yuki.'
            ],
            [
                'Bentuk ini tidak disarankan. Nama dalam pola ini diikuti という secara utuh, bukan のいう.',
                'Bentuk “山田[やまだ]という人[ひと]” tidak menyampaikan makna pembanding yang diminta.',
                'Benar. “ゆきの友達[ともだち]がいます。” cocok dengan makna yang diminta. ゆきという友達 adalah teman bernama Yuki; ゆきの友達 adalah teman milik/teman dari Yuki.',
                'Bukan pilihan ini. “ゆきという友達[ともだち]がいます。” berarti “Saya punya teman bernama Yuki.”.'
            ]
        ]
    }
};
