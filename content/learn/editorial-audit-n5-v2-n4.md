# Audit editorial Grammar N5 v2 dan N4

Dokumen ini merekam audit pratinjau 25 November 2026 sebelum keputusan rilis. Pemilik Obo kemudian menyetujui hash akhir [Grammar N5 v2 Indonesia](grammar-v2/review-owner-1-7-0.md) dan [paket bilingual N4](n4/review-u01-u20.md) untuk 1.7.0.

| Pratinjau | Pelajaran | Soal pelajaran | Mini-review | SHA-256 konten |
| --- | ---: | ---: | ---: | --- |
| N5 v2 Indonesia | 132 | 528 | 20 | `db828738354af6b0d121e6fe98fc67bec67823afbb67367ce2c1d1cc26d1bfb8` |
| N5 Inggris | 132 | 528 | 20 | `ecf65809c3a7fe9e13eda631578b7e4bbd90b40055f93f4243f6fde154229877` |
| N4 Indonesia dan Inggris | 140 | 560 | 20 | `7fff23535d1e5989143c27fdf880104a3b84dab1908829686f0ee089d3ccd9f0` |

## Temuan yang diperbaiki

- **N5 v2.** Selaraskan contoh dan konteks は, これ dan どれ dengan fungsi yang diajarkan. Perbaiki umpan balik serta pilihan yang tampak sama untuk bentuk 来る di G069 dan G073. Di mini-review Unit 06 dan 09, tulis pilihan bacaan pencacah dalam kana agar perbedaannya terlihat di semua pengaturan. Beri label alternatif pada kalimat Jepang yang sah dalam konteks lain, misalnya di G031, G076 dan G093. Selaraskan kembali teks Inggris dengan sumber Indonesia.
- **N4.** Pertajam penjelasan 予定, ことにする, ことになる, tujuan dengan ために dan ように, tingkat kepastian かもしれない dan はず, serta atribusi sumber dengan によると. Perbaiki pembentukan kausatif dan pasif-kausatif verba す. Samakan konteks, kunci, contoh dan umpan balik di kedua bahasa. Lokalkan pilihan jawaban untuk 21 soal berbahasa Inggris. Di G082 dan G135, samakan contoh Jepang pada diagram Makna dengan sumber pelajaran.
- **Pemeriksaan kedua level.** Semua soal pelajaran dan mini-review dikompilasi dalam dua bahasa. Pemeriksaan regresi memastikan setiap soal memiliki empat pilihan yang berbeda dalam mode Kanji dan Kana. Perbandingan hasil kompilasi juga memastikan ID dan kunci jawaban selaras antara Indonesia dan Inggris.

## Hasil verifikasi

- `npm run learn:preview` dan `npm run build` berhasil. Materi lama yang sudah dibundel di `resources/learn` identik dengan versi sebelumnya.
- `npm test -- --maxWorkers=1 --testTimeout=60000` lulus 381 pengujian. Tiga suite desktop terkait Learn lulus 26 pengujian. Setelah koreksi akhir N4, pengujian layout G078 dan pergantian bahasa lulus kembali.
- `npm run learn:release:check` berhenti pada persetujuan Grammar N5 v2. Pemeriksaan terpisah terhadap pembuat paket N4 dan N5 Inggris juga meminta bukti editorial. Installer tetap pada versi 1.6.1.

## Pemeriksaan yang masih terbuka

- **N5 v2.** Peninjauan awal mencakup soal dan umpan balik G001–G132 serta bagian utama pengajaran. Catatan G001–G066 masih mengecualikan sebagian anotasi, label, bidang warisan, dan rubrik. Catatan G067–G132 mencakup makna, pola, contoh, perbandingan, latihan dan penulisan, dengan pemeriksaan furigana secara tertarget. Keduanya memakai cuplikan sebelum semua koreksi diterapkan. Gerbang membaca bukti independen untuk seluruh 132 ID pada versi akhir dan jejak verifikasi pipeline.
- **N4.** Peninjauan awal mencakup pola dan contoh semua 140 pelajaran, soal dan pilihan, 20 mini-review, serta rujukan empat review kumulatif. Masih perlu pemeriksaan lengkap untuk umpan balik, komponen pengajaran tambahan, serta koreksi akhir dalam dua bahasa. Di kelompok Conditions, Reasons & Purpose, 55 dari 68 soal berkunci B. Beberapa pelajaran memakai kembali distractor yang sama. Perlu meninjau kualitas distraktor dan penyebaran posisi kunci sebelum persetujuan. Paket rilis N4 juga mencakup 900 entri kosakata dan kanji. Konten tersebut sudah melewati kompilasi, dan audit ini belum mencakup evaluasi editorial lengkap atas entri tersebut.
- **Cakupan paket.** Perintah rilis penuh juga meminta bukti editorial untuk N5 Inggris. Sebelum menyertakan mini-review N5 dalam paket, selaraskan lingkup peninjauan dan build rilis. Saat ini ke-20 mini-review N5 hanya dikompilasi pada jalur pratinjau.

Temuan rinci tersedia di `.local/obo-editorial-n5-early.md`, `.local/obo-editorial-n5-late.md`, dan `.local/obo-editorial-n4-grammar.md` di workspace ini.
