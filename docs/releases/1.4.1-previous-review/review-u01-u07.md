# Review editorial guided N5 U01–U07

- Versi: Guided lessons1.1.0
- Disposisi: **approved** untuk G001–G046 pada byte sumber yang diidentifikasi di bawah.
- Reviewer: agen AI independen yang tidak menulis panduan ini; bukan sertifikasi manusia atau penutur asli.
- Range SHA-256: f5c8566f2668c5a04d3e7be320e32f6bd2ef3e94c8f4e3b44bff8c8afb3905f7

Hash dihitung dengan memperbarui SHA-256 terlebih dahulu memakai seluruh byte `u01-u07.mjs`, kemudian seluruh byte `u01-u07-guides.mjs`.

## Cakupan dan keputusan

Meninjau semua 46 panduan G001–G046: tujuan, situasi, makna, setiap langkah dan baris pembentukan, ketiga contoh beserta konteks/terjemahan/catatannya, penggunaan, kesalahan dan koreksi, kedua sisi kontras, ringkasan, serta produksi. Juga dibaca seluruh 138 soal sumber beserta prompt, stem, 552 opsi, kunci, penjelasan fallback, dan 552 tanggapan opsi panduan. Tinjauan menilai susunan bentuk–makna–penerapan, ketepatan terjemahan dan nuansa bahasa Indonesia, keterbedaan kalimat/dialog/bacaan, serta kecocokan masing-masing tanggapan dengan opsi dan maksud soal. ID dan urutan 46 sasaran cocok dengan unit U01–U07 pada inventaris.

- G001–G012: identitas, topik, kepemilikan, penunjuk dan pertanyaan pilihan; batasi interpretasi jarak pada penunjukan langsung.
- G013–G025: jam, titik dan rentang waktu, perkiraan, kata kerja sopan, objek, lokasi kegiatan, sasaran dan frekuensi; bedakan jam dengan durasi.
- G026–G033: arah/tujuan, kendaraan, teman perjalanan, asal, batas, cara, dan identifikasi subjek; pilihan partikel alternatif tetap diakui bila konteks memperbolehkan.
- G034–G046: keberadaan, daftar contoh, penghitung orang, sifat dan kesukaan; perbedaan orang/benda, fungsi や dan kelompok sifat dipertahankan dengan lingkup yang sesuai.

Perbaikan selama audit ini:

1. Mengganti penjelasan fallback yang rusak oleh tanda tanya dalam soal G026–G046 dengan penjelasan spesifik opsi benar dari panduan yang bersesuaian, dan memulihkan partikel arah dan kelompok sifat pada dua prompt yang rusak.
2. G005-Q2: tanggapan opsi “guru dan buku” kini membahas と, sesuai opsi tersebut, bukan か.
3. G007-Q2 dan G008-Q2: prompt kini menyatakan konteks penunjukan langsung dan posisi benda sehingga pilihan yang menyebut jarak memiliki dasar.
4. G022-Q3: soal penerapan diganti ke belajar di rumah agar tidak mengulang soal pembentukan secara identik; keempat tanggapan opsi disesuaikan.
5. Menambahkan furigana pada seluruh rumus `formation` sumber yang mengandung kanji: G013, G025–G027, G039, dan G044–G045. Rumus dan urutan tujuan tetap sama.

Catatan review sumber sebelum panduan telah mencatat koreksi sebelumnya pada G003, G004, G028, G038, dan G045; persetujuan ini adalah review baru terhadap versi bersama panduan, bukan penggunaan ulang hash lama.

## Referensi dan pemeriksaan

- Inventaris kanonis proyek `content/learn/n5/inventory.json`, `docs/learn-guided-authoring.md`, dan kedua berkas rentang di atas.
- [Japan Foundation, Irodori grammar worksheets](https://www.irodori.jpf.go.jp/assets/data/resources/Grammar_Worksheets_Y.pdf): contoh や dan など mendukung pembacaan daftar sebagai contoh; review tidak menyimpulkan bahwa unsur tambahan pasti ada.
- [Japan Foundation, Marugoto Starter vocabulary index](https://marugoto.jpf.go.jp/assets/docs/download/starter_c/MarugotoStarterCompetencesVocabularyIndex2_CNT.pdf): memuat きらい dan きれい sebagai kelompok な, membantu pemeriksaan G042–G045.
- Node memuat 46 pelajaran dan 46 panduan; `validateTeaching` lulus untuk setiap panduan dan `validateAnnotated` lulus untuk setiap rumus sumber, contoh sumber, stem tidak kosong, serta opsi. Diperiksa tiga soal per pelajaran, empat opsi berbeda dengan kunci yang ada, 552 tanggapan tidak kosong, dan pemindaian seluruh string untuk kerusakan `??`, karakter pengganti, dan placeholder partikel terisolasi.

Persetujuan ini berlaku untuk materi rentang dan hash di atas; verifikasi integrasi, aplikasi, dan seluruh suite tetap menjadi tanggung jawab integrasi proyek.

## Addendum 2026-11-11 — delta G001 Meaning Spotlight

- Versi: Guided lessons1.1.0
- Disposisi saat ini: **approved** untuk byte rentang saat ini melalui review delta G001 berikut dan penerusan persetujuan historis atas materi yang terbukti tidak berubah.
- Reviewer delta: agen AI independen dari penulis perubahan; bukan sertifikasi manusia atau penutur asli.
- Range SHA-256: 943d8a621650188da61954bd81a1e7894e781ee00ec7901209decc95de8cd55f

Bagian sebelum addendum ini dipertahankan sebagai laporan historis lengkap dengan cakupan dan hash `f5c8566f2668c5a04d3e7be320e32f6bd2ef3e94c8f4e3b44bff8c8afb3905f7`. Ini bukan klaim pembacaan ulang 46 panduan. Baseline tepatnya tersedia di `.impeccable/review/meaning-spotlight-baseline/`; hash baseline dihitung ulang dan cocok dengan persetujuan historis. Hash saat ini di atas dihitung memakai byte sumber asli lalu byte panduan, dalam urutan yang sama.

Perbandingan objek panduan yang diimpor menemukan perubahan hanya pada `G001.teaching.goal`, `situation`, `meaning`, dan penambahan `meaningSpotlight`. Seluruh objek G002–G046, semua bidang pengajaran G001 lainnya, serta seluruh `questionFeedback` identik dengan baseline. Byte `u01-u07.mjs` juga identik. Karena itu, persetujuan historis diteruskan untuk 45 panduan yang tidak berubah, sisa pengajaran G001, seluruh 138 soal beserta 552 opsi/kunci/penjelasan, dan seluruh 552 tanggapan opsi. Materi itu tidak disertifikasi ulang sebagai review penuh baru.

Review baru membaca empat bidang G001 yang berubah bersama seluruh konteks pengajaran G001, tiga contoh, tiga soal, opsi/kunci, dan 12 tanggapannya. Situasi perkenalan kelas cocok dengan contoh tetap `私[わたし]は学生[がくせい]です。` dan terjemahan “Saya seorang pelajar.” Interpretasi menjelaskan pembicara dan status pelajarnya secara tepat, serta membedakannya dari kegiatan belajar tanpa menambahkan informasi tersirat. Makna dibatasi oleh “dalam contoh ini”; pekerjaan dan kebangsaan sesuai contoh serta pembentukan yang sudah ada. Penjelasan tidak menggeneralisasi semua pemakaian です sebagai identitas atau mewajibkan padanan “adalah”. Tidak ada langkah pembentukan atau prasyarat baru dalam Makna.

Interpretasi dan fungsi masing-masing terdiri dari dua paragraf; totalnya 108 kata menurut pemisahan spasi (sekitar target 110–150 kata), cukup moderat untuk uji G001. Kutipan Jepang baru `私[わたし]` dan `学生[がくせい]` memakai bacaan yang tepat dan anotasi ruby literal. Tidak ada HTML, romaji, kerusakan encoding, atau metadata penilaian baru. Pemeriksaan terarah `validateTeaching` G001, anotasi kedua cuplikan Jepang, bentuk dua paragraf, dan identitas baseline lulus. Suite integrasi tidak dijalankan dalam review editorial ini.

Referensi primer yang benar-benar dikonsultasikan untuk delta:

- [Japan Foundation, Irodori Starter, Lesson 3, Grammar Notes, L3-14](https://www.irodori.jpf.go.jp/assets/data/starter/pdf/X_L03.pdf): Nです/N1はN2です dalam perkenalan, acuan 私, dan penghilangan informasi yang jelas dari konteks; mendukung kecocokan situasi dan interpretasi tanpa mewajibkan pengulangan 私.
- [Tokyo University of Foreign Studies, NはNです — 解説](https://www.coelang.tufs.ac.jp/mt/ja/gmod/contents/explanation/002.html): contoh identitas/status 学生 dan pekerjaan 先生 mendukung pembacaan predikat kata benda yang dipakai di G001. Rincian は/が tidak ditambahkan ke Makna.

Tidak ditemukan perbaikan editorial material yang diperlukan sebelum persetujuan delta. Verifikasi UI, bundel, manifest persetujuan, dan suite proyek tetap menjadi tanggung jawab integrasi.
