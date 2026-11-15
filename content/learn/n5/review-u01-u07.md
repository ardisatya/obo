# Review editorial independen N5 U01–U07

- Tanggal: 2026-11-12
- Versi: Guided lessons1.1.1
- Disposisi: **approved** untuk G001–G046 pada byte akhir yang diikat hash di bawah; tidak ada temuan material yang belum diselesaikan dalam rentang ini.
- Reviewer: agen AI independen dari penulis materi; bukan sertifikasi manusia atau penutur asli.
- Source SHA-256: db9c619448283b4f0814289af360074564acd92ceec91f10bfe8c6fe3428c2d2
- Range SHA-256: 402060b84273ec108041593e3560ebf3002b84c0af8a8573ac43c65c22ef36f0

Source SHA-256 adalah hash byte workbook aktual `resources/syllabus/JLPT_N5_Canonical_Content_Inventory_v1_0.xlsx`, sama dengan snapshot inventaris saat review. Range SHA-256 dihitung dengan memperbarui SHA-256 terlebih dahulu memakai seluruh byte akhir `u01-u07.mjs`, kemudian seluruh byte akhir `u01-u07-guides.mjs`. Laporan ini menggantikan laporan sebelumnya setelah pembacaan ulang penuh, bukan penerusan persetujuan historis atau review delta saja.

## Cakupan pembacaan

Seluruh 46 pelajaran dibaca sebagai hasil gabungan `scripts/learn-sources.mjs` dan dibandingkan dengan metadata kanonis G001–G046 dalam `inventory.json`: ID, unit U01–U07, pola, tujuan sumber, kelompok core, dan prasyarat. Metadata workbook tidak diubah untuk menyesuaikan materi.

Pembacaan mencakup setiap judul, rumus, penjelasan dasar, peringatan, 138 contoh dasar dan terjemahannya, serta seluruh bidang teaching: tujuan, situasi, makna, heading/interpretation Meaning Spotlight, setiap langkah/baris/catatan pembentukan, 138 contoh kalimat/dialog/bacaan dan konteks/terjemahan/catatannya, penggunaan/nuansa, semua kesalahan/koreksi/alasan, kedua sisi perbandingan dan simpulannya, tiga poin ringkasan, serta tugas menulis/contoh/terjemahan/catatan.

Seluruh 138 soal dibaca: prompt, stem termasuk yang kosong, 552 opsi, kunci, penjelasan fallback, urutan bentuk–makna–penerapan, dan 552 penjelasan per opsi hasil penggabungan. Setiap penjelasan diperiksa terhadap opsi soal sebenarnya, bukan hanya terhadap contoh dalam panduan. Bentuk Jepang, bacaan, terjemahan Indonesia, konteks, keunikan jawaban, dan lingkup klaim gramatikal dinilai secara editorial, terpisah dari pemeriksaan struktur.

- G001–G012: identitas positif/negatif, topik, pertanyaan, hubungan の, tambahan も, penunjuk benda/tempat, dan pilihan どれ/どの. Aturan jarak dibaca dalam konteks penunjukan langsung; pilihan benda, lokasi, dan jenis dibedakan.
- G013–G025: bacaan jam/menit, titik waktu dan rentang, perkiraan, kata kerja sopan positif/negatif, objek, lokasi kegiatan, penerima, frekuensi, dan pertanyaan waktu. Jam, durasi, frekuensi, dan batas waktu tidak disamakan.
- G026–G033: arah/tujuan, kendaraan, teman kegiatan, asal/batas rute, cara bepergian, serta identifikasi subjek. Alternatif に/へ dan に/と yang gramatikal tetap diakui menurut fungsi/konteksnya.
- G034–G046: keberadaan orang/hewan/benda, lokasi keberadaan, daftar や/など, penghitung orang, dua kelompok sifat, kesukaan/ketidaksukaan, dan どんな. Daftar contoh tidak memaksa adanya unsur tambahan; penyangkalan ketidaksukaan tidak disamakan dengan suka.

## Temuan dan koreksi

1. **G002, semua 12 penjelasan per opsi:** tanggapan sebelum koreksi berasal dari contoh guru/pelajar dalam teaching, bukan opsi soal sebenarnya. G002-Q1 bahkan memuji opsi positif `ではあります` dan menolak opsi benar `ではありません`; G002-Q3 menyebut `先生です` pada jawaban yang sebenarnya `いいえ、医者ではありません`. Semua 12 tanggapan diganti dengan penjelasan khusus opsi sebenarnya. Q1 kini membedakan pernyataan pelajar, penyangkalan pelajar, penegasan positif, dan akhiran kata kerja. Q2 membedakan pernyataan positif, pertanyaan, profesi dokter yang tidak disebut, dan penyangkalan insinyur. Q3 menjelaskan masing-masing pasangan はい/いいえ dan predikat dokter positif/negatif.
2. **G036-Q2, opsi d:** opsi menyatakan guru pergi ke kelas, tetapi tanggapan lama menjelaskan `来ます`/datang. Tanggapan kini menjelaskan `行きます`/pergi dan membedakannya dari keberadaan guru dengan `います` pada stem.

Keempat soal itu dibaca kembali setelah koreksi bersama seluruh prompt, stem, empat opsi, kunci dan tanggapannya. Kunci tetap G002-Q1 b, G002-Q2 d, G002-Q3 a, dan G036-Q2 b. Tidak diperlukan perubahan pada pelajaran dasar, opsi, kunci, ID, urutan tujuan, atau schema. Isi dan bahasa Indonesia lain yang sudah tepat dipertahankan. Anotasi salah yang sengaja menjadi contoh kesalahan, seperti `四時[よんじ]` dan `二人[ににん]`, tetap dipertahankan sebagai pembanding yang dijelaskan.

## Referensi yang dikonsultasikan

- `PRODUCT.md`, `docs/learn-content.md`, `docs/learn-guided-authoring.md`, inventaris kanonis, helper authoring dan loader gabungan proyek. Laporan lama dibaca sebagai konteks, bukan pengganti pembacaan ulang.
- [Japan Foundation, Irodori Starter Lesson 3, Grammar Notes L3-14–17](https://www.irodori.jpf.go.jp/assets/data/starter/pdf/X_L03.pdf): perkenalan, pertanyaan, penghilangan topik yang jelas, dan penyangkalan predikat kata benda; mendukung pembedaan positif/negatif yang diperlukan G002.
- [Tokyo University of Foreign Studies, Nですか — 解説](https://www.coelang.tufs.ac.jp/mt/ja/gmod/contents/explanation/003.html): fungsi か dan kecocokan はい/いいえ dengan isi pertanyaan; dipakai memeriksa respons koreksi G002-Q3 dalam konteks dugaan positif.
- [Tokyo University of Foreign Studies, Nでした／Nではありませんでした — 解説](https://www.coelang.tufs.ac.jp/mt/ja/gmod/contents/explanation/004.html): pemeriksaan silang hubungan predikat kata benda positif/negatif dengan bentuk lampau; tidak menambahkan materi lampau ke G002.

## Verifikasi dan batas persetujuan

`npm run learn:check` selesai dengan exit 0: 20 unit, 132 pelajaran, 396 contoh dasar, 396 soal, dan empat bank review masing-masing 20 soal. Pemeriksaan terarah sumber akhir juga lulus: kecocokan ID/unit inventaris untuk 46 pelajaran, `validateTeaching` untuk semua panduan, serta `validateAnnotated` untuk setiap rumus dasar, contoh dasar, stem tidak kosong, dan opsi. Jumlah terverifikasi adalah 138 contoh dasar, 138 contoh teaching, 138 soal, dan 552 pasangan opsi/penjelasan per opsi. Hash rentang dan workbook dihitung dari byte akhir yang benar-benar dibaca.

Validator struktur tidak membuktikan kebenaran bahasa; disposisi di atas berdasarkan pembacaan editorial penuh dan pemeriksaan ulang koreksi. Persetujuan hanya mengikat rentang dan hash di atas. Review ini tidak mencakup persetujuan rentang lain, compiler/renderer, registry bacaan tampilan, installer, atau perilaku aplikasi. `npm test`, `npm run build`, `npm run test:e2e`, dan pemeriksaan desktop menjadi bagian integrasi rilis oleh agen utama. Tidak ada klaim pengujian API langsung, sertifikasi penutur asli, atau status Git.

## Adendum revalidasi sumber — 2026-11-13

- Disposisi: **approved** untuk pengikatan sumber saat ini pada G001–G046; persetujuan editorial penuh bertanggal 2026-11-12 di atas tetap menjadi bukti pembacaan seluruh isi.
- Reviewer adendum: agen AI independen yang melakukan pemeriksaan sumber dan integrasi; bukan penulis materi dan bukan pelaksana pembacaan editorial penuh yang dicatat di atas.
- Versi: Guided lessons1.1.1
- Source SHA-256: 969d2f7fa73f6744c4f08f89199682a4f764a76b4a55329157aec97cc8a089a1
- Range SHA-256: 402060b84273ec108041593e3560ebf3002b84c0af8a8573ac43c65c22ef36f0

Hash rentang dihitung ulang dari seluruh byte `u01-u07.mjs` kemudian `u01-u07-guides.mjs` dan tepat sama dengan rentang yang telah dibaca penuh pada 2026-11-12. Tidak ada perubahan isi dalam kedua file tersebut. Hash workbook saat ini dihitung melalui `readInventory` langsung dari workbook; seluruh hasil pembacaannya tepat sama dengan `content/learn/n5/inventory.json` saat ini, termasuk course ID, versi inventaris, unit, grammar, kosakata dan kanji.

Pemeriksaan independen hari ini membaca seluruh 46 baris metadata kanonis G001–G046 dari workbook saat ini: ID, unit, pola, tujuan, strand, core/bridge, prasyarat serta rujukan textbook/workbook. Setiap baris dibandingkan dengan judul dan pembentukan pelajaran gabungan yang terkait; cakupan dan fungsi yang diajarkan tetap sesuai. Semua 46 tujuan tetap core pada U01–U07, dengan ID dan prasyarat yang dipertahankan. Ini merupakan revalidasi metadata sumber terhadap rentang editorial yang byte-nya tidak berubah, bukan klaim pembacaan ulang seluruh penjelasan, contoh atau soal pada hari ini.

Arsip `docs/releases/1.4.1-previous-review/inventory.json` memiliki sumber yang lebih lama, SHA-256 `8ee0be039c9d09e6950d67fc2c60758d59c3acf522d3569e1a3dd0ae803874a3`, bukan workbook `db9c619448283b4f0814289af360074564acd92ceec91f10bfe8c6fe3428c2d2` yang disebut dalam review 2026-11-12. Dibandingkan dengan arsip lebih lama tersebut, hanya 19 nilai `pattern` dalam G001–G046 berbeda; semuanya menambahkan spasi/pemisah `+` pada rumus yang sama. Seluruh metadata grammar lain dalam rentang ini, seluruh unit, course ID/versi, kosakata dan kanji tetap sama. Nilai pola saat ini juga telah dibaca langsung bersama pembentukan materi, bukan disetujui hanya dari normalisasi teks.

Agen integrasi utama melaporkan perbandingan langsung sebelum memperbarui inventaris: seluruh bidang semantik inventaris saat itu dan hasil workbook saat ini sama. Tidak ada salinan byte workbook atau snapshot inventaris `db9c619…` yang dipertahankan untuk diverifikasi ulang oleh reviewer adendum; karena itu adendum ini tidak mengklaim pemeriksaan independen kesamaan kedua workbook tersebut. Provenans dan hash historis di bagian atas sengaja dipertahankan. Dasar pengikatan baru adalah pembacaan sumber saat ini, kecocokan metadata G001–G046 dengan materi, dan hash rentang persetujuan penuh yang persis tetap.

Adendum tidak memperluas persetujuan editorial ke rentang lain, registry bacaan, compiler, renderer atau installer. Bukti uji dan pemeriksaan paket rilis dicatat terpisah oleh integrasi rilis.


## Exact-byte carry-forward for application 1.5.0

Guided lessons1.1.2

Revalidated: 2026-11-14 by independent editorial agent /root/release_grammar_review.

Disposition: **approved** for the unchanged exact range; the historical full editorial read above remains the basis of linguistic approval. This addendum does not claim a fresh full reread of G001–G046.

Source SHA-256: 969d2f7fa73f6744c4f08f89199682a4f764a76b4a55329157aec97cc8a089a1

Range SHA-256: 402060b84273ec108041593e3560ebf3002b84c0af8a8573ac43c65c22ef36f0

Both current range files were hashed in order (original then guide), and the exact combined hash is identical to the historical approved report archived at docs/releases/1.5.0-previous-review/n5/review-u01-u07.md. The workbook bytes independently hash to the same source SHA-256 as the preceding 1.1.1 revalidation. No original lesson, guide, question, key or feedback field in this range changed. The content version advances because other ranges changed for this release; it does not imply a new curriculum or linguistic reread of this unchanged range. No native-human certification is claimed.
