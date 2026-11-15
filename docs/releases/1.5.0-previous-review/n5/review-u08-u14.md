# Review editorial independen U08–U14

Guided lessons1.1.1

Tanggal review: 2026-11-13.

Disposisi: **approved** untuk sumber final G047–G095 yang diikat hash di bawah, setelah koreksi yang dicatat dalam laporan ini. Reviewer adalah agen editorial independen `/root/editorial_u08_u14`, bukan penulis awal materi. Ini merupakan review agen, bukan sertifikasi manusia atau penutur asli.

Source SHA-256: 969d2f7fa73f6744c4f08f89199682a4f764a76b4a55329157aec97cc8a089a1

Range SHA-256: cbb8fbfa8a2948316836c880677b278f92c3a12047870e891b68129e537b5730

Hash rentang dihitung dengan memperbarui satu SHA-256 terlebih dahulu dengan byte final `u08-u14.mjs`, lalu byte final `u08-u14-guides.mjs`, tanpa pemisah atau normalisasi. Hash berkas masing-masing:

- `u08-u14.mjs`: `69ec50c839f501fa3805fea4e63eda933248ac9c74c54c0bd900bfe49bfa1f54`.
- `u08-u14-guides.mjs`: `306217be60db133699a98ebdf67574f8e20b59e5bb25cfe0633b52bd5aac1f68`.

## Cakupan pembacaan

Review ini membaca ulang seluruh 49 pelajaran pada byte sumber sesi ini, bukan membawa pengesahan laporan Guided lessons1.1.0. Hash rentang sebelum koreksi sesi ini adalah `630479ad349b04ec1478eb17df8a612510fabc3cf41f8a519f62b175c8b1906e`; laporan lama tidak mengikat byte tersebut. Tidak ada klaim bahwa koreksi dari sesi terdahulu dilakukan oleh reviewer ini.

Semua ID, pola dan fungsi dibandingkan dengan `inventory.json` saat ini. Ke-49 ID berurutan sesuai inventaris: 47 core dan dua bridge, G079–G080. SHA-256 workbook aktual juga diperiksa dan sama dengan `inventory.source.sha256` di atas.

| Unit | ID yang seluruhnya dibaca | Fokus |
| --- | --- | --- |
| U08 | G047–G053 | Permintaan barang, ajakan, daftar/pilihan, ね dan よ |
| U09 | G054–G060 | Harga, penghitung つ/枚/本/個, arah perbandingan |
| U10 | G061–G067 | Lampau positif/negatif verba, nominal dan sifat |
| U11 | G068–G074 | Bentuk kamus/negatif/lampau/biasa, tujuan pergi dan sebelum |
| U12 | G075–G081 | Bentuk て, urutan, contoh kegiatan, とき, ながら dan tawaran |
| U13 | G082–G088 | Permintaan tindakan/negatif, izin, larangan dan kewajiban |
| U14 | G089–G095 | Letak relatif dan lokasi keberadaan |

Pembacaan mencakup judul, formation, explanation, semua pitfalls dan tiga contoh/terjemahan asli setiap pelajaran; seluruh field teaching termasuk goal, situation, meaning, heading/interpretation meaningSpotlight, setiap langkah/baris/catatan formation, tiga contoh berbeda beserta kind/context/ja/translation/note, usage, semua mistakes dan alasannya, kedua sisi contrast beserta takeaway, tiga summary dan semua field production. Penilaian mempertimbangkan ketepatan Jepang, bacaan, terjemahan Indonesia, hubungan dengan konteks, dan apakah alternatif gramatikal tidak keliru ditolak sebagai salah secara mutlak.

Seluruh 147 soal dibaca dengan prompt, stem, empat opsi, kunci dan explanation fallback. Semua 588 penjelasan pilihan diperiksa terhadap opsi aktual. `loadAuthoredLessons()` kemudian diperiksa untuk memastikan setiap `optionFeedback[option.id]` sama dengan penjelasan yang dibaca pada posisi opsi sumbernya, bukan hanya memeriksa keberadaan array `questionFeedback`. Setelah koreksi, tidak ditemukan kunci ambigu atau pemetaan feedback yang salah pada rentang ini. Form/meaning/application tetap memakai tiga ID soal yang sama; semua kunci tetap.

## Koreksi sesi ini

- G048 `teaching.mistakes[0].reason`: yang diganti adalah akhiran ます, bukan pangkal verba. Contoh pembentukan tetap.
- G055 `teaching.formation.note` dan `teaching.usage.nuance`: anotasi hitungan 一つ/二つ/三つ dipisah menjadi `一[ひと]つ` / `二[ふた]つ` / `三[みっ]つ` agar cocok dengan parser Han[kana].
- G064 `teaching.examples[2].translation`: penyangkalan status lampau diterjemahkan sebagai “Saat itu saya bukan pegawai perusahaan”, tanpa menambahkan makna “belum” yang tidak dinyatakan kalimat Jepang.
- G067-Q2 opsi `b`: “bersih dan indah” dipersempit menjadi “bersih” sesuai contoh hotel asli. きれい tidak mengharuskan kedua penilaian itu sekaligus; ID opsi dan kunci `b` dipertahankan.
- G069 `teaching.formation.note` dan `teaching.usage.nuance`: `来る[くる]→来ない[こない]` diperbaiki menjadi `来[く]る→来[こ]ない`, sehingga bacaan eksplisit melekat pada kanji yang tepat.
- G070 `teaching.usage.nuance`: `買い物[かいもの]` diperbaiki menjadi `買[か]い物[もの]`. Bentuk lama membuat Kana menggandakan bagian かい; bentuk final menghasilkan かいもの.
- G078-Q3 feedback opsi `c`: rujukan yang terpotong `す前に` diperbaiki menjadi `話す前に`, sesuai opsi yang benar-benar dipilih.

Tidak ada perubahan ID pelajaran/soal/opsi, kunci jawaban, pola inventaris, keanggotaan core/bridge atau skema. Dialog inline A:/B: dipertahankan karena renderer memiliki normalisasi tampilan sendiri; tidak ada penulisan ulang gaya secara menyeluruh. Prefiks ご pada `ご飯[はん]` memang dipertahankan oleh parser dan tidak memerlukan perubahan.

## Sumber dan keputusan bahasa

- [TUFS, ～とき](https://www.coelang.tufs.ac.jp/mt/ja/gmod/contents/explanation/093.html): diperiksa untuk G079. Bentuk biasa, hubungan waktu Vる/Vた dan pengecualian verba keadaan mendukung penjelasan yang membatasi generalisasi menurut konteks; tidak perlu mengubah soal/kunci.
- [TUFS, しなくともよいと言う](https://www.coelang.tufs.ac.jp/modules/ja/dmod/lp/35_3_5.html): contoh permintaan dan pemberian pembebasan kewajiban mendukung pembedaan G087 dari larangan. Tidak ada perubahan pola.
- [Japan Foundation, よ／ね](https://www.kyozai.jpf.go.jp/kyozai/material/BTS00051/ja/render.do): diperiksa untuk penggunaan informasi baru dan kesepakatan/konfirmasi G052–G053. Contoh kesalahan pada panduan dibaca dalam konteks yang dinyatakan, bukan sebagai larangan semua pemakaian かね atau よね.
- [小学館デジタル大辞泉, 綺麗](https://kotobank.jp/word/%E7%B6%BA%E9%BA%97-480543): makna keindahan dan kebersihan tercatat sebagai pengertian berbeda; ini mendukung pemilihan terjemahan tunggal yang sesuai pada G067-Q2.

Referensi dipakai untuk keputusan yang perlu pemeriksaan, bukan sebagai klaim bahwa penerbit sumber meninjau materi Obo.

## Verifikasi pada sumber final

- Pemeriksaan Node dengan `validateAnnotated` dan `validateTeaching` lulus untuk 49 formation dan 49 panduan. Ke-826 contoh asli, stem yang tidak kosong dan opsi lulus pemeriksaan anotasi; setiap panduan juga memeriksa field Jepang khususnya sendiri.
- Pemeriksaan cakupan/urutan ID, 147 soal, 588 opsi berbeda per soal, kunci yang ada, skill berurutan dan 588 feedback merged yang tepat pada ID opsi lulus. Tidak ada `??` atau karakter pengganti pada objek pelajaran gabungan.
- Audit anotasi prose tidak menemukan bracket bacaan tersisa setelah penguraian sintaks yang didukung; koreksi G070 juga diuji melalui renderer pembacaan aktual.
- `npm run learn:check` lulus: 20 unit, 132 pelajaran, 396 contoh asli, 396 soal, empat bank review berisi 20 soal.
- `npx vitest run tests/learn-script.test.ts` lulus: satu berkas, enam tes, termasuk kedua jalur tampilan G070 yang sebelumnya mereproduksi かいかいもの. Tes integrasi ini dibuat oleh root; reviewer tidak mengubah tes atau registry pembacaan bersama.

Pemeriksaan struktur dan tes melengkapi pembacaan editorial; keduanya bukan bukti sertifikasi penutur asli. Persetujuan ini hanya mengikat dua berkas konten rentang dan workbook yang dinyatakan. Build, seluruh tes aplikasi, pengemasan dan perilaku sesi historis tetap menjadi verifikasi integrasi rilis yang dilakukan terpisah; tidak diklaim telah dijalankan oleh reviewer rentang ini.
