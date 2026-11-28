# Obo

## Pratinjau English, Furigana, dan N4

Jalankan `npm run build:local`, lalu `npm start` untuk membuka pratinjau. Pilih **Bahasa Indonesia** atau **English** di Pengaturan. Learn membuka N4 Unit 01 **生活の変化** dalam kedua bahasa, dengan enam materi Grammar, 35 kosakata, dan delapan kanji. Sakelar **Furigana** berlaku di ketiga jalur. Pada soal bacaan, anotasi muncul setelah jawaban disimpan.

`npm run learn:release:check` memverifikasi persetujuan materi N5 v2 dan N4 dalam bahasa Indonesia dan Inggris. Build reguler memakai sumber N5 lama untuk pengujian kompatibilitas. `npm run dist` mengemas rilis bilingual tanpa fitur Percakapan.

Peta cangkang dan kontrak pengisian Grammar v2 tersedia di [docs/grammar-shells.md](docs/grammar-shells.md). `npm run learn:publish:grammar` memverifikasi bukti editorial untuk materi N5 v2, termasuk persetujuan pemilik proyek atas hasil kompilasi yang tepat.

Aplikasi desktop Windows untuk membaca EPUB bahasa Jepang, mempelajari Grammar N5 dan N4, mencari kosakata secara offline, menghafalnya dengan flashcard FSRS, dan meminta penjelasan melalui OpenRouter.

## Memulai

Obo menggunakan ikon **Page Loop** yang dipilih: simbol “o” mint dengan lipatan halaman putih pada bidang charcoal. Ikon diterapkan pada aplikasi Windows, taskbar/jendela, shortcut dan installer. Sumber serta ukuran ekspornya tersedia di `assets/branding/`; jalankan `npm run icon:export` untuk mengekspor ulang dari mockup yang disetujui.

1. Jalankan installer `release/1.7.1/Obo Setup 1.7.1.exe`, lalu buka Obo. Lihat [catatan rilis 1.7.1](docs/releases/1.7.1.md) untuk perubahan dan checksum.
2. Pilih **Pilih file EPUB** atau tarik file `.epub` ke jendela. Atur **Nama tampilan**, lalu pilih **Simpan & buka**. **Coba dengan bacaan pendek** langsung membuka buku contoh.
3. Klik karakter Jepang untuk membuka kamus. Blok teks untuk meminta penjelasan AI.

Di Windows, Obo menyimpan progres, salinan EPUB, Hafalan, pengaturan, dan penjelasan AI di folder `OboData` di samping `Obo.exe`. Lokasinya ditampilkan di **Pengaturan → Penyimpanan & atribusi**. Pilih folder instalasi yang dapat ditulis oleh akun Windows kamu. Menghapus buku dari Perpustakaan menghapus salinan lokal dan riwayatnya, sementara file aslinya tetap ada.

Tutup Obo sebelum memasang ulang. Installer menyimpan profil sebelumnya di folder `Obo-data-backup-1`, `Obo-data-backup-2`, dan seterusnya di sebelah folder instalasi. Obo membuat profil kosong saat dibuka. Profil dari Obo 1.6.0 dan versi sebelumnya tersedia di `%APPDATA%\Obo`.

Layar awal mengikuti **Focus Switch**, dengan area buka EPUB di tengah dan tab **Perpustakaan–Learn–Hafalan** pada toolbar. Klik **Perpustakaan** untuk langsung membuka halaman utama Reading/daftar buku. **Pilih file EPUB** atau **Buka EPUB** tersedia di halaman tersebut; toolbar tidak lagi memakai dropdown perpustakaan. Hafalan tetap bisa dibuka sebelum ada EPUB. Nama tampilan buku tersimpan secara lokal, maksimal 200 karakter; impor ulang file yang sama membuka buku yang sudah ada tanpa mengganti nama atau posisi bacanya. Membatalkan dialog tidak menambahkan buku.

## Pengaturan Calm Overview

Buka ikon **Pengaturan** untuk mengatur tema dan tipografi, memilih file konfigurasi AI, mengaktifkan atau mengimpor kamus offline, serta melihat lokasi data dan atribusi dalam satu halaman. Perubahan disimpan otomatis. Tombol **Kembali** atau **Esc** mengembalikan bacaan atau sesi hafalan sebelumnya. Halaman mendukung mode gelap dan isi bergulir pada jendela kecil.

Kartu Pengaturan memiliki satu area gulir untuk judul, semua bagian dan footer. Kontrol Tampilan serta isi **Lisensi & sumber** bisa digulir sampai terlihat utuh, tanpa terpotong di antara header dan footer yang diam. Toolbar utama tetap tersedia selama menggulir.

## Context Peek

Klik kosakata untuk melihat arti kamus, bentuk kata, dan kutipan sumber dengan kata yang diklik disorot. Gunakan panah entri untuk memilih hasil kamus lain. Status dek dan tombol simpan mengikuti entri yang dipilih. Kata yang sudah tersimpan dapat ditambahkan ke dek lain. Popup mendukung tema terang/gelap dan menggulirkan isi panjang sambil mempertahankan tombol aksi. Blok kalimat tetap menampilkan satu tombol **Jelaskan dengan AI**.

Klik harus mengenai karakter teks agar kamus terbuka. Klik ruang kosong menutup tooltip tanpa mencari kata terdekat. Deteksi posisi mengikuti kotak karakter, termasuk sisi kanan huruf, furigana dan karakter gabungan; sorotan dan sumber kosakata tetap mengikuti posisi teks asli.

## Simpan kosakata

Dialog **Simpan kosakata** memakai Focused Save: periksa kata, bacaan, bentuk dalam sumber dan kutipan yang ditandai; edit arti lalu pilih atau buat dek. **Buat arti Indonesia** hanya mengirim kosakata yang diedit dan bacaannya ke AI untuk menghasilkan padanan singkat berbahasa Indonesia. Kalimat sumber tidak dikirim lewat fitur ini; konteks tetap ditampilkan dan disimpan secara lokal bersama kartu. Penjelasan AI pada reader tetap mendukung konteks kalimat. Hasil AI bisa dibatalkan atau diedit sebelum **Simpan kartu**.

## Dialog deck

**Buat dek** memakai Focus Dialogs: masukkan nama dan lihat ringkasan jadwal bawaan. **Pengaturan dek** mengelompokkan jadwal harian dan ritme belajar; interval maksimum serta 34 bobot FSRS tersedia di bagian lanjutan. Perubahan disimpan lewat **Simpan pengaturan**. Optimasi tetap lokal dan hasilnya diterapkan secara eksplisit. Header dan tombol aksi tetap terjangkau saat isi dialog digulir pada jendela kecil.

## Menghafal kosakata

Halaman **Hafalan** memakai Study Workspace: pilih dek pada panel kiri, lalu cari atau edit kartu lewat tabel kosakata di kanan. Saat review, jawaban yang sudah dibuka tampil di kiri dan konteks asal bacaan di kanan. Kata dalam konteks diberi penanda; gunakan **Kembali ke bacaan** untuk membuka sumbernya. Empat tombol penilaian tetap tersedia di bagian bawah, termasuk pada jendela kecil.

1. Klik kata di halaman reading, lalu pilih **Simpan ke deck** pada entri kamus yang sesuai. Untuk kata yang tidak ditemukan, pilih **Tambah kosakata manual**.
2. Periksa kosakata, bacaan, arti, dan kata yang muncul dalam kutipan. Pilih dek atau buat dek baru, lalu tekan **Simpan kartu**. Arti kamus bawaan berbahasa Inggris; kamu dapat mengeditnya atau menekan **Buat arti Indonesia** untuk memakai AI.
3. Buka **Hafalan**, pilih dek, lalu **Mulai hafalan**. Kartu menampilkan kosakata Jepang terlebih dahulu. Tekan **Spasi** untuk membuka jawaban, lalu **1 / 2 / 3 / 4** untuk **Ulangi / Sulit / Baik / Mudah**. Interval berikutnya ditampilkan pada setiap pilihan.

FSRS-7 mengatur jadwal berdasarkan penilaianmu. Pengaturan tiap dek mencakup retensi, batas kartu harian, langkah belajar, awal hari, variasi interval, dan 34 bobot. Bawaan: retensi 90%, 20 kartu baru per hari, review tanpa batas, langkah belajar 1 dan 10 menit, serta awal hari pukul 04.00 waktu lokal. **Urungkan terakhir** mengembalikan penilaian terakhir dalam sesi aktif.

Kata yang sama dalam satu dek menambahkan konteks tanpa menghapus arti yang sudah kamu edit atau mereset progres. Kata yang sama di dek lain memiliki jadwal terpisah. Kartu dapat diedit, dipindah, ditangguhkan, atau dihapus. Penanda kosakata tersimpan muncul pada bacaan, sementara salinan konteks tetap tersedia jika buku dihapus.

**Pengaturan dek → Mulai optimasi lokal** melatih bobot dari riwayat review di komputer ini. Kamu dapat membatalkan, meninjau hasil, lalu menerapkannya secara eksplisit. Jika riwayat belum memadai atau belum menghasilkan bobot baru, pengaturan tetap digunakan. Perubahan pengaturan memengaruhi review berikutnya dan tidak menjadwalkan ulang seluruh kartu. Fitur ini berdiri sendiri; impor/ekspor Anki dan sinkronisasi cloud belum tersedia.

## Belajar di Learn

Learn menyediakan tab **Grammar**, **Kosakata**, dan **Kanji**, masing-masing dengan posisi belajar tersimpan. Seluruh **20 unit** siap dipelajari: 800 kosakata (delapan sesi berisi lima kata per unit) dan 100 kanji (satu sesi lima karakter per unit), dengan dua soal per materi. Tampilan target kata/kanji tetap terlihat; **Tampilkan bacaan** bekerja terpisah dari pilihan Kana pada Grammar.

Homepage **Kosakata Jepang** memakai **Session Focus**: pilih salah satu dari 20 unit lewat pemilih unit. Setiap unit menampilkan delapan sesi berisi lima kata, status sebenarnya dan pratinjau kata/contoh. Sesi pertama yang belum selesai dipilih saat halaman dibuka; klik sesi atau kata hanya mengubah pratinjau. **Mulai / Lanjutkan / Buka Sesi** membuka materi atau melanjutkan latihan yang tersimpan. Gunakan panah atas/bawah atau Home/End untuk memilih sesi; pada jendela kecil daftar sesi dan pratinjau tersusun ke bawah. Katalog Kanji memakai bahasa komponen yang sama, dengan lima karakter dan pratinjau bacaan kontekstual.

Materi Kosakata memakai **Word Spotlight**: kata, bacaan dan arti berada di tengah; **Tampilkan bacaan** membuka bacaan yang awalnya tersembunyi. Penggunaan dan contoh dalam bidang biru memakai konten asli. Pilih kapsul kata atau **Sebelumnya/Materi berikutnya** untuk berpindah; panah kiri/kanan atau Home/End bekerja pada kapsul. **Latihan sesi (10 soal)** hanya muncul pada kata terakhir, menggantikan Materi berikutnya. Tombol tandai dipelajari dan latihan per kata dihapus. Mulai atau melanjutkan latihan mencatat materi sebagai dipelajari; setiap kata selesai setelah kedua soalnya dijawab. Navigasi kata hanya menyimpan posisi. **Tambah ke Hafalan** tetap memerlukan konfirmasi. Pengaturan/perpindahan tab mempertahankan bacaan dan gulir; restart memulihkan kata atau latihan tersimpan. Status selesai dan nilai mengikuti progres sebenarnya. Materi individual tidak menampilkan kontrol sesi atau latihan per kata; referensi Inggris menampilkan bacaan sumber tanpa aksi belajar/impor.

Latihan Kosakata memakai **Question Spotlight**: konteks sesi dan jumlah soal terjawab berada di atas soal, kalimat Jepang dan empat pilihan. Pilih jawaban untuk langsung menyimpannya; jawaban tersimpan tidak dapat diubah. Pembahasan muncul di dekat pilihan, **Soal berikutnya** tersedia setelah jawaban tersimpan, dan **Sebelumnya** membuka kembali soal terdahulu. Progres menghitung jawaban, bukan jumlah jawaban benar. Setelah restart, latihan yang belum selesai dibuka pada soal pertama yang belum dijawab; percobaan individual lama tetap memakai judul dan dua soal aslinya. Pada soal terakhir, **Soal berikutnya** berubah menjadi **Kembali ke unit**, aktif setelah jawaban tersimpan. Setelah seluruh soal dijawab, **Tambah ke Hafalan** berada di footer yang sama, di samping tombol utama. Hasil lengkap tetap menampilkan nilai tersimpan dan **Ulangi latihan**; impor Hafalan tetap memerlukan konfirmasi. Pada jendela kecil, pilihan tersusun ke bawah dan seluruh halaman dapat digulir. Font Jepang dan UI tetap tersedia offline; Kanji memakai varian **Kanji Spotlight** dengan karakter Jepang yang diperbesar; Grammar mempertahankan alurnya sendiri.

Materi Kosakata dan Kanji selesai setelah mulai/melanjutkan latihan mencatatnya dipelajari dan kedua soalnya dijawab, termasuk jika jawaban belum tepat. Navigasi materi hanya menyimpan posisi. **Latihan sesi** muncul pada materi terakhir dan membuka sepuluh soal tersimpan. Sesi yang belum selesai menyimpan jawaban dan memberi progres pada materi yang sudah memenuhi kedua syarat. **Tambah ke Hafalan** memakai **Focus Confirm Session**: periksa daftar materi, jumlah dan konteksnya, lalu pilih satu dek tujuan dan konfirmasikan. Aksi pada materi mengimpor satu item; aksi pada sesi latihan selesai mengimpor seluruh item sesinya. Dek Kosakata N5/Kanji N5 dibuat hanya jika diperlukan setelah konfirmasi. Impor ulang mempertahankan suntingan, jadwal dan riwayat kartu. Kartu kanji menampilkan karakter dan kata contoh sebelum membuka bacaan kontekstual. Keduanya memakai FSRS dan **Urungkan terakhir** yang sama; sumber Learn dapat dibuka kembali melalui **Buka materi**.

Untuk melihat hasil edit konten dari project, tutup aplikasi lokal lalu jalankan `npm start`. Obo memvalidasi dan menyiapkan preview terbaru dari file `.mjs` setiap kali dibuka melalui perintah ini. Jika perlu membangun ulang kode aplikasi lokal, jalankan `npm run build:local` terlebih dahulu. Preview ditulis ke `.obo-preview/learn/n5.json`, terpisah dari materi rilis; installer lama tidak membaca file project. `npm run build` tetap memerlukan review editorial sebelum membuat materi untuk rilis.

Seluruh132 materi N5 memakai tujuh halaman **Guided Lesson**: Makna, Pola, Contoh, Penggunaan, Perbandingan, Latihan, dan Ringkasan. Pilih melalui **Isi materi** atau tombol kembali/lanjut di bawah isi. Contoh memakai label mint, dengan kalimat Jepang dan terjemahan berdampingan tanpa latar sorotan; pada jendela kecil keduanya tersusun ke bawah. Pilih Kanji atau Kana melalui toggle Kana pada materi atau Pengaturan / Materi grammar. Kana mengganti kanji dengan bacaannya, sementara katakana tetap. Pilihan tersimpan setelah restart; lesson tidak memakai romaji.

Pilih **Latihan** pada Isi materi, lalu **Mulai latihan** untuk membuka latihan bentuk/makna/penerapan satu soal setiap kali. Setelah menjawab, pembahasan pilihanmu muncul di dekat soal; gunakan **Soal sebelumnya** untuk melihat kembali atau lanjut ke soal berikutnya, lalu **Ringkasan**. Pilihan yang sudah dijawab tidak dapat diubah; **Ulangi latihan** membuat percobaan baru. Ringkasan memuat tiga poin, contoh pengingat, nilai terakhir/terbaik dan progres materi. Bagian **Kalimatmu** merupakan latihan mandiri tanpa penilaian otomatis. Mulai atau melanjutkan latihan mencatat materi sebagai dipelajari; semua soal tetap harus dijawab untuk menyelesaikannya. Draf hanya bertahan selama materi terbuka, termasuk saat membuka Pengaturan; menutup atau mengganti materi menghapus draf. Membaca bagian, mengganti mode Kanji/Kana, atau memilih **Materi berikutnya** tidak menandai materi selesai. Alur review kumulatif tetap seperti sebelumnya.

Halaman unit Grammar memakai **Unit Workspace**: daftar materi di kiri dan pratinjau pola, bentuk, contoh dalam mode Kanji/Kana serta terjemahan di kanan. Pilih grammar, lalu **Buka materi** untuk masuk ke pelajaran. Memilih baris pratinjau tidak mengubah posisi pelajaran yang dijeda. Gunakan tab **Kosakata** atau **Kanji** di navigasi Learn untuk berpindah jalur, lalu pilih unitnya. Metadata N5/nomor unit/jumlah materi dan baris pintasan/keterangan tambahan di halaman unit Grammar sudah dihapus. Arrow/Home/End membantu memilih grammar; panah kiri/kanan memilih tab jalur Learn. Status Jembatan dan progres yang sebenarnya tetap ditampilkan.

Homepage Learn memakai **Curriculum Index**: pilih unit pada daftar kiri untuk melihat pola, contoh, dan materi yang dapat dilanjutkan di kanan. **Mulai materi / Lanjutkan materi / Baca kembali** membuka pelajaran yang dipratinjau; **Lihat materi** membuka daftar lengkap dalam unit. Review kumulatif mengikuti kelompok unit yang dipilih, sedangkan review yang sedang dijeda punya tautan lanjutkan tersendiri. Memilih baris pratinjau tidak mengganti posisi terakhir. Semua20unit dapat dibuka, dan **Kenali kana** tetap tersedia di bawah daftar.

Tab **Learn** dapat dipakai tanpa mengunggah EPUB dan tanpa API. Pilih N5 atau N4, buka salah satu dari 20 unit, lalu baca penjelasan, pola, contoh, dan catatan penggunaan. Mulai atau lanjutkan latihan, lalu jawab semua soal untuk menyelesaikan sebuah materi. Jawaban yang keliru tetap dihitung sebagai usaha selesai. Nilai terakhir dan terbaik dicatat terpisah.

Grammar N5 v2 memuat 132 materi, 528 soal pelajaran, 20 mini-review, dan empat review kumulatif masing-masing 25 soal. Grammar N4 memuat 140 materi, 560 soal pelajaran, 20 mini-review, dan empat review kumulatif. Pilih **Bahasa Indonesia** atau **English** di Pengaturan untuk mengganti bahasa Grammar, Kosakata, dan Kanji pada kedua level.

**Kenali kana** menyediakan persiapan U00 opsional di luar hitungan progres. Level N3–N1 ditandai belum tersedia. Kurikulum disusun dari workbook yang digunakan proyek. Rincian lingkup audit dan persetujuan materi ada pada [catatan rilis 1.7.1](docs/releases/1.7.1.md).

Sumber authoring ada di `content/learn/n5/`, provenance editorial di `editorial-review.json` dan laporan per rentang unit. `npm run learn:check` memvalidasi struktur/ruby; `npm run learn:build` juga memeriksa hash sumber serta persetujuan editorial sebelum menghasilkan JSON offline. Workbook di `resources/syllabus/` tidak diubah dan tidak dikemas ke installer. Koreksi materi tidak menghapus progres; sesi latihan yang sudah dibuat mempertahankan snapshot soal/kuncinya.

Authoring kosakata/kanji terpisah di `content/learn/lexicon/`, dengan review dan JSON rilis `resources/learn/n5-lexicon.json` sendiri. Perintah build memeriksa persetujuan tepat untuk sumbernya; preview lokal memakai `.obo-preview/learn/n5-lexicon.json` tanpa menimpa sumber atau persetujuan grammar.

## Mengaktifkan AI

Buat file `.env` dengan isi berikut:

```dotenv
OPENROUTER_API_KEY=isi_kunci_openrouter_milikmu
OPENROUTER_MODEL=deepseek/deepseek-v4.1-flash
```

Di Obo, buka **Pengaturan → Penjelasan AI → Pilih file .env**. Simpan file tersebut di lokasi yang tetap tersedia. Aplikasi terpasang tidak otomatis membaca `.env` dari direktori proyek.

Permintaan dibuat saat tombol AI ditekan. Kutipan dan konteks singkat dikirim ke OpenRouter; penggunaan mengikuti tarif dan saldo akunmu. Hasil yang selesai tersimpan di buku terkait dan bisa dibuka lagi melalui tab **Riwayat**. **Buat ulang penjelasan** mengirim permintaan baru. Kunci API dibaca oleh proses desktop dan tidak dimasukkan ke installer.

## Dukungan bacaan dan kamus

- EPUB 2/3 reflowable tanpa DRM, maksimal 128 MB. CSS buku dinormalisasi untuk tampilan horizontal; ruby/furigana, gambar raster lokal, tabel, dan pemisah adegan dipertahankan.
- Teks untuk kamus dan AI memakai teks dasar, tanpa pengulangan furigana. Tidak ada ekspor EPUB atau perubahan pada file asli.
- Kamus bawaan JMdict Jepang–Inggris tersedia offline. Untuk definisi Indonesia, impor kamus kosakata Yomitan versi 3 yang sesuai atau gunakan penjelasan AI.
- ZIP Yomitan maksimal 128 MB; definisi ditampilkan sebagai teks. Media kamus, pitch accent, frequency bank, OCR, audio, dan EPUB fixed-layout belum didukung.

Lisensi dan sumber kamus/font tersedia di `resources/ATTRIBUTION.md`, `resources/dictionary-source.json`, dan `resources/FONT-LICENSE.txt`.

## Tampilan Airy Focus

Perpustakaan memakai layout **Library Index**: pilih buku pada daftar di kiri untuk melihat sampul, penulis, posisi baca, dan tanggal terakhir dibaca di panel kanan. Tekan **Lanjutkan membaca / Mulai membaca**, atau klik dua kali baris buku, untuk membukanya. Pencarian bekerja berdasarkan judul dan penulis. Menu **…** menyediakan aksi buka/hapus; menghapus buku selalu memerlukan konfirmasi. Panel detail menjaga tombol tetap tersedia pada jendela kecil dan saat judul buku panjang.

Obo 1.1.0 menggunakan Airy Focus sebagai design system utama: toolbar mengambang, panel membulat, latar mint–biru, dan tombol charcoal. Plus Jakarta Sans dipakai untuk UI; Noto Serif JP untuk bacaan Jepang. Keduanya dibundel untuk penggunaan offline. Pengaturan tema dan tipografi bacaan tetap tersedia di toolbar atas.

Daftar isi dibuka lewat tombol **Daftar isi** di dalam reader. Gunakan **Belajar** untuk menampilkan atau menyembunyikan panel penjelasan dan riwayat. Perpustakaan, impor EPUB, serta pengaturan dapat diakses dari toolbar atas.

Aturan visual ada di `DESIGN.md`, dan token bersama ada di `src/design-system.ts`. Lisensi Plus Jakarta Sans tersedia di `resources/PLUS-JAKARTA-SANS-LICENSE.txt`.

## Pengembangan

Repository memakai Git LFS untuk `resources/jmdict.json`. Setelah clone, siapkan LFS dan unduh berkas kamusnya:

```powershell
git lfs install
git lfs pull
```

Source aplikasi, konten, resource offline, dan dokumentasi disimpan di Git. Dependensi, build/installer, data lokal, hasil preview/pengujian, dan `.env` tidak diunggah. Gunakan `.env.example` sebagai referensi konfigurasi lokal.

Gunakan Node.js dan npm di Windows:

```powershell
npm ci
npm run dev
```

Untuk menjalankan build lokal:

```powershell
npm run build
npm start
```

Pemeriksaan dan pembuatan installer:

```powershell
npm test
npm run test:e2e
npm run learn:release:check
npm run dist
```

Tes desktop menggunakan direktori sementara. Tes AI langsung dinonaktifkan secara default. Untuk menjalankannya dengan `.env` proyek dan menguji persistensi setelah restart:

```powershell
$env:OBO_LIVE_AI='1'
npm run test:e2e -- --grep 'library,|live OpenRouter'
Remove-Item Env:OBO_LIVE_AI
```

Installer dihasilkan di `release/<versi>/`. Build menggunakan modul SQLite native untuk versi Electron proyek.
