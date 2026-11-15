// Authored Indonesian lessons; each entry and option response is written for its objective.
export default {
    G001: {
        teaching: {
            goal: 'Memahami kalimat sopan yang menyebut identitas, status, atau pekerjaan seseorang.',
            situation: 'Kamu memperkenalkan diri kepada teman sekelas baru. Untuk menjelaskan bahwa kamu seorang pelajar, kamu mengatakan:',
            meaning: 'です dalam contoh ini menyampaikan identitas atau golongan secara sopan: pembicara termasuk kelompok pelajar. Fungsi yang sama dapat dipakai untuk menyebut pekerjaan atau kebangsaan.\n\nDalam bahasa Indonesia, maknanya bisa dipahami sebagai “adalah”, tetapi kata itu tidak harus muncul dalam terjemahan. “Saya pelajar” dan “Saya seorang pelajar” sama-sama alami. Jangan menganggap です selalu memiliki satu padanan kata yang wajib diterjemahkan.',
            meaningSpotlight: {
                heading: 'Menyampaikan identitas dengan sopan',
                interpretation: 'Pembicara memberi tahu bahwa dirinya seorang pelajar. Informasi utamanya adalah status orang tersebut; kalimat ini tidak menceritakan kegiatan yang sedang ia lakukan.\n\nPada contoh ini, 私[わたし] merujuk pada pembicara, sedangkan 学生[がくせい] menyebut identitasnya sebagai pelajar. Saat dibaca bersama, kalimat itu membantu lawan bicara mengenali siapa pembicara dalam situasi perkenalan.'
            },
            formation: {
                steps: [
                    {
                        from: '学生[がくせい]',
                        to: '学生[がくせい]です。',
                        note: 'Ambil nama golongan lalu tambahkan です untuk menjadi predikat sopan.'
                    }
                ],
                rows: [
                    {
                        base: 'エンジニア',
                        formed: 'エンジニアです。',
                        note: 'Nama pekerjaan langsung diikuti です.'
                    },
                    {
                        base: 'インドネシア人[じん]',
                        formed: 'インドネシア人[じん]です。',
                        note: 'Kebangsaan juga berupa kata benda.'
                    }
                ],
                note: 'Untuk menyebut topik secara lengkap, letakkan topik dan は sebelum predikat. ます dipakai pada kata kerja, bukan pada nama pekerjaan.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Perkenalan singkat.',
                    ja: '私[わたし]は学生[がくせい]です。',
                    translation: 'Saya seorang pelajar.',
                    note: '学生です memberi keterangan identitas tentang pembicara.'
                },
                {
                    kind: 'dialogue',
                    context: 'Petugas menanyakan pekerjaan pengunjung.',
                    ja: 'A：お仕事[しごと]は？\nB：エンジニアです。',
                    translation: 'A: Pekerjaan Anda?\nB: Saya insinyur.',
                    note: 'Jawaban tidak mengulang 私 karena orang yang dimaksud sudah jelas.'
                },
                {
                    kind: 'reading',
                    context: 'Dua baris profil peserta kelas.',
                    ja: 'アニです。インドネシア人[じん]です。大学生[だいがくせい]です。',
                    translation: 'Saya Ani. Saya orang Indonesia. Saya mahasiswa.',
                    note: 'Nama, kebangsaan, dan status studi semuanya dapat menjadi predikat kata benda dengan です.'
                }
            ],
            usage: {
                when: 'Pakai saat memberi identitas, profesi, atau kategori dalam perkenalan sopan.',
                nuance: 'です memberi kesopanan pada pernyataan; dalam konteks ini maknanya “adalah”, bukan “melakukan”.'
            },
            mistakes: [
                {
                    wrong: '学生[がくせい]ます。',
                    right: '学生[がくせい]です。',
                    reason: '学生 adalah kata benda. ます tidak menempel langsung pada kata benda.'
                }
            ],
            contrast: {
                title: 'Identitas dan kegiatan',
                left: {
                    ja: '学生[がくせい]です。',
                    translation: 'Saya pelajar.',
                    note: 'Kata benda menyebut status orang.'
                },
                right: {
                    ja: '勉強[べんきょう]します。',
                    translation: 'Saya belajar.',
                    note: 'Kata kerja menyebut kegiatan dan memakai bentuk ます.'
                },
                takeaway: 'Pilih です untuk “siapa/apa”, dan bentuk kata kerja untuk “melakukan apa”.'
            },
            summary: [
                'です menyatakan identitas atau golongan dengan sopan.',
                'Tempelkan です langsung setelah kata benda.',
                'Hilangkan topik dalam jawaban bila orangnya sudah jelas.'
            ],
            production: {
                prompt: 'Tulis satu kalimat sopan tentang status atau pekerjaan Anda.',
                sample: '私[わたし]は会社員[かいしゃいん]です。',
                translation: 'Saya pegawai perusahaan.',
                note: 'Ganti 会社員 dengan kata benda yang sesuai; jangan tambahkan ます.'
            }
        },
        questionFeedback: [
            [
                'です langsung mengikuti エンジニア untuk memberi jawaban identitas yang sopan.',
                'ます melekat pada pangkal kata kerja; エンジニア adalah kata benda sehingga memerlukan です.',
                'を menandai objek kegiatan dan tidak dapat menutup jawaban identitas ini.',
                'か menanyakan sesuatu; jawaban pernyataan sopan tentang pekerjaan memerlukan です.'
            ],
            [
                'Makna “apakah” memerlukan pertanyaan seperti 学生ですか; kalimat ini tidak memiliki か.',
                'Penyangkalan memerlukan 学生ではありません; です di sini menyatakan identitas positif.',
                '学生です menyatakan bahwa pembicara seorang pelajar, dengan gaya sopan.',
                'Kalimat ini menyebut status pelajar; kegiatan belajar dinyatakan dengan 勉強します.'
            ],
            [
                '医者を hanya menandai dokter sebagai objek; itu belum menjadi jawaban pekerjaan.',
                '医者です menyatakan pekerjaan dokter dengan sopan dan lengkap dalam konteks jawaban.',
                '医者 adalah kata benda sehingga tidak dapat langsung diikuti ます.',
                '医者の membutuhkan kata benda lanjutan atau konteks penghilangan benda; untuk menyebut pekerjaan gunakan 医者です.'
            ]
        ]
    },
    G002: {
        teaching: {
            goal: 'Menyangkal identitas atau pekerjaan secara sopan.',
            situation: 'Seseorang mengira kamu guru, padahal kamu pelajar. Kamu dapat mengatakannya dengan:',
            meaning: 'ではありません adalah bentuk negatif sopan untuk predikat kata benda.',
            meaningSpotlight: {
                heading: 'Menyangkal identitas atau pekerjaan secara sopan',
                interpretation: 'Penolakan diarahkan pada status 先生, bukan pada tindakan mengajar. Topik 私は tetap sama, sedangkan predikatnya menjadi negatif.'
            },
            formation: {
                steps: [
                    {
                        from: '先生[せんせい]です',
                        to: '先生[せんせい]ではありません。',
                        note: 'Ganti です pada predikat kata benda menjadi ではありません.'
                    }
                ],
                rows: [
                    {
                        base: '先生[せんせい]です',
                        formed: '先生[せんせい]ではありません。',
                        note: 'Terapkan aturan yang sama pada 先生[せんせい]です.'
                    },
                    {
                        base: '学生[がくせい]です',
                        formed: '学生[がくせい]ではありません。',
                        note: 'Perhatikan bentuk hasil ketika unsur awal berubah menjadi 学生[がくせい]です.'
                    }
                ],
                note: 'じゃありません biasa dijumpai dalam percakapan; keduanya menegasikan status, bukan kegiatan.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Seseorang mengira kamu guru, padahal kamu pelajar.',
                    ja: '私[わたし]は先生[せんせい]ではありません。',
                    translation: 'Saya bukan guru.',
                    note: 'Kalimat ini memakai Nではありません untuk mencapai fungsi materi, bukan pola pembandingnya.'
                },
                {
                    kind: 'dialogue',
                    context: 'Percakapan singkat yang memakai pola dalam interaksi.',
                    ja: 'A：先生[せんせい]ですか。\nB：いいえ、先生[せんせい]ではありません。',
                    translation: 'A: Apakah Anda guru? B: Tidak, saya bukan guru.',
                    note: 'Perhatikan bagaimana respons mengikuti pertanyaan dan informasi yang sudah diketahui.'
                },
                {
                    kind: 'reading',
                    context: 'Cuplikan pendek untuk melihat pola dalam beberapa kalimat.',
                    ja: '父[ちち]は医者[いしゃ]ではありません。会社員[かいしゃいん]です。',
                    translation: 'Ayah saya bukan dokter. Ia pegawai perusahaan.',
                    note: 'Amati hubungan pola Nではありません dengan informasi di kalimat sekitarnya.'
                }
            ],
            usage: {
                when: 'Menyangkal identitas atau pekerjaan secara sopan.',
                nuance: 'Bentuk percakapan じゃありません memiliki fungsi yang sama tetapi terasa lebih santai.'
            },
            mistakes: [
                {
                    wrong: '先生[せんせい]ません。',
                    right: '私[わたし]は先生[せんせい]ではありません。',
                    reason: 'ません adalah akhiran kata kerja; untuk menolak identitas berupa kata benda pakai ではありません.'
                }
            ],
            contrast: {
                title: 'Bedakan dengan bentuk yang mirip',
                left: {
                    ja: '私[わたし]は先生[せんせい]ではありません。',
                    translation: 'Saya bukan guru.',
                    note: 'Bentuk sasaran materi: Nではありません.'
                },
                right: {
                    ja: '先生[せんせい]です。',
                    translation: 'Saya guru.',
                    note: 'Bentuk pembanding menyampaikan makna “Saya guru.”.'
                },
                takeaway: 'です menyatakan identitas positif, ではありません menyangkal identitas itu.'
            },
            summary: [
                'Menyangkal identitas atau pekerjaan secara sopan.',
                'Perhatikan susunan Nではありません dan perubahan bentuk pada contoh.',
                'です menyatakan identitas positif, ではありません menyangkal identitas itu.'
            ],
            production: {
                prompt: 'Tulis satu kalimat yang menyangkal identitas atau pekerjaan secara sopan. Pilih contoh dari kehidupanmu sendiri.',
                sample: '私[わたし]は先生[せんせい]ではありません。',
                translation: 'Saya bukan guru.',
                note: 'Contoh ini menunjukkan pola Nではありません. Ubah isi kalimat tanpa mengubah fungsi gramatikalnya.'
            }
        },
        questionFeedback: [
            [
                '学生です menyatakan “Saya pelajar”, sedangkan soal meminta penyangkalan “Saya bukan pelajar”.',
                '学生ではありません tepat menyangkal status pelajar secara sopan dengan pola yang diminta.',
                'ではあります merupakan bentuk positif yang dapat memberi penegasan; tidak menyangkal status pelajar.',
                'ません tidak menempel langsung pada kata benda 学生. Gunakan 学生ではありません untuk menyangkal identitas.'
            ],
            [
                'Kalimat ini menyangkal pekerjaan insinyur dengan ではありません, bukan menyatakan bahwa orang itu insinyur.',
                'Kalimat berakhir dengan ではありません tanpa か; ini pernyataan negatif, bukan pertanyaan.',
                'エンジニア berarti insinyur, bukan dokter. Yang disangkal adalah pekerjaan insinyur.',
                'あの人はエンジニアではありません berarti orang itu bukan insinyur: あの人 adalah topik dan pekerjaannya disangkal.'
            ],
            [
                'いいえ menolak dugaan dokter dan 医者ではありません menjelaskan bahwa Anda bukan dokter, sesuai koreksi yang diminta.',
                'はい、医者です membenarkan bahwa Anda dokter, berlawanan dengan koreksi “Saya bukan dokter”.',
                'いいえ menolak dugaan, tetapi 医者です justru menyatakan Anda dokter. Gunakan 医者ではありません untuk penyangkalan yang diminta.',
                'はい membenarkan dugaan dan 医者ではあります tetap menyatakan identitas dokter secara positif; keduanya tidak menyampaikan bahwa Anda bukan dokter.'
            ]
        ]
    },
    G003: {
        teaching: {
            goal: 'Memperkenalkan topik lalu memberikan keterangannya.',
            situation: 'Anda menjelaskan siapa orang yang terlihat pada foto kelas.',
            meaning: 'は menunjukkan hal yang sedang dibicarakan. Dalam NはNです, bagian sebelum は adalah topik, dan bagian sesudahnya memberi identitas topik. Partikel ini ditulis は tetapi dibaca わ.',
            meaningSpotlight: {
                heading: 'Menandai topik yang sedang dibicarakan dengan は',
                interpretation: "Pada kalimat tersebut, リナさん adalah orang yang sedang dibicarakan dan ditandai dengan は sebagai topik. Bagian 大学生[だいがくせい]です memberikan informasi bahwa Rina adalah mahasiswa. は menunjukkan apa yang menjadi topik, bukan dengan sendirinya berarti “adalah”."
            },
            formation: {
                steps: [
                    {
                        from: 'アニさん',
                        to: 'アニさんは学生[がくせい]です。',
                        note: 'Tambahkan は setelah topik Ani, kemudian isi keterangannya dengan 学生です.'
                    }
                ],
                rows: [
                    {
                        base: '私[わたし]',
                        formed: '私[わたし]は会社員[かいしゃいん]です。',
                        note: 'Pembicara menjadi topik.'
                    },
                    {
                        base: 'あの人[ひと]',
                        formed: 'あの人[ひと]は先生[せんせい]です。',
                        note: 'Orang yang ditunjuk menjadi topik.'
                    }
                ],
                note: 'は tidak berarti “adalah” sendirian. です menutup predikat kata benda, sedangkan は memisahkan topik dari keterangannya.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Menjelaskan status teman.',
                    ja: 'リナさんは大学生[だいがくせい]です。',
                    translation: 'Rina seorang mahasiswa.',
                    note: 'リナさんは memberi tahu bahwa keterangan berikut membahas Rina.'
                },
                {
                    kind: 'dialogue',
                    context: 'Melihat foto keluarga.',
                    ja: 'A：この人[ひと]は？\nB：姉[あね]です。姉[あね]は先生[せんせい]です。',
                    translation: 'A: Orang ini siapa?\nB: Kakak perempuan saya. Kakak saya seorang guru.',
                    note: 'Jawaban kedua menjadikan kakak sebagai topik lalu menyebut profesinya.'
                },
                {
                    kind: 'reading',
                    context: 'Daftar perkenalan dua peserta.',
                    ja: 'アニさんは学生[がくせい]です。リナさんは会社員[かいしゃいん]です。二人[ふたり]はインドネシア人[じん]です。',
                    translation: 'Ani pelajar. Rina pegawai perusahaan. Keduanya orang Indonesia.',
                    note: 'Setiap は membuka topik untuk keterangan sesudahnya; topiknya dapat berupa satu atau dua orang.'
                }
            ],
            usage: {
                when: 'Pakai untuk menyajikan informasi tentang orang atau benda yang Anda jadikan pokok pembicaraan.',
                nuance: 'Topik dapat dihilangkan saat jelas. は tidak selalu sama dengan subjek; di sini cukup pahami hubungan topik dan keterangan.'
            },
            mistakes: [
                {
                    wrong: '私[わたし]わ学生[がくせい]です。',
                    right: '私[わたし]は学生[がくせい]です。',
                    reason: 'Bunyi partikel adalah わ, tetapi ejaan partikel topiknya tetap は.'
                }
            ],
            contrast: {
                title: 'Topik dan hubungan kepemilikan',
                left: {
                    ja: '先生[せんせい]はアニさんです。',
                    translation: 'Gurunya adalah Ani.',
                    note: 'は menetapkan guru sebagai topik lalu mengidentifikasinya.'
                },
                right: {
                    ja: '先生[せんせい]の本[ほん]です。',
                    translation: 'Itu buku milik guru.',
                    note: 'の menghubungkan guru dengan buku; guru bukan topik yang diberi identitas.'
                },
                takeaway: 'は membagi kalimat menjadi topik dan keterangan, sedangkan の menyambung dua kata benda.'
            },
            summary: [
                'は menetapkan hal yang dibicarakan.',
                'Susun topik + は + keterangan kata benda + です.',
                'Tuliskan は dan bacalah わ ketika menjadi partikel topik.'
            ],
            production: {
                prompt: 'Perkenalkan seorang teman sebagai pelajar dengan menyebutkan namanya.',
                sample: 'アニさんは学生[がくせい]です。',
                translation: 'Ani seorang pelajar.',
                note: 'Tempatkan は setelah nama teman, bukan setelah kata 学生.'
            }
        },
        questionFeedback: [
            [
                'の menghubungkan dua kata benda seperti 私の本; targetnya menetapkan 私 sebagai topik.',
                'を menandai objek kata kerja, sedangkan 学生です adalah predikat identitas.',
                'は menetapkan 私 sebagai topik yang diterangkan oleh 学生です.',
                'で dapat menandai tempat atau sarana kegiatan, bukan topik identitas ini.'
            ],
            [
                'あの人は menetapkan orang itu sebagai topik; 医者です menyebut bahwa ia dokter.',
                'の diperlukan untuk hubungan kepemilikan; は di sini menyatakan topik dan keterangan.',
                'Topiknya あの人, bukan 私, sehingga kalimat membahas orang itu.',
                'Akhirnya です tanpa か, sehingga ini pernyataan pekerjaan.'
            ],
            [
                'アニさんの先生 berarti guru Ani; itu tidak menyatakan Ani sebagai guru.',
                'を tidak menandai topik dalam pola identitas; gunakan アニさんは.',
                'です menutup predikat; urutan ini menaruh は setelah predikat sehingga tidak membentuk pola topik yang diminta.',
                'アニさんは menjadi topik, lalu 先生です menyatakan pekerjaan Ani.'
            ]
        ]
    },
    G004: {
        teaching: {
            goal: 'Mengubah pernyataan sopan menjadi pertanyaan ya atau tidak.',
            situation: 'Anda ingin memastikan apakah kenalan baru seorang pelajar.',
            meaning: 'か di akhir kalimat sopan menanyakan apakah isinya benar. Urutan topik dan keterangannya tidak berubah. Untuk jawaban positif gunakan はい bersama pernyataan yang membenarkan isi pertanyaan.',
            meaningSpotlight: {
                heading: 'Membentuk pertanyaan ya atau tidak dengan か',
                interpretation: 'ですか menanyakan kebenaran status 大学生. Jawabannya dapat berupa はい atau いいえ, lalu penjelasan singkat.'
            },
            formation: {
                steps: [
                    {
                        from: '学生[がくせい]です。',
                        to: '学生[がくせい]ですか。',
                        note: 'Pertahankan です lalu tambahkan partikel akhir か.'
                    }
                ],
                rows: [
                    {
                        base: '医者[いしゃ]です。',
                        formed: '医者[いしゃ]ですか。',
                        note: 'Menanyakan pekerjaan dokter.'
                    },
                    {
                        base: '日本人[にほんじん]です。',
                        formed: '日本人[にほんじん]ですか。',
                        note: 'Menanyakan kebangsaan.'
                    }
                ],
                note: 'Dalam pola sopan ini pertanyaan berakhir ですか. Tanda tanya boleh dipakai dalam tulisan santai, tetapi tidak menggantikan latihan pembentukan dengan か.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Memastikan status teman baru.',
                    ja: '大学生[だいがくせい]ですか。',
                    translation: 'Apakah Anda mahasiswa?',
                    note: 'Identitas orang yang ditanya dapat dipahami tanpa menyebut あなた.'
                },
                {
                    kind: 'dialogue',
                    context: 'Menanyakan pekerjaan di acara perkenalan.',
                    ja: 'A：エンジニアですか。\nB：はい、エンジニアです。',
                    translation: 'A: Apakah Anda insinyur?\nB: Ya, saya insinyur.',
                    note: 'Jawaban membenarkan isi pertanyaan, bukan mengulang か.'
                },
                {
                    kind: 'reading',
                    context: 'Pesan singkat untuk teman kelas.',
                    ja: 'アニさん、学生[がくせい]ですか。私[わたし]も学生[がくせい]です。よろしくおねがいします。',
                    translation: 'Ani, apakah Anda pelajar? Saya juga pelajar. Senang berkenalan dengan Anda.',
                    note: 'Pesan memuat satu pertanyaan kemudian informasi pembicara; hanya pertanyaan memakai か.'
                }
            ],
            usage: {
                when: 'Pakai saat memastikan dugaan tentang identitas dengan sopan.',
                nuance: 'か meminta jawaban; はい atau いいえ biasanya diikuti keterangan agar maksud jelas. Latihan ini menggunakan pertanyaan positif sederhana.'
            },
            mistakes: [
                {
                    wrong: '医者[いしゃ]かです。',
                    right: '医者[いしゃ]ですか。',
                    reason: 'Partikel pertanyaan berada setelah seluruh predikat sopan, bukan di antara kata benda dan です.'
                }
            ],
            contrast: {
                title: 'Pernyataan dan pertanyaan',
                left: {
                    ja: 'アニさんは学生[がくせい]です。',
                    translation: 'Ani pelajar.',
                    note: 'Menyampaikan informasi yang dianggap benar.'
                },
                right: {
                    ja: 'アニさんは学生[がくせい]ですか。',
                    translation: 'Apakah Ani pelajar?',
                    note: 'Meminta konfirmasi informasi yang sama.'
                },
                takeaway: 'Penambahan か mengubah tujuan kalimat dari memberi informasi menjadi meminta konfirmasi.'
            },
            summary: [
                'か membuat pertanyaan tentang benar tidaknya isi kalimat.',
                'Tambahkan か sesudah predikat sopan: Nですか.',
                'Jawab pertanyaan positif dengan はい untuk membenarkan atau いいえ untuk menyangkal.'
            ],
            production: {
                prompt: 'Tanyakan dengan sopan apakah kenalan baru seorang guru.',
                sample: '先生[せんせい]ですか。',
                translation: 'Apakah Anda guru?',
                note: 'か berada sesudah です; topik boleh tidak disebut karena lawan bicara jelas.'
            }
        },
        questionFeedback: [
            [
                'か tidak disisipkan sebelum です; akhir pertanyaannya harus ですか.',
                '医者です diikuti か menjadi pertanyaan sopan tanpa mengubah susunan kata.',
                'か adalah partikel akhir pertanyaan ini, bukan kata pembuka sebelum 医者.',
                'を menandai objek, bukan pertanyaan; gunakan 医者ですか.'
            ],
            [
                'Pernyataan “orang itu pelajar” akan berakhir です; か menunjukkan bahwa pembicara bertanya.',
                'Tidak ada bentuk negatif ではありません; yang ditanyakan adalah identitas positif.',
                'Kalimat tidak memakai どれ untuk pemilihan; ですか meminta konfirmasi ya atau tidak.',
                'あの人は学生ですか menanyakan apakah orang itu seorang pelajar.'
            ],
            [
                'Ini menyangkal bahwa Anda insinyur, padahal konteks menyatakan Anda memang insinyur.',
                'いいえ menolak dugaan tetapi エンジニアです membenarkannya; pasangan ini tidak sesuai konteks.',
                'はい membenarkan dan エンジニアです menegaskan pekerjaan yang benar.',
                'はい berlawanan dengan penyangkalan エンジニアではありません untuk konteks ini.'
            ]
        ]
    },
    G005: {
        teaching: {
            goal: 'Menyusun frasa kepemilikan dan afiliasi dengan urutan yang tepat.',
            situation: 'Anda memilah buku dan payung milik anggota keluarga.',
            meaning: 'Dalam N1のN2, N2 adalah benda atau orang utama yang diterangkan. N1 memberi hubungan seperti pemilik atau afiliasi. Karena urutannya berbeda dari bahasa Indonesia, “buku guru” disusun guru + の + buku.',
            meaningSpotlight: {
                heading: 'Menghubungkan dua kata benda dengan の',
                interpretation: "Pada kalimat tersebut, benda yang ditunjuk adalah sebuah buku. 先生[せんせい]の menerangkan hubungan buku itu dengan guru, sedangkan 本[ほん] adalah kata benda utamanya. Susunan 先生の本 berarti “buku milik guru”, bukan “guru milik buku”."
            },
            formation: {
                steps: [
                    {
                        from: '先生[せんせい]／本[ほん]',
                        to: '先生[せんせい]の本[ほん]',
                        note: 'Tempatkan pemilik lebih dahulu, lalu の dan benda yang dimiliki.'
                    }
                ],
                rows: [
                    {
                        base: '私[わたし]／名前[なまえ]',
                        formed: '私[わたし]の名前[なまえ]',
                        note: 'Nama menjadi kata benda utama.'
                    },
                    {
                        base: '大学[だいがく]／先生[せんせい]',
                        formed: '大学[だいがく]の先生[せんせい]',
                        note: 'Universitas menerangkan afiliasi guru, bukan pemilik seseorang.'
                    }
                ],
                note: 'の tidak selalu berarti kepemilikan harfiah. Lihat hubungan kedua kata bendanya; unsur utama tetap di sebelah kanan.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Mengidentifikasi buku yang tertinggal.',
                    ja: 'これは先生[せんせい]の本[ほん]です。',
                    translation: 'Ini buku milik guru.',
                    note: 'Benda yang diidentifikasi adalah 本; 先生の menjelaskan pemiliknya.'
                },
                {
                    kind: 'dialogue',
                    context: 'Teman menanyakan nama.',
                    ja: 'A：お名前[なまえ]は？\nB：私[わたし]の名前[なまえ]はアニです。',
                    translation: 'A: Siapa nama Anda?\nB: Nama saya Ani.',
                    note: '私の名前 adalah satu frasa; seluruh frasa itu menjadi topik dengan は.'
                },
                {
                    kind: 'reading',
                    context: 'Catatan tentang keluarga.',
                    ja: '母[はは]は大学[だいがく]の先生[せんせい]です。これは母[はは]の辞書[じしょ]です。',
                    translation: 'Ibu dosen universitas. Ini kamus milik ibu.',
                    note: 'の pertama menyatakan afiliasi, sedangkan の kedua menyatakan pemilik benda.'
                }
            ],
            usage: {
                when: 'Pakai untuk menerangkan kata benda dengan pemilik, organisasi, atau hubungan kata benda lain.',
                nuance: 'Frasa N1のN2 belum tentu kalimat lengkap; tambahkan predikat sesuai keperluan, misalnya です untuk identifikasi.'
            },
            mistakes: [
                {
                    wrong: '本[ほん]の先生[せんせい]です。',
                    right: '先生[せんせい]の本[ほん]です。',
                    reason: 'Untuk maksud “buku milik guru”, 本 harus menjadi kata benda utama di kanan. Urutan terbalik tidak menyatakan pemilikan buku itu.'
                }
            ],
            contrast: {
                title: 'Buku saya dan guru saya',
                left: {
                    ja: '私[わたし]の本[ほん]です。',
                    translation: 'Itu buku saya.',
                    note: 'Unsur utama 本 adalah benda yang dimiliki.'
                },
                right: {
                    ja: '私[わたし]の先生[せんせい]です。',
                    translation: 'Beliau guru saya.',
                    note: 'Unsur utama 先生 adalah orang yang memiliki hubungan mengajar dengan saya.'
                },
                takeaway: 'Baca unsur setelah の lebih dulu untuk mengetahui apa atau siapa yang diterangkan.'
            },
            summary: [
                'の menghubungkan pemilik atau afiliasi dengan kata benda utama.',
                'Susun penerang + の + kata benda utama.',
                'Hubungan tepatnya mengikuti konteks; の bukan hanya milik benda.'
            ],
            production: {
                prompt: 'Tulis frasa yang berarti “kamus milik kakak perempuan saya”.',
                sample: '姉[あね]の辞書[じしょ]',
                translation: 'Kamus milik kakak perempuan saya.',
                note: 'Letakkan 姉 di kiri dan 辞書 sebagai benda utama di kanan.'
            }
        },
        questionFeedback: [
            [
                'は menetapkan topik; “nama saya” memerlukan penghubung kata benda の.',
                'も berarti juga dan tidak membentuk hubungan pemilik dengan 名前.',
                '私の名前 menempatkan pemilik sebelum の dan nama sebagai unsur utama sesudahnya.',
                'か adalah partikel pertanyaan/alternatif, bukan penghubung kepemilikan di sini.'
            ],
            [
                '先生の本 berarti buku milik guru: 本 unsur utama dan 先生 pemiliknya.',
                'Urutan ini membalik unsur utama menjadi guru; buku bukan pemilik yang dimaksud.',
                'は membentuk topik dan keterangan, bukan frasa “buku milik guru”.',
                'Guru dan buku adalah dua unsur yang dapat disambung dengan と; 先生の本 menyatakan buku milik guru.'
            ],
            [
                '傘の母 menempatkan ibu sebagai unsur utama dan tidak berarti payung milik ibu.',
                '母は傘 membuat ibu sebagai topik dan payung sebagai keterangannya, bukan label pemilikan.',
                'と menyambung ibu dan payung sebagai daftar; itu tidak memberi hubungan milik.',
                '母の傘 menyatakan ibu sebagai pemilik dan payung sebagai benda yang dilabeli.'
            ]
        ]
    },
    G006: {
        teaching: {
            goal: 'Menambahkan orang lain yang mempunyai keterangan sama.',
            situation: 'Seorang teman mengatakan dirinya pelajar dan Anda ingin mengatakan “saya juga”.',
            meaning: 'も berarti “juga” ketika keterangan yang sama berlaku untuk unsur lain. Dalam pola identitas dasar, も menggantikan は setelah orang atau benda yang ditambahkan. Konteks perlu menyediakan informasi pembanding.',
            meaningSpotlight: {
                heading: 'Menyatakan “juga” dengan partikel も',
                interpretation: "Kalimat pertama menyatakan bahwa ayah seorang guru. Kalimat kedua menambahkan bahwa ibu juga guru. も ditempatkan setelah 母 karena pekerjaan yang sama sudah disebut untuk ayah."
            },
            formation: {
                steps: [
                    {
                        from: '私[わたし]は学生[がくせい]です。',
                        to: '私[わたし]も学生[がくせい]です。',
                        note: 'Saat status pelajar sudah disebut untuk orang lain, ganti は dengan も untuk menambahkan saya.'
                    }
                ],
                rows: [
                    {
                        base: '母[はは]は会社員[かいしゃいん]です。',
                        formed: '母[はは]も会社員[かいしゃいん]です。',
                        note: 'Menambahkan ibu pada kelompok pegawai perusahaan.'
                    },
                    {
                        base: 'それは本[ほん]です。',
                        formed: 'それも本[ほん]です。',
                        note: 'Menambahkan benda lain pada kategori buku.'
                    }
                ],
                note: 'Dalam pola ini tidak digunakan はも. Tempelkan も pada unsur yang memiliki informasi sama, bukan otomatis pada awal kalimat.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Dua anggota keluarga berprofesi sama.',
                    ja: '父[ちち]は先生[せんせい]です。母[はは]も先生[せんせい]です。',
                    translation: 'Ayah guru. Ibu juga guru.',
                    note: 'も menambahkan ibu kepada orang yang berprofesi guru.'
                },
                {
                    kind: 'dialogue',
                    context: 'Dua peserta berkenalan.',
                    ja: 'A：私[わたし]は学生[がくせい]です。\nB：私[わたし]も学生[がくせい]です。',
                    translation: 'A: Saya pelajar.\nB: Saya juga pelajar.',
                    note: '私 pada setiap giliran menunjuk pembicaranya sendiri; B memakai も karena statusnya sama.'
                },
                {
                    kind: 'reading',
                    context: 'Catatan barang untuk kelas.',
                    ja: 'これは日本語[にほんご]の本[ほん]です。それも日本語[にほんご]の本[ほん]です。二冊[にさつ]あります。',
                    translation: 'Ini buku bahasa Jepang. Itu juga buku bahasa Jepang. Ada dua buku.',
                    note: 'Informasi 日本語の本です dipertahankan; yang ditambahkan adalah benda lainnya.'
                }
            ],
            usage: {
                when: 'Gunakan ketika menanggapi informasi dengan kesamaan yang relevan.',
                nuance: 'も menyatakan penambahan; tidak menyatakan bahwa semua orang atau benda mempunyai sifat tersebut.'
            },
            mistakes: [
                {
                    wrong: '私[わたし]はも学生[がくせい]です。',
                    right: '私[わたし]も学生[がくせい]です。',
                    reason: 'Dalam pola topik identitas sederhana ini も menggantikan は, bukan ditumpuk setelahnya.'
                }
            ],
            contrast: {
                title: 'Mengenalkan topik atau menambahkan kesamaan',
                left: {
                    ja: 'リナさんは先生[せんせい]です。',
                    translation: 'Rina guru.',
                    note: 'Menyampaikan informasi tentang topik Rina.'
                },
                right: {
                    ja: 'リナさんも先生[せんせい]です。',
                    translation: 'Rina juga guru.',
                    note: 'Mengandaikan orang lain telah disebut atau dipahami sebagai guru.'
                },
                takeaway: 'Pilih も bila hubungan “sama dengan yang sudah disebut” merupakan maksud Anda.'
            },
            summary: [
                'も menambahkan unsur dengan keterangan sama.',
                'Dalam identitas dasar, gunakan Nも, menggantikan Nは.',
                'Pastikan ada pembanding yang jelas dalam percakapan.'
            ],
            production: {
                prompt: 'Ayah Anda pegawai perusahaan dan ibu juga. Tulis kalimat tentang ibu.',
                sample: '母[はは]も会社員[かいしゃいん]です。',
                translation: 'Ibu juga pegawai perusahaan.',
                note: 'も menambahkan ibu; tidak perlu mengulang informasi ayah di kalimat yang sama.'
            }
        },
        questionFeedback: [
            [
                'の menghubungkan kata benda dan tidak menyampaikan tambahan “saya juga”.',
                'か bertanya, sedangkan Anda sedang menyatakan kesamaan status dengan Ani.',
                'を menandai objek; 学生です bukan kegiatan yang mengambil 私 sebagai objek.',
                'も menambahkan pembicara ke kelompok pelajar yang sudah mencakup Ani.'
            ],
            [
                'も menunjukkan Rina termasuk guru juga, jadi informasi tidak terbatas pada Ani.',
                'Ani disebut guru, lalu リナさんも menambahkan Rina pada keterangan guru yang sama.',
                'Predikat untuk Rina adalah 先生です, bukan bentuk negatif.',
                'Tidak ada hubungan kepemilikan の; も menyatakan kesamaan profesi.'
            ],
            [
                '私も学生です menyatakan Anda pelajar juga, sesuai informasi Ani sebelumnya.',
                'Dalam pola ini も menggantikan は; はも tidak menjadi susunan yang benar.',
                '私の学生 berarti pelajar yang berhubungan dengan saya, bukan saya yang juga pelajar.',
                'も memang menyatakan juga, tetapi 先生 mengubah statusnya menjadi guru, tidak sesuai konteks pelajar.'
            ]
        ]
    },
    G007: {
        teaching: {
            goal: 'Memilih penunjuk benda menurut posisi pembicara dan lawan bicara.',
            situation: 'Anda dan teman melihat barang yang tersebar di meja dan rak.',
            meaning: 'これ menunjuk benda dekat pembicara, それ dekat lawan bicara, dan あれ jauh dari keduanya dalam penunjukan langsung. Ketiganya berdiri sendiri menggantikan nama benda.',
            meaningSpotlight: {
                heading: 'Membedakan これ・それ・あれ berdasarkan posisi benda',
                interpretation: "Dalam kalimat tersebut, これ menunjuk benda di dekat pembicara tanpa perlu menyebut nama bendanya terlebih dahulu. Bagian 辞書[じしょ]です mengidentifikasi benda itu sebagai kamus. これ berdiri sendiri dan diikuti partikel は."
            },
            formation: {
                steps: [
                    {
                        from: 'これ',
                        to: 'これは本[ほん]です。',
                        note: 'これ menggantikan bendanya; tambahkan は dan keterangan 本です.'
                    }
                ],
                rows: [
                    {
                        base: 'それ',
                        formed: 'それは傘[かさ]です。',
                        note: 'Payung dekat lawan bicara.'
                    },
                    {
                        base: 'あれ',
                        formed: 'あれは時計[とけい]です。',
                        note: 'Jam jauh dari kedua peserta.'
                    }
                ],
                note: 'Jarak mengikuti orang yang sedang berbicara. Untuk menempelkan nama benda langsung, gunakan この・その・あの, bukan これ・それ・あれ.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Anda memegang kamus.',
                    ja: 'これは辞書[じしょ]です。',
                    translation: 'Ini kamus.',
                    note: 'これ sesuai karena kamus ada dekat pembicara.'
                },
                {
                    kind: 'dialogue',
                    context: 'A menunjuk payung yang dipegang B.',
                    ja: 'A：それはアニさんの傘[かさ]ですか。\nB：はい、これは私[わたし]の傘[かさ]です。',
                    translation: 'A: Apakah itu payung Ani?\nB: Ya, ini payung saya.',
                    note: 'Bendanya sama, tetapi それ menjadi これ ketika orang yang memegang payung berbicara.'
                },
                {
                    kind: 'reading',
                    context: 'Pesan sambil menunjukkan barang di ruangan.',
                    ja: 'これは私[わたし]のノートです。それは先生[せんせい]の本[ほん]です。あれは学校[がっこう]の時計[とけい]です。',
                    translation: 'Ini buku catatan saya. Itu buku guru. Benda di sana itu jam sekolah.',
                    note: 'Buku catatan dekat penulis, buku dekat penerima pesan, dan jam jauh dari keduanya.'
                }
            ],
            usage: {
                when: 'Gunakan ketika benda yang ditunjuk sudah tampak jelas dan nama benda belum perlu menjadi bagian penunjuk.',
                nuance: 'Aturan jarak ini untuk situasi benda terlihat. Pemakaian それ untuk hal yang sudah disebut dalam wacana memiliki konteks lain.'
            },
            mistakes: [
                {
                    wrong: 'これ本[ほん]です。',
                    right: 'これは本[ほん]です。',
                    reason: 'Untuk kalimat identifikasi standar ini, これ menjadi topik dengan は; jangan langsung menyambungnya sebagai “buku ini”.'
                }
            ],
            contrast: {
                title: 'Penunjuk mandiri dan penunjuk sebelum nama benda',
                left: {
                    ja: 'これは本[ほん]です。',
                    translation: 'Ini buku.',
                    note: 'これ berdiri sendiri sebagai topik.'
                },
                right: {
                    ja: 'この本[ほん]は私[わたし]のです。',
                    translation: 'Buku ini milik saya.',
                    note: 'この membutuhkan 本 sesudahnya.'
                },
                takeaway: 'これ berarti “ini” sendirian; この本 berarti “buku ini”.'
            },
            summary: [
                'これ・それ・あれ menggantikan nama benda.',
                'Susun penunjuk + は + Nです untuk identifikasi.',
                'Pilih berdasarkan jarak dari orang yang sedang mendapat giliran bicara.'
            ],
            production: {
                prompt: 'Anda menunjuk jam yang jauh dari Anda dan teman. Tulis satu kalimat.',
                sample: 'あれは時計[とけい]です。',
                translation: 'Benda di sana itu jam.',
                note: 'あれ sesuai untuk benda jauh dari kedua orang.'
            }
        },
        questionFeedback: [
            [
                'これ sesuai untuk buku dekat pembicara, termasuk yang sedang Anda pegang.',
                'それ menunjuk benda dekat lawan bicara; buku dalam soal ada di tangan Anda.',
                'あれ digunakan bila jauh dari keduanya, bukan saat Anda memegangnya.',
                'どれ menanyakan pilihan “yang mana”, bukan menunjukkan benda yang sudah Anda pegang.'
            ],
            [
                'あれ menunjukkan jauh dari keduanya; それ dalam konteks langsung ini dekat lawan bicara.',
                'これ akan menunjuk benda dekat pembicara; bentuk yang ada adalah それ.',
                'それはペンです berarti itu pena, dengan benda dekat lawan bicara dalam konteks ini.',
                'Tidak ada kata tanya tempat どこ; kalimat ini mengidentifikasi benda sebagai pena.'
            ],
            [
                'これ menunjukkan kamera dekat pembicara, bertentangan dengan posisi jauh dari keduanya.',
                'あれはカメラです tepat untuk kamera jauh dari pembicara dan lawan bicara.',
                'それ akan menempatkan kamera dekat lawan bicara, bukan jauh dari keduanya.',
                'ここ menunjuk tempat, sedangkan Anda sedang mengidentifikasi sebuah kamera.'
            ]
        ]
    },
    G008: {
        teaching: {
            goal: 'Menunjukkan benda sambil menyebutkan jenis bendanya.',
            situation: 'Anda memilih buku, payung, atau kamera di antara barang yang terlihat.',
            meaning: 'この・その・あの menerangkan kata benda yang langsung mengikutinya. Dalam penunjukan langsung, この dekat pembicara, その dekat lawan bicara, dan あの jauh dari keduanya.',
            meaningSpotlight: {
                heading: 'Memilih この・その・あの untuk menerangkan kata benda',
                interpretation: "Dalam kalimat tersebut, この langsung menerangkan 本[ほん] untuk menunjukkan “buku ini”. Seluruh frasa この本 menjadi topik, sedangkan 私のです menyatakan bahwa buku tersebut milik pembicara. この tidak dapat berdiri sendiri tanpa kata benda."
            },
            formation: {
                steps: [
                    {
                        from: '本[ほん]',
                        to: 'この本[ほん]',
                        note: 'Tambahkan この sebelum 本 untuk membentuk frasa “buku ini”.'
                    }
                ],
                rows: [
                    {
                        base: '傘[かさ]',
                        formed: 'その傘[かさ]',
                        note: 'Payung dekat lawan bicara.'
                    },
                    {
                        base: 'カメラ',
                        formed: 'あのカメラ',
                        note: 'Kamera jauh dari keduanya.'
                    }
                ],
                note: 'Penunjuk ini belum lengkap tanpa kata benda. Seluruh frasa dapat diikuti は, が, atau partikel lain sesuai perannya dalam kalimat.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Menunjuk buku yang Anda pegang.',
                    ja: 'この本[ほん]は私[わたし]のです。',
                    translation: 'Buku ini milik saya.',
                    note: 'この本 adalah satu frasa; は ditempatkan setelah frasa itu.'
                },
                {
                    kind: 'dialogue',
                    context: 'A menunjuk jam di pergelangan B.',
                    ja: 'A：その時計[とけい]は高[たか]いですか。\nB：いいえ、この時計[とけい]は安[やす]いです。',
                    translation: 'A: Apakah jam itu mahal?\nB: Tidak, jam ini murah.',
                    note: 'Posisi jam sama, tetapi pilihan その atau この berubah menurut pembicara.'
                },
                {
                    kind: 'reading',
                    context: 'Catatan sambil menunjukkan barang di ruang kelas.',
                    ja: 'このノートは私[わたし]のです。あの鞄[かばん]はアニさんのです。先生[せんせい]の鞄[かばん]はそこです。',
                    translation: 'Buku catatan ini milik saya. Tas di sana itu milik Ani. Tas guru ada di situ.',
                    note: 'このノート dan あの鞄 menyebut jenis benda sekaligus menunjukkannya.'
                }
            ],
            usage: {
                when: 'Gunakan ketika nama benda perlu disebut bersama penunjuknya, misalnya untuk membedakan buku dari tas.',
                nuance: 'この本 tetap frasa kata benda; arti kalimat selanjutnya bergantung pada predikatnya, bukan pada penunjuk saja.'
            },
            mistakes: [
                {
                    wrong: 'このは私[わたし]の本[ほん]です。',
                    right: 'この本[ほん]は私[わたし]のです。',
                    reason: 'この harus langsung diikuti kata benda. Jika hendak berdiri sendiri, gunakan これ.'
                }
            ],
            contrast: {
                title: 'その dan それ',
                left: {
                    ja: 'その傘[かさ]は私[わたし]のです。',
                    translation: 'Payung itu milik saya.',
                    note: 'その langsung menerangkan 傘.'
                },
                right: {
                    ja: 'それは私[わたし]の傘[かさ]です。',
                    translation: 'Itu payung saya.',
                    note: 'それ berdiri sendiri sebagai topik.'
                },
                takeaway: 'Pilih その saat nama benda langsung mengikuti, dan それ saat penunjuk berdiri sendiri.'
            },
            summary: [
                'この・その・あの menunjuk sambil menerangkan nama benda.',
                'Letakkan penunjuk tepat sebelum kata benda.',
                'Gunakan この dekat saya, その dekat Anda, dan あの jauh dari kita berdua.'
            ],
            production: {
                prompt: 'Sebutkan “kamus itu” untuk kamus yang dipegang lawan bicara.',
                sample: 'その辞書[じしょ]',
                translation: 'Kamus itu.',
                note: 'Ini frasa; tambahkan predikat bila hendak membuat kalimat lengkap.'
            }
        },
        questionFeedback: [
            [
                'これ berdiri sendiri dan tidak langsung menerangkan 本; diperlukan この.',
                'ここ menunjuk tempat, bukan menerangkan buku yang Anda pegang.',
                'この langsung diikuti 本 dan sesuai untuk buku dekat pembicara.',
                'あれ berdiri sendiri serta menunjukkan jarak jauh, tidak sesuai susunan atau posisi buku.'
            ],
            [
                'あの menunjukkan benda jauh dari kedua peserta; その menunjukkan dekat lawan bicara.',
                'その傘 menyebut payung dekat lawan bicara, dan アニさんの menyebut Ani sebagai pemilik.',
                'この menunjukkan dekat pembicara, sedangkan kalimat menggunakan その.',
                'Kalimat tidak menanyakan pilihan; その sudah menunjukkan payung tertentu.'
            ],
            [
                'あれ tidak dapat langsung diikuti カメラ dalam frasa “kamera itu”; gunakan あの.',
                'このカメラ gramatikal tetapi menunjukkan kamera dekat pembicara, berlawanan dengan jarak pada soal.',
                'それ berdiri sendiri; tidak membentuk frasa それカメラ.',
                'あのカメラ menyebut kamera jauh dari kedua pembicara dengan penunjuk yang langsung menerangkan benda.'
            ]
        ]
    },
    G009: {
        teaching: {
            goal: 'Meminta orang memilih satu benda tanpa mengulang nama bendanya.',
            situation: 'Ada tiga tas serupa dan Anda mencari tas milik Anda.',
            meaning: 'どれ berarti “yang mana” di antara beberapa benda. Kata ini berdiri sendiri. Dengan Nはどれですか, benda yang dicari menjadi topik, lalu lawan bicara diminta menunjukkan pilihannya.',
            meaningSpotlight: {
                heading: 'Menanyakan “yang mana” dari beberapa benda dengan どれ',
                interpretation: "Pada kalimat tersebut, pembicara ingin mengetahui kamus mana yang merupakan miliknya di antara beberapa pilihan. Kata どれ berdiri sendiri sebagai “yang mana” karena jenis bendanya, yaitu 辞書, sudah disebut dalam topik."
            },
            formation: {
                steps: [
                    {
                        from: '私[わたし]の鞄[かばん]',
                        to: '私[わたし]の鞄[かばん]はどれですか。',
                        note: 'Tambahkan は untuk topik, lalu どれですか untuk meminta pemilihan.'
                    }
                ],
                rows: [
                    {
                        base: '先生[せんせい]の傘[かさ]',
                        formed: '先生[せんせい]の傘[かさ]はどれですか。',
                        note: 'Memilih satu payung milik guru.'
                    },
                    {
                        base: 'アニさんのノート',
                        formed: 'アニさんのノートはどれですか。',
                        note: 'Memilih satu buku catatan Ani.'
                    }
                ],
                note: 'Gunakan どの bila nama benda langsung mengikuti kata tanya. Latihan どれ memakai beberapa benda yang bisa dipilih.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Mencari kamus sendiri dari tiga kamus.',
                    ja: '私[わたし]の辞書[じしょ]はどれですか。',
                    translation: 'Yang mana kamus saya?',
                    note: 'Tidak ada kata benda sesudah どれ karena kata ini sudah menggantikan benda.'
                },
                {
                    kind: 'dialogue',
                    context: 'Tiga payung ada di rak.',
                    ja: 'A：先生[せんせい]の傘[かさ]はどれですか。\nB：あれです。',
                    translation: 'A: Yang mana payung guru?\nB: Yang di sana itu.',
                    note: 'Jawaban あれ langsung mengisi pilihan benda yang diminta oleh どれ.'
                },
                {
                    kind: 'reading',
                    context: 'Pesan di meja barang tertinggal.',
                    ja: 'ここに鞄[かばん]が三[みっ]つあります。アニさんの鞄[かばん]はどれですか。私[わたし]のはこれです。',
                    translation: 'Di sini ada tiga tas. Yang mana tas Ani? Tas saya yang ini.',
                    note: 'Kalimat pertama menyediakan kelompok pilihan; どれ meminta satu anggota kelompok itu.'
                }
            ],
            usage: {
                when: 'Pakai ketika pilihan bendanya dapat dipahami dari situasi atau percakapan.',
                nuance: 'どれ memilih identitas benda, bukan menanyakan lokasi atau pemilik. Jawaban dapat berupa これ・それ・あれ atau keterangan pembeda.'
            },
            mistakes: [
                {
                    wrong: 'どれ本[ほん]ですか。',
                    right: 'どの本[ほん]ですか。',
                    reason: 'Jika 本 langsung mengikuti kata tanya, bentuknya どの本. どれ harus berdiri sendiri.'
                }
            ],
            contrast: {
                title: 'Pilihan benda dan lokasi benda',
                left: {
                    ja: '鞄[かばん]はどれですか。',
                    translation: 'Yang mana tasnya?',
                    note: 'Mencari satu benda di antara pilihan.'
                },
                right: {
                    ja: '鞄[かばん]はどこですか。',
                    translation: 'Di mana tasnya?',
                    note: 'Mencari tempat keberadaan tas.'
                },
                takeaway: 'どれ meminta benda mana; どこ meminta tempat di mana.'
            },
            summary: [
                'どれ meminta pilihan satu benda dari beberapa benda.',
                'Susun benda yang dicari + は + どれですか.',
                'Jangan menempelkan nama benda langsung setelah どれ.'
            ],
            production: {
                prompt: 'Ada beberapa pena di meja. Tanyakan yang mana pena Ani.',
                sample: 'アニさんのペンはどれですか。',
                translation: 'Yang mana pena Ani?',
                note: 'Nama kelompok pena sudah ada di topik, sehingga どれ cukup berdiri sendiri.'
            }
        },
        questionFeedback: [
            [
                'どの harus diikuti kata benda; sesudah bagian kosong sudah ada ですか.',
                'どれ berdiri sendiri untuk memilih satu tas dari tiga tas yang tersedia.',
                'どこ menanyakan tempat tas, bukan memilih tas mana.',
                'だれ menanyakan orang, sedangkan yang dipilih adalah tas.'
            ],
            [
                'どこ menanyakan lokasi pena; どれ menanyakan pilihan bendanya.',
                'Pemilik sudah disebut dengan あなたの; どれ tidak berarti “milik siapa”.',
                'Kalimat berakhir ですか dan memuat どれ, sehingga merupakan pertanyaan, bukan pernyataan ini pena Anda.',
                'あなたのペンはどれですか meminta menunjukkan pena mana yang milik lawan bicara.'
            ],
            [
                '先生の辞書はどれですか tepat meminta memilih kamus guru dari kamus yang tersedia.',
                'だれ menanyakan orang; kamus adalah benda sehingga gunakan どれ.',
                'どの tidak berdiri sendiri sebelum ですか; harus ada kata benda seperti どの辞書.',
                'いつ menanyakan waktu, bukan benda yang dipilih di meja.'
            ]
        ]
    },
    G010: {
        teaching: {
            goal: 'Menanyakan pilihan sambil tetap menyebut nama bendanya.',
            situation: 'Anda memilih satu kamus di antara beberapa kamus di toko.',
            meaning: 'どの + kata benda berarti “kata benda yang mana”. Berbeda dari どれ, どの tidak berdiri sendiri: kata bendanya langsung mengikuti. Pertanyaan meminta benda tertentu dari pilihan yang diketahui.',
            meaningSpotlight: {
                heading: 'Menanyakan “yang mana” sambil menyebut jenis benda',
                interpretation: "Kalimat どのノートですか meminta lawan bicara memilih buku catatan tertentu dari beberapa pilihan. どの langsung diikuti ノート, sehingga jenis benda yang dicari tetap disebut. Jika nama bendanya tidak mengikuti kata tanya, gunakan どれ sebagai gantinya."
            },
            formation: {
                steps: [
                    {
                        from: '辞書[じしょ]',
                        to: 'どの辞書[じしょ]ですか。',
                        note: 'Letakkan どの tepat sebelum nama benda, lalu buat pertanyaan dengan ですか.'
                    }
                ],
                rows: [
                    {
                        base: 'ペン',
                        formed: 'どのペンですか。',
                        note: 'Menanyakan pilihan pena.'
                    },
                    {
                        base: 'ノート',
                        formed: 'アニさんのはどのノートですか。',
                        note: 'Menyebut jenis benda yang harus dipilih.'
                    }
                ],
                note: 'Jangan menyisipkan の lagi setelah どの. Dalam pertanyaan pemilihan ini, どの本 adalah satu kesatuan frasa kata benda.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Menentukan buku catatan yang hendak dipakai.',
                    ja: 'どのノートですか。',
                    translation: 'Buku catatan yang mana?',
                    note: 'ノート membatasi pilihan pada jenis benda buku catatan.'
                },
                {
                    kind: 'dialogue',
                    context: 'Membeli salah satu dari tiga kamus.',
                    ja: 'A：どの辞書[じしょ]ですか。\nB：この辞書[じしょ]です。',
                    translation: 'A: Kamus yang mana?\nB: Kamus ini.',
                    note: 'どの dijawab dengan frasa penunjuk seperti この辞書.'
                },
                {
                    kind: 'reading',
                    context: 'Pesan tentang barang di rak.',
                    ja: 'ここに傘[かさ]が三[みっ]つあります。アニさんのはどの傘[かさ]ですか。私[わたし]のはこの傘[かさ]です。',
                    translation: 'Di sini ada tiga payung. Payung yang mana milik Ani? Payung saya yang ini.',
                    note: 'どの傘 mempertahankan nama benda sambil meminta pemilihan satu payung.'
                }
            ],
            usage: {
                when: 'Pakai ketika ingin menyebut jenis benda secara eksplisit saat meminta pilihan.',
                nuance: 'どの memilih objek tertentu; どんな menanyakan jenis atau sifat. Jawaban どの biasanya menunjukkan atau membedakan satu pilihan.'
            },
            mistakes: [
                {
                    wrong: 'どのですか。',
                    right: 'どの本[ほん]ですか。',
                    reason: 'Dalam pola ini どの tidak boleh kehilangan kata benda. Untuk berdiri sendiri gunakan どれですか.'
                }
            ],
            contrast: {
                title: 'どの本 dan どんな本',
                left: {
                    ja: 'どの本[ほん]ですか。',
                    translation: 'Buku yang mana?',
                    note: 'Memilih satu buku tertentu.'
                },
                right: {
                    ja: 'どんな本[ほん]ですか。',
                    translation: 'Buku seperti apa?',
                    note: 'Meminta gambaran jenis atau sifat buku.'
                },
                takeaway: 'どの memilih anggota kelompok; どんな meminta deskripsi jenisnya.'
            },
            summary: [
                'どのN menanyakan benda tertentu yang harus dipilih.',
                'Letakkan kata benda langsung setelah どの.',
                'Gunakan どれ bila nama benda tidak mengikuti kata tanya.'
            ],
            production: {
                prompt: 'Tanyakan pena yang mana dari beberapa pena yang terlihat.',
                sample: 'どのペンですか。',
                translation: 'Pena yang mana?',
                note: 'ペン harus tetap ada setelah どの; bentuk mandirinya adalah どれ.'
            }
        },
        questionFeedback: [
            [
                'どれ tidak bisa langsung menerangkan 辞書; gunakan どの辞書.',
                'どこ menanyakan tempat dan bukan bentuk penerang “kamus yang mana”.',
                'だれ menanyakan orang, bukan pilihan kamus.',
                'どの langsung mengikuti pola kata tanya + kata benda: どの辞書.'
            ],
            [
                'Tempat ditanyakan dengan どこ; どのペン meminta pemilihan sebuah pena.',
                'どのペンですか berarti pena yang mana, dengan ペン langsung sesudah どの.',
                'Pemilik ditanyakan dengan だれのペン; どの menanyakan pilihan benda.',
                'Jenis atau sifat ditanyakan dengan どんなペン; どの memilih pena tertentu.'
            ],
            [
                'どの tidak dapat berdiri sendiri sebelum ですか; diperlukan kata benda.',
                'どれ tidak langsung diikuti ノート dalam susunan ini; gunakan どのノート.',
                'どのノート menyebut jenis benda sambil meminta pilihan buku catatan milik Ani.',
                'どこ menanyakan lokasi dan tidak membentuk penerang どこノート.'
            ]
        ]
    },
    G011: {
        teaching: {
            goal: 'Menawarkan dua kemungkinan dan menjawab dengan pilihan yang dimaksud.',
            situation: 'Anda tidak yakin apakah barang di meja itu kamus atau buku pelajaran.',
            meaning: 'N1ですか、N2ですか menanyakan pilihan di antara dua identitas. Karena ada dua kemungkinan, jawaban yang jelas menyebut salah satunya; はい saja tidak menunjukkan pilihan mana.',
            meaningSpotlight: {
                heading: 'Menyusun pertanyaan pilihan dengan dua alternatif',
                interpretation: "Pada kalimat tersebut, pembicara belum tahu apakah benda yang ditunjuk adalah kamus atau buku pelajaran. Setiap alternatif ditutup dengan ですか, sehingga lawan bicara diminta menyebut pilihan yang tepat, bukan sekadar menjawab はい."
            },
            formation: {
                steps: [
                    {
                        from: '辞書[じしょ]ですか。／教科書[きょうかしょ]ですか。',
                        to: '辞書[じしょ]ですか、教科書[きょうかしょ]ですか。',
                        note: 'Gabungkan dua pertanyaan identitas sebagai alternatif, dengan ですか pada masing-masing.'
                    }
                ],
                rows: [
                    {
                        base: 'ペン／鉛筆[えんぴつ]',
                        formed: 'ペンですか、鉛筆[えんぴつ]ですか。',
                        note: 'Dua jenis alat tulis.'
                    },
                    {
                        base: '本[ほん]／ノート',
                        formed: '本[ほん]ですか、ノートですか。',
                        note: 'Dua jenis barang belajar.'
                    }
                ],
                note: 'Pola ini meminta pilihan, bukan menyebut daftar dua barang. Jawaban pendek cukup Nです jika benda yang dibahas sudah jelas.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Membedakan dua kemungkinan isi buku.',
                    ja: 'これは辞書[じしょ]ですか、教科書[きょうかしょ]ですか。',
                    translation: 'Ini kamus atau buku pelajaran?',
                    note: 'Kedua alternatif memiliki akhir ですか.'
                },
                {
                    kind: 'dialogue',
                    context: 'Alat tulis terlihat kurang jelas.',
                    ja: 'A：ペンですか、鉛筆[えんぴつ]ですか。\nB：ペンです。',
                    translation: 'A: Ini pena atau pensil?\nB: Pena.',
                    note: 'B menyebut pilihan, sehingga tidak perlu menebak apa yang dibenarkan oleh はい.'
                },
                {
                    kind: 'reading',
                    context: 'Pesan tentang buku yang tertinggal.',
                    ja: '机[つくえ]に本[ほん]があります。これはアニさんの本[ほん]ですか、リナさんの本[ほん]ですか。私[わたし]のではありません。',
                    translation: 'Ada buku di meja. Ini buku Ani atau buku Rina? Ini bukan buku saya.',
                    note: 'Alternatif juga dapat berupa pemilik yang berbeda, bukan hanya jenis benda.'
                }
            ],
            usage: {
                when: 'Gunakan untuk memperjelas dua kemungkinan yang sedang dipertimbangkan.',
                nuance: 'Konteks menentukan pilihan yang ditawarkan. Jika keduanya tidak benar, lawan bicara boleh mengoreksi; pola ini tidak memaksa dunia hanya memiliki dua pilihan.'
            },
            mistakes: [
                {
                    wrong: '辞書[じしょ]ですか、教科書[きょうかしょ]をです。',
                    right: '辞書[じしょ]ですか、教科書[きょうかしょ]ですか。',
                    reason: 'Alternatif kedua perlu menjadi pertanyaan identitas juga; を tidak menandai pilihan kata benda di sini.'
                }
            ],
            contrast: {
                title: 'Memilih satu atau menyebut dua benda',
                left: {
                    ja: '本[ほん]ですか、ノートですか。',
                    translation: 'Ini buku atau buku catatan?',
                    note: 'Meminta pilihan satu identitas.'
                },
                right: {
                    ja: '本[ほん]とノートです。',
                    translation: 'Ini buku dan buku catatan.',
                    note: 'Menyebut dua benda sebagai daftar.'
                },
                takeaway: 'ですか、ですか bertanya tentang alternatif; と menyatukan dua unsur dalam daftar.'
            },
            summary: [
                'N1ですか、N2ですか menawarkan dua kemungkinan.',
                'Berikan akhir ですか pada setiap alternatif.',
                'Jawab dengan nama pilihan agar jawaban tidak ambigu.'
            ],
            production: {
                prompt: 'Tanyakan apakah benda itu buku atau kamus.',
                sample: '本[ほん]ですか、辞書[じしょ]ですか。',
                translation: 'Ini buku atau kamus?',
                note: 'Kedua bagian memakai ですか; tidak perlu menambahkan と.'
            }
        },
        questionFeedback: [
            [
                'ですか melengkapi alternatif kedua sehingga sejajar dengan 辞書ですか.',
                'のか tidak membentuk pertanyaan identitas sopan yang dilatih setelah 教科書.',
                'をです menggabungkan penanda objek dengan kopula tanpa fungsi yang sesuai; gunakan ですか.',
                'はか tidak memberi predikat bagi 教科書; alternatif kedua memerlukan ですか.'
            ],
            [
                'と akan memberi arti “dan”; dua ですか di sini meminta pilihan.',
                'Kalimat tidak menanyakan kepemilikan atau keberadaan pena, melainkan identitas barang.',
                'ペンですか、鉛筆ですか menanyakan apakah barang itu pena atau pensil.',
                'Pertanyaan tidak memakai どこ, sehingga bukan menanyakan lokasi pensil.'
            ],
            [
                '本のノート memberi hubungan dua kata benda, bukan dua alternatif pertanyaan.',
                'も menyatakan juga; kalimat ini tidak menawarkan dua pilihan identitas dengan pertanyaan.',
                '本とノートです menyatakan buku dan buku catatan, bukan meminta pilihan di antara keduanya.',
                '本ですか、ノートですか secara eksplisit menawarkan dua kemungkinan yang diminta.'
            ]
        ]
    },
    G012: {
        teaching: {
            goal: 'Menunjuk dan menanyakan lokasi dengan kelompok ここ.',
            situation: 'Anda membantu pengunjung menemukan ruang kelas dan pintu keluar.',
            meaning: 'ここ berarti di sini, そこ di situ dekat lawan bicara, あそこ di sana jauh dari keduanya, dan どこ menanyakan lokasi. Kata-kata ini menunjuk tempat, bukan benda.',
            meaningSpotlight: {
                heading: 'Menunjukkan lokasi dengan ここ・そこ・あそこ dan menanyakan どこ',
                interpretation: "Dalam kalimat tersebut, ここ menunjuk tempat pembicara berada dan menjadi topik kalimat. Bagian 教室[きょうしつ]です menjelaskan bahwa tempat itu adalah ruang kelas. Kalimat ini mengidentifikasi suatu tempat, bukan menanyakan lokasinya."
            },
            formation: {
                steps: [
                    {
                        from: '入口[いりぐち]',
                        to: '入口[いりぐち]はどこですか。',
                        note: 'Jadikan pintu masuk sebagai topik dan tanyakan tempatnya dengan どこですか.'
                    }
                ],
                rows: [
                    {
                        base: 'ここ',
                        formed: 'ここは教室[きょうしつ]です。',
                        note: 'Mengidentifikasi ruangan tempat pembicara berada.'
                    },
                    {
                        base: 'あそこ',
                        formed: '出口[でぐち]はあそこです。',
                        note: 'Memberi lokasi pintu keluar yang jauh.'
                    }
                ],
                note: 'Untuk menanyakan tempat, gunakan どこ, bukan どれ yang meminta memilih benda. Pernyataan Nはここです memberi lokasi N.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Anda berdiri di ruang kelas.',
                    ja: 'ここは教室[きょうしつ]です。',
                    translation: 'Di sini ruang kelas.',
                    note: 'ここ menunjuk ruang tempat pembicara berada.'
                },
                {
                    kind: 'dialogue',
                    context: 'Pengunjung mencari toilet yang jauh dari kedua orang.',
                    ja: 'A：トイレはどこですか。\nB：あそこです。',
                    translation: 'A: Di mana toiletnya?\nB: Di sana.',
                    note: 'どこ dijawab dengan penunjuk tempat あそこ.'
                },
                {
                    kind: 'reading',
                    context: 'Pesan sambil menunjukkan tata ruang.',
                    ja: 'ここは図書館[としょかん]です。入口[いりぐち]はそこです。出口[でぐち]はあそこです。',
                    translation: 'Di sini perpustakaan. Pintu masuk ada di situ. Pintu keluar ada di sana.',
                    note: 'Penulis menunjuk perpustakaan tempatnya berada, area dekat penerima pesan, lalu area jauh.'
                }
            ],
            usage: {
                when: 'Gunakan untuk memberi arah lokasi sederhana atau mengidentifikasi suatu tempat.',
                nuance: 'Pilihan ここ・そこ・あそこ mengikuti posisi pembicara. Untuk nama benda yang dipegang, gunakan kelompok これ.'
            },
            mistakes: [
                {
                    wrong: '入口[いりぐち]はどれですか。',
                    right: '入口[いりぐち]はどこですか。',
                    reason: 'Ketika maksudnya meminta lokasi pintu masuk tanpa memilih di antara beberapa pintu, kata tanyanya どこ. どれ justru meminta pilihan benda.'
                }
            ],
            contrast: {
                title: 'Tempat dan benda',
                left: {
                    ja: 'ここは教室[きょうしつ]です。',
                    translation: 'Di sini ruang kelas.',
                    note: 'ここ menunjukkan tempat.'
                },
                right: {
                    ja: 'これは本[ほん]です。',
                    translation: 'Ini buku.',
                    note: 'これ menunjukkan benda.'
                },
                takeaway: 'Pilih kelompok ここ untuk tempat dan kelompok これ untuk benda.'
            },
            summary: [
                'ここ・そこ・あそこ menunjukkan tempat; どこ menanyakannya.',
                'Susun Nはどこですか dan jawab Nはここです.',
                'Tentukan jarak dari sudut orang yang sedang berbicara.'
            ],
            production: {
                prompt: 'Tanyakan lokasi perpustakaan dengan sopan.',
                sample: '図書館[としょかん]はどこですか。',
                translation: 'Di mana perpustakaannya?',
                note: 'どこ meminta lokasi; nama tempat yang dicari ditandai は.'
            }
        },
        questionFeedback: [
            [
                'だれ meminta identitas orang, bukan lokasi pintu masuk.',
                'どれ memilih satu benda dari beberapa pilihan; soal meminta lokasinya.',
                'どこ adalah kata tanya lokasi yang tepat untuk 入口はどこですか.',
                'いつ menanyakan waktu, bukan tempat pintu masuk.'
            ],
            [
                'ここは教室です mengidentifikasi tempat pembicara berada sebagai ruang kelas.',
                'Tempat dekat lawan bicara ditunjukkan dengan そこ, bukan ここ.',
                'Tempat jauh dari keduanya ditunjukkan dengan あそこ.',
                'ここ menunjuk tempat; これ yang menunjuk benda.'
            ],
            [
                'これ menunjuk benda dan tidak menunjukkan lokasi pintu keluar dalam pola ini.',
                'ここ akan menempatkan pintu keluar dekat pembicara, bertentangan dengan soal.',
                'そこ menunjukkan dekat lawan bicara, sedangkan pintu keluar jauh dari keduanya.',
                'あそこ tepat untuk lokasi yang jauh dari kedua peserta percakapan.'
            ]
        ]
    },
    G013: {
        teaching: {
            goal: 'Membaca jam dan menit untuk menyampaikan waktu yang tepat.',
            situation: 'Anda mengonfirmasi waktu mulai kelas pagi.',
            meaning: '時 menyatakan jam pada arloji, sedangkan 分 menyatakan menit. 半 sesudah jam berarti lewat tiga puluh menit. 午前 menunjukkan sebelum tengah hari dan 午後 menunjukkan sesudah tengah hari.',
            meaningSpotlight: {
                heading: 'Menyebut jam menggunakan 〜時 dan 〜分',
                interpretation: "Pada kalimat tersebut, 今 menunjukkan bahwa waktu yang disebut adalah saat ini, sedangkan 午後 menetapkan waktunya setelah tengah hari. 四時[よじ] berarti pukul empat, sehingga keseluruhan kalimat berarti sekarang pukul empat sore."
            },
            formation: {
                steps: [
                    {
                        from: '七時[しちじ]',
                        to: '午前[ごぜん]七時[しちじ]半[はん]',
                        note: 'Tambahkan 午前 sebelum jam dan 半 sesudah jam untuk pukul 7.30 pagi.'
                    }
                ],
                rows: [
                    {
                        base: '四[よん]',
                        formed: '四時[よじ]',
                        note: 'Pukul empat dibaca よじ, bukan よんじ.'
                    },
                    {
                        base: '九時[くじ]',
                        formed: '九時[くじ]一分[いっぷん]',
                        note: 'Pukul sembilan dibaca くじ; satu menit dibaca いっぷん.'
                    },
                    {
                        base: '三[さん]',
                        formed: '三分[さんぷん]',
                        note: 'Menit memakai perubahan bunyi tertentu; tiga menit adalah さんぷん.'
                    }
                ],
                note: 'Bedakan pukul satu 一時 dan satu jam 一時間. Bacaan jam penting: 四時よじ、七時しちじ、九時くじ. Bacaan menit tidak semuanya ふん.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Melihat arloji sore hari.',
                    ja: '今[いま]、午後[ごご]四時[よじ]です。',
                    translation: 'Sekarang pukul empat sore.',
                    note: '午後 menjelaskan bahwa pukul empat ini sesudah tengah hari.'
                },
                {
                    kind: 'dialogue',
                    context: 'Menanyakan waktu sekarang pada pagi hari.',
                    ja: 'A：今[いま]、何時[なんじ]ですか。\nB：午前[ごぜん]七時[しちじ]半[はん]です。',
                    translation: 'A: Sekarang pukul berapa?\nB: Pukul setengah delapan pagi.',
                    note: '七時半 adalah 7.30; dalam bahasa Indonesia lazim disebut setengah delapan.'
                },
                {
                    kind: 'reading',
                    context: 'Pesan jadwal pertemuan.',
                    ja: '明日[あした]のクラスは午前[ごぜん]九時[くじ]からです。休[やす]みは十時[じゅうじ]十分[じゅっぷん]からです。',
                    translation: 'Kelas besok dimulai pukul sembilan pagi. Istirahat dimulai pukul sepuluh lewat sepuluh menit.',
                    note: 'Jam dan menit menyatakan titik waktu mulai, bukan lama kelas atau istirahat.'
                }
            ],
            usage: {
                when: 'Gunakan untuk menyebut waktu pada jam, jadwal, dan waktu pertemuan.',
                nuance: '午前/午後 diperlukan bila pagi atau sore belum jelas. 半 menyatakan lewat setengah jam, bukan setengah dari angka jam yang disebut.'
            },
            mistakes: [
                {
                    wrong: '四時[よんじ]',
                    right: '四時[よじ]',
                    reason: 'Bacaan khusus untuk pukul empat adalah よじ. Bentuk angka よん tidak langsung digabung dengan じ di sini.'
                }
            ],
            contrast: {
                title: 'Titik waktu dan lama waktu',
                left: {
                    ja: '一時[いちじ]です。',
                    translation: 'Pukul satu.',
                    note: '時 menyebut posisi waktu pada jam.'
                },
                right: {
                    ja: '一時間[いちじかん]です。',
                    translation: 'Satu jam.',
                    note: '時間 menyebut durasi.'
                },
                takeaway: 'Tambahan 間 mengubah satu jam pada arloji menjadi lama satu jam.'
            },
            summary: [
                '時 menyebut jam, 分 menit, dan 半 tiga puluh menit sesudah jam.',
                'Susun 午前/午後 + angka時 + angka分 atau 半.',
                'Hafalkan bacaan khusus seperti よじ、しちじ、くじ dan いっぷん.'
            ],
            production: {
                prompt: 'Tuliskan pukul 9.30 pagi dalam bahasa Jepang.',
                sample: '午前[ごぜん]九時[くじ]半[はん]です。',
                translation: 'Pukul setengah sepuluh pagi.',
                note: '半 ditempatkan sesudah 九時, dan 午前 sebelum jam.'
            }
        },
        questionFeedback: [
            [
                'よん adalah bacaan angka empat, tetapi pukul empat mempunyai bacaan khusus よじ.',
                '四時 dibaca よじ; ini bentuk yang tepat untuk pukul empat.',
                'し merupakan bacaan lain angka empat, tetapi 四時 tidak dibaca しじ.',
                'よっ muncul pada beberapa hitungan lain, bukan pada bacaan jam 四時.'
            ],
            [
                '午前 berarti sebelum tengah hari; 7.30 malam akan memakai 午後.',
                '三分 adalah tiga menit; 半 pada kalimat berarti tiga puluh menit.',
                '午前七時半 menyatakan pukul 7.30 pagi atau setengah delapan pagi.',
                'Jamnya 七時, bukan 八時; 半 menambah tiga puluh menit pada pukul tujuh.'
            ],
            [
                '九時一分 menyatakan pukul sembilan lewat satu menit dengan bacaan くじ dan いっぷん.',
                '一時九分 membalik angka jam dan menit menjadi pukul satu lewat sembilan menit.',
                '十分 adalah sepuluh menit; targetnya 一分, satu menit.',
                '半 berarti lewat tiga puluh menit, bukan satu menit.'
            ]
        ]
    },
    G014: {
        teaching: {
            goal: 'Menandai titik waktu kegiatan dengan に.',
            situation: 'Anda menjelaskan jam bangun dan tidur dalam rutinitas.',
            meaning: 'に sesudah waktu tertentu menandai kapan kegiatan terjadi. Jam seperti 七時 biasanya memakai に. Kata waktu relatif seperti 今日、明日 serta kebiasaan 毎日 biasanya tidak memakai に dalam pola dasar ini.',
            meaningSpotlight: {
                heading: 'Menandai waktu tertentu dengan に',
                interpretation: "Kalimat tersebut menyatakan kebiasaan bangun pada pukul enam setiap hari. 毎日 memberi frekuensi tanpa に, sedangkan 六時[ろくじ]に menandai jam spesifik terjadinya kegiatan 起きます."
            },
            formation: {
                steps: [
                    {
                        from: '七時[しちじ]／起[お]きます',
                        to: '七時[しちじ]に起[お]きます。',
                        note: 'Sisipkan に setelah jam untuk menghubungkannya dengan kegiatan bangun.'
                    }
                ],
                rows: [
                    {
                        base: '九時[くじ]',
                        formed: '九時[くじ]に寝[ね]ます。',
                        note: 'に menandai titik waktu tidur.'
                    },
                    {
                        base: '毎日[まいにち]',
                        formed: '毎日[まいにち]勉強[べんきょう]します。',
                        note: '毎日 langsung menjadi keterangan waktu tanpa に dalam pola netral ini.'
                    }
                ],
                note: 'Untuk hari dalam minggu, に dapat digunakan; pelajaran ini terutama melatih jam tertentu. Jangan menganggap semua keterangan waktu wajib diberi に.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Rutinitas pagi.',
                    ja: '毎日[まいにち]、六時[ろくじ]に起[お]きます。',
                    translation: 'Setiap hari saya bangun pukul enam.',
                    note: '毎日 tanpa に menyatakan kebiasaan; 六時に menyatakan titik jamnya.'
                },
                {
                    kind: 'dialogue',
                    context: 'Teman bertanya jadwal tidur.',
                    ja: 'A：何時[なんじ]に寝[ね]ますか。\nB：十時[じゅうじ]に寝[ね]ます。',
                    translation: 'A: Anda tidur pukul berapa?\nB: Saya tidur pukul sepuluh.',
                    note: 'に dipertahankan setelah kata tanya jam maupun jawaban jam tertentu.'
                },
                {
                    kind: 'reading',
                    context: 'Catatan rencana besok.',
                    ja: '明日[あした]、七時[しちじ]に起[お]きます。八時[はちじ]に学校[がっこう]に行[い]きます。',
                    translation: 'Besok saya bangun pukul tujuh. Pukul delapan saya pergi ke sekolah.',
                    note: '明日 tanpa に memberi hari; 八時に memberi jam dan 学校に memberi tujuan yang berbeda fungsi.'
                }
            ],
            usage: {
                when: 'Gunakan setelah jam atau tanggal tertentu saat mengaitkannya dengan suatu kegiatan.',
                nuance: 'に dalam pelajaran ini menjawab “kapan”, bukan “berapa lama”. Waktu relatif dan frekuensi seperti 毎日 dipelajari sebagai bentuk tanpa に.'
            },
            mistakes: [
                {
                    wrong: '毎日[まいにち]に勉強[べんきょう]します。',
                    right: '毎日[まいにち]勉強[べんきょう]します。',
                    reason: 'Untuk kebiasaan netral “belajar setiap hari”, 毎日 tidak memakai に. Jangan menyalin pola jam ke semua kata waktu.'
                }
            ],
            contrast: {
                title: 'Pada jam tertentu atau mulai jam tertentu',
                left: {
                    ja: '九時[くじ]に勉強[べんきょう]します。',
                    translation: 'Saya belajar pukul sembilan.',
                    note: 'Menetapkan waktu kegiatan.'
                },
                right: {
                    ja: '九時[くじ]から勉強[べんきょう]します。',
                    translation: 'Saya belajar mulai pukul sembilan.',
                    note: 'Menekankan batas awal kegiatan.'
                },
                takeaway: 'に memberi titik waktu; から secara khusus menyatakan mulai.'
            },
            summary: [
                'に mengaitkan titik waktu tertentu dengan kegiatan.',
                'Letakkan に sesudah jam: 七時に起きます.',
                '毎日 dan 明日 biasanya dipakai tanpa に dalam pola dasar.'
            ],
            production: {
                prompt: 'Tuliskan jadwal tidur Anda pukul sebelas.',
                sample: '十一時[じゅういちじ]に寝[ね]ます。',
                translation: 'Saya tidur pukul sebelas.',
                note: 'に ditempatkan setelah seluruh ungkapan jam, sebelum kata kerja.'
            }
        },
        questionFeedback: [
            [
                'を menandai objek dan tidak mengaitkan 七時 sebagai waktu bangun.',
                'で di sini tidak menandai titik waktu bangun; gunakan 七時に.',
                'から berarti mulai pukul tujuh; yang diminta penanda titik waktu pada pola に.',
                '七時に menyatakan waktu tertentu ketika kegiatan bangun terjadi.'
            ],
            [
                '九時 adalah pukul sembilan; durasi sembilan jam adalah 九時間.',
                '九時に寝ます menyatakan kegiatan tidur terjadi pukul sembilan.',
                'Kalimat tidak memakai penghitung 回, jadi bukan frekuensi sembilan kali.',
                'Tidak ada 九日 atau から; kalimat hanya menandai jam tidur.'
            ],
            [
                '十時に寝ます tepat mengaitkan pukul sepuluh sebagai waktu tidur.',
                '十時 bukan objek yang dikenai kegiatan tidur, sehingga tidak ditandai を.',
                'で tidak menjadi penanda jam tidur dalam pola ini; gunakan に.',
                'の menghubungkan kata benda, tetapi tidak membentuk keterangan jam sebelum 寝ます.'
            ]
        ]
    },
    G015: {
        teaching: {
            goal: 'Menjelaskan kapan suatu kegiatan mulai.',
            situation: 'Teman menanyakan awal jam kerja Anda.',
            meaning: 'から sesudah waktu menunjukkan titik mulai. Waktu akhirnya boleh tidak disebut. Dalam jadwal, Nは時間からです dapat dipakai tanpa mengulang kata kerja kegiatan.',
            meaningSpotlight: {
                heading: 'Menyatakan titik awal waktu menggunakan から',
                interpretation: "Dalam kalimat tersebut, 八時 adalah pukul delapan dan から menandainya sebagai awal kegiatan bekerja. Kalimat menyebut kapan pekerjaan dimulai, tetapi belum memberikan informasi kapan pekerjaan berakhir."
            },
            formation: {
                steps: [
                    {
                        from: '八時[はちじ]',
                        to: '八時[はちじ]から働[はたら]きます。',
                        note: 'Tambahkan から setelah jam mulai, kemudian kegiatan yang dimulai.'
                    }
                ],
                rows: [
                    {
                        base: '三時[さんじ]',
                        formed: '勉強[べんきょう]は三時[さんじ]からです。',
                        note: 'Jadwal awal belajar dinyatakan dengan からです.'
                    },
                    {
                        base: '火曜日[かようび]',
                        formed: '火曜日[かようび]から働[はたら]きます。',
                        note: 'Awal juga dapat berupa hari, bukan hanya jam.'
                    }
                ],
                note: 'から tidak menyatakan lama kegiatan. 八時から memberi titik mulai pukul delapan, bukan durasi delapan jam.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Jam kerja pagi.',
                    ja: '八時[はちじ]から働[はたら]きます。',
                    translation: 'Saya bekerja mulai pukul delapan.',
                    note: 'から menonjolkan awal rentang bekerja.'
                },
                {
                    kind: 'dialogue',
                    context: 'Menanyakan waktu mulai kelas.',
                    ja: 'A：クラスは何時[なんじ]からですか。\nB：九時[くじ]からです。',
                    translation: 'A: Kelas mulai pukul berapa?\nB: Mulai pukul sembilan.',
                    note: 'Jawaban boleh cukup waktu + からです karena kegiatan kelas sudah dipahami.'
                },
                {
                    kind: 'reading',
                    context: 'Pesan pengumuman kegiatan.',
                    ja: '明日[あした]の勉強[べんきょう]は二時[にじ]からです。私[わたし]は一時[いちじ]に図書館[としょかん]に行[い]きます。',
                    translation: 'Kegiatan belajar besok mulai pukul dua. Saya pergi ke perpustakaan pukul satu.',
                    note: 'に menandai jam pergi, sedangkan から menyatakan awal kegiatan belajar.'
                }
            ],
            usage: {
                when: 'Gunakan untuk menjelaskan awal jam kerja, pelajaran, atau kegiatan yang berlanjut.',
                nuance: 'Tidak perlu menambahkan に setelah から. Pasangannya まで diperlukan hanya jika batas akhir juga ingin disampaikan.'
            },
            mistakes: [
                {
                    wrong: '八時[はちじ]からに働[はたら]きます。',
                    right: '八時[はちじ]から働[はたら]きます。',
                    reason: 'から sudah menandai waktu mulai; に tidak ditumpuk setelahnya dalam pola ini.'
                }
            ],
            contrast: {
                title: 'Mulai dan sampai',
                left: {
                    ja: '三時[さんじ]から勉強[べんきょう]します。',
                    translation: 'Saya belajar mulai pukul tiga.',
                    note: 'Pukul tiga merupakan awal.'
                },
                right: {
                    ja: '三時[さんじ]まで勉強[べんきょう]します。',
                    translation: 'Saya belajar sampai pukul tiga.',
                    note: 'Pukul tiga merupakan batas akhir.'
                },
                takeaway: 'Jam yang sama dapat menjadi awal atau akhir bergantung pada から atau まで.'
            },
            summary: [
                'から menyatakan titik mulai kegiatan.',
                'Susun waktu + から + kata kerja atau jadwal + は + waktuからです.',
                'Titik mulai tidak memberi informasi durasi atau akhir secara otomatis.'
            ],
            production: {
                prompt: 'Tuliskan bahwa belajar dimulai pukul lima.',
                sample: '五時[ごじ]から勉強[べんきょう]します。',
                translation: 'Saya belajar mulai pukul lima.',
                note: 'から ditempatkan setelah jam mulai, tanpa に tambahan.'
            }
        },
        questionFeedback: [
            [
                'から menandai pukul delapan sebagai awal bekerja.',
                'まで akan menyatakan bekerja sampai pukul delapan, bukan mulai saat itu.',
                'を tidak menandai awal kegiatan setelah ungkapan jam.',
                'の tidak menghubungkan jam mulai dengan 働きます; gunakan から.'
            ],
            [
                'Waktu selesai ditandai まで, sedangkan kalimat ini memakai から.',
                'Durasi tiga jam adalah 三時間; 三時から memberi jam mulai.',
                '三時からです berarti kegiatan belajar mulai pukul tiga.',
                'Jumlah tiga kali memakai 三回; 三時 adalah titik jam.'
            ],
            [
                '火曜日まで berarti sampai Selasa dan menyatakan akhir, bukan awal.',
                '火曜日の membutuhkan kata benda lanjutan; tidak menyatakan mulai hari Selasa.',
                'を bukan penanda awal hari untuk ungkapan yang diminta.',
                '火曜日から berarti mulai hari Selasa, sesuai titik awal yang dimaksud.'
            ]
        ]
    },
    G016: {
        teaching: {
            goal: 'Menyebutkan batas akhir waktu suatu kegiatan.',
            situation: 'Anda memberi tahu sampai jam berapa masih bekerja.',
            meaning: 'まで setelah waktu berarti “sampai”. Kegiatan berlangsung dalam suatu rentang dengan waktu tersebut sebagai batas akhirnya. Awalnya tidak harus disebut.',
            meaningSpotlight: {
                heading: 'Menyatakan batas akhir dengan まで',
                interpretation: "Pada kalimat tersebut, 四時 adalah batas akhir kegiatan belajar dan まで berarti “sampai”. Pembicara belajar hingga pukul empat; jam mulainya tidak dijelaskan oleh kalimat ini."
            },
            formation: {
                steps: [
                    {
                        from: '四時[よじ]',
                        to: '四時[よじ]まで勉強[べんきょう]します。',
                        note: 'Tambahkan まで sesudah jam yang menjadi batas akhir belajar.'
                    }
                ],
                rows: [
                    {
                        base: '六時[ろくじ]',
                        formed: '六時[ろくじ]まで働[はたら]きます。',
                        note: 'Bekerja sampai pukul enam.'
                    },
                    {
                        base: '金曜日[きんようび]',
                        formed: '金曜日[きんようび]まで休[やす]みます。',
                        note: 'Batas akhir juga dapat berupa hari.'
                    }
                ],
                note: 'まで tidak sama dengan “mulai” atau “selama”. Untuk durasi gunakan ungkapan seperti 二時間; untuk titik mulai gunakan から.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Sesi belajar sore.',
                    ja: '四時[よじ]まで勉強[べんきょう]します。',
                    translation: 'Saya belajar sampai pukul empat.',
                    note: 'Pukul empat menjadi batas akhir kegiatan belajar.'
                },
                {
                    kind: 'dialogue',
                    context: 'Teman menanyakan jam kerja terakhir.',
                    ja: 'A：何時[なんじ]まで働[はたら]きますか。\nB：六時[ろくじ]までです。',
                    translation: 'A: Anda bekerja sampai pukul berapa?\nB: Sampai pukul enam.',
                    note: 'Jawaban memendekkan kata kerja yang sudah jelas menjadi までです.'
                },
                {
                    kind: 'reading',
                    context: 'Pesan tentang waktu tersedia.',
                    ja: '今日[きょう]は五時[ごじ]まで学校[がっこう]にいます。六時[ろくじ]に家[いえ]に帰[かえ]ります。',
                    translation: 'Hari ini saya berada di sekolah sampai pukul lima. Saya pulang ke rumah pukul enam.',
                    note: 'まで menunjukkan sampai kapan berada di sekolah; に memberi titik waktu pulang.'
                }
            ],
            usage: {
                when: 'Gunakan dengan kegiatan atau keadaan yang berlangsung hingga suatu batas waktu.',
                nuance: 'Pelajaran ini membahas keberlangsungan sampai batas. Batas tenggat untuk menyelesaikan sesuatu memakai pola lain, までに, dan tidak disamakan dengan まで.'
            },
            mistakes: [
                {
                    wrong: '六時[ろくじ]までに働[はたら]きます。',
                    right: '六時[ろくじ]まで働[はたら]きます。',
                    reason: 'Untuk maksud “terus bekerja sampai enam”, gunakan まで. までに mengarahkan makna ke tenggat, bukan lamanya bekerja hingga batas itu.'
                }
            ],
            contrast: {
                title: 'Akhir rentang dan awal rentang',
                left: {
                    ja: '五時[ごじ]まで働[はたら]きます。',
                    translation: 'Saya bekerja sampai pukul lima.',
                    note: 'Pukul lima adalah batas akhir.'
                },
                right: {
                    ja: '五時[ごじ]から働[はたら]きます。',
                    translation: 'Saya bekerja mulai pukul lima.',
                    note: 'Pukul lima adalah titik mulai.'
                },
                takeaway: 'まで membatasi akhir, sedangkan から menetapkan awal.'
            },
            summary: [
                'まで menyatakan sampai kapan kegiatan berlangsung.',
                'Letakkan まで setelah jam atau hari yang menjadi batas akhir.',
                'Jangan menyamakan batas akhir dengan durasi atau tenggat までに.'
            ],
            production: {
                prompt: 'Tuliskan bahwa Anda belajar sampai pukul delapan.',
                sample: '八時[はちじ]まで勉強[べんきょう]します。',
                translation: 'Saya belajar sampai pukul delapan.',
                note: 'Kalimat tidak memberi waktu mulai; informasi itu boleh tidak disebut.'
            }
        },
        questionFeedback: [
            [
                'から menyatakan mulai pukul empat, berlawanan dengan batas akhir yang diminta.',
                'に hanya memberi titik waktu; maksud “berlangsung sampai” memerlukan まで.',
                '四時まで menyatakan belajar berlanjut sampai pukul empat.',
                'を menandai objek dan tidak menyatakan akhir rentang waktu di sini.'
            ],
            [
                'Kalimat memakai まで untuk akhir; mulai pukul enam akan memakai から.',
                '六時まで働きます berarti bekerja sampai pukul enam.',
                'Enam kali dinyatakan 六回; 六時 adalah pukul enam.',
                'Enam hari dinyatakan 六日間; kalimat ini menyebut titik jam akhir.'
            ],
            [
                '金曜日まで berarti sampai hari Jumat, sesuai batas akhir.',
                '金曜日から berarti mulai hari Jumat, bukan sampai.',
                '金曜日の membutuhkan kata benda yang diterangkan dan tidak menyatakan batas akhir.',
                '金曜日も berarti Jumat juga, tanpa informasi sampai kapan.'
            ]
        ]
    },
    G017: {
        teaching: {
            goal: 'Menyatakan waktu awal dan akhir dalam satu rentang.',
            situation: 'Anda menjelaskan jadwal kerja mingguan dan jam belajar.',
            meaning: 'Waktu awal + から + waktu akhir + まで berarti “dari ... sampai ...”. Kedua batas mengapit rentang yang sama. Urutan dimulai dengan awal, lalu akhir, baru kegiatan.',
            meaningSpotlight: {
                heading: 'Menyebut rentang awal sampai akhir dengan から〜まで',
                interpretation: "Dalam kalimat tersebut, 三時から menunjukkan bahwa belajar dimulai pukul tiga, sedangkan 五時まで menunjukkan bahwa belajar berakhir pukul lima. Kedua partikel membentuk satu rentang waktu kegiatan."
            },
            formation: {
                steps: [
                    {
                        from: '八時[はちじ]／十二時[じゅうにじ]',
                        to: '八時[はちじ]から十二時[じゅうにじ]まで働[はたら]きます。',
                        note: 'Tempelkan から pada awal pukul delapan dan まで pada akhir pukul dua belas.'
                    }
                ],
                rows: [
                    {
                        base: '二時[にじ]／四時[よじ]',
                        formed: '二時[にじ]から四時[よじ]まで勉強[べんきょう]します。',
                        note: 'Rentang jam belajar.'
                    },
                    {
                        base: '月曜日[げつようび]／金曜日[きんようび]',
                        formed: '月曜日[げつようび]から金曜日[きんようび]まで働[はたら]きます。',
                        note: 'Rentang hari kerja.'
                    }
                ],
                note: 'から dan まで dapat dipakai sendiri, tetapi bersama-sama memberi dua batas. Jangan menambahkan に di belakang setiap penanda rentang.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Belajar pada sore hari.',
                    ja: '三時[さんじ]から五時[ごじ]まで勉強[べんきょう]します。',
                    translation: 'Saya belajar dari pukul tiga sampai pukul lima.',
                    note: '三時 adalah awal; 五時 adalah akhir.'
                },
                {
                    kind: 'dialogue',
                    context: 'Menanyakan jadwal kerja.',
                    ja: 'A：何時[なんじ]から何時[なんじ]まで働[はたら]きますか。\nB：九時[くじ]から六時[ろくじ]までです。',
                    translation: 'A: Anda bekerja dari pukul berapa sampai pukul berapa?\nB: Dari pukul sembilan sampai pukul enam.',
                    note: 'Kedua kata tanya jam mendapat penanda yang sesuai dengan batas yang ditanyakan.'
                },
                {
                    kind: 'reading',
                    context: 'Pengumuman perpustakaan.',
                    ja: '図書館[としょかん]は月曜日[げつようび]から金曜日[きんようび]までです。時間[じかん]は午前[ごぜん]九時[くじ]から午後[ごご]五時[ごじ]までです。',
                    translation: 'Perpustakaan buka dari Senin sampai Jumat. Jamnya dari pukul sembilan pagi sampai pukul lima sore.',
                    note: 'Rentang hari dan jam ditulis terpisah untuk memperjelas jadwal.'
                }
            ],
            usage: {
                when: 'Gunakan untuk jadwal, jam tersedia, atau rentang hari kegiatan.',
                nuance: 'Rentang tidak selalu menjelaskan apa yang dilakukan pada setiap menitnya; misalnya jam kerja dapat mencakup istirahat sesuai konteks.'
            },
            mistakes: [
                {
                    wrong: '八時[はちじ]まで十二時[じゅうにじ]から働[はたら]きます。',
                    right: '八時[はちじ]から十二時[じゅうにじ]まで働[はたら]きます。',
                    reason: 'Untuk jadwal dari delapan sampai dua belas, から harus menandai delapan dan まで dua belas. Susunan terbalik menukar batas.'
                }
            ],
            contrast: {
                title: 'Rentang lengkap dan satu batas saja',
                left: {
                    ja: '二時[にじ]から四時[よじ]まで勉強[べんきょう]します。',
                    translation: 'Saya belajar dari pukul dua sampai pukul empat.',
                    note: 'Awal dan akhir diketahui.'
                },
                right: {
                    ja: '四時[よじ]まで勉強[べんきょう]します。',
                    translation: 'Saya belajar sampai pukul empat.',
                    note: 'Hanya akhir yang disebut; awal tidak dijelaskan.'
                },
                takeaway: 'Tambahkan から bila pendengar perlu mengetahui titik mulai juga.'
            },
            summary: [
                'から〜まで menyatakan dua batas satu rentang.',
                'Susun awalから + akhirまで + kegiatan.',
                'Periksa jam atau hari pada masing-masing batas agar tidak tertukar.'
            ],
            production: {
                prompt: 'Tuliskan bahwa Anda belajar dari pukul tujuh sampai pukul sembilan.',
                sample: '七時[しちじ]から九時[くじ]まで勉強[べんきょう]します。',
                translation: 'Saya belajar dari pukul tujuh sampai pukul sembilan.',
                note: 'Jangan membalik fungsi から dan まで.'
            }
        },
        questionFeedback: [
            [
                'まで／から menukar akhir dan awal, sehingga tidak sesuai rentang delapan hingga dua belas.',
                'に／の tidak menandai pasangan batas awal dan akhir.',
                'を／に tidak membentuk makna rentang “dari ... sampai ...”.',
                'から menandai awal 八時 dan まで menandai akhir 十二時.'
            ],
            [
                '四時まで menunjukkan bahwa kegiatan belajar berakhir pukul empat.',
                '二時から menunjukkan awal pukul dua, bukan akhir.',
                'Rentangnya dua hingga empat; tidak ada 十二時間 yang berarti dua belas jam.',
                'Tidak ada 六時 pada kalimat; akhir ditandai 四時まで.'
            ],
            [
                'まで setelah Senin dan から setelah Jumat membalik batas jadwal yang diminta.',
                'の dan に tidak menghubungkan Senin hingga Jumat sebagai rentang kerja.',
                '月曜日から金曜日まで menandai Senin sebagai awal dan Jumat sebagai akhir kerja.',
                'も dan の tidak menyatakan rentang hari dari Senin sampai Jumat.'
            ]
        ]
    },
    G018: {
        teaching: {
            goal: 'Membedakan perkiraan durasi dan perkiraan titik waktu.',
            situation: 'Anda menjelaskan kira-kira berapa lama belajar dan sekitar pukul berapa pulang.',
            meaning: 'ぐらい setelah jumlah atau durasi menyatakan “kira-kira sebanyak/selama”. ごろ setelah titik waktu menyatakan “sekitar saat”. 二時間ぐらい adalah sekitar dua jam, sedangkan 二時ごろ adalah sekitar pukul dua.',
            meaningSpotlight: {
                heading: 'Membedakan perkiraan jumlah ぐらい dan titik waktu ごろ',
                interpretation: "Kalimat tersebut menyatakan bahwa pembicara belajar sekitar satu jam setiap hari. 一時間 adalah durasi belajar, sedangkan ぐらい menunjukkan jumlah waktu tersebut merupakan perkiraan, bukan tepat satu jam."
            },
            formation: {
                steps: [
                    {
                        from: '二時間[にじかん]',
                        to: '二時間[にじかん]ぐらい勉強[べんきょう]します。',
                        note: 'Durasi 二時間 menerima ぐらい untuk perkiraan lamanya belajar.'
                    }
                ],
                rows: [
                    {
                        base: '五時[ごじ]',
                        formed: '五時[ごじ]ごろ帰[かえ]ります。',
                        note: 'Titik jam menerima ごろ.'
                    },
                    {
                        base: '三人[さんにん]',
                        formed: '三人[さんにん]ぐらいいます。',
                        note: 'Jumlah orang menerima ぐらい.'
                    }
                ],
                note: 'くらい juga merupakan varian ぐらい. Setelah waktu + ごろ, に boleh digunakan atau dihilangkan; contoh di sini menghilangkannya. Pembedaan ini adalah pola dasar yang dilatih.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Menjelaskan lama belajar.',
                    ja: '毎日[まいにち]、一時間[いちじかん]ぐらい勉強[べんきょう]します。',
                    translation: 'Setiap hari saya belajar sekitar satu jam.',
                    note: '一時間 menyatakan durasi, sehingga perkiraannya memakai ぐらい.'
                },
                {
                    kind: 'dialogue',
                    context: 'Menanyakan perkiraan jam pulang.',
                    ja: 'A：何時[なんじ]ごろ帰[かえ]りますか。\nB：六時[ろくじ]ごろです。',
                    translation: 'A: Anda pulang sekitar pukul berapa?\nB: Sekitar pukul enam.',
                    note: 'ごろ mempertahankan makna perkiraan titik waktu pada pertanyaan dan jawaban.'
                },
                {
                    kind: 'reading',
                    context: 'Pesan rencana sore.',
                    ja: '三時[さんじ]ごろ図書館[としょかん]に行[い]きます。二時間[にじかん]ぐらい勉強[べんきょう]します。五時[ごじ]ごろ帰[かえ]ります。',
                    translation: 'Saya pergi ke perpustakaan sekitar pukul tiga. Saya belajar sekitar dua jam. Saya pulang sekitar pukul lima.',
                    note: 'Dua titik waktu memakai ごろ, sedangkan lama belajar di antaranya memakai ぐらい.'
                }
            ],
            usage: {
                when: 'Gunakan ketika angka atau waktu yang diberikan merupakan perkiraan, bukan angka tepat.',
                nuance: 'ごろ tidak menjamin tepat pada menit itu. ぐらい tidak mengubah durasi menjadi jam pada arloji; jenis ungkapan sebelumnya tetap menentukan makna.'
            },
            mistakes: [
                {
                    wrong: '二時間[にじかん]ごろ勉強[べんきょう]します。',
                    right: '二時間[にじかん]ぐらい勉強[べんきょう]します。',
                    reason: '二時間 adalah lama dua jam, bukan titik waktu. Perkiraan durasi memakai ぐらい dalam pola ini.'
                }
            ],
            contrast: {
                title: 'Sekitar pukul dua dan sekitar dua jam',
                left: {
                    ja: '二時[にじ]ごろ勉強[べんきょう]します。',
                    translation: 'Saya belajar sekitar pukul dua.',
                    note: 'Menjawab kapan.'
                },
                right: {
                    ja: '二時間[にじかん]ぐらい勉強[べんきょう]します。',
                    translation: 'Saya belajar sekitar dua jam.',
                    note: 'Menjawab berapa lama.'
                },
                takeaway: 'Tentukan lebih dulu apakah angka menyebut titik waktu atau durasi, baru pilih ごろ atau ぐらい.'
            },
            summary: [
                'ごろ memperkirakan kapan; ぐらい memperkirakan jumlah atau lama.',
                'Gunakan 五時ごろ untuk jam dan 二時間ぐらい untuk durasi.',
                'Perkiraan memberi kelonggaran, bukan janji angka atau menit tepat.'
            ],
            production: {
                prompt: 'Tuliskan rencana belajar sekitar satu jam mulai sekitar pukul delapan.',
                sample: '八時[はちじ]ごろから、一時間[いちじかん]ぐらい勉強[べんきょう]します。',
                translation: 'Saya belajar sekitar satu jam mulai sekitar pukul delapan.',
                note: 'Jam awal memakai ごろ; lamanya memakai ぐらい.'
            }
        },
        questionFeedback: [
            [
                'ごろ mengikuti titik waktu seperti 二時; 二時間 adalah durasi sehingga gunakan ぐらい.',
                'ぐらい menyatakan perkiraan durasi 二時間, yaitu sekitar dua jam.',
                'ですか membuat pertanyaan predikat dan tidak membentuk keterangan durasi sebelum 勉強します.',
                'の menghubungkan kata benda tetapi tidak bermakna perkiraan durasi di sini.'
            ],
            [
                '五時 adalah pukul lima; durasi lima jam akan berbentuk 五時間ぐらい.',
                'Lima kali memerlukan 五回; kalimat memakai titik jam 五時.',
                'ごろ memberi perkiraan sehingga tidak menjanjikan tepat pukul lima.',
                '五時ごろ帰ります berarti pulang sekitar pukul lima.'
            ],
            [
                '一時ごろ berarti sekitar pukul satu, bukan lama satu jam.',
                '一時間 adalah durasi; perkiraannya memakai ぐらい, bukan ごろ.',
                '一時間ぐらい勉強します menyatakan lama belajar kira-kira satu jam.',
                '一時まで berarti sampai pukul satu dan tidak memberi durasi satu jam.'
            ]
        ]
    },
    G019: {
        teaching: {
            goal: 'Menyebut kebiasaan atau rencana dengan kata kerja sopan nonlampau.',
            situation: 'Anda menjelaskan apa yang dilakukan setiap hari dan rencana besok.',
            meaning: 'Bentuk ます menyatakan kegiatan nonlampau secara sopan. Dengan 毎日 bentuk ini menggambarkan kebiasaan; dengan 明日 menggambarkan kegiatan yang akan dilakukan. Bentuk ます sendiri tidak berarti kegiatan sedang berlangsung sekarang.',
            meaningSpotlight: {
                heading: 'Menggunakan bentuk ます untuk kegiatan sopan nonlampau',
                interpretation: "Dalam kalimat tersebut, 毎日 menunjukkan kegiatan membaca buku yang dilakukan berulang setiap hari. Karena konteksnya kebiasaan, 読みます berarti “membaca”, bukan menyatakan satu peristiwa yang pasti akan terjadi nanti."
            },
            formation: {
                steps: [
                    {
                        from: '読[よ]む',
                        to: '読[よ]みます',
                        note: '読む termasuk kata kerja kelompok satu: む berubah menjadi み sebelum ます.'
                    }
                ],
                rows: [
                    {
                        base: '食[た]べる',
                        formed: '食[た]べます',
                        note: 'Untuk kata kerja kelompok dua ini, buang る lalu tambahkan ます.'
                    },
                    {
                        base: 'する',
                        formed: 'します',
                        note: 'する memiliki bentuk khusus します.'
                    },
                    {
                        base: '来[く]る',
                        formed: '来[き]ます',
                        note: '来る memiliki bentuk khusus dengan bacaan きます.'
                    }
                ],
                note: 'Jangan menambahkan ます langsung pada semua bentuk kamus. Pelajari pangkal sesuai kelompok kata kerja; tidak semua kata kerja berakhir る mengikuti pola 食べる.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kebiasaan membaca.',
                    ja: '毎日[まいにち]、本[ほん]を読[よ]みます。',
                    translation: 'Saya membaca buku setiap hari.',
                    note: '毎日 membuat 読みます dipahami sebagai kebiasaan.'
                },
                {
                    kind: 'dialogue',
                    context: 'Mengonfirmasi rencana makan besok.',
                    ja: 'A：明日[あした]、ここで食[た]べますか。\nB：はい、ここで食[た]べます。',
                    translation: 'A: Besok Anda makan di sini?\nB: Ya, besok saya makan di sini.',
                    note: 'ます dipakai untuk rencana karena konteks waktunya 明日.'
                },
                {
                    kind: 'reading',
                    context: 'Catatan rutinitas mahasiswa.',
                    ja: '毎朝[まいあさ]、六時[ろくじ]に起[お]きます。朝[あさ]ごはんを食[た]べます。学校[がっこう]で日本語[にほんご]を勉強[べんきょう]します。',
                    translation: 'Setiap pagi saya bangun pukul enam. Saya sarapan. Di sekolah saya belajar bahasa Jepang.',
                    note: 'Semua kegiatan menggunakan ます karena catatan ini menyatakan rutinitas, bukan kejadian lampau.'
                }
            ],
            usage: {
                when: 'Gunakan saat menjelaskan kegiatan rutin atau yang akan dilakukan kepada lawan bicara dengan sopan.',
                nuance: 'Waktu atau konteks menentukan kebiasaan atau masa depan. Untuk menyatakan kegiatan sedang berjalan diperlukan bentuk lain yang dipelajari kemudian.'
            },
            mistakes: [
                {
                    wrong: '読[よ]むます。',
                    right: '読[よ]みます。',
                    reason: '読む tidak menerima ます secara langsung; ubah akhir む menjadi pangkal み.'
                }
            ],
            contrast: {
                title: 'Kebiasaan dan rencana, bentuk yang sama',
                left: {
                    ja: '毎日[まいにち]、勉強[べんきょう]します。',
                    translation: 'Saya belajar setiap hari.',
                    note: 'Keterangan 毎日 membuatnya kebiasaan.'
                },
                right: {
                    ja: '明日[あした]、勉強[べんきょう]します。',
                    translation: 'Besok saya akan belajar.',
                    note: 'Keterangan 明日 membuatnya rencana masa depan.'
                },
                takeaway: 'ます tetap sama; keterangan waktu membedakan kebiasaan dari rencana.'
            },
            summary: [
                'ます menyatakan kegiatan nonlampau dengan sopan.',
                'Bentuklah pangkal yang benar: 読む→読みます、食べる→食べます、する→します.',
                'Gunakan konteks waktu untuk membedakan kebiasaan dan rencana.'
            ],
            production: {
                prompt: 'Tuliskan kebiasaan belajar bahasa Jepang setiap hari.',
                sample: '毎日[まいにち]、日本語[にほんご]を勉強[べんきょう]します。',
                translation: 'Saya belajar bahasa Jepang setiap hari.',
                note: '勉強する berubah menjadi 勉強します; 毎日 memberi makna kebiasaan.'
            }
        },
        questionFeedback: [
            [
                '読む adalah bentuk kamus; jangan langsung menambahkan ます setelahnya.',
                '読む berubah menjadi 読みます melalui pangkal 読み; ini bentuk sopan nonlampau.',
                '読みました adalah bentuk lampau; soal meminta nonlampau.',
                '読んです bukan bentuk sopan nonlampau dari 読む; gunakan 読みます.'
            ],
            [
                '食べます bukan bentuk lampau; makna sudah makan memerlukan konteks dan bentuk lain seperti 食べました.',
                'Kalimat ini positif; penyangkalan akan memakai 食べません.',
                'Tidak ada 毎日; 明日 secara khusus berarti besok, bukan setiap hari.',
                '明日 memberi waktu besok dan 食べます menyatakan kegiatan makan yang akan dilakukan.'
            ],
            [
                '勉強する memiliki bentuk sopan 勉強します, sesuai kebiasaan sehari-hari.',
                'する tidak langsung menerima ます; bentuk khususnya adalah します.',
                'しです mencampur pangkal kata kerja dengan kopula; kegiatan memakai します.',
                'するです bukan bentuk sopan standar; ubah する menjadi します.'
            ]
        ]
    },
    G020: {
        teaching: {
            goal: 'Menyatakan kegiatan yang tidak dilakukan secara sopan.',
            situation: 'Anda memberi tahu teman bahwa besok tidak belajar dan tidak menonton televisi.',
            meaning: 'ません adalah bentuk negatif sopan nonlampau kata kerja. Bentuk ini dapat menyatakan kebiasaan tidak melakukan atau rencana tidak melakukan, bergantung pada keterangan waktu.',
            meaningSpotlight: {
                heading: 'Menyatakan kebiasaan atau rencana yang tidak dilakukan',
                interpretation: '飲みません menyangkal tindakan minum; コーヒーは menyoroti kopi sebagai topik yang sedang dibicarakan.'
            },
            formation: {
                steps: [
                    {
                        from: '飲[の]みます',
                        to: '飲[の]みません',
                        note: 'Pertahankan pangkal 飲み dan ganti ます dengan ません.'
                    }
                ],
                rows: [
                    {
                        base: '食[た]べます',
                        formed: '食[た]べません',
                        note: 'Tidak makan, sekarang secara umum atau nanti menurut konteks.'
                    },
                    {
                        base: '勉強[べんきょう]します',
                        formed: '勉強[べんきょう]しません',
                        note: 'Pangkal し tetap, hanya akhiran sopannya yang berubah.'
                    }
                ],
                note: 'ません menempel pada pangkal yang sama dengan ます. Jangan mengubahnya menjadi kata benda + ではありません atau bentuk kamus + ません.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kebiasaan minuman.',
                    ja: 'コーヒーは飲[の]みません。',
                    translation: 'Saya tidak minum kopi.',
                    note: '飲みません menyangkal kegiatan minum; は memberi kopi sebagai topik atau pembanding.'
                },
                {
                    kind: 'dialogue',
                    context: 'Rencana belajar besok.',
                    ja: 'A：明日[あした]、勉強[べんきょう]しますか。\nB：いいえ、勉強[べんきょう]しません。',
                    translation: 'A: Besok Anda belajar?\nB: Tidak, saya tidak belajar.',
                    note: 'Jawaban negatif tetap mengacu pada besok, meskipun 明日 tidak diulang.'
                },
                {
                    kind: 'reading',
                    context: 'Catatan kebiasaan malam.',
                    ja: '夜[よる]はテレビを見[み]ません。本[ほん]を読[よ]みます。十一時[じゅういちじ]に寝[ね]ます。',
                    translation: 'Pada malam hari saya tidak menonton televisi. Saya membaca buku. Saya tidur pukul sebelas.',
                    note: '見ません memberi kegiatan yang tidak dilakukan; kegiatan lain tetap positif dengan ます.'
                }
            ],
            usage: {
                when: 'Pakai untuk menjelaskan kebiasaan negatif atau keputusan tidak melakukan kegiatan.',
                nuance: 'ません tidak otomatis berarti “tidak bisa”. Ketidakmampuan dan ajakan berbentuk ませんか mempunyai fungsi tersendiri.'
            },
            mistakes: [
                {
                    wrong: '飲[の]むません。',
                    right: '飲[の]みません。',
                    reason: 'Pangkal dari 飲みます adalah 飲み, bukan bentuk kamus 飲む.'
                }
            ],
            contrast: {
                title: 'Tidak melakukan sekarang/nanti atau tidak melakukan dahulu',
                left: {
                    ja: '明日[あした]、勉強[べんきょう]しません。',
                    translation: 'Besok saya tidak belajar.',
                    note: 'ません adalah negatif nonlampau.'
                },
                right: {
                    ja: '昨日[きのう]、勉強[べんきょう]しませんでした。',
                    translation: 'Kemarin saya tidak belajar.',
                    note: 'ませんでした menyatakan negatif lampau.'
                },
                takeaway: 'Pertahankan ません untuk kebiasaan atau rencana; gunakan bentuk lampau bila waktunya sudah berlalu.'
            },
            summary: [
                'ません menyatakan kegiatan yang tidak dilakukan.',
                'Ganti ます dengan ません tanpa mengubah pangkalnya.',
                'Keterangan waktu menentukan kebiasaan atau rencana negatif.'
            ],
            production: {
                prompt: 'Tuliskan bahwa besok Anda tidak membaca buku.',
                sample: '明日[あした]、本[ほん]を読[よ]みません。',
                translation: 'Besok saya tidak membaca buku.',
                note: '読みます menjadi 読みません; 明日 menetapkan waktu rencananya.'
            }
        },
        questionFeedback: [
            [
                '飲む adalah bentuk kamus dan tidak menerima ません langsung; gunakan 飲みません.',
                '飲みませんでした adalah negatif lampau; targetnya negatif nonlampau.',
                '飲みます menjadi 飲みません dengan mengganti akhiran ます.',
                'ではありません dipakai untuk predikat kata benda atau sifat な; kata kerja 飲みます memakai 飲みません.'
            ],
            [
                '明日 berarti besok dan 勉強しません menyatakan tidak belajar.',
                'します akan menyatakan belajar; kalimat memakai しません untuk menyangkalnya.',
                'Kemarin adalah 昨日; kalimat ini menyebut 明日 dan bentuk nonlampau.',
                'Tidak ada か di akhir; kalimat menyatakan rencana negatif, bukan bertanya.'
            ],
            [
                '見ます adalah bentuk positif dan tidak sesuai permintaan jawaban negatif.',
                '見です bukan predikat kata kerja sopan; pangkal 見 perlu akhiran kata kerja.',
                '見ました menyatakan sudah menonton pada masa lampau, bukan tidak menonton.',
                '見ません melengkapi negatif sopan nonlampau dari 見ます.'
            ]
        ]
    },
    G021: {
        teaching: {
            goal: 'Menandai benda yang menjadi sasaran langsung kegiatan.',
            situation: 'Anda menceritakan buku yang dibaca dan minuman yang diminum.',
            meaning: 'を mengikuti objek langsung kata kerja transitif. Dalam 本を読みます, yang dibaca adalah buku. Hurufnya を dan bacaannya お sebagai partikel; jangan menyamakannya dengan penanda lokasi atau sarana.',
            meaningSpotlight: {
                heading: 'Menandai objek tindakan dengan を',
                interpretation: '本 adalah hal yang dibaca; 読みます adalah kegiatan yang dilakukan pada objek itu.'
            },
            formation: {
                steps: [
                    {
                        from: '本[ほん]／読[よ]みます',
                        to: '本[ほん]を読[よ]みます。',
                        note: 'Tempatkan を sesudah benda yang dibaca, lalu kata kerjanya.'
                    }
                ],
                rows: [
                    {
                        base: '水[みず]／飲[の]みます',
                        formed: '水[みず]を飲[の]みます。',
                        note: 'Air adalah benda yang diminum.'
                    },
                    {
                        base: 'テレビ／見[み]ます',
                        formed: 'テレビを見[み]ます。',
                        note: 'Televisi adalah objek kegiatan menonton.'
                    }
                ],
                note: 'Pelajaran ini membahas を sebagai penanda objek, bukan semua penggunaan を. Kata kerja seperti 行きます atau います tidak otomatis menerima objek dengan pola yang sama.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kegiatan membaca.',
                    ja: '本[ほん]を読[よ]みます。',
                    translation: 'Saya membaca buku.',
                    note: '本を menjawab apa yang dibaca.'
                },
                {
                    kind: 'dialogue',
                    context: 'Memilih minuman.',
                    ja: 'A：何[なに]を飲[の]みますか。\nB：水[みず]を飲[の]みます。',
                    translation: 'A: Anda minum apa?\nB: Saya minum air.',
                    note: '何を diganti dengan 水を; fungsi objek tetap sama.'
                },
                {
                    kind: 'reading',
                    context: 'Rutinitas setelah pulang.',
                    ja: '家[いえ]でお茶[ちゃ]を飲[の]みます。それから、本[ほん]を読[よ]みます。テレビは見[み]ません。',
                    translation: 'Di rumah saya minum teh. Setelah itu saya membaca buku. Saya tidak menonton televisi.',
                    note: 'お茶を dan 本を menandai objek; 家で memberi tempat kegiatan.'
                }
            ],
            usage: {
                when: 'Gunakan untuk objek kata kerja seperti makan, minum, membaca, membeli, atau menonton.',
                nuance: 'Dalam kalimat bertopik atau berkontras, は dapat menggantikan を pada objek. Latihan ini menggunakan pola dasar objek + を agar perannya jelas.'
            },
            mistakes: [
                {
                    wrong: '水[みず]に飲[の]みます。',
                    right: '水[みず]を飲[の]みます。',
                    reason: 'Air adalah apa yang diminum, bukan tujuan atau penerima. Dalam pola dasar 飲みます objeknya ditandai を.'
                }
            ],
            contrast: {
                title: 'Apa yang dibaca dan di mana membaca',
                left: {
                    ja: '本[ほん]を読[よ]みます。',
                    translation: 'Saya membaca buku.',
                    note: 'を menandai objek bacaan.'
                },
                right: {
                    ja: '家[いえ]で読[よ]みます。',
                    translation: 'Saya membaca di rumah.',
                    note: 'で menandai lokasi; objek boleh sudah diketahui.'
                },
                takeaway: 'を menjawab apa yang dikenai kegiatan; で menjawab di mana kegiatan dilakukan.'
            },
            summary: [
                'を menunjukkan objek langsung kata kerja transitif.',
                'Letakkan を setelah benda: 本を読みます.',
                'Pisahkan peran objek dari tempat, waktu, dan sarana kegiatan.'
            ],
            production: {
                prompt: 'Tuliskan bahwa Anda minum teh di rumah.',
                sample: '家[いえ]でお茶[ちゃ]を飲[の]みます。',
                translation: 'Saya minum teh di rumah.',
                note: 'お茶を adalah objek dan 家で adalah tempat.'
            }
        },
        questionFeedback: [
            [
                'で menandai lokasi atau sarana; buku di sini adalah objek yang dibaca.',
                'に dapat menandai tujuan atau waktu; objek 読みます dalam pola ini memakai を.',
                'の menghubungkan kata benda; tidak menandai benda yang dibaca sebelum 読みます.',
                '本を menunjukkan buku sebagai sasaran langsung kegiatan membaca.'
            ],
            [
                'Air bukan sarana yang ditandai で; 水を menyebut apa yang diminum.',
                '水を飲みます berarti minum air, dengan 水 sebagai objek langsung.',
                'Tidak ada kata kerja pergi atau penanda tujuan に; kalimat membahas minum.',
                'Kalimat positif 飲みます tidak menyatakan penyangkalan minum air.'
            ],
            [
                'Ini menandai rumah sebagai objek dan televisi sebagai tempat/sarana, sehingga perannya terbalik.',
                'テレビに tidak menandai objek menonton; gunakan テレビを.',
                '家で memberi tempat dan テレビを memberi objek, sehingga kalimat tepat menyatakan menonton televisi di rumah.',
                '家に dan テレビの tidak membentuk pola tempat kegiatan serta objek 見ます yang diminta.'
            ]
        ]
    },
    G022: {
        teaching: {
            goal: 'Menyebut tempat kegiatan dilakukan dengan で.',
            situation: 'Anda menjelaskan tempat membaca dan belajar.',
            meaning: 'で setelah nama tempat menunjukkan lokasi berlangsungnya kegiatan. 図書館で本を読みます berarti kegiatan membaca buku terjadi di perpustakaan. Ini berbeda dari に yang menyatakan lokasi keberadaan dalam pola います/あります.',
            meaningSpotlight: {
                heading: 'Menandai lokasi kegiatan dengan で',
                interpretation: "Pada kalimat tersebut, 部屋で menjelaskan tempat berlangsungnya kegiatan belajar, yaitu kamar. 日本語を menyatakan apa yang dipelajari. Dengan demikian, で menandai lokasi kegiatan, bukan objeknya."
            },
            formation: {
                steps: [
                    {
                        from: '図書館[としょかん]／本[ほん]を読[よ]みます',
                        to: '図書館[としょかん]で本[ほん]を読[よ]みます。',
                        note: 'Tempatkan で setelah lokasi, lalu kegiatan lengkap dengan objek bila ada.'
                    }
                ],
                rows: [
                    {
                        base: '家[いえ]',
                        formed: '家[いえ]で勉強[べんきょう]します。',
                        note: 'Rumah menjadi tempat belajar.'
                    },
                    {
                        base: '教室[きょうしつ]',
                        formed: '教室[きょうしつ]で話[はな]します。',
                        note: 'Kelas menjadi tempat berbicara.'
                    }
                ],
                note: 'Partikel ditentukan oleh fungsi tempat dalam kalimat. “Di rumah” untuk kegiatan memakai で, sedangkan “ada di rumah” biasanya memakai に.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Belajar di kamar.',
                    ja: '部屋[へや]で日本語[にほんご]を勉強[べんきょう]します。',
                    translation: 'Saya belajar bahasa Jepang di kamar.',
                    note: '部屋で memberi tempat kegiatan 勉強します.'
                },
                {
                    kind: 'dialogue',
                    context: 'Menentukan tempat makan.',
                    ja: 'A：どこで食[た]べますか。\nB：学校[がっこう]で食[た]べます。',
                    translation: 'A: Anda makan di mana?\nB: Saya makan di sekolah.',
                    note: 'Pertanyaan tempat kegiatan memakai どこで; jawaban menggantinya dengan nama lokasi.'
                },
                {
                    kind: 'reading',
                    context: 'Catatan kegiatan sepulang sekolah.',
                    ja: '図書館[としょかん]で本[ほん]を読[よ]みます。家[いえ]でごはんを食[た]べます。夜[よる]は部屋[へや]で勉強[べんきょう]します。',
                    translation: 'Saya membaca buku di perpustakaan. Saya makan di rumah. Malam hari saya belajar di kamar.',
                    note: 'Setiap で menghubungkan lokasi dengan kegiatan yang berlangsung di sana.'
                }
            ],
            usage: {
                when: 'Gunakan dengan kegiatan seperti membaca, belajar, makan, dan berbicara.',
                nuance: 'で juga mempunyai makna sarana pada pelajaran lain. Setelah nama tempat dan sebelum kegiatan, tafsir dasarnya adalah lokasi kegiatan.'
            },
            mistakes: [
                {
                    wrong: '家[いえ]に勉強[べんきょう]します。',
                    right: '家[いえ]で勉強[べんきょう]します。',
                    reason: 'Belajar adalah kegiatan yang berlangsung di rumah; lokasi kegiatan ini ditandai で.'
                }
            ],
            contrast: {
                title: 'Melakukan kegiatan dan berada di tempat',
                left: {
                    ja: '教室[きょうしつ]で勉強[べんきょう]します。',
                    translation: 'Saya belajar di kelas.',
                    note: 'で menandai tempat kegiatan.'
                },
                right: {
                    ja: '教室[きょうしつ]にいます。',
                    translation: 'Saya berada di kelas.',
                    note: 'に menandai tempat keberadaan.'
                },
                takeaway: 'Periksa predikat: kegiatan seperti 勉強します memakai で, keberadaan います memakai に.'
            },
            summary: [
                'で menandai tempat berlangsungnya kegiatan.',
                'Susun tempatで + kegiatan, misalnya 家で勉強します.',
                'Bedakan lokasi kegiatan で dari lokasi keberadaan に.'
            ],
            production: {
                prompt: 'Tuliskan bahwa Anda membaca buku di perpustakaan.',
                sample: '図書館[としょかん]で本[ほん]を読[よ]みます。',
                translation: 'Saya membaca buku di perpustakaan.',
                note: 'で mengikuti perpustakaan; を mengikuti buku yang dibaca.'
            }
        },
        questionFeedback: [
            [
                '図書館で menandai perpustakaan sebagai tempat kegiatan membaca.',
                'を akan menandai objek; objek yang dibaca sudah 本を, bukan 図書館.',
                'に dipakai untuk keberadaan atau tujuan, bukan lokasi kegiatan 読みます ini.',
                'の membutuhkan kata benda sesudahnya dan tidak menghubungkan lokasi dengan 読みます.'
            ],
            [
                'Penerima atau sasaran bicara dapat ditandai に; 教室で menunjukkan lokasi berbicara.',
                'Tentang kelas akan membutuhkan ungkapan topik pembicaraan lain; で di sini menunjukkan tempat.',
                'Tidak ada penanda awal から; 教室で hanya memberi lokasi kegiatan.',
                '教室で話します berarti berbicara di ruang kelas.'
            ],
            [
                'を tidak menandai rumah sebagai tempat belajar; gunakan 家で.',
                '家で勉強します menyatakan rumah sebagai tempat kegiatan belajar.',
                'に tidak menandai tempat berlangsungnya 勉強します dalam pola ini.',
                'から menyatakan titik asal, bukan lokasi kegiatan belajar.'
            ]
        ]
    },
    G023: {
        teaching: {
            goal: 'Menandai orang yang menerima barang atau menjadi sasaran tindakan.',
            situation: 'Anda memberi buku kepada ibu dan ingin berbicara kepada guru.',
            meaning: 'に setelah orang dapat menandai penerima atau sasaran tindakan tertentu. 母に本をあげます memisahkan ibu sebagai penerima dan buku sebagai barang yang diberikan. Dengan 話します, に dapat menunjukkan kepada siapa bicara ditujukan.',
            meaningSpotlight: {
                heading: 'Menandai penerima atau sasaran tindakan dengan に',
                interpretation: "Dalam kalimat tersebut, 母に menunjukkan penerima, yaitu ibu, sedangkan 本を menunjukkan barang yang diberikan, yaitu buku. に membantu membedakan orang yang menerima dari benda yang menjadi sasaran tindakan memberi."
            },
            formation: {
                steps: [
                    {
                        from: '母[はは]／本[ほん]をあげます',
                        to: '母[はは]に本[ほん]をあげます。',
                        note: 'Letakkan に setelah penerima, lalu objek barang dan kata kerja memberi.'
                    }
                ],
                rows: [
                    {
                        base: '妹[いもうと]',
                        formed: '妹[いもうと]にペンをあげます。',
                        note: 'Adik menerima pena.'
                    },
                    {
                        base: '先生[せんせい]',
                        formed: '先生[せんせい]に話[はな]します。',
                        note: 'Guru menjadi sasaran bicara.'
                    }
                ],
                note: 'Bukan semua kata kerja dengan orang memakai に. Dalam pelajaran ini lihat hubungan yang diperlukan あげます dan 話します; objek barang tetap memakai を.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Memberi hadiah keluarga.',
                    ja: '母[はは]に本[ほん]をあげます。',
                    translation: 'Saya memberi buku kepada ibu.',
                    note: '母に menjawab kepada siapa; 本を menjawab apa yang diberikan.'
                },
                {
                    kind: 'dialogue',
                    context: 'Menanyakan penerima pena.',
                    ja: 'A：だれにペンをあげますか。\nB：妹[いもうと]にあげます。',
                    translation: 'A: Anda memberi pena kepada siapa?\nB: Saya memberikannya kepada adik perempuan saya.',
                    note: 'に tetap dipakai dalam pertanyaan dan jawaban, sedangkan ペンを boleh tidak diulang.'
                },
                {
                    kind: 'reading',
                    context: 'Rencana sebelum pelajaran.',
                    ja: '明日[あした]、先生[せんせい]に話[はな]します。それから、アニさんにノートをあげます。',
                    translation: 'Besok saya berbicara kepada guru. Setelah itu saya memberi buku catatan kepada Ani.',
                    note: 'Guru adalah sasaran bicara; Ani adalah penerima barang. Keduanya ditandai に sesuai predikatnya.'
                }
            ],
            usage: {
                when: 'Pakai untuk penerima barang atau orang yang menjadi sasaran tindakan dalam pola yang memerlukannya.',
                nuance: '先生に話します menekankan arah bicara kepada guru. 先生と話します menonjolkan guru sebagai mitra percakapan dan juga gramatikal dengan maksud berbeda.'
            },
            mistakes: [
                {
                    wrong: '妹[いもうと]をペンにあげます。',
                    right: '妹[いもうと]にペンをあげます。',
                    reason: 'Untuk memberi pena kepada adik, adik harus menjadi penerima に dan pena menjadi objek を; jangan tertukar.'
                }
            ],
            contrast: {
                title: 'Sasaran bicara dan mitra bicara',
                left: {
                    ja: '先生[せんせい]に話[はな]します。',
                    translation: 'Saya berbicara kepada guru.',
                    note: 'に menekankan kepada siapa tindakan diarahkan.'
                },
                right: {
                    ja: '先生[せんせい]と話[はな]します。',
                    translation: 'Saya berbicara dengan guru.',
                    note: 'と menekankan guru sebagai mitra kegiatan.'
                },
                takeaway: 'Keduanya dapat benar; pilih に untuk arah kepada seseorang dan と untuk bersama seseorang.'
            },
            summary: [
                'に dapat menandai penerima atau sasaran orang.',
                'Susun penerimaに + barangを + あげます.',
                'Tentukan partikel dari hubungan dengan kata kerja, bukan karena unsur itu orang semata.'
            ],
            production: {
                prompt: 'Tuliskan bahwa Anda memberi kamus kepada ibu.',
                sample: '母[はは]に辞書[じしょ]をあげます。',
                translation: 'Saya memberi kamus kepada ibu.',
                note: 'Ibu menerima barang; kamus adalah benda yang diberikan.'
            }
        },
        questionFeedback: [
            [
                'を untuk barang yang diberikan, bukan penerima 母; gunakan 母に.',
                'で tidak menandai ibu sebagai penerima buku dalam pola あげます.',
                '母に menandai ibu sebagai penerima, sedangkan 本を adalah barang yang diberikan.',
                'の akan membentuk penerang kata benda, bukan hubungan memberi kepada ibu.'
            ],
            [
                'Kalimat tidak menyebut ruangan; 先生 adalah orang dan に sasaran bicara.',
                '先生に話します berarti berbicara kepada guru, dengan guru sebagai sasaran.',
                'Guru tidak ditandai sebagai pelaku; に menunjukkan guru sebagai sasaran bicara pembicara.',
                'Bersama ibu akan memakai 母と; kalimat ini menyebut 先生に.'
            ],
            [
                'Partikel tertukar: 妹を menjadikan adik objek pemberian dan ペンに penerima, bukan maksud soal.',
                'で tidak menandai penerima pena; diperlukan 妹に.',
                '妹のペン berarti pena milik adik; itu tidak menyatakan bahwa adik menerima pena.',
                '妹に adalah penerima dan ペンを adalah barang, sesuai memberi pena kepada adik.'
            ]
        ]
    },
    G024: {
        teaching: {
            goal: 'Menyatakan berapa kali kegiatan terjadi dalam suatu rentang.',
            situation: 'Anda menjelaskan seberapa sering ke perpustakaan atau minum obat.',
            meaning: 'Rentang waktu + に + jumlah回 menyatakan frekuensi: 一週間に一回 berarti sekali dalam satu minggu. に menghubungkan rentang pembagi dengan jumlah kejadian, bukan menentukan jam kegiatan.',
            meaningSpotlight: {
                heading: 'Mengungkapkan frekuensi per periode dengan に',
                interpretation: "Pada kalimat tersebut, 一週間に一回 berarti kegiatan terjadi satu kali dalam seminggu. に setelah 一週間 membentuk keterangan frekuensi, sedangkan に setelah 図書館 menunjukkan tujuan pergi."
            },
            formation: {
                steps: [
                    {
                        from: '一日[いちにち]／二回[にかい]',
                        to: '一日[いちにち]に二回[にかい]',
                        note: 'Letakkan rentang satu hari sebelum に dan frekuensi dua kali sesudahnya.'
                    }
                ],
                rows: [
                    {
                        base: '一週間[いっしゅうかん]／一回[いっかい]',
                        formed: '一週間[いっしゅうかん]に一回[いっかい]行[い]きます。',
                        note: 'Satu kunjungan per minggu.'
                    },
                    {
                        base: '一日[いちにち]／三回[さんかい]',
                        formed: '一日[いちにち]に三回[さんかい]食[た]べます。',
                        note: 'Tiga kali makan per hari.'
                    }
                ],
                note: '回 menghitung kejadian, bukan jam. 一回 dibaca いっかい. Rentang dapat lebih dari satu hari, seperti 三日に一回 untuk sekali tiap tiga hari.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Rutinitas mengunjungi perpustakaan.',
                    ja: '一週間[いっしゅうかん]に一回[いっかい]図書館[としょかん]に行[い]きます。',
                    translation: 'Saya pergi ke perpustakaan sekali seminggu.',
                    note: '一週間 adalah rentang; 一回 adalah jumlah kunjungannya.'
                },
                {
                    kind: 'dialogue',
                    context: 'Menanyakan kebiasaan makan.',
                    ja: 'A：一日[いちにち]に何回[なんかい]食[た]べますか。\nB：三回[さんかい]食[た]べます。',
                    translation: 'A: Anda makan berapa kali sehari?\nB: Saya makan tiga kali.',
                    note: 'Jawaban boleh tidak mengulang 一日に karena rentangnya sudah diketahui.'
                },
                {
                    kind: 'reading',
                    context: 'Catatan kebiasaan mingguan.',
                    ja: '一週間[いっしゅうかん]に二回[にかい]泳[およ]ぎます。一日[いちにち]に一回[いっかい]、公園[こうえん]を歩[ある]きます。',
                    translation: 'Saya berenang dua kali seminggu. Saya berjalan di taman sekali sehari.',
                    note: 'Dua kegiatan memiliki rentang frekuensi berbeda: mingguan dan harian.'
                }
            ],
            usage: {
                when: 'Gunakan untuk kebiasaan berulang yang dapat dihitung dalam hari, minggu, atau bulan.',
                nuance: 'Frekuensi tidak menetapkan hari atau jam persis. Sekali seminggu belum menjelaskan hari apa kegiatannya dilakukan.'
            },
            mistakes: [
                {
                    wrong: '一日[いちにち]に三時[さんじ]食[た]べます。',
                    right: '一日[いちにち]に三回[さんかい]食[た]べます。',
                    reason: 'Untuk “tiga kali sehari”, gunakan 回. 三時 berarti pukul tiga, bukan tiga kejadian.'
                }
            ],
            contrast: {
                title: 'Frekuensi dan jam kegiatan',
                left: {
                    ja: '一日[いちにち]に三回[さんかい]食[た]べます。',
                    translation: 'Saya makan tiga kali sehari.',
                    note: 'に menghubungkan rentang dan frekuensi.'
                },
                right: {
                    ja: '三時[さんじ]に食[た]べます。',
                    translation: 'Saya makan pukul tiga.',
                    note: 'に menandai titik waktu.'
                },
                takeaway: 'Lihat satuannya: 回 menghitung kejadian, 時 menunjukkan jam.'
            },
            summary: [
                'Rentangにjumlah回 menyatakan frekuensi.',
                'Susun 一週間に一回 atau 一日に三回 sebelum kegiatan.',
                'Frekuensi menyebut berapa kali, bukan jam atau total durasi.'
            ],
            production: {
                prompt: 'Tuliskan bahwa Anda membaca buku dua kali seminggu.',
                sample: '一週間[いっしゅうかん]に二回[にかい]本[ほん]を読[よ]みます。',
                translation: 'Saya membaca buku dua kali seminggu.',
                note: '二回 menghitung sesi/kejadian membaca, bukan jumlah buku.'
            }
        },
        questionFeedback: [
            [
                'から menandai mulai, bukan hubungan satu hari dengan frekuensi dua kali.',
                'まで menandai batas akhir dan tidak membentuk “dua kali sehari”.',
                'を menandai objek, bukan rentang pembagi untuk frekuensi.',
                '一日に二回 memakai に untuk menyatakan dua kali dalam setiap satu hari.'
            ],
            [
                '一週間に一回 berarti sekali seminggu; kegiatan yang dihitung adalah pergi ke perpustakaan.',
                'Sekali sehari akan memakai 一日に一回, bukan 一週間.',
                '一回 berarti satu kali, bukan pukul satu; jam menggunakan 一時.',
                'Kalimat menghitung satu kunjungan tiap minggu, bukan tinggal terus selama seminggu.'
            ],
            [
                '三時 berarti pukul tiga, sedangkan tiga kali memerlukan 三回.',
                '三日に一回 berarti sekali setiap tiga hari, berbeda dari tiga kali dalam satu hari.',
                '一日に三回 adalah tiga kali per hari dengan rentang dan jumlah yang tepat.',
                '一回に三日 berarti tiga hari per satu kejadian, membalik hubungan rentang dan frekuensi yang diminta.'
            ]
        ]
    },
    G025: {
        teaching: {
            goal: 'Memilih kata tanya waktu sesuai ketepatan yang diperlukan.',
            situation: 'Anda bertanya hari libur dan jam bangun teman.',
            meaning: 'いつ menanyakan kapan secara umum; jawaban dapat berupa hari, tanggal, atau waktu yang sesuai konteks. 何時 menanyakan jam secara khusus. Sebelum kegiatan, gunakan 何時に, sedangkan いつ biasanya tanpa に.',
            meaningSpotlight: {
                heading: 'Membedakan pertanyaan kapan dan jam berapa',
                interpretation: 'いつ bisa dijawab besok, minggu depan, atau tanggal tertentu. Tidak selalu meminta jawaban berupa jam.'
            },
            formation: {
                steps: [
                    {
                        from: '六時[ろくじ]に起[お]きます。',
                        to: '何時[なんじ]に起[お]きますか。',
                        note: 'Ganti jam yang belum diketahui dengan 何時, pertahankan に, lalu tambahkan か.'
                    }
                ],
                rows: [
                    {
                        base: '日曜日[にちようび]に休[やす]みます。',
                        formed: 'いつ休[やす]みますか。',
                        note: 'いつ meminta waktu umum dan langsung diikuti kata kerja.'
                    },
                    {
                        base: '十一時[じゅういちじ]に寝[ね]ます。',
                        formed: '何時[なんじ]に寝[ね]ますか。',
                        note: '何時に meminta titik jam tidur.'
                    }
                ],
                note: '何時間 berarti berapa lama dalam jam dan berbeda dari 何時. Jangan menambahkan 間 jika yang ingin ditanyakan adalah jam pada arloji.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Menanyakan hari libur.',
                    ja: 'いつ休[やす]みますか。',
                    translation: 'Kapan Anda libur?',
                    note: 'いつ tidak membatasi jawaban pada pukul tertentu.'
                },
                {
                    kind: 'dialogue',
                    context: 'Menanyakan rutinitas pagi.',
                    ja: 'A：何時[なんじ]に起[お]きますか。\nB：六時[ろくじ]に起[お]きます。',
                    translation: 'A: Anda bangun pukul berapa?\nB: Saya bangun pukul enam.',
                    note: 'Jam tertentu langsung menjawab 何時に.'
                },
                {
                    kind: 'reading',
                    context: 'Pesan mengatur kunjungan.',
                    ja: 'いつ図書館[としょかん]に行[い]きますか。私[わたし]は日曜日[にちようび]に行[い]きます。何時[なんじ]に行[い]きますか。',
                    translation: 'Kapan Anda pergi ke perpustakaan? Saya pergi hari Minggu. Anda pergi pukul berapa?',
                    note: 'Pertanyaan pertama membuka hari kunjungan; pertanyaan terakhir mempersempit informasi ke jam.'
                }
            ],
            usage: {
                when: 'Gunakan いつ bila waktu umum cukup, dan 何時に bila Anda membutuhkan jam kegiatan.',
                nuance: 'Jawaban harus sesuai cakupan pertanyaan. “Hari Minggu” dapat menjawab いつ tetapi tidak langsung menjawab pertanyaan jam bangun.'
            },
            mistakes: [
                {
                    wrong: 'いつに寝[ね]ますか。',
                    right: 'いつ寝[ね]ますか。',
                    reason: 'Dalam pertanyaan kapan yang netral ini, いつ tidak memakai に. Untuk menanyakan jam gunakan 何時に寝ますか.'
                }
            ],
            contrast: {
                title: 'Kapan dan pukul berapa',
                left: {
                    ja: 'いつ行[い]きますか。',
                    translation: 'Kapan Anda pergi?',
                    note: 'Waktunya dapat berupa hari atau tanggal.'
                },
                right: {
                    ja: '何時[なんじ]に行[い]きますか。',
                    translation: 'Anda pergi pukul berapa?',
                    note: 'Meminta jam secara khusus.'
                },
                takeaway: 'Pilih tingkat ketepatan pertanyaan yang diperlukan, lalu beri jawaban dengan satuan yang sesuai.'
            },
            summary: [
                'いつ menanyakan waktu umum; 何時 menanyakan jam.',
                'Gunakan いつVますか dan 何時にVますか.',
                'Jangan menjawab pertanyaan jam hanya dengan lokasi atau lama waktu.'
            ],
            production: {
                prompt: 'Tanyakan pukul berapa teman tidur.',
                sample: '何時[なんじ]に寝[ね]ますか。',
                translation: 'Anda tidur pukul berapa?',
                note: 'に mengikuti 何時; か membuat kalimat menjadi pertanyaan.'
            }
        },
        questionFeedback: [
            [
                '何時に寝ますか secara khusus menanyakan jam tidur.',
                'だれ menanyakan siapa, bukan pukul berapa tidur.',
                'どこ menanyakan tempat; pertanyaan jam memerlukan 何時.',
                '何人 menghitung orang, bukan jam kegiatan.'
            ],
            [
                'どれ berarti yang mana untuk pilihan benda; いつ menanyakan waktu.',
                'だれ meminta identitas orang, sedangkan kalimat ini bertanya kapan libur.',
                'いつ休みますか berarti kapan Anda libur, tanpa membatasi jawaban pada jam.',
                'どこ menanyakan lokasi; kalimat menggunakan いつ untuk waktu.'
            ],
            [
                '家です memberi lokasi rumah, bukan jam bangun yang diminta.',
                '日曜日です memberi hari Minggu; pertanyaannya 何時, bukan いつ secara umum.',
                '一時間 menyatakan lama satu jam, bukan pukul berapa bangun.',
                '六時に起きます memberikan titik jam enam yang langsung menjawab 何時に.'
            ]
        ]
    },
    G026: {
        teaching: {
            goal: 'Menunjukkan arah perjalanan dengan partikel へ.',
            situation: 'Anda menjelaskan akan pergi ke kota atau pulang ke rumah.',
            meaning: 'へ setelah tempat menyatakan arah menuju tempat itu dengan kata kerja gerak seperti 行きます、来ます、帰ります. Sebagai partikel, へ dibaca え. Fokusnya arah gerakan; dalam banyak kalimat tujuan dasar, に juga dapat dipakai.',
            meaningSpotlight: {
                heading: 'Menunjukkan arah tujuan dengan へ pada kata kerja perpindahan',
                interpretation: "Kalimat tersebut menyatakan bahwa pembicara akan pergi menuju stasiun besok. 駅へ menunjukkan arah gerakan ke stasiun, sedangkan 明日 memberi keterangan waktu. Partikel へ di sini dibaca え."
            },
            formation: {
                steps: [
                    {
                        from: '町[まち]／行[い]きます',
                        to: '町[まち]へ行[い]きます。',
                        note: 'Tambahkan へ sesudah tempat yang dituju, lalu kata kerja pergi.'
                    }
                ],
                rows: [
                    {
                        base: '学校[がっこう]',
                        formed: '学校[がっこう]へ行[い]きます。',
                        note: 'Arah pergi ke sekolah.'
                    },
                    {
                        base: '家[いえ]',
                        formed: '家[いえ]へ帰[かえ]ります。',
                        note: 'Arah pulang ke rumah.'
                    }
                ],
                note: 'Ejaan partikelnya へ, bukan え. Jangan memakai へ untuk tempat melakukan kegiatan biasa seperti 勉強します.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Rencana perjalanan pagi.',
                    ja: '明日[あした]、駅[えき]へ行[い]きます。',
                    translation: 'Besok saya pergi menuju stasiun.',
                    note: '駅へ menyatakan arah perjalanan.'
                },
                {
                    kind: 'dialogue',
                    context: 'Menanyakan arah kepulangan teman.',
                    ja: 'A：どこへ帰[かえ]りますか。\nB：家[いえ]へ帰[かえ]ります。',
                    translation: 'A: Anda pulang ke mana?\nB: Saya pulang ke rumah.',
                    note: 'どこへ diganti dengan 家へ dalam jawaban.'
                },
                {
                    kind: 'reading',
                    context: 'Pesan rencana hari ini.',
                    ja: '今日[きょう]は学校[がっこう]へ行[い]きます。午後[ごご]、図書館[としょかん]へ行[い]きます。五時[ごじ]に家[いえ]へ帰[かえ]ります。',
                    translation: 'Hari ini saya pergi ke sekolah. Siang hari saya pergi ke perpustakaan. Pukul lima saya pulang ke rumah.',
                    note: 'Setiap tempat berpartikel へ menunjukkan arah gerak; 五時に berbeda karena menandai waktu.'
                }
            ],
            usage: {
                when: 'Gunakan saat menyatakan ke mana pergi, datang, atau pulang.',
                nuance: 'へ dan に sering sama-sama mungkin untuk tujuan dasar. Pelajaran ini melatih arah dengan へ, tanpa menyatakan bahwa pilihan に selalu salah.'
            },
            mistakes: [
                {
                    wrong: '学校[がっこう]え行[い]きます。',
                    right: '学校[がっこう]へ行[い]きます。',
                    reason: 'Bunyi partikel arah adalah え tetapi penulisannya tetap へ.'
                }
            ],
            contrast: {
                title: 'Arah gerak dan lokasi kegiatan',
                left: {
                    ja: '学校[がっこう]へ行[い]きます。',
                    translation: 'Saya pergi menuju sekolah.',
                    note: 'へ menunjukkan arah gerakan.'
                },
                right: {
                    ja: '学校[がっこう]で勉強[べんきょう]します。',
                    translation: 'Saya belajar di sekolah.',
                    note: 'で menunjukkan tempat kegiatan belajar.'
                },
                takeaway: 'Tujuan perjalanan dan tempat melakukan kegiatan memiliki fungsi berbeda.'
            },
            summary: [
                'へ menunjukkan arah gerak menuju suatu tempat.',
                'Letakkan tempatへ sebelum 行きます、来ます、帰ります.',
                'Partikel ditulis へ dan dibaca え; に juga dapat menandai tujuan dalam banyak konteks.'
            ],
            production: {
                prompt: 'Tuliskan bahwa besok Anda pergi menuju sekolah memakai へ.',
                sample: '明日[あした]、学校[がっこう]へ行[い]きます。',
                translation: 'Besok saya pergi menuju sekolah.',
                note: 'へ diletakkan setelah nama tempat; 明日 biasanya tanpa に.'
            }
        },
        questionFeedback: [
            [
                'を mempunyai penggunaan lain dengan gerak, tetapi tidak menandai arah menuju kota dalam pola yang diminta.',
                'で dapat menunjukkan tempat kegiatan atau kendaraan, bukan arah menuju 町.',
                'へ adalah partikel arah yang diminta; 町へ行きます berarti pergi menuju kota.',
                'の menghubungkan kata benda dan tidak menghubungkan tujuan dengan 行きます.'
            ],
            [
                'から akan menunjukkan asal dari rumah; へ menunjukkan arah menuju rumah.',
                'Bekerja di rumah memakai 家で働きます; kalimat ini memakai 帰ります untuk pulang.',
                'Kepemilikan rumah tidak dinyatakan; kalimat membahas arah pulang.',
                '家へ帰ります berarti pulang menuju rumah, sesuai arah yang ditandai へ.'
            ],
            [
                '家から berarti dari rumah, sehingga rumah menjadi asal, bukan arah pulang.',
                '家へ帰ります tepat menyatakan pulang menuju rumah dengan partikel arah へ.',
                '家で menunjukkan lokasi kegiatan; bukan penanda arah pulang yang diminta.',
                '家の memerlukan kata benda lanjutan dan tidak menandai arah 帰ります.'
            ]
        ]
    },
    G027: {
        teaching: {
            goal: 'Menandai tempat tujuan dengan に pada kata kerja gerak.',
            situation: 'Anda menjelaskan tujuan pergi ke bank atau datang ke sekolah.',
            meaning: 'に setelah tempat dapat menunjukkan tujuan gerakan dengan 行きます dan 来ます. Dalam 九時に駅に行きます, に pertama memberi waktu dan に kedua memberi tujuan; bentuk partikelnya sama tetapi fungsi berbeda.',
            meaningSpotlight: {
                heading: 'Menandai tujuan perpindahan dengan に',
                interpretation: "Dalam kalimat tersebut, ada dua に dengan fungsi berbeda. 九時に menandai waktu keberangkatan, sedangkan 銀行に menandai bank sebagai tujuan gerakan 行きます."
            },
            formation: {
                steps: [
                    {
                        from: '銀行[ぎんこう]／行[い]きます',
                        to: '銀行[ぎんこう]に行[い]きます。',
                        note: 'Letakkan に setelah bank sebagai tujuan pergi.'
                    }
                ],
                rows: [
                    {
                        base: '駅[えき]',
                        formed: '駅[えき]に行[い]きます。',
                        note: 'Stasiun menjadi tujuan perjalanan.'
                    },
                    {
                        base: '学校[がっこう]',
                        formed: '学校[がっこう]に来[き]ます。',
                        note: 'Sekolah menjadi tujuan kedatangan dari sudut pembicara.'
                    }
                ],
                note: '行きます berarti pergi; 来ます berarti datang menuju lokasi pembicara atau sudut pandang yang diambil. に tidak selalu berarti “ke”; periksa unsur sebelumnya dan kata kerjanya.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Rencana kunjungan pagi.',
                    ja: '九時[くじ]に銀行[ぎんこう]に行[い]きます。',
                    translation: 'Pukul sembilan saya pergi ke bank.',
                    note: '九時に memberi jam, 銀行に memberi tujuan.'
                },
                {
                    kind: 'dialogue',
                    context: 'Pembicara berada di sekolah dan menanyakan kedatangan ibu.',
                    ja: 'A：お母[かあ]さんは学校[がっこう]に来[き]ますか。\nB：はい、三時[さんじ]に来[き]ます。',
                    translation: 'A: Apakah ibu Anda datang ke sekolah?\nB: Ya, beliau datang pukul tiga.',
                    note: '学校に menjadi tujuan; jawaban tidak perlu mengulang tujuan yang sudah jelas.'
                },
                {
                    kind: 'reading',
                    context: 'Pesan rencana berbelanja.',
                    ja: '明日[あした]、店[みせ]に行[い]きます。店[みせ]でパンを買[か]います。それから、家[いえ]に帰[かえ]ります。',
                    translation: 'Besok saya pergi ke toko. Di toko saya membeli roti. Setelah itu saya pulang ke rumah.',
                    note: '店に adalah tujuan pergi; 店で adalah lokasi membeli. 家に memberi tujuan pulang.'
                }
            ],
            usage: {
                when: 'Gunakan ketika menyebut lokasi yang menjadi tujuan pergi atau datang.',
                nuance: 'Pada tujuan dasar, に sering dapat diganti へ. Namun fungsi に untuk jam atau penerima tidak otomatis dapat diganti dengan へ.'
            },
            mistakes: [
                {
                    wrong: '銀行[ぎんこう]で行[い]きます。',
                    right: '銀行[ぎんこう]に行[い]きます。',
                    reason: 'Bank adalah tujuan pergi, bukan lokasi melakukan kegiatan 行きます dalam pola ini.'
                }
            ],
            contrast: {
                title: 'Tujuan dan asal kedatangan',
                left: {
                    ja: '学校[がっこう]に来[き]ます。',
                    translation: 'Ia datang ke sekolah.',
                    note: 'に menandai tujuan kedatangan.'
                },
                right: {
                    ja: '学校[がっこう]から来[き]ます。',
                    translation: 'Ia datang dari sekolah.',
                    note: 'から menandai asal kedatangan.'
                },
                takeaway: 'Nama tempat sama, tetapi partikel menentukan apakah itu asal atau tujuan.'
            },
            summary: [
                'Tempatに dengan kata kerja gerak menyatakan tujuan.',
                'Susun tujuanに行きます atau tujuanに来ます.',
                'Bedakan に untuk tujuan dari に untuk waktu melalui kata sebelumnya.'
            ],
            production: {
                prompt: 'Tuliskan bahwa Anda pergi ke stasiun pukul delapan.',
                sample: '八時[はちじ]に駅[えき]に行[い]きます。',
                translation: 'Saya pergi ke stasiun pukul delapan.',
                note: 'Dua に tidak berlebihan: satu menandai jam, satu menandai tujuan.'
            }
        },
        questionFeedback: [
            [
                '銀行に menunjukkan bank sebagai tujuan pergi, sesuai pola に yang diminta.',
                'で tidak menandai bank sebagai tujuan 行きます; gunakan に.',
                'を bukan penanda tujuan bank dalam susunan ini.',
                'の menghubungkan kata benda dan tidak membentuk tujuan sebelum 行きます.'
            ],
            [
                '九時に memberi waktu pukul sembilan, bukan tempat tujuan.',
                '家 tidak disebut dalam kalimat; tujuan yang ada adalah 駅.',
                '駅に menyebut stasiun sebagai tujuan; 九時に menyebut waktu pergi.',
                '九時 berarti pukul sembilan, bukan jumlah sembilan tempat.'
            ],
            [
                '学校で勉強します menyatakan ibu belajar di sekolah, bukan datang ke sekolah.',
                '学校から来ます berarti datang dari sekolah, sehingga sekolah adalah asal.',
                '学校に本があります menyatakan keberadaan buku dan tidak menyatakan ibu datang.',
                '学校に来ます menyatakan ibu datang ke sekolah sebagai tujuan yang diminta.'
            ]
        ]
    },
    G028: {
        teaching: {
            goal: 'Menyebut kendaraan yang digunakan dalam perjalanan.',
            situation: 'Teman menanyakan apakah Anda ke sekolah naik bus atau kereta.',
            meaning: 'Kendaraan + で menunjukkan sarana perjalanan. バスで学校に行きます berarti naik bus ke sekolah: bus adalah sarana, sekolah adalah tujuan. Untuk berjalan kaki, bentuk lazimnya 歩いて, bukan 歩いてで.',
            meaningSpotlight: {
                heading: 'Mengungkapkan alat transportasi dengan で',
                interpretation: "Pada kalimat tersebut, バスで menunjukkan bus sebagai sarana perjalanan. 学校に menunjukkan sekolah sebagai tujuan perjalanan. Jadi, で menjawab “naik apa”, bukan “ke mana”."
            },
            formation: {
                steps: [
                    {
                        from: 'バス／学校[がっこう]に行[い]きます',
                        to: 'バスで学校[がっこう]に行[い]きます。',
                        note: 'Tambahkan で setelah kendaraan, sebelum tujuan dan kata kerja gerak.'
                    }
                ],
                rows: [
                    {
                        base: '電車[でんしゃ]',
                        formed: '電車[でんしゃ]で帰[かえ]ります。',
                        note: 'Kereta menjadi sarana pulang.'
                    },
                    {
                        base: '自転車[じてんしゃ]',
                        formed: '自転車[じてんしゃ]で行[い]きます。',
                        note: 'Sepeda juga menerima で sebagai sarana.'
                    }
                ],
                note: 'で dapat mengikuti kendaraan yang dikendarai atau dinaiki. Untuk “naik bus” sebagai tindakan menaiki kendaraan, バスに乗ります adalah pola lain; jangan mencampurnya dengan バスで行きます.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Perjalanan sekolah.',
                    ja: 'バスで学校[がっこう]に行[い]きます。',
                    translation: 'Saya pergi ke sekolah naik bus.',
                    note: 'バスで menjawab bagaimana cara pergi.'
                },
                {
                    kind: 'dialogue',
                    context: 'Membandingkan perjalanan pulang.',
                    ja: 'A：電車[でんしゃ]で帰[かえ]りますか。\nB：いいえ、自転車[じてんしゃ]で帰[かえ]ります。',
                    translation: 'A: Anda pulang naik kereta?\nB: Tidak, saya pulang naik sepeda.',
                    note: 'Kendaraan berubah tetapi penanda sarana で tetap.'
                },
                {
                    kind: 'reading',
                    context: 'Catatan perjalanan kunjungan.',
                    ja: '明日[あした]、母[はは]と病院[びょういん]に行[い]きます。タクシーで行[い]きます。帰[かえ]りはバスで帰[かえ]ります。',
                    translation: 'Besok saya pergi ke rumah sakit bersama ibu. Kami pergi naik taksi. Saat pulang kami naik bus.',
                    note: '母と menyebut teman, 病院に tujuan, dan タクシーで serta バスで sarana.'
                }
            ],
            usage: {
                when: 'Gunakan dengan kendaraan dan kata kerja gerak untuk menjelaskan cara bepergian.',
                nuance: 'で di sini bukan tempat kegiatan. Konteks kendaraan + gerak memberi makna sarana; nama tempat + kegiatan biasanya memberi makna lokasi.'
            },
            mistakes: [
                {
                    wrong: '電車[でんしゃ]に帰[かえ]ります。',
                    right: '電車[でんしゃ]で帰[かえ]ります。',
                    reason: 'Kereta adalah sarana pulang, bukan tujuan kepulangan. Gunakan で dengan 帰ります.'
                }
            ],
            contrast: {
                title: 'Kendaraan dan tujuan',
                left: {
                    ja: 'バスで行[い]きます。',
                    translation: 'Saya pergi naik bus.',
                    note: 'で menunjukkan sarana.'
                },
                right: {
                    ja: '学校[がっこう]に行[い]きます。',
                    translation: 'Saya pergi ke sekolah.',
                    note: 'に menunjukkan tempat tujuan.'
                },
                takeaway: 'Sarana dan tujuan dapat disebut bersama: バスで学校に行きます.'
            },
            summary: [
                'Kendaraanで menunjukkan sarana perjalanan.',
                'Susun kendaraanで + tujuanに + kata kerja gerak.',
                'Untuk berjalan kaki gunakan 歩いて; jangan menambahkan で sesudahnya.'
            ],
            production: {
                prompt: 'Tuliskan bahwa Anda ke stasiun naik sepeda.',
                sample: '自転車[じてんしゃ]で駅[えき]に行[い]きます。',
                translation: 'Saya pergi ke stasiun naik sepeda.',
                note: 'Sepeda memakai で sebagai sarana dan stasiun memakai に sebagai tujuan.'
            }
        },
        questionFeedback: [
            [
                'バスに dengan 行きます akan memperlakukan bus sebagai tujuan, bukan kendaraan yang digunakan.',
                'を tidak menandai bus sebagai sarana perjalanan dalam pola ini.',
                'から berarti dari bus, bukan pergi menggunakan bus.',
                'バスで menyatakan bus sebagai sarana pergi ke sekolah.'
            ],
            [
                'Berjalan kaki dinyatakan 歩いて; kalimat menyebut タクシーで.',
                'タクシーで berarti menggunakan taksi untuk pergi ke rumah sakit.',
                'Bus adalah バス, sedangkan kendaraan dalam kalimat タクシー.',
                'Sepeda adalah 自転車; kalimat ini secara khusus menyebut taksi.'
            ],
            [
                'に tidak menandai kereta sebagai sarana untuk 帰ります; gunakan で.',
                'を tidak menunjukkan kendaraan yang dipakai untuk pulang dalam pola ini.',
                '電車で帰ります tepat berarti pulang naik kereta.',
                'の menghubungkan kata benda; tidak menjadi penanda sarana sebelum 帰ります.'
            ]
        ]
    },
    G029: {
        teaching: {
            goal: 'Menyebut orang yang menemani suatu kegiatan.',
            situation: 'Anda menceritakan pergi ke kota bersama Ani.',
            meaning: 'Orang + と menandai teman melakukan kegiatan. いっしょに dapat ditambahkan untuk menegaskan “bersama”, tetapi と saja sudah cukup pada pola ini. Kendaraan atau tempat tidak menjadi teman kegiatan hanya karena dekat dalam kalimat.',
            meaningSpotlight: {
                heading: 'Menyatakan teman melakukan kegiatan dengan と',
                interpretation: "Dalam kalimat tersebut, 姉と menunjukkan kakak perempuan sebagai orang yang menemani perjalanan. 学校に adalah tujuan yang dituju. と di sini bermakna “bersama”, bukan sekadar menggabungkan dua kata benda dalam daftar."
            },
            formation: {
                steps: [
                    {
                        from: 'アニさん／行[い]きます',
                        to: 'アニさんと行[い]きます。',
                        note: 'Letakkan と setelah orang yang menjadi teman pergi.'
                    }
                ],
                rows: [
                    {
                        base: '母[はは]',
                        formed: '母[はは]といっしょに行[い]きます。',
                        note: 'いっしょに memperjelas kebersamaan.'
                    },
                    {
                        base: '姉[あね]',
                        formed: '姉[あね]と学校[がっこう]に行[い]きます。',
                        note: 'Teman dan tujuan dapat disebut dalam satu kalimat.'
                    }
                ],
                note: 'Dalam pola teman ini gunakan orangと, bukan orangで. と juga digunakan untuk daftar kata benda; predikat dan konteks membantu membedakan fungsinya.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Perjalanan ke sekolah.',
                    ja: '姉[あね]と学校[がっこう]に行[い]きます。',
                    translation: 'Saya pergi ke sekolah bersama kakak perempuan saya.',
                    note: '姉と menyebut teman perjalanan, bukan tujuan.'
                },
                {
                    kind: 'dialogue',
                    context: 'Menanyakan teman makan.',
                    ja: 'A：だれと食[た]べますか。\nB：アニさんと食[た]べます。',
                    translation: 'A: Anda makan bersama siapa?\nB: Saya makan bersama Ani.',
                    note: 'だれと dan アニさんと memiliki peran yang sama sebagai teman kegiatan.'
                },
                {
                    kind: 'reading',
                    context: 'Rencana hari Minggu.',
                    ja: '日曜日[にちようび]に母[はは]と町[まち]に行[い]きます。バスで行[い]きます。母[はは]といっしょに買[か]い物[もの]をします。',
                    translation: 'Hari Minggu saya pergi ke kota bersama ibu. Kami pergi naik bus. Saya berbelanja bersama ibu.',
                    note: '母と menyatakan teman, sedangkan バスで menyatakan sarana.'
                }
            ],
            usage: {
                when: 'Gunakan untuk orang yang bersama pembicara atau pelaku melakukan kegiatan.',
                nuance: 'いっしょに tidak wajib diulang jika と sudah menjelaskan teman. Untuk sendirian ada ungkapan 一人で, bukan 一人と.'
            },
            mistakes: [
                {
                    wrong: '母[はは]のいっしょに行[い]きます。',
                    right: '母[はは]といっしょに行[い]きます。',
                    reason: 'Teman kegiatan ditandai と. の tidak menghubungkan orang dengan いっしょに dalam pola ini.'
                }
            ],
            contrast: {
                title: 'Teman dan kendaraan',
                left: {
                    ja: '母[はは]と行[い]きます。',
                    translation: 'Saya pergi bersama ibu.',
                    note: 'Ibu menemani kegiatan.'
                },
                right: {
                    ja: 'バスで行[い]きます。',
                    translation: 'Saya pergi naik bus.',
                    note: 'Bus adalah sarana, bukan teman.'
                },
                takeaway: 'と menjawab bersama siapa; で menjawab menggunakan apa.'
            },
            summary: [
                'Orangと menunjukkan teman melakukan kegiatan.',
                'Tambahkan いっしょに bila ingin menegaskan kebersamaan.',
                'Pisahkan temanと dari kendaraanで dan tujuanに.'
            ],
            production: {
                prompt: 'Tuliskan bahwa Anda pulang bersama Ani.',
                sample: 'アニさんといっしょに帰[かえ]ります。',
                translation: 'Saya pulang bersama Ani.',
                note: 'Boleh juga アニさんと帰ります; いっしょに memperjelas kebersamaan.'
            }
        },
        questionFeedback: [
            [
                '姉と menandai kakak perempuan sebagai teman pergi ke sekolah.',
                'で tidak menandai kakak sebagai teman kegiatan dalam pola ini.',
                'を akan menjadikan kakak objek, padahal ia menemani perjalanan.',
                'の menghubungkan kata benda dan tidak menandai teman sebelum 学校に行きます.'
            ],
            [
                'Kalimat menyebut アニさんと, bukan sopir bus sebagai teman; バスで adalah kendaraan.',
                '町に adalah tujuan kota, bukan orang yang menemani.',
                'Teman disebut secara jelas melalui アニさんと, jadi bukan sendirian.',
                'アニさんと menyatakan Ani sebagai teman perjalanan; バスで memberi kendaraan.'
            ],
            [
                'の tidak menghubungkan 母 dengan いっしょに untuk makna bersama.',
                '母といっしょに tepat berarti bersama ibu.',
                'を bukan penanda teman kegiatan; gunakan 母と.',
                'で bukan penanda teman orang dalam bentuk yang dilatih; gunakan といっしょに.'
            ]
        ]
    },
    G030: {
        teaching: {
            goal: 'Menyatakan tempat asal atau titik berangkat perjalanan.',
            situation: 'Anda menjelaskan dari mana datang dan dari mana bus berangkat.',
            meaning: 'Tempat + から menandai asal gerakan. 日本から来ました berarti datang dari Jepang. Jangan tertukar dengan に atau へ yang umumnya menunjuk tujuan dalam kalimat gerak.',
            meaningSpotlight: {
                heading: 'Menyebut tempat asal atau titik berangkat dengan から',
                interpretation: "Kalimat tersebut menggambarkan perpindahan dari rumah ke sekolah. 家から menunjukkan tempat asal perjalanan, sedangkan 学校に menunjukkan tujuan. から tidak menunjukkan tujuan akhirnya."
            },
            formation: {
                steps: [
                    {
                        from: '家[いえ]／駅[えき]に行[い]きます',
                        to: '家[いえ]から駅[えき]に行[い]きます。',
                        note: 'Tambahkan から setelah tempat asal; tujuan 駅に tetap terpisah.'
                    }
                ],
                rows: [
                    {
                        base: '日本[にほん]',
                        formed: '日本[にほん]から来[き]ました。',
                        note: 'Jepang adalah asal kedatangan.'
                    },
                    {
                        base: '駅[えき]',
                        formed: '駅[えき]から出発[しゅっぱつ]します。',
                        note: 'Stasiun adalah titik berangkat.'
                    }
                ],
                note: 'から memiliki fungsi awal waktu dan asal tempat. Kata sebelum から memberi petunjuk: 八時 adalah waktu, 家 adalah tempat.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Menjelaskan rute pagi.',
                    ja: '家[いえ]から学校[がっこう]に行[い]きます。',
                    translation: 'Saya pergi dari rumah ke sekolah.',
                    note: '家から memberi asal, 学校に memberi tujuan.'
                },
                {
                    kind: 'dialogue',
                    context: 'Menanyakan asal kedatangan pengunjung.',
                    ja: 'A：どこから来[き]ましたか。\nB：インドネシアから来[き]ました。',
                    translation: 'A: Anda datang dari mana?\nB: Saya datang dari Indonesia.',
                    note: 'どこから menanyakan asal dan dijawab dengan tempatから.'
                },
                {
                    kind: 'reading',
                    context: 'Pesan rencana perjalanan bus.',
                    ja: 'バスは駅[えき]から出発[しゅっぱつ]します。九時[くじ]に出発[しゅっぱつ]します。学校[がっこう]まで行[い]きます。',
                    translation: 'Bus berangkat dari stasiun. Bus berangkat pukul sembilan. Bus pergi sampai sekolah.',
                    note: '駅から adalah titik asal, 九時に jam berangkat, dan 学校まで batas akhir rute.'
                }
            ],
            usage: {
                when: 'Gunakan ketika asal perjalanan perlu disebut, baik dalam rute maupun perkenalan asal kedatangan.',
                nuance: '日本から来ました menyatakan asal kedatangan; tidak dengan sendirinya menyatakan kewarganegaraan. Orang dari Jepang belum tentu warga Jepang.'
            },
            mistakes: [
                {
                    wrong: '日本[にほん]に来[き]ました。',
                    right: '日本[にほん]から来[き]ました。',
                    reason: 'Jika maksudnya “datang dari Jepang”, に mengubah Jepang menjadi tujuan. Gunakan から untuk asal.'
                }
            ],
            contrast: {
                title: 'Dari dan ke',
                left: {
                    ja: '学校[がっこう]から来[き]ました。',
                    translation: 'Saya datang dari sekolah.',
                    note: 'Sekolah adalah asal.'
                },
                right: {
                    ja: '学校[がっこう]に来[き]ました。',
                    translation: 'Saya datang ke sekolah.',
                    note: 'Sekolah adalah tujuan kedatangan.'
                },
                takeaway: 'Kedua kalimat benar, tetapi partikel mengubah peran sekolah dalam perjalanan.'
            },
            summary: [
                'Tempatから menandai asal gerak.',
                'Susun asalから + tujuanに + kata kerja gerak.',
                'Asal kedatangan tidak otomatis sama dengan kebangsaan.'
            ],
            production: {
                prompt: 'Tuliskan bahwa bus berangkat dari sekolah.',
                sample: 'バスは学校[がっこう]から出発[しゅっぱつ]します。',
                translation: 'Bus berangkat dari sekolah.',
                note: 'から menandai sekolah sebagai titik awal perjalanan bus.'
            }
        },
        questionFeedback: [
            [
                'まで akan menjadikan rumah batas akhir, padahal soal meminta asal.',
                'に menjadikan rumah tujuan atau lokasi, bukan asal perjalanan yang diminta.',
                '家から menandai rumah sebagai tempat asal sebelum pergi ke stasiun.',
                'を tidak menjadi penanda asal rumah dalam pola ini.'
            ],
            [
                '学校 tidak disebut; tempat asal dalam kalimat adalah 日本.',
                '日本から berarti dari Jepang dan 来ました berarti datang pada waktu lampau.',
                'に atau へ akan menunjukkan tujuan; から pada kalimat menunjukkan dari Jepang.',
                'Tidak ada 駅 pada kalimat, dan から menyatakan asal, bukan tujuan stasiun.'
            ],
            [
                '駅まで行きます menjadikan stasiun batas akhir, bukan tempat bus berangkat.',
                '駅に来ます menyatakan bus datang ke stasiun, bukan berangkat dari sana.',
                '駅で止まります menyatakan berhenti di stasiun, bukan asal keberangkatan.',
                '駅から出発します secara tepat menyatakan bus berangkat dari stasiun.'
            ]
        ]
    },
    G031: {
        teaching: {
            goal: 'Menandai tempat yang menjadi batas akhir perjalanan.',
            situation: 'Anda menyebut seberapa jauh berjalan sebelum berganti kendaraan.',
            meaning: 'Tempat + まで berarti “sampai tempat itu”. Dengan kata kerja gerak, tempat tersebut menjadi batas perjalanan yang dibahas. Titik awal dapat disebut dengan から atau dihilangkan bila sudah jelas.',
            meaningSpotlight: {
                heading: 'Menyatakan tujuan akhir jarak dengan まで',
                interpretation: '駅まで menunjukkan sampai mana perjalanan berjalan kaki dilakukan.'
            },
            formation: {
                steps: [
                    {
                        from: '駅[えき]／歩[ある]きます',
                        to: '駅[えき]まで歩[ある]きます。',
                        note: 'Tambahkan まで setelah stasiun sebagai batas akhir berjalan.'
                    }
                ],
                rows: [
                    {
                        base: '公園[こうえん]',
                        formed: '家[いえ]から公園[こうえん]まで走[はし]ります。',
                        note: 'Rumah awal rute dan taman batas akhir lari.'
                    },
                    {
                        base: '家[いえ]',
                        formed: '家[いえ]まで行[い]きます。',
                        note: 'Rumah sebagai batas perjalanan.'
                    }
                ],
                note: 'まで tidak menunjukkan dari mana berangkat. Jika informasi asal diperlukan, sebutkan asalから sebelum batas akhirまで.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Rencana berjalan kaki.',
                    ja: '駅[えき]まで歩[ある]きます。',
                    translation: 'Saya berjalan sampai stasiun.',
                    note: 'Batas perjalanan berjalan adalah stasiun; kelanjutan rute tidak dijelaskan.'
                },
                {
                    kind: 'dialogue',
                    context: 'Menanyakan batas rute bus.',
                    ja: 'A：このバスはどこまで行[い]きますか。\nB：学校[がっこう]まで行[い]きます。',
                    translation: 'A: Bus ini pergi sampai mana?\nB: Sampai sekolah.',
                    note: 'どこまで menanyakan batas akhir rute, bukan asal.'
                },
                {
                    kind: 'reading',
                    context: 'Catatan rute menuju kelas.',
                    ja: '家[いえ]から駅[えき]まで歩[ある]きます。駅[えき]から学校[がっこう]までバスで行[い]きます。',
                    translation: 'Saya berjalan dari rumah sampai stasiun. Dari stasiun sampai sekolah saya naik bus.',
                    note: 'Stasiun menjadi akhir tahap berjalan dan awal tahap naik bus.'
                }
            ],
            usage: {
                when: 'Gunakan saat batas perjalanan atau satu tahap rute perlu ditegaskan.',
                nuance: 'に dapat menyatakan tujuan, sedangkan まで menonjolkan batas “sejauh sampai”. Tidak perlu mengklaim bahwa rute lain setelahnya mustahil.'
            },
            mistakes: [
                {
                    wrong: '駅[えき]から歩[ある]きます。',
                    right: '駅[えき]まで歩[ある]きます。',
                    reason: 'Untuk maksud “berjalan sampai stasiun”, から salah arah karena menjadikan stasiun titik awal. Gunakan まで.'
                }
            ],
            contrast: {
                title: 'Batas tujuan dan titik asal',
                left: {
                    ja: '家[いえ]まで歩[ある]きます。',
                    translation: 'Saya berjalan sampai rumah.',
                    note: 'Rumah adalah batas akhir.'
                },
                right: {
                    ja: '家[いえ]から歩[ある]きます。',
                    translation: 'Saya berjalan dari rumah.',
                    note: 'Rumah adalah titik mulai.'
                },
                takeaway: 'まで menyatakan sampai tempat mana; から menyatakan dari tempat mana.'
            },
            summary: [
                'Tempatまで memberi batas akhir perjalanan.',
                'Susun asalから + akhirまで bila kedua batas diperlukan.',
                'まで dapat membatasi satu tahap rute sebelum sarana berubah.'
            ],
            production: {
                prompt: 'Tuliskan bahwa Anda berjalan dari rumah sampai taman.',
                sample: '家[いえ]から公園[こうえん]まで歩[ある]きます。',
                translation: 'Saya berjalan dari rumah sampai taman.',
                note: 'Rumah memakai から; taman sebagai batas akhir memakai まで.'
            }
        },
        questionFeedback: [
            [
                'から akan berarti berjalan dari stasiun, bukan sampai stasiun.',
                '駅まで menandai stasiun sebagai batas akhir berjalan.',
                'を mempunyai fungsi lain dengan kata kerja gerak, tetapi tidak memberi makna batas “sampai” yang diminta.',
                'の tidak menandai batas akhir perjalanan sebelum 歩きます.'
            ],
            [
                '家から menunjukkan rumah sebagai asal lari, bukan akhir.',
                'Stasiun tidak disebut; akhir lari ditandai 公園まで.',
                '公園まで menunjukkan taman sebagai batas akhir lari dari rumah.',
                '学校 tidak disebut; kalimat mengakhiri rute di 公園.'
            ],
            [
                '家まで berarti sampai rumah, sesuai batas akhir yang diminta.',
                '家から berarti dari rumah dan menjadikan rumah asal.',
                '家の menghubungkan rumah dengan kata benda lain, bukan batas akhir.',
                '家と tidak menyatakan sampai rumah; と tidak menandai batas perjalanan ini.'
            ]
        ]
    },
    G032: {
        teaching: {
            goal: 'Menanyakan cara atau sarana pergi ke suatu tempat.',
            situation: 'Anda perlu mengetahui cara teman mencapai stasiun.',
            meaning: 'どうやって + kata kerja bertanya “bagaimana caranya”. Dengan 行きます atau 帰ります, pertanyaan ini dapat dijawab memakai kendaraanで atau 歩いて. Tujuan dan waktu boleh sudah diketahui; yang belum diketahui adalah caranya.',
            meaningSpotlight: {
                heading: 'Menanyakan cara menuju suatu tempat dengan どうやって',
                interpretation: "Pada kalimat tersebut, tujuan perjalanan sudah disebut, yaitu 空港[くうこう] atau bandara. Yang belum diketahui adalah cara mencapainya; どうやって meminta penjelasan seperti naik kereta, bus, atau berjalan kaki."
            },
            formation: {
                steps: [
                    {
                        from: 'バスで駅[えき]に行[い]きます。',
                        to: 'どうやって駅[えき]に行[い]きますか。',
                        note: 'Ganti sarana バスで dengan どうやって dan tambahkan か.'
                    }
                ],
                rows: [
                    {
                        base: '空港[くうこう]に行[い]きます',
                        formed: 'どうやって空港[くうこう]に行[い]きますか。',
                        note: 'Meminta cara menuju bandara.'
                    },
                    {
                        base: '帰[かえ]ります',
                        formed: 'どうやって帰[かえ]りますか。',
                        note: 'Meminta cara pulang, bukan waktu pulang.'
                    }
                ],
                note: 'どうやって sudah merupakan ungkapan tanya cara; jangan menambahkan で setelahnya. Jawaban konkret dapat berupa バスで行きます atau 歩いて行きます.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Mencari informasi menuju bandara.',
                    ja: 'どうやって空港[くうこう]に行[い]きますか。',
                    translation: 'Bagaimana cara Anda pergi ke bandara?',
                    note: 'Pertanyaan meminta cara, sementara tujuan bandara sudah disebut.'
                },
                {
                    kind: 'dialogue',
                    context: 'Menanyakan perjalanan ke stasiun.',
                    ja: 'A：どうやって駅[えき]に行[い]きますか。\nB：バスで行[い]きます。',
                    translation: 'A: Bagaimana cara Anda pergi ke stasiun?\nB: Saya pergi naik bus.',
                    note: 'バスで langsung mengisi informasi sarana yang ditanyakan.'
                },
                {
                    kind: 'reading',
                    context: 'Pesan rencana kunjungan.',
                    ja: '明日[あした]、図書館[としょかん]に行[い]きます。私[わたし]は自転車[じてんしゃ]で行[い]きます。アニさんはどうやって行[い]きますか。',
                    translation: 'Besok kita pergi ke perpustakaan. Saya pergi naik sepeda. Ani, Anda pergi dengan cara apa?',
                    note: 'Waktu dan tujuan sudah ada; pertanyaan terakhir hanya mencari cara perjalanan Ani.'
                }
            ],
            usage: {
                when: 'Gunakan saat ingin mengetahui sarana atau langkah melakukan sesuatu; pelajaran ini membatasi konteks ke perjalanan.',
                nuance: 'Jawaban waktu seperti 九時に tidak cukup menjawab pertanyaan cara. Bila perlu, jawaban dapat menyebut lebih dari satu tahap rute.'
            },
            mistakes: [
                {
                    wrong: 'どうやってで行[い]きますか。',
                    right: 'どうやって行[い]きますか。',
                    reason: 'どうやって tidak menerima で tambahan. で dipakai setelah nama kendaraan dalam jawabannya.'
                }
            ],
            contrast: {
                title: 'Cara pergi dan waktu pergi',
                left: {
                    ja: 'どうやって行[い]きますか。',
                    translation: 'Bagaimana cara Anda pergi?',
                    note: 'Jawaban dapat berupa 電車で行きます.'
                },
                right: {
                    ja: 'いつ行[い]きますか。',
                    translation: 'Kapan Anda pergi?',
                    note: 'Jawaban dapat berupa 明日行きます.'
                },
                takeaway: 'Pilih kata tanya berdasarkan informasi yang belum diketahui: cara atau waktu.'
            },
            summary: [
                'どうやって menanyakan cara atau sarana.',
                'Susun どうやって + tujuanに + Vますか.',
                'Jawab dengan kendaraanで atau 歩いて, bukan hanya waktu atau tujuan.'
            ],
            production: {
                prompt: 'Tanyakan bagaimana cara teman pulang.',
                sample: 'どうやって帰[かえ]りますか。',
                translation: 'Bagaimana cara Anda pulang?',
                note: 'Tidak perlu menambahkan で sesudah どうやって.'
            }
        },
        questionFeedback: [
            [
                'いつ menanyakan kapan ke bandara, bukan sarana perjalanan.',
                'だれ menanyakan siapa; bukan cara menuju bandara.',
                'どこ menanyakan tempat, sedangkan tujuan bandara sudah diketahui.',
                'どうやって menanyakan cara atau sarana pergi ke bandara.'
            ],
            [
                'どうやって駅に行きますか menanyakan bagaimana cara pergi ke stasiun.',
                'Ke mana ditanyakan dengan どこに; 駅に dalam kalimat sudah memberi tujuan.',
                'Pukul berapa ditanyakan dengan 何時に, bukan どうやって.',
                'Kapan ditanyakan dengan いつ; pertanyaan ini berfokus pada cara.'
            ],
            [
                'いつ menanyakan waktu dan tidak langsung mengundang jawaban 自転車で.',
                '何時 menanyakan jam, sedangkan jawaban yang tersedia memberi kendaraan.',
                'どうやって帰りますか tepat meminta cara pulang yang dijawab 自転車で帰ります.',
                'どこから menanyakan asal perjalanan, bukan kendaraan untuk pulang.'
            ]
        ]
    },
    G033: {
        teaching: {
            goal: 'Mengidentifikasi siapa yang melakukan sesuatu dengan が.',
            situation: 'Seseorang bertanya siapa yang akan datang dan Anda menjawab nama orangnya.',
            meaning: 'が menandai subjek yang menjadi informasi yang dicari dalam pertanyaan seperti だれが来ますか. Jawaban 父が来ます mengisi bagian “siapa” dengan ayah. Fokus pelajaran ini adalah identifikasi subjek, bukan semua perbedaan は dan が.',
            meaningSpotlight: {
                heading: 'Memfokuskan subjek menggunakan が',
                interpretation: "Dalam kalimat tersebut, 父 adalah orang yang akan datang. が menandai ayah sebagai subjek yang menjadi informasi penting, misalnya ketika menjawab pertanyaan “Siapa yang datang?”. Kalimat ini bukan terutama memperkenalkan sebuah topik umum dengan は."
            },
            formation: {
                steps: [
                    {
                        from: 'だれ／来[き]ますか',
                        to: 'だれが来[き]ますか。',
                        note: 'Tambahkan が sesudah kata tanya orang yang menjadi subjek.'
                    }
                ],
                rows: [
                    {
                        base: '父[ちち]',
                        formed: '父[ちち]が来[き]ます。',
                        note: 'Mengisi orang yang akan datang.'
                    },
                    {
                        base: '姉[あね]',
                        formed: '姉[あね]が先生[せんせい]です。',
                        note: 'Mengidentifikasi kakak sebagai orang yang guru ketika itu yang ditanyakan.'
                    }
                ],
                note: 'は menetapkan topik, sedangkan が di sini mengidentifikasi subjek yang belum diketahui. Jangan menyimpulkan bahwa semua subjek selalu harus memakai が atau bahwa は selalu salah.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Memberi tahu siapa yang datang menggantikan ibu.',
                    ja: '父[ちち]が来[き]ます。',
                    translation: 'Ayah saya yang akan datang.',
                    note: '父が mengisi identitas orang yang datang sebagai informasi utama.'
                },
                {
                    kind: 'dialogue',
                    context: 'Mencari orang yang berprofesi guru di dalam keluarga.',
                    ja: 'A：だれが先生[せんせい]ですか。\nB：姉[あね]が先生[せんせい]です。',
                    translation: 'A: Siapa yang guru?\nB: Kakak perempuan saya yang guru.',
                    note: 'が dipertahankan ketika だれ diganti dengan orang yang menjawab pertanyaan.'
                },
                {
                    kind: 'reading',
                    context: 'Catatan jawaban untuk daftar tamu.',
                    ja: '明日[あした]はだれが来[き]ますか。アニさんが来[き]ます。リナさんは来[き]ません。',
                    translation: 'Besok siapa yang datang? Ani yang datang. Rina tidak datang.',
                    note: 'アニさんが mengidentifikasi tamu yang datang; kalimat berikut membahas Rina sebagai topik terpisah.'
                }
            ],
            usage: {
                when: 'Gunakan dalam pertanyaan dan jawaban yang mencari identitas subjek, terutama だれが.',
                nuance: 'Terjemahan “yang” membantu memperlihatkan fokus, tetapi が tidak selalu wajib diterjemahkan sebagai kata tersendiri.'
            },
            mistakes: [
                {
                    wrong: 'だれを来[き]ますか。',
                    right: 'だれが来[き]ますか。',
                    reason: '来ます tidak mengambil “siapa” sebagai objek. Orang yang datang merupakan subjek dan ditandai が dalam pertanyaan ini.'
                }
            ],
            contrast: {
                title: 'Identifikasi subjek dan pembahasan topik',
                left: {
                    ja: '父[ちち]が来[き]ます。',
                    translation: 'Ayah saya yang akan datang.',
                    note: 'Sesuai jawaban pertanyaan siapa yang datang.'
                },
                right: {
                    ja: '父[ちち]は来[き]ます。',
                    translation: 'Ayah saya akan datang.',
                    note: 'Ayah menjadi topik; dapat muncul dalam pembahasan atau perbandingan dengan orang lain.'
                },
                takeaway: 'Keduanya bisa gramatikal. が cocok untuk mengisi identitas yang sedang diminta, は untuk membahas topik.'
            },
            summary: [
                'が dapat memusatkan informasi pada identitas subjek.',
                'Tanyakan だれがVますか dan jawab orangがVます.',
                'Pilih partikel sesuai alur informasi; は dan が tidak selalu saling menggantikan tanpa perubahan nuansa.'
            ],
            production: {
                prompt: 'Jawab pertanyaan siapa yang datang: ibu Anda yang datang.',
                sample: '母[はは]が来[き]ます。',
                translation: 'Ibu saya yang akan datang.',
                note: '母 menggantikan だれ dan tetap diikuti が.'
            }
        },
        questionFeedback: [
            [
                'だれが menandai orang yang ditanyakan sebagai subjek 来ます.',
                'の menghubungkan kata benda, bukan subjek “siapa yang datang” pada pola ini.',
                'で dapat menunjukkan sarana/tempat, bukan orang yang datang.',
                'を menandai objek, tetapi 来ます tidak menjadikan orang yang datang sebagai objek.'
            ],
            [
                'Kalimat tidak memberi waktu; pertanyaan だれが meminta orang.',
                'Tidak ada lokasi pada jawaban; 父が mengidentifikasi subjek.',
                '父が来ます mengisi informasi siapa yang akan datang, yakni ayah.',
                'Kendaraan akan ditandai で; 父が adalah orang yang datang.'
            ],
            [
                '父に akan menandai ayah sebagai tujuan atau sasaran, bukan subjek datang.',
                '父を menjadikan ayah objek; orang yang datang adalah subjek が.',
                '父が来ます mengidentifikasi ayah sebagai orang yang ditanyakan oleh だれが.',
                '父で tidak menandai ayah sebagai pelaku 来ます dalam jawaban ini.'
            ]
        ]
    },
    G034: {
        teaching: {
            goal: 'Menyatakan ada orang atau hewan dengan います.',
            situation: 'Anda menjelaskan anggota keluarga atau hewan yang ada.',
            meaning: 'Orang/hewan + がいます menyatakan keberadaannya. Dalam percakapan tentang keluarga, 兄がいます lazim berarti “saya mempunyai kakak laki-laki”. Ini tidak sama dengan 兄です yang menyatakan identitas.',
            meaningSpotlight: {
                heading: 'Menyatakan keberadaan orang atau hewan dengan います',
                interpretation: "Pada kalimat tersebut, 妹 adalah adik perempuan dan います menyatakan keberadaan orang. Dalam pembicaraan tentang keluarga, kalimat ini lazim dipahami sebagai “Saya mempunyai adik perempuan”, bukan “Saya adalah adik perempuan”."
            },
            formation: {
                steps: [
                    {
                        from: '妹[いもうと]',
                        to: '妹[いもうと]がいます。',
                        note: 'Tambahkan が untuk orang yang ada dan います sebagai predikat keberadaan.'
                    }
                ],
                rows: [
                    {
                        base: '犬[いぬ]',
                        formed: '犬[いぬ]がいます。',
                        note: 'Hewan memakai います dalam pola dasar.'
                    },
                    {
                        base: '兄[あに]',
                        formed: '兄[あに]がいます。',
                        note: 'Dapat menyatakan mempunyai kakak dalam konteks keluarga.'
                    }
                ],
                note: 'Pembedaan dasar adalah orang/hewan memakai います dan benda atau tumbuhan memakai あります. Jangan memaknai “hidup” secara biologis saja karena pohon memakai あります.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Memperkenalkan keluarga.',
                    ja: '妹[いもうと]がいます。',
                    translation: 'Saya mempunyai adik perempuan.',
                    note: 'Konteks keluarga membuat keberadaan adik dipahami sebagai hubungan saudara pembicara.'
                },
                {
                    kind: 'dialogue',
                    context: 'Menanyakan hewan di rumah.',
                    ja: 'A：犬[いぬ]がいますか。\nB：はい、犬[いぬ]がいます。',
                    translation: 'A: Apakah Anda mempunyai anjing?\nB: Ya, saya mempunyai anjing.',
                    note: 'いますか menanyakan ada tidaknya hewan; jawabannya mempertahankan います.'
                },
                {
                    kind: 'reading',
                    context: 'Profil keluarga singkat.',
                    ja: '私[わたし]はアニです。兄[あに]と妹[いもうと]がいます。猫[ねこ]もいます。',
                    translation: 'Saya Ani. Saya mempunyai kakak laki-laki dan adik perempuan. Saya juga mempunyai kucing.',
                    note: 'と menggabungkan dua saudara, が menandai keberadaan mereka, dan も menambahkan kucing.'
                }
            ],
            usage: {
                when: 'Gunakan untuk keberadaan orang atau hewan, termasuk menyebut saudara atau hewan peliharaan.',
                nuance: 'います sendiri tidak menjelaskan tempatnya. Tambahkan lokasiに bila ingin menyatakan di mana orang atau hewan berada.'
            },
            mistakes: [
                {
                    wrong: '犬[いぬ]があります。',
                    right: '犬[いぬ]がいます。',
                    reason: 'Untuk anjing hidup dalam konteks biasa, predikat keberadaannya います, bukan あります.'
                }
            ],
            contrast: {
                title: 'Ada kakak dan identitas kakak',
                left: {
                    ja: '兄[あに]がいます。',
                    translation: 'Saya mempunyai kakak laki-laki.',
                    note: 'Menyatakan keberadaan anggota keluarga.'
                },
                right: {
                    ja: '兄[あに]です。',
                    translation: 'Beliau kakak laki-laki saya.',
                    note: 'Mengidentifikasi seseorang yang sedang dibicarakan.'
                },
                takeaway: 'います menyatakan ada; です mengidentifikasi siapa orang itu.'
            },
            summary: [
                'います menyatakan keberadaan orang atau hewan.',
                'Susun orang/hewan + がいます.',
                'Dalam konteks keluarga, saudaraがいます berarti mempunyai saudara itu.'
            ],
            production: {
                prompt: 'Tuliskan bahwa Anda mempunyai kakak perempuan.',
                sample: '姉[あね]がいます。',
                translation: 'Saya mempunyai kakak perempuan.',
                note: 'Gunakan がいます, bukan 姉です yang akan menjadi jawaban identitas.'
            }
        },
        questionFeedback: [
            [
                'あります dipakai untuk benda dan tumbuhan pada pembedaan dasar; adik perempuan memakai います.',
                '妹がいます menyatakan ada adik perempuan atau mempunyai adik perempuan menurut konteks.',
                'ですか menanyakan identitas, bukan melengkapi predikat keberadaan 妹が.',
                'します menyatakan melakukan, bukan keberadaan adik.'
            ],
            [
                '兄です dapat mengidentifikasi kakak; 兄がいます menyatakan adanya kakak.',
                'Tidak ada 読みます; kalimat hanya menyatakan keberadaan saudara.',
                'Kalimat positif います; tidak ada akan berbentuk いません.',
                'Dalam konteks keluarga, 兄がいます berarti pembicara mempunyai kakak laki-laki.'
            ],
            [
                'はい、兄がいます membenarkan bahwa pembicara mempunyai kakak laki-laki.',
                '兄です mengidentifikasi seseorang sebagai kakak, bukan menjawab ada tidaknya saudara.',
                '兄 adalah orang sehingga keberadaannya memakai います, bukan あります.',
                'を tidak menandai orang yang keberadaannya dinyatakan; gunakan 兄がいます.'
            ]
        ]
    },
    G035: {
        teaching: {
            goal: 'Menyatakan ada benda atau hal yang tersedia dengan あります.',
            situation: 'Anda menyebut barang di ruangan atau waktu yang tersedia.',
            meaning: 'Benda + があります menyatakan keberadaan. あります juga dapat dipakai untuk hal seperti waktu atau kegiatan terjadwal. Berbeda dari です, pola ini memberitahukan bahwa sesuatu ada, bukan mengidentifikasi sesuatu sebagai kategori.',
            meaningSpotlight: {
                heading: 'Menyatakan keberadaan benda dengan あります',
                interpretation: "Kalimat tersebut memberitahukan bahwa ada sebuah kamus. 辞書 adalah benda yang keberadaannya dinyatakan dengan あります; kalimat ini tidak menyebut di mana kamus tersebut berada."
            },
            formation: {
                steps: [
                    {
                        from: '机[つくえ]',
                        to: '机[つくえ]があります。',
                        note: 'Tambahkan が pada benda yang ada lalu あります.'
                    }
                ],
                rows: [
                    {
                        base: '本[ほん]',
                        formed: '本[ほん]があります。',
                        note: 'Keberadaan benda konkret.'
                    },
                    {
                        base: '時間[じかん]',
                        formed: '時間[じかん]があります。',
                        note: 'Ketersediaan waktu juga memakai あります.'
                    },
                    {
                        base: '木[き]',
                        formed: '木[き]があります。',
                        note: 'Tumbuhan memakai あります pada pola dasar.'
                    }
                ],
                note: 'Orang dan hewan umumnya memakai います. Jangan menggeneralisasi あります menjadi semua yang “tidak bergerak saat ini”; orang yang diam tetap memakai います.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Menyebut perlengkapan belajar.',
                    ja: '辞書[じしょ]があります。',
                    translation: 'Ada kamus.',
                    note: 'Kalimat memastikan ketersediaan kamus; lokasinya belum disebut.'
                },
                {
                    kind: 'dialogue',
                    context: 'Mencari waktu untuk berbicara.',
                    ja: 'A：今[いま]、時間[じかん]がありますか。\nB：はい、あります。',
                    translation: 'A: Apakah Anda punya waktu sekarang?\nB: Ya, ada.',
                    note: 'Jawaban tidak harus mengulang 時間 yang sudah diketahui.'
                },
                {
                    kind: 'reading',
                    context: 'Catatan ruang belajar baru.',
                    ja: '新[あたら]しい部屋[へや]です。机[つくえ]と椅子[いす]があります。本[ほん]もあります。',
                    translation: 'Ini kamar baru. Ada meja dan kursi. Ada buku juga.',
                    note: 'です mengidentifikasi kamar, sedangkan あります memberi informasi barang yang tersedia.'
                }
            ],
            usage: {
                when: 'Gunakan untuk menyatakan ada atau tersedia benda, waktu, dan kejadian yang sesuai konteks.',
                nuance: 'Tidak harus bermakna kepemilikan hukum. 本があります dapat berarti buku tersedia tanpa menyebut siapa pemiliknya.'
            },
            mistakes: [
                {
                    wrong: '本[ほん]がいます。',
                    right: '本[ほん]があります。',
                    reason: 'Buku adalah benda; dalam konteks biasa keberadaannya memakai あります, bukan います.'
                }
            ],
            contrast: {
                title: 'Ada buku dan ini buku',
                left: {
                    ja: '本[ほん]があります。',
                    translation: 'Ada buku.',
                    note: 'Menyatakan keberadaan buku.'
                },
                right: {
                    ja: 'これは本[ほん]です。',
                    translation: 'Ini buku.',
                    note: 'Mengidentifikasi benda yang ditunjuk.'
                },
                takeaway: 'あります menjawab ada apa; です menjawab benda ini apa.'
            },
            summary: [
                'あります menyatakan keberadaan benda atau ketersediaan hal tertentu.',
                'Susun benda + があります.',
                'Bedakan あります dari identifikasi です dan keberadaan orang/hewan います.'
            ],
            production: {
                prompt: 'Teman mencari kamus. Tulis jawaban bahwa kamus tersedia.',
                sample: '辞書[じしょ]があります。',
                translation: 'Ada kamus.',
                note: 'Lokasi atau pemilik tidak perlu ditambahkan bila belum diperlukan.'
            }
        },
        questionFeedback: [
            [
                'います dipakai untuk orang/hewan pada pola dasar; meja memerlukan あります.',
                'します menyatakan melakukan kegiatan, bukan adanya meja.',
                '行きます berarti pergi; tidak menyatakan keberadaan meja.',
                '机があります tepat menyatakan ada sebuah meja.'
            ],
            [
                '本があります menyatakan ada buku, bukan mengidentifikasi benda sebagai buku.',
                '本です menyatakan “itu buku”; あります menyatakan keberadaannya.',
                'Kalimat tidak menyebut kegiatan membaca dan buku bukan pelaku kegiatan.',
                'Kalimat memakai あります positif, sedangkan tidak ada memakai ありません.'
            ],
            [
                'を menandai objek kegiatan; 時間 adalah hal yang tersedia dan ditandai が.',
                '時間があります menyatakan ada waktu, tepat untuk jawaban positif tentang ketersediaan.',
                'で tidak menandai hal yang keberadaannya dinyatakan dalam pola ini.',
                'から memberi asal atau awal, bukan penanda waktu yang tersedia.'
            ]
        ]
    },
    G036: {
        teaching: {
            goal: 'Menjelaskan orang atau hewan yang ada di suatu lokasi.',
            situation: 'Anda memberi tahu siapa yang ada di rumah atau kelas.',
            meaning: 'Tempatに + orang/hewanが + います memberi informasi bahwa seseorang atau hewan ada di tempat itu. に menandai lokasi keberadaan, sedangkan が menandai siapa atau apa yang ada.',
            meaningSpotlight: {
                heading: 'Menyebut lokasi keberadaan orang atau hewan',
                interpretation: "Dalam kalimat tersebut, 家に menunjukkan rumah sebagai lokasi keberadaan. 母が menyebut ibu sebagai orang yang ada di sana, sedangkan います digunakan karena yang dibicarakan adalah manusia."
            },
            formation: {
                steps: [
                    {
                        from: '家[いえ]／母[はは]がいます',
                        to: '家[いえ]に母[はは]がいます。',
                        note: 'Tambahkan lokasi dengan に sebelum orang yang keberadaannya dinyatakan.'
                    }
                ],
                rows: [
                    {
                        base: '公園[こうえん]／子供[こども]',
                        formed: '公園[こうえん]に子供[こども]がいます。',
                        note: 'Anak adalah orang yang berada di taman.'
                    },
                    {
                        base: '部屋[へや]／猫[ねこ]',
                        formed: '部屋[へや]に猫[ねこ]がいます。',
                        note: 'Kucing adalah hewan yang berada di kamar.'
                    }
                ],
                note: 'Ini pola keberadaan. Untuk kegiatan di tempat yang sama, misalnya belajar, lokasi umumnya memakai で. Jangan menukar fungsi に dan が.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Menyebut siapa yang ada di rumah.',
                    ja: '家[いえ]に母[はは]がいます。',
                    translation: 'Di rumah ada ibu.',
                    note: '家に memberi lokasi; 母が memberi orang yang ada.'
                },
                {
                    kind: 'dialogue',
                    context: 'Memastikan guru ada di kelas.',
                    ja: 'A：教室[きょうしつ]に先生[せんせい]がいますか。\nB：はい、います。',
                    translation: 'A: Apakah ada guru di ruang kelas?\nB: Ya, ada.',
                    note: 'Jawaban pendek mempertahankan います untuk keberadaan orang.'
                },
                {
                    kind: 'reading',
                    context: 'Pesan keadaan taman.',
                    ja: '公園[こうえん]に子供[こども]がいます。犬[いぬ]もいます。母[はは]はここにいます。',
                    translation: 'Di taman ada anak-anak. Ada anjing juga. Ibu berada di sini.',
                    note: 'Dua kalimat awal mengenalkan yang ada; kalimat terakhir membahas ibu sebagai topik dengan lokasi yang sama jenisnya.'
                }
            ],
            usage: {
                when: 'Gunakan saat mengenalkan keberadaan orang atau hewan pada lokasi tertentu.',
                nuance: 'Pola tempatにorangがいます menjawab ada siapa di situ. Pola orangはtempatにいます lebih cocok bila orangnya sudah topik dan yang ingin diberikan adalah lokasinya.'
            },
            mistakes: [
                {
                    wrong: '教室[きょうしつ]で先生[せんせい]がいます。',
                    right: '教室[きょうしつ]に先生[せんせい]がいます。',
                    reason: 'Untuk lokasi keberadaan guru dengan います, gunakan に, bukan penanda tempat kegiatan で.'
                }
            ],
            contrast: {
                title: 'Ada siapa dan orangnya di mana',
                left: {
                    ja: '教室[きょうしつ]に先生[せんせい]がいます。',
                    translation: 'Di kelas ada guru.',
                    note: 'Memperkenalkan siapa yang ada di kelas.'
                },
                right: {
                    ja: '先生[せんせい]は教室[きょうしつ]にいます。',
                    translation: 'Guru berada di kelas.',
                    note: 'Memberi lokasi guru yang sudah menjadi topik.'
                },
                takeaway: 'Lokasinya tetap memakai に; susunan topik membantu menentukan informasi yang ditonjolkan.'
            },
            summary: [
                'Tempatにorang/hewanがいます menyatakan keberadaan pada lokasi.',
                'に mengikuti lokasi dan が mengikuti orang atau hewan.',
                'Gunakan います; lokasi kegiatan dengan で mempunyai fungsi berbeda.'
            ],
            production: {
                prompt: 'Tuliskan bahwa ada kucing di rumah.',
                sample: '家[いえ]に猫[ねこ]がいます。',
                translation: 'Di rumah ada kucing.',
                note: 'Rumah memakai に, kucing memakai が, dan hewan memakai います.'
            }
        },
        questionFeedback: [
            [
                'で menandai tempat kegiatan, sedangkan います memerlukan lokasi keberadaan に.',
                'を tidak menandai rumah sebagai lokasi keberadaan ibu.',
                '家に menandai rumah sebagai lokasi ibu berada.',
                'と tidak menandai tempat keberadaan dalam pola ini.'
            ],
            [
                'Kalimat memakai います untuk keberadaan guru, bukan 読みます untuk kegiatan membaca.',
                '教室に先生がいます berarti ada guru di ruang kelas.',
                '教室 adalah lokasi dan 先生 orang yang ada; kedua perannya tidak boleh dibalik.',
                '行きます berarti pergi; います pada kalimat ini menyatakan guru berada di kelas, tanpa menyatakan perjalanan ke sana.'
            ],
            [
                'で dan を tidak sesuai: lokasi keberadaan perlu に dan orang yang ada perlu が.',
                'Ini membalik orang dan tempat sehingga menjadikan guru lokasi bagi ruang kelas; bukan maksud laporan.',
                'Guru adalah orang sehingga memakai います, bukan あります.',
                '教室に先生がいます menandai lokasi に, orang が, dan predikat keberadaan orang います dengan tepat.'
            ]
        ]
    },
    G037: {
        teaching: {
            goal: 'Menyebut benda yang ada di suatu tempat.',
            situation: 'Anda menjelaskan perlengkapan ruang kelas kepada teman.',
            meaning: 'Tempatに + bendaが + あります menyatakan ada benda di suatu lokasi. に memberi lokasi keberadaan dan が menandai benda yang diperkenalkan. Predikat あります sesuai untuk benda dalam pola dasar ini.',
            meaningSpotlight: {
                heading: 'Menyebut lokasi keberadaan benda',
                interpretation: "Pada kalimat tersebut, 部屋に menunjukkan kamar sebagai lokasi, sedangkan 机が memperkenalkan meja sebagai benda yang ada di sana. あります digunakan untuk menyatakan keberadaan benda tersebut."
            },
            formation: {
                steps: [
                    {
                        from: '部屋[へや]／机[つくえ]があります',
                        to: '部屋[へや]に机[つくえ]があります。',
                        note: 'Tambahkan 部屋に sebagai lokasi bagi keberadaan meja.'
                    }
                ],
                rows: [
                    {
                        base: '家[いえ]／本[ほん]',
                        formed: '家[いえ]に本[ほん]があります。',
                        note: 'Buku berada di rumah.'
                    },
                    {
                        base: '教室[きょうしつ]／時計[とけい]',
                        formed: '教室[きょうしつ]に時計[とけい]があります。',
                        note: 'Jam berada di kelas.'
                    }
                ],
                note: 'Jangan memakai を untuk benda yang ada: keberadaan bukan kegiatan transitif. Untuk membahas benda yang sudah dikenal, bendaはtempatにあります juga dapat digunakan.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Menjelaskan isi kamar.',
                    ja: '部屋[へや]に机[つくえ]があります。',
                    translation: 'Di kamar ada meja.',
                    note: '部屋に adalah lokasi, 机が adalah benda yang ada.'
                },
                {
                    kind: 'dialogue',
                    context: 'Mengecek kamus di kelas.',
                    ja: 'A：教室[きょうしつ]に辞書[じしょ]がありますか。\nB：はい、あります。',
                    translation: 'A: Apakah ada kamus di kelas?\nB: Ya, ada.',
                    note: 'ありますか dipakai untuk menanyakan ketersediaan benda pada tempat tertentu.'
                },
                {
                    kind: 'reading',
                    context: 'Catatan kamar baru.',
                    ja: '私[わたし]の部屋[へや]に机[つくえ]と椅子[いす]があります。机[つくえ]に本[ほん]があります。時計[とけい]もあります。',
                    translation: 'Di kamar saya ada meja dan kursi. Di meja ada buku. Ada jam juga.',
                    note: 'Lokasi dapat berupa kamar maupun meja; benda yang ada tetap ditandai が pada pola dasarnya.'
                }
            ],
            usage: {
                when: 'Gunakan saat memperkenalkan benda atau perlengkapan yang ada pada tempat tertentu.',
                nuance: 'Kalimat ini tidak menyatakan siapa pemilik barang. Hubungan kepemilikan dapat ditambahkan dengan の bila perlu.'
            },
            mistakes: [
                {
                    wrong: '部屋[へや]で机[つくえ]をあります。',
                    right: '部屋[へや]に机[つくえ]があります。',
                    reason: 'あります menyatakan keberadaan, sehingga tempat memakai に dan benda memakai が, bukan pola lokasi kegiatan で serta objek を.'
                }
            ],
            contrast: {
                title: 'Benda dan orang pada tempat yang sama',
                left: {
                    ja: '教室[きょうしつ]に時計[とけい]があります。',
                    translation: 'Di kelas ada jam.',
                    note: 'Benda memakai あります.'
                },
                right: {
                    ja: '教室[きょうしつ]に先生[せんせい]がいます。',
                    translation: 'Di kelas ada guru.',
                    note: 'Orang memakai います.'
                },
                takeaway: 'に dan が tetap sama; jenis yang ada menentukan あります atau います.'
            },
            summary: [
                'Tempatにbendaがあります menyatakan benda ada pada lokasi.',
                'Gunakan に untuk tempat, が untuk benda, dan あります sebagai predikat.',
                'Keberadaan benda tidak sama dengan kegiatan yang memakai objek を.'
            ],
            production: {
                prompt: 'Tuliskan bahwa ada kamus di rumah.',
                sample: '家[いえ]に辞書[じしょ]があります。',
                translation: 'Di rumah ada kamus.',
                note: '家に memberi lokasi keberadaan; 辞書が menyebut bendanya.'
            }
        },
        questionFeedback: [
            [
                'に／が memberi pasangan lokasi 部屋に dan benda 机が yang tepat untuk あります.',
                'で／を adalah pola tempat kegiatan dan objek, bukan pola keberadaan あります.',
                'が／に membalik lokasi menjadi yang ada dan meja menjadi lokasi; bukan makna yang diminta.',
                'を tidak menandai kamar sebagai lokasi; diperlukan 部屋に.'
            ],
            [
                '家 tidak disebut; lokasi yang ada adalah 教室, ruang kelas.',
                '時計 adalah jam, bukan orang; kalimat memakai あります untuk benda.',
                '教室に時計があります berarti ada jam di ruang kelas.',
                'Kalimat tidak menyatakan membawa atau bergerak; hanya keberadaan jam di kelas.'
            ],
            [
                'Keberadaan bukan pola kegiatan dengan で dan objek を; gunakan に dan が.',
                'Ini menempatkan jam sebagai lokasi dan kelas sebagai benda yang ada; perannya tertukar.',
                'Jam adalah benda sehingga memakai あります, bukan います dalam konteks biasa.',
                '教室に時計があります tepat menyatakan ada jam di kelas dengan partikel dan predikat yang sesuai.'
            ]
        ]
    },
    G038: {
        teaching: {
            goal: 'Menyebut beberapa benda sebagai contoh dalam daftar yang terbuka.',
            situation: 'Anda menceritakan sebagian isi tas atau perlengkapan kamar.',
            meaning: 'や menghubungkan kata benda sebagai contoh: 本やノート berarti buku, buku catatan, dan mungkin barang lain. など di akhir dapat memperjelas arti “dan sebagainya”. Daftar ini tidak menyatakan hanya dua benda itu.',
            meaningSpotlight: {
                heading: 'Memberikan contoh daftar tanpa mengaku menyebut semuanya',
                interpretation: "Kalimat tersebut menyebut buku dan kamus sebagai contoh isi tas. や menghubungkan contoh-contoh itu dan など menunjukkan bahwa mungkin ada barang lain yang tidak disebutkan."
            },
            formation: {
                steps: [
                    {
                        from: '本[ほん]／辞書[じしょ]',
                        to: '本[ほん]や辞書[じしょ]など',
                        note: 'Sambungkan dua contoh dengan や dan tambahkan など setelah contoh terakhir bila perlu.'
                    }
                ],
                rows: [
                    {
                        base: '机[つくえ]／椅子[いす]',
                        formed: '机[つくえ]や椅子[いす]などがあります。',
                        note: 'Memberi contoh perlengkapan.'
                    },
                    {
                        base: '本[ほん]／ノート',
                        formed: '本[ほん]やノートがあります。',
                        note: 'Tanpa など pun や sudah menunjukkan daftar contoh.'
                    }
                ],
                note: 'や ditempatkan di antara kata benda, bukan sesudah setiap kata. Partikel kalimat, seperti が atau を, mengikuti seluruh kelompok daftar.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Sebagian isi tas.',
                    ja: '鞄[かばん]に本[ほん]や辞書[じしょ]などがあります。',
                    translation: 'Di tas ada buku, kamus, dan sebagainya.',
                    note: 'Dua benda disebut sebagai contoh isi tas, bukan daftar pasti yang lengkap.'
                },
                {
                    kind: 'dialogue',
                    context: 'Menanyakan perlengkapan kamar.',
                    ja: 'A：部屋[へや]に何[なに]がありますか。\nB：机[つくえ]や椅子[いす]などがあります。',
                    translation: 'A: Ada apa di kamar?\nB: Ada meja, kursi, dan sebagainya.',
                    note: 'B memilih contoh yang berguna tanpa merinci semua barang.'
                },
                {
                    kind: 'reading',
                    context: 'Catatan belanja untuk kelas.',
                    ja: '明日[あした]、店[みせ]に行[い]きます。ノートやペンなどを買[か]います。本[ほん]も買[か]います。',
                    translation: 'Besok saya pergi ke toko. Saya membeli buku catatan, pena, dan sebagainya. Saya membeli buku juga.',
                    note: 'Daftar ノートやペンなど seluruhnya menjadi objek dengan を setelah kelompok.'
                }
            ],
            usage: {
                when: 'Gunakan ketika ingin memberikan beberapa contoh tanpa membuat daftar lengkap.',
                nuance: 'や membuka kemungkinan unsur lain; tidak memastikan unsur lain itu pasti ada. など mempertegas sifat contoh tersebut.'
            },
            mistakes: [
                {
                    wrong: '本[ほん]やノートなどです。',
                    right: '本[ほん]とノートだけです。',
                    reason: 'Jika maksudnya “hanya buku dan buku catatan, tanpa barang lain”, や〜など tidak menyampaikan pembatasan itu. と〜だけ cocok untuk konteks daftar tertutup tersebut.'
                }
            ],
            contrast: {
                title: 'Contoh terbuka dan daftar yang disebutkan',
                left: {
                    ja: '本[ほん]やノートがあります。',
                    translation: 'Ada buku, buku catatan, dan mungkin barang lain.',
                    note: 'や menampilkan contoh.'
                },
                right: {
                    ja: '本[ほん]とノートがあります。',
                    translation: 'Ada buku dan buku catatan.',
                    note: 'と menggabungkan unsur yang disebut tanpa makna “dan sebagainya” dari や.'
                },
                takeaway: 'Gunakan や untuk contoh. Jika ingin menegaskan tidak ada yang lain, tambahkan pembatas seperti だけ; と sendiri tidak selalu melarang benda lain.'
            },
            summary: [
                'や menyambungkan kata benda sebagai contoh yang tidak lengkap.',
                'Susun N1やN2など lalu partikel yang diperlukan oleh predikat.',
                'など boleh dihilangkan; や tetap tidak berarti hanya unsur yang disebut.'
            ],
            production: {
                prompt: 'Tulis bahwa di kamar ada meja, kursi, dan sebagainya.',
                sample: '部屋[へや]に机[つくえ]や椅子[いす]などがあります。',
                translation: 'Di kamar ada meja, kursi, dan sebagainya.',
                note: 'など mengikuti contoh terakhir dan が mengikuti seluruh daftar.'
            }
        },
        questionFeedback: [
            [
                'に menandai lokasi atau sasaran, bukan menyambung buku dan kamus sebagai contoh.',
                'を menandai objek; tidak menyatakan hubungan daftar contoh antara 本 dan 辞書.',
                'や tepat menghubungkan 本 dan 辞書 sebagai contoh isi tas, diperjelas oleh など.',
                'から memberi asal atau awal dan tidak berfungsi sebagai penghubung contoh di sini.'
            ],
            [
                'や tidak memastikan daftar lengkap; kata “hanya” terlalu membatasi makna kalimat.',
                '本やノート menunjukkan buku dan buku catatan sebagai contoh, sehingga benda lain mungkin ada.',
                'あります menyatakan ada, bukan tidak ada; 本 justru termasuk contoh.',
                'Hubungan milik menggunakan の; や menghubungkan contoh benda dalam daftar.'
            ],
            [
                'まで berarti sampai dan tidak menambahkan makna dan sebagainya pada daftar ini.',
                'から berarti dari atau mulai dan bukan penutup daftar contoh.',
                'だけ berarti hanya, berlawanan dengan “dan sebagainya” yang diminta.',
                'など setelah contoh terakhir melengkapi 机や椅子など dengan makna dan sebagainya.'
            ]
        ]
    },
    G039: {
        teaching: {
            goal: 'Menghitung orang dan menanyakan jumlahnya.',
            situation: 'Anda menghitung peserta yang hadir di kelas.',
            meaning: '人 adalah penghitung orang. Satu orang dan dua orang mempunyai bacaan khusus 一人ひとり dan 二人ふたり. Mulai tiga, banyak bentuk memakai angka + にん, tetapi 四人 adalah よにん. 何人 menanyakan berapa orang.',
            meaningSpotlight: {
                heading: 'Menghitung jumlah orang dengan 〜人',
                interpretation: "Dalam kalimat tersebut, 子供 adalah orang yang dihitung dan 三人 berarti tiga orang. Penghitung 人 menunjukkan jumlah manusia, sedangkan います menyatakan keberadaan mereka."
            },
            formation: {
                steps: [
                    {
                        from: '子供[こども]がいます。／三人[さんにん]',
                        to: '子供[こども]が三人[さんにん]います。',
                        note: 'Letakkan jumlah orang setelah kelompok orang yang dihitung, sebelum います.'
                    }
                ],
                rows: [
                    {
                        base: '一[いち]',
                        formed: '一人[ひとり]',
                        note: 'Bacaan khusus satu orang.'
                    },
                    {
                        base: '二[に]',
                        formed: '二人[ふたり]',
                        note: 'Bacaan khusus dua orang.'
                    },
                    {
                        base: '四[よん]',
                        formed: '四人[よにん]',
                        note: 'Empat orang dibaca よにん.'
                    }
                ],
                note: '何人 dibaca なんにん untuk jumlah orang. 人 pada kebangsaan, seperti 日本人, memiliki fungsi dan bacaan lain; jangan memakai じん untuk menghitung peserta.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Menghitung anak di taman.',
                    ja: '子供[こども]が三人[さんにん]います。',
                    translation: 'Ada tiga anak.',
                    note: '三人 menghitung anak sebagai orang; bukan tiga kali atau pukul tiga.'
                },
                {
                    kind: 'dialogue',
                    context: 'Mengecek jumlah peserta di kelas.',
                    ja: 'A：教室[きょうしつ]に何人[なんにん]いますか。\nB：四人[よにん]います。',
                    translation: 'A: Ada berapa orang di ruang kelas?\nB: Ada empat orang.',
                    note: 'Jawaban memakai penghitung 人 yang sama dengan pertanyaan 何人.'
                },
                {
                    kind: 'reading',
                    context: 'Catatan keluarga untuk perkenalan.',
                    ja: '私[わたし]の家族[かぞく]は四人[よにん]です。父[ちち]と母[はは]と姉[あね]と私[わたし]です。子供[こども]は二人[ふたり]です。',
                    translation: 'Keluarga saya berjumlah empat orang: ayah, ibu, kakak perempuan, dan saya. Anak-anaknya dua orang.',
                    note: '四人 menghitung semua anggota keluarga; 二人 menghitung kakak dan pembicara.'
                }
            ],
            usage: {
                when: 'Gunakan 人 untuk menghitung peserta, saudara, anak, atau kelompok orang lain.',
                nuance: 'Penghitung mengikuti jenis yang dihitung. 回 menghitung kejadian dan 時 menyatakan jam, sehingga tidak dapat menggantikan 人 untuk jumlah orang.'
            },
            mistakes: [
                {
                    wrong: '二人[ににん]います。',
                    right: '二人[ふたり]います。',
                    reason: 'Bacaan dasar dua orang adalah ふたり, bukan ににん; hafalkan bentuk khusus ini.'
                }
            ],
            contrast: {
                title: 'Jumlah orang dan jumlah kejadian',
                left: {
                    ja: '三人[さんにん]来[き]ます。',
                    translation: 'Tiga orang akan datang.',
                    note: '人 menghitung peserta.'
                },
                right: {
                    ja: '三回[さんかい]来[き]ます。',
                    translation: 'Ia datang tiga kali.',
                    note: '回 menghitung kunjungan, bukan orang.'
                },
                takeaway: 'Angka sama tidak cukup; penghitung menentukan apa yang dihitung.'
            },
            summary: [
                '人 menghitung orang; 何人 menanyakan jumlahnya.',
                'Hafalkan 一人ひとり、二人ふたり、四人よにん.',
                'Letakkan jumlah sebelum います, misalnya 子供が三人います.'
            ],
            production: {
                prompt: 'Tuliskan bahwa ada dua orang di kelas.',
                sample: '教室[きょうしつ]に二人[ふたり]います。',
                translation: 'Di ruang kelas ada dua orang.',
                note: 'Bacalah 二人 sebagai ふたり; tidak perlu kata benda orang tambahan.'
            }
        },
        questionFeedback: [
            [
                'じん digunakan pada kata seperti 日本人, bukan bacaan dua orang.',
                '二人 mempunyai bacaan khusus ふたり, bukan penjumlahan に dan にん.',
                'ふつか adalah bacaan 二日 untuk dua hari atau tanggal dua, bukan dua orang.',
                '二人 dibaca ふたり dalam hitungan orang dasar.'
            ],
            [
                '何人 menanyakan berapa orang berada di ruang kelas.',
                '何時 akan menanyakan jam, sedangkan kalimat menggunakan 何人.',
                'どこ akan menanyakan tempat; 教室に sudah memberi lokasi dan 何人 meminta jumlah orang.',
                'いつ menanyakan kapan, bukan jumlah peserta yang diminta 何人.'
            ],
            [
                '三時 berarti pukul tiga dan tidak menghitung anak sebagai orang.',
                '三回 berarti tiga kali; kalimat yang diminta menghitung anak, bukan kejadian.',
                '子供が三人います tepat menyatakan ada tiga anak dengan penghitung orang 人.',
                '三分 berarti tiga menit dan tidak dapat menghitung jumlah anak.'
            ]
        ]
    },
    G040: {
        teaching: {
            goal: 'Mendeskripsikan orang atau benda dengan predikat kata sifat い yang sopan.',
            situation: 'Anda menilai harga jam, ukuran rumah, dan buku yang sedang dibaca.',
            meaning: 'Kata sifat い menjadi predikat sopan dengan menambahkan です tanpa membuang い terakhir. 高いです dapat berarti mahal atau tinggi menurut konteks. Nama kelompok ditentukan oleh perilaku katanya; きれい bukan kata sifat い meskipun bunyinya berakhir い.',
            meaningSpotlight: {
                heading: 'Mendeskripsikan sifat dengan い-adjektiva secara sopan',
                interpretation: "Pada kalimat tersebut, この本 menunjuk buku yang sedang dibicarakan dan 面白い menerangkan bahwa buku tersebut menarik. Akhiran い tetap ada saat です ditambahkan untuk membuat pernyataan sopan."
            },
            formation: {
                steps: [
                    {
                        from: '面白[おもしろ]い',
                        to: '面白[おもしろ]いです。',
                        note: 'Pertahankan kata sifat lengkap, termasuk い, lalu tambahkan です.'
                    }
                ],
                rows: [
                    {
                        base: '小[ちい]さい',
                        formed: 'あの家[いえ]は小[ちい]さいです。',
                        note: 'い pada 小さい tetap ada sebagai predikat positif.'
                    },
                    {
                        base: '安[やす]い',
                        formed: 'この時計[とけい]は安[やす]いです。',
                        note: 'です memberi kesopanan pada penilaian harga.'
                    }
                ],
                note: 'Jangan menambahkan な sebelum です. ます dipakai untuk kata kerja; predikat sifat い pada pola ini memakai Aいです.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Memberi kesan tentang bacaan.',
                    ja: 'この本[ほん]は面白[おもしろ]いです。',
                    translation: 'Buku ini menarik.',
                    note: '面白い tetap lengkap sebelum です.'
                },
                {
                    kind: 'dialogue',
                    context: 'Membandingkan harga jam di toko.',
                    ja: 'A：この時計[とけい]は高[たか]いですか。\nB：いいえ、安[やす]いです。',
                    translation: 'A: Apakah jam ini mahal?\nB: Tidak, harganya murah.',
                    note: '高い dan 安い adalah kata sifat い; konteks barang menentukan 高い sebagai mahal.'
                },
                {
                    kind: 'reading',
                    context: 'Catatan tentang rumah keluarga.',
                    ja: '私[わたし]の家[いえ]は小[ちい]さいです。でも、部屋[へや]は明[あか]るいです。窓[まど]も大[おお]きいです。',
                    translation: 'Rumah saya kecil. Namun, kamarnya terang. Jendelanya juga besar.',
                    note: 'Tiga deskripsi positif memakai kata sifat い yang diikuti です tanpa な.'
                }
            ],
            usage: {
                when: 'Gunakan saat memberi penilaian atau ciri keadaan dengan kata sifat い kepada lawan bicara secara sopan.',
                nuance: 'です menambah kesopanan; kata sifat tetap membawa makna utama. Arti kata seperti 高い bergantung pada benda: harga mahal atau tinggi secara fisik.'
            },
            mistakes: [
                {
                    wrong: '大[おお]きいなです。',
                    right: '大[おお]きいです。',
                    reason: '大きい adalah kata sifat い; な tidak dipakai sebelum です pada predikat ini.'
                }
            ],
            contrast: {
                title: 'Predikat sifat い dan sifat な',
                left: {
                    ja: '部屋[へや]は大[おお]きいです。',
                    translation: 'Kamarnya besar.',
                    note: 'Kata sifat い mempertahankan い.'
                },
                right: {
                    ja: '部屋[へや]は静[しず]かです。',
                    translation: 'Kamarnya tenang.',
                    note: 'Kata sifat な langsung memakai bentuk dasar + です, tanpa な.'
                },
                takeaway: 'Kenali kelompok kata sifat; jangan menambahkan akhiran dari kelompok lain.'
            },
            summary: [
                'Aいです memberi deskripsi positif sopan.',
                'Pertahankan い terakhir sebelum menambahkan です.',
                'きれい termasuk kelompok な; bunyi akhir saja tidak cukup menentukan kelompok.'
            ],
            production: {
                prompt: 'Tulis bahwa buku ini menarik.',
                sample: 'この本[ほん]は面白[おもしろ]いです。',
                translation: 'Buku ini menarik.',
                note: '面白い langsung diikuti です; tidak memerlukan な atau ます.'
            }
        },
        questionFeedback: [
            [
                'な tidak disisipkan setelah kata sifat い sebelum です; bentuknya 面白いです.',
                'ます tidak menempel pada kata sifat 面白い; gunakan です untuk pola sopan ini.',
                'です tepat mengikuti kata sifat い lengkap: 面白いです.',
                'のですか membentuk pertanyaan penjelasan, bukan pernyataan sederhana buku ini menarik yang diminta.'
            ],
            [
                '小さい berarti kecil, bukan besar; besar adalah 大きい.',
                'あの家は小さいです menyatakan rumah di sana kecil dengan sopan.',
                'Tidak ada bentuk negatif 小さくない; kalimat memberi deskripsi positif kecil.',
                'Tidak ada か di akhir; ini pernyataan, bukan pertanyaan.'
            ],
            [
                '高いです menyatakan mahal dalam konteks harga, berlawanan dengan murah.',
                '安くないです berarti tidak murah; targetnya menyatakan murah secara positif.',
                '安いですか bertanya apakah murah, bukan menyatakan harganya murah.',
                '安いです tepat menyatakan barang itu murah secara sopan.'
            ]
        ]
    },
    G041: {
        teaching: {
            goal: 'Menyangkal sifat い dengan perubahan bentuk yang benar.',
            situation: 'Anda ingin mengatakan tas tidak mahal dan bacaan tidak sulit.',
            meaning: 'Untuk negatif kata sifat い, ganti い terakhir dengan くない lalu tambahkan です. 高い menjadi 高くないです. Kata いい memakai dasar よい untuk perubahan, sehingga bentuk negatifnya よくないです.',
            meaningSpotlight: {
                heading: 'Membuat bentuk negatif い-adjektiva',
                interpretation: "Kalimat tersebut menyatakan bahwa buku ini tidak sulit. Kata sifat 難しい berubah menjadi 難しくない untuk menegasikan sifat “sulit”; です kemudian membuatnya terdengar sopan."
            },
            formation: {
                steps: [
                    {
                        from: '高[たか]い',
                        to: '高[たか]くないです。',
                        note: 'Buang い terakhir, tambahkan くない, lalu です untuk kesopanan.'
                    }
                ],
                rows: [
                    {
                        base: '難[むずか]しい',
                        formed: '難[むずか]しくないです。',
                        note: 'Hanya い terakhir yang diganti; bagian し tetap.'
                    },
                    {
                        base: 'いい',
                        formed: 'よくないです。',
                        note: 'Pengecualian: gunakan dasar よい, bukan いくない.'
                    }
                ],
                note: 'Bentuk Aくありません juga sopan, tetapi latihan ini menggunakan Aくないです. Jangan memakai pola negatif kata benda atau sifat な pada sifat い.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Menenangkan teman tentang bacaan.',
                    ja: 'この本[ほん]は難[むずか]しくないです。',
                    translation: 'Buku ini tidak sulit.',
                    note: '難しい berubah menjadi 難しくない, bukan 難しいくない.'
                },
                {
                    kind: 'dialogue',
                    context: 'Membahas harga tas.',
                    ja: 'A：その鞄[かばん]は高[たか]いですか。\nB：いいえ、高[たか]くないです。',
                    translation: 'A: Apakah tas itu mahal?\nB: Tidak, tidak mahal.',
                    note: 'Jawaban menyangkal sifat mahal tanpa harus menyebut murah.'
                },
                {
                    kind: 'reading',
                    context: 'Catatan tentang alat tulis baru.',
                    ja: 'このペンは安[やす]いです。でも、よくないです。字[じ]が小[ちい]さくないです。',
                    translation: 'Pena ini murah. Namun, penanya tidak bagus. Tulisannya tidak kecil.',
                    note: 'よくない adalah negatif khusus dari いい; 小さくない mengikuti aturan biasa.'
                }
            ],
            usage: {
                when: 'Gunakan saat menyangkal harga, ukuran, kesulitan, atau sifat lain dari kelompok い.',
                nuance: '“Tidak mahal” tidak selalu sama dengan “murah sekali”. Bentuk negatif hanya menolak sifat yang disebut, tanpa otomatis menetapkan lawannya secara kuat.'
            },
            mistakes: [
                {
                    wrong: '高[たか]いくないです。',
                    right: '高[たか]くないです。',
                    reason: 'い terakhir harus diganti, bukan dipertahankan sebelum くない.'
                },
                {
                    wrong: 'いくないです。',
                    right: 'よくないです。',
                    reason: 'いい berubah berdasarkan よい, sehingga negatifnya よくないです.'
                }
            ],
            contrast: {
                title: 'Penyangkalan dan sifat lawan',
                left: {
                    ja: '高[たか]くないです。',
                    translation: 'Tidak mahal.',
                    note: 'Menolak penilaian mahal.'
                },
                right: {
                    ja: '安[やす]いです。',
                    translation: 'Murah.',
                    note: 'Memberi penilaian positif murah.'
                },
                takeaway: 'Dua penilaian dapat dekat dalam konteks, tetapi menyangkal mahal tidak selalu menegaskan murah.'
            },
            summary: [
                'Aくないです menyangkal sifat い dengan sopan.',
                'Ganti い terakhir dengan くない; いい berubah menjadi よくない.',
                'Bentuk negatif menolak sifat, tanpa selalu menguatkan sifat lawannya.'
            ],
            production: {
                prompt: 'Tulis bahwa kamar Anda tidak besar.',
                sample: '私[わたし]の部屋[へや]は大[おお]きくないです。',
                translation: 'Kamar saya tidak besar.',
                note: '大きい menjadi 大きくない; jangan menyisakan い sebelum くない.'
            }
        },
        questionFeedback: [
            [
                'い terakhir tidak dipertahankan sebelum くない; ganti sehingga menjadi 高くないです.',
                '高い berubah menjadi 高くないです dengan mengganti akhir い.',
                'ません merupakan akhir negatif kata kerja, bukan perubahan kata sifat 高い.',
                '高く hanyalah bentuk sambung dan belum menyatakan negatif; diperlukan 高くないです.'
            ],
            [
                'よくないです adalah negatif dari いいです, bukan penilaian positif bagus.',
                'Kalimat tidak menilai harga; tidak mahal akan memakai 高くないです.',
                'Kalimat tidak memiliki か; ini pernyataan penilaian negatif.',
                'よくないです berarti tidak bagus, dengan perubahan khusus いい menjadi よくない.'
            ],
            [
                '難しくないです tepat menyangkal bahwa buku ini sulit.',
                '難しいです justru menyatakan buku itu sulit secara positif.',
                'い terakhir harus diganti sehingga 難しくない, bukan 難しいくない.',
                '難しくです belum membentuk negatif; diperlukan ない sebelum です.'
            ]
        ]
    },
    G042: {
        teaching: {
            goal: 'Mendeskripsikan sesuatu dengan predikat kata sifat な yang sopan.',
            situation: 'Anda menjelaskan kamar yang tenang dan kamus yang praktis.',
            meaning: 'Kata sifat な seperti 静か dan 便利 menjadi predikat sopan dengan bentuk dasar + です. な dipakai ketika langsung menerangkan kata benda, bukan sebelum です dalam pernyataan dasar. きれい termasuk kelompok な meskipun akhir bunyinya い.',
            meaningSpotlight: {
                heading: 'Membuat predikat sopan dari な-adjektiva',
                interpretation: "Dalam kalimat tersebut, この部屋 menunjuk kamar yang dibicarakan dan 静かです menerangkan bahwa kamar tersebut tenang. 静か adalah kata sifat な, tetapi bentuk predikatnya langsung diikuti です tanpa な."
            },
            formation: {
                steps: [
                    {
                        from: '静[しず]か',
                        to: '静[しず]かです。',
                        note: 'Tambahkan です pada bentuk dasar 静か; tidak menambahkan な.'
                    }
                ],
                rows: [
                    {
                        base: '便利[べんり]',
                        formed: 'この辞書[じしょ]は便利[べんり]です。',
                        note: '便利 langsung menjadi predikat dengan です.'
                    },
                    {
                        base: 'きれい',
                        formed: 'この部屋[へや]はきれいです。',
                        note: 'い pada きれい bagian kata dasar dan tidak diperlakukan seperti akhir sifat い.'
                    }
                ],
                note: 'Nama “kata sifat な” mengingatkan bentuk sebelum kata benda, misalnya 静かな部屋. Jangan menuliskan 静かなです sebagai predikat dasar.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Memberi kesan tentang kamar.',
                    ja: 'この部屋[へや]は静[しず]かです。',
                    translation: 'Kamar ini tenang.',
                    note: '静かです menjadi predikat tanpa な.'
                },
                {
                    kind: 'dialogue',
                    context: 'Menanyakan kegunaan kamus.',
                    ja: 'A：この辞書[じしょ]は便利[べんり]ですか。\nB：はい、とても便利[べんり]です。',
                    translation: 'A: Apakah kamus ini praktis?\nB: Ya, sangat praktis.',
                    note: '便利 tetap sama dalam pertanyaan dan jawaban; とても menambah tingkat penilaian.'
                },
                {
                    kind: 'reading',
                    context: 'Catatan tempat tinggal baru.',
                    ja: '新[あたら]しい部屋[へや]です。部屋[へや]はきれいです。静[しず]かです。駅[えき]も近[ちか]いです。',
                    translation: 'Ini kamar baru. Kamarnya bersih dan indah. Tenang. Stasiunnya juga dekat.',
                    note: 'きれい dan 静か memakai pola sifat な; 近い adalah sifat い yang mempertahankan い.'
                }
            ],
            usage: {
                when: 'Gunakan dengan kata sifat な untuk memberi penilaian atau gambaran keadaan secara sopan.',
                nuance: 'きれい dapat berarti bersih, indah, atau rapi menurut benda dan situasinya. Kelompok kata perlu dipelajari bersama kosakata, bukan ditebak hanya dari bunyi.'
            },
            mistakes: [
                {
                    wrong: '静[しず]かなです。',
                    right: '静[しず]かです。',
                    reason: 'な hanya diperlukan sebelum kata benda yang diterangkan dalam pola ini, bukan sebelum です.'
                }
            ],
            contrast: {
                title: 'Predikat dan penerang kata benda',
                left: {
                    ja: '部屋[へや]は静[しず]かです。',
                    translation: 'Kamarnya tenang.',
                    note: '静か menjadi predikat; tidak ada な.'
                },
                right: {
                    ja: '静[しず]かな部屋[へや]です。',
                    translation: 'Ini kamar yang tenang.',
                    note: '静か menerangkan 部屋 secara langsung sehingga memakai な.'
                },
                takeaway: 'Lihat apa yang langsung mengikuti kata sifat: です tanpa な, atau kata benda dengan な.'
            },
            summary: [
                'Sifat な menjadi predikat sopan dengan bentuk dasar + です.',
                'Gunakan 静かです dan 便利です, tanpa な sebelum です.',
                'きれい termasuk sifat な; pelajari kelompok bersama kata dasarnya.'
            ],
            production: {
                prompt: 'Tulis bahwa kamus ini praktis.',
                sample: 'この辞書[じしょ]は便利[べんり]です。',
                translation: 'Kamus ini praktis.',
                note: '便利 langsung diikuti です; tidak perlu menambahkan い atau な.'
            }
        },
        questionFeedback: [
            [
                'な tidak dipakai sebelum です pada predikat dasar 静かです.',
                '静か adalah kata sifat な; menambahkan い tidak mengubahnya menjadi predikat yang benar.',
                '静かです adalah predikat sopan yang berarti tenang.',
                'ます mengikuti pangkal kata kerja, bukan kata sifat 静か.'
            ],
            [
                '便利です menyatakan kamus ini praktis dengan pola sifat な + です.',
                'Kalimat positif; tidak praktis memerlukan 便利じゃありません atau bentuk negatif setara.',
                'Tidak ada か; kalimat memberi penilaian, bukan menanyakannya.',
                '静か berarti tenang; kata yang dipakai 便利 berarti praktis atau berguna.'
            ],
            [
                'きれく bukan bentuk positif dari きれい; kata dasarnya tetap きれい.',
                'きれい termasuk sifat な, tetapi な tidak diletakkan sebelum です.',
                'ます tidak mengikuti kata sifat きれい; gunakan きれいです.',
                'きれいです tepat menjadi pernyataan positif sopan tentang kamar yang bersih/indah.'
            ]
        ]
    },
    G043: {
        teaching: {
            goal: 'Menyangkal sifat な tanpa memakai perubahan sifat い.',
            situation: 'Anda perlu mengoreksi dugaan bahwa kamar tenang atau kamus praktis.',
            meaning: 'Sifat な memakai bentuk dasar + じゃありません untuk negatif sopan. 静かです menjadi 静かじゃありません. Bentuk ではありません juga benar dan lebih resmi. きれい tetap memakai pola ini karena termasuk sifat な.',
            meaningSpotlight: {
                heading: 'Menyangkal sifat な-adjektiva secara sopan',
                interpretation: "Pada kalimat tersebut,, pembicara menyatakan bahwa kamar ini tidak tenang. 静か adalah kata sifat な dan じゃありません menjadikan predikat sifat tersebut negatif secara sopan."
            },
            formation: {
                steps: [
                    {
                        from: '静[しず]かです。',
                        to: '静[しず]かじゃありません。',
                        note: 'Ganti です dengan じゃありません, tanpa menambahkan な.'
                    }
                ],
                rows: [
                    {
                        base: '便利[べんり]です。',
                        formed: '便利[べんり]じゃありません。',
                        note: 'Menyangkal sifat praktis.'
                    },
                    {
                        base: 'きれいです。',
                        formed: 'きれいじゃありません。',
                        note: 'Pertahankan きれい utuh karena ini dasar kata sifat な.'
                    }
                ],
                note: 'じゃ berasal dari bentuk percakapan では. Keduanya sopan dengan ありません; latihan ini menetapkan じゃありません sebagai bentuk sasaran.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Kesan tentang lingkungan kamar.',
                    ja: 'この部屋[へや]は静[しず]かじゃありません。',
                    translation: 'Kamar ini tidak tenang.',
                    note: '静か tidak berubah menjadi 静かく; akhiran negatif ditempel pada dasar.'
                },
                {
                    kind: 'dialogue',
                    context: 'Membahas kamus yang sulit dipakai.',
                    ja: 'A：その辞書[じしょ]は便利[べんり]ですか。\nB：いいえ、便利[べんり]じゃありません。',
                    translation: 'A: Apakah kamus itu praktis?\nB: Tidak, tidak praktis.',
                    note: 'Negatif menyanggah penilaian 便利 dari pertanyaan.'
                },
                {
                    kind: 'reading',
                    context: 'Catatan kamar sebelum dibersihkan.',
                    ja: 'この部屋[へや]はきれいじゃありません。本[ほん]や服[ふく]があります。今日[きょう]、そうじをします。',
                    translation: 'Kamar ini tidak rapi. Ada buku, pakaian, dan sebagainya. Hari ini saya akan membersihkannya.',
                    note: 'Konteks barang berserakan membuat きれい di sini berarti bersih/rapi, dan negatifnya tetap きれいじゃありません.'
                }
            ],
            usage: {
                when: 'Gunakan saat menyangkal penilaian dari kelompok sifat な dalam percakapan sopan.',
                nuance: 'Negatif sifat な tidak memakai aturan い→くない. ではありません dapat dipilih untuk gaya lebih resmi tanpa mengubah inti penyangkalan.'
            },
            mistakes: [
                {
                    wrong: 'きれくないです。',
                    right: 'きれいじゃありません。',
                    reason: 'きれい termasuk kata sifat な, sehingga dasarnya tidak dipotong seperti sifat い.'
                }
            ],
            contrast: {
                title: 'Dua kelompok, dua cara menyangkal',
                left: {
                    ja: '静[しず]かじゃありません。',
                    translation: 'Tidak tenang.',
                    note: 'Sifat な menerima じゃありません.'
                },
                right: {
                    ja: '高[たか]くないです。',
                    translation: 'Tidak mahal.',
                    note: 'Sifat い mengganti akhir い dengan くない.'
                },
                takeaway: 'Tentukan kelompok kata sifat sebelum membentuk negatifnya.'
            },
            summary: [
                'Sifat な negatif memakai dasar + じゃありません.',
                'Ganti です tanpa menambahkan な: 静かじゃありません.',
                'きれい mengikuti pola な; ではありません merupakan alternatif lebih resmi.'
            ],
            production: {
                prompt: 'Tuliskan koreksi bahwa kamus ini tidak praktis.',
                sample: 'この辞書[じしょ]は便利[べんり]じゃありません。',
                translation: 'Kamus ini tidak praktis.',
                note: '便利 tetap utuh dan diikuti じゃありません.'
            }
        },
        questionFeedback: [
            [
                'な tidak disisipkan sebelum じゃありません; dasar sifatnya 静か.',
                'くない adalah perubahan sifat い; 静か termasuk sifat な.',
                '静かじゃありません tepat menyangkal sifat な dengan pola yang diminta.',
                'ません tidak menempel langsung pada kata sifat 静か; gunakan じゃありません.'
            ],
            [
                '便利です menyatakan praktis secara positif; じゃありません menyangkalnya.',
                'きれいじゃありません dapat berarti tidak bersih; kata dalam kalimat adalah 便利, bukan きれい.',
                'Kalimat tidak memiliki か, sehingga tidak meminta konfirmasi.',
                '便利じゃありません berarti tidak praktis, sesuai bentuk negatif sifat な.'
            ],
            [
                '便利じゃありません memberi koreksi negatif sopan bahwa kamus itu tidak praktis.',
                '便利です justru membenarkan penilaian praktis yang ingin Anda sangkal.',
                '便利 bukan sifat い, sehingga tidak menerima くない langsung.',
                'な tidak digunakan sebelum じゃありません pada predikat negatif dasar.'
            ]
        ]
    },
    G044: {
        teaching: {
            goal: 'Menyebut hal yang disukai dengan pola は〜が好きです.',
            situation: 'Anda berkenalan dan bertukar informasi tentang musik atau buku favorit.',
            meaning: '好きです berarti suka dan berperilaku sebagai kata sifat な. Orang yang mempunyai kesukaan dapat ditandai は; hal yang disukai ditandai が dalam pola dasar. Karena bukan kata kerja transitif, jangan menyalin pola objek “menyukai” bahasa Indonesia dengan を.',
            meaningSpotlight: {
                heading: 'Menyatakan hal yang disukai dengan が好きです',
                interpretation: "Dalam kalimat tersebut,, 私は menunjukkan pembicara sebagai orang yang memiliki kesukaan, sedangkan 日本語が menunjukkan bahasa Jepang sebagai hal yang disukai. 好きです menyatakan perasaan suka, sehingga pola ini tidak memakai を seperti objek kata kerja biasa."
            },
            formation: {
                steps: [
                    {
                        from: '音楽[おんがく]／好[す]きです',
                        to: '音楽[おんがく]が好[す]きです。',
                        note: 'Tambahkan が setelah hal yang disukai, lalu 好きです.'
                    }
                ],
                rows: [
                    {
                        base: '私[わたし]／本[ほん]',
                        formed: '私[わたし]は本[ほん]が好[す]きです。',
                        note: 'Saya adalah orang yang suka; buku adalah hal yang disukai.'
                    },
                    {
                        base: '父[ちち]／音楽[おんがく]',
                        formed: '父[ちち]は音楽[おんがく]が好[す]きです。',
                        note: 'Pola yang sama dapat menggambarkan kesukaan ayah.'
                    }
                ],
                note: 'Jika orangnya jelas, cukup Nが好きです. Dalam perbandingan atau topik tertentu は dapat muncul pada hal yang dinilai, tetapi latihan ini menggunakan が sebagai pola dasar.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Memperkenalkan minat.',
                    ja: '私[わたし]は日本語[にほんご]が好[す]きです。',
                    translation: 'Saya suka bahasa Jepang.',
                    note: '私は menyebut orangnya; 日本語が menyebut hal yang disukai.'
                },
                {
                    kind: 'dialogue',
                    context: 'Membicarakan musik.',
                    ja: 'A：音楽[おんがく]が好[す]きですか。\nB：はい、好[す]きです。',
                    translation: 'A: Apakah Anda suka musik?\nB: Ya, saya suka.',
                    note: 'B tidak perlu mengulang 音楽 karena sudah menjadi konteks pertanyaan.'
                },
                {
                    kind: 'reading',
                    context: 'Profil minat keluarga.',
                    ja: '父[ちち]は本[ほん]が好[す]きです。母[はは]は音楽[おんがく]が好[す]きです。私[わたし]は映画[えいが]が好[す]きです。',
                    translation: 'Ayah suka buku. Ibu suka musik. Saya suka film.',
                    note: 'Setiap orang mendapat は sebagai topik; setiap hal kesukaan mendapat が.'
                }
            ],
            usage: {
                when: 'Gunakan untuk menyatakan minat atau bertanya kesukaan dalam percakapan sopan.',
                nuance: '好き adalah penilaian kesukaan, bukan kegiatan. Suka kopi tidak otomatis berarti selalu meminumnya, dan tidak minum kopi tidak otomatis berarti membencinya.'
            },
            mistakes: [
                {
                    wrong: '音楽[おんがく]を好[す]きです。',
                    right: '音楽[おんがく]が好[す]きです。',
                    reason: 'Dalam pola dasar 好きです, hal yang disukai ditandai が, bukan objek transitif を.'
                }
            ],
            contrast: {
                title: 'Kesukaan dan kegiatan',
                left: {
                    ja: 'コーヒーが好[す]きです。',
                    translation: 'Saya suka kopi.',
                    note: 'Menyatakan penilaian pribadi.'
                },
                right: {
                    ja: 'コーヒーを飲[の]みます。',
                    translation: 'Saya minum kopi.',
                    note: 'Menyatakan kegiatan; kopi menjadi objek を.'
                },
                takeaway: 'Partikel mengikuti predikat: kesukaan 好きです memakai が, kegiatan 飲みます memakai objek を.'
            },
            summary: [
                '好きです menyatakan kesukaan dan termasuk sifat な.',
                'Susun orangは + halが好きです.',
                'Gunakan が pada pola dasar kesukaan; を untuk objek kata kerja seperti 飲みます.'
            ],
            production: {
                prompt: 'Tuliskan bahwa Anda suka musik.',
                sample: '私[わたし]は音楽[おんがく]が好[す]きです。',
                translation: 'Saya suka musik.',
                note: '私は boleh dihilangkan jika jelas Anda yang sedang menyebut minat sendiri.'
            }
        },
        questionFeedback: [
            [
                'を menandai objek kata kerja transitif; 好きです memakai が untuk hal kesukaan dalam pola dasar ini.',
                'で dapat menandai tempat/sarana, bukan hal yang disukai sebelum 好きです.',
                'から menunjukkan asal atau alasan dalam pola lain, bukan penanda hal kesukaan ini.',
                '音楽が好きです menandai musik sebagai hal yang disukai dengan が.'
            ],
            [
                '父は本が好きです menyebut ayah sebagai orang yang menyukai buku.',
                '本です akan mengidentifikasi sesuatu sebagai buku; 好きです menyatakan kesukaan ayah.',
                'Kalimat positif 好きです; penyangkalan akan memakai 好きじゃありません.',
                'Kepemilikan buku memakai 父の本; pola ini menyatakan kesukaan, bukan pemilik.'
            ],
            [
                'Ini menyangkal kesukaan musik, padahal konteks menyatakan Anda menyukainya.',
                'はい、好きです membenarkan bahwa musik disukai dan tidak perlu mengulang 音楽.',
                '嫌いです menyatakan tidak suka, sehingga bertentangan dengan jawaban positif tentang kesukaan.',
                'いいえ、嫌いです menyangkal kesukaan dan menyatakan tidak suka, berlawanan dengan konteks.'
            ]
        ]
    },
    G045: {
        teaching: {
            goal: 'Menyatakan ketidaksukaan dan memahami penyangkalannya.',
            situation: 'Anda menjelaskan selera minuman atau makanan kepada teman.',
            meaning: '嫌いです berarti tidak suka atau membenci menurut kekuatan konteks. Hal yang tidak disukai ditandai が dalam pola dasar. 嫌い termasuk kata sifat な meskipun akhir katanya い; 嫌いじゃありません berarti tidak membenci, belum tentu berarti suka.',
            meaningSpotlight: {
                heading: 'Menyebut hal yang tidak disukai dengan が嫌いです',
                interpretation: "Kalimat tersebut berarti pembicara tidak suka kopi. 私は menunjukkan orang yang memiliki perasaan tersebut, sedangkan コーヒーが menandai hal yang tidak disukai. 嫌い berperilaku sebagai kata sifat な meskipun berakhir dengan bunyi い."
            },
            formation: {
                steps: [
                    {
                        from: '魚[さかな]／嫌[きら]いです',
                        to: '魚[さかな]が嫌[きら]いです。',
                        note: 'Letakkan が setelah hal yang tidak disukai, lalu 嫌いです.'
                    }
                ],
                rows: [
                    {
                        base: 'コーヒー',
                        formed: 'コーヒーが嫌[きら]いです。',
                        note: 'Pernyataan ketidaksukaan yang langsung.'
                    },
                    {
                        base: '嫌[きら]いです。',
                        formed: '嫌[きら]いじゃありません。',
                        note: 'Negatif sifat な menyangkal rasa tidak suka, bukan membuatnya lebih kuat.'
                    }
                ],
                note: 'Jangan membentuk 嫌くない: dasar katanya 嫌い tetap utuh. Untuk melembutkan “tidak begitu suka”, あまり好きじゃありません sering lebih sesuai.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Menyebut selera sendiri secara terus terang.',
                    ja: '私[わたし]はコーヒーが嫌[きら]いです。',
                    translation: 'Saya tidak suka kopi.',
                    note: '嫌いです menyatakan penilaian terhadap kopi, bukan hanya kebiasaan tidak minum.'
                },
                {
                    kind: 'dialogue',
                    context: 'Teman memastikan apakah pembicara tidak suka ikan.',
                    ja: 'A：魚[さかな]が嫌[きら]いですか。\nB：いいえ、嫌[きら]いじゃありません。',
                    translation: 'A: Apakah Anda tidak suka ikan?\nB: Tidak, saya tidak membenci ikan.',
                    note: 'B menyangkal rasa tidak suka; kalimat ini belum menegaskan bahwa ia sangat menyukai ikan.'
                },
                {
                    kind: 'reading',
                    context: 'Catatan selera anggota keluarga.',
                    ja: '弟[おとうと]は魚[さかな]が嫌[きら]いです。私[わたし]は魚[さかな]が好[す]きです。母[はは]はコーヒーがあまり好[す]きじゃありません。',
                    translation: 'Adik laki-laki saya tidak suka ikan. Saya suka ikan. Ibu tidak begitu suka kopi.',
                    note: '嫌いです lebih langsung; あまり好きじゃありません menyampaikan ketidaksukaan yang lebih lunak.'
                }
            ],
            usage: {
                when: 'Gunakan ketika perlu menyatakan ketidaksukaan yang cukup jelas, terutama tentang selera sendiri.',
                nuance: 'Ungkapan ini dapat terdengar tajam, apalagi tentang orang atau sesuatu yang disukai lawan bicara. Pilih bentuk lebih lunak bila itu cocok dengan maksud Anda.'
            },
            mistakes: [
                {
                    wrong: '嫌[きら]くないです。',
                    right: '嫌[きら]いじゃありません。',
                    reason: 'Untuk maksud “tidak membenci”, 嫌い memakai negatif sifat な. Akhir い tidak dibuang seperti sifat い.'
                }
            ],
            contrast: {
                title: 'Tidak suka dan tidak begitu suka',
                left: {
                    ja: '魚[さかな]が嫌[きら]いです。',
                    translation: 'Saya tidak suka ikan.',
                    note: 'Penilaian ketidaksukaan lebih langsung.'
                },
                right: {
                    ja: '魚[さかな]はあまり好[す]きじゃありません。',
                    translation: 'Saya tidak begitu suka ikan.',
                    note: 'あまり dengan bentuk negatif melembutkan penyampaian.'
                },
                takeaway: 'Pilih kekuatan ungkapan sesuai selera yang ingin disampaikan dan hubungan dengan lawan bicara.'
            },
            summary: [
                'Nが嫌いです menyatakan tidak suka dengan cukup langsung.',
                '嫌い adalah sifat な; negatifnya 嫌いじゃありません.',
                'Tidak membenci belum tentu suka; gunakan あまり好きじゃありません untuk nada lebih lunak.'
            ],
            production: {
                prompt: 'Tuliskan bahwa adik laki-laki Anda tidak suka ikan.',
                sample: '弟[おとうと]は魚[さかな]が嫌[きら]いです。',
                translation: 'Adik laki-laki saya tidak suka ikan.',
                note: '弟は adalah orangnya dan 魚が adalah hal yang tidak disukai.'
            }
        },
        questionFeedback: [
            [
                'を bukan penanda hal yang dinilai dalam pola dasar 嫌いです; gunakan 魚が.',
                '魚が menandai ikan sebagai hal yang tidak disukai oleh adik.',
                'で tidak menandai hal yang tidak disukai pada predikat 嫌いです.',
                'に dapat menunjukkan sasaran kata kerja tertentu, tetapi pola 嫌いです di sini memakai が.'
            ],
            [
                '好きです berarti suka; kalimat memakai 嫌いです untuk tidak suka.',
                'Tidak membenci akan memakai 嫌いじゃありません; kalimat ini justru menyatakan 嫌いです.',
                'コーヒーが嫌いです menyatakan pembicara tidak suka kopi.',
                'Tidak minum adalah 飲みません; ketidaksukaan tidak secara otomatis menyatakan kebiasaan minum.'
            ],
            [
                '嫌いじゃありません menyangkal rasa tidak suka dengan pola sifat な yang benar.',
                '嫌い bukan sifat い; jangan membuang akhir い menjadi 嫌くない.',
                'ません mengikuti pangkal kata kerja, bukan langsung kata sifat 嫌い.',
                'な tidak ditempatkan sebelum です dalam predikat dasar, dan bentuk ini juga tidak memberikan penyangkalan yang diminta.'
            ]
        ]
    },
    G046: {
        teaching: {
            goal: 'Menanyakan jenis atau sifat suatu hal dengan どんな.',
            situation: 'Anda ingin tahu jenis buku yang disukai teman dan seperti apa anggota keluarganya.',
            meaning: 'どんな + kata benda meminta jenis, sifat, atau gambaran. どんな本が好きですか menanyakan buku seperti apa, bukan memilih satu buku yang terlihat. Jawaban dapat menyebut ciri seperti 面白い本 atau jenis seperti 歴史の本.',
            meaningSpotlight: {
                heading: 'Menanyakan jenis atau karakter sesuatu dengan どんな',
                interpretation: "Pada kalimat tersebut, どんな langsung menerangkan 本 dan meminta jenis atau sifat buku yang disukai. Pertanyaannya bukan memilih satu buku tertentu, melainkan meminta gambaran, misalnya buku lucu atau buku sejarah."
            },
            formation: {
                steps: [
                    {
                        from: '本[ほん]／好[す]きですか',
                        to: 'どんな本[ほん]が好[す]きですか。',
                        note: 'Letakkan どんな tepat sebelum 本, lalu が好きですか untuk menanyakan jenis yang disukai.'
                    }
                ],
                rows: [
                    {
                        base: '人[ひと]',
                        formed: 'どんな人[ひと]ですか。',
                        note: 'Meminta sifat atau gambaran seseorang.'
                    },
                    {
                        base: '町[まち]',
                        formed: 'どんな町[まち]ですか。',
                        note: 'Meminta ciri kota, bukan lokasi kota.'
                    }
                ],
                note: 'どんな memerlukan kata benda dalam pola ini. Jawaban sifat sebelum kata benda mengikuti kelompoknya: 面白い本 dan 静かな町.'
            },
            examples: [
                {
                    kind: 'sentence',
                    context: 'Mengenal selera baca teman.',
                    ja: 'どんな本[ほん]が好[す]きですか。',
                    translation: 'Anda suka buku seperti apa?',
                    note: 'Pertanyaan mengharapkan jenis atau sifat buku.'
                },
                {
                    kind: 'dialogue',
                    context: 'Menanyakan sifat ibu teman.',
                    ja: 'A：お母[かあ]さんはどんな人[ひと]ですか。\nB：優[やさ]しい人[ひと]です。',
                    translation: 'A: Ibu Anda orang seperti apa?\nB: Beliau orang yang baik hati.',
                    note: '優しい人 menjawab sifat orang, bukan nama atau lokasi ibu.'
                },
                {
                    kind: 'reading',
                    context: 'Pesan tentang tempat tinggal baru.',
                    ja: 'アニさんの町[まち]はどんな町[まち]ですか。私[わたし]の町[まち]は静[しず]かな町[まち]です。公園[こうえん]がたくさんあります。',
                    translation: 'Kota tempat Ani tinggal seperti apa? Kota saya kota yang tenang. Ada banyak taman.',
                    note: '静かな町 memberi gambaran yang diminta; kalimat taman menambah rincian yang mendukung deskripsi.'
                }
            ],
            usage: {
                when: 'Gunakan untuk meminta deskripsi sifat, ciri, atau kategori, termasuk selera dan kesan terhadap tempat.',
                nuance: 'Jawaban tidak harus satu kata sifat. Jenis musik, kategori buku, atau gambaran singkat dapat menjawab selama sesuai kata benda yang ditanyakan.'
            },
            mistakes: [
                {
                    wrong: 'お母[かあ]さんはどんなですか。',
                    right: 'お母[かあ]さんはどんな人[ひと]ですか。',
                    reason: 'Dalam pola sasaran どんな harus menerangkan kata benda; untuk menanyakan sifat ibu sertakan 人.'
                }
            ],
            contrast: {
                title: 'Jenis buku dan pilihan buku',
                left: {
                    ja: 'どんな本[ほん]が好[す]きですか。',
                    translation: 'Anda suka buku seperti apa?',
                    note: 'Meminta jenis atau ciri, misalnya buku sejarah.'
                },
                right: {
                    ja: 'どの本[ほん]が好[す]きですか。',
                    translation: 'Anda suka buku yang mana?',
                    note: 'Meminta memilih buku tertentu dari pilihan yang diketahui.'
                },
                takeaway: 'どんな mencari gambaran; どの memilih satu benda tertentu.'
            },
            summary: [
                'どんなN menanyakan jenis atau sifat N.',
                'Letakkan kata benda tepat setelah どんな.',
                'Jawab dengan deskripsi atau kategori; gunakan どの untuk pilihan benda tertentu.'
            ],
            production: {
                prompt: 'Tanyakan jenis musik yang disukai teman.',
                sample: 'どんな音楽[おんがく]が好[す]きですか。',
                translation: 'Anda suka musik jenis apa?',
                note: '音楽 langsung mengikuti どんな; jawabannya bisa kategori musik, bukan hanya penunjuk benda.'
            }
        },
        questionFeedback: [
            [
                'どこ menanyakan tempat dan tidak menerangkan 本 sebagai jenis buku.',
                'だれ menanyakan orang, bukan jenis atau sifat buku.',
                'いつ menanyakan waktu, bukan jenis buku yang disukai.',
                'どんな本 menanyakan buku seperti apa, sesuai permintaan jenis tanpa memilih satu buku tertentu.'
            ],
            [
                'Lokasi ibu ditanyakan dengan どこ; どんな人 meminta gambaran orangnya.',
                'Jam bangun ditanyakan dengan 何時に起きますか; pertanyaan ini meminta sifat ibu.',
                'どんな人ですか berarti orang seperti apa, sehingga jawabannya dapat menyebut sifat ibu.',
                'Jumlah orang ditanyakan dengan 何人; どんな人 tidak menghitung ibu.'
            ],
            [
                '町はどこですか meminta lokasi kota, bukan gambaran sifatnya.',
                'どんな町ですか tepat meminta deskripsi jenis atau sifat kota.',
                'どの町ですか meminta memilih kota tertentu, bukan menjelaskan seperti apa kotanya.',
                'いつ町に行きますか menanyakan kapan pergi ke kota, bukan ciri kota itu.'
            ]
        ]
    }
};
