// Hand-authored Indonesian teaching guides; option feedback follows authored question order.
export default {
    G047: {
        teaching: {
            goal: 'Meminta barang secara sopan dengan をください.',
            situation: 'Kamu berada di toko alat tulis dan ingin membeli sebuah pena. Kamu dapat mengatakannya dengan:',
            meaning: 'Saat membeli atau meminta barang yang dapat diberikan langsung, gunakan kata benda + をください. Partikel を menandai barang yang diminta, sedangkan ください menyampaikan permintaan dengan sopan. Misalnya, penjual sudah memperlihatkan beberapa pena dan kamu memilih satu: sebutkan pena yang dimaksud sebelum をください. Pola ini bukan untuk meminta orang melakukan tindakan.',
            meaningSpotlight: {
                heading: 'Meminta barang secara sopan dengan をください',
                interpretation: 'Pada kalimat ini, pembicara sudah memilih sebuah pena tertentu. このペン berarti “pena ini”; を menghubungkannya dengan permintaan ください. Lawan bicara memahami barang mana yang perlu diserahkan, bukan diminta melakukan aktivitas seperti menulis atau memperlihatkan pena.'
            },
            formation: {
                steps: [
                    {
                        from: '水[みず]',
                        to: '水[みず]をください。',
                        note: 'Susun barang＋をください untuk meminta barang.'
                    }
                ],
                rows: [
                    {
                        base: '水[みず]',
                        formed: '水[みず]をください。',
                        note: 'を menandai air sebagai barang yang diminta.'
                    },
                    {
                        base: 'これ',
                        formed: 'これをください。',
                        note: 'これ dapat berdiri sendiri sebagai penunjuk barang yang dipilih.'
                    }
                ],
                note: 'Susun nama barang atau frasa penunjuk + を + ください. Jika yang diinginkan sebuah tindakan, gunakan kata kerja bentuk て + ください, misalnya 見[み]せてください (“tolong perlihatkan”).'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu berada di toko alat tulis dan ingin membeli sebuah pena.',
                    ja: 'このペンをください。',
                    translation: 'Tolong berikan pena ini.',
                    note: 'を menunjukkan pena yang harus diserahkan; ください adalah permintaannya.'
                },
                {
                    kind: 'dialogue',
                    context: 'Percakapan singkat yang memakai pola dalam interaksi.',
                    ja: 'A：いらっしゃいませ。\nB：このノートをください。',
                    translation: 'A: Selamat datang. B: Saya mau buku catatan ini.',
                    note: 'このノートをください merujuk pada buku catatan yang dipilih B di toko.'
                },
                {
                    kind: 'reading',
                    context: 'Cuplikan pendek untuk melihat pola dalam beberapa kalimat.',
                    ja: '店[みせ]でパンを買[か]います。パンを二[ふた]つください。',
                    translation: 'Saya membeli roti di toko. Tolong dua roti.',
                    note: 'Pencacah 二つ menambahkan jumlah, tetapi pola permintaan barang tetap をください.'
                }
            ],
            usage: {
                when: 'Meminta barang secara sopan dengan をください.',
                nuance: 'Gunakan pola berbeda, Vてください, saat meminta seseorang melakukan suatu tindakan.'
            },
            mistakes: [
                {
                    wrong: 'ペンがください。',
                    right: 'このペンをください。',
                    reason: 'Objek barang pada permintaan ini ditandai を, bukan が.'
                }
            ],
            contrast: {
                title: 'Perbedaan fungsi dalam konteks',
                left: {
                    ja: 'このペンをください。',
                    translation: 'Tolong berikan pena ini.',
                    note: 'Meminta penjual menyerahkan pena tertentu.'
                },
                right: {
                    ja: 'ペンを見[み]せてください。',
                    translation: 'Tolong perlihatkan pena.',
                    note: 'Meminta orang memperlihatkan pena; tindakan 見せる berada dalam て形.'
                },
                takeaway: 'をください meminta barang; てください meminta tindakan seperti memperlihatkan.'
            },
            summary: [
                'Meminta barang secara sopan dengan をください.',
                'Gunakan Nをください untuk meminta barang, bukan untuk meminta suatu tindakan.',
                'をください meminta barang; てください meminta tindakan seperti memperlihatkan.'
            ],
            production: {
                prompt: 'Di toko, kamu memilih sebuah pena. Mintalah barang tersebut kepada penjual dengan sopan.',
                sample: 'このペンをください。',
                translation: 'Tolong berikan pena ini.',
                note: 'Gunakan susunan yang ditunjukkan pada bagian pembentukan; sesuaikan kata atau situasinya tanpa mengubah fungsi pola.'
            }
        },
        questionFeedback: [
            [
                "に tidak menandai barang yang diminta; gunakan を sebelum ください.",
                "Tepat. パンをください berarti meminta roti; を menandai barangnya.",
                "で tidak dipakai untuk objek permintaan barang; gunakan を.",
                "と menghubungkan kata benda, sedangkan permintaan ini memerlukan を."
            ],
            [
                "をです tidak membentuk permintaan; gunakan スープをください.",
                "Barang yang diminta ditandai を, bukan で.",
                "Tepat. スープをください berarti “Saya minta sup”.",
                "あります menyatakan ada sup, bukan meminta sup."
            ],
            [
                "Tepat. ジュースをください adalah permintaan jus yang lengkap.",
                "ですか membentuk pertanyaan nominal, bukan akhir permintaan setelah を.",
                "ます harus melekat pada pangkal verba; gunakan をください untuk meminta jus.",
                "でした menyatakan bentuk lampau nominal dan tidak melengkapi permintaan ini."
            ]
        ]
    },
    G048: {
        teaching: {
            goal: 'Mengajak melakukan sesuatu bersama dengan ましょう.',
            situation: 'Kamu mengusulkan makan siang bersama setelah pelajaran. Kamu dapat mengatakannya dengan:',
            meaning: 'Bentuk ましょう mengajak pembicara dan lawan bicara melakukan sesuatu bersama, misalnya makan atau beristirahat. Bentuk ini berasal dari pangkal ます yang diikuti ましょう, bukan dari bentuk kamus. Dalam situasi akrab atau kerja sama, ajakan terdengar positif dan cukup langsung; responsnya dapat berupa persetujuan seperti いいですね.',
            meaningSpotlight: {
                heading: 'Mengajak melakukan sesuatu bersama dengan ましょう',
                interpretation: 'Dalam kalimat ini, kata 一緒に memperjelas bahwa makan siang dilakukan bersama. 食べましょう tidak sekadar menyebut rencana pembicara, tetapi mengundang orang yang diajak berbicara untuk ikut. Ini berbeda dari 食べます yang hanya menyatakan kegiatan.'
            },
            formation: {
                steps: [
                    {
                        from: '行[い]きます',
                        to: '行[い]きましょう。',
                        note: 'Ubah ます menjadi ましょう pada pangkal kata kerja.'
                    }
                ],
                rows: [
                    {
                        base: '書[か]きます',
                        formed: '書[か]きましょう',
                        note: 'Kelompok I (く): contoh pembentukan Ajakan ましょう untuk kata kerja “menulis”.'
                    },
                    {
                        base: '読[よ]みます',
                        formed: '読[よ]みましょう',
                        note: 'Kelompok I (む): contoh pembentukan Ajakan ましょう untuk kata kerja “membaca”.'
                    },
                    {
                        base: '食[た]べます',
                        formed: '食[た]べましょう',
                        note: 'Kelompok II: contoh pembentukan Ajakan ましょう untuk kata kerja “makan”.'
                    },
                    {
                        base: 'します',
                        formed: 'しましょう',
                        note: 'Kelompok III (する): contoh pembentukan Ajakan ましょう untuk kata kerja “melakukan”.'
                    },
                    {
                        base: '来[き]ます',
                        formed: '来[き]ましょう',
                        note: 'Kelompok III (来る): contoh pembentukan Ajakan ましょう untuk kata kerja “datang”.'
                    }
                ],
                note: 'Hilangkan ます untuk memperoleh pangkal kata kerja, lalu tambahkan ましょう: 食べます → 食べましょう. Proses yang sama berlaku untuk verba Kelompok I, II, dan III; jangan menempelkan しょう setelah ます. Tabel di bawah memperlihatkan Kelompok I, II, III (する dan 来る).'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu mengusulkan makan siang bersama setelah pelajaran.',
                    ja: '一緒[いっしょ]に昼[ひる]ご飯[はん]を食[た]べましょう。',
                    translation: 'Ayo makan siang bersama.',
                    note: '一緒に menandai bahwa makan siang diusulkan sebagai kegiatan bersama.'
                },
                {
                    kind: 'dialogue',
                    context: 'Percakapan singkat yang memakai pola dalam interaksi.',
                    ja: 'A：もう十二時[じゅうにじ]ですね。\nB：昼[ひる]ご飯[はん]を食[た]べましょう。',
                    translation: 'A: Sudah jam dua belas, ya. B: Ayo makan siang.',
                    note: 'B mengusulkan langkah berikut setelah memperhatikan waktu sudah tengah hari.'
                },
                {
                    kind: 'reading',
                    context: 'Cuplikan pendek untuk melihat pola dalam beberapa kalimat.',
                    ja: '今日[きょう]は天気[てんき]がいいです。公園[こうえん]へ行[い]きましょう。',
                    translation: 'Hari ini cuacanya bagus. Ayo ke taman.',
                    note: '天気がいい menjelaskan alasan mengapa ajakan pergi ke taman terasa cocok.'
                }
            ],
            usage: {
                when: 'Mengajak melakukan sesuatu bersama dengan ましょう.',
                nuance: 'Biasanya digunakan ketika pembicara ikut terlibat dalam kegiatan yang diusulkan.'
            },
            mistakes: [
                {
                    wrong: '食[た]べますしょう。',
                    right: '一緒[いっしょ]に昼[ひる]ご飯[はん]を食[た]べましょう。',
                    reason: 'Ganti akhiran ます dengan ましょう; pangkal verba tetap. Jangan menempel しょう setelah ます.'
                }
            ],
            contrast: {
                title: 'Perbedaan fungsi dalam konteks',
                left: {
                    ja: '一緒[いっしょ]に昼[ひる]ご飯[はん]を食[た]べましょう。',
                    translation: 'Ayo makan siang bersama.',
                    note: 'Pembicara mengajak lawan bicara ikut makan.'
                },
                right: {
                    ja: '昼[ひる]ご飯[はん]を食[た]べます。',
                    translation: 'Saya makan siang.',
                    note: 'Pembicara hanya menyatakan kegiatan makan, tanpa unsur ajakan.'
                },
                takeaway: 'ます menyatakan tindakan, ましょう mengajukan ajakan.'
            },
            summary: [
                'Mengajak melakukan sesuatu bersama dengan ましょう.',
                'Bentuk pangkal ます + ましょう untuk mengajak melakukan kegiatan bersama.',
                'ます menyatakan tindakan, ましょう mengajukan ajakan.'
            ],
            production: {
                prompt: 'Setelah kelas selesai, ajak temanmu makan siang bersama.',
                sample: '一緒[いっしょ]に昼[ひる]ご飯[はん]を食[た]べましょう。',
                translation: 'Ayo makan siang bersama.',
                note: 'Pilih verba sesuai tindakan yang ingin disampaikan dan periksa kelompoknya sebelum mengubah akhiran.'
            }
        },
        questionFeedback: [
            [
                "飲みますか menanyakan apakah akan minum; ajakan “mari minum” memakai 飲みましょう.",
                "飲みました melaporkan sudah minum, bukan mengajak.",
                "Gunakan pangkal 飲み, bukan bentuk kamus 飲む, sebelum ましょう.",
                "Tepat. 飲みます diubah menjadi 飲みましょう untuk mengajak minum bersama."
            ],
            [
                "Tepat. 一緒に食べましょう mengajak makan bersama.",
                "ません menyatakan tidak makan; ましょう justru mengajak makan.",
                "ました menyatakan sudah makan, sedangkan ましょう adalah ajakan.",
                "Tidak ada kata 好き atau pertanyaan kesukaan; ini ajakan makan bersama."
            ],
            [
                "食べません berarti tidak makan dan tidak menerima ajakan secara positif.",
                "Tepat. はい、ここで食べましょう menerima usul makan di sini.",
                "食べました berarti sudah makan, bukan “mari makan”.",
                "食べる tidak langsung diikuti ましょう; gunakan 食べましょう."
            ]
        ]
    },
    G049: {
        teaching: {
            goal: 'Mengundang dengan halus menggunakan ませんか.',
            situation: 'Kamu ingin mengajak teman ke perpustakaan tanpa memaksanya. Kamu dapat mengatakannya dengan:',
            meaning: 'Bentuk ませんか adalah undangan sopan untuk melakukan suatu kegiatan. Secara bentuk ia tampak sebagai pertanyaan negatif, tetapi ketika mengajak teman, maksudnya biasanya “maukah ... bersama?” bukan menanyakan apakah ia tidak melakukan kegiatan itu. Dibandingkan ましょう, ungkapan ini lebih memberi ruang bagi lawan bicara untuk memilih.',
            meaningSpotlight: {
                heading: 'Mengundang dengan halus menggunakan ませんか',
                interpretation: 'Pada kalimat ini, pembicara mengajak temannya pergi ke perpustakaan. 一緒に memberi petunjuk bahwa ajakan melibatkan kedua orang, sementara 行きませんか membuatnya terdengar seperti undangan yang bisa diterima atau ditolak dengan wajar.'
            },
            formation: {
                steps: [
                    {
                        from: '食[た]べます',
                        to: '食[た]べませんか。',
                        note: 'Ubah ます menjadi ませんか pada pangkal kata kerja.'
                    }
                ],
                rows: [
                    {
                        base: '書[か]きます',
                        formed: '書[か]きませんか。',
                        note: 'Kelompok I (く): contoh pembentukan Undangan ませんか untuk kata kerja “menulis”.'
                    },
                    {
                        base: '読[よ]みます',
                        formed: '読[よ]みませんか。',
                        note: 'Kelompok I (む): contoh pembentukan Undangan ませんか untuk kata kerja “membaca”.'
                    },
                    {
                        base: '食[た]べます',
                        formed: '食[た]べませんか。',
                        note: 'Kelompok II: contoh pembentukan Undangan ませんか untuk kata kerja “makan”.'
                    },
                    {
                        base: 'します',
                        formed: 'しませんか。',
                        note: 'Kelompok III (する): contoh pembentukan Undangan ませんか untuk kata kerja “melakukan”.'
                    },
                    {
                        base: '来[き]ます',
                        formed: '来[き]ませんか。',
                        note: 'Kelompok III (来る): contoh pembentukan Undangan ませんか untuk kata kerja “datang”.'
                    }
                ],
                note: 'Gunakan pangkal ます + ませんか: 行きます → 行きませんか. Perhatikan bahwa akhiran undangan ini ditambahkan pada pangkal kata kerja, tidak pada bentuk kamus 行く. Tabel di bawah memperlihatkan Kelompok I, II, III (する dan 来る).'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu ingin mengajak teman ke perpustakaan tanpa memaksanya.',
                    ja: '一緒[いっしょ]に図書館[としょかん]へ行[い]きませんか。',
                    translation: 'Mau pergi ke perpustakaan bersama?',
                    note: '図書館へ adalah tujuan perjalanan yang ditawarkan, sedangkan 行きませんか menyampaikan undangannya.'
                },
                {
                    kind: 'dialogue',
                    context: 'Percakapan singkat yang memakai pola dalam interaksi.',
                    ja: 'A：明日[あした]、映画[えいが]を見[み]ませんか。\nB：いいですね。',
                    translation: 'A: Besok mau menonton film? B: Ide bagus.',
                    note: 'いいですね menerima ajakan tanpa perlu mengulang kata kerjanya.'
                },
                {
                    kind: 'reading',
                    context: 'Cuplikan pendek untuk melihat pola dalam beberapa kalimat.',
                    ja: '週末[しゅうまつ]は暇[ひま]です。友達[ともだち]に「コーヒーを飲[の]みませんか」と聞[き]きます。',
                    translation: 'Akhir pekan saya senggang. Saya bertanya kepada teman, “Mau minum kopi?”',
                    note: 'Ungkapan 飲みませんか menunjukkan undangan, sedangkan と聞きます menjelaskan bahwa pertanyaan itu ditujukan kepada teman.'
                }
            ],
            usage: {
                when: 'Mengundang dengan halus menggunakan ませんか.',
                nuance: 'Dalam konteks ajakan, maknanya bukan sekadar “tidakkah Anda pergi”.'
            },
            mistakes: [
                {
                    wrong: '行[い]くませんか。',
                    right: '一緒[いっしょ]に図書館[としょかん]へ行[い]きませんか。',
                    reason: 'Gunakan pangkal ます, yaitu 行き, sebelum ませんか.'
                }
            ],
            contrast: {
                title: 'Perbedaan fungsi dalam konteks',
                left: {
                    ja: '一緒[いっしょ]に図書館[としょかん]へ行[い]きませんか。',
                    translation: 'Mau pergi ke perpustakaan bersama?',
                    note: 'Pertanyaan negatif dipakai sebagai undangan yang bisa diterima atau ditolak.'
                },
                right: {
                    ja: '図書館[としょかん]へ行[い]きましょう。',
                    translation: 'Ayo pergi ke perpustakaan.',
                    note: 'Ajakan ましょう lebih langsung menyarankan kegiatan bersama.'
                },
                takeaway: 'ましょう lebih langsung mengusulkan; ませんか mengundang dengan lebih halus.'
            },
            summary: [
                'Mengundang dengan halus menggunakan ませんか.',
                'Bentuk pangkal ます + ませんか untuk mengundang secara lebih halus.',
                'ましょう lebih langsung mengusulkan; ませんか mengundang dengan lebih halus.'
            ],
            production: {
                prompt: 'Undang teman ke perpustakaan besok dengan bentuk ajakan yang tidak memaksa.',
                sample: '一緒[いっしょ]に図書館[としょかん]へ行[い]きませんか。',
                translation: 'Mau pergi ke perpustakaan bersama?',
                note: 'Pilih verba sesuai tindakan yang ingin disampaikan dan periksa kelompoknya sebelum mengubah akhiran.'
            }
        },
        questionFeedback: [
            [
                "飲みませんでした berarti tidak minum pada masa lampau, bukan undangan.",
                "Tepat. 飲みませんか mengundang teman minum jus bersama.",
                "ませんか melekat pada pangkal 飲み, bukan 飲む.",
                "飲ましょうでした bukan bentuk yang benar; undang dengan 飲みませんか."
            ],
            [
                "食べました melaporkan sudah makan kari, bukan mengundang.",
                "食べませんでした melaporkan tidak makan kari pada masa lampau.",
                "Tepat. 食べませんか mengundang lawan bicara makan kari.",
                "カレーがありません berarti tidak ada kari, bukan ajakan makan."
            ],
            [
                "Tepat. 飲みましょう berarti “mari minum” dan menerima ajakan.",
                "飲みません menyatakan tidak minum, bukan menerima ajakan.",
                "飲みませんでした menyatakan tidak minum pada masa lampau.",
                "飲むませんか salah bentuk; tanggapan penerimaan yang diminta adalah 飲みましょう."
            ]
        ]
    },
    G050: {
        teaching: {
            goal: 'Menyebut dua benda dengan daftar yang lengkap memakai と.',
            situation: 'Kamu memberi tahu isi bekalmu. Kamu dapat mengatakannya dengan:',
            meaning: 'Partikel と menghubungkan dua atau lebih kata benda yang disebut sebagai satu daftar. Pada daftar benda belanja, nama-nama yang dihubungkan dengan と adalah unsur yang ingin disebutkan secara eksplisit. Berbeda dari や yang memberi contoh sebagian anggota kelompok, と lazim digunakan ketika daftar yang diutarakan dianggap mencakup benda-benda yang relevan dalam konteks.',
            meaningSpotlight: {
                heading: 'Menyebut dua benda dengan daftar yang lengkap memakai と',
                interpretation: 'Dalam kalimat ini, yang tersedia adalah roti dan susu. と menghubungkan kedua nama benda itu menjadi satu kelompok, lalu あります menyatakan ketersediaannya. Pembicara tidak sedang mengatakan “roti atau susu”; keduanya termasuk dalam informasi yang diberikan.'
            },
            formation: {
                steps: [
                    {
                        from: '本[ほん]・ノート',
                        to: '本[ほん]とノート',
                        note: 'Letakkan と di antara dua atau lebih kata benda yang didaftarkan.'
                    }
                ],
                rows: [
                    {
                        base: '本[ほん]・ノート',
                        formed: '本[ほん]とノート',
                        note: '本とノート adalah satu daftar dua jenis benda.'
                    },
                    {
                        base: '父[ちち]・母[はは]',
                        formed: '父[ちち]と母[はは]',
                        note: '父と母 menggabungkan dua anggota keluarga yang sama-sama disebut.'
                    }
                ],
                note: 'Letakkan と di antara kata benda: N1とN2. Jika daftar memuat tiga benda, ulangi penghubung: N1とN2とN3. Jangan menempelkan と langsung ke あります tanpa unsur nominal berikutnya.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu memberi tahu isi bekalmu.',
                    ja: 'パンと牛乳[ぎゅうにゅう]があります。',
                    translation: 'Ada roti dan susu.',
                    note: 'パンと牛乳 adalah satu daftar benda yang tersedia.'
                },
                {
                    kind: 'dialogue',
                    context: 'Percakapan singkat yang memakai pola dalam interaksi.',
                    ja: 'A：何[なに]を買[か]いますか。\nB：卵[たまご]と牛乳[ぎゅうにゅう]を買[か]います。',
                    translation: 'A: Beli apa? B: Telur dan susu.',
                    note: 'を menandai gabungan 卵と牛乳 sebagai barang yang akan dibeli.'
                },
                {
                    kind: 'reading',
                    context: 'Cuplikan pendek untuk melihat pola dalam beberapa kalimat.',
                    ja: '今日[きょう]はパンと果物[くだもの]を食[た]べます。水[みず]も飲[の]みます。',
                    translation: 'Hari ini saya makan roti dan buah. Saya juga minum air.',
                    note: 'パンと果物 adalah daftar makanan; 水も menambahkan minuman di kalimat berikutnya.'
                }
            ],
            usage: {
                when: 'Menyebut dua benda dengan daftar yang lengkap memakai と.',
                nuance: 'Untuk memberi contoh beberapa dari banyak unsur, gunakan や.'
            },
            mistakes: [
                {
                    wrong: 'パンとがあります。',
                    right: 'パンと牛乳[ぎゅうにゅう]があります。',
                    reason: 'と harus menghubungkan dua unsur nominal, bukan langsung diikuti あります tanpa kata benda kedua.'
                }
            ],
            contrast: {
                title: 'Perbedaan fungsi dalam konteks',
                left: {
                    ja: 'パンと牛乳[ぎゅうにゅう]があります。',
                    translation: 'Ada roti dan susu.',
                    note: 'Kedua unsur ditampilkan sebagai daftar yang ingin disebut lengkap.'
                },
                right: {
                    ja: 'パンや牛乳[ぎゅうにゅう]があります。',
                    translation: 'Ada roti, susu, dan sebagainya.',
                    note: 'や memberi kesan kedua benda hanya contoh di antara hal lain.'
                },
                takeaway: 'と menyebut unsur daftar, や memberi kesan daftar contoh yang terbuka.'
            },
            summary: [
                'Menyebut dua benda dengan daftar yang lengkap memakai と.',
                'Hubungkan setiap unsur daftar kata benda dengan と.',
                'と menyebut unsur daftar, や memberi kesan daftar contoh yang terbuka.'
            ],
            production: {
                prompt: 'Sebutkan dua bahan makanan yang tersedia di rumah sebagai satu daftar.',
                sample: 'パンと牛乳[ぎゅうにゅう]があります。',
                translation: 'Ada roti dan susu.',
                note: 'Gunakan susunan yang ditunjukkan pada bagian pembentukan; sesuaikan kata atau situasinya tanpa mengubah fungsi pola.'
            }
        },
        questionFeedback: [
            [
                "か berarti “atau”, sedangkan kedua barang ini sama-sama dipesan.",
                "に tidak menghubungkan dua barang dalam daftar ini; gunakan と.",
                "Tepat. と menghubungkan roti dan salad yang sama-sama diminta.",
                "を menandai objek, bukan penghubung kedua barang; gunakan と."
            ],
            [
                "Tepat. と menyebut ikan dan sayur sebagai makanan yang sama-sama dimakan.",
                "か berarti ikan atau sayur, bukan keduanya.",
                "Kalimat ini berupa pertanyaan dan tidak menyajikan daftar 魚と野菜 yang diminta.",
                "に tidak menjadi penghubung “dan” antara ikan dan sayur."
            ],
            [
                "と menghubungkan unsur daftar; setelah seluruh daftar, gunakan をください.",
                "に tidak menandai barang pesanan; gunakan を.",
                "で tidak menandai objek permintaan barang; gunakan を.",
                "Tepat. Seluruh daftar コーヒーとケーキ diikuti をください."
            ]
        ]
    },
    G051: {
        teaching: {
            goal: 'Menyatakan pilihan “atau” di antara alternatif dengan か.',
            situation: 'Kamu belum memutuskan mau kopi atau teh. Kamu dapat mengatakannya dengan:',
            meaning: 'Partikel か di antara dua kata benda berarti “atau”: pembicara menyebut alternatif, bukan daftar dua hal yang dilakukan atau dipilih sekaligus. Bentuk N1かN2 dapat menjadi satu frasa objek atau keterangan waktu. Berbeda dari か di akhir kalimat, fungsi ini tidak otomatis mengubah seluruh kalimat menjadi pertanyaan.',
            meaningSpotlight: {
                heading: 'Menyatakan pilihan “atau” di antara alternatif dengan か',
                interpretation: 'Pada kalimat ini, pembicara akan minum kopi atau teh. か menghubungkan dua minuman sebagai alternatif, sedangkan を menandai seluruh kelompok pilihan itu sebagai objek 飲みます. Kalimat tidak menyatakan bahwa kedua minuman pasti diminum.'
            },
            formation: {
                steps: [
                    {
                        from: 'パン・ご飯[はん]',
                        to: 'パンかご飯[はん]',
                        note: 'Letakkan か di antara kata benda atau alternatif yang dipilih.'
                    }
                ],
                rows: [
                    {
                        base: 'パン・ご飯[はん]',
                        formed: 'パンかご飯[はん]',
                        note: 'パンかご飯 menawarkan dua alternatif makanan.'
                    },
                    {
                        base: '今日[きょう]・明日[あした]',
                        formed: '今日[きょう]か明日[あした]',
                        note: '今日か明日 menawarkan pilihan hari, bukan dua hari sekaligus.'
                    }
                ],
                note: 'Hubungkan alternatif dengan か: コーヒーかお茶. Jika keduanya merupakan objek satu kegiatan, を cukup diletakkan setelah alternatif terakhir: コーヒーかお茶を飲みます.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu belum memutuskan mau kopi atau teh.',
                    ja: 'コーヒーかお茶[ちゃ]を飲[の]みます。',
                    translation: 'Saya minum kopi atau teh.',
                    note: 'Dua minuman ditawarkan sebagai alternatif; を berlaku setelah pilihan selesai disebut.'
                },
                {
                    kind: 'dialogue',
                    context: 'Percakapan singkat yang memakai pola dalam interaksi.',
                    ja: 'A：コーヒーかお茶[ちゃ]、どちらがいいですか。\nB：お茶[ちゃ]です。',
                    translation: 'A: Kopi atau teh, pilih yang mana? B: Teh.',
                    note: 'どちら meminta lawan bicara memilih salah satu dari dua pilihan.'
                },
                {
                    kind: 'reading',
                    context: 'Cuplikan pendek untuk melihat pola dalam beberapa kalimat.',
                    ja: '昼[ひる]ご飯[はん]はカレーかラーメンです。まだ決[き]めていません。',
                    translation: 'Makan siang kari atau ramen. Saya belum memutuskan.',
                    note: 'カレーかラーメン masih berupa alternatif; pembicara belum mengambil keputusan.'
                }
            ],
            usage: {
                when: 'Menyatakan pilihan “atau” di antara alternatif dengan か.',
                nuance: 'Fungsi ini berbeda dari か di akhir kalimat yang membentuk pertanyaan.'
            },
            mistakes: [
                {
                    wrong: 'コーヒーとお茶[ちゃ]を飲[の]みます。',
                    right: 'コーヒーかお茶[ちゃ]を飲[の]みます。',
                    reason: 'と menyatakan kedua benda bersama, bukan salah satunya sebagai alternatif.'
                }
            ],
            contrast: {
                title: 'Perbedaan fungsi dalam konteks',
                left: {
                    ja: 'コーヒーかお茶[ちゃ]を飲[の]みます。',
                    translation: 'Saya minum kopi atau teh.',
                    note: 'か mengajukan salah satu dari dua alternatif minuman.'
                },
                right: {
                    ja: 'コーヒーを飲[の]みますか。',
                    translation: 'Apakah Anda minum kopi?',
                    note: 'か pada akhir 飲みますか menanyakan apakah lawan bicara minum kopi; bukan penghubung dua pilihan.'
                },
                takeaway: 'か di tengah menghubungkan pilihan; か di akhir meminta jawaban pertanyaan.'
            },
            summary: [
                'Menyatakan pilihan “atau” di antara alternatif dengan か.',
                'Letakkan か di antara pilihan kata benda; gunakan を setelah seluruh frasa objek bila diperlukan.',
                'か di tengah menghubungkan pilihan; か di akhir meminta jawaban pertanyaan.'
            ],
            production: {
                prompt: 'Kamu belum memutuskan antara kopi dan teh. Nyatakan dua alternatif minuman itu.',
                sample: 'コーヒーかお茶[ちゃ]を飲[の]みます。',
                translation: 'Saya minum kopi atau teh.',
                note: 'Gunakan susunan yang ditunjukkan pada bagian pembentukan; sesuaikan kata atau situasinya tanpa mengubah fungsi pola.'
            }
        },
        questionFeedback: [
            [
                "と menyatakan teh dan jus sama-sama diminum, bukan salah satu.",
                "で tidak menghubungkan alternatif; gunakan か.",
                "を menandai objek, bukan pilihan antara dua minuman.",
                "Tepat. か menyatakan teh atau jus sebagai alternatif."
            ],
            [
                "と berarti roti dan kari, sedangkan yang diminta adalah “atau”.",
                "Tepat. パンかカレー berarti roti atau kari.",
                "に tidak menyatakan alternatif roti atau kari.",
                "パンがカレーです berarti roti adalah kari, bukan memilih makanan."
            ],
            [
                "Tepat. か menghubungkan sup atau salad sebagai pilihan satu lauk.",
                "と meminta kedua lauk bersama, sedangkan paket hanya menyediakan satu.",
                "は menandai topik dan tidak menghubungkan alternatif.",
                "も berarti “juga” dan tidak membentuk pilihan satu lauk di sini."
            ]
        ]
    },
    G052: {
        teaching: {
            goal: 'Meminta persetujuan atau berbagi kesan dengan ね.',
            situation: 'Kamu dan teman merasakan cuaca yang sama-sama dingin. Kamu dapat mengatakannya dengan:',
            meaning: 'Partikel akhir ね dipakai ketika pembicara ingin membagikan kesan atau mencari keselarasan dengan lawan bicara. Maknanya bisa mendekati “ya” atau “kan”, tetapi tidak selalu perlu diterjemahkan secara harfiah. Dalam obrolan, ね membuat pernyataan seperti komentar bersama, bukan sekadar laporan satu arah.',
            meaningSpotlight: {
                heading: 'Meminta persetujuan atau berbagi kesan dengan ね',
                interpretation: 'Pada kalimat ini, pembicara merasa hari ini dingin dan mengajak lawan bicara berbagi kesan tersebut. 寒いです menyatakan keadaan cuaca, sedangkan ね memberi nuansa “dingin, ya”. Pembicara mengira lawan bicara mungkin merasakan hal yang sama.'
            },
            formation: {
                steps: [
                    {
                        from: 'いいです',
                        to: 'いいですね。',
                        note: 'Tambahkan ね pada akhir kalimat yang ingin dibagikan sebagai kesan bersama.'
                    }
                ],
                rows: [
                    {
                        base: 'いいです',
                        formed: 'いいですね。',
                        note: 'ね mengajak kesan “bagus” dibagikan bersama.'
                    },
                    {
                        base: '楽[たの]しいです',
                        formed: '楽[たの]しいですね。',
                        note: '楽しいですね memberi ruang bagi lawan bicara untuk menyetujui kesan.'
                    }
                ],
                note: 'Tambahkan ね setelah akhir pernyataan sopan: 寒いです → 寒いですね. ね tidak mengubah konjugasi kata sifat dan tidak menggantikan か untuk pertanyaan faktual.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu dan teman merasakan cuaca yang sama-sama dingin.',
                    ja: '今日[きょう]は寒[さむ]いですね。',
                    translation: 'Hari ini dingin, ya.',
                    note: 'ね mengajak lawan bicara ikut merasakan kesan tentang cuaca.'
                },
                {
                    kind: 'dialogue',
                    context: 'Percakapan singkat yang memakai pola dalam interaksi.',
                    ja: 'A：このケーキはおいしいですね。\nB：本当[ほんとう]ですね。',
                    translation: 'A: Kue ini enak, ya. B: Benar, ya.',
                    note: '本当ですね memperlihatkan bahwa B menyetujui kesan A.'
                },
                {
                    kind: 'reading',
                    context: 'Cuplikan pendek untuk melihat pola dalam beberapa kalimat.',
                    ja: '山[やま]がきれいですね。写真[しゃしん]を撮[と]りましょう。',
                    translation: 'Gunungnya indah, ya. Ayo foto.',
                    note: 'Komentar tentang pemandangan dibagikan sebelum mengusulkan mengambil foto.'
                }
            ],
            usage: {
                when: 'Meminta persetujuan atau berbagi kesan dengan ね.',
                nuance: 'Tidak harus diterjemahkan persis sebagai “ya”.'
            },
            mistakes: [
                {
                    wrong: '今日[きょう]は寒[さむ]いですかね。',
                    right: '今日[きょう]は寒[さむ]いですね。',
                    reason: 'ですかね mungkin dipakai dalam konteks lain, tetapi bukan bentuk sederhana untuk berbagi kesan yang sudah dirasakan; gunakan ですね.'
                }
            ],
            contrast: {
                title: 'Perbedaan fungsi dalam konteks',
                left: {
                    ja: '今日[きょう]は寒[さむ]いですね。',
                    translation: 'Hari ini dingin, ya.',
                    note: 'ね mengajak orang berbagi penilaian bahwa hari ini dingin.'
                },
                right: {
                    ja: '今日[きょう]は寒[さむ]いですよ。',
                    translation: 'Hari ini dingin, lho.',
                    note: 'よ dipakai ketika pembicara justru hendak menginformasikan sesuatu.'
                },
                takeaway: 'ね mencari keselarasan; よ menonjolkan informasi yang diberikan pembicara.'
            },
            summary: [
                'Meminta persetujuan atau berbagi kesan dengan ね.',
                'Tambahkan ね pada akhir pernyataan ketika mengajak berbagi kesan.',
                'ね mencari keselarasan; よ menonjolkan informasi yang diberikan pembicara.'
            ],
            production: {
                prompt: 'Saat bersama teman, komentari cuaca yang dingin sambil mengajak dia berbagi kesan.',
                sample: '今日[きょう]は寒[さむ]いですね。',
                translation: 'Hari ini dingin, ya.',
                note: 'Gunakan susunan yang ditunjukkan pada bagian pembentukan; sesuaikan kata atau situasinya tanpa mengubah fungsi pola.'
            }
        },
        questionFeedback: [
            [
                "を menandai objek dan tidak mengajak persetujuan setelah おいしいです.",
                "に bukan partikel akhir untuk berbagi kesan; gunakan ね.",
                "Tepat. おいしいですね mengajak teman menyetujui rasa sup.",
                "が tidak berfungsi sebagai ajakan sepakat dalam akhir kalimat ini."
            ],
            [
                "Tepat. ですね mengundang persetujuan atas rasa kue yang sama-sama dimakan.",
                "を tidak menandai objek bagi おいしい; gunakan は dan akhir ですね.",
                "を tidak menggantikan ですね sebagai akhir penilaian sopan.",
                "に tidak menandai kue sebagai topik penilaian ini; gunakan は."
            ],
            [
                "と tidak melengkapi ungkapan berbagi kesan ini; gunakan ね.",
                "Tepat. にぎやかですね berbagi kesan ramai yang sama-sama terlihat.",
                "で tidak mengajak lawan bicara sepakat setelah です.",
                "を bukan partikel akhir untuk berbagi kesan."
            ]
        ]
    },
    G053: {
        teaching: {
            goal: 'Memberi informasi baru atau penegasan dengan よ.',
            situation: 'Teman tidak tahu bahwa perpustakaan sudah tutup. Kamu dapat mengatakannya dengan:',
            meaning: 'Partikel akhir よ menandai informasi yang ingin disampaikan atau ditegaskan kepada lawan bicara. Sering kali pembicara merasa informasi itu belum diketahui atau penting untuk keputusan berikutnya. Dibandingkan ね yang mencari kesan bersama, よ lebih berorientasi pada pemberitahuan; kekuatan nadanya tetap bergantung pada situasi dan cara mengucapkannya.',
            meaningSpotlight: {
                heading: 'Memberi informasi baru atau penegasan dengan よ',
                interpretation: 'Pada kalimat ini, pembicara memberi tahu bahwa perpustakaan tutup hari ini. Tambahan よ menonjolkan informasi yang mungkin belum diketahui temannya, misalnya agar ia tidak datang sia-sia. Tanpa よ, kalimat tetap benar tetapi terdengar lebih netral.'
            },
            formation: {
                steps: [
                    {
                        from: '便利[べんり]です',
                        to: '便利[べんり]ですよ。',
                        note: 'Tambahkan よ di akhir kalimat untuk menyampaikan atau menegaskan informasi.'
                    }
                ],
                rows: [
                    {
                        base: '便利[べんり]です',
                        formed: '便利[べんり]ですよ。',
                        note: '便利ですよ menyampaikan penilaian sebagai informasi bagi pendengar.'
                    },
                    {
                        base: '安[やす]いです',
                        formed: '安[やす]いですよ。',
                        note: '安いですよ memberi kabar bahwa harganya murah.'
                    }
                ],
                note: 'Letakkan よ sesudah predikat sopan: 休みです → 休みですよ. Gunakan ketika ada informasi yang perlu disampaikan, bukan sebagai akhiran wajib pada setiap kalimat.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Teman tidak tahu bahwa perpustakaan sudah tutup.',
                    ja: '図書館[としょかん]は今日[きょう]休[やす]みですよ。',
                    translation: 'Perpustakaan hari ini tutup, lho.',
                    note: 'よ memberi nilai informasi baru: perpustakaan tidak buka hari ini.'
                },
                {
                    kind: 'dialogue',
                    context: 'Percakapan singkat yang memakai pola dalam interaksi.',
                    ja: 'A：この店[みせ]、高[たか]いですか。\nB：いいえ、安[やす]いですよ。',
                    translation: 'A: Toko ini mahal? B: Tidak, murah, lho.',
                    note: 'B memperbaiki dugaan “mahal” dan menegaskan bahwa tokonya murah.'
                },
                {
                    kind: 'reading',
                    context: 'Cuplikan pendek untuk melihat pola dalam beberapa kalimat.',
                    ja: 'この道[みち]は近[ちか]いですよ。駅[えき]まで五分[ごふん]です。',
                    translation: 'Jalan ini dekat, lho. Ke stasiun lima menit.',
                    note: 'よ menggarisbawahi petunjuk jalan yang berguna bagi orang yang sedang menuju stasiun.'
                }
            ],
            usage: {
                when: 'Memberi informasi baru atau penegasan dengan よ.',
                nuance: 'Nada bisa terasa ramah atau kuat tergantung situasi.'
            },
            mistakes: [
                {
                    wrong: '休[やす]みですよね。',
                    right: '図書館[としょかん]は今日[きょう]休[やす]みですよ。',
                    reason: 'よね meminta konfirmasi bersama; jika memberi tahu informasi baru, よ saja lebih tepat.'
                }
            ],
            contrast: {
                title: 'Perbedaan fungsi dalam konteks',
                left: {
                    ja: '図書館[としょかん]は今日[きょう]休[やす]みですよ。',
                    translation: 'Perpustakaan hari ini tutup, lho.',
                    note: 'よ menegaskan informasi baru tentang perpustakaan.'
                },
                right: {
                    ja: '図書館[としょかん]は今日[きょう]休[やす]みですね。',
                    translation: 'Perpustakaan hari ini tutup, ya.',
                    note: 'ね mengandaikan keadaan perpustakaan juga dirasakan atau diketahui pendengar.'
                },
                takeaway: 'よ menyampaikan informasi; ね mengajak persetujuan bersama.'
            },
            summary: [
                'Memberi informasi baru atau penegasan dengan よ.',
                'Tambahkan よ setelah predikat untuk menyampaikan atau menegaskan informasi.',
                'よ menyampaikan informasi; ね mengajak persetujuan bersama.'
            ],
            production: {
                prompt: 'Teman hendak pergi ke perpustakaan, tetapi kamu tahu perpustakaan tutup. Beri tahu dia.',
                sample: '図書館[としょかん]は今日[きょう]休[やす]みですよ。',
                translation: 'Perpustakaan hari ini tutup, lho.',
                note: 'Gunakan susunan yang ditunjukkan pada bagian pembentukan; sesuaikan kata atau situasinya tanpa mengubah fungsi pola.'
            }
        },
        questionFeedback: [
            [
                "を menandai objek, bukan pemberitahuan setelah です.",
                "Tepat. よ menyampaikan informasi bahwa kari itu pedas.",
                "に tidak berfungsi sebagai penegasan informasi di akhir kalimat ini.",
                "が tidak melengkapi pemberitahuan ini; gunakan よ."
            ],
            [
                "ですを bukan predikat keberadaan; gunakan ここにお茶がありますよ.",
                "ありますに bukan akhir pemberitahuan; tambahkan よ setelah あります.",
                "Tepat. ここにお茶がありますよ memberi tahu bahwa ada teh di sini.",
                "Lokasi keberadaan ditandai に, bukan を; akhir よ menyampaikan informasinya."
            ],
            [
                "を tidak ditambahkan setelah あります untuk memberi tahu; gunakan よ.",
                "水 adalah topik keberadaan dan ditandai は, bukan objek dengan を.",
                "よ ditempatkan setelah predikat あります, bukan di dalamnya.",
                "Tepat. 水はここにありますよ memberi tahu letak air."
            ]
        ]
    },
    G054: {
        teaching: {
            goal: 'Menanyakan harga dengan いくら.',
            situation: 'Kamu melihat tas di toko dan ingin tahu harganya. Kamu dapat mengatakannya dengan:',
            meaning: 'いくら adalah kata tanya untuk harga atau nilai uang. Ketika menunjuk satu barang di toko, susun barang sebagai topik lalu tanyakan いくらですか. Jawaban biasanya memakai angka dan 円; pertanyaan ini meminta nominal, bukan jumlah barang yang akan dibeli atau waktu pembelian.',
            meaningSpotlight: {
                heading: 'Menanyakan harga dengan いくら',
                interpretation: 'Pada kalimat ini, pembicara menunjuk tas tertentu dengan このかばん. Partikel は menjadikan tas itu topik, dan いくらですか meminta harga tas tersebut. Penjual dapat menjawab dengan nominal, misalnya 三千円[さんぜんえん]です.'
            },
            formation: {
                steps: [
                    {
                        from: 'これ',
                        to: 'これはいくらですか。',
                        note: 'Letakkan いくら pada posisi pertanyaan harga, lazim dengan ですか.'
                    }
                ],
                rows: [
                    {
                        base: 'これ',
                        formed: 'これはいくらですか。',
                        note: 'これ dapat menjadi topik tanpa menyebut nama barang.'
                    },
                    {
                        base: 'その本[ほん]',
                        formed: 'その本[ほん]はいくらですか。',
                        note: 'その本 menunjuk buku dekat lawan bicara sebelum menanyakan harganya.'
                    }
                ],
                note: 'Pola dasar: nama barang + は + いくらですか. Gunakan これ bila tidak perlu menyebut nama barang; gunakan この + nama benda bila ingin menyebut jenisnya.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu melihat tas di toko dan ingin tahu harganya.',
                    ja: 'このかばんはいくらですか。',
                    translation: 'Tas ini berapa harganya?',
                    note: 'このかばん membuat tas tertentu menjadi topik pertanyaan harga.'
                },
                {
                    kind: 'dialogue',
                    context: 'Percakapan singkat yang memakai pola dalam interaksi.',
                    ja: 'A：この靴[くつ]はいくらですか。\nB：三千円[さんぜんえん]です。',
                    translation: 'A: Sepatu ini berapa? B: Tiga ribu yen.',
                    note: 'Jawaban 三千円です memberikan nominal yang diminta oleh いくら.'
                },
                {
                    kind: 'reading',
                    context: 'Cuplikan pendek untuk melihat pola dalam beberapa kalimat.',
                    ja: 'このシャツは二千円[にせんえん]です。あのシャツはいくらですか。',
                    translation: 'Kemeja ini dua ribu yen. Kemeja yang di sana berapa?',
                    note: 'Kalimat pertama menyebut harga pasti; kalimat kedua menanyakan harga barang lain.'
                }
            ],
            usage: {
                when: 'Menanyakan harga dengan いくら.',
                nuance: 'Dengan は dan ですか, kamu dapat menanyakan harga barang tertentu secara sopan.'
            },
            mistakes: [
                {
                    wrong: 'このかばんは何時[なんじ]ですか。',
                    right: 'このかばんはいくらですか。',
                    reason: '何時 menanyakan waktu, bukan harga; gunakan いくら.'
                }
            ],
            contrast: {
                title: 'Perbedaan fungsi dalam konteks',
                left: {
                    ja: 'このかばんはいくらですか。',
                    translation: 'Tas ini berapa harganya?',
                    note: 'いくら meminta nominal harga tas yang ditunjuk.'
                },
                right: {
                    ja: 'このかばんは千円[せんえん]です。',
                    translation: 'Tas ini harganya seribu yen.',
                    note: 'Angka disertai 円 memberikan harga yang ditanyakan.'
                },
                takeaway: 'いくら meminta harga, angka＋円 menyatakan harga.'
            },
            summary: [
                'Menanyakan harga dengan いくら.',
                'Susun barang + は + いくらですか untuk menanyakan harga.',
                'いくら meminta harga, angka＋円 menyatakan harga.'
            ],
            production: {
                prompt: 'Di toko, tanyakan harga tas yang sedang kamu tunjuk.',
                sample: 'このかばんはいくらですか。',
                translation: 'Tas ini berapa harganya?',
                note: 'Gunakan susunan yang ditunjukkan pada bagian pembentukan; sesuaikan kata atau situasinya tanpa mengubah fungsi pola.'
            }
        },
        questionFeedback: [
            [
                "どこ menanyakan tempat, bukan harga sepatu.",
                "だれ menanyakan orang, bukan harga.",
                "Tepat. いくら menanyakan harga sepatu.",
                "いつ menanyakan waktu, bukan jumlah uang."
            ],
            [
                "Tepat. 二千円 menyatakan harga dua ribu yen.",
                "二枚 menyatakan jumlah dua kemeja, bukan harganya.",
                "あした berarti besok dan menjawab pertanyaan waktu.",
                "店員 berarti pegawai toko, bukan harga kemeja."
            ],
            [
                "いくら bukan verba yang memakai ます; gunakan いくらですか.",
                "Tidak perlu に antara いくら dan ですか.",
                "を tidak diletakkan antara いくら dan ですか.",
                "Tepat. これはいくらですか menanyakan harga barang ini."
            ]
        ]
    },
    G055: {
        teaching: {
            goal: 'Meminta jumlah benda umum dengan pencacah 〜つ.',
            situation: 'Kamu ingin membeli satu kue di toko. Kamu dapat mengatakannya dengan:',
            meaning: 'Pencacah 〜つ membantu menghitung benda umum tanpa menekankan pencacah khusus seperti 枚 atau 本. Bentuk hitungannya memiliki bacaan khas: 一[ひと]つ, 二[ふた]つ, 三[みっ]つ dan seterusnya sampai 九[ここの]つ. Dalam permintaan membeli, letakkan jumlah sesudah barang agar penjual tahu berapa satuan yang diinginkan.',
            meaningSpotlight: {
                heading: 'Meminta jumlah benda umum dengan pencacah 〜つ',
                interpretation: 'Pada kalimat ini, pembicara meminta satu kue yang ditunjuk. 一つ menyebut jumlah satu buah, sementara このケーキ menunjukkan jenis atau kue mana yang dimaksud. ください meminta agar barang itu diberikan, bukan menyatakan bahwa kue sudah dimiliki.'
            },
            formation: {
                steps: [
                    {
                        from: '一[いち]',
                        to: '一[ひと]つ',
                        note: 'Letakkan bentuk angka khusus＋つ setelah atau bersama benda yang dihitung.'
                    }
                ],
                rows: [
                    {
                        base: '一[いち]',
                        formed: '一[ひと]つ',
                        note: 'Satu satuan dibaca ひとつ, bukan いちつ.'
                    },
                    {
                        base: '二[に]',
                        formed: '二[ふた]つ',
                        note: 'Dua satuan dibaca ふたつ, bukan にっつ.'
                    }
                ],
                note: 'Gunakan bilangan dengan bacaan pencacah つ: 一[ひと]つ, 二[ふた]つ, 三[みっ]つ. Sepuluh dalam sistem hitungan ini adalah 十[とお], tanpa つ; 十個[じゅっこ] juga dapat dipakai untuk benda yang sesuai dengan pencacah 個.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu ingin membeli satu kue di toko.',
                    ja: 'このケーキを一[ひと]つください。',
                    translation: 'Tolong satu kue ini.',
                    note: '一つ dibaca ひとつ dan menunjukkan satu kue yang diminta.'
                },
                {
                    kind: 'dialogue',
                    context: 'Percakapan singkat yang memakai pola dalam interaksi.',
                    ja: 'A：いくつですか。\nB：三[みっ]つください。',
                    translation: 'A: Berapa buah? B: Tolong tiga.',
                    note: 'Pertanyaan いくつ meminta jumlah, lalu B menyebut tiga unit dengan 三つ.'
                },
                {
                    kind: 'reading',
                    context: 'Cuplikan pendek untuk melihat pola dalam beberapa kalimat.',
                    ja: 'りんごを二[ふた]つ買[か]います。みかんを一[ひと]つ買[か]います。',
                    translation: 'Saya membeli dua apel. Saya membeli satu jeruk.',
                    note: 'Dua buah apel dan satu jeruk dihitung dengan bentuk つ yang berbeda.'
                }
            ],
            usage: {
                when: 'Meminta jumlah benda umum dengan pencacah 〜つ.',
                nuance: 'Bentuk seperti 一[ひと]つ, 二[ふた]つ, 三[みっ]つ perlu dipelajari dengan bacaannya.'
            },
            mistakes: [
                {
                    wrong: '一[いち]つください。',
                    right: 'このケーキを一[ひと]つください。',
                    reason: 'Bacaan untuk satu buah adalah ひとつ, bukan いちつ.'
                }
            ],
            contrast: {
                title: 'Perbedaan fungsi dalam konteks',
                left: {
                    ja: 'このケーキを一[ひと]つください。',
                    translation: 'Tolong satu kue ini.',
                    note: '一つ adalah satu unit kue dengan pencacah umum.'
                },
                right: {
                    ja: '紙[かみ]を一枚[いちまい]ください。',
                    translation: 'Tolong satu lembar kertas.',
                    note: '枚 menghitung lembaran kertas; bendanya berbeda dari kue yang dihitung dengan つ.'
                },
                takeaway: '〜つ adalah pencacah umum; 枚 khusus benda tipis/datar.'
            },
            summary: [
                'Meminta jumlah benda umum dengan pencacah 〜つ.',
                'Gunakan 一[ひと]つ・二[ふた]つ・三[みっ]つ sebagai pencacah umum.',
                '〜つ adalah pencacah umum; 枚 khusus benda tipis/datar.'
            ],
            production: {
                prompt: 'Mintalah satu kue dengan pencacah umum 〜つ.',
                sample: 'このケーキを一[ひと]つください。',
                translation: 'Tolong satu kue ini.',
                note: 'Gunakan susunan yang ditunjukkan pada bagian pembentukan; sesuaikan kata atau situasinya tanpa mengubah fungsi pola.'
            }
        },
        questionFeedback: [
            [
                "ひとつ berarti satu benda, bukan dua.",
                "みっつ berarti tiga benda, bukan dua.",
                "よっつ berarti empat benda, bukan dua.",
                "Tepat. ふたつ berarti dua benda, sehingga sesuai untuk dua apel."
            ],
            [
                "Tepat. 一つ dibaca ひとつ dan berarti satu benda.",
                "Dua benda disebut 二つ, dibaca ふたつ; stem menyebut 一つ.",
                "Tiga benda disebut 三つ, dibaca みっつ, bukan 一つ.",
                "Empat benda disebut 四つ, dibaca よっつ, bukan 一つ."
            ],
            [
                "一つ berarti satu kue; yang diminta tiga.",
                "Tepat. 三つ dibaca みっつ dan menyatakan tiga kue.",
                "二つ berarti dua kue, bukan tiga.",
                "四つ berarti empat kue, bukan tiga."
            ]
        ]
    },
    G056: {
        teaching: {
            goal: 'Menghitung benda datar atau tipis memakai 枚.',
            situation: 'Kamu meminta tiga lembar tiket masuk. Kamu dapat mengatakannya dengan:',
            meaning: '枚[まい] menghitung benda yang relatif pipih atau berupa lembar, seperti tiket, foto, kertas, dan pakaian tertentu. Pencacah ini ditempatkan setelah angka, misalnya 三枚[さんまい]. Memilih pencacah yang sesuai membantu lawan bicara memahami jenis satuan yang dihitung.',
            meaningSpotlight: {
                heading: 'Menghitung benda datar atau tipis memakai 枚',
                interpretation: 'Dalam kalimat ini, benda yang diminta adalah tiket dan jumlahnya tiga lembar. 三枚 menunjukkan tiga tiket, bukan tiga batang atau tiga kotak. Partikel を tetap menandai tiket sebagai barang yang diminta.'
            },
            formation: {
                steps: [
                    {
                        from: '紙[かみ]・二[に]',
                        to: '紙[かみ]を二枚[にまい]',
                        note: 'Letakkan bilangan＋枚 setelah benda datar yang dihitung.'
                    }
                ],
                rows: [
                    {
                        base: '紙[かみ]・二[に]',
                        formed: '紙[かみ]を二枚[にまい]',
                        note: '二枚 dibaca にまい untuk dua lembar.'
                    },
                    {
                        base: '写真[しゃしん]・一[いち]',
                        formed: '写真[しゃしん]を一枚[いちまい]',
                        note: '一枚 dibaca いちまい untuk satu foto.'
                    }
                ],
                note: 'Bentuk hitungannya relatif teratur: 一枚[いちまい], 二枚[にまい], 三枚[さんまい]. Susun barang + を + angka枚 + ください untuk permintaan pembelian.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu meminta tiga lembar tiket masuk.',
                    ja: 'チケットを三枚[さんまい]ください。',
                    translation: 'Tolong tiga lembar tiket.',
                    note: '三枚 dihitung sebagai tiga lembar tiket, bukan benda panjang.'
                },
                {
                    kind: 'dialogue',
                    context: 'Percakapan singkat yang memakai pola dalam interaksi.',
                    ja: 'A：切符[きっぷ]は何枚[なんまい]ですか。\nB：二枚[にまい]です。',
                    translation: 'A: Berapa lembar tiket? B: Dua lembar.',
                    note: '何枚 menanyakan jumlah benda pipih yang ditandai pencacah 枚.'
                },
                {
                    kind: 'reading',
                    context: 'Cuplikan pendek untuk melihat pola dalam beberapa kalimat.',
                    ja: '写真[しゃしん]を五枚[ごまい]撮[と]りました。一枚[いちまい]を友達[ともだち]にあげます。',
                    translation: 'Saya mengambil lima foto. Satu saya berikan kepada teman.',
                    note: '五枚 adalah jumlah foto yang diambil, sedangkan 一枚 jumlah yang diberikan kepada teman.'
                }
            ],
            usage: {
                when: 'Menghitung benda datar atau tipis memakai 枚.',
                nuance: 'Jumlah diletakkan sebelum 枚.'
            },
            mistakes: [
                {
                    wrong: 'チケットを三本[さんぼん]ください。',
                    right: 'チケットを三枚[さんまい]ください。',
                    reason: '本 adalah pencacah benda panjang, bukan tiket tipis.'
                }
            ],
            contrast: {
                title: 'Perbedaan fungsi dalam konteks',
                left: {
                    ja: 'チケットを三枚[さんまい]ください。',
                    translation: 'Tolong tiga lembar tiket.',
                    note: 'Tiket adalah benda tipis yang cocok dihitung dengan 枚.'
                },
                right: {
                    ja: 'ペンを三本[さんぼん]ください。',
                    translation: 'Tolong tiga batang pena.',
                    note: '本 dipakai untuk benda panjang, bukan lembaran tiket.'
                },
                takeaway: '枚 menghitung benda datar; 本 menghitung benda panjang.'
            },
            summary: [
                'Menghitung benda datar atau tipis memakai 枚.',
                'Pakai angka + 枚[まい] untuk benda tipis atau berupa lembar.',
                '枚 menghitung benda datar; 本 menghitung benda panjang.'
            ],
            production: {
                prompt: 'Mintalah tiga lembar tiket dengan pencacah yang tepat.',
                sample: 'チケットを三枚[さんまい]ください。',
                translation: 'Tolong tiga lembar tiket.',
                note: 'Gunakan susunan yang ditunjukkan pada bagian pembentukan; sesuaikan kata atau situasinya tanpa mengubah fungsi pola.'
            }
        },
        questionFeedback: [
            [
                "本 menghitung benda panjang; lembar kertas memakai 枚.",
                "Tepat. 三枚 menghitung tiga lembar kertas.",
                "人 menghitung orang, bukan lembar kertas.",
                "時 menandai jam, bukan jumlah lembar."
            ],
            [
                "本 adalah penghitung benda panjang; kemeja memakai 枚.",
                "二人 menghitung dua orang, bukan dua kemeja.",
                "Tepat. 二枚 menyatakan dua kemeja.",
                "一枚 menyatakan satu kemeja, bukan dua."
            ],
            [
                "Tepat. 一枚 berarti satu lembar dan dibaca いちまい.",
                "にまい adalah bacaan 二枚, yaitu dua lembar.",
                "さんまい berarti tiga lembar, bukan satu.",
                "よんまい berarti empat lembar, bukan satu."
            ]
        ]
    },
    G057: {
        teaching: {
            goal: 'Menghitung benda panjang atau silindris memakai 本.',
            situation: 'Kamu membeli dua botol air. Kamu dapat mengatakannya dengan:',
            meaning: '本[ほん] sebagai pencacah digunakan untuk benda panjang atau silindris, misalnya pensil, payung, dan botol minuman. Ini berbeda dari 本[ほん] yang berarti “buku”. Bacaannya berubah menurut angka, sehingga perlu diingat bersama bentuk hitungannya: 一本[いっぽん], 二本[にほん], 三本[さんぼん].',
            meaningSpotlight: {
                heading: 'Menghitung benda panjang atau silindris memakai 本',
                interpretation: 'Pada kalimat ini, yang diminta dalam konteks toko adalah dua botol air. 二本 menghitung wadah botolnya, bukan dua lembar air. Bentuk dua botol mudah dikenali karena 二本 dibaca にほん, tetapi pada angka satu dan tiga bunyinya berubah.'
            },
            formation: {
                steps: [
                    {
                        from: '鉛筆[えんぴつ]・一[いち]',
                        to: '鉛筆[えんぴつ]を一本[いっぽん]',
                        note: 'Letakkan bilangan＋本 setelah benda panjang yang dihitung.'
                    }
                ],
                rows: [
                    {
                        base: '鉛筆[えんぴつ]・一[いち]',
                        formed: '鉛筆[えんぴつ]を一本[いっぽん]',
                        note: '一本 dibaca いっぽん untuk satu pensil.'
                    },
                    {
                        base: '傘[かさ]・三[さん]',
                        formed: '傘[かさ]を三本[さんぼん]',
                        note: '三本 dibaca さんぼん untuk tiga payung.'
                    }
                ],
                note: 'Pilih angka + 本 untuk benda panjang: 一本[いっぽん], 二本[にほん], 三本[さんぼん], 六本[ろっぽん]. Dalam konteks air botolan, jumlah botol dapat disebut tanpa menulis ボトル secara terpisah.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu membeli dua botol air.',
                    ja: '水[みず]を二本[にほん]ください。',
                    translation: 'Tolong dua botol air.',
                    note: '二本 menyatakan dua botol air dalam konteks pembelian.'
                },
                {
                    kind: 'dialogue',
                    context: 'Percakapan singkat yang memakai pola dalam interaksi.',
                    ja: 'A：ペンは何本[なんぼん]ありますか。\nB：四本[よんほん]あります。',
                    translation: 'A: Ada berapa pena? B: Ada empat.',
                    note: '何本 menanyakan jumlah pena sebagai benda panjang.'
                },
                {
                    kind: 'reading',
                    context: 'Cuplikan pendek untuk melihat pola dalam beberapa kalimat.',
                    ja: '冷蔵庫[れいぞうこ]に水[みず]が三本[さんぼん]あります。一本[いっぽん]飲[の]みます。',
                    translation: 'Ada tiga botol air di kulkas. Saya minum satu.',
                    note: '三本 adalah jumlah botol yang tersedia; 一本 adalah jumlah yang diminum.'
                }
            ],
            usage: {
                when: 'Menghitung benda panjang atau silindris memakai 本.',
                nuance: 'Bacaannya berubah: 一本[いっぽん], 三本[さんぼん], 六本[ろっぽん].'
            },
            mistakes: [
                {
                    wrong: '水[みず]を二枚[にまい]ください。',
                    right: '水[みず]を二本[にほん]ください。',
                    reason: '枚 untuk benda tipis, bukan botol air.'
                }
            ],
            contrast: {
                title: 'Perbedaan fungsi dalam konteks',
                left: {
                    ja: '水[みず]を二本[にほん]ください。',
                    translation: 'Tolong dua botol air.',
                    note: 'Air botolan dihitung berdasarkan jumlah botol yang panjang/silindris.'
                },
                right: {
                    ja: '紙[かみ]を二枚[にまい]ください。',
                    translation: 'Tolong dua lembar kertas.',
                    note: '枚 tidak dipakai untuk menghitung botol air.'
                },
                takeaway: '本 untuk benda panjang; 枚 untuk benda datar.'
            },
            summary: [
                'Menghitung benda panjang atau silindris memakai 本.',
                'Pakai angka + 本[ほん] untuk benda panjang dan perhatikan perubahan bacaannya.',
                '本 untuk benda panjang; 枚 untuk benda datar.'
            ],
            production: {
                prompt: 'Di toko, mintalah dua botol air dan gunakan pencacah 本.',
                sample: '水[みず]を二本[にほん]ください。',
                translation: 'Tolong dua botol air.',
                note: 'Gunakan susunan yang ditunjukkan pada bagian pembentukan; sesuaikan kata atau situasinya tanpa mengubah fungsi pola.'
            }
        },
        questionFeedback: [
            [
                "Satu batang dibaca いっぽん, bukan いちほん.",
                "ひとつまい mencampur dua sistem penghitung dan bukan bacaan satu batang.",
                "Tepat. 一本 mengalami perubahan bunyi menjadi いっぽん.",
                "いちぼん bukan bacaan 一本; gunakan いっぽん."
            ],
            [
                "Tepat. ペンを三本 berarti tiga pena sebagai benda panjang.",
                "Kertas memakai 枚; stem menyebut ペン dan 三本.",
                "Orang dihitung 人; 三本 di sini menghitung pena.",
                "Pukul tiga adalah 三時; 三本 menghitung tiga pena."
            ],
            [
                "Payung dihitung 本, bukan 枚.",
                "一本 berarti satu payung, bukan dua.",
                "二人います menghitung orang; payung memakai 二本あります.",
                "Tepat. 二本 berarti dua benda panjang dan cocok untuk payung."
            ]
        ]
    },
    G058: {
        teaching: {
            goal: 'Menghitung benda kecil dengan 個.',
            situation: 'Kamu memilih lima buah telur di supermarket. Kamu dapat mengatakannya dengan:',
            meaning: '個[こ] adalah pencacah yang umum digunakan untuk satuan benda kecil atau benda yang dianggap satu unit, seperti telur dan buah. Beberapa angka mengubah bunyi konsonan: 一個[いっこ], 六個[ろっこ], 十個[じゅっこ]. Pencacah ini tidak dapat menggantikan semua pencacah lain tanpa mengubah kealamian kalimat.',
            meaningSpotlight: {
                heading: 'Menghitung benda kecil dengan 個',
                interpretation: 'Pada kalimat ini, pembicara mengatakan akan membeli lima butir telur. 五個 memberi jumlah unit telur; 買います adalah kegiatan pembelian. Karena telurnya dihitung satu per satu, 個 lebih tepat daripada 枚 untuk lembaran.'
            },
            formation: {
                steps: [
                    {
                        from: 'りんご・一[いち]',
                        to: 'りんごを一個[いっこ]',
                        note: 'Letakkan bilangan＋個 setelah satuan benda kecil yang dihitung.'
                    }
                ],
                rows: [
                    {
                        base: 'りんご・一[いち]',
                        formed: 'りんごを一個[いっこ]',
                        note: '一個 dibaca いっこ untuk satu apel.'
                    },
                    {
                        base: '卵[たまご]・六[ろく]',
                        formed: '卵[たまご]を六個[ろっこ]',
                        note: '六個 dibaca ろっこ untuk enam butir telur.'
                    }
                ],
                note: 'Gunakan barang + を + jumlah個 + kata kerja. Perhatikan perbedaan bunyi 一個[いっこ] dan 五個[ごこ]; jangan membaca semuanya dengan pola satu jenis bunyi.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu memilih lima buah telur di supermarket.',
                    ja: '卵[たまご]を五個[ごこ]買[か]います。',
                    translation: 'Saya membeli lima butir telur.',
                    note: '五個 menghitung lima butir telur secara individual.'
                },
                {
                    kind: 'dialogue',
                    context: 'Percakapan singkat yang memakai pola dalam interaksi.',
                    ja: 'A：何個[なんこ]買[か]いますか。\nB：三個[さんこ]買[か]います。',
                    translation: 'A: Beli berapa buah? B: Tiga.',
                    note: '何個 meminta jumlah satuan benda yang akan dibeli.'
                },
                {
                    kind: 'reading',
                    context: 'Cuplikan pendek untuk melihat pola dalam beberapa kalimat.',
                    ja: '机[つくえ]の上[うえ]にみかんが二個[にこ]あります。一個[いっこ]食[た]べます。',
                    translation: 'Ada dua jeruk di atas meja. Saya makan satu.',
                    note: 'Dari dua buah jeruk, satu unit dimakan; keduanya memakai pencacah 個.'
                }
            ],
            usage: {
                when: 'Menghitung benda kecil dengan 個.',
                nuance: 'Bacaan seperti 一個[いっこ], 六個[ろっこ], 十個[じゅっこ] mengalami perubahan bunyi.'
            },
            mistakes: [
                {
                    wrong: '卵[たまご]を五枚[ごまい]買[か]います。',
                    right: '卵[たまご]を五個[ごこ]買[か]います。',
                    reason: '枚 menghitung benda pipih; telur dihitung 個 dalam contoh ini.'
                }
            ],
            contrast: {
                title: 'Perbedaan fungsi dalam konteks',
                left: {
                    ja: '卵[たまご]を五個[ごこ]買[か]います。',
                    translation: 'Saya membeli lima butir telur.',
                    note: '個 memberi jumlah unit telur satu per satu.'
                },
                right: {
                    ja: '卵[たまご]を五[いつ]つ買[か]います。',
                    translation: 'Saya membeli lima telur.',
                    note: 'つ dapat menghitung secara umum tetapi bukan pencacah spesifik yang dipelajari.'
                },
                takeaway: '個 adalah pencacah khusus yang lazim; つ juga bisa dipakai untuk menghitung umum.'
            },
            summary: [
                'Menghitung benda kecil dengan 個.',
                'Pakai angka + 個[こ] untuk satuan benda seperti telur; hafalkan perubahan bunyinya.',
                '個 adalah pencacah khusus yang lazim; つ juga bisa dipakai untuk menghitung umum.'
            ],
            production: {
                prompt: 'Katakan bahwa kamu akan membeli lima butir telur.',
                sample: '卵[たまご]を五個[ごこ]買[か]います。',
                translation: 'Saya membeli lima butir telur.',
                note: 'Gunakan susunan yang ditunjukkan pada bagian pembentukan; sesuaikan kata atau situasinya tanpa mengubah fungsi pola.'
            }
        },
        questionFeedback: [
            [
                "一個 dibaca いっこ, bukan いちこ.",
                "Tepat. 一個 dibaca いっこ dengan konsonan rangkap.",
                "ひとこ bukan bacaan 一個; gunakan いっこ.",
                "いちまい adalah satu lembar dengan 枚, bukan 一個."
            ],
            [
                "Tepat. 六個 dibaca ろっこ dan berarti enam telur.",
                "Satu telur memakai 一個; stem menyebut 六個.",
                "Dua telur memakai 二個; 六個 berarti enam.",
                "Delapan telur memakai 八個; 六個 berarti enam."
            ],
            [
                "Tepat. 二個 menghitung dua apel sebagai benda terpisah.",
                "枚 menghitung benda tipis atau datar, bukan apel utuh.",
                "二人 menghitung dua orang, bukan apel.",
                "一個 hanya satu apel, sedangkan yang diminta dua."
            ]
        ]
    },
    G059: {
        teaching: {
            goal: 'Mengatakan salah satu pilihan lebih disukai dengan のほうが.',
            situation: 'Teman bertanya mana yang lebih kamu suka: teh atau kopi. Kamu dapat mengatakannya dengan:',
            meaning: 'Pola Nのほうが〜 menyatakan bahwa satu pilihan lebih menonjol dibanding pilihan lain yang sudah diketahui dari konteks. Dalam percakapan tentang selera, のほうが好きです berarti “lebih suka yang ini”. Tidak sama dengan sekadar Nが好きです, karena bentuk komparatif menyiratkan adanya pilihan pembanding.',
            meaningSpotlight: {
                heading: 'Mengatakan salah satu pilihan lebih disukai dengan のほうが',
                interpretation: 'Pada kalimat ini, pembicara lebih menyukai teh dibanding alternatif yang sedang dibahas, misalnya kopi. お茶のほうが menandai pilihan yang diunggulkan; 好きです menyatakan aspek yang dibandingkan, yaitu kesukaan.'
            },
            formation: {
                steps: [
                    {
                        from: '日本語[にほんご]',
                        to: '日本語[にほんご]のほうが好[す]きです。',
                        note: 'Letakkan のほうが setelah pilihan yang lebih unggul atau lebih disukai.'
                    }
                ],
                rows: [
                    {
                        base: '日本語[にほんご]',
                        formed: '日本語[にほんご]のほうが好[す]きです。',
                        note: 'のほうが menjadikan bahasa Jepang pilihan yang lebih disukai.'
                    },
                    {
                        base: '犬[いぬ]',
                        formed: '犬[いぬ]のほうが好[す]きです。',
                        note: 'Pola tetap bekerja ketika pembanding tidak diucapkan ulang.'
                    }
                ],
                note: 'Tempatkan のほうが setelah pilihan yang diunggulkan. Pembanding dapat disampaikan secara jelas dengan より atau cukup diketahui dari pertanyaan sebelumnya.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Teman bertanya mana yang lebih kamu suka: teh atau kopi.',
                    ja: 'お茶[ちゃ]のほうが好[す]きです。',
                    translation: 'Saya lebih suka teh.',
                    note: 'のほうが menunjukkan pilihan yang diunggulkan, bukan sekadar rasa suka.'
                },
                {
                    kind: 'dialogue',
                    context: 'Percakapan singkat yang memakai pola dalam interaksi.',
                    ja: 'A：犬[いぬ]と猫[ねこ]、どちらが好[す]きですか。\nB：猫[ねこ]のほうが好[す]きです。',
                    translation: 'A: Lebih suka anjing atau kucing? B: Saya lebih suka kucing.',
                    note: 'Jawaban 猫のほうが memilih kucing dibanding anjing.'
                },
                {
                    kind: 'reading',
                    context: 'Cuplikan pendek untuk melihat pola dalam beberapa kalimat.',
                    ja: 'コーヒーもお茶[ちゃ]も飲[の]みます。でも、朝[あさ]はお茶[ちゃ]のほうが好[す]きです。',
                    translation: 'Saya minum kopi maupun teh. Tapi pagi hari saya lebih suka teh.',
                    note: 'Pembicara meminum kedua jenis minuman, tetapi khusus pagi hari lebih menyukai teh.'
                }
            ],
            usage: {
                when: 'Mengatakan salah satu pilihan lebih disukai dengan のほうが.',
                nuance: 'Lawan perbandingan dapat disebut atau dipahami dari konteks.'
            },
            mistakes: [
                {
                    wrong: 'お茶[ちゃ]よりが好[す]きです。',
                    right: 'お茶[ちゃ]のほうが好[す]きです。',
                    reason: 'より menandai pembanding dasar; unsur yang lebih disukai memakai のほうが.'
                }
            ],
            contrast: {
                title: 'Perbedaan fungsi dalam konteks',
                left: {
                    ja: 'お茶[ちゃ]のほうが好[す]きです。',
                    translation: 'Saya lebih suka teh.',
                    note: 'Teh ditampilkan sebagai pilihan yang lebih disukai dibanding alternatif.'
                },
                right: {
                    ja: 'お茶[ちゃ]が好[す]きです。',
                    translation: 'Saya suka teh.',
                    note: '好き tanpa のほうが hanya menyatakan bahwa teh disukai.'
                },
                takeaway: 'が好き menyatakan kesukaan; のほうが好き menyatakan keunggulan relatif.'
            },
            summary: [
                'Mengatakan salah satu pilihan lebih disukai dengan のほうが.',
                'Tempatkan のほうが pada pilihan yang lebih disukai atau lebih unggul.',
                'が好き menyatakan kesukaan; のほうが好き menyatakan keunggulan relatif.'
            ],
            production: {
                prompt: 'Teman bertanya apakah kamu lebih suka kopi atau teh. Jawab bahwa teh lebih kamu sukai.',
                sample: 'お茶[ちゃ]のほうが好[す]きです。',
                translation: 'Saya lebih suka teh.',
                note: 'Gunakan susunan yang ditunjukkan pada bagian pembentukan; sesuaikan kata atau situasinya tanpa mengubah fungsi pola.'
            }
        },
        questionFeedback: [
            [
                "より menandai patokan pembanding; pilihan yang lebih disukai memakai のほうが.",
                "好き dalam pola ini memakai が setelah のほう, bukan を.",
                "Tepat. のほうが menandai kemeja putih sebagai pilihan yang lebih disukai.",
                "に tidak menggantikan が pada pola のほうが好きです."
            ],
            [
                "Tepat. Teh diikuti のほうが sebagai yang lebih disukai; kopi adalah patokannya.",
                "Kalimat ini justru lebih menyukai kopi daripada teh.",
                "嫌い berarti tidak suka; kalimat ini tidak menyatakan lebih suka teh.",
                "のほうを tidak tepat sebelum 好きです; gunakan のほうが."
            ],
            [
                "を tidak menggantikan が setelah のほう dalam perbandingan sifat.",
                "で tidak menandai sisi yang lebih murah; gunakan が.",
                "と tidak melengkapi のほうが安いです.",
                "Tepat. こちらのほうが menandai yang ini sebagai sisi lebih murah."
            ]
        ]
    },
    G060: {
        teaching: {
            goal: 'Menandai patokan perbandingan dengan より.',
            situation: 'Kamu membandingkan harga dua tas. Kamu dapat mengatakannya dengan:',
            meaning: 'より menandai patokan dalam perbandingan, setara dengan “daripada” dalam banyak konteks. Susun unsur yang dijelaskan, kemudian pembanding + より, lalu sifat yang dibandingkan. より sendiri tidak berarti “lebih”; sifat seperti 安い atau 速い menentukan aspek perbandingannya.',
            meaningSpotlight: {
                heading: 'Menandai patokan perbandingan dengan より',
                interpretation: 'Pada kalimat ini, tas ini menjadi topik, sedangkan tas di sana menjadi patokan setelah より. 安いです menyampaikan bahwa harga tas ini lebih murah dibanding tas di sana. Membalik posisi kedua tas akan mengubah informasi yang dibandingkan.'
            },
            formation: {
                steps: [
                    {
                        from: '去年[きょねん]',
                        to: '去年[きょねん]より暑[あつ]いです。',
                        note: 'Letakkan より setelah unsur yang menjadi patokan “daripada”.'
                    }
                ],
                rows: [
                    {
                        base: '去年[きょねん]',
                        formed: '去年[きょねん]より暑[あつ]いです。',
                        note: '去年より memperlakukan tahun lalu sebagai patokan.'
                    },
                    {
                        base: 'バス',
                        formed: 'バスより速[はや]いです。',
                        note: 'より ditambahkan setelah unsur yang menjadi dasar perbandingan.'
                    }
                ],
                note: 'Pola dasar: AはBより + kata sifat. Letakkan より tepat setelah unsur patokan B. Untuk menonjolkan A sebagai pihak yang lebih unggul, bentuk Aのほうが juga dapat digunakan.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu membandingkan harga dua tas.',
                    ja: 'このかばんはあのかばんより安[やす]いです。',
                    translation: 'Tas ini lebih murah daripada tas itu.',
                    note: 'あのかばんより menetapkan tas yang di sana sebagai patokan harga.'
                },
                {
                    kind: 'dialogue',
                    context: 'Percakapan singkat yang memakai pola dalam interaksi.',
                    ja: 'A：電車[でんしゃ]はバスより速[はや]いですか。\nB：はい、速[はや]いです。',
                    translation: 'A: Kereta lebih cepat daripada bus? B: Ya.',
                    note: 'より membandingkan kecepatan kereta dengan bus, bukan dua arah perjalanan.'
                },
                {
                    kind: 'reading',
                    context: 'Cuplikan pendek untuk melihat pola dalam beberapa kalimat.',
                    ja: '今年[ことし]は去年[きょねん]より暑[あつ]いです。夏[なつ]が長[なが]いです。',
                    translation: 'Tahun ini lebih panas daripada tahun lalu. Musim panas panjang.',
                    note: '去年より membandingkan suhu tahun ini dengan tahun sebelumnya.'
                }
            ],
            usage: {
                when: 'Menandai patokan perbandingan dengan より.',
                nuance: 'Unsur sebelum より bukan yang lebih unggul; sifat setelahnya berlaku lebih kuat pada topik.'
            },
            mistakes: [
                {
                    wrong: 'このかばんはあのかばんが安[やす]いです。',
                    right: 'このかばんはあのかばんより安[やす]いです。',
                    reason: 'が tidak menggantikan より sebagai penanda “daripada”.'
                }
            ],
            contrast: {
                title: 'Perbedaan fungsi dalam konteks',
                left: {
                    ja: 'このかばんはあのかばんより安[やす]いです。',
                    translation: 'Tas ini lebih murah daripada tas itu.',
                    note: 'より menyebut tas di sana sebagai patokan tas ini.'
                },
                right: {
                    ja: 'あのかばんのほうが安[やす]いです。',
                    translation: 'Tas itu lebih murah.',
                    note: 'のほうが lebih menonjolkan pihak yang unggul daripada sekadar patokannya.'
                },
                takeaway: 'より menyebut patokan; のほうが menyoroti unsur yang lebih unggul.'
            },
            summary: [
                'Menandai patokan perbandingan dengan より.',
                'Pola AはBより〜 membandingkan A terhadap patokan B.',
                'より menyebut patokan; のほうが menyoroti unsur yang lebih unggul.'
            ],
            production: {
                prompt: 'Bandingkan dua tas: tas ini lebih murah daripada tas yang di sana.',
                sample: 'このかばんはあのかばんより安[やす]いです。',
                translation: 'Tas ini lebih murah daripada tas itu.',
                note: 'Gunakan susunan yang ditunjukkan pada bagian pembentukan; sesuaikan kata atau situasinya tanpa mengubah fungsi pola.'
            }
        },
        questionFeedback: [
            [
                "Tepat. より menandai kemeja B sebagai patokan harga untuk kemeja A.",
                "まで menyatakan batas, bukan “daripada” pada perbandingan ini.",
                "から menyatakan asal atau titik awal, bukan patokan perbandingan ini.",
                "だけ berarti “hanya”, bukan “daripada”."
            ],
            [
                "Kalimat ini menyatakan toko itu lebih besar daripada toko ini; arahnya terbalik.",
                "Tepat. Toko ini menjadi topik dan toko itu menjadi patokan dengan より.",
                "小さい berarti lebih kecil, sedangkan yang diminta lebih besar.",
                "この店 bukan objek verba; gunakan は sebagai topik perbandingan."
            ],
            [
                "Ini membandingkan sepatu putih dengan sepatu putih dan tidak menyatakan pilihan hitam.",
                "白の靴 tetap merujuk sepatu putih, bukan sepatu hitam yang lebih disukai.",
                "Tepat. 黒い靴のほうが menandai sepatu hitam sebagai pilihan yang lebih disukai.",
                "を tidak boleh disisipkan antara 黒い dan 靴; gunakan 黒い靴."
            ]
        ]
    },
    G061: {
        teaching: {
            goal: 'Menceritakan tindakan lampau secara sopan dengan ました.',
            situation: 'Kamu menceritakan kegiatan akhir pekan kemarin. Kamu dapat mengatakannya dengan:',
            meaning: 'Akhiran ました dipakai pada kata kerja sopan untuk menyatakan tindakan yang terjadi atau selesai pada masa lampau. Perubahan ini berlaku pada bentuk ます, sehingga kamu tidak perlu mengganti keseluruhan kata kerja secara bebas. Keterangan waktu seperti 昨日 memperjelas kapan kegiatan berlangsung.',
            meaningSpotlight: {
                heading: 'Menceritakan tindakan lampau secara sopan dengan ました',
                interpretation: 'Dalam kalimat ini, pembicara menceritakan kegiatan menonton film kemarin. 見ました menunjukkan kegiatan itu sudah terjadi; 見ます akan terdengar sebagai kebiasaan atau rencana, bukan cerita tentang kemarin.'
            },
            formation: {
                steps: [
                    {
                        from: '食[た]べます',
                        to: '食[た]べました。',
                        note: 'Ganti akhiran ます menjadi ました pada kata kerja sopan.'
                    }
                ],
                rows: [
                    {
                        base: '書[か]きます',
                        formed: '書[か]きました',
                        note: 'Kelompok I (く): contoh pembentukan Lampau sopan ました untuk kata kerja “menulis”.'
                    },
                    {
                        base: '読[よ]みます',
                        formed: '読[よ]みました',
                        note: 'Kelompok I (む): contoh pembentukan Lampau sopan ました untuk kata kerja “membaca”.'
                    },
                    {
                        base: '食[た]べます',
                        formed: '食[た]べました',
                        note: 'Kelompok II: contoh pembentukan Lampau sopan ました untuk kata kerja “makan”.'
                    },
                    {
                        base: 'します',
                        formed: 'しました',
                        note: 'Kelompok III (する): contoh pembentukan Lampau sopan ました untuk kata kerja “melakukan”.'
                    },
                    {
                        base: '来[き]ます',
                        formed: '来[き]ました',
                        note: 'Kelompok III (来る): contoh pembentukan Lampau sopan ました untuk kata kerja “datang”.'
                    }
                ],
                note: 'Ubah akhiran ます menjadi ました: 見ます → 見ました. Semua kelompok kata kerja mengikuti aturan yang sama setelah bentuk ます terbentuk. Tabel di bawah memperlihatkan Kelompok I, II, III (する dan 来る).'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu menceritakan kegiatan akhir pekan kemarin.',
                    ja: '昨日[きのう]、映画[えいが]を見[み]ました。',
                    translation: 'Kemarin saya menonton film.',
                    note: '見ました menempatkan kegiatan menonton pada masa lampau.'
                },
                {
                    kind: 'dialogue',
                    context: 'Percakapan singkat yang memakai pola dalam interaksi.',
                    ja: 'A：昨日[きのう]何[なに]をしましたか。\nB：本[ほん]を読[よ]みました。',
                    translation: 'A: Kemarin melakukan apa? B: Membaca buku.',
                    note: '読んだ dalam bentuk sopan menjadi 読みました untuk menjawab pengalaman kemarin.'
                },
                {
                    kind: 'reading',
                    context: 'Cuplikan pendek untuk melihat pola dalam beberapa kalimat.',
                    ja: '土曜日[どようび]に友達[ともだち]と会[あ]いました。日曜日[にちようび]は休[やす]みました。',
                    translation: 'Sabtu saya bertemu teman. Minggu beristirahat.',
                    note: 'Dua aktivitas akhir pekan sama-sama sudah terjadi dan masing-masing memakai ました.'
                }
            ],
            usage: {
                when: 'Menceritakan tindakan lampau secara sopan dengan ました.',
                nuance: 'Ganti ます menjadi ました pada pangkal yang sama.'
            },
            mistakes: [
                {
                    wrong: '見[み]ますた。',
                    right: '昨日[きのう]、映画[えいが]を見[み]ました。',
                    reason: 'Bentuk lampau bukan ますた; gunakan ました.'
                }
            ],
            contrast: {
                title: 'Perbedaan fungsi dalam konteks',
                left: {
                    ja: '昨日[きのう]、映画[えいが]を見[み]ました。',
                    translation: 'Kemarin saya menonton film.',
                    note: 'ました memberi waktu lampau pada tindakan menonton.'
                },
                right: {
                    ja: '今日[きょう]、映画[えいが]を見[み]ます。',
                    translation: 'Hari ini saya menonton/akan menonton film.',
                    note: 'ます menyatakan kegiatan nonlampau tanpa penanda bahwa ia sudah terjadi.'
                },
                takeaway: 'ます menyatakan nonlampau; ました menyatakan lampau.'
            },
            summary: [
                'Menceritakan tindakan lampau secara sopan dengan ました.',
                'Ubah akhiran ます menjadi ました untuk tindakan lampau yang sopan.',
                'ます menyatakan nonlampau; ました menyatakan lampau.'
            ],
            production: {
                prompt: 'Ceritakan dengan sopan bahwa kemarin kamu menonton film.',
                sample: '昨日[きのう]、映画[えいが]を見[み]ました。',
                translation: 'Kemarin saya menonton film.',
                note: 'Pilih verba sesuai tindakan yang ingin disampaikan dan periksa kelompoknya sebelum mengubah akhiran.'
            }
        },
        questionFeedback: [
            [
                "見ます adalah nonlampau; kegiatan kemarin memerlukan 見ました.",
                "見ません menyangkal kegiatan nonlampau; stem meminta laporan sudah menonton.",
                "見るます bukan bentuk sopan yang benar; bentuk lampaunya 見ました.",
                "Tepat. 見ました melaporkan kegiatan menonton yang sudah terjadi kemarin."
            ],
            [
                "Tepat. 遊びました menyatakan sudah bermain bersama teman.",
                "Akan bermain memakai bentuk nonlampau, sedangkan 遊びました adalah lampau.",
                "Penyangkalan lampau memakai 遊びませんでした; kalimat ini positif.",
                "Ajakan memakai 遊びましょう; 遊びました melaporkan kegiatan yang telah terjadi."
            ],
            [
                "泳ぎませんでした berarti tidak berenang, sedangkan Anda benar-benar berenang.",
                "Tepat. 泳ぎました menyatakan berenang minggu lalu dalam bentuk positif lampau.",
                "泳ぐ tidak langsung diikuti ます; gunakan pangkal 泳ぎ dan akhir ました.",
                "泳ぎません adalah negatif nonlampau, bukan laporan positif minggu lalu."
            ]
        ]
    },
    G062: {
        teaching: {
            goal: 'Menyangkal kejadian lampau dengan ませんでした.',
            situation: 'Kamu ditanya apakah belajar kemarin, tetapi kamu sedang sakit. Kamu dapat mengatakannya dengan:',
            meaning: 'ませんでした menyatakan bahwa suatu tindakan tidak dilakukan pada masa lampau dalam gaya sopan. Ini adalah pasangan lampau-negatif dari ません. Bentuk tersebut cocok untuk menjawab pertanyaan seperti “apakah kemarin menonton?” saat jawabannya tidak, tanpa menyiratkan bahwa kegiatan itu tidak akan dilakukan selamanya.',
            meaningSpotlight: {
                heading: 'Menyangkal kejadian lampau dengan ませんでした',
                interpretation: 'Pada kalimat ini, pembicara menyatakan bahwa kemarin ia tidak belajar. しませんでした memadukan negasi dan waktu lampau, sedangkan 昨日は menetapkan hari kemarin sebagai waktu yang dibicarakan.'
            },
            formation: {
                steps: [
                    {
                        from: '行[い]きません',
                        to: '行[い]きませんでした。',
                        note: 'Ganti akhiran ません menjadi ませんでした.'
                    }
                ],
                rows: [
                    {
                        base: '書[か]きます',
                        formed: '書[か]きませんでした',
                        note: 'Kelompok I (く): contoh pembentukan Lampau negatif ませんでした untuk kata kerja “menulis”.'
                    },
                    {
                        base: '読[よ]みます',
                        formed: '読[よ]みませんでした',
                        note: 'Kelompok I (む): contoh pembentukan Lampau negatif ませんでした untuk kata kerja “membaca”.'
                    },
                    {
                        base: '食[た]べます',
                        formed: '食[た]べませんでした',
                        note: 'Kelompok II: contoh pembentukan Lampau negatif ませんでした untuk kata kerja “makan”.'
                    },
                    {
                        base: 'します',
                        formed: 'しませんでした',
                        note: 'Kelompok III (する): contoh pembentukan Lampau negatif ませんでした untuk kata kerja “melakukan”.'
                    },
                    {
                        base: '来[き]ます',
                        formed: '来[き]ませんでした',
                        note: 'Kelompok III (来る): contoh pembentukan Lampau negatif ませんでした untuk kata kerja “datang”.'
                    }
                ],
                note: 'Ubah akhiran ません menjadi ませんでした: 勉強しません → 勉強しませんでした. Jangan mencampur ません dan ました sekaligus dalam satu verba. Tabel di bawah memperlihatkan Kelompok I, II, III (する dan 来る).'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu ditanya apakah belajar kemarin, tetapi kamu sedang sakit.',
                    ja: '昨日[きのう]は勉強[べんきょう]しませんでした。',
                    translation: 'Kemarin saya tidak belajar.',
                    note: 'しませんでした menyatakan tidak belajar pada hari kemarin.'
                },
                {
                    kind: 'dialogue',
                    context: 'Percakapan singkat yang memakai pola dalam interaksi.',
                    ja: 'A：昨日[きのう]テレビを見[み]ましたか。\nB：いいえ、見[み]ませんでした。',
                    translation: 'A: Kemarin menonton TV? B: Tidak.',
                    note: 'B menyangkal kegiatan menonton yang ditanyakan dengan 見ませんでした.'
                },
                {
                    kind: 'reading',
                    context: 'Cuplikan pendek untuk melihat pola dalam beberapa kalimat.',
                    ja: '昨日[きのう]は雨[あめ]でした。公園[こうえん]に行[い]きませんでした。',
                    translation: 'Kemarin hujan. Saya tidak pergi ke taman.',
                    note: '雨でした adalah keadaan lampau; 行きませんでした menyatakan kegiatan yang tidak dilakukan.'
                }
            ],
            usage: {
                when: 'Menyangkal kejadian lampau dengan ませんでした.',
                nuance: 'Bentuk ini menyangkal bahwa suatu tindakan terjadi pada waktu yang telah berlalu.'
            },
            mistakes: [
                {
                    wrong: '勉強[べんきょう]しませんた。',
                    right: '昨日[きのう]は勉強[べんきょう]しませんでした。',
                    reason: 'Negatif lampau harus ませんでした, bukan ませんた.'
                }
            ],
            contrast: {
                title: 'Perbedaan fungsi dalam konteks',
                left: {
                    ja: '昨日[きのう]は勉強[べんきょう]しませんでした。',
                    translation: 'Kemarin saya tidak belajar.',
                    note: 'ませんでした menyangkal bahwa tindakan dilakukan di masa lampau.'
                },
                right: {
                    ja: '今日[きょう]は勉強[べんきょう]しません。',
                    translation: 'Hari ini saya tidak belajar.',
                    note: 'ません menyangkal kegiatan secara nonlampau.'
                },
                takeaway: 'ません nonlampau; ませんでした negatif lampau.'
            },
            summary: [
                'Menyangkal kejadian lampau dengan ませんでした.',
                'Ubah ません menjadi ませんでした untuk tindakan yang tidak dilakukan di masa lampau.',
                'ません nonlampau; ませんでした negatif lampau.'
            ],
            production: {
                prompt: 'Ceritakan bahwa kemarin kamu tidak belajar, memakai bentuk sopan lampau negatif.',
                sample: '昨日[きのう]は勉強[べんきょう]しませんでした。',
                translation: 'Kemarin saya tidak belajar.',
                note: 'Pilih verba sesuai tindakan yang ingin disampaikan dan periksa kelompoknya sebelum mengubah akhiran.'
            }
        },
        questionFeedback: [
            [
                "Tepat. しませんでした menyatakan tidak bermain tenis kemarin.",
                "しました menyatakan bermain tenis, sedangkan konteks menyangkal kegiatan itu.",
                "しませんました salah bentuk; negatif lampaunya しませんでした.",
                "するでした tidak membentuk negatif lampau; gunakan しませんでした."
            ],
            [
                "ませんでした merujuk masa lampau, bukan rencana besok.",
                "会いませんでした menyangkal pertemuan, bukan menyatakan bertemu.",
                "Tepat. 会いませんでした berarti tidak bertemu pada waktu lampau yang dibicarakan.",
                "Kalimat ini bukan ajakan; ajakan bertemu dapat memakai 会いましょう."
            ],
            [
                "見ました menyatakan menonton dan bertentangan dengan jawaban negatif yang diminta.",
                "Tepat. いいえ、見ませんでした menyangkal kegiatan menonton kemarin.",
                "見るでした salah bentuk; negatif sopan lampau adalah 見ませんでした.",
                "見ませんました salah akhir; gunakan 見ませんでした."
            ]
        ]
    },
    G063: {
        teaching: {
            goal: 'Mengubah predikat kata benda ke bentuk lampau でした.',
            situation: 'Kamu menceritakan profesi ayahmu dahulu. Kamu dapat mengatakannya dengan:',
            meaning: 'Untuk predikat kata benda, でした menyatakan identitas atau status yang berlaku pada masa lampau. Bentuk sekarang です berubah menjadi でした; kata benda di depannya tetap. Struktur ini berbeda dari kata kerja lampau yang memakai ました.',
            meaningSpotlight: {
                heading: 'Mengubah predikat kata benda ke bentuk lampau でした',
                interpretation: 'Dalam kalimat ini, pembicara menjelaskan bahwa ayahnya dahulu seorang guru. 先生 adalah profesi, dan でした menempatkan informasi itu pada masa lampau. Kalimat tersebut tidak otomatis mengatakan apa pekerjaan ayah sekarang.'
            },
            formation: {
                steps: [
                    {
                        from: '学生[がくせい]です',
                        to: '学生[がくせい]でした。',
                        note: 'Ganti です menjadi でした setelah predikat kata benda.'
                    }
                ],
                rows: [
                    {
                        base: '学生[がくせい]です',
                        formed: '学生[がくせい]でした。',
                        note: '学生 adalah kata benda; hanya です yang berubah ke でした.'
                    },
                    {
                        base: '休[やす]みです',
                        formed: '休[やす]みでした。',
                        note: '休みでした menyatakan keadaan libur pada masa lampau.'
                    }
                ],
                note: 'Ganti Nです dengan Nでした tanpa mengubah kata bendanya: 先生です → 先生でした. Untuk kata kerja lampau, gunakan perubahan verba ke ました, bukan でした.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu menceritakan profesi ayahmu dahulu.',
                    ja: '父[ちち]は昔[むかし]、先生[せんせい]でした。',
                    translation: 'Ayah saya dulu seorang guru.',
                    note: '先生でした menunjukkan profesi ayah di masa lalu.'
                },
                {
                    kind: 'dialogue',
                    context: 'Percakapan singkat yang memakai pola dalam interaksi.',
                    ja: 'A：去年[きょねん]は学生[がくせい]でしたか。\nB：はい、学生[がくせい]でした。',
                    translation: 'A: Tahun lalu mahasiswa? B: Ya.',
                    note: '学生でした menjawab status pada tahun lalu, bukan saat ini.'
                },
                {
                    kind: 'reading',
                    context: 'Cuplikan pendek untuk melihat pola dalam beberapa kalimat.',
                    ja: '昨日[きのう]は日曜日[にちようび]でした。学校[がっこう]は休[やす]みでした。',
                    translation: 'Kemarin hari Minggu. Sekolah libur.',
                    note: '日曜日 dan 休み sama-sama kata benda yang diberi bentuk lampau でした.'
                }
            ],
            usage: {
                when: 'Mengubah predikat kata benda ke bentuk lampau でした.',
                nuance: 'Dipakai untuk identitas atau status yang berlaku di masa lalu.'
            },
            mistakes: [
                {
                    wrong: '先生[せんせい]ました。',
                    right: '父[ちち]は昔[むかし]、先生[せんせい]でした。',
                    reason: 'ました berlaku pada kata kerja; predikat kata benda memakai でした.'
                }
            ],
            contrast: {
                title: 'Perbedaan fungsi dalam konteks',
                left: {
                    ja: '父[ちち]は昔[むかし]、先生[せんせい]でした。',
                    translation: 'Ayah saya dulu seorang guru.',
                    note: 'でした menempatkan profesi sebagai status pada masa lampau.'
                },
                right: {
                    ja: '父[ちち]は先生[せんせい]です。',
                    translation: 'Ayah saya guru.',
                    note: 'です menyebut status sekarang atau status nonlampau.'
                },
                takeaway: 'です menyebut keadaan sekarang; でした status di masa lalu.'
            },
            summary: [
                'Mengubah predikat kata benda ke bentuk lampau でした.',
                'Ganti Nです menjadi Nでした; kata bendanya tidak berubah.',
                'です menyebut keadaan sekarang; でした status di masa lalu.'
            ],
            production: {
                prompt: 'Sebutkan profesi ayahmu di masa lalu dengan bentuk でした.',
                sample: '父[ちち]は昔[むかし]、先生[せんせい]でした。',
                translation: 'Ayah saya dulu seorang guru.',
                note: 'Gunakan susunan yang ditunjukkan pada bagian pembentukan; sesuaikan kata atau situasinya tanpa mengubah fungsi pola.'
            }
        },
        questionFeedback: [
            [
                "ます dipakai pada pangkal verba, bukan langsung setelah nomina 休み.",
                "ました bukan akhir lampau nominal; gunakan でした.",
                "Tepat. 休みでした menyatakan bahwa kemarin hari libur.",
                "です diganti menjadi でした, bukan ditumpuk menjadi ですでした."
            ],
            [
                "Tepat. 学生でした menyatakan status siswa pada masa lalu.",
                "Nomina 学生 tidak menerima ました; gunakan でした.",
                "学生でました tidak membentuk predikat nominal lampau; gunakan 学生でした.",
                "ます tidak langsung mengikuti nomina; gunakan 学生でした."
            ],
            [
                "ありません tidak langsung mengikuti 休日 untuk menyatakan hari libur lampau.",
                "Tepat. 休日でした menyatakan bahwa Senin minggu lalu hari libur.",
                "しました menyatakan tindakan dan tidak menjadi kopula lampau setelah 休日.",
                "ませんでした bukan negasi nominal dan juga tidak menyatakan hari libur secara positif."
            ]
        ]
    },
    G064: {
        teaching: {
            goal: 'Menyatakan penyangkalan identitas pada masa lalu.',
            situation: 'Kamu menjelaskan bahwa tahun lalu kamu bukan pegawai perusahaan. Kamu dapat mengatakannya dengan:',
            meaning: 'Bentuk Nじゃありませんでした atau Nではありませんでした menyangkal identitas pada masa lampau secara sopan. Kedua bentuk bermakna “dulu bukan ...”, dengan ではありませんでした terasa lebih resmi. Jangan tertukar dengan Nじゃありません yang menyangkal keadaan sekarang.',
            meaningSpotlight: {
                heading: 'Menyatakan penyangkalan identitas pada masa lalu',
                interpretation: 'Dalam kalimat ini, pembicara menyatakan bahwa tahun lalu ia bukan pegawai perusahaan. 去年 menetapkan periode yang dibahas; じゃありませんでした menegasikan status pada periode tersebut, bukan pada waktu sekarang.'
            },
            formation: {
                steps: [
                    {
                        from: '学生[がくせい]です',
                        to: '学生[がくせい]じゃありませんでした。',
                    note: 'Ganti です setelah kata benda dengan じゃありませんでした untuk negasi lampau.'
                    }
                ],
                rows: [
                    {
                        base: '学生[がくせい]です',
                        formed: '学生[がくせい]じゃありませんでした。',
                        note: 'じゃありませんでした menyangkal status pelajar pada masa lalu; でした menandai waktu lampaunya.'
                    },
                    {
                        base: '休[やす]みです',
                        formed: '休[やす]みではありませんでした。',
                        note: '休みではありませんでした menyangkal keadaan libur pada masa lalu dalam bentuk yang lebih formal.'
                    }
                ],
                note: 'Dari Nじゃありません, tambahkan bentuk lampau でした menjadi Nじゃありませんでした. Alternatif yang lebih formal adalah Nではありませんでした.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu menjelaskan bahwa tahun lalu kamu bukan pegawai perusahaan.',
                    ja: '去年[きょねん]は会社員[かいしゃいん]じゃありませんでした。',
                    translation: 'Tahun lalu saya bukan pegawai perusahaan.',
                    note: 'じゃありませんでした menyangkal pekerjaan pada periode tahun lalu.'
                },
                {
                    kind: 'dialogue',
                    context: 'Percakapan singkat yang memakai pola dalam interaksi.',
                    ja: 'A：去年[きょねん]は先生[せんせい]でしたか。\nB：いいえ、先生[せんせい]じゃありませんでした。',
                    translation: 'A: Tahun lalu guru? B: Tidak.',
                    note: 'Jawaban B menolak dugaan bahwa dirinya dahulu guru.'
                },
                {
                    kind: 'reading',
                    context: 'Cuplikan pendek untuk melihat pola dalam beberapa kalimat.',
                    ja: '去年[きょねん]、私[わたし]は学生[がくせい]でした。会社員[かいしゃいん]ではありませんでした。',
                    translation: 'Tahun lalu saya pelajar. Saat itu saya bukan pegawai perusahaan.',
                    note: '学生でした positif, sedangkan 会社員ではありませんでした negatif pada periode sama.'
                }
            ],
            usage: {
                when: 'Menyatakan penyangkalan identitas pada masa lalu.',
                nuance: 'Dipakai ketika identitas tertentu tidak benar pada masa lalu.'
            },
            mistakes: [
                {
                    wrong: '会社員[かいしゃいん]ませんでした。',
                    right: '去年[きょねん]は会社員[かいしゃいん]じゃありませんでした。',
                    reason: 'ませんでした adalah bentuk kata kerja, bukan negasi predikat kata benda.'
                }
            ],
            contrast: {
                title: 'Perbedaan fungsi dalam konteks',
                left: {
                    ja: '去年[きょねん]は会社員[かいしゃいん]じゃありませんでした。',
                    translation: 'Tahun lalu saya bukan pegawai perusahaan.',
                    note: 'じゃありませんでした menyangkal profesi pada masa lalu.'
                },
                right: {
                    ja: '去年[きょねん]は会社員[かいしゃいん]でした。',
                    translation: 'Tahun lalu saya pegawai perusahaan.',
                    note: 'でした menyatakan profesi pada masa lampau secara positif, tanpa penyangkalan.'
                },
                takeaway: 'でした menyatakan status lampau positif; じゃありませんでした menyangkal.'
            },
            summary: [
                'Menyatakan penyangkalan identitas pada masa lalu.',
                'Gunakan Nじゃありませんでした atau Nではありませんでした untuk “dulu bukan”.',
                'でした menyatakan status lampau positif; じゃありませんでした menyangkal.'
            ],
            production: {
                prompt: 'Jelaskan bahwa tahun lalu kamu bukan pegawai perusahaan.',
                sample: '去年[きょねん]は会社員[かいしゃいん]じゃありませんでした。',
                translation: 'Tahun lalu saya bukan pegawai perusahaan.',
                note: 'Gunakan susunan yang ditunjukkan pada bagian pembentukan; sesuaikan kata atau situasinya tanpa mengubah fungsi pola.'
            }
        },
        questionFeedback: [
            [
                "でした menyatakan kemarin hari libur, sedangkan yang diminta bukan hari libur.",
                "じゃありません belum menyatakan waktu lampau; tambahkan でした.",
                "じゃませんでした kurang unsur あり; gunakan じゃありませんでした.",
                "Tepat. じゃありませんでした menyangkal predikat nominal pada masa lampau."
            ],
            [
                "Tepat. 昔 dan じゃありませんでした menyatakan dahulu bukan siswa.",
                "Bentuk でした merujuk masa lalu, bukan status sekarang.",
                "じゃありませんでした adalah penyangkalan, bukan status siswa positif.",
                "昔 merujuk masa lalu dan kalimat ini tidak menyatakan perubahan besok."
            ],
            [
                "休日でした berarti hari libur, bertentangan dengan “bukan”.",
                "Tepat. 休日じゃありませんでした menyangkal hari libur pada Senin minggu lalu.",
                "ませんでした tidak langsung mengikuti kata benda 休日; perlu じゃありませんでした.",
                "じゃです bukan bentuk negasi; gunakan じゃありませんでした."
            ]
        ]
    },
    G065: {
        teaching: {
            goal: 'Mengubah い-adjektiva ke bentuk positif lampau.',
            situation: 'Kamu bercerita bahwa ujian kemarin sulit. Kamu dapat mengatakannya dengan:',
            meaning: 'Untuk menceritakan sifat pada masa lampau, kata sifat い mengalami perubahan akhir: い diganti dengan かった, kemudian dapat ditambah です agar sopan. Contohnya 高い → 高かったです. Bentuk ini dipakai pada kesan tentang hari kemarin, perjalanan, ujian, atau pengalaman yang telah lewat.',
            meaningSpotlight: {
                heading: 'Mengubah い-adjektiva ke bentuk positif lampau',
                interpretation: 'Pada kalimat ini, pembicara menilai ujian kemarin sulit. Kata sifat 難しい berubah menjadi 難しかった untuk menempatkan penilaian pada masa lampau. は membuat ujian kemarin menjadi topik yang sedang dinilai.'
            },
            formation: {
                steps: [
                    {
                        from: '高[たか]い',
                        to: '高[たか]かったです。',
                        note: 'Ubah akhir い menjadi かった lalu tambahkan です.'
                    }
                ],
                rows: [
                    {
                        base: '高[たか]い',
                        formed: '高[たか]かったです。',
                        note: '高い menjadi 高かった tanpa menyisakan い terakhir.'
                    },
                    {
                        base: '寒[さむ]い',
                        formed: '寒[さむ]かったです。',
                        note: '寒い menjadi 寒かった; い terakhir diganti dengan かった.'
                    }
                ],
                note: 'Hilangkan い terakhir dari い-adjektiva, lalu tambahkan かったです. Pengecualian penting: いい → よかったです; jangan membuat *いかったです*.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu bercerita bahwa ujian kemarin sulit.',
                    ja: '昨日[きのう]の試験[しけん]は難[むずか]しかったです。',
                    translation: 'Ujian kemarin sulit.',
                    note: '難しかった menggambarkan kesan terhadap ujian yang sudah selesai.'
                },
                {
                    kind: 'dialogue',
                    context: 'Percakapan singkat yang memakai pola dalam interaksi.',
                    ja: 'A：旅行[りょこう]は楽[たの]しかったですか。\nB：はい、楽[たの]しかったです。',
                    translation: 'A: Perjalanannya menyenangkan? B: Ya.',
                    note: '楽しい menjadi 楽しかった untuk pengalaman perjalanan yang sudah terjadi.'
                },
                {
                    kind: 'reading',
                    context: 'Cuplikan pendek untuk melihat pola dalam beberapa kalimat.',
                    ja: '昨日[きのう]は寒[さむ]かったです。でも、今日[きょう]は暖[あたた]かいです。',
                    translation: 'Kemarin dingin. Namun hari ini hangat.',
                    note: '寒かった menggambarkan kemarin, berlawanan dengan keadaan hari ini.'
                }
            ],
            usage: {
                when: 'Mengubah い-adjektiva ke bentuk positif lampau.',
                nuance: 'Jangan mengubah です saja menjadi でした.'
            },
            mistakes: [
                {
                    wrong: '難[むずか]しいでした。',
                    right: '昨日[きのう]の試験[しけん]は難[むずか]しかったです。',
                    reason: 'い-adjektiva membentuk lampau dengan かったです, bukan いでした.'
                }
            ],
            contrast: {
                title: 'Perbedaan fungsi dalam konteks',
                left: {
                    ja: '昨日[きのう]の試験[しけん]は難[むずか]しかったです。',
                    translation: 'Ujian kemarin sulit.',
                    note: 'かったです menunjukkan kesan sulit dalam pengalaman kemarin.'
                },
                right: {
                    ja: '今日[きょう]の試験[しけん]は難[むずか]しいです。',
                    translation: 'Ujian hari ini sulit.',
                    note: 'い-adjektiva nonlampau menilai keadaan tanpa lampau.'
                },
                takeaway: '難しいです nonlampau; 難しかったです lampau.'
            },
            summary: [
                'Mengubah い-adjektiva ke bentuk positif lampau.',
                'Pada sifat い, ubah akhiran い menjadi かったです.',
                '難しいです nonlampau; 難しかったです lampau.'
            ],
            production: {
                prompt: 'Katakan bahwa ujian kemarin sulit dengan い-adjektiva lampau.',
                sample: '昨日[きのう]の試験[しけん]は難[むずか]しかったです。',
                translation: 'Ujian kemarin sulit.',
                note: 'Gunakan susunan yang ditunjukkan pada bagian pembentukan; sesuaikan kata atau situasinya tanpa mengubah fungsi pola.'
            }
        },
        questionFeedback: [
            [
                "楽しい tidak diikuti でした; ubah い menjadi かったです.",
                "Tepat. 楽しい menjadi 楽しかったです untuk pengalaman lampau.",
                "Lepaskan い terakhir sebelum menambahkan かった; bukan 楽しいかった.",
                "楽しくです bukan predikat lampau; gunakan 楽しかったです."
            ],
            [
                "よかった adalah bentuk positif, bukan “tidak bagus”.",
                "よかった adalah lampau, bukan perkiraan masa depan.",
                "Tepat. よかったです adalah bentuk positif lampau dari いい.",
                "Tidak ada penanda kewajiban; kalimat hanya menilai perjalanan yang lalu."
            ],
            [
                "Tepat. 忙しかったです adalah positif lampau dari 忙しい.",
                "Kata sifat い tidak membentuk lampau dengan いでした.",
                "忙しくないです menyangkal sibuk dan bukan positif lampau yang diminta.",
                "Hapus い terakhir sebelum かった; gunakan 忙しかったです."
            ]
        ]
    },
    G066: {
        teaching: {
            goal: 'Menyangkal sifat い-adjektiva di masa lalu.',
            situation: 'Kamu menceritakan bahwa film semalam tidak menarik. Kamu dapat mengatakannya dengan:',
            meaning: 'Untuk mengatakan bahwa suatu sifat tidak berlaku di masa lampau, ubah い-adjektiva menjadi くなかったです. Langkahnya: hilangkan い → tambahkan くない → ubah ない menjadi なかった. Bentuk ini berbeda dari くないです yang hanya menegasikan keadaan nonlampau.',
            meaningSpotlight: {
                heading: 'Menyangkal sifat い-adjektiva di masa lalu',
                interpretation: 'Pada kalimat ini, pembicara menilai film yang ditonton tadi malam tidak menarik. おもしろくなかった menyatakan penilaian negatif terhadap pengalaman yang sudah berlalu; tanpa かった, waktu penilaiannya tidak dinyatakan sebagai lampau.'
            },
            formation: {
                steps: [
                    {
                        from: '高[たか]い',
                        to: '高[たか]くなかったです。',
                        note: 'Ubah い menjadi くなかった, lalu tambahkan です.'
                    }
                ],
                rows: [
                    {
                        base: '高[たか]い',
                        formed: '高[たか]くなかったです。',
                        note: '高い lebih dulu menjadi 高くない sebelum dibuat lampau.'
                    },
                    {
                        base: '暑[あつ]い',
                        formed: '暑[あつ]くなかったです。',
                        note: '暑くなかった menyatakan bahwa cuaca tidak panas pada masa lalu.'
                    }
                ],
                note: 'Urutannya: 高い → 高くない → 高くなかったです. Untuk いい, gunakan bentuk dasar よい: よくなかったです.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu menceritakan bahwa film semalam tidak menarik.',
                    ja: '昨夜[ゆうべ]の映画[えいが]はおもしろくなかったです。',
                    translation: 'Film semalam tidak menarik.',
                    note: 'おもしろくなかった menyatakan film tadi malam tidak menarik.'
                },
                {
                    kind: 'dialogue',
                    context: 'Percakapan singkat yang memakai pola dalam interaksi.',
                    ja: 'A：昨日[きのう]は暑[あつ]かったですか。\nB：いいえ、暑[あつ]くなかったです。',
                    translation: 'A: Kemarin panas? B: Tidak.',
                    note: '暑くなかった menolak dugaan bahwa kemarin panas.'
                },
                {
                    kind: 'reading',
                    context: 'Cuplikan pendek untuk melihat pola dalam beberapa kalimat.',
                    ja: '昨日[きのう]のテストは難[むずか]しくなかったです。早[はや]く終[お]わりました。',
                    translation: 'Tes kemarin tidak sulit. Saya selesai cepat.',
                    note: '難しくなかった menjelaskan ujian kemarin tidak sulit.'
                }
            ],
            usage: {
                when: 'Menyangkal sifat い-adjektiva di masa lalu.',
                nuance: 'Perubahan waktu dan penyangkalan keduanya berada pada adjektiva.'
            },
            mistakes: [
                {
                    wrong: 'おもしろいじゃありませんでした。',
                    right: '昨夜[ゆうべ]の映画[えいが]はおもしろくなかったです。',
                    reason: 'い-adjektiva biasa memakai くなかったです, bukan じゃありませんでした.'
                }
            ],
            contrast: {
                title: 'Perbedaan fungsi dalam konteks',
                left: {
                    ja: '昨夜[ゆうべ]の映画[えいが]はおもしろくなかったです。',
                    translation: 'Film semalam tidak menarik.',
                    note: 'くなかったです menyatakan sifat negatif di masa lampau.'
                },
                right: {
                    ja: '映画[えいが]はおもしろくないです。',
                    translation: 'Film itu tidak menarik.',
                    note: 'くないです menyatakan sifat negatif nonlampau.'
                },
                takeaway: 'くないです negatif nonlampau; くなかったです negatif lampau.'
            },
            summary: [
                'Menyangkal sifat い-adjektiva di masa lalu.',
                'Pada sifat い, bentuk negatif lampau adalah くなかったです.',
                'くないです negatif nonlampau; くなかったです negatif lampau.'
            ],
            production: {
                prompt: 'Katakan bahwa film tadi malam tidak menarik dengan bentuk negatif lampau.',
                sample: '昨夜[ゆうべ]の映画[えいが]はおもしろくなかったです。',
                translation: 'Film semalam tidak menarik.',
                note: 'Gunakan susunan yang ditunjukkan pada bagian pembentukan; sesuaikan kata atau situasinya tanpa mengubah fungsi pola.'
            }
        },
        questionFeedback: [
            [
                "楽しくないです adalah negatif nonlampau; yang diminta negatif lampau.",
                "楽しいでした salah bentuk; negatif lampaunya 楽しくなかったです.",
                "楽しかったです berarti menyenangkan, bukan tidak menyenangkan.",
                "Tepat. 楽しくなかったです menyangkal kesan menyenangkan pada film kemarin."
            ],
            [
                "Tepat. よくなかったです menyatakan cuaca tidak bagus ketika itu.",
                "Bentuk なかった merujuk masa lampau, bukan penilaian sekarang.",
                "よくなかった adalah negatif, bukan cuaca bagus.",
                "Kalimat ini tidak menyatakan masa depan; ini penilaian negatif lampau."
            ],
            [
                "忙しい adalah kata sifat い; negatif lampaunya 忙しくなかったです.",
                "Tepat. 忙しくなかったです menyatakan tidak sibuk kemarin.",
                "なかった sudah menandai lampau; tambahkan です, bukan でした.",
                "忙しかったです menyatakan sibuk, sedangkan yang diminta tidak sibuk."
            ]
        ]
    },
    G067: {
        teaching: {
            goal: 'Mengungkapkan sifat な-adjektiva di masa lalu.',
            situation: 'Kamu menceritakan betapa tenangnya kota itu tahun lalu. Kamu dapat mengatakannya dengan:',
            meaning: 'Kata sifat な yang menjadi predikat sopan menggunakan でした untuk menyatakan keadaan pada masa lampau. Tidak ada perubahan ke かった seperti pada sifat い. Perbedaan jenis kata sifat penting: 静かでした benar, sedangkan *静かかったです* tidak sesuai.',
            meaningSpotlight: {
                heading: 'Mengungkapkan sifat な-adjektiva di masa lalu',
                interpretation: 'Dalam kalimat ini, pembicara menggambarkan kota ini tenang pada tahun lalu. 静か adalah sifat な dan でした menunjukkan bahwa informasi itu mengenai masa lampau. Kalimat tidak menyatakan apakah sekarang kota masih tenang.'
            },
            formation: {
                steps: [
                    {
                        from: '便利[べんり]です',
                        to: '便利[べんり]でした。',
                        note: 'Letakkan でした setelah bentuk dasar な-adjektiva.'
                    }
                ],
                rows: [
                    {
                        base: '便利[べんり]です',
                        formed: '便利[べんり]でした。',
                        note: '便利 adalah sifat な; bukan bentuk *便利かった*.'
                    },
                    {
                        base: '元気[げんき]です',
                        formed: '元気[げんき]でした。',
                        note: '元気でした menggambarkan keadaan sehat atau bersemangat pada masa lampau.'
                    }
                ],
                note: 'Ubah 静かです menjadi 静かでした. Untuk bentuk lampau negatif, gunakan 静かじゃありませんでした atau 静かではありませんでした.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu menceritakan betapa tenangnya kota itu tahun lalu.',
                    ja: '去年[きょねん]、この町[まち]は静[しず]かでした。',
                    translation: 'Tahun lalu kota ini tenang.',
                    note: '静かでした menggambarkan sifat kota pada tahun lalu.'
                },
                {
                    kind: 'dialogue',
                    context: 'Percakapan singkat yang memakai pola dalam interaksi.',
                    ja: 'A：昨日[きのう]は暇[ひま]でしたか。\nB：はい、暇[ひま]でした。',
                    translation: 'A: Kemarin senggang? B: Ya.',
                    note: '暇でした adalah bentuk lampau dari kata sifat な.'
                },
                {
                    kind: 'reading',
                    context: 'Cuplikan pendek untuk melihat pola dalam beberapa kalimat.',
                    ja: '昔[むかし]、この駅[えき]は不便[ふべん]でした。今[いま]は便利[べんり]です。',
                    translation: 'Dulu stasiun ini kurang praktis. Sekarang praktis.',
                    note: '不便でした menyebut keadaan lama yang dibedakan dari 便利です sekarang.'
                }
            ],
            usage: {
                when: 'Mengungkapkan sifat な-adjektiva di masa lalu.',
                nuance: 'Tidak ada な di antara adjektiva dan でした.'
            },
            mistakes: [
                {
                    wrong: '静[しず]かなでした。',
                    right: '去年[きょねん]、この町[まち]は静[しず]かでした。',
                    reason: 'な hanya muncul sebelum kata benda; sebelum でした gunakan 静かでした.'
                }
            ],
            contrast: {
                title: 'Perbedaan fungsi dalam konteks',
                left: {
                    ja: '去年[きょねん]、この町[まち]は静[しず]かでした。',
                    translation: 'Tahun lalu kota ini tenang.',
                    note: 'でした digunakan setelah sifat な seperti 静か.'
                },
                right: {
                    ja: 'この町[まち]は静[しず]かです。',
                    translation: 'Kota ini tenang.',
                    note: '静かです adalah predikat sifat な dalam bentuk nonlampau; tidak memakai penanda lampau でした.'
                },
                takeaway: '静かです nonlampau; 静かでした lampau.'
            },
            summary: [
                'Mengungkapkan sifat な-adjektiva di masa lalu.',
                'Pada sifat な, gunakan predikat でした, bukan かったです.',
                '静かです nonlampau; 静かでした lampau.'
            ],
            production: {
                prompt: 'Ceritakan bahwa kota ini tenang pada tahun lalu.',
                sample: '去年[きょねん]、この町[まち]は静[しず]かでした。',
                translation: 'Tahun lalu kota ini tenang.',
                note: 'Gunakan susunan yang ditunjukkan pada bagian pembentukan; sesuaikan kata atau situasinya tanpa mengubah fungsi pola.'
            }
        },
        questionFeedback: [
            [
                "な tidak diletakkan sebelum でした pada predikat 暇.",
                "暇 adalah sifat な dan tidak memakai かったです.",
                "Tepat. 暇でした menyatakan senggang pada masa lampau.",
                "ます tidak langsung melekat pada sifat 暇; gunakan でした."
            ],
            [
                "でした merujuk keadaan saat kunjungan yang sudah berlalu, bukan masa depan.",
                "Tepat. きれいでした menggambarkan keadaan hotel pada kunjungan yang lalu.",
                "きれいでした adalah positif; tidak ada penyangkalan.",
                "Kalimat ini menilai keadaan hotel, bukan meminta seseorang membersihkannya."
            ],
            [
                "Tepat. 静かでした adalah predikat sifat な dalam bentuk lampau.",
                "静かな dipakai sebelum nomina; sebelum でした cukup 静か.",
                "かったです bukan akhir lampau untuk sifat な seperti 静か.",
                "ます dipakai pada verba, bukan langsung setelah 静か."
            ]
        ]
    },
    G068: {
        teaching: {
            goal: 'Mengenali dan memakai bentuk kamus kata kerja.',
            situation: 'Kamu melihat tulisan dalam kamus dan ingin memahami bentuk dasarnya. Kamu dapat mengatakannya dengan:',
            meaning: 'Bentuk kamus (辞書形) adalah bentuk dasar kata kerja yang ditemukan di kamus dan digunakan dalam banyak pola biasa, misalnya sebelum 前に atau とき. Kelompok I umumnya berakhir dengan bunyi u, Kelompok II sering berakhir る dengan pangkal e/i, dan Kelompok III adalah verba tak beraturan する serta 来[く]る. Jangan menganggap semua verba berakhiran る termasuk Kelompok II.',
            meaningSpotlight: {
                heading: 'Mengenali dan memakai bentuk kamus kata kerja',
                interpretation: 'Pada kalimat ini, predikat 勉強する adalah bentuk kamus dari 勉強します. Dalam gaya biasa, bentuk ini dapat menyampaikan kebiasaan belajar bahasa Jepang setiap hari. Nuansa kebiasaannya berasal dari 毎日 dan konteks, bukan dari akhiran ます.'
            },
            formation: {
                steps: [
                    {
                        from: '食[た]べます',
                        to: '食[た]べる',
                        note: 'Gunakan bentuk kamus verba seperti 行く・食べる・する.'
                    }
                ],
                rows: [
                    {
                        base: '書[か]きます',
                        formed: '書[か]く',
                        note: 'Kelompok I (く): contoh pembentukan Bentuk kamus untuk kata kerja “menulis”.'
                    },
                    {
                        base: '読[よ]みます',
                        formed: '読[よ]む',
                        note: 'Kelompok I (む): contoh pembentukan Bentuk kamus untuk kata kerja “membaca”.'
                    },
                    {
                        base: '食[た]べます',
                        formed: '食[た]べる',
                        note: 'Kelompok II: contoh pembentukan Bentuk kamus untuk kata kerja “makan”.'
                    },
                    {
                        base: 'します',
                        formed: 'する',
                        note: 'Kelompok III (する): contoh pembentukan Bentuk kamus untuk kata kerja “melakukan”.'
                    },
                    {
                        base: '来[き]ます',
                        formed: '来[く]る',
                        note: 'Kelompok III (来る): contoh pembentukan Bentuk kamus untuk kata kerja “datang”.'
                    }
                ],
                note: 'Dari bentuk ます, kembalikan pangkal ke bentuk kamus sesuai kelompok kata kerja. Periksa pengecualian Kelompok I yang berakhiran る, seperti 帰[かえ]る dan 入[はい]る. Tabel di bawah memperlihatkan Kelompok I, II, III (する dan 来る).'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu melihat tulisan dalam kamus dan ingin memahami bentuk dasarnya.',
                    ja: '毎日[まいにち]、日本語[にほんご]を勉強[べんきょう]する。',
                    translation: 'Saya belajar bahasa Jepang setiap hari (gaya biasa).',
                    note: '勉強する adalah bentuk kamus untuk kegiatan yang menjadi kebiasaan.'
                },
                {
                    kind: 'dialogue',
                    context: 'Percakapan singkat yang memakai pola dalam interaksi.',
                    ja: 'A：週末[しゅうまつ]、何[なに]する？\nB：本[ほん]を読[よ]む。',
                    translation: 'A: Akhir pekan melakukan apa? B: Membaca buku.',
                    note: '読む pada respons B adalah bentuk biasa dari 読みます.'
                },
                {
                    kind: 'reading',
                    context: 'Cuplikan pendek untuk melihat pola dalam beberapa kalimat.',
                    ja: '朝[あさ]は七時[しちじ]に起[お]きる。夜[よる]は十一時[じゅういちじ]に寝[ね]る。',
                    translation: 'Pagi bangun jam tujuh. Malam tidur jam sebelas.',
                    note: '起きる dan 寝る sama-sama bentuk kamus untuk kegiatan rutin.'
                }
            ],
            usage: {
                when: 'Mengenali dan memakai bentuk kamus kata kerja.',
                nuance: 'Bentuk ini digunakan dalam kamus, kalimat biasa, dan sebelum banyak pola lanjutan.'
            },
            mistakes: [
                {
                    wrong: '食[た]べまする。',
                    right: '食[た]べる。',
                    reason: 'Bentuk kamus 食べる tidak dibentuk dengan menambahkan る pada 食べます; bentuk dasar tiap kelompok harus dikenali.'
                }
            ],
            contrast: {
                title: 'Perbedaan fungsi dalam konteks',
                left: {
                    ja: '毎日[まいにち]、日本語[にほんご]を勉強[べんきょう]する。',
                    translation: 'Saya belajar bahasa Jepang setiap hari (gaya biasa).',
                    note: '勉強する adalah bentuk kamus dalam gaya biasa.'
                },
                right: {
                    ja: '日本語[にほんご]を勉強[べんきょう]します。',
                    translation: 'Saya belajar bahasa Jepang (sopan).',
                    note: '勉強します adalah bentuk sopan untuk kegiatan yang sama.'
                },
                takeaway: 'する bentuk biasa, します bentuk sopan; makna kegiatan dasarnya sama.'
            },
            summary: [
                'Mengenali dan memakai bentuk kamus kata kerja.',
                'Bentuk kamus berbeda menurut Kelompok I, II, dan III.',
                'する bentuk biasa, します bentuk sopan; makna kegiatan dasarnya sama.'
            ],
            production: {
                prompt: 'Dalam gaya biasa, tuliskan kebiasaan belajar bahasa Jepang memakai bentuk kamus.',
                sample: '毎日[まいにち]、日本語[にほんご]を勉強[べんきょう]する。',
                translation: 'Saya belajar bahasa Jepang setiap hari (gaya biasa).',
                note: 'Pilih verba sesuai tindakan yang ingin disampaikan dan periksa kelompoknya sebelum mengubah akhiran.'
            }
        },
        questionFeedback: [
            [
                "いきます termasuk kelompok satu; bentuk kamusnya いく, bukan いきる.",
                "Tepat. Bunyi き pada いきます berubah menjadi く: いく.",
                "いかない adalah negatif biasa, bukan bentuk kamus positif.",
                "いった adalah lampau biasa, bukan bentuk kamus nonlampau."
            ],
            [
                "Tepat. 来る adalah positif nonlampau; あした memberi waktu besok.",
                "Sudah datang memakai 来た; kalimat ini membicarakan besok.",
                "Tidak datang memakai 来ない; 来る adalah bentuk positif.",
                "Kalimat ini menyatakan teman akan datang, bukan ajakan datang bersama."
            ],
            [
                "Tepat. 予約する adalah bentuk biasa positif nonlampau yang sesuai untuk rencana besok.",
                "しまする salah bentuk; します berubah menjadi する.",
                "予約した adalah lampau, sedangkan konteks menyebut rencana besok.",
                "予約しない menyangkal pemesanan; yang diminta bentuk positif."
            ]
        ]
    },
    G069: {
        teaching: {
            goal: 'Membentuk negatif biasa kata kerja dengan ない.',
            situation: 'Kamu berbicara santai dengan teman dan mengatakan tidak pergi besok. Kamu dapat mengatakannya dengan:',
            meaning: 'Bentuk ない adalah negasi biasa untuk kata kerja. Pada Kelompok I, bunyi akhir berubah dari baris u ke baris a sebelum ない; khusus verba berakhir う, hasilnya わない. Kelompok II menghilangkan る, sedangkan する dan 来る mempunyai bentuk tidak beraturan. Bentuk ini berguna untuk percakapan akrab dan untuk membangun pola larangan atau kewajiban.',
            meaningSpotlight: {
                heading: 'Membentuk negatif biasa kata kerja dengan ない',
                interpretation: 'Dalam kalimat ini, pembicara mengatakan bahwa besok ia tidak pergi ke sekolah. 行かない berasal dari 行く, sehingga menyatakan penyangkalan kegiatan pergi; bentuk ini bukan “belum pergi”, yang memerlukan konteks atau pola lain.'
            },
            formation: {
                steps: [
                    {
                        from: '食[た]べる',
                        to: '食[た]べない',
                        note: 'Buat negatif biasa: ichidan buang る＋ない; godan ke baris a＋ない.'
                    }
                ],
                rows: [
                    {
                        base: '書[か]く',
                        formed: '書[か]かない',
                        note: 'Kelompok I (く): contoh pembentukan Negatif biasa ない untuk kata kerja “menulis”.'
                    },
                    {
                        base: '読[よ]む',
                        formed: '読[よ]まない',
                        note: 'Kelompok I (む): contoh pembentukan Negatif biasa ない untuk kata kerja “membaca”.'
                    },
                    {
                        base: '買[か]う',
                        formed: '買[か]わない',
                        note: 'Kelompok I (akhiran う): 買う berubah menjadi 買わない sebelum pola berikutnya; perhatikan わ, bukan あ.'
                    },
                    {
                        base: '食[た]べる',
                        formed: '食[た]べない',
                        note: 'Kelompok II: contoh pembentukan Negatif biasa ない untuk kata kerja “makan”.'
                    },
                    {
                        base: 'する',
                        formed: 'しない',
                        note: 'Kelompok III (する): contoh pembentukan Negatif biasa ない untuk kata kerja “melakukan”.'
                    },
                    {
                        base: '来[く]る',
                        formed: '来[こ]ない',
                        note: 'Kelompok III (来る): contoh pembentukan Negatif biasa ない untuk kata kerja “datang”.'
                    }
                ],
                note: 'Tentukan kelompok verba sebelum mengubahnya ke ない. Perhatikan 行く → 行かない dan 買う → 買わない; する → しない serta 来る → 来ない tidak mengikuti aturan Kelompok I. Tabel di bawah memperlihatkan Kelompok I, II, III (する dan 来る).'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu berbicara santai dengan teman dan mengatakan tidak pergi besok.',
                    ja: '明日[あした]は学校[がっこう]に行[い]かない。',
                    translation: 'Besok saya tidak pergi ke sekolah.',
                    note: '行かない adalah negasi biasa dari 行く pada rencana besok.'
                },
                {
                    kind: 'dialogue',
                    context: 'Percakapan singkat yang memakai pola dalam interaksi.',
                    ja: 'A：今日[きょう]、映画[えいが]見[み]る？\nB：見[み]ない。',
                    translation: 'A: Hari ini nonton film? B: Tidak.',
                    note: '見ない membentuk jawaban singkat negatif terhadap pertanyaan bentuk biasa.'
                },
                {
                    kind: 'reading',
                    context: 'Cuplikan pendek untuk melihat pola dalam beberapa kalimat.',
                    ja: '今日[きょう]は雨[あめ]だ。公園[こうえん]に行[い]かない。',
                    translation: 'Hari ini hujan. Saya tidak pergi ke taman.',
                    note: '行かない menyatakan keputusan tidak pergi dalam situasi hujan.'
                }
            ],
            usage: {
                when: 'Membentuk negatif biasa kata kerja dengan ない.',
                nuance: 'Untuk godan, ubah bunyi akhir ke baris a lalu tambahkan ない; untuk ichidan, hapus る lalu tambah ない. する→しない dan 来[く]る→来[こ]ない.'
            },
            mistakes: [
                {
                    wrong: '行[い]きない。',
                    right: '明日[あした]は学校[がっこう]に行[い]かない。',
                    reason: '行く adalah godan, sehingga bentuk negatifnya 行かない, bukan 行きない.'
                }
            ],
            contrast: {
                title: 'Perbedaan fungsi dalam konteks',
                left: {
                    ja: '明日[あした]は学校[がっこう]に行[い]かない。',
                    translation: 'Besok saya tidak pergi ke sekolah.',
                    note: '行かない adalah negatif biasa, cocok dalam percakapan akrab.'
                },
                right: {
                    ja: '学校[がっこう]に行[い]きません。',
                    translation: 'Saya tidak pergi ke sekolah (sopan).',
                    note: '行きません adalah padanan negatif sopannya.'
                },
                takeaway: '行かない adalah negatif biasa; 行きません negatif sopan.'
            },
            summary: [
                'Membentuk negatif biasa kata kerja dengan ない.',
                'Bentuk ない berbeda menurut kelompok; khusus akhiran う menjadi わない.',
                '行かない adalah negatif biasa; 行きません negatif sopan.'
            ],
            production: {
                prompt: 'Tulis rencana bahwa besok kamu tidak pergi ke sekolah dalam gaya biasa.',
                sample: '明日[あした]は学校[がっこう]に行[い]かない。',
                translation: 'Besok saya tidak pergi ke sekolah.',
                note: 'Pilih verba sesuai tindakan yang ingin disampaikan dan periksa kelompoknya sebelum mengubah akhiran.'
            }
        },
        questionFeedback: [
            [
                "う tidak langsung diikuti ない pada 買う; ubah menjadi わない.",
                "Bentuk negatif 買う memakai baris あ, yaitu 買わない, bukan かいない.",
                "Tepat. Akhir う berubah menjadi わ sebelum ない: かわない.",
                "Bunyi わ diperlukan; bentuk yang benar adalah かわない."
            ],
            [
                "Tepat. 忘れない menyatakan tidak akan lupa tiket dalam pengingat ini.",
                "Sudah lupa memakai 忘れた; 忘れない adalah negatif nonlampau.",
                "忘れない menyatakan tidak lupa, bukan perintah melupakan.",
                "Kalimat ini tidak berbentuk ajakan bersama; ini pengingat agar tidak lupa."
            ],
            [
                "くる memiliki negatif khusus こない, bukan くない.",
                "きない bukan negatif 来る; gunakan こない.",
                "ない tidak langsung ditambahkan pada くる; bentuknya こない.",
                "Tepat. こない adalah bentuk negatif biasa dari くる."
            ]
        ]
    },
    G070: {
        teaching: {
            goal: 'Menyatakan tujuan kegiatan ketika pergi ke suatu tempat.',
            situation: 'Kamu menjelaskan alasan pergi ke perpustakaan. Kamu dapat mengatakannya dengan:',
            meaning: 'Pola pangkal ます + に行きます menyatakan tujuan melakukan sesuatu di tempat yang dituju, misalnya ke perpustakaan untuk meminjam buku. Partikel に di sini menandai tujuan kegiatan, sedangkan へ atau に setelah tempat menunjukkan arah atau tujuan perjalanan. Pola ini berbeda dari sekadar mengatakan “pergi ke tempat” tanpa menyebut alasan.',
            meaningSpotlight: {
                heading: 'Menyatakan tujuan kegiatan ketika pergi ke suatu tempat',
                interpretation: 'Pada kalimat ini, tujuan perjalanannya adalah perpustakaan. 本を借り menyatakan kegiatan yang hendak dilakukan, dan に行きます menghubungkan kegiatan meminjam buku dengan perpindahan ke tempat tersebut.'
            },
            formation: {
                steps: [
                    {
                        from: '買[か]います',
                        to: '買[か]いに行[い]きます。',
                        note: 'Ambil pangkal ます lalu tambahkan に行きます untuk menunjukkan tujuan aktivitas.'
                    }
                ],
                rows: [
                    {
                        base: '読[よ]みます',
                        formed: '読[よ]みに行[い]きます。',
                        note: 'Kelompok I: pangkal ます adalah 読み; menyatakan pergi untuk membaca.'
                    },
                    {
                        base: '食[た]べます',
                        formed: '食[た]べに行[い]きます。',
                        note: 'Kelompok II: pangkal ます adalah 食べ; menyatakan pergi untuk makan.'
                    },
                    {
                        base: '勉強[べんきょう]します',
                        formed: '勉強[べんきょう]しに行[い]きます。',
                        note: 'Kelompok III (する): します menjadi し sebelum に行きます.'
                    },
                    {
                        base: '来[く]る',
                        formed: '迎[むか]えに来[き]ます。',
                        note: 'Kelompok III (来る) lazim menjadi verba gerak utama “datang”; tujuan menjemput memakai 迎えに. Bentuk 来に行く bukan contoh dasar yang alami.'
                    }
                ],
                note: 'Ambil pangkal ます dari verba tujuan, lalu tambahkan に行きます: 借ります → 借りに行きます. Kelompok III する membentuk しに行きます. Sementara itu, 来る biasanya menjadi verba gerak utama seperti 迎えに来ます (“datang untuk menjemput”), bukan contoh tujuan kegiatan 来に行く yang lazim.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu menjelaskan alasan pergi ke perpustakaan.',
                    ja: '図書館[としょかん]へ本[ほん]を借[か]りに行[い]きます。',
                    translation: 'Saya pergi ke perpustakaan untuk meminjam buku.',
                    note: '借りに menunjukkan tujuan meminjam, sedangkan 行きます menandai perpindahan.'
                },
                {
                    kind: 'dialogue',
                    context: 'Percakapan singkat yang memakai pola dalam interaksi.',
                    ja: 'A：何[なに]をしに行[い]きますか。\nB：本[ほん]を返[かえ]しに行[い]きます。',
                    translation: 'A: Pergi untuk apa? B: Untuk mengembalikan buku.',
                    note: '返しに行きます menyatakan tujuan pergi untuk mengembalikan buku.'
                },
                {
                    kind: 'reading',
                    context: 'Cuplikan pendek untuk melihat pola dalam beberapa kalimat.',
                    ja: '日曜日[にちようび]に友達[ともだち]と買[か]い物[もの]に行[い]きます。新[あたら]しい靴[くつ]を買[か]います。',
                    translation: 'Minggu saya pergi berbelanja bersama teman. Saya membeli sepatu baru.',
                    note: '買い物に行きます menggunakan kata benda kegiatan 買い物 sebagai tujuan perjalanan.'
                }
            ],
            usage: {
                when: 'Menyatakan tujuan kegiatan ketika pergi ke suatu tempat.',
                nuance: 'Kata benda aktivitas tertentu juga bisa dipakai, misalnya 買[か]い物[もの]に行く.'
            },
            mistakes: [
                {
                    wrong: '本[ほん]を借[か]りるに行[い]きます。',
                    right: '図書館[としょかん]へ本[ほん]を借[か]りに行[い]きます。',
                    reason: 'Sebelum に行きます untuk tujuan aktivitas gunakan pangkal ます 借り, bukan bentuk kamus 借りる.'
                }
            ],
            contrast: {
                title: 'Perbedaan fungsi dalam konteks',
                left: {
                    ja: '図書館[としょかん]へ本[ほん]を借[か]りに行[い]きます。',
                    translation: 'Saya pergi ke perpustakaan untuk meminjam buku.',
                    note: '借りに行く menjelaskan tujuan meminjam saat bepergian.'
                },
                right: {
                    ja: '図書館[としょかん]へ行[い]きます。',
                    translation: 'Saya pergi ke perpustakaan.',
                    note: '図書館へ行きます hanya menyampaikan tujuan lokasi, tanpa alasan kegiatan.'
                },
                takeaway: 'に行く dengan pangkal verba menambahkan tujuan kegiatan, bukan hanya tempat tujuan.'
            },
            summary: [
                'Menyatakan tujuan kegiatan ketika pergi ke suatu tempat.',
                'Gunakan pangkal ます + に行きます untuk menyebut tujuan kegiatan.',
                'に行く dengan pangkal verba menambahkan tujuan kegiatan, bukan hanya tempat tujuan.'
            ],
            production: {
                prompt: 'Katakan bahwa kamu pergi ke perpustakaan dengan tujuan meminjam buku.',
                sample: '図書館[としょかん]へ本[ほん]を借[か]りに行[い]きます。',
                translation: 'Saya pergi ke perpustakaan untuk meminjam buku.',
                note: 'Pilih verba sesuai tindakan yang ingin disampaikan dan periksa kelompoknya sebelum mengubah akhiran.'
            }
        },
        questionFeedback: [
            [
                "を menandai objek, bukan tujuan pergi setelah 買い物.",
                "で tidak menandai tujuan kegiatan perjalanan ini; gunakan に.",
                "が tidak menghubungkan kegiatan tujuan dengan 行きます.",
                "Tepat. 買い物に行きます berarti pergi untuk berbelanja."
            ],
            [
                "Tepat. 公園へ menyebut tempat tujuan dan 散歩に menyebut kegiatannya.",
                "散歩を行きます salah susunan; tujuan kegiatan memakai 散歩に行きます.",
                "が membuat 散歩 seolah subjek pergi; gunakan に untuk tujuan kegiatan.",
                "散歩で tidak menyatakan tujuan kegiatan; gunakan 公園へ散歩に行きます."
            ],
            [
                "と tidak menandai ski sebagai tujuan perjalanan.",
                "Tepat. スキーに行きます menyatakan pergi untuk bermain ski.",
                "を tidak menandai kegiatan tujuan sebelum 行きます.",
                "が tidak menandai tujuan kegiatan ini; gunakan に."
            ]
        ]
    },
    G071: {
        teaching: {
            goal: 'Menyatakan tindakan yang dilakukan sebelum tindakan lain.',
            situation: 'Kamu menjelaskan kebiasaan mencuci tangan sebelum makan. Kamu dapat mengatakannya dengan:',
            meaning: 'Gunakan bentuk kamus kata kerja + 前[まえ]に untuk mengatakan “sebelum melakukan sesuatu”. Bagian sebelum 前に menyebut kegiatan yang menjadi patokan; kegiatan pada kalimat utama terjadi lebih dahulu. Pola ini tidak memerlukan bentuk lampau walaupun kedua kegiatan dibicarakan sebagai rutinitas atau rencana.',
            meaningSpotlight: {
                heading: 'Menyatakan tindakan yang dilakukan sebelum tindakan lain',
                interpretation: 'Pada kalimat ini, mencuci tangan dilakukan sebelum makan. 食べる adalah bentuk kamus yang menerangkan 前, sementara 洗います merupakan tindakan utama yang terjadi lebih dulu. Jangan mengubahnya menjadi 食べます前に karena 前に membutuhkan bentuk biasa yang tepat.'
            },
            formation: {
                steps: [
                    {
                        from: '寝[ね]る',
                        to: '寝[ね]る前[まえ]に',
                        note: 'Letakkan bentuk kamus kata kerja sebelum 前に.'
                    }
                ],
                rows: [
                    {
                        base: '書[か]く',
                        formed: '書[か]く前[まえ]に',
                        note: 'Kelompok I (く): contoh pembentukan V辞書形＋前に untuk kata kerja “menulis”.'
                    },
                    {
                        base: '読[よ]む',
                        formed: '読[よ]む前[まえ]に',
                        note: 'Kelompok I (む): contoh pembentukan V辞書形＋前に untuk kata kerja “membaca”.'
                    },
                    {
                        base: '食[た]べる',
                        formed: '食[た]べる前[まえ]に',
                        note: 'Kelompok II: contoh pembentukan V辞書形＋前に untuk kata kerja “makan”.'
                    },
                    {
                        base: 'する',
                        formed: 'する前[まえ]に',
                        note: 'Kelompok III (する): contoh pembentukan V辞書形＋前に untuk kata kerja “melakukan”.'
                    },
                    {
                        base: '来[く]る',
                        formed: '来[く]る前[まえ]に',
                        note: 'Kelompok III (来る): contoh pembentukan V辞書形＋前に untuk kata kerja “datang”.'
                    }
                ],
                note: 'Gunakan V辞書形 + 前に: 食べる前に, 行く前に, 勉強する前に. Perhatikan bahwa yang dipakai adalah bentuk kamus dari masing-masing kelompok, bukan bentuk ます. Tabel di bawah memperlihatkan Kelompok I, II, III (する dan 来る).'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu menjelaskan kebiasaan mencuci tangan sebelum makan.',
                    ja: '食[た]べる前[まえ]に手[て]を洗[あら]います。',
                    translation: 'Saya mencuci tangan sebelum makan.',
                    note: '食べる前に menempatkan cuci tangan sebelum makan.'
                },
                {
                    kind: 'dialogue',
                    context: 'Percakapan singkat yang memakai pola dalam interaksi.',
                    ja: 'A：いつ薬[くすり]を飲[の]みますか。\nB：寝[ね]る前[まえ]に飲[の]みます。',
                    translation: 'A: Kapan minum obat? B: Sebelum tidur.',
                    note: '寝る前に menjawab waktu meminum obat dengan patokan sebelum tidur.'
                },
                {
                    kind: 'reading',
                    context: 'Cuplikan pendek untuk melihat pola dalam beberapa kalimat.',
                    ja: '家[いえ]を出[で]る前[まえ]に朝[あさ]ご飯[はん]を食[た]べます。それから駅[えき]へ行[い]きます。',
                    translation: 'Sebelum keluar rumah saya sarapan. Setelah itu ke stasiun.',
                    note: '家を出る前に menandai waktu sarapan relatif terhadap kegiatan keluar rumah.'
                }
            ],
            usage: {
                when: 'Menyatakan tindakan yang dilakukan sebelum tindakan lain.',
                nuance: 'Tindakan setelah 前に adalah kegiatan yang benar-benar dilakukan lebih dahulu.'
            },
            mistakes: [
                {
                    wrong: '食[た]べた前[まえ]に手[て]を洗[あら]います。',
                    right: '食[た]べる前[まえ]に手[て]を洗[あら]います。',
                    reason: 'Untuk pola sederhana “sebelum melakukan”, gunakan bentuk kamus 食べる前に, bukan 食べた前に.'
                }
            ],
            contrast: {
                title: 'Perbedaan fungsi dalam konteks',
                left: {
                    ja: '食[た]べる前[まえ]に手[て]を洗[あら]います。',
                    translation: 'Saya mencuci tangan sebelum makan.',
                    note: '食べる前に memakai verba sebagai patokan kegiatan.'
                },
                right: {
                    ja: '食[た]べてから手[て]を洗[あら]います。',
                    translation: 'Saya mencuci tangan setelah makan.',
                    note: '食べてから menempatkan cuci tangan sesudah kegiatan makan selesai.'
                },
                takeaway: '前に menyatakan sebelum, てから menyatakan setelah tindakan selesai.'
            },
            summary: [
                'Menyatakan tindakan yang dilakukan sebelum tindakan lain.',
                'Gunakan V辞書形 + 前に untuk kegiatan yang menjadi patokan waktu.',
                '前に menyatakan sebelum, てから menyatakan setelah tindakan selesai.'
            ],
            production: {
                prompt: 'Katakan bahwa kamu mencuci tangan sebelum makan.',
                sample: '食[た]べる前[まえ]に手[て]を洗[あら]います。',
                translation: 'Saya mencuci tangan sebelum makan.',
                note: 'Pilih verba sesuai tindakan yang ingin disampaikan dan periksa kelompoknya sebelum mengubah akhiran.'
            }
        },
        questionFeedback: [
            [
                "Bentuk sopan 出かけます tidak langsung mendahului 前に; gunakan 出かける.",
                "Tepat. Bentuk kamus 出かける langsung diikuti 前に.",
                "Untuk “sebelum keluar”, gunakan 出かける前に, bukan 出かけた前に.",
                "Bentuk て tidak langsung diikuti 前に pada pola ini."
            ],
            [
                "Tepat. Persiapan barang dilakukan lebih dahulu, sebelum tidur.",
                "前に berarti sebelum, bukan setelah tidur.",
                "前に menyatakan urutan sebelum, bukan kegiatan yang berlangsung bersamaan.",
                "Kalimat ini melaporkan persiapan sebelum tidur dan tidak menyangkal keduanya."
            ],
            [
                "Tepat. 行く前に berarti sebelum pergi; membeli tiket dilakukan lebih dahulu.",
                "Bentuk sebelum 前に tetap kamus 行く, bukan lampau 行った.",
                "Gunakan bentuk kamus 行く sebelum 前に, bukan 行きます.",
                "の tidak disisipkan setelah verba bentuk kamus; gunakan 行く前に."
            ]
        ]
    },
    G072: {
        teaching: {
            goal: 'Menyatakan waktu sebelum suatu acara atau benda acuan.',
            situation: 'Kamu berencana bertemu teman sebelum kelas. Kamu dapat mengatakannya dengan:',
            meaning: 'Untuk menandai waktu sebelum sebuah peristiwa atau kegiatan yang disebut dengan kata benda, gunakan Nの前に. Berbeda dari Vる前に, kata benda membutuhkan の sebagai penghubung. Bentuk ini cocok untuk waktu sebelum pelajaran, ujian, makan, atau rapat.',
            meaningSpotlight: {
                heading: 'Menyatakan waktu sebelum suatu acara atau benda acuan',
                interpretation: 'Pada kalimat ini, pembicara bercakap dengan teman sebelum pelajaran dimulai. 授業 adalah acuan waktunya; の menghubungkan acuan dengan 前, dan 話します menyebut kegiatan yang dilakukan lebih awal.'
            },
            formation: {
                steps: [
                    {
                        from: '朝[あさ]ご飯[はん]',
                        to: '朝[あさ]ご飯[はん]の前[まえ]に',
                        note: 'Letakkan の di antara nomina acuan dan 前に.'
                    }
                ],
                rows: [
                    {
                        base: '朝[あさ]ご飯[はん]',
                        formed: '朝[あさ]ご飯[はん]の前[まえ]に',
                        note: '朝ご飯 adalah nomina dan membutuhkan の sebelum 前に.'
                    },
                    {
                        base: '会議[かいぎ]',
                        formed: '会議[かいぎ]の前[まえ]に',
                        note: '会議[かいぎ]の前に berarti sebelum rapat, bukan di depan ruang rapat.'
                    }
                ],
                note: 'Untuk nomina: Nの前に, misalnya 授業の前に. Untuk tindakan: Vる前に, misalnya 勉強する前に. Jangan tambahkan の langsung setelah bentuk kamus kata kerja.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu berencana bertemu teman sebelum kelas.',
                    ja: '授業[じゅぎょう]の前[まえ]に友達[ともだち]と話[はな]します。',
                    translation: 'Saya berbicara dengan teman sebelum pelajaran.',
                    note: '授業の前に menjadikan pelajaran sebagai patokan waktu.'
                },
                {
                    kind: 'dialogue',
                    context: 'Percakapan singkat yang memakai pola dalam interaksi.',
                    ja: 'A：いつ会[あ]いますか。\nB：授業[じゅぎょう]の前[まえ]に会[あ]いましょう。',
                    translation: 'A: Bertemu kapan? B: Mari bertemu sebelum kelas.',
                    note: 'の diperlukan karena 授業 adalah kata benda, bukan kata kerja bentuk kamus.'
                },
                {
                    kind: 'reading',
                    context: 'Cuplikan pendek untuk melihat pola dalam beberapa kalimat.',
                    ja: '試験[しけん]の前[まえ]に復習[ふくしゅう]します。夜[よる]は早[はや]く寝[ね]ます。',
                    translation: 'Saya mengulang pelajaran sebelum ujian. Malamnya tidur cepat.',
                    note: '試験の前に menunjukkan belajar ulang dilakukan sebelum ujian.'
                }
            ],
            usage: {
                when: 'Menyatakan waktu sebelum suatu acara atau benda acuan.',
                nuance: 'の menghubungkan kata benda dengan 前, berbeda dari kata kerja yang memakai bentuk kamus langsung.'
            },
            mistakes: [
                {
                    wrong: '授業[じゅぎょう]な前[まえ]に友達[ともだち]と話[はな]します。',
                    right: '授業[じゅぎょう]の前[まえ]に友達[ともだち]と話[はな]します。',
                    reason: '授業 adalah kata benda, sehingga penghubung sebelum 前に adalah の, bukan な.'
                }
            ],
            contrast: {
                title: 'Perbedaan fungsi dalam konteks',
                left: {
                    ja: '授業[じゅぎょう]の前[まえ]に友達[ともだち]と話[はな]します。',
                    translation: 'Saya berbicara dengan teman sebelum pelajaran.',
                    note: '授業の前に adalah patokan berupa nomina pelajaran.'
                },
                right: {
                    ja: '授業[じゅぎょう]が始[はじ]まる前[まえ]に話[はな]します。',
                    translation: 'Saya berbicara sebelum pelajaran dimulai.',
                    note: '始まる前に menggunakan kata kerja bentuk kamus sebagai acuan.'
                },
                takeaway: 'Nの前に memakai kata benda; Vる前に memakai kegiatan.'
            },
            summary: [
                'Menyatakan waktu sebelum suatu acara atau benda acuan.',
                'Gunakan Nの前に untuk patokan berupa kata benda.',
                'Nの前に memakai kata benda; Vる前に memakai kegiatan.'
            ],
            production: {
                prompt: 'Katakan bahwa kamu berbicara dengan teman sebelum pelajaran.',
                sample: '授業[じゅぎょう]の前[まえ]に友達[ともだち]と話[はな]します。',
                translation: 'Saya berbicara dengan teman sebelum pelajaran.',
                note: 'Gunakan susunan yang ditunjukkan pada bagian pembentukan; sesuaikan kata atau situasinya tanpa mengubah fungsi pola.'
            }
        },
        questionFeedback: [
            [
                "を bukan penghubung dalam pola Nの前に yang diminta.",
                "に tidak menghubungkan 旅行 dengan 前; gunakan の.",
                "で tidak menghubungkan nomina acara dengan 前に; gunakan の.",
                "Tepat. 旅行 adalah nomina, sehingga menjadi 旅行の前に."
            ],
            [
                "Tepat. 食事の前に berarti sebelum makan dengan nomina 食事.",
                "に tidak menggantikan の antara 食事 dan 前に.",
                "食事 adalah nomina, bukan sifat な; gunakan 食事の前に.",
                "ます tidak langsung melekat pada 食事; gunakan の前に."
            ],
            [
                "旅行前に dapat dipakai sebagai gabungan, tetapi 出かけるの前に salah; verba langsung diikuti 前に.",
                "Tepat. Nomina memakai 旅行の前に; verba memakai 出かける前に.",
                "旅行な前に dan 出かけます前に sama-sama tidak mengikuti pola ini.",
                "旅行を前に dapat memiliki penggunaan lain, tetapi 出かけた前に salah untuk “sebelum keluar”."
            ]
        ]
    },
    G073: {
        teaching: {
            goal: 'Menggunakan bentuk lampau biasa kata kerja atau た形.',
            situation: 'Kamu menulis catatan singkat tentang kegiatan kemarin. Kamu dapat mengatakannya dengan:',
            meaning: 'Bentuk た (た形) adalah lampau biasa kata kerja. Bentuk ini dipakai saat berbicara akrab dan sebagai dasar pola seperti たことがある atau た後で. Kelompok I memerlukan perubahan bunyi yang berbeda menurut akhir verba, sedangkan Kelompok II dan III mengikuti pola sendiri. Bentuk た bukan sekadar menempelkan た pada setiap bentuk kamus.',
            meaningSpotlight: {
                heading: 'Menggunakan bentuk lampau biasa kata kerja atau た形',
                interpretation: 'Pada kalimat ini, pembicara bercerita dalam gaya biasa bahwa ia membeli buku baru kemarin. 買った adalah bentuk lampau biasa dari 買う. Informasi waktu 昨日 mendukung pembacaan sebagai peristiwa yang sudah terjadi.'
            },
            formation: {
                steps: [
                    {
                        from: '食[た]べる',
                        to: '食[た]べた',
                        note: 'Ubah kata kerja ke た形 memakai pola perubahan seperti て形.'
                    }
                ],
                rows: [
                    {
                        base: '買[か]う',
                        formed: '買[か]った',
                        note: 'Kelompok I (う): contoh pembentukan Bentuk た untuk kata kerja “membeli”.'
                    },
                    {
                        base: '待[ま]つ',
                        formed: '待[ま]った',
                        note: 'Kelompok I (つ): contoh pembentukan Bentuk た untuk kata kerja “menunggu”.'
                    },
                    {
                        base: '帰[かえ]る',
                        formed: '帰[かえ]った',
                        note: 'Kelompok I (る): contoh pembentukan Bentuk た untuk kata kerja “pulang”.'
                    },
                    {
                        base: '読[よ]む',
                        formed: '読[よ]んだ',
                        note: 'Kelompok I (む): contoh pembentukan Bentuk た untuk kata kerja “membaca”.'
                    },
                    {
                        base: '泳[およ]ぐ',
                        formed: '泳[およ]いだ',
                        note: 'Kelompok I (ぐ): contoh pembentukan Bentuk た untuk kata kerja “berenang”.'
                    },
                    {
                        base: '書[か]く',
                        formed: '書[か]いた',
                        note: 'Kelompok I (く): contoh pembentukan Bentuk た untuk kata kerja “menulis”.'
                    },
                    {
                        base: '話[はな]す',
                        formed: '話[はな]した',
                        note: 'Kelompok I (す): contoh pembentukan Bentuk た untuk kata kerja “berbicara”.'
                    },
                    {
                        base: '遊[あそ]ぶ',
                        formed: '遊[あそ]んだ',
                        note: 'Kelompok I (ぶ): contoh pembentukan Bentuk た untuk kata kerja “bermain”.'
                    },
                    {
                        base: '死[し]ぬ',
                        formed: '死[し]んだ',
                        note: 'Kelompok I (ぬ): ぬ menjadi んで/んだ; contoh langka tetapi penting untuk melengkapi pola.'
                    },
                    {
                        base: '行[い]く',
                        formed: '行[い]った',
                        note: 'Kelompok I (pengecualian): 行く menjadi 行って/行った, bukan 行いて/行いた.'
                    },
                    {
                        base: '食[た]べる',
                        formed: '食[た]べた',
                        note: 'Kelompok II: contoh pembentukan Bentuk た untuk kata kerja “makan”.'
                    },
                    {
                        base: '見[み]る',
                        formed: '見[み]た',
                        note: 'Kelompok II: contoh pembentukan Bentuk た untuk kata kerja “melihat”.'
                    },
                    {
                        base: 'する',
                        formed: 'した',
                        note: 'Kelompok III (する): contoh pembentukan Bentuk た untuk kata kerja “melakukan”.'
                    },
                    {
                        base: '来[く]る',
                        formed: '来[き]た',
                        note: 'Kelompok III (来る): contoh pembentukan Bentuk た untuk kata kerja “datang”.'
                    }
                ],
                note: 'Bentuk た mengikuti perubahan yang sejajar dengan て形: 書いて → 書いた, 読んで → 読んだ. Ingat pengecualian 行く → 行った; する → した; 来る → 来た.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu menulis catatan singkat tentang kegiatan kemarin.',
                    ja: '昨日[きのう]、新[あたら]しい本[ほん]を買[か]った。',
                    translation: 'Kemarin saya membeli buku baru (gaya biasa).',
                    note: '買った adalah bentuk lampau biasa dari 買う.'
                },
                {
                    kind: 'dialogue',
                    context: 'Percakapan singkat yang memakai pola dalam interaksi.',
                    ja: 'A：昨日[きのう]、何[なに]した？\nB：映画[えいが]を見[み]た。',
                    translation: 'A: Kemarin ngapain? B: Nonton film.',
                    note: '見た menjawab pengalaman kemarin dalam gaya akrab.'
                },
                {
                    kind: 'reading',
                    context: 'Cuplikan pendek untuk melihat pola dalam beberapa kalimat.',
                    ja: '朝[あさ]、パンを食[た]べた。それから学校[がっこう]へ行[い]った。',
                    translation: 'Pagi saya makan roti. Setelah itu pergi ke sekolah.',
                    note: '食べた dan 行った menyebut kegiatan yang sudah dilakukan dalam urutan cerita.'
                }
            ],
            usage: {
                when: 'Menggunakan bentuk lampau biasa kata kerja atau た形.',
                nuance: 'Perubahannya berhubungan dengan て形: 書いて→書いた, 読んで→読んだ, 食べて→食べた, serta 行く→行った.'
            },
            mistakes: [
                {
                    wrong: '買[か]うた。',
                    right: '昨日[きのう]、新[あたら]しい本[ほん]を買[か]った。',
                    reason: 'Kata kerja 買う mengalami perubahan bunyi menjadi 買った, bukan 買うた dalam bahasa Jepang standar.'
                }
            ],
            contrast: {
                title: 'Perbedaan fungsi dalam konteks',
                left: {
                    ja: '昨日[きのう]、新[あたら]しい本[ほん]を買[か]った。',
                    translation: 'Kemarin saya membeli buku baru (gaya biasa).',
                    note: '買った adalah bentuk た untuk menceritakan masa lalu secara biasa.'
                },
                right: {
                    ja: '昨日[きのう]、本[ほん]を買[か]いました。',
                    translation: 'Kemarin saya membeli buku (sopan).',
                    note: '買いました menyampaikan tindakan yang sama dengan gaya sopan.'
                },
                takeaway: '買った dan 買いました sama-sama lampau; bedanya tingkat kesopanan.'
            },
            summary: [
                'Menggunakan bentuk lampau biasa kata kerja atau た形.',
                'Bentuk た mengikuti perubahan bunyi yang sejajar dengan て形.',
                '買った dan 買いました sama-sama lampau; bedanya tingkat kesopanan.'
            ],
            production: {
                prompt: 'Dalam gaya biasa, ceritakan bahwa kemarin kamu membeli buku baru.',
                sample: '昨日[きのう]、新[あたら]しい本[ほん]を買[か]った。',
                translation: 'Kemarin saya membeli buku baru (gaya biasa).',
                note: 'Pilih verba sesuai tindakan yang ingin disampaikan dan periksa kelompoknya sebelum mengubah akhiran.'
            }
        },
        questionFeedback: [
            [
                "行く adalah pengecualian dan menjadi いった, bukan いいた.",
                "た tidak langsung ditambahkan pada いく; gunakan いった.",
                "Tepat. Bentuk lampau biasa 行く adalah 行った, dibaca いった.",
                "いきた bukan bentuk lampau 行く; gunakan いった."
            ],
            [
                "Tepat. 読んだ melaporkan kegiatan membaca buku kemarin.",
                "読んだ adalah lampau dan きのう berarti kemarin, bukan besok.",
                "Kalimat ini positif; tidak membaca pada masa lalu memakai 読まなかった.",
                "読んだ melaporkan kegiatan lampau; ajakan dapat memakai 読みましょう."
            ],
            [
                "する adalah nonlampau, sedangkan yang diminta sudah memesan.",
                "しない menyangkal kegiatan, bukan menyatakan sudah memesan.",
                "しますた salah bentuk; bentuk biasa lampau adalah した.",
                "Tepat. 予約する menjadi 予約した dalam bentuk biasa positif lampau."
            ]
        ]
    },
    G074: {
        teaching: {
            goal: 'Menyebut identitas dalam gaya biasa menggunakan だ.',
            situation: 'Kamu menulis catatan santai tentang temanmu. Kamu dapat mengatakannya dengan:',
            meaning: 'だ adalah bentuk biasa yang dapat digunakan untuk predikat kata benda, terutama dalam pernyataan tegas atau percakapan akrab. Bentuk sopannya adalah です. Namun, dalam kalimat tanya biasa, だ kerap dihilangkan; jangan menganggap だ wajib ada pada semua kalimat yang tidak memakai です.',
            meaningSpotlight: {
                heading: 'Menyebut identitas dalam gaya biasa menggunakan だ',
                interpretation: 'Pada kalimat ini, pembicara menyebut identitas orang tersebut dalam gaya biasa. あの人は menetapkan orang yang dibahas, sedangkan 学生だ menyatakan bahwa ia pelajar. Dalam situasi formal, ganti predikat menjadi 学生です.'
            },
            formation: {
                steps: [
                    {
                        from: '先生[せんせい]です',
                        to: '先生[せんせい]だ。',
                        note: 'Letakkan だ setelah predikat kata benda dalam pernyataan biasa.'
                    }
                ],
                rows: [
                    {
                        base: '先生[せんせい]です',
                        formed: '先生[せんせい]だ。',
                        note: '先生だ adalah pernyataan identitas dalam gaya biasa.'
                    },
                    {
                        base: '休[やす]みです',
                        formed: '休[やす]みだ。',
                        note: '名詞＋だ tidak dipakai seperti akhiran verba ます.'
                    }
                ],
                note: 'Ubah predikat kata benda Nです menjadi Nだ untuk pernyataan biasa. Gunakan dengan orang yang cukup akrab; だ bukan akhiran kata kerja dan tidak ditambahkan setelah 学生です.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu menulis catatan santai tentang temanmu.',
                    ja: 'あの人[ひと]は学生[がくせい]だ。',
                    translation: 'Orang itu pelajar (gaya biasa).',
                    note: '学生だ mengidentifikasi orang itu dalam gaya pernyataan biasa.'
                },
                {
                    kind: 'dialogue',
                    context: 'Percakapan singkat yang memakai pola dalam interaksi.',
                    ja: 'A：あの人[ひと]、学生[がくせい]？\nB：うん、学生[がくせい]だよ。',
                    translation: 'A: Orang itu pelajar? B: Iya, pelajar.',
                    note: 'Dalam pertanyaan biasa, だ dapat dihilangkan; jawaban だよ menegaskan informasi.'
                },
                {
                    kind: 'reading',
                    context: 'Cuplikan pendek untuk melihat pola dalam beberapa kalimat.',
                    ja: '今日[きょう]は日曜日[にちようび]だ。学校[がっこう]は休[やす]みだ。',
                    translation: 'Hari ini Minggu. Sekolah libur.',
                    note: '日曜日だ dan 休みだ sama-sama predikat nominal dalam gaya biasa.'
                }
            ],
            usage: {
                when: 'Menyebut identitas dalam gaya biasa menggunakan だ.',
                nuance: 'Dipakai dalam percakapan akrab dan narasi, tetapi tidak selalu cocok untuk semua lawan bicara.'
            },
            mistakes: [
                {
                    wrong: '学生[がくせい]だです。',
                    right: 'あの人[ひと]は学生[がくせい]だ。',
                    reason: 'Jangan menumpuk だ dan です; pilih gaya biasa atau sopan.'
                }
            ],
            contrast: {
                title: 'Perbedaan fungsi dalam konteks',
                left: {
                    ja: 'あの人[ひと]は学生[がくせい]だ。',
                    translation: 'Orang itu pelajar (gaya biasa).',
                    note: '学生だ adalah predikat nomina dalam pernyataan biasa.'
                },
                right: {
                    ja: 'あの人[ひと]は学生[がくせい]です。',
                    translation: 'Orang itu pelajar (sopan).',
                    note: '学生です memberi kesopanan pada identitas yang sama.'
                },
                takeaway: 'だ bentuk biasa predikat kata benda; です bentuk sopan.'
            },
            summary: [
                'Menyebut identitas dalam gaya biasa menggunakan だ.',
                'Gunakan Nだ dalam pernyataan biasa; untuk situasi formal gunakan Nです.',
                'だ bentuk biasa predikat kata benda; です bentuk sopan.'
            ],
            production: {
                prompt: 'Dalam gaya biasa, nyatakan bahwa orang di sana adalah pelajar.',
                sample: 'あの人[ひと]は学生[がくせい]だ。',
                translation: 'Orang itu pelajar (gaya biasa).',
                note: 'Gunakan susunan yang ditunjukkan pada bagian pembentukan; sesuaikan kata atau situasinya tanpa mengubah fungsi pola.'
            }
        },
        questionFeedback: [
            [
                "た bukan kopula biasa positif setelah nomina; gunakan だ.",
                "る tidak ditambahkan pada nomina 休み sebagai predikat.",
                "な tidak mengakhiri predikat nominal positif biasa ini; gunakan だ.",
                "Tepat. 休みだ adalah predikat nominal biasa positif nonlampau."
            ],
            [
                "Tepat. 切符だ menyatakan “ini tiket” dalam ragam biasa.",
                "る tidak menjadi akhir predikat nomina 切符.",
                "ます dipakai pada pangkal verba, bukan langsung setelah 切符.",
                "な tidak menjadi kopula pernyataan nominal ini; gunakan だ."
            ],
            [
                "ホテル bukan verba yang memakai ます; gunakan ホテルだ.",
                "Tepat. ここはホテルだ adalah pernyataan nominal ragam biasa.",
                "た bukan kopula nominal positif; gunakan だ.",
                "ホテルでた tidak membentuk predikat nominal; gunakan ホテルだ."
            ]
        ]
    },
    G075: {
        teaching: {
            goal: 'Membentuk て形 sebagai penghubung berbagai pola kerja.',
            situation: 'Kamu mempelajari cara mengubah kata kerja sebelum memberi permintaan. Kamu dapat mengatakannya dengan:',
            meaning: 'て形 adalah bentuk penghubung kata kerja yang digunakan sebelum berbagai pola, antara lain てください, てもいいです, dan ています. Kelompok I memiliki beberapa perubahan bunyi sesuai akhir kata kerja, sehingga tidak cukup mengganti semua akhiran menjadi て. Kelompok II serta する dan 来る mengikuti pembentukan yang lebih sederhana atau tidak beraturan.',
            meaningSpotlight: {
                heading: 'Membentuk て形 sebagai penghubung berbagai pola kerja',
                interpretation: 'Pada kalimat ini, 書いて adalah て形 dari 書く dan diikuti ください untuk meminta seseorang menuliskan nama. Bentuk 書いて memperlihatkan perubahan く → いて. Fungsi permintaan berasal dari ください yang datang setelah bentuk itu.'
            },
            formation: {
                steps: [
                    {
                        from: '書[か]く',
                        to: '書[か]いて',
                        note: 'Bentuk て形 sesuai kelompok verba dan perubahan bunyinya.'
                    }
                ],
                rows: [
                    {
                        base: '買[か]う',
                        formed: '買[か]って',
                        note: 'Kelompok I (う): contoh pembentukan Bentuk て untuk kata kerja “membeli”.'
                    },
                    {
                        base: '待[ま]つ',
                        formed: '待[ま]って',
                        note: 'Kelompok I (つ): contoh pembentukan Bentuk て untuk kata kerja “menunggu”.'
                    },
                    {
                        base: '帰[かえ]る',
                        formed: '帰[かえ]って',
                        note: 'Kelompok I (る): contoh pembentukan Bentuk て untuk kata kerja “pulang”.'
                    },
                    {
                        base: '読[よ]む',
                        formed: '読[よ]んで',
                        note: 'Kelompok I (む): contoh pembentukan Bentuk て untuk kata kerja “membaca”.'
                    },
                    {
                        base: '泳[およ]ぐ',
                        formed: '泳[およ]いで',
                        note: 'Kelompok I (ぐ): contoh pembentukan Bentuk て untuk kata kerja “berenang”.'
                    },
                    {
                        base: '書[か]く',
                        formed: '書[か]いて',
                        note: 'Kelompok I (く): contoh pembentukan Bentuk て untuk kata kerja “menulis”.'
                    },
                    {
                        base: '話[はな]す',
                        formed: '話[はな]して',
                        note: 'Kelompok I (す): contoh pembentukan Bentuk て untuk kata kerja “berbicara”.'
                    },
                    {
                        base: '遊[あそ]ぶ',
                        formed: '遊[あそ]んで',
                        note: 'Kelompok I (ぶ): contoh pembentukan Bentuk て untuk kata kerja “bermain”.'
                    },
                    {
                        base: '死[し]ぬ',
                        formed: '死[し]んで',
                        note: 'Kelompok I (ぬ): ぬ menjadi んで/んだ; contoh langka tetapi penting untuk melengkapi pola.'
                    },
                    {
                        base: '行[い]く',
                        formed: '行[い]って',
                        note: 'Kelompok I (pengecualian): 行く menjadi 行って/行った, bukan 行いて/行いた.'
                    },
                    {
                        base: '食[た]べる',
                        formed: '食[た]べて',
                        note: 'Kelompok II: contoh pembentukan Bentuk て untuk kata kerja “makan”.'
                    },
                    {
                        base: '見[み]る',
                        formed: '見[み]て',
                        note: 'Kelompok II: contoh pembentukan Bentuk て untuk kata kerja “melihat”.'
                    },
                    {
                        base: 'する',
                        formed: 'して',
                        note: 'Kelompok III (する): contoh pembentukan Bentuk て untuk kata kerja “melakukan”.'
                    },
                    {
                        base: '来[く]る',
                        formed: '来[き]て',
                        note: 'Kelompok III (来る): contoh pembentukan Bentuk て untuk kata kerja “datang”.'
                    }
                ],
                note: 'Pelajari pola perubahan Kelompok I menurut akhiran: う・つ・る→って, む・ぶ・ぬ→んで, く→いて, ぐ→いで, す→して. Pengecualian 行く→行って. Kelompok II: hilangkan る lalu tambah て; Kelompok III: して dan 来て.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu mempelajari cara mengubah kata kerja sebelum memberi permintaan.',
                    ja: 'ここに名前[なまえ]を書[か]いてください。',
                    translation: 'Tolong tulis nama di sini.',
                    note: '書く berubah menjadi 書いて karena berakhir く sebelum て.'
                },
                {
                    kind: 'dialogue',
                    context: 'Percakapan singkat yang memakai pola dalam interaksi.',
                    ja: 'A：ここに座[すわ]ってもいいですか。\nB：はい、どうぞ。',
                    translation: 'A: Boleh duduk di sini? B: Silakan.',
                    note: '座って adalah て形 yang dipakai sebelum pola meminta izin.'
                },
                {
                    kind: 'reading',
                    context: 'Cuplikan pendek untuk melihat pola dalam beberapa kalimat.',
                    ja: '朝[あさ]起[お]きて、顔[かお]を洗[あら]います。それから朝[あさ]ご飯[はん]を食[た]べます。',
                    translation: 'Saya bangun pagi dan mencuci muka. Setelah itu sarapan.',
                    note: '起きて menghubungkan kegiatan bangun dengan rangkaian aktivitas pagi.'
                }
            ],
            usage: {
                when: 'Membentuk て形 sebagai penghubung berbagai pola kerja.',
                nuance: 'Perubahan bunyi bergantung kelompok verba; 行く memiliki て形 khusus 行って.'
            },
            mistakes: [
                {
                    wrong: '書[か]くてください。',
                    right: 'ここに名前[なまえ]を書[か]いてください。',
                    reason: '書く membentuk て形 書いて, bukan 書くて.'
                }
            ],
            contrast: {
                title: 'Perbedaan fungsi dalam konteks',
                left: {
                    ja: 'ここに名前[なまえ]を書[か]いてください。',
                    translation: 'Tolong tulis nama di sini.',
                    note: '書いて adalah bentuk penghubung sebelum permintaan ください.'
                },
                right: {
                    ja: '名前[なまえ]を書[か]きます。',
                    translation: 'Saya menulis nama.',
                    note: '書きます sudah menjadi predikat sopan; tidak dipakai sebelum ください.'
                },
                takeaway: '書きます adalah bentuk sopan biasa; 書いて dapat disambung ke pola lain.'
            },
            summary: [
                'Membentuk て形 sebagai penghubung berbagai pola kerja.',
                'Ingat lima pola utama て形 Kelompok I serta bentuk tidak beraturan.',
                '書きます adalah bentuk sopan biasa; 書いて dapat disambung ke pola lain.'
            ],
            production: {
                prompt: 'Minta seseorang menulis nama di sini dengan pola てください.',
                sample: 'ここに名前[なまえ]を書[か]いてください。',
                translation: 'Tolong tulis nama di sini.',
                note: 'Pilih verba sesuai tindakan yang ingin disampaikan dan periksa kelompoknya sebelum mengubah akhiran.'
            }
        },
        questionFeedback: [
            [
                "まつ tidak langsung ditambahi て; akhir つ berubah menjadi って.",
                "Tepat. まつ menjadi まって pada bentuk て.",
                "まちて bukan bentuk て standar; gunakan まって.",
                "んで dipakai pada akhiran lain seperti む; まつ menjadi まって."
            ],
            [
                "Tepat. 読んで menghubungkan membaca dengan kegiatan menulis berikutnya.",
                "Bentuk て sendiri tidak menentukan lampau; waktu mengikuti predikat akhir 書きます.",
                "読んで tidak menyangkal membaca; bentuk negatifnya memakai 読まない.",
                "Bentuk ini penghubung kegiatan, bukan ajakan seperti 読みましょう."
            ],
            [
                "Tepat. する menjadi して dan 来る menjadi 来て sebelum ください.",
                "するて dan 来るて salah; bentuk て yang benar adalah して dan 来て.",
                "した dan 来た adalah bentuk lampau, bukan bentuk て untuk permintaan ini.",
                "すて dan くて bukan bentuk て dari する dan 来る; gunakan して dan きて."
            ]
        ]
    },
    G076: {
        teaching: {
            goal: 'Menyusun urutan kegiatan dengan て形.',
            situation: 'Kamu menceritakan rutinitas setelah bangun tidur. Kamu dapat mengatakannya dengan:',
            meaning: 'Vて、Vます menghubungkan tindakan yang dilakukan secara berurutan dalam satu rangkaian. Bentuk て tidak sendiri menunjukkan masa lampau; waktu keseluruhan sering ditentukan oleh predikat terakhir. Pola ini berguna untuk menggambarkan rutinitas atau langkah-langkah kegiatan tanpa terus mengulang それから.',
            meaningSpotlight: {
                heading: 'Menyusun urutan kegiatan dengan て形',
                interpretation: 'Pada kalimat ini, pembicara lebih dulu bangun lalu mencuci muka. 起きて menghubungkan kegiatan awal ke tindakan berikutnya, sedangkan 洗います menutup kalimat dengan gaya sopan dan waktu nonlampau.'
            },
            formation: {
                steps: [
                    {
                        from: '食[た]べる',
                        to: '食[た]べて、出[で]かけます。',
                        note: 'Ubah verba pertama ke て形, lalu sambungkan verba terakhir dalam bentuk sesuai konteks.'
                    }
                ],
                rows: [
                    {
                        base: '書[か]く',
                        formed: '書[か]いて、休[やす]みます。',
                        note: 'Kelompok I (く): contoh pembentukan Urutan dengan て形 untuk kata kerja “menulis”.'
                    },
                    {
                        base: '読[よ]む',
                        formed: '読[よ]んで、休[やす]みます。',
                        note: 'Kelompok I (む): contoh pembentukan Urutan dengan て形 untuk kata kerja “membaca”.'
                    },
                    {
                        base: '食[た]べる',
                        formed: '食[た]べて、休[やす]みます。',
                        note: 'Kelompok II: contoh pembentukan Urutan dengan て形 untuk kata kerja “makan”.'
                    },
                    {
                        base: 'する',
                        formed: 'して、休[やす]みます。',
                        note: 'Kelompok III (する): contoh pembentukan Urutan dengan て形 untuk kata kerja “melakukan”.'
                    },
                    {
                        base: '来[く]る',
                        formed: '来[き]て、休[やす]みます。',
                        note: 'Kelompok III (来る): contoh pembentukan Urutan dengan て形 untuk kata kerja “datang”.'
                    }
                ],
                note: 'Ubah verba pertama ke て形, ikuti dengan jeda/koma, lalu lanjutkan verba berikutnya. Bentuk terakhir dapat berubah menjadi ました bila seluruh rangkaian diceritakan sebagai pengalaman lampau. Tabel di bawah memperlihatkan Kelompok I, II, III (する dan 来る).'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu menceritakan rutinitas setelah bangun tidur.',
                    ja: '朝[あさ]起[お]きて、顔[かお]を洗[あら]います。',
                    translation: 'Pagi saya bangun lalu mencuci muka.',
                    note: '起きて menghubungkan tindakan awal dengan kegiatan cuci muka.'
                },
                {
                    kind: 'dialogue',
                    context: 'Percakapan singkat yang memakai pola dalam interaksi.',
                    ja: 'A：朝[あさ]、何[なに]をしますか。\nB：シャワーを浴[あ]びて、朝[あさ]ご飯[はん]を食[た]べます。',
                    translation: 'A: Pagi melakukan apa? B: Mandi lalu sarapan.',
                    note: '浴びて mengawali rangkaian kegiatan pagi sebelum sarapan.'
                },
                {
                    kind: 'reading',
                    context: 'Cuplikan pendek untuk melihat pola dalam beberapa kalimat.',
                    ja: '駅[えき]へ行[い]って、電車[でんしゃ]に乗[の]ります。会社[かいしゃ]で働[はたら]きます。',
                    translation: 'Saya pergi ke stasiun lalu naik kereta. Saya bekerja di kantor.',
                    note: '行って menghubungkan pergi ke stasiun dengan naik kereta berikutnya.'
                }
            ],
            usage: {
                when: 'Menyusun urutan kegiatan dengan て形.',
                nuance: 'Bentuk waktu dan kesopanan umumnya ditentukan oleh verba terakhir.'
            },
            mistakes: [
                {
                    wrong: '起[お]きますて、洗[あら]います。',
                    right: '朝[あさ]起[お]きて、顔[かお]を洗[あら]います。',
                    reason: 'Kata kerja pertama harus diubah ke て形: 起きて, bukan 起きますて.'
                }
            ],
            contrast: {
                title: 'Perbedaan fungsi dalam konteks',
                left: {
                    ja: '朝[あさ]起[お]きて、顔[かお]を洗[あら]います。',
                    translation: 'Pagi saya bangun lalu mencuci muka.',
                    note: '起きて mengaitkan dua kegiatan dalam rangkaian.'
                },
                right: {
                    ja: '朝[あさ]起[お]きます。顔[かお]を洗[あら]います。',
                    translation: 'Pagi saya bangun. Saya mencuci muka.',
                    note: '起きます memisahkan kegiatan sebagai pernyataan sopan tersendiri.'
                },
                takeaway: 'Bentuk て mengalirkan beberapa kegiatan menjadi satu rangkaian.'
            },
            summary: [
                'Menyusun urutan kegiatan dengan て形.',
                'Gunakan て形 untuk menghubungkan tindakan berurutan.',
                'Bentuk て mengalirkan beberapa kegiatan menjadi satu rangkaian.'
            ],
            production: {
                prompt: 'Ceritakan urutan kegiatan pagi: bangun, lalu mencuci muka.',
                sample: '朝[あさ]起[お]きて、顔[かお]を洗[あら]います。',
                translation: 'Pagi saya bangun lalu mencuci muka.',
                note: 'Pilih verba sesuai tindakan yang ingin disampaikan dan periksa kelompoknya sebelum mengubah akhiran.'
            }
        },
        questionFeedback: [
            [
                "読むます bukan bentuk penghubung; 読む berubah menjadi 読んで.",
                "ます tidak langsung ditempeli て; gunakan 読んで.",
                "読んだです bukan bentuk penghubung dua kegiatan; gunakan 読んで.",
                "Tepat. 読んで menghubungkan membaca surel dengan menulis balasan."
            ],
            [
                "Tepat. 電話して menghubungkan tindakan; 聞きました menempatkan rangkaian pada masa lampau.",
                "電話しますて salah bentuk; gunakan 電話して meskipun predikat akhir lampau.",
                "電話したて tidak menjadi penghubung rangkaian ini; gunakan 電話して.",
                "電話しましてた salah susunan dan 聞きます tidak memberi bentuk lampau yang diminta."
            ],
            [
                "買います tidak langsung ditambah て; gunakan 買って.",
                "Tepat. 買って menyambungkan membeli hadiah dengan menyerahkannya.",
                "買う berubah menjadi 買って dalam bahasa Jepang standar, bukan 買うて.",
                "買ったです bukan penghubung tindakan; gunakan 買って."
            ]
        ]
    },
    G077: {
        teaching: {
            goal: 'Menegaskan bahwa tindakan kedua terjadi setelah tindakan pertama selesai.',
            situation: 'Kamu menjelaskan kapan mengerjakan tugas. Kamu dapat mengatakannya dengan:',
            meaning: 'Pola Vてから berarti “setelah melakukan V, baru ...”. Dibandingkan urutan biasa Vて、Vます, bentuk ini lebih menekankan bahwa kegiatan pertama selesai sebelum kegiatan kedua dimulai. Karena itu, cocok untuk menyampaikan kebiasaan dengan syarat urutan yang jelas.',
            meaningSpotlight: {
                heading: 'Menegaskan bahwa tindakan kedua terjadi setelah tindakan pertama selesai',
                interpretation: 'Pada kalimat ini, pembicara mengerjakan PR setelah selesai makan malam. 食べてから menetapkan titik setelah makan sebagai awal kegiatan berikutnya, bukan sekadar menyebut dua kegiatan yang terjadi berdekatan.'
            },
            formation: {
                steps: [
                    {
                        from: '終[お]わる',
                        to: '終[お]わってから',
                        note: 'Ubah tindakan pertama ke て形 lalu tambahkan から.'
                    }
                ],
                rows: [
                    {
                        base: '書[か]く',
                        formed: '書[か]いてから',
                        note: 'Kelompok I (く): contoh pembentukan Vてから untuk kata kerja “menulis”.'
                    },
                    {
                        base: '読[よ]む',
                        formed: '読[よ]んでから',
                        note: 'Kelompok I (む): contoh pembentukan Vてから untuk kata kerja “membaca”.'
                    },
                    {
                        base: '食[た]べる',
                        formed: '食[た]べてから',
                        note: 'Kelompok II: contoh pembentukan Vてから untuk kata kerja “makan”.'
                    },
                    {
                        base: 'する',
                        formed: 'してから',
                        note: 'Kelompok III (する): contoh pembentukan Vてから untuk kata kerja “melakukan”.'
                    },
                    {
                        base: '来[く]る',
                        formed: '来[き]てから',
                        note: 'Kelompok III (来る): contoh pembentukan Vてから untuk kata kerja “datang”.'
                    }
                ],
                note: 'Ubah verba pertama ke て形 lalu tambahkan から: 食べる → 食べてから. Perubahan て形 tetap mengikuti kelompok kata kerja dan pengecualian yang sama seperti pada G075. Tabel di bawah memperlihatkan Kelompok I, II, III (する dan 来る).'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu menjelaskan kapan mengerjakan tugas.',
                    ja: '晩[ばん]ご飯[はん]を食[た]べてから、宿題[しゅくだい]をします。',
                    translation: 'Saya mengerjakan PR setelah makan malam.',
                    note: '食べてから menegaskan PR dikerjakan setelah makan malam selesai.'
                },
                {
                    kind: 'dialogue',
                    context: 'Percakapan singkat yang memakai pola dalam interaksi.',
                    ja: 'A：いつお風呂[ふろ]に入[はい]りますか。\nB：ご飯[はん]を食[た]べてからです。',
                    translation: 'A: Kapan mandi? B: Setelah makan.',
                    note: 'Jawaban てからです mengacu pada awal kegiatan sesudah makan.'
                },
                {
                    kind: 'reading',
                    context: 'Cuplikan pendek untuk melihat pola dalam beberapa kalimat.',
                    ja: '学校[がっこう]が終[お]わってから、図書館[としょかん]へ行[い]きます。そこで勉強[べんきょう]します。',
                    translation: 'Setelah sekolah selesai saya pergi ke perpustakaan. Saya belajar di sana.',
                    note: '終わってから menandai sekolah selesai lebih dahulu sebelum pergi ke perpustakaan.'
                }
            ],
            usage: {
                when: 'Menegaskan bahwa tindakan kedua terjadi setelah tindakan pertama selesai.',
                nuance: 'Pola ini menekankan bahwa tindakan pertama mendahului tindakan kedua.'
            },
            mistakes: [
                {
                    wrong: '食[た]べるから宿題[しゅくだい]をします。',
                    right: '晩[ばん]ご飯[はん]を食[た]べてから、宿題[しゅくだい]をします。',
                    reason: '食べるから berarti “karena makan”, bukan “setelah makan”; gunakan 食べてから.'
                }
            ],
            contrast: {
                title: 'Perbedaan fungsi dalam konteks',
                left: {
                    ja: '晩[ばん]ご飯[はん]を食[た]べてから、宿題[しゅくだい]をします。',
                    translation: 'Saya mengerjakan PR setelah makan malam.',
                    note: 'てから menekankan bahwa makan harus selesai sebelum PR.'
                },
                right: {
                    ja: '晩[ばん]ご飯[はん]を食[た]べる前[まえ]に宿題[しゅくだい]をします。',
                    translation: 'Saya mengerjakan PR sebelum makan malam.',
                    note: '食べる前に menempatkan pengerjaan PR sebelum makan malam, kebalikan dari 食べてから.'
                },
                takeaway: 'てから menunjukkan sesudah, 前に menunjukkan sebelum.'
            },
            summary: [
                'Menegaskan bahwa tindakan kedua terjadi setelah tindakan pertama selesai.',
                'Gunakan Vてから ketika tindakan pertama perlu selesai lebih dahulu.',
                'てから menunjukkan sesudah, 前に menunjukkan sebelum.'
            ],
            production: {
                prompt: 'Katakan bahwa kamu mengerjakan PR sesudah selesai makan malam.',
                sample: '晩[ばん]ご飯[はん]を食[た]べてから、宿題[しゅくだい]をします。',
                translation: 'Saya mengerjakan PR setelah makan malam.',
                note: 'Pilih verba sesuai tindakan yang ingin disampaikan dan periksa kelompoknya sebelum mengubah akhiran.'
            }
        },
        questionFeedback: [
            [
                "電話するから berarti karena menelepon, bukan setelah menelepon.",
                "電話したから menyatakan alasan berupa kegiatan lampau, bukan pola “setelah” yang diminta.",
                "Tepat. 電話してから berarti sesudah menelepon, lalu keluar.",
                "電話しますから menyatakan alasan secara sopan, bukan urutan てから."
            ],
            [
                "Tepat. 宿題をしてから menempatkan mengerjakan PR sebelum bermain.",
                "する前に berarti bermain sebelum mengerjakan PR; urutannya terbalik.",
                "Kalimat ini mengerjakan PR setelah bermain, bukan sebaliknya.",
                "しますからて salah susunan; gunakan してから."
            ],
            [
                "まで berarti sampai dan tidak mengikuti 読んで dalam pola “setelah” ini.",
                "より menyatakan perbandingan, bukan urutan setelah membaca.",
                "Untuk “setelah”, gunakan 読んでから; まえ tidak mengikuti bentuk て seperti ini.",
                "Tepat. 読んでから menempatkan membaca pesan sebelum menulis balasan."
            ]
        ]
    },
    G078: {
        teaching: {
            goal: 'Menyebut contoh beberapa kegiatan dengan たり〜たりする.',
            situation: 'Kamu menceritakan aktivitas akhir pekan tanpa menyebut semuanya. Kamu dapat mengatakannya dengan:',
            meaning: 'Pola Vたり、Vたりします menyebut beberapa kegiatan sebagai contoh dari apa yang dilakukan. Daftarnya tidak harus lengkap, dan urutan kegiatan bukan inti maknanya. Pola ini dibentuk dari た形 + り, kemudian ditutup dengan します atau bentuk waktu lain yang sesuai.',
            meaningSpotlight: {
                heading: 'Menyebut contoh beberapa kegiatan dengan たり〜たりする',
                interpretation: 'Pada kalimat ini, pembicara memberi contoh kegiatan saat libur: membaca dan menonton film. たり menunjukkan bahwa masih mungkin ada kegiatan lain dan tidak mewajibkan urutannya membaca lebih dulu.'
            },
            formation: {
                steps: [
                    {
                        from: '食[た]べた',
                        to: '食[た]べたり',
                        note: 'Buat masing-masing contoh kegiatan menjadi Vた＋り, lalu akhiri dengan します atau する.'
                    }
                ],
                rows: [
                    {
                        base: '書[か]く',
                        formed: '書[か]いたりします。',
                        note: 'Kelompok I (く): contoh pembentukan Vたり untuk kata kerja “menulis”.'
                    },
                    {
                        base: '読[よ]む',
                        formed: '読[よ]んだりします。',
                        note: 'Kelompok I (む): contoh pembentukan Vたり untuk kata kerja “membaca”.'
                    },
                    {
                        base: '食[た]べる',
                        formed: '食[た]べたりします。',
                        note: 'Kelompok II: contoh pembentukan Vたり untuk kata kerja “makan”.'
                    },
                    {
                        base: 'する',
                        formed: 'したりします。',
                        note: 'Kelompok III (する): contoh pembentukan Vたり untuk kata kerja “melakukan”.'
                    },
                    {
                        base: '来[く]る',
                        formed: '来[き]たりします。',
                        note: 'Kelompok III (来る): contoh pembentukan Vたり untuk kata kerja “datang”.'
                    }
                ],
                note: 'Buat た形 tiap verba lalu tambahkan り: 読む → 読んだり, 見る → 見たり. Tutup rangkaian dengan します; jika menceritakan masa lampau, gunakan しました. Tabel di bawah memperlihatkan Kelompok I, II, III (する dan 来る).'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu menceritakan aktivitas akhir pekan tanpa menyebut semuanya.',
                    ja: '休[やす]みの日[ひ]は本[ほん]を読[よ]んだり、映画[えいが]を見[み]たりします。',
                    translation: 'Saat libur, saya membaca buku, menonton film, dan sebagainya.',
                    note: '読んだり dan 見たり adalah contoh kegiatan libur, bukan daftar tertutup.'
                },
                {
                    kind: 'dialogue',
                    context: 'Percakapan singkat yang memakai pola dalam interaksi.',
                    ja: 'A：週末[しゅうまつ]は何[なに]をしますか。\nB：掃除[そうじ]したり、料理[りょうり]したりします。',
                    translation: 'A: Akhir pekan melakukan apa? B: Bersih-bersih, memasak, dan sebagainya.',
                    note: '掃除したり dan 料理したり adalah beberapa aktivitas akhir pekan.'
                },
                {
                    kind: 'reading',
                    context: 'Cuplikan pendek untuk melihat pola dalam beberapa kalimat.',
                    ja: '日曜日[にちようび]は家[いえ]で休[やす]みます。音楽[おんがく]を聞[き]いたり、ゲームをしたりします。',
                    translation: 'Minggu saya beristirahat di rumah. Saya mendengarkan musik, bermain gim, dan sebagainya.',
                    note: '聞いたり dan したり memperlihatkan dua kegiatan contoh tanpa urutan wajib.'
                }
            ],
            usage: {
                when: 'Menyebut contoh beberapa kegiatan dengan たり〜たりする.',
                nuance: 'Bentuk たり dibuat dari た形＋り, lalu diakhiri する atau bentuk turunannya.'
            },
            mistakes: [
                {
                    wrong: '読[よ]んでり、見[み]てりします。',
                    right: '休[やす]みの日[ひ]は本[ほん]を読[よ]んだり、映画[えいが]を見[み]たりします。',
                    reason: 'Gunakan bentuk た＋り: 読んだり、見たり, bukan て＋り.'
                }
            ],
            contrast: {
                title: 'Perbedaan fungsi dalam konteks',
                left: {
                    ja: '休[やす]みの日[ひ]は本[ほん]を読[よ]んだり、映画[えいが]を見[み]たりします。',
                    translation: 'Saat libur, saya membaca buku, menonton film, dan sebagainya.',
                    note: 'たり〜たり memberi contoh kegiatan, tidak wajib lengkap.'
                },
                right: {
                    ja: '本[ほん]を読[よ]んで、映画[えいが]を見[み]ます。',
                    translation: 'Saya membaca buku lalu menonton film.',
                    note: 'て menghubungkan membaca lalu menonton sebagai rangkaian kegiatan, bukan daftar contoh dengan たり.'
                },
                takeaway: 'て mengurutkan kegiatan; たり memberi beberapa contoh.'
            },
            summary: [
                'Menyebut contoh beberapa kegiatan dengan たり〜たりする.',
                'Gunakan Vた＋り untuk setiap kegiatan contoh, lalu akhiri dengan します.',
                'て mengurutkan kegiatan; たり memberi beberapa contoh.'
            ],
            production: {
                prompt: 'Sebutkan membaca dan menonton film sebagai contoh kegiatan saat libur.',
                sample: '休[やす]みの日[ひ]は本[ほん]を読[よ]んだり、映画[えいが]を見[み]たりします。',
                translation: 'Saat libur, saya membaca buku, menonton film, dan sebagainya.',
                note: 'Pilih verba sesuai tindakan yang ingin disampaikan dan periksa kelompoknya sebelum mengubah akhiran.'
            }
        },
        questionFeedback: [
            [
                "見たり dibuat dari 見た＋り, bukan 見る＋たり.",
                "て tidak diikuti り untuk pola contoh kegiatan; gunakan 見たり.",
                "ます tidak langsung diikuti たり; gunakan 見たり.",
                "Tepat. 見る menjadi 見た, lalu 見たり untuk daftar contoh kegiatan."
            ],
            [
                "Tepat. たり menyebut bernyanyi dan menari sebagai contoh kegiatan pesta.",
                "たり tidak menetapkan bahwa bernyanyi harus selesai sebelum menari.",
                "Tidak ada larangan; kalimat ini melaporkan kegiatan yang dilakukan.",
                "たり tidak menyatakan daftar terbatas hanya pada dua kegiatan itu."
            ],
            [
                "してから menetapkan mengobrol dahulu, kemudian membaca; bukan daftar contoh tanpa urutan.",
                "Tepat. 話したり dan 読んだり menyebut contoh kegiatan tanpa menetapkan urutan.",
                "話す前に menetapkan membaca sebelum mengobrol, bukan daftar contoh kegiatan.",
                "読む memiliki bentuk た 読んだ; gunakan 読んだり, bukan 読みたり."
            ]
        ]
    },
    G079: {
        teaching: {
            goal: 'Mengatakan “ketika” dengan klausa kata kerja dan とき.',
            situation: 'Kamu menjelaskan apa yang dilakukan saat punya waktu luang. Kamu dapat mengatakannya dengan:',
            meaning: 'Vるとき menghubungkan suatu kegiatan atau keadaan dengan waktu “ketika/saat ...”. Bentuk kamus sebelum とき sering menyatakan kegiatan yang belum selesai atau akan dilakukan saat acuan waktunya tiba. Bentuk たとき dapat mengubah hubungan waktunya, sehingga pemilihan bentuk tidak boleh didasarkan hanya pada terjemahan “ketika”.',
            meaningSpotlight: {
                heading: 'Mengatakan “ketika” dengan klausa kata kerja dan とき',
                interpretation: 'Pada kalimat ini, pembicara membaca buku ketika memiliki waktu luang. あるとき membangun situasi yang menjadi syarat waktu, sedangkan 読みます menyebut kegiatan yang dilakukan pada kesempatan tersebut.'
            },
            formation: {
                steps: [
                    {
                        from: '行[い]く',
                        to: '行[い]くとき',
                        note: 'Letakkan とき setelah klausa bentuk biasa yang menjadi acuan waktunya.'
                    }
                ],
                rows: [
                    {
                        base: '書[か]く',
                        formed: '書[か]くとき',
                        note: 'Kelompok I (く): contoh pembentukan Vるとき untuk kata kerja “menulis”.'
                    },
                    {
                        base: '読[よ]む',
                        formed: '読[よ]むとき',
                        note: 'Kelompok I (む): contoh pembentukan Vるとき untuk kata kerja “membaca”.'
                    },
                    {
                        base: '食[た]べる',
                        formed: '食[た]べるとき',
                        note: 'Kelompok II: contoh pembentukan Vるとき untuk kata kerja “makan”.'
                    },
                    {
                        base: 'する',
                        formed: 'するとき',
                        note: 'Kelompok III (する): contoh pembentukan Vるとき untuk kata kerja “melakukan”.'
                    },
                    {
                        base: '来[く]る',
                        formed: '来[く]るとき',
                        note: 'Kelompok III (来る): contoh pembentukan Vるとき untuk kata kerja “datang”.'
                    }
                ],
                note: 'Gunakan bentuk biasa sebelum とき: 行くとき, 食べるとき, 勉強するとき. Untuk membicarakan saat sesudah suatu tindakan selesai, bentuk たとき bisa diperlukan sesuai konteks. Tabel di bawah memperlihatkan Kelompok I, II, III (する dan 来る).'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu menjelaskan apa yang dilakukan saat punya waktu luang.',
                    ja: '時間[じかん]があるとき、本[ほん]を読[よ]みます。',
                    translation: 'Ketika ada waktu, saya membaca buku.',
                    note: 'あるとき menyebut keadaan “ketika punya waktu luang”.'
                },
                {
                    kind: 'dialogue',
                    context: 'Percakapan singkat yang memakai pola dalam interaksi.',
                    ja: 'A：いつ音楽[おんがく]を聞[き]きますか。\nB：勉強[べんきょう]するときです。',
                    translation: 'A: Kapan mendengarkan musik? B: Saat belajar.',
                    note: '勉強するとき menerangkan waktu kegiatan mendengarkan musik.'
                },
                {
                    kind: 'reading',
                    context: 'Cuplikan pendek untuk melihat pola dalam beberapa kalimat.',
                    ja: '日本[にほん]へ行[い]くとき、パスポートを持[も]って行[い]きます。忘[わす]れません。',
                    translation: 'Ketika pergi ke Jepang, saya membawa paspor. Saya tidak lupa.',
                    note: '行くとき menetapkan momen perjalanan sebagai patokan untuk membawa paspor.'
                }
            ],
            usage: {
                when: 'Mengatakan “ketika” dengan klausa kata kerja dan とき.',
                nuance: 'Vるとき dapat menunjuk waktu sebelum/selama suatu kegiatan; Vたとき sering mengacu saat/setelah terjadi, bergantung verba dan konteks.'
            },
            mistakes: [
                {
                    wrong: '時間[じかん]がありますとき、本[ほん]を読[よ]みます。',
                    right: '時間[じかん]があるとき、本[ほん]を読[よ]みます。',
                    reason: 'Sebelum とき gunakan bentuk biasa ある, bukan あります.'
                }
            ],
            contrast: {
                title: 'Perbedaan fungsi dalam konteks',
                left: {
                    ja: '時間[じかん]があるとき、本[ほん]を読[よ]みます。',
                    translation: 'Ketika ada waktu, saya membaca buku.',
                    note: 'あるとき menyebut keadaan saat punya waktu luang.'
                },
                right: {
                    ja: '本[ほん]を読[よ]む前[まえ]に勉強[べんきょう]します。',
                    translation: 'Saya belajar sebelum membaca buku.',
                    note: '前に membatasi waktu sebelum kegiatan lain, bukan ketika keadaan berlaku.'
                },
                takeaway: 'とき menandai situasi atau waktu umum; 前に khusus menyatakan sebelum.'
            },
            summary: [
                'Mengatakan “ketika” dengan klausa kata kerja dan とき.',
                'Gunakan V辞書形＋とき untuk membuat keterangan waktu berbasis tindakan.',
                'とき menandai situasi atau waktu umum; 前に khusus menyatakan sebelum.'
            ],
            production: {
                prompt: 'Katakan bahwa kamu membaca buku ketika mempunyai waktu luang.',
                sample: '時間[じかん]があるとき、本[ほん]を読[よ]みます。',
                translation: 'Ketika ada waktu, saya membaca buku.',
                note: 'Pilih verba sesuai tindakan yang ingin disampaikan dan periksa kelompoknya sebelum mengubah akhiran.'
            }
        },
        questionFeedback: [
            [
                "出かけます adalah bentuk sopan; sebelum とき gunakan 出かける.",
                "Tepat. 出かける langsung diikuti とき untuk saat hendak keluar.",
                "の tidak disisipkan antara verba bentuk biasa dan とき.",
                "出かけての tidak membentuk klausa waktu ini; gunakan 出かけるとき."
            ],
            [
                "Tepat. 分からないとき menyatakan saat tidak mengerti sebagai waktu bertanya.",
                "分からない berarti tidak mengerti, bukan sudah mengerti semuanya.",
                "とき di sini menyebut waktu bertanya, bukan tujuan menjadi guru.",
                "Kalimat ini menyatakan bertanya kepada guru, tanpa larangan."
            ],
            [
                "Tepat. 行った adalah bentuk た yang langsung mendahului とき.",
                "行きました adalah bentuk sopan dan tidak langsung mendahului とき dalam pola ini.",
                "の tidak ditambahkan setelah 行った sebelum とき.",
                "行って adalah bentuk て, bukan bentuk た yang diminta sebelum とき."
            ]
        ]
    },
    G080: {
        teaching: {
            goal: 'Menyatakan dua kegiatan yang berlangsung bersamaan dengan ながら.',
            situation: 'Kamu belajar sambil mendengarkan musik. Kamu dapat mengatakannya dengan:',
            meaning: 'Vます-stem + ながら dipakai ketika dua kegiatan berlangsung bersamaan, biasanya dilakukan oleh orang yang sama. Kegiatan sebelum ながら menjadi aktivitas pendamping, sementara predikat di akhir kalimat sering menunjukkan kegiatan utama. Tidak semua kegiatan cocok dilakukan serentak; pastikan situasinya masuk akal.',
            meaningSpotlight: {
                heading: 'Menyatakan dua kegiatan yang berlangsung bersamaan dengan ながら',
                interpretation: 'Pada kalimat ini, pembicara belajar sambil mendengarkan musik. 聞きながら memberi aktivitas pendamping yang berlangsung bersamaan dengan 勉強します. Kalimat ini tidak mengatakan musik didengarkan setelah belajar.'
            },
            formation: {
                steps: [
                    {
                        from: '歩[ある]きます',
                        to: '歩[ある]きながら',
                        note: 'Gunakan pangkal ます＋ながら untuk kegiatan pendamping.'
                    }
                ],
                rows: [
                    {
                        base: '書[か]きます',
                        formed: '書[か]きながら',
                        note: 'Kelompok I (く): contoh pembentukan Vながら untuk kata kerja “menulis”.'
                    },
                    {
                        base: '読[よ]みます',
                        formed: '読[よ]みながら',
                        note: 'Kelompok I (む): contoh pembentukan Vながら untuk kata kerja “membaca”.'
                    },
                    {
                        base: '食[た]べます',
                        formed: '食[た]べながら',
                        note: 'Kelompok II: contoh pembentukan Vながら untuk kata kerja “makan”.'
                    },
                    {
                        base: 'します',
                        formed: 'しながら',
                        note: 'Kelompok III (する): contoh pembentukan Vながら untuk kata kerja “melakukan”.'
                    },
                    {
                        base: '来[き]ます',
                        formed: '来[き]ながら',
                        note: 'Kelompok III (来る): contoh pembentukan Vながら untuk kata kerja “datang”.'
                    }
                ],
                note: 'Dari bentuk ます, hapus ます lalu tambah ながら: 聞きます → 聞きながら. Hal yang sama berlaku untuk kelompok lain, misalnya 食べながら dan 勉強しながら. Tabel di bawah memperlihatkan Kelompok I, II, III (する dan 来る).'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu belajar sambil mendengarkan musik.',
                    ja: '音楽[おんがく]を聞[き]きながら勉強[べんきょう]します。',
                    translation: 'Saya belajar sambil mendengarkan musik.',
                    note: '聞きながら menunjukkan mendengarkan musik dan belajar berlangsung bersamaan.'
                },
                {
                    kind: 'dialogue',
                    context: 'Percakapan singkat yang memakai pola dalam interaksi.',
                    ja: 'A：何[なに]をしながら歩[ある]きますか。\nB：音楽[おんがく]を聞[き]きながら歩[ある]きます。',
                    translation: 'A: Sambil apa saat berjalan? B: Sambil mendengarkan musik.',
                    note: 'Pola pertanyaan meminta jenis kegiatan yang dilakukan sambil berjalan.'
                },
                {
                    kind: 'reading',
                    context: 'Cuplikan pendek untuk melihat pola dalam beberapa kalimat.',
                    ja: '母[はは]は歌[うた]いながら料理[りょうり]します。私[わたし]は手伝[てつだ]います。',
                    translation: 'Ibu memasak sambil bernyanyi. Saya membantu.',
                    note: '歌いながら adalah aktivitas pendamping saat ibu memasak.'
                }
            ],
            usage: {
                when: 'Menyatakan dua kegiatan yang berlangsung bersamaan dengan ながら.',
                nuance: 'Kegiatan utama sering berada di bagian akhir.'
            },
            mistakes: [
                {
                    wrong: '聞[き]くながら勉強[べんきょう]します。',
                    right: '音楽[おんがく]を聞[き]きながら勉強[べんきょう]します。',
                    reason: 'Gunakan pangkal ます 聞き, bukan bentuk kamus 聞く, sebelum ながら.'
                }
            ],
            contrast: {
                title: 'Perbedaan fungsi dalam konteks',
                left: {
                    ja: '音楽[おんがく]を聞[き]きながら勉強[べんきょう]します。',
                    translation: 'Saya belajar sambil mendengarkan musik.',
                    note: '聞きながら menyatakan mendengar musik dan belajar secara bersamaan.'
                },
                right: {
                    ja: '音楽[おんがく]を聞[き]いてから勉強[べんきょう]します。',
                    translation: 'Saya belajar setelah mendengarkan musik.',
                    note: '聞いてから akan berarti selesai mendengar lebih dulu sebelum belajar.'
                },
                takeaway: 'ながら menyatakan bersamaan; てから menyatakan berurutan.'
            },
            summary: [
                'Menyatakan dua kegiatan yang berlangsung bersamaan dengan ながら.',
                'Gunakan pangkal ます＋ながら untuk kegiatan pendamping yang bersamaan.',
                'ながら menyatakan bersamaan; てから menyatakan berurutan.'
            ],
            production: {
                prompt: 'Katakan bahwa kamu belajar sambil mendengarkan musik.',
                sample: '音楽[おんがく]を聞[き]きながら勉強[べんきょう]します。',
                translation: 'Saya belajar sambil mendengarkan musik.',
                note: 'Pilih verba sesuai tindakan yang ingin disampaikan dan periksa kelompoknya sebelum mengubah akhiran.'
            }
        },
        questionFeedback: [
            [
                "聞く adalah bentuk kamus; sebelum ながら gunakan pangkal 聞き.",
                "聞いて adalah bentuk て, bukan pangkal ます untuk ながら.",
                "聞いた adalah bentuk lampau; gunakan 聞き sebelum ながら.",
                "Tepat. Pangkal 聞き dari 聞きます diikuti ながら."
            ],
            [
                "Tepat. 飲みながら話します menyatakan mengobrol sambil minum teh.",
                "飲んでから berarti mengobrol setelah minum, bukan bersamaan.",
                "飲む前に berarti mengobrol sebelum minum, bukan bersamaan.",
                "飲むながら salah bentuk; gunakan pangkal 飲み sebelum ながら."
            ],
            [
                "歩く adalah bentuk kamus; gunakan pangkal 歩き sebelum ながら.",
                "Tepat. 歩きながら berarti sambil berjalan saat mengobrol.",
                "歩いて adalah bentuk て dan tidak langsung diikuti ながら pada pola ini.",
                "歩いた adalah lampau; sebelum ながら gunakan 歩き."
            ]
        ]
    },
    G081: {
        teaching: {
            goal: 'Menawarkan bantuan dengan ましょうか.',
            situation: 'Kamu melihat teman membawa banyak barang. Kamu dapat mengatakannya dengan:',
            meaning: 'Vましょうか dapat dipakai untuk menawarkan bantuan atau mengusulkan tindakan sambil menanyakan apakah lawan bicara menginginkannya. Pada tawaran bantuan, biasanya pembicara sendiri yang akan melakukan tindakan itu. Tambahan か memberi kesempatan penerima menanggapi, tidak langsung memutuskan tindakan tanpa izin.',
            meaningSpotlight: {
                heading: 'Menawarkan bantuan dengan ましょうか',
                interpretation: 'Pada kalimat ini, pembicara melihat barang bawaan lawan bicara dan menawarkan untuk membawanya. 持ちましょうか menyatakan kesediaan membantu, bukan menanyakan apakah lawan bicara membawa barang. Jawaban yang wajar bisa berupa お願[ねが]いします atau 大丈夫[だいじょうぶ]です.'
            },
            formation: {
                steps: [
                    {
                        from: '開[あ]けます',
                        to: '開[あ]けましょうか。',
                        note: 'Ubah bentuk ます menjadi ましょうか untuk mengajukan tawaran atau usulan.'
                    }
                ],
                rows: [
                    {
                        base: '書[か]きます',
                        formed: '書[か]きましょうか。',
                        note: 'Kelompok I (く): contoh pembentukan Tawaran ましょうか untuk kata kerja “menulis”.'
                    },
                    {
                        base: '読[よ]みます',
                        formed: '読[よ]みましょうか。',
                        note: 'Kelompok I (む): contoh pembentukan Tawaran ましょうか untuk kata kerja “membaca”.'
                    },
                    {
                        base: '食[た]べます',
                        formed: '食[た]べましょうか。',
                        note: 'Kelompok II: contoh pembentukan Tawaran ましょうか untuk kata kerja “makan”.'
                    },
                    {
                        base: 'します',
                        formed: 'しましょうか。',
                        note: 'Kelompok III (する): contoh pembentukan Tawaran ましょうか untuk kata kerja “melakukan”.'
                    },
                    {
                        base: '来[き]ます',
                        formed: '来[き]ましょうか。',
                        note: 'Kelompok III (来る): contoh pembentukan Tawaran ましょうか untuk kata kerja “datang”.'
                    }
                ],
                note: 'Gunakan pangkal ます + ましょうか: 持ちます → 持ちましょうか. Berbeda dari ましょう, akhiran か menandai tawaran atau usulan dalam bentuk pertanyaan. Tabel di bawah memperlihatkan Kelompok I, II, III (する dan 来る).'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu melihat teman membawa banyak barang.',
                    ja: '荷物[にもつ]を持[も]ちましょうか。',
                    translation: 'Mau saya bawakan barangnya?',
                    note: '持ちましょうか menawarkan bantuan membawa barang bawaan.'
                },
                {
                    kind: 'dialogue',
                    context: 'Percakapan singkat yang memakai pola dalam interaksi.',
                    ja: 'A：手伝[てつだ]いましょうか。\nB：ありがとうございます。',
                    translation: 'A: Mau saya bantu? B: Terima kasih.',
                    note: '手伝いましょうか disambut ucapan terima kasih sebagai penerimaan tawaran.'
                },
                {
                    kind: 'reading',
                    context: 'Cuplikan pendek untuk melihat pola dalam beberapa kalimat.',
                    ja: 'おばあさんが重[おも]いかばんを持[も]っています。「持[も]ちましょうか」と言[い]います。',
                    translation: 'Seorang nenek membawa tas berat. Saya berkata, “Mau saya bawakan?”',
                    note: 'Tawaran muncul karena pembicara melihat seseorang membawa tas berat.'
                }
            ],
            usage: {
                when: 'Menawarkan bantuan dengan ましょうか.',
                nuance: 'Bisa juga dipakai untuk usulan bersama, bergantung pelaku dan situasi.'
            },
            mistakes: [
                {
                    wrong: '持[も]ちますか。',
                    right: '荷物[にもつ]を持[も]ちましょうか。',
                    reason: 'Dalam konteks tawaran bantuan ini, gunakan 持ちましょうか agar jelas pembicara menawarkan diri. 持ちますか saja dapat dipahami sebagai pertanyaan apakah lawan bicara akan membawa barang.'
                }
            ],
            contrast: {
                title: 'Perbedaan fungsi dalam konteks',
                left: {
                    ja: '荷物[にもつ]を持[も]ちましょうか。',
                    translation: 'Mau saya bawakan barangnya?',
                    note: '持ちましょうか menawarkan pembicara membantu membawa tas.'
                },
                right: {
                    ja: '荷物[にもつ]を持[も]ちましょう。',
                    translation: 'Mari kita bawa barangnya.',
                    note: '持ちましょう mengajak melakukan tindakan membawa barang bersama, tanpa pertanyaan tawaran か.'
                },
                takeaway: 'ましょう mengajak; ましょうか menawarkan atau mengusulkan secara bertanya.'
            },
            summary: [
                'Menawarkan bantuan dengan ましょうか.',
                'Gunakan pangkal ます＋ましょうか untuk menawarkan bantuan.',
                'ましょう mengajak; ましょうか menawarkan atau mengusulkan secara bertanya.'
            ],
            production: {
                prompt: 'Tawarkan bantuan untuk membawa barang bawaan teman.',
                sample: '荷物[にもつ]を持[も]ちましょうか。',
                translation: 'Mau saya bawakan barangnya?',
                note: 'Pilih verba sesuai tindakan yang ingin disampaikan dan periksa kelompoknya sebelum mengubah akhiran.'
            }
        },
        questionFeedback: [
            [
                "持ちませんでした menyatakan tidak membawa pada masa lampau, bukan tawaran.",
                "持ってください meminta orang lain membawa barang, bukan menawarkan bantuan Anda.",
                "Tepat. 持ちましょうか menawarkan membawakan barang untuk teman.",
                "Gunakan pangkal 持ち, bukan bentuk kamus 持つ, sebelum ましょうか."
            ],
            [
                "Tepat. 手伝いましょうか menawarkan bantuan kepada lawan bicara.",
                "手伝ってください meminta bantuan dari lawan bicara.",
                "手伝いました melaporkan sudah membantu, bukan menawarkan bantuan.",
                "手伝わないでください meminta agar lawan bicara tidak membantu."
            ],
            [
                "待つ tidak langsung diikuti ましょうか; gunakan pangkal 待ち.",
                "待ちました melaporkan sudah menunggu, bukan mengusulkan.",
                "待ちませんでした menyangkal menunggu pada masa lampau.",
                "Tepat. 待ちましょうか mengajukan usul menunggu di sini."
            ]
        ]
    },
    G082: {
        teaching: {
            goal: 'Meminta seseorang melakukan tindakan secara sopan.',
            situation: 'Kamu meminta teman menutup jendela karena dingin. Kamu dapat mengatakannya dengan:',
            meaning: 'Pola Vてください adalah permintaan sopan agar lawan bicara melakukan sesuatu. Kata kerja harus lebih dulu menjadi て形; karena perubahan て形 tidak sama untuk semua kelompok, bentuk ini perlu dipelajari berdasarkan akhir kata kerja. Bentuk tersebut sopan untuk instruksi biasa, tetapi dalam situasi yang sangat formal mungkin masih terasa cukup langsung.',
            meaningSpotlight: {
                heading: 'Meminta seseorang melakukan tindakan secara sopan',
                interpretation: 'Pada kalimat ini, pembicara meminta orang lain menutup jendela. 閉める berubah menjadi 閉めて sebagai bentuk penghubung permintaan, dan ください membuatnya menjadi permohonan. Yang diminta adalah tindakan menutup, bukan benda jendelanya.'
            },
            formation: {
                steps: [
                    {
                        from: '待[ま]つ',
                        to: '待[ま]ってください。',
                        note: 'Letakkan ください setelah て形 kata kerja yang diminta.'
                    }
                ],
                rows: [
                    {
                        base: '書[か]く',
                        formed: '書[か]いてください。',
                        note: 'Kelompok I (く): contoh pembentukan Vてください untuk kata kerja “menulis”.'
                    },
                    {
                        base: '読[よ]む',
                        formed: '読[よ]んでください。',
                        note: 'Kelompok I (む): contoh pembentukan Vてください untuk kata kerja “membaca”.'
                    },
                    {
                        base: '食[た]べる',
                        formed: '食[た]べてください。',
                        note: 'Kelompok II: contoh pembentukan Vてください untuk kata kerja “makan”.'
                    },
                    {
                        base: 'する',
                        formed: 'してください。',
                        note: 'Kelompok III (する): contoh pembentukan Vてください untuk kata kerja “melakukan”.'
                    },
                    {
                        base: '来[く]る',
                        formed: '来[き]てください。',
                        note: 'Kelompok III (来る): contoh pembentukan Vてください untuk kata kerja “datang”.'
                    }
                ],
                note: 'Ubah verba ke て形 lalu tambahkan ください: 閉める → 閉めてください. Untuk Kelompok I, perhatikan variasi seperti 待つ → 待って dan 読む → 読んで. Tabel di bawah memperlihatkan Kelompok I, II, III (する dan 来る).'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu meminta teman menutup jendela karena dingin.',
                    ja: '窓[まど]を閉[し]めてください。',
                    translation: 'Tolong tutup jendelanya.',
                    note: '閉めてください meminta tindakan menutup jendela secara sopan.'
                },
                {
                    kind: 'dialogue',
                    context: 'Percakapan singkat yang memakai pola dalam interaksi.',
                    ja: 'A：ここに名前[なまえ]を書[か]いてください。\nB：はい。',
                    translation: 'A: Tolong tulis nama di sini. B: Baik.',
                    note: '書いてください meminta lawan bicara mengisi nama pada tempat yang ditunjuk.'
                },
                {
                    kind: 'reading',
                    context: 'Cuplikan pendek untuk melihat pola dalam beberapa kalimat.',
                    ja: '教室[きょうしつ]は寒[さむ]いです。窓[まど]を閉[し]めてください。',
                    translation: 'Ruang kelas dingin. Tolong tutup jendela.',
                    note: 'Kondisi ruangan dingin memberi alasan untuk meminta jendela ditutup.'
                }
            ],
            usage: {
                when: 'Meminta seseorang melakukan tindakan secara sopan.',
                nuance: 'Untuk permintaan kepada atasan atau orang yang belum akrab, bentuk yang lebih halus mungkin diperlukan.'
            },
            mistakes: [
                {
                    wrong: '閉[し]めるください。',
                    right: '窓[まど]を閉[し]めてください。',
                    reason: 'Sebelum ください pada permintaan tindakan, ubah verba ke て形: 閉めて.'
                }
            ],
            contrast: {
                title: 'Perbedaan fungsi dalam konteks',
                left: {
                    ja: '窓[まど]を閉[し]めてください。',
                    translation: 'Tolong tutup jendelanya.',
                    note: '閉めてください meminta lawan bicara menutup jendela.'
                },
                right: {
                    ja: '窓[まど]を閉[し]めます。',
                    translation: 'Saya menutup jendela.',
                    note: '閉めます adalah pernyataan kegiatan, bukan permintaan.'
                },
                takeaway: 'ます menyatakan tindakan pembicara; てください meminta lawan bicara melakukannya.'
            },
            summary: [
                'Meminta seseorang melakukan tindakan secara sopan.',
                'Gunakan Vて＋ください untuk meminta orang melakukan tindakan.',
                'ます menyatakan tindakan pembicara; てください meminta lawan bicara melakukannya.'
            ],
            production: {
                prompt: 'Minta seseorang menutup jendela dengan sopan.',
                sample: '窓[まど]を閉[し]めてください。',
                translation: 'Tolong tutup jendelanya.',
                note: 'Pilih verba sesuai tindakan yang ingin disampaikan dan periksa kelompoknya sebelum mengubah akhiran.'
            }
        },
        questionFeedback: [
            [
                "開けます adalah bentuk sopan nonlampau; sebelum ください gunakan 開けて.",
                "開けた adalah bentuk lampau, bukan bentuk て untuk permintaan ini.",
                "Tepat. 開けてください meminta lawan bicara membuka pintu.",
                "開ける tidak langsung diikuti ください; gunakan 開けて."
            ],
            [
                "Tepat. 座ってください berarti meminta lawan bicara duduk.",
                "座る harus diubah menjadi 座って sebelum ください.",
                "座ります tidak langsung diikuti ください; gunakan 座って.",
                "座らないでください berarti tolong jangan duduk, berlawanan dengan permintaan ini."
            ],
            [
                "書く perlu diubah ke bentuk て sebelum ください.",
                "書きます tidak langsung diikuti ください dalam pola permintaan ini.",
                "書いた adalah lampau; permintaan ini memakai 書いて.",
                "Tepat. 書いてください meminta lawan bicara menulis nama."
            ]
        ]
    },
    G083: {
        teaching: {
            goal: 'Meminta dengan sopan agar seseorang tidak melakukan tindakan.',
            situation: 'Kamu berada di perpustakaan dan meminta teman tidak berbicara keras. Kamu dapat mengatakannya dengan:',
            meaning: 'Vないでください meminta orang lain tidak melakukan suatu tindakan. Bentuk ini menggabungkan negatif biasa ない dengan でください, bukan menggunakan negatif sopan ません. Dibandingkan てはいけません yang menyatakan larangan/aturan, ないでください berfokus pada permintaan pembicara agar tindakan dihindari.',
            meaningSpotlight: {
                heading: 'Meminta dengan sopan agar seseorang tidak melakukan tindakan',
                interpretation: 'Pada kalimat ini, pembicara meminta orang lain tidak berbicara keras di tempat itu. 話さない adalah bentuk negatif dari 話す; diikuti でください sehingga keseluruhannya menjadi permintaan untuk tidak melakukan kegiatan tersebut.'
            },
            formation: {
                steps: [
                    {
                        from: '入[はい]る',
                        to: '入[はい]らないでください。',
                        note: 'Ubah kata kerja ke bentuk negatif biasa Vない, lalu tambahkan でください.'
                    }
                ],
                rows: [
                    {
                        base: '書[か]く',
                        formed: '書[か]かないでください。',
                        note: 'Kelompok I (く): contoh pembentukan Vないでください untuk kata kerja “menulis”.'
                    },
                    {
                        base: '読[よ]む',
                        formed: '読[よ]まないでください。',
                        note: 'Kelompok I (む): contoh pembentukan Vないでください untuk kata kerja “membaca”.'
                    },
                    {
                        base: '買[か]う',
                        formed: '買[か]わないでください。',
                        note: 'Kelompok I (akhiran う): 買う berubah menjadi 買わない sebelum pola berikutnya; perhatikan わ, bukan あ.'
                    },
                    {
                        base: '食[た]べる',
                        formed: '食[た]べないでください。',
                        note: 'Kelompok II: contoh pembentukan Vないでください untuk kata kerja “makan”.'
                    },
                    {
                        base: 'する',
                        formed: 'しないでください。',
                        note: 'Kelompok III (する): contoh pembentukan Vないでください untuk kata kerja “melakukan”.'
                    },
                    {
                        base: '来[く]る',
                        formed: '来[こ]ないでください。',
                        note: 'Kelompok III (来る): contoh pembentukan Vないでください untuk kata kerja “datang”.'
                    }
                ],
                note: 'Buat ない形 lebih dulu, kemudian tambahkan でください: 話す → 話さない → 話さないでください. Jangan gunakan *話しませんでください*. Tabel di bawah memperlihatkan Kelompok I, II, III (する dan 来る).'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu berada di perpustakaan dan meminta teman tidak berbicara keras.',
                    ja: 'ここで大[おお]きな声[こえ]で話[はな]さないでください。',
                    translation: 'Tolong jangan berbicara keras di sini.',
                    note: '話さないでください meminta agar orang tidak berbicara keras di sini.'
                },
                {
                    kind: 'dialogue',
                    context: 'Percakapan singkat yang memakai pola dalam interaksi.',
                    ja: 'A：ここで写真[しゃしん]を撮[と]らないでください。\nB：すみません。',
                    translation: 'A: Tolong jangan mengambil foto di sini. B: Maaf.',
                    note: '撮らないでください meminta penghentian atau penghindaran kegiatan memotret.'
                },
                {
                    kind: 'reading',
                    context: 'Cuplikan pendek untuk melihat pola dalam beberapa kalimat.',
                    ja: '病院[びょういん]です。廊下[ろうか]で走[はし]らないでください。',
                    translation: 'Ini rumah sakit. Tolong jangan berlari di koridor.',
                    note: 'Larangan berlari di koridor rumah sakit disampaikan sebagai permintaan.'
                }
            ],
            usage: {
                when: 'Meminta dengan sopan agar seseorang tidak melakukan tindakan.',
                nuance: 'Bentuk ini menggabungkan negatif biasa Vない dengan でください.'
            },
            mistakes: [
                {
                    wrong: '話[はな]しませんでください。',
                    right: 'ここで大[おお]きな声[こえ]で話[はな]さないでください。',
                    reason: 'Gunakan bentuk negatif biasa 話さない sebelum でください, bukan 話しません.'
                }
            ],
            contrast: {
                title: 'Perbedaan fungsi dalam konteks',
                left: {
                    ja: 'ここで大[おお]きな声[こえ]で話[はな]さないでください。',
                    translation: 'Tolong jangan berbicara keras di sini.',
                    note: '話さないでください meminta seseorang tidak berbicara keras.'
                },
                right: {
                    ja: 'ここで話[はな]してください。',
                    translation: 'Tolong berbicara di sini.',
                    note: '話してください meminta tindakan berbicara, berlawanan dengan permintaan untuk tidak berbicara.'
                },
                takeaway: 'てください meminta melakukan, ないでください meminta tidak melakukan.'
            },
            summary: [
                'Meminta dengan sopan agar seseorang tidak melakukan tindakan.',
                'Gunakan Vない＋でください untuk meminta orang menghindari tindakan.',
                'てください meminta melakukan, ないでください meminta tidak melakukan.'
            ],
            production: {
                prompt: 'Minta seseorang agar tidak berbicara keras di tempat ini.',
                sample: 'ここで大[おお]きな声[こえ]で話[はな]さないでください。',
                translation: 'Tolong jangan berbicara keras di sini.',
                note: 'Pilih verba sesuai tindakan yang ingin disampaikan dan periksa kelompoknya sebelum mengubah akhiran.'
            }
        },
        questionFeedback: [
            [
                "Tepat. 開けないでください meminta agar pintu tidak dibuka.",
                "開けてください justru meminta pintu dibuka.",
                "なくて tidak membentuk permintaan negatif ini; gunakan ないでください.",
                "ないて salah sambungan; bentuk yang diperlukan adalah ないで."
            ],
            [
                "使ってください meminta penggunaan benda, bukan meminta jangan menggunakannya.",
                "Tepat. 使う menjadi 使わない, lalu 使わないでください.",
                "使いませんでした melaporkan tidak menggunakan pada masa lampau, bukan meminta.",
                "使う berubah menjadi 使わない, bukan 使うない."
            ],
            [
                "触る tidak langsung ditambahi ない; ubah menjadi 触らないで.",
                "Permintaan negatif memakai ないでください, bukan なくてください.",
                "Tepat. 触る adalah kelompok satu dan menjadi 触らないでください.",
                "Gunakan dasar baris あ 触ら, bukan pangkal 触り, sebelum ない."
            ]
        ]
    },
    G084: {
        teaching: {
            goal: 'Menyatakan bahwa suatu tindakan diperbolehkan.',
            situation: 'Kamu menjelaskan aturan kelas tentang penggunaan kamus. Kamu dapat mengatakannya dengan:',
            meaning: 'Vてもいいです menyatakan bahwa suatu tindakan diperbolehkan atau tidak menjadi masalah. Pola ini dibentuk dari て形 + もいいです dan dapat dipakai saat memberikan izin. Izin berbeda dari kewajiban: penerima boleh memilih melakukan tindakan itu atau tidak.',
            meaningSpotlight: {
                heading: 'Menyatakan bahwa suatu tindakan diperbolehkan',
                interpretation: 'Pada kalimat ini, pembicara menyatakan bahwa menggunakan kamus diperbolehkan. 使って adalah て形 dari 使う; もいいです mengubahnya menjadi pernyataan izin. Kalimat ini tidak menyuruh semua orang wajib memakai kamus.'
            },
            formation: {
                steps: [
                    {
                        from: '入[はい]る',
                        to: '入[はい]ってもいいです。',
                        note: 'Gunakan て形＋もいいです untuk menunjukkan izin.'
                    }
                ],
                rows: [
                    {
                        base: '書[か]く',
                        formed: '書[か]いてもいいです。',
                        note: 'Kelompok I (く): contoh pembentukan Vてもいい untuk kata kerja “menulis”.'
                    },
                    {
                        base: '読[よ]む',
                        formed: '読[よ]んでもいいです。',
                        note: 'Kelompok I (む): contoh pembentukan Vてもいい untuk kata kerja “membaca”.'
                    },
                    {
                        base: '食[た]べる',
                        formed: '食[た]べてもいいです。',
                        note: 'Kelompok II: contoh pembentukan Vてもいい untuk kata kerja “makan”.'
                    },
                    {
                        base: 'する',
                        formed: 'してもいいです。',
                        note: 'Kelompok III (する): contoh pembentukan Vてもいい untuk kata kerja “melakukan”.'
                    },
                    {
                        base: '来[く]る',
                        formed: '来[き]てもいいです。',
                        note: 'Kelompok III (来る): contoh pembentukan Vてもいい untuk kata kerja “datang”.'
                    }
                ],
                note: 'Buat て形 lalu tambahkan もいいです: 使う → 使ってもいいです. Bentuk negatif bukan dipakai untuk menyatakan “tidak wajib”; fungsi itu menggunakan なくてもいいです. Tabel di bawah memperlihatkan Kelompok I, II, III (する dan 来る).'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu menjelaskan aturan kelas tentang penggunaan kamus.',
                    ja: '辞書[じしょ]を使[つか]ってもいいです。',
                    translation: 'Boleh menggunakan kamus.',
                    note: '使ってもいいです memberi izin memakai kamus, bukan perintah.'
                },
                {
                    kind: 'dialogue',
                    context: 'Percakapan singkat yang memakai pola dalam interaksi.',
                    ja: 'A：ここに座[すわ]ってもいいですか。\nB：はい、いいですよ。',
                    translation: 'A: Boleh duduk di sini? B: Ya, silakan.',
                    note: 'いいですよ menjawab permintaan izin duduk dengan persetujuan.'
                },
                {
                    kind: 'reading',
                    context: 'Cuplikan pendek untuk melihat pola dalam beberapa kalimat.',
                    ja: 'この教室[きょうしつ]では水[みず]を飲[の]んでもいいです。でも、食[た]べ物[もの]はだめです。',
                    translation: 'Di kelas ini boleh minum air. Tetapi makanan tidak boleh.',
                    note: 'Izin minum air dibatasi oleh aturan yang melarang makanan.'
                }
            ],
            usage: {
                when: 'Menyatakan bahwa suatu tindakan diperbolehkan.',
                nuance: 'Ini bukan berarti tindakan itu wajib dilakukan.'
            },
            mistakes: [
                {
                    wrong: '辞書[じしょ]を使[つか]うもいいです。',
                    right: '辞書[じしょ]を使[つか]ってもいいです。',
                    reason: 'Sebelum もいいです gunakan て形: 使ってもいいです.'
                }
            ],
            contrast: {
                title: 'Perbedaan fungsi dalam konteks',
                left: {
                    ja: '辞書[じしょ]を使[つか]ってもいいです。',
                    translation: 'Boleh menggunakan kamus.',
                    note: 'てもいい memberi kebebasan untuk menggunakan kamus.'
                },
                right: {
                    ja: '辞書[じしょ]を使[つか]わなければなりません。',
                    translation: 'Harus menggunakan kamus.',
                    note: 'なければなりません justru mewajibkan sebuah tindakan.'
                },
                takeaway: 'てもいい menunjukkan izin; なければなりません menunjukkan kewajiban.'
            },
            summary: [
                'Menyatakan bahwa suatu tindakan diperbolehkan.',
                'Gunakan Vて＋もいいです untuk menyatakan izin.',
                'てもいい menunjukkan izin; なければなりません menunjukkan kewajiban.'
            ],
            production: {
                prompt: 'Jelaskan bahwa memakai kamus diperbolehkan.',
                sample: '辞書[じしょ]を使[つか]ってもいいです。',
                translation: 'Boleh menggunakan kamus.',
                note: 'Pilih verba sesuai tindakan yang ingin disampaikan dan periksa kelompoknya sebelum mengubah akhiran.'
            }
        },
        questionFeedback: [
            [
                "座ってはいけません melarang duduk, bukan memberi izin.",
                "くださいません bukan bentuk pemberian izin; gunakan もいいです.",
                "Tepat. 座ってもいいです memberi izin duduk di sini.",
                "座ってなりません bukan pola izin; gunakan 座ってもいいです."
            ],
            [
                "Tepat. 使ってもいいです memberi izin menggunakan lift.",
                "使ってはいけません melarang penggunaan lift.",
                "使わないでください meminta agar lift tidak digunakan.",
                "使わなければなりません mewajibkan penggunaan lift, bukan sekadar mengizinkan."
            ],
            [
                "読む adalah bentuk kamus; sebelum もいいです gunakan 読んで.",
                "読みます tidak langsung diikuti もいいです; ubah ke 読んで.",
                "読んだ adalah bentuk た, bukan bentuk て untuk izin ini.",
                "Tepat. 読んでもいいです memberi izin membaca buku ini."
            ]
        ]
    },
    G085: {
        teaching: {
            goal: 'Meminta izin dengan てもいいですか.',
            situation: 'Kamu ingin meminjam pena teman. Kamu dapat mengatakannya dengan:',
            meaning: 'Dengan menambahkan か pada Vてもいいです, pembicara meminta izin sebelum melakukan tindakan. Pola ini berguna ketika memakai barang milik orang lain, memasuki ruangan, atau melakukan hal yang aturannya belum jelas. Respons positif biasanya はい、いいですよ; jawabannya harus mengikuti tindakan yang dimintakan izin.',
            meaningSpotlight: {
                heading: 'Meminta izin dengan てもいいですか',
                interpretation: 'Pada kalimat ini, pembicara ingin memakai pena yang ditunjuk dan bertanya lebih dulu. 使ってもいいですか menanyakan apakah tindakan memakai pena diperbolehkan, bukan meminta penanya diberi pena itu sebagai barang.'
            },
            formation: {
                steps: [
                    {
                        from: '見[み]る',
                        to: '見[み]てもいいですか。',
                        note: 'Tambahkan か pada て形＋もいいです untuk meminta izin.'
                    }
                ],
                rows: [
                    {
                        base: '書[か]く',
                        formed: '書[か]いてもいいですか。',
                        note: 'Kelompok I (く): contoh pembentukan Vてもいいですか untuk kata kerja “menulis”.'
                    },
                    {
                        base: '読[よ]む',
                        formed: '読[よ]んでもいいですか。',
                        note: 'Kelompok I (む): contoh pembentukan Vてもいいですか untuk kata kerja “membaca”.'
                    },
                    {
                        base: '食[た]べる',
                        formed: '食[た]べてもいいですか。',
                        note: 'Kelompok II: contoh pembentukan Vてもいいですか untuk kata kerja “makan”.'
                    },
                    {
                        base: 'する',
                        formed: 'してもいいですか。',
                        note: 'Kelompok III (する): contoh pembentukan Vてもいいですか untuk kata kerja “melakukan”.'
                    },
                    {
                        base: '来[く]る',
                        formed: '来[き]てもいいですか。',
                        note: 'Kelompok III (来る): contoh pembentukan Vてもいいですか untuk kata kerja “datang”.'
                    }
                ],
                note: 'Susun て形 + もいいですか: 使う → 使ってもいいですか. Akhiran か berada di ujung kalimat; jangan meletakkannya di tengah pola. Tabel di bawah memperlihatkan Kelompok I, II, III (する dan 来る).'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu ingin meminjam pena teman.',
                    ja: 'このペンを使[つか]ってもいいですか。',
                    translation: 'Bolehkah saya memakai pena ini?',
                    note: '使ってもいいですか meminta persetujuan memakai pena tertentu.'
                },
                {
                    kind: 'dialogue',
                    context: 'Percakapan singkat yang memakai pola dalam interaksi.',
                    ja: 'A：窓[まど]を開[あ]けてもいいですか。\nB：はい、どうぞ。',
                    translation: 'A: Boleh membuka jendela? B: Ya, silakan.',
                    note: 'はい、どうぞ menunjukkan permintaan membuka jendela diterima.'
                },
                {
                    kind: 'reading',
                    context: 'Cuplikan pendek untuk melihat pola dalam beberapa kalimat.',
                    ja: '図書館[としょかん]で勉強[べんきょう]しています。ここで電話[でんわ]をしてもいいですか。',
                    translation: 'Saya sedang belajar di perpustakaan. Boleh menelepon di sini?',
                    note: 'Penelepon mempertanyakan izin di perpustakaan sebelum bertindak.'
                }
            ],
            usage: {
                when: 'Meminta izin dengan てもいいですか.',
                nuance: 'Jawaban dapat berupa はい、いいですよ atau penolakan yang disampaikan dengan sopan.'
            },
            mistakes: [
                {
                    wrong: '使[つか]っていいですかも。',
                    right: 'このペンを使[つか]ってもいいですか。',
                    reason: 'Urutan yang tepat adalah て＋もいいですか; か menutup pertanyaan.'
                }
            ],
            contrast: {
                title: 'Perbedaan fungsi dalam konteks',
                left: {
                    ja: 'このペンを使[つか]ってもいいですか。',
                    translation: 'Bolehkah saya memakai pena ini?',
                    note: 'てもいいですか meminta izin sebelum menggunakan pena.'
                },
                right: {
                    ja: 'このペンを使[つか]ってもいいです。',
                    translation: 'Boleh memakai pena ini.',
                    note: 'てもいいです menyatakan bahwa penggunaan pena diperbolehkan.'
                },
                takeaway: 'てもいいです menyatakan izin; てもいいですか meminta izin.'
            },
            summary: [
                'Meminta izin dengan てもいいですか.',
                'Gunakan Vて＋もいいですか untuk meminta izin.',
                'てもいいです menyatakan izin; てもいいですか meminta izin.'
            ],
            production: {
                prompt: 'Minta izin memakai pena milik orang lain.',
                sample: 'このペンを使[つか]ってもいいですか。',
                translation: 'Bolehkah saya memakai pena ini?',
                note: 'Pilih verba sesuai tindakan yang ingin disampaikan dan periksa kelompoknya sebelum mengubah akhiran.'
            }
        },
        questionFeedback: [
            [
                "使ってください meminta lawan bicara memakai toilet, bukan meminta izin bagi Anda.",
                "使わないでください meminta agar toilet tidak digunakan.",
                "使いますでしたか salah susunan; permintaan izin memakai 使ってもいいですか.",
                "Tepat. 使ってもいいですか menanyakan izin memakai toilet."
            ],
            [
                "Tepat. 撮ってもいいですか menanyakan apakah pembicara boleh mengambil foto.",
                "Meminta pendengar mengambil foto memakai 撮ってください, bukan permintaan izin ini.",
                "Larangan dapat memakai 撮ってはいけません; kalimat ini justru meminta izin.",
                "Tidak ada laporan lampau; pertanyaan ini diajukan sebelum mengambil foto."
            ],
            [
                "Tepat. 閉めてもいいですか meminta izin bagi Anda untuk menutup pintu.",
                "閉めてください meminta orang lain menutup pintu.",
                "閉めないでください meminta agar pintu tidak ditutup.",
                "閉めました melaporkan sudah menutup pintu, bukan meminta izin."
            ]
        ]
    },
    G086: {
        teaching: {
            goal: 'Menyatakan larangan tegas dengan てはいけません.',
            situation: 'Kamu menjelaskan aturan ruang ujian. Kamu dapat mengatakannya dengan:',
            meaning: 'Vてはいけません menyatakan bahwa tindakan tertentu tidak boleh dilakukan menurut aturan, instruksi, atau norma. Pola ini lebih tegas daripada permintaan pribadi Vないでください. Bentuk kata kerjanya tetap て形, kemudian diikuti はいけません untuk menyatakan larangan.',
            meaningSpotlight: {
                heading: 'Menyatakan larangan tegas dengan てはいけません',
                interpretation: 'Pada kalimat ini, kalimat menyatakan penggunaan ponsel dilarang selama ujian. 試験中に membatasi situasinya, sedangkan 使ってはいけません memberikan larangan khusus untuk tindakan memakai ponsel.'
            },
            formation: {
                steps: [
                    {
                        from: '入[はい]る',
                        to: '入[はい]ってはいけません。',
                        note: 'Tambahkan はいけません setelah て形 kata kerja.'
                    }
                ],
                rows: [
                    {
                        base: '書[か]く',
                        formed: '書[か]いてはいけません。',
                        note: 'Kelompok I (く): contoh pembentukan Vてはいけません untuk kata kerja “menulis”.'
                    },
                    {
                        base: '読[よ]む',
                        formed: '読[よ]んではいけません。',
                        note: 'Kelompok I (む): contoh pembentukan Vてはいけません untuk kata kerja “membaca”.'
                    },
                    {
                        base: '食[た]べる',
                        formed: '食[た]べてはいけません。',
                        note: 'Kelompok II: contoh pembentukan Vてはいけません untuk kata kerja “makan”.'
                    },
                    {
                        base: 'する',
                        formed: 'してはいけません。',
                        note: 'Kelompok III (する): contoh pembentukan Vてはいけません untuk kata kerja “melakukan”.'
                    },
                    {
                        base: '来[く]る',
                        formed: '来[き]てはいけません。',
                        note: 'Kelompok III (来る): contoh pembentukan Vてはいけません untuk kata kerja “datang”.'
                    }
                ],
                note: 'Ubah ke て形, lalu tambahkan はいけません: 使う → 使ってはいけません. Bandingkan 使ってもいいです (“boleh memakai”) agar perbedaan izin dan larangan jelas. Tabel di bawah memperlihatkan Kelompok I, II, III (する dan 来る).'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu menjelaskan aturan ruang ujian.',
                    ja: '試験中[しけんちゅう]にスマホを使[つか]ってはいけません。',
                    translation: 'Tidak boleh memakai ponsel saat ujian.',
                    note: '試験中に membatasi aturan larangan ponsel pada masa ujian.'
                },
                {
                    kind: 'dialogue',
                    context: 'Percakapan singkat yang memakai pola dalam interaksi.',
                    ja: 'A：ここで写真[しゃしん]を撮[と]ってもいいですか。\nB：いいえ、撮[と]ってはいけません。',
                    translation: 'A: Boleh memotret di sini? B: Tidak boleh.',
                    note: 'B menolak izin memotret dengan bentuk larangan てはいけません.'
                },
                {
                    kind: 'reading',
                    context: 'Cuplikan pendek untuk melihat pola dalam beberapa kalimat.',
                    ja: 'ここは美術館[びじゅつかん]です。絵[え]に触[さわ]ってはいけません。',
                    translation: 'Ini museum seni. Tidak boleh menyentuh lukisan.',
                    note: '触ってはいけません melarang menyentuh karya seni di museum.'
                }
            ],
            usage: {
                when: 'Menyatakan larangan tegas dengan てはいけません.',
                nuance: 'Nada larangannya lebih tegas daripada sekadar permintaan jangan melakukan.'
            },
            mistakes: [
                {
                    wrong: '使[つか]うはいけません。',
                    right: '試験中[しけんちゅう]にスマホを使[つか]ってはいけません。',
                    reason: 'Sebelum はいけません gunakan bentuk て, yaitu 使って, bukan bentuk kamus 使う.'
                }
            ],
            contrast: {
                title: 'Perbedaan fungsi dalam konteks',
                left: {
                    ja: '試験中[しけんちゅう]にスマホを使[つか]ってはいけません。',
                    translation: 'Tidak boleh memakai ponsel saat ujian.',
                    note: 'てはいけません menyatakan larangan tegas saat ujian.'
                },
                right: {
                    ja: 'スマホを使[つか]ってもいいです。',
                    translation: 'Boleh memakai ponsel.',
                    note: 'てもいいです menyatakan izin, sehingga maknanya berlawanan.'
                },
                takeaway: 'てもいい memberikan izin, てはいけません melarang.'
            },
            summary: [
                'Menyatakan larangan tegas dengan てはいけません.',
                'Gunakan Vて＋はいけません untuk menyatakan larangan.',
                'てもいい memberikan izin, てはいけません melarang.'
            ],
            production: {
                prompt: 'Jelaskan bahwa menggunakan ponsel dilarang selama ujian.',
                sample: '試験中[しけんちゅう]にスマホを使[つか]ってはいけません。',
                translation: 'Tidak boleh memakai ponsel saat ujian.',
                note: 'Pilih verba sesuai tindakan yang ingin disampaikan dan periksa kelompoknya sebelum mengubah akhiran.'
            }
        },
        questionFeedback: [
            [
                "吸ってもいいです memberi izin merokok, berlawanan dengan aturan larangan.",
                "吸ってください meminta orang merokok, bukan melarang.",
                "Tepat. 吸ってはいけません melarang merokok di sini.",
                "吸ってもいいですか meminta izin merokok, bukan menyampaikan larangan."
            ],
            [
                "Tepat. 触ってはいけません menyatakan larangan menyentuh benda ini.",
                "触ってもいいです memberi izin menyentuh, bukan melarang.",
                "触らなくてもいいです berarti tidak perlu menyentuh, bukan dilarang menyentuh.",
                "触ってください meminta tindakan menyentuh."
            ],
            [
                "使う harus diubah menjadi 使って sebelum はいけません.",
                "使わない adalah negatif biasa, bukan bentuk て untuk larangan ini.",
                "使います tidak langsung diikuti はいけません; gunakan 使って.",
                "Tepat. 使ってはいけません melarang penggunaan alat ini."
            ]
        ]
    },
    G087: {
        teaching: {
            goal: 'Menyatakan tindakan tidak wajib dilakukan dengan なくてもいい.',
            situation: 'Kamu memberi tahu teman bahwa ia tidak perlu membawa buku. Kamu dapat mengatakannya dengan:',
            meaning: 'Vなくてもいいです berarti seseorang tidak harus melakukan tindakan tertentu. Bentuknya memakai negatif ない yang berubah menjadi なくてもいいです, tetapi maksud keseluruhan bukan melarang, melainkan membebaskan kewajiban. Penerima tetap boleh melakukan tindakan itu bila ingin.',
            meaningSpotlight: {
                heading: 'Menyatakan tindakan tidak wajib dilakukan dengan なくてもいい',
                interpretation: 'Pada kalimat ini, pembicara memberi tahu bahwa besok tidak perlu membawa buku. 持たなくてもいい membebaskan kewajiban membawa buku; kalimat tersebut tidak mengatakan membawa buku itu dilarang.'
            },
            formation: {
                steps: [
                    {
                        from: '行[い]かない',
                        to: '行[い]かなくてもいいです。',
                        note: 'Ubah Vない menjadi Vなくてもいいです.'
                    }
                ],
                rows: [
                    {
                        base: '書[か]く',
                        formed: '書[か]かなくてもいいです。',
                        note: 'Kelompok I (く): contoh pembentukan Vなくてもいい untuk kata kerja “menulis”.'
                    },
                    {
                        base: '読[よ]む',
                        formed: '読[よ]まなくてもいいです。',
                        note: 'Kelompok I (む): contoh pembentukan Vなくてもいい untuk kata kerja “membaca”.'
                    },
                    {
                        base: '買[か]う',
                        formed: '買[か]わなくてもいいです。',
                        note: 'Kelompok I (akhiran う): 買う berubah menjadi 買わない sebelum pola berikutnya; perhatikan わ, bukan あ.'
                    },
                    {
                        base: '食[た]べる',
                        formed: '食[た]べなくてもいいです。',
                        note: 'Kelompok II: contoh pembentukan Vなくてもいい untuk kata kerja “makan”.'
                    },
                    {
                        base: 'する',
                        formed: 'しなくてもいいです。',
                        note: 'Kelompok III (する): contoh pembentukan Vなくてもいい untuk kata kerja “melakukan”.'
                    },
                    {
                        base: '来[く]る',
                        formed: '来[こ]なくてもいいです。',
                        note: 'Kelompok III (来る): contoh pembentukan Vなくてもいい untuk kata kerja “datang”.'
                    }
                ],
                note: 'Buat bentuk negatif ない dari verba lalu ganti ない menjadi なくてもいいです: 持つ → 持たない → 持たなくてもいいです. Tabel di bawah memperlihatkan Kelompok I, II, III (する dan 来る).'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu memberi tahu teman bahwa ia tidak perlu membawa buku.',
                    ja: '明日[あした]は本[ほん]を持[も]たなくてもいいです。',
                    translation: 'Besok tidak perlu membawa buku.',
                    note: '持たなくてもいい menyatakan membawa buku besok tidak diwajibkan.'
                },
                {
                    kind: 'dialogue',
                    context: 'Percakapan singkat yang memakai pola dalam interaksi.',
                    ja: 'A：宿題[しゅくだい]を出[だ]さなくてもいいですか。\nB：はい、今日[きょう]はいいです。',
                    translation: 'A: Tidak perlu mengumpulkan PR? B: Ya, hari ini tidak perlu.',
                    note: 'B membenarkan bahwa pengumpulan PR hari ini tidak wajib.'
                },
                {
                    kind: 'reading',
                    context: 'Cuplikan pendek untuk melihat pola dalam beberapa kalimat.',
                    ja: '明日[あした]は休[やす]みです。早[はや]く起[お]きなくてもいいです。',
                    translation: 'Besok libur. Tidak perlu bangun pagi.',
                    note: 'Tidak wajib bangun pagi karena besok hari libur; bukan berarti dilarang bangun.'
                }
            ],
            usage: {
                when: 'Menyatakan tindakan tidak wajib dilakukan dengan なくてもいい.',
                nuance: 'Ini berbeda dari larangan melakukan sesuatu.'
            },
            mistakes: [
                {
                    wrong: '本[ほん]を持[も]たないてもいいです。',
                    right: '明日[あした]は本[ほん]を持[も]たなくてもいいです。',
                    reason: 'Bentuk yang benar adalah Vない→Vなくてもいい, bukan Vないてもいい.'
                }
            ],
            contrast: {
                title: 'Perbedaan fungsi dalam konteks',
                left: {
                    ja: '明日[あした]は本[ほん]を持[も]たなくてもいいです。',
                    translation: 'Besok tidak perlu membawa buku.',
                    note: 'なくてもいい membebaskan kewajiban membawa buku.'
                },
                right: {
                    ja: '本[ほん]を持[も]ってはいけません。',
                    translation: 'Tidak boleh membawa buku.',
                    note: 'てはいけません melarang tindakan membawa buku.'
                },
                takeaway: 'なくてもいい berarti tidak wajib, てはいけません berarti dilarang.'
            },
            summary: [
                'Menyatakan tindakan tidak wajib dilakukan dengan なくてもいい.',
                'Ubah Vない menjadi Vなくてもいいです untuk “tidak wajib”.',
                'なくてもいい berarti tidak wajib, てはいけません berarti dilarang.'
            ],
            production: {
                prompt: 'Beri tahu teman bahwa besok tidak wajib membawa buku.',
                sample: '明日[あした]は本[ほん]を持[も]たなくてもいいです。',
                translation: 'Besok tidak perlu membawa buku.',
                note: 'Pilih verba sesuai tindakan yang ingin disampaikan dan periksa kelompoknya sebelum mengubah akhiran.'
            }
        },
        questionFeedback: [
            [
                "書いてもいいです berarti boleh menulis; untuk tidak perlu menulis gunakan 書かなくてもいいです.",
                "Tepat. 書かない menjadi 書かなくて, lalu 書かなくてもいいです.",
                "ないて salah bentuk; ubah ない menjadi なくて sebelum もいいです.",
                "Buat negatif 書かない lebih dahulu, lalu ubah menjadi 書かなくて."
            ],
            [
                "来てはいけません melarang datang, bukan hanya membebaskan kewajiban.",
                "来てください meminta datang, bukan menyatakan datang tidak wajib.",
                "Tepat. 来なくてもいいです menyatakan besok tidak wajib datang.",
                "来なければなりません berarti harus datang, berlawanan dengan konteks."
            ],
            [
                "Tepat. 閉めなくてもいいです menyatakan tidak perlu menutup pintu.",
                "閉めてはいけません melarang menutup pintu, bukan sekadar tidak mewajibkan.",
                "閉めなければなりません mewajibkan menutup pintu.",
                "なくてもいけません bukan ungkapan pembebasan kewajiban; gunakan なくてもいいです."
            ]
        ]
    },
    G088: {
        teaching: {
            goal: 'Menyatakan kewajiban dengan なければなりません.',
            situation: 'Kamu menjelaskan bahwa tugas harus dikumpulkan hari ini. Kamu dapat mengatakannya dengan:',
            meaning: 'Vなければなりません menyampaikan kewajiban yang harus dipenuhi. Pola ini dibentuk dari bentuk negatif ない yang akhirannya diubah menjadi なければ, lalu diikuti なりません. Meskipun berasal dari bentuk negatif, keseluruhan artinya justru “harus melakukan”.',
            meaningSpotlight: {
                heading: 'Menyatakan kewajiban dengan なければなりません',
                interpretation: 'Pada kalimat ini, pembicara harus mengumpulkan pekerjaan rumah hari ini. 出さなければなりません menunjukkan bahwa pengumpulan tugas merupakan kewajiban, bukan pilihan atau rencana yang masih bisa ditunda.'
            },
            formation: {
                steps: [
                    {
                        from: '行[い]かない',
                        to: '行[い]かなければなりません。',
                        note: 'Ubah Vない menjadi Vなければなりません.'
                    }
                ],
                rows: [
                    {
                        base: '書[か]く',
                        formed: '書[か]かなければなりません。',
                        note: 'Kelompok I (く): contoh pembentukan Vなければなりません untuk kata kerja “menulis”.'
                    },
                    {
                        base: '読[よ]む',
                        formed: '読[よ]まなければなりません。',
                        note: 'Kelompok I (む): contoh pembentukan Vなければなりません untuk kata kerja “membaca”.'
                    },
                    {
                        base: '買[か]う',
                        formed: '買[か]わなければなりません。',
                        note: 'Kelompok I (akhiran う): 買う berubah menjadi 買わない sebelum pola berikutnya; perhatikan わ, bukan あ.'
                    },
                    {
                        base: '食[た]べる',
                        formed: '食[た]べなければなりません。',
                        note: 'Kelompok II: contoh pembentukan Vなければなりません untuk kata kerja “makan”.'
                    },
                    {
                        base: 'する',
                        formed: 'しなければなりません。',
                        note: 'Kelompok III (する): contoh pembentukan Vなければなりません untuk kata kerja “melakukan”.'
                    },
                    {
                        base: '来[く]る',
                        formed: '来[こ]なければなりません。',
                        note: 'Kelompok III (来る): contoh pembentukan Vなければなりません untuk kata kerja “datang”.'
                    }
                ],
                note: 'Mulai dari ない形, ganti ない dengan なければなりません: 出す → 出さない → 出さなければなりません. Jangan menyisipkan ない sebelum ければ. Tabel di bawah memperlihatkan Kelompok I, II, III (する dan 来る).'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu menjelaskan bahwa tugas harus dikumpulkan hari ini.',
                    ja: '今日[きょう]、宿題[しゅくだい]を出[だ]さなければなりません。',
                    translation: 'Hari ini harus mengumpulkan PR.',
                    note: '出さなければなりません menyatakan PR wajib diserahkan hari ini.'
                },
                {
                    kind: 'dialogue',
                    context: 'Percakapan singkat yang memakai pola dalam interaksi.',
                    ja: 'A：今日[きょう]、働[はたら]かなければなりませんか。\nB：はい、そうです。',
                    translation: 'A: Hari ini harus bekerja? B: Ya.',
                    note: 'Pertanyaan か menanyakan apakah bekerja hari ini memang wajib.'
                },
                {
                    kind: 'reading',
                    context: 'Cuplikan pendek untuk melihat pola dalam beberapa kalimat.',
                    ja: '明日[あした]は試験[しけん]です。今晩[こんばん]、勉強[べんきょう]しなければなりません。',
                    translation: 'Besok ujian. Malam ini harus belajar.',
                    note: '勉強しなければなりません muncul karena ada ujian pada hari berikutnya.'
                }
            ],
            usage: {
                when: 'Menyatakan kewajiban dengan なければなりません.',
                nuance: 'Bentuknya berasal dari negatif Vない yang berubah menjadi Vなければ, lalu diikuti なりません.'
            },
            mistakes: [
                {
                    wrong: '出[だ]さないければなりません。',
                    right: '今日[きょう]、宿題[しゅくだい]を出[だ]さなければなりません。',
                    reason: 'Ganti ない menjadi なければ: 出さない→出さなければ, bukan 出さないければ.'
                }
            ],
            contrast: {
                title: 'Perbedaan fungsi dalam konteks',
                left: {
                    ja: '今日[きょう]、宿題[しゅくだい]を出[だ]さなければなりません。',
                    translation: 'Hari ini harus mengumpulkan PR.',
                    note: 'なければなりません mewajibkan pengumpulan tugas.'
                },
                right: {
                    ja: '宿題[しゅくだい]を出[だ]さなくてもいいです。',
                    translation: 'Tidak perlu mengumpulkan PR.',
                    note: 'なくてもいい berarti boleh tidak menyerahkan tugas.'
                },
                takeaway: 'なければなりません menyatakan wajib, なくてもいい menyatakan tidak wajib.'
            },
            summary: [
                'Menyatakan kewajiban dengan なければなりません.',
                'Ubah Vない menjadi Vなければなりません untuk “harus”.',
                'なければなりません menyatakan wajib, なくてもいい menyatakan tidak wajib.'
            ],
            production: {
                prompt: 'Katakan bahwa kamu harus mengumpulkan tugas hari ini.',
                sample: '今日[きょう]、宿題[しゅくだい]を出[だ]さなければなりません。',
                translation: 'Hari ini harus mengumpulkan PR.',
                note: 'Pilih verba sesuai tindakan yang ingin disampaikan dan periksa kelompoknya sebelum mengubah akhiran.'
            }
        },
        questionFeedback: [
            [
                "守ってもなりません tidak membentuk kewajiban ini; gunakan 守らなければなりません.",
                "守る tidak langsung diikuti なりません; bentuk kewajibannya 守らなければなりません.",
                "守らなくてもなりません bukan pola kewajiban yang diminta; gunakan 守らなければ.",
                "Tepat. 守らない menjadi 守らなければ, lalu diikuti なりません."
            ],
            [
                "Tepat. 来なければなりません menyatakan keharusan datang besok.",
                "来なくてもいいです menyatakan tidak perlu datang, bukan harus datang.",
                "来てはいけません melarang datang.",
                "来てもいいです memberi izin datang tanpa mewajibkannya."
            ],
            [
                "使う harus diubah menjadi 使わない sebelum membentuk 使わなければ.",
                "Tepat. Ganti ない pada 使わない dengan なければなりません.",
                "ない diganti, bukan dipertahankan sebelum なければ; gunakan 使わなければ.",
                "使ってはいけません melarang menggunakan, berlawanan dengan kewajiban menggunakannya."
            ]
        ]
    },
    G089: {
        teaching: {
            goal: 'Menunjukkan letak di atas, bawah, atau dalam sesuatu.',
            situation: 'Kamu membantu teman mencari kunci di kamar. Kamu dapat mengatakannya dengan:',
            meaning: 'Nの上[うえ]・下[した]・中[なか] menunjukkan posisi suatu benda atau makhluk terhadap benda acuan. Bagian setelah の adalah lokasi relatif, misalnya permukaan meja, bagian bawah kursi, atau bagian dalam tas. Untuk membuat kalimat keberadaan, tambahkan にあります atau にいます sesuai benda yang ditemukan.',
            meaningSpotlight: {
                heading: 'Menunjukkan letak di atas, bawah, atau dalam sesuatu',
                interpretation: 'Pada kalimat ini, kunci menjadi topik yang lokasinya dijelaskan. 引き出しの中 berarti bagian dalam laci, dan にあります menyatakan kunci berada di lokasi tersebut. に menandai tempat keberadaan, bukan tempat berlangsungnya kegiatan.'
            },
            formation: {
                steps: [
                    {
                        from: '机[つくえ]',
                        to: '机[つくえ]の上[うえ]',
                        note: 'Susun benda acuan＋の＋上・下・中.'
                    }
                ],
                rows: [
                    {
                        base: '机[つくえ]',
                        formed: '机[つくえ]の上[うえ]',
                        note: '机の上 menunjukkan permukaan atas meja.'
                    },
                    {
                        base: 'かばん',
                        formed: 'かばんの中[なか]',
                        note: 'かばんの中 menunjukkan bagian dalam tas.'
                    }
                ],
                note: 'Susun benda acuan + の + kata posisi, lalu tambah に + あります/います. Contoh: 机の上にあります; 猫[ねこ]は机の下にいます.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu membantu teman mencari kunci di kamar.',
                    ja: '鍵[かぎ]は引[ひ]き出[だ]しの中[なか]にあります。',
                    translation: 'Kunci ada di dalam laci.',
                    note: '引き出しの中 menyebut bagian dalam laci sebagai lokasi kunci.'
                },
                {
                    kind: 'dialogue',
                    context: 'Percakapan singkat yang memakai pola dalam interaksi.',
                    ja: 'A：猫[ねこ]はどこですか。\nB：机[つくえ]の下[した]にいます。',
                    translation: 'A: Kucing di mana? B: Di bawah meja.',
                    note: '机の下 menunjukkan posisi kucing di bawah meja.'
                },
                {
                    kind: 'reading',
                    context: 'Cuplikan pendek untuk melihat pola dalam beberapa kalimat.',
                    ja: '机[つくえ]の上[うえ]に本[ほん]があります。かばんの中[なか]にペンがあります。',
                    translation: 'Ada buku di atas meja. Ada pena di dalam tas.',
                    note: 'の上 dan の中 membedakan posisi buku serta pena terhadap benda acuan.'
                }
            ],
            usage: {
                when: 'Menunjukkan letak di atas, bawah, atau dalam sesuatu.',
                nuance: 'Untuk mengatakan benda berada di lokasi itu, tambahkan にあります atau にいます menurut jenisnya.'
            },
            mistakes: [
                {
                    wrong: '引[ひ]き出[だ]しで中[なか]にあります。',
                    right: '鍵[かぎ]は引[ひ]き出[だ]しの中[なか]にあります。',
                    reason: 'Posisi relatif dibentuk dengan Nの中, bukan Nで中.'
                }
            ],
            contrast: {
                title: 'Perbedaan fungsi dalam konteks',
                left: {
                    ja: '鍵[かぎ]は引[ひ]き出[だ]しの中[なか]にあります。',
                    translation: 'Kunci ada di dalam laci.',
                    note: '中 menunjuk bagian dalam laci sebagai acuan.'
                },
                right: {
                    ja: '鍵[かぎ]は机[つくえ]の上[うえ]にあります。',
                    translation: 'Kunci ada di atas meja.',
                    note: '上 menunjuk bagian atas permukaan benda acuan.'
                },
                takeaway: '上 menunjukkan atas, 下 bawah, 中 bagian dalam.'
            },
            summary: [
                'Menunjukkan letak di atas, bawah, atau dalam sesuatu.',
                'Susun acuan＋の上/下/中＋にあります/います.',
                '上 menunjukkan atas, 下 bawah, 中 bagian dalam.'
            ],
            production: {
                prompt: 'Sebutkan bahwa kunci berada di dalam laci.',
                sample: '鍵[かぎ]は引[ひ]き出[だ]しの中[なか]にあります。',
                translation: 'Kunci ada di dalam laci.',
                note: 'Gunakan susunan yang ditunjukkan pada bagian pembentukan; sesuaikan kata atau situasinya tanpa mengubah fungsi pola.'
            }
        },
        questionFeedback: [
            [
                "Tepat. の menghubungkan meja sebagai acuan dengan 上.",
                "を menandai objek dan tidak menghubungkan meja dengan 上.",
                "で tidak menghubungkan nomina acuan dengan kata letak 上; gunakan の.",
                "と tidak membentuk frasa letak テーブルの上."
            ],
            [
                "上 berarti atas, sedangkan kunci berada di dalam kotak.",
                "下 berarti bawah, bukan bagian dalam.",
                "Tepat. 中 berarti bagian dalam kotak.",
                "外 berarti luar, berlawanan dengan letak di dalam."
            ],
            [
                "上 berarti kucing di atas tempat tidur, bukan di bawah.",
                "中 berarti di dalam tempat tidur, bukan di bawahnya.",
                "Hubungkan ベッド dengan 下 memakai の, bukan を.",
                "Tepat. ベッドの下にいます menyatakan kucing di bawah tempat tidur."
            ]
        ]
    },
    G090: {
        teaching: {
            goal: 'Menyatakan posisi depan atau belakang benda acuan.',
            situation: 'Kamu memberi tahu teman di mana halte bus berada. Kamu dapat mengatakannya dengan:',
            meaning: 'Nの前[まえ] dan Nの後[うし]ろ menunjukkan posisi di depan atau di belakang sesuatu. Maknanya bergantung pada benda acuan dan arah yang dianggap sebagai depan. Walaupun 前 juga dapat berarti “sebelum” dalam waktu, pada pola lokasi 前に bersama あります/います dibaca sebagai letak ruang.',
            meaningSpotlight: {
                heading: 'Menyatakan posisi depan atau belakang benda acuan',
                interpretation: 'Pada kalimat ini, halte bus menjadi topik dan stasiun menjadi benda acuan. 駅の前 menjelaskan bagian depan stasiun; にあります memberitahu bahwa halte berada di area tersebut, bukan bahwa halte melakukan kegiatan.'
            },
            formation: {
                steps: [
                    {
                        from: '学校[がっこう]',
                        to: '学校[がっこう]の前[まえ]',
                        note: 'Susun benda acuan＋の＋前・後ろ untuk posisi ruang.'
                    }
                ],
                rows: [
                    {
                        base: '学校[がっこう]',
                        formed: '学校[がっこう]の前[まえ]',
                        note: '学校の前 menunjukkan posisi di depan sekolah.'
                    },
                    {
                        base: '家[いえ]',
                        formed: '家[いえ]の後[うし]ろ',
                        note: '家の後ろ menunjukkan area di belakang rumah.'
                    }
                ],
                note: 'Pola lokasi: benda acuan + の前/後ろ + にあります/います. Bedakan dari 授業の前に yang menggunakan 前 sebagai patokan waktu.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu memberi tahu teman di mana halte bus berada.',
                    ja: 'バス停[てい]は駅[えき]の前[まえ]にあります。',
                    translation: 'Halte bus berada di depan stasiun.',
                    note: '駅の前 menunjukkan lokasi halte terhadap sisi depan stasiun.'
                },
                {
                    kind: 'dialogue',
                    context: 'Percakapan singkat yang memakai pola dalam interaksi.',
                    ja: 'A：郵便局[ゆうびんきょく]はどこですか。\nB：銀行[ぎんこう]の前[まえ]です。',
                    translation: 'A: Kantor pos di mana? B: Di depan bank.',
                    note: '銀行の前 menjadi jawaban singkat untuk lokasi kantor pos.'
                },
                {
                    kind: 'reading',
                    context: 'Cuplikan pendek untuk melihat pola dalam beberapa kalimat.',
                    ja: '公園[こうえん]は学校[がっこう]の後[うし]ろにあります。入[い]り口[ぐち]は前[まえ]です。',
                    translation: 'Taman berada di belakang sekolah. Pintu masuknya di depan.',
                    note: '学校の後ろ menunjukkan posisi taman di belakang sekolah.'
                }
            ],
            usage: {
                when: 'Menyatakan posisi depan atau belakang benda acuan.',
                nuance: 'Untuk menyebut keberadaan, tambahkan にあります atau にいます.'
            },
            mistakes: [
                {
                    wrong: '駅[えき]の前[まえ]をあります。',
                    right: 'バス停[てい]は駅[えき]の前[まえ]にあります。',
                    reason: 'Dalam pola keberadaan, lokasi memakai に, bukan を: 駅の前にあります.'
                }
            ],
            contrast: {
                title: 'Perbedaan fungsi dalam konteks',
                left: {
                    ja: 'バス停[てい]は駅[えき]の前[まえ]にあります。',
                    translation: 'Halte bus berada di depan stasiun.',
                    note: '駅の前 menunjukkan area depan stasiun.'
                },
                right: {
                    ja: 'バス停[てい]は駅[えき]の後[うし]ろにあります。',
                    translation: 'Halte ada di belakang stasiun.',
                    note: '駅の後ろ membalik lokasi ke bagian belakang stasiun.'
                },
                takeaway: '前 menandai bagian depan, 後ろ bagian belakang.'
            },
            summary: [
                'Menyatakan posisi depan atau belakang benda acuan.',
                'Susun acuan＋の前/後ろ＋にあります/います.',
                '前 menandai bagian depan, 後ろ bagian belakang.'
            ],
            production: {
                prompt: 'Jelaskan lokasi halte bus yang berada di depan stasiun.',
                sample: 'バス停[てい]は駅[えき]の前[まえ]にあります。',
                translation: 'Halte bus berada di depan stasiun.',
                note: 'Gunakan susunan yang ditunjukkan pada bagian pembentukan; sesuaikan kata atau situasinya tanpa mengubah fungsi pola.'
            }
        },
        questionFeedback: [
            [
                "なの tidak menghubungkan nomina ドア dengan 前; gunakan ドアの前に.",
                "な bukan penghubung nomina acuan dan 前; gunakan の.",
                "Tepat. ドアの前に adalah frasa lokasi di depan pintu.",
                "で tidak menghubungkan ドア dengan 前 dalam frasa lokasi ini."
            ],
            [
                "前 berarti depan, sedangkan taman berada di belakang.",
                "Tepat. 後ろ berarti di belakang rumah sebagai acuan.",
                "中 berarti di dalam rumah, bukan di belakang.",
                "上 berarti di atas rumah, bukan di belakang."
            ],
            [
                "Tepat. Sepeda menjadi topik dan 家の前 menyatakan lokasinya di depan rumah.",
                "Kalimat ini menjadikan rumah sebagai topik dan sepeda sebagai acuan; hubungannya terbalik.",
                "後ろ berarti di belakang rumah, bukan di depan.",
                "Untuk posisi acuan pada pola ini gunakan 家の前にあります, bukan 家を前にあります."
            ]
        ]
    },
    G091: {
        teaching: {
            goal: 'Menyebut posisi kanan atau kiri relatif terhadap acuan.',
            situation: 'Kamu menunjukkan letak bank dari stasiun. Kamu dapat mengatakannya dengan:',
            meaning: 'Nの右[みぎ] dan Nの左[ひだり] menunjukkan lokasi di sisi kanan atau kiri dari sebuah acuan. Ungkapan ini menjelaskan posisi, bukan instruksi untuk berbelok. Pada peta atau jalan nyata, sudut pandang harus jelas agar “kanan” dan “kiri” tidak membingungkan.',
            meaningSpotlight: {
                heading: 'Menyebut posisi kanan atau kiri relatif terhadap acuan',
                interpretation: 'Pada kalimat ini, pembicara menjelaskan posisi bank dibandingkan dengan stasiun. 駅の右 menunjukkan sisi kanan stasiun dari sudut pandang yang dipakai; にあります menyatakan keberadaan bank di posisi itu.'
            },
            formation: {
                steps: [
                    {
                        from: '机[つくえ]',
                        to: '机[つくえ]の左[ひだり]',
                        note: 'Susun acuan＋の＋右・左 untuk lokasi samping kanan atau kiri.'
                    }
                ],
                rows: [
                    {
                        base: '机[つくえ]',
                        formed: '机[つくえ]の左[ひだり]',
                        note: '机の左 menjelaskan posisi relatif di sebelah kiri meja.'
                    },
                    {
                        base: '店[みせ]',
                        formed: '店[みせ]の右[みぎ]',
                        note: '店の右 menjelaskan sisi kanan toko.'
                    }
                ],
                note: 'Susun acuan + の右/左 + にあります/います. Untuk meminta orang berbelok, gunakan 右に曲[ま]がってください (“tolong belok kanan”).'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu menunjukkan letak bank dari stasiun.',
                    ja: '銀行[ぎんこう]は駅[えき]の右[みぎ]にあります。',
                    translation: 'Bank berada di sebelah kanan stasiun.',
                    note: '駅の右 menempatkan bank di sebelah kanan stasiun.'
                },
                {
                    kind: 'dialogue',
                    context: 'Percakapan singkat yang memakai pola dalam interaksi.',
                    ja: 'A：トイレはどこですか。\nB：ドアの左[ひだり]です。',
                    translation: 'A: Toilet di mana? B: Di sebelah kiri pintu.',
                    note: 'ドアの左 memberi titik acuan bagi orang yang mencari toilet.'
                },
                {
                    kind: 'reading',
                    context: 'Cuplikan pendek untuk melihat pola dalam beberapa kalimat.',
                    ja: '駅[えき]の右[みぎ]に銀行[ぎんこう]があります。左[ひだり]には本屋[ほんや]があります。',
                    translation: 'Ada bank di kanan stasiun. Di kiri ada toko buku.',
                    note: '右 dan 左 menempatkan dua bangunan pada sisi yang berlainan.'
                }
            ],
            usage: {
                when: 'Menyebut posisi kanan atau kiri relatif terhadap acuan.',
                nuance: 'Arah kanan-kiri bergantung sudut pandang yang digunakan dalam situasi nyata.'
            },
            mistakes: [
                {
                    wrong: '駅[えき]の右[みぎ]をあります。',
                    right: '銀行[ぎんこう]は駅[えき]の右[みぎ]にあります。',
                    reason: 'Tempat keberadaan ditandai に, bukan を: 駅の右にあります.'
                }
            ],
            contrast: {
                title: 'Perbedaan fungsi dalam konteks',
                left: {
                    ja: '銀行[ぎんこう]は駅[えき]の右[みぎ]にあります。',
                    translation: 'Bank berada di sebelah kanan stasiun.',
                    note: '右 menyebut letak bank di sisi kanan acuan.'
                },
                right: {
                    ja: '駅[えき]を右[みぎ]に曲[ま]がります。',
                    translation: 'Belok kanan di stasiun.',
                    note: '右に曲[ま]がります menyatakan gerakan belok kanan di stasiun, bukan posisi benda di sisi kanan stasiun.'
                },
                takeaway: 'Nの右 adalah posisi; 右に曲がる adalah arah gerakan.'
            },
            summary: [
                'Menyebut posisi kanan atau kiri relatif terhadap acuan.',
                'Susun acuan＋の右/左＋にあります/います.',
                'Nの右 adalah posisi; 右に曲がる adalah arah gerakan.'
            ],
            production: {
                prompt: 'Jelaskan bahwa bank berada di sebelah kanan stasiun.',
                sample: '銀行[ぎんこう]は駅[えき]の右[みぎ]にあります。',
                translation: 'Bank berada di sebelah kanan stasiun.',
                note: 'Gunakan susunan yang ditunjukkan pada bagian pembentukan; sesuaikan kata atau situasinya tanpa mengubah fungsi pola.'
            }
        },
        questionFeedback: [
            [
                "Tepat. 棚の右 berarti sisi kanan rak sebagai acuan.",
                "で tidak menghubungkan 棚 dengan 右; gunakan の.",
                "を tidak menghubungkan benda acuan dengan kata letak 右.",
                "と bukan penghubung untuk frasa lokasi 棚の右."
            ],
            [
                "右 berarti kanan, sedangkan yang diminta kiri.",
                "上 berarti atas, bukan kiri.",
                "前 berarti depan, bukan kiri.",
                "Tepat. 左 berarti kiri dari meja menurut sudut pandang yang sama."
            ],
            [
                "左 berarti rak berada di kiri tempat tidur, bukan kanan.",
                "Tepat. 棚 menjadi topik dan ベッドの右 menunjukkan letaknya di kanan tempat tidur.",
                "Kalimat ini menjadikan tempat tidur di kanan rak; arah hubungan terbalik.",
                "Gunakan の antara ベッド dan 右 untuk menyatakan posisi relatifnya."
            ]
        ]
    },
    G092: {
        teaching: {
            goal: 'Menyatakan posisi tepat di samping atau dekat suatu tempat.',
            situation: 'Kamu menjelaskan lokasi rumahmu kepada teman. Kamu dapat mengatakannya dengan:',
            meaning: 'Nの隣[となり] menunjukkan lokasi persis di samping atau bertetangga, sedangkan Nの近[ちか]く berarti berada dekat tanpa harus bersebelahan. Keduanya membentuk frasa lokasi yang biasanya diikuti にあります atau にいます. Pilih kata berdasarkan hubungan jarak yang sebenarnya.',
            meaningSpotlight: {
                heading: 'Menyatakan posisi tepat di samping atau dekat suatu tempat',
                interpretation: 'Pada kalimat ini, pembicara menyatakan rumahnya tidak jauh dari stasiun. 駅の近く tidak menyatakan bahwa rumah menempel langsung pada stasiun; jika betul-betul tepat di sebelah, 隣 lebih spesifik.'
            },
            formation: {
                steps: [
                    {
                        from: '学校[がっこう]',
                        to: '学校[がっこう]の隣[となり]',
                        note: 'Susun acuan＋の＋隣 atau 近く.'
                    }
                ],
                rows: [
                    {
                        base: '学校[がっこう]',
                        formed: '学校[がっこう]の隣[となり]',
                        note: '学校の隣 berarti persis bersebelahan dengan sekolah.'
                    },
                    {
                        base: '病院[びょういん]',
                        formed: '病院[びょういん]の近[ちか]く',
                        note: '病院の近く hanya menyatakan jarak dekat dengan rumah sakit.'
                    }
                ],
                note: 'Pola: acuan + の隣/近く + にあります/います. Gunakan 隣 untuk berdampingan langsung dan 近く untuk jarak dekat secara umum.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu menjelaskan lokasi rumahmu kepada teman.',
                    ja: '私[わたし]の家[いえ]は駅[えき]の近[ちか]くにあります。',
                    translation: 'Rumah saya berada dekat stasiun.',
                    note: '駅の近く menyatakan rumah dekat stasiun tanpa harus tepat berdampingan.'
                },
                {
                    kind: 'dialogue',
                    context: 'Percakapan singkat yang memakai pola dalam interaksi.',
                    ja: 'A：コンビニはどこですか。\nB：学校[がっこう]の隣[となり]です。',
                    translation: 'A: Minimarket di mana? B: Di sebelah sekolah.',
                    note: '学校の隣 memberi jawaban lokasi minimarket yang persis di sebelah sekolah.'
                },
                {
                    kind: 'reading',
                    context: 'Cuplikan pendek untuk melihat pola dalam beberapa kalimat.',
                    ja: '家[いえ]の近[ちか]くに公園[こうえん]があります。公園[こうえん]の隣[となり]に店[みせ]があります。',
                    translation: 'Dekat rumah ada taman. Di sebelah taman ada toko.',
                    note: '近く dipakai untuk taman dekat rumah; 隣 untuk toko yang berdampingan dengan taman.'
                }
            ],
            usage: {
                when: 'Menyatakan posisi tepat di samping atau dekat suatu tempat.',
                nuance: 'Keduanya membentuk frasa lokasi yang biasanya diikuti に.'
            },
            mistakes: [
                {
                    wrong: '駅[えき]の近[ちか]くをあります。',
                    right: '私[わたし]の家[いえ]は駅[えき]の近[ちか]くにあります。',
                    reason: 'Pada あります untuk lokasi keberadaan gunakan に, bukan を.'
                }
            ],
            contrast: {
                title: 'Perbedaan fungsi dalam konteks',
                left: {
                    ja: '私[わたし]の家[いえ]は駅[えき]の近[ちか]くにあります。',
                    translation: 'Rumah saya berada dekat stasiun.',
                    note: '近く menyatakan jarak dekat tanpa syarat persis berdampingan.'
                },
                right: {
                    ja: '家[いえ]は駅[えき]の隣[となり]にあります。',
                    translation: 'Rumah berada persis di sebelah stasiun.',
                    note: '隣 menyatakan tempat tepat di sebelah bangunan acuan.'
                },
                takeaway: '隣 menyatakan bertetangga langsung; 近く menyatakan jarak dekat.'
            },
            summary: [
                'Menyatakan posisi tepat di samping atau dekat suatu tempat.',
                'Gunakan acuan＋の隣 untuk tepat sebelah dan acuan＋の近く untuk dekat.',
                '隣 menyatakan bertetangga langsung; 近く menyatakan jarak dekat.'
            ],
            production: {
                prompt: 'Katakan bahwa rumahmu berada di dekat stasiun, tanpa mengatakan tepat di sebelahnya.',
                sample: '私[わたし]の家[いえ]は駅[えき]の近[ちか]くにあります。',
                translation: 'Rumah saya berada dekat stasiun.',
                note: 'Gunakan susunan yang ditunjukkan pada bagian pembentukan; sesuaikan kata atau situasinya tanpa mengubah fungsi pola.'
            }
        },
        questionFeedback: [
            [
                "を tidak menghubungkan 家 dengan 近く dalam frasa lokasi ini.",
                "な tidak menghubungkan nomina 家 dengan 近く; gunakan の.",
                "で bukan penghubung antara acuan 家 dan 近く.",
                "Tepat. 家の近くに berarti di dekat rumah."
            ],
            [
                "Tepat. 隣 menekankan dapur tepat bersebelahan dengan ruang keluarga.",
                "上 berarti di atas, bukan bersebelahan.",
                "中 berarti di dalam ruang keluarga, bukan di sebelahnya.",
                "下 berarti di bawah, bukan tepat bersebelahan."
            ],
            [
                "中 berarti di dalam stasiun, bukan rumah di dekat stasiun.",
                "上 berarti di atas stasiun, bukan sekadar dekat.",
                "Tepat. 近く menyatakan dekat tanpa mengharuskan tepat bersebelahan.",
                "後ろ menyatakan posisi belakang yang tidak disebut dalam petunjuk; konteks hanya memastikan jarak dekat."
            ]
        ]
    },
    G093: {
        teaching: {
            goal: 'Menanyakan lokasi benda dengan どこにありますか.',
            situation: 'Kamu mencari kunci yang hilang. Kamu dapat mengatakannya dengan:',
            meaning: 'Untuk menanyakan keberadaan benda, gunakan Nはどこにありますか. どこ meminta informasi tempat, に menandai lokasi keberadaan, dan あります digunakan untuk benda atau hal yang tidak hidup. Jika yang dicari manusia atau hewan, predikatnya berubah menjadi います.',
            meaningSpotlight: {
                heading: 'Menanyakan lokasi benda dengan どこにありますか',
                interpretation: 'Pada kalimat ini, kunci menjadi topik yang sedang dicari, sementara どこに meminta lokasi kunci itu. Pembicara tidak menanyakan “kunci yang mana”, tetapi ingin tahu tempat keberadaannya. Karena 鍵 adalah benda, digunakan あります.'
            },
            formation: {
                steps: [
                    {
                        from: '本[ほん]',
                        to: '本[ほん]はどこにありますか。',
                        note: 'Untuk menanyakan tempat benda, susun benda＋は＋どこにありますか.'
                    }
                ],
                rows: [
                    {
                        base: '本[ほん]',
                        formed: '本[ほん]はどこにありますか。',
                        note: 'Buku adalah benda, sehingga memakai あります.'
                    },
                    {
                        base: '病院[びょういん]',
                        formed: '病院[びょういん]はどこにありますか。',
                        note: 'Bangunan juga ditanyakan keberadaannya dengan あります.'
                    }
                ],
                note: 'Susun benda + は + どこにありますか. Jawab dengan lokasi + にあります, misalnya 引き出しの中にあります; untuk orang gunakan どこにいますか.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu mencari kunci yang hilang.',
                    ja: '鍵[かぎ]はどこにありますか。',
                    translation: 'Kunci ada di mana?',
                    note: 'どこにありますか meminta lokasi kunci, bukan identitasnya.'
                },
                {
                    kind: 'dialogue',
                    context: 'Percakapan singkat yang memakai pola dalam interaksi.',
                    ja: 'A：辞書[じしょ]はどこにありますか。\nB：棚[たな]の上[うえ]にあります。',
                    translation: 'A: Kamus di mana? B: Di atas rak.',
                    note: 'Jawaban 棚の上にあります menyebut lokasi tempat kamus ditemukan.'
                },
                {
                    kind: 'reading',
                    context: 'Cuplikan pendek untuk melihat pola dalam beberapa kalimat.',
                    ja: '地図[ちず]が見[み]つかりません。地図[ちず]はどこにありますか。',
                    translation: 'Petanya tidak ditemukan. Peta itu ada di mana?',
                    note: 'Bentuk tanya dipakai karena peta belum ditemukan dan lokasinya belum diketahui.'
                }
            ],
            usage: {
                when: 'Menanyakan lokasi benda dengan どこにありますか.',
                nuance: 'Jika yang dicari orang/hewan, ganti あります dengan います.'
            },
            mistakes: [
                {
                    wrong: '鍵[かぎ]はどこをありますか。',
                    right: '鍵[かぎ]はどこにありますか。',
                    reason: 'あります untuk keberadaan memakai に, bukan を, pada kata tanya lokasi: どこにありますか.'
                }
            ],
            contrast: {
                title: 'Perbedaan fungsi dalam konteks',
                left: {
                    ja: '鍵[かぎ]はどこにありますか。',
                    translation: 'Kunci ada di mana?',
                    note: 'あります digunakan ketika mencari benda seperti kunci.'
                },
                right: {
                    ja: '田中[たなか]さんはどこにいますか。',
                    translation: 'Tanaka ada di mana?',
                    note: 'います digunakan jika yang dicari orang atau hewan.'
                },
                takeaway: 'あります untuk benda, います untuk orang dan hewan.'
            },
            summary: [
                'Menanyakan lokasi benda dengan どこにありますか.',
                'Tanyakan lokasi benda dengan Nはどこにありますか.',
                'あります untuk benda, います untuk orang dan hewan.'
            ],
            production: {
                prompt: 'Kamu tidak menemukan kunci. Tanyakan lokasinya dengan bentuk ありますか.',
                sample: '鍵[かぎ]はどこにありますか。',
                translation: 'Kunci ada di mana?',
                note: 'Gunakan susunan yang ditunjukkan pada bagian pembentukan; sesuaikan kata atau situasinya tanpa mengubah fungsi pola.'
            }
        },
        questionFeedback: [
            [
                "で biasanya menandai tempat kegiatan; pertanyaan keberadaan kulkas memakai どこにありますか.",
                "Tepat. に menandai tempat keberadaan yang ditanyakan oleh どこ.",
                "を tidak menandai tempat keberadaan kulkas.",
                "と tidak menandai lokasi yang ditanyakan; gunakan に."
            ],
            [
                "を tidak menandai tempat keberadaan; gunakan どこにありますか.",
                "Kunci adalah benda dan memakai あります, bukan います.",
                "Tepat. 鍵はどこにありますか menanyakan lokasi kunci.",
                "どこがしますか bukan pertanyaan lokasi keberadaan; gunakan どこにありますか."
            ],
            [
                "Tepat. 洗面所にあります menjawab lokasi mesin cuci di tempat cuci muka.",
                "三千円 menyatakan harga, bukan lokasi mesin cuci.",
                "あした menyatakan waktu besok, bukan tempat.",
                "Lokasi keberadaan ditandai に, bukan を."
            ]
        ]
    },
    G094: {
        teaching: {
            goal: 'Menyebut lokasi benda yang sudah menjadi topik.',
            situation: 'Kamu menjelaskan posisi ponsel yang sedang dicari. Kamu dapat mengatakannya dengan:',
            meaning: 'Pola Nは場所にあります memberi tahu lokasi benda yang sudah diketahui atau sedang dibahas. は menandai benda sebagai topik, sedangkan lokasi + にあります memberikan informasi yang baru. Ini berbeda fokus dari 場所にNがあります yang lebih memperkenalkan benda apa yang terdapat di tempat tersebut.',
            meaningSpotlight: {
                heading: 'Menyebut lokasi benda yang sudah menjadi topik',
                interpretation: 'Pada kalimat ini, ponsel adalah benda yang sedang dibicarakan. 机の上に menunjukkan tempat ponsel berada, dan あります menegaskan keberadaan benda itu. Fokus jawaban adalah “di atas meja”, bukan memperkenalkan keberadaan ponsel yang belum diketahui.'
            },
            formation: {
                steps: [
                    {
                        from: '本[ほん]・棚[たな]',
                        to: '本[ほん]は棚[たな]にあります。',
                        note: 'Jadikan benda yang dicari sebagai topik, lalu beri frasa lokasi＋にあります.'
                    }
                ],
                rows: [
                    {
                        base: '本[ほん]・棚[たな]',
                        formed: '本[ほん]は棚[たな]にあります。',
                        note: '本 ditetapkan sebagai topik sebelum lokasinya diberikan.'
                    },
                    {
                        base: 'かばん・部屋[へや]',
                        formed: 'かばんは部屋[へや]にあります。',
                        note: '部屋に menandai lokasi keberadaan tas.'
                    }
                ],
                note: 'Susun benda + は + tempat + にあります. Gunakan に, bukan で, karena あります menyatakan keberadaan dan bukan kegiatan yang berlangsung di tempat itu.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu menjelaskan posisi ponsel yang sedang dicari.',
                    ja: 'スマホは机[つくえ]の上[うえ]にあります。',
                    translation: 'Ponsel ada di atas meja.',
                    note: 'スマホ yang sudah diketahui menjadi topik; lokasi barunya disebut setelah は.'
                },
                {
                    kind: 'dialogue',
                    context: 'Percakapan singkat yang memakai pola dalam interaksi.',
                    ja: 'A：かばんはどこですか。\nB：椅子[いす]の下[した]にあります。',
                    translation: 'A: Tas di mana? B: Di bawah kursi.',
                    note: '椅子の下にあります menjadi jawaban tempat tas yang sedang dicari.'
                },
                {
                    kind: 'reading',
                    context: 'Cuplikan pendek untuk melihat pola dalam beberapa kalimat.',
                    ja: '私[わたし]の辞書[じしょ]は本棚[ほんだな]にあります。ノートは机[つくえ]にあります。',
                    translation: 'Kamus saya ada di rak buku. Buku catatan ada di meja.',
                    note: 'Dua benda diberi lokasi masing-masing dengan pola は〜にあります.'
                }
            ],
            usage: {
                when: 'Menyebut lokasi benda yang sudah menjadi topik.',
                nuance: 'Fokus jawaban ada pada tempatnya.'
            },
            mistakes: [
                {
                    wrong: 'スマホは机[つくえ]の上[うえ]をあります。',
                    right: 'スマホは机[つくえ]の上[うえ]にあります。',
                    reason: 'Pada predikat keberadaan あります, lokasi ditandai に, bukan を.'
                }
            ],
            contrast: {
                title: 'Perbedaan fungsi dalam konteks',
                left: {
                    ja: 'スマホは机[つくえ]の上[うえ]にあります。',
                    translation: 'Ponsel ada di atas meja.',
                    note: 'Ponsel adalah topik yang lokasinya dijelaskan setelah は.'
                },
                right: {
                    ja: '机[つくえ]の上[うえ]にスマホがあります。',
                    translation: 'Ada ponsel di atas meja.',
                    note: 'Susunan lokasiに bendaがあります memperkenalkan keberadaan benda di tempat itu.'
                },
                takeaway: 'Bendaは lokasiにあります menjelaskan lokasi benda tertentu; lokasiに bendaがあります memperkenalkan keberadaan.'
            },
            summary: [
                'Menyebut lokasi benda yang sudah menjadi topik.',
                'Susun benda＋は＋tempat＋にあります untuk memberi lokasi benda yang diketahui.',
                'Bendaは lokasiにあります menjelaskan lokasi benda tertentu; lokasiに bendaがあります memperkenalkan keberadaan.'
            ],
            production: {
                prompt: 'Jawab pertanyaan lokasi ponsel: ponsel ada di atas meja.',
                sample: 'スマホは机[つくえ]の上[うえ]にあります。',
                translation: 'Ponsel ada di atas meja.',
                note: 'Gunakan susunan yang ditunjukkan pada bagian pembentukan; sesuaikan kata atau situasinya tanpa mengubah fungsi pola.'
            }
        },
        questionFeedback: [
            [
                "を tidak menandai dapur sebagai lokasi keberadaan; gunakan に.",
                "で menandai tempat kegiatan; untuk keberadaan kulkas gunakan に.",
                "と tidak menandai tempat keberadaan kulkas.",
                "Tepat. 台所にあります menyatakan kulkas berada di dapur."
            ],
            [
                "Tepat. Buku menjadi topik dengan は, rak menjadi lokasi dengan に, dan predikatnya あります.",
                "います dipakai untuk orang atau hewan; buku memakai あります.",
                "棚であります adalah predikat nominal, bukan ungkapan keberadaan buku di rak; gunakan 棚にあります.",
                "Buku adalah topik keberadaan, bukan objek dengan を; gunakan は."
            ],
            [
                "います bukan predikat keberadaan dasar untuk tumbuhan seperti pohon.",
                "Tepat. Pohon sebagai tumbuhan memakai あります dalam pola dasar ini.",
                "します berarti melakukan, bukan menyatakan letak pohon.",
                "行きます berarti pergi, bukan berada di taman."
            ]
        ]
    },
    G095: {
        teaching: {
            goal: 'Menyebut lokasi orang yang sudah menjadi topik.',
            situation: 'Kamu memberi tahu lokasi kakakmu. Kamu dapat mengatakannya dengan:',
            meaning: 'Pola orang/hewan + は + tempat + にいます menjelaskan lokasi makhluk hidup yang sudah dikenal dalam percakapan. Topik diberi は; keterangan lokasi ditandai に dan ditutup dengan います. Bandingkan dengan tempat + に + orangがいます yang menyoroti siapa yang ada di suatu lokasi.',
            meaningSpotlight: {
                heading: 'Menyebut lokasi orang yang sudah menjadi topik',
                interpretation: 'Pada kalimat ini, kakak perempuan menjadi topik, dan pembicara memberi tahu keberadaannya saat ini. 今 memperjelas waktu, 学校に menjelaskan lokasi, sedangkan います dipilih karena yang dibicarakan adalah seseorang.'
            },
            formation: {
                steps: [
                    {
                        from: '母[はは]・家[いえ]',
                        to: '母[はは]は家[いえ]にいます。',
                        note: 'Jadikan orang/hewan sebagai topik, lalu sebutkan tempat＋にいます.'
                    }
                ],
                rows: [
                    {
                        base: '母[はは]・家[いえ]',
                        formed: '母[はは]は家[いえ]にいます。',
                        note: 'Untuk ibu, pilih います karena orang termasuk makhluk hidup.'
                    },
                    {
                        base: '犬[いぬ]・庭[にわ]',
                        formed: '犬[いぬ]は庭[にわ]にいます。',
                        note: 'Anjing memakai います, sama seperti manusia.'
                    }
                ],
                note: 'Susun orang/hewan + は + tempat + にいます. Jangan menggunakan あります untuk kakak, teman, atau hewan sebagai makhluk hidup dalam pola dasar ini.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kamu memberi tahu lokasi kakakmu.',
                    ja: '姉[あね]は今[いま]、学校[がっこう]にいます。',
                    translation: 'Kakak perempuan saya sekarang ada di sekolah.',
                    note: '姉 menjadi topik; 学校にいます memberitahu lokasinya sekarang.'
                },
                {
                    kind: 'dialogue',
                    context: 'Percakapan singkat yang memakai pola dalam interaksi.',
                    ja: 'A：先生[せんせい]はどこにいますか。\nB：教室[きょうしつ]にいます。',
                    translation: 'A: Guru di mana? B: Di kelas.',
                    note: '教室にいます menjawab posisi guru dengan verba untuk manusia.'
                },
                {
                    kind: 'reading',
                    context: 'Cuplikan pendek untuk melihat pola dalam beberapa kalimat.',
                    ja: '父[ちち]は会社[かいしゃ]にいます。母[はは]は家[いえ]にいます。',
                    translation: 'Ayah ada di kantor. Ibu ada di rumah.',
                    note: '父 dan 母 adalah orang, sehingga keduanya memakai います di tempat masing-masing.'
                }
            ],
            usage: {
                when: 'Menyebut lokasi orang yang sudah menjadi topik.',
                nuance: 'Jangan gunakan あります untuk manusia.'
            },
            mistakes: [
                {
                    wrong: '姉[あね]は学校[がっこう]にあります。',
                    right: '姉[あね]は今[いま]、学校[がっこう]にいます。',
                    reason: 'Orang memakai います, bukan あります.'
                }
            ],
            contrast: {
                title: 'Perbedaan fungsi dalam konteks',
                left: {
                    ja: '姉[あね]は今[いま]、学校[がっこう]にいます。',
                    translation: 'Kakak perempuan saya sekarang ada di sekolah.',
                    note: 'Kakak menjadi topik dengan は sebelum tempatnya dijelaskan.'
                },
                right: {
                    ja: '学校[がっこう]に姉[あね]がいます。',
                    translation: 'Ada kakak saya di sekolah.',
                    note: '姉が memperkenalkan siapa yang ada di sekolah sebagai informasi baru.'
                },
                takeaway: 'は memperlakukan orang sebagai topik; が memperkenalkan siapa yang ada.'
            },
            summary: [
                'Menyebut lokasi orang yang sudah menjadi topik.',
                'Susun orang/hewan＋は＋tempat＋にいます untuk memberi lokasi makhluk hidup.',
                'は memperlakukan orang sebagai topik; が memperkenalkan siapa yang ada.'
            ],
            production: {
                prompt: 'Beri tahu teman bahwa kakak perempuanmu sekarang ada di sekolah.',
                sample: '姉[あね]は今[いま]、学校[がっこう]にいます。',
                translation: 'Kakak perempuan saya sekarang ada di sekolah.',
                note: 'Gunakan susunan yang ditunjukkan pada bagian pembentukan; sesuaikan kata atau situasinya tanpa mengubah fungsi pola.'
            }
        },
        questionFeedback: [
            [
                "あります bukan predikat keberadaan dasar untuk orang; gunakan います.",
                "します berarti melakukan dan tidak menyatakan keberadaan ibu.",
                "Tepat. Ibu adalah orang, sehingga lokasi keberadaannya memakai います.",
                "買います berarti membeli, bukan berada di dapur."
            ],
            [
                "Tepat. 犬は庭にいます menyatakan lokasi anjing di taman.",
                "います sendiri tidak menyatakan aktivitas berlari; hanya keberadaan anjing.",
                "犬 berarti anjing, bukan pohon, dan predikatnya います.",
                "Kalimat ini positif; tidak ada anjing dinyatakan dengan いません."
            ],
            [
                "Teman adalah orang dan memakai います, bukan あります.",
                "Tempat keberadaan orang ditandai に, bukan で.",
                "友達 adalah topik dengan は, bukan objek dengan を.",
                "Tepat. 友達は居間にいます menyatakan teman berada di ruang keluarga."
            ]
        ]
    },
};
