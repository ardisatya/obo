# Review editorial independen U08–U14

Guided lessons1.1.0

Disposisi: **approved** untuk G047–G095 setelah koreksi. Review ini dilakukan oleh agen Codex yang berbeda dari penulis rentang; ini bukan sertifikasi manusia atau penutur asli.

Range SHA-256: e6e77a59d08711266a6ce2a3b2992a9f6f4475d96dba30e1159c1c35acef1d8d

Hash dihitung dengan memperbarui SHA-256 terlebih dahulu dengan byte final `u08-u14.mjs`, kemudian byte final `u08-u14-guides.mjs`.

## Cakupan dan keputusan

Inventaris G047–G095 dibandingkan dengan 49 pelajaran dan panduan yang bersesuaian. Pembacaan editorial mencakup seluruh field teaching: tujuan, situasi, makna, langkah dan baris pembentukan, tiga contoh dan terjemahannya, penggunaan, kesalahan, kontras, ringkasan, serta produksi. Juga ditinjau penjelasan dan contoh asli, seluruh 147 soal, 588 opsi, kunci, dan 588 feedback pilihan, termasuk urutan bentuk, makna, dan penerapan. Pemeriksaan mempertimbangkan ketepatan bahasa Jepang dan terjemahan Indonesia, konteks, makna pengecoh, keunikan jawaban, urutan feedback, cakupan core/bridge, dan perbedaan antara kalimat, dialog, dan bacaan.

- U08 G047–G053: permintaan, ajakan, daftar/pilihan, serta nuansa ね dan よ.
- U09 G054–G060: harga, penghitung, dan arah perbandingan.
- U10 G061–G067: bentuk lampau positif dan negatif untuk verba, nominal, dan sifat.
- U11 G068–G074: bentuk biasa, tujuan kegiatan, dan hubungan waktu sebelum.
- U12 G075–G081: bentuk て/た, urutan, contoh kegiatan, とき, ながら, dan tawaran bantuan; G079–G080 tetap bridge.
- U13 G082–G088: permintaan, izin, larangan, pembebasan kewajiban, dan kewajiban.
- U14 G089–G095: letak relatif dan keberadaan benda, orang, atau hewan.

## Koreksi penting

Stem dan penjelasan Jepang yang rusak direkonstruksi sesuai maksud soal dan pilihan yang ada; G056-Q3 serta empat opsi G075-Q3 dibangun kembali, dan prompt rusak G074-Q3, G083-Q3, dan G088-Q3 diperbaiki. Feedback rusak pada G062, G065–G067, G075, dan G095 ditulis kembali; feedback G056-Q3 dan G089-Q2 disejajarkan dengan urutan pilihan. Pada G087, pengecoh dan contoh kesalahan yang menolak bentuk percakapan ないでもいい diganti, dan catatan kini mengakui alternatif tersebut. G051 menggunakan contoh kesalahan yang benar-benar salah dalam konteksnya; penjelasan pembanding G059, konteks dialog G075, dan judul kontras G084 diperjelas. Anotasi variasi bacaan pada formation G057 dipisah agar aman untuk ruby.

## Verifikasi dan sumber

Pemeriksaan Node pada byte final memastikan 49 ID sesuai urutan inventory, 49 formation lulus `validateAnnotated`, 49 panduan lulus `validateTeaching`, 147 soal memiliki empat opsi berbeda dan kunci yang ada, serta setiap soal memiliki empat feedback berbeda dan tidak kosong. Sebanyak 826 contoh, stem tidak kosong, dan opsi asli lulus `validateAnnotated`; tidak ada rangkaian `??` atau karakter pengganti pada rentang ini. Pemeriksaan bentuk tidak menggantikan pembacaan editorial dan tidak membuktikan bahwa setiap ungkapan adalah satu-satunya alternatif yang mungkin.

Japan Foundation [Irodori, penjelasan なくてもいい](https://www.irodori.jpf.go.jp/assets/data/pre-intermediate/pdf/ZZ_L08.pdf) mendukung pembentukan dan makna tidak wajib pada G087; [Marugoto, penjelasan pengajaran](https://marugoto.jpf.go.jp/teacher/qateaching/) membantu peninjauan nuansa partikel akhir. Pengesahan ini terbatas pada isi dua berkas rentang di atas; integrasi compiler, UI, dan pengujian aplikasi merupakan review terpisah.
