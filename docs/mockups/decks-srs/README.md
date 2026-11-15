# Rekomendasi deck dan SRS — Airy Focus

Tiga arah visual, masing-masing terdiri dari satu layar deck dan satu layar review. Pengguna memilih **opsi 3 — Study Workspace** untuk kedua halaman. Alternatif lain disimpan sebagai riwayat rekomendasi. Dibuat dengan built-in Imagegen pada 10 November 2026, berdasarkan Library Index yang sudah diterapkan dan layar SRS saat itu.

## 1. Focus Index — rekomendasi utama

Deck memakai daftar terbuka dan panel ringkasan deck terpilih. SRS memakai satu bidang utama yang tenang, dengan kata di tengah, konteks di bawah, serta empat penilaian di bagian bawah. Paling dekat dengan bahasa Library Index dan paling sederhana untuk fokus menghafal. Tradeoff: informasi pengelolaan kartu memerlukan masuk ke detail deck.

[Halaman deck](01-focus-index-decks.png) · [Sesi SRS](01-focus-index-srs.png)

## 2. Floating Decks

Deck disajikan sebagai koleksi kartu dengan informasi jumlah dan jadwal ringkas. SRS menjadi sebuah flashcard mengambang dengan bar penilaian terpisah di atas canvas Airy Focus. Cocok untuk pengalaman belajar yang terasa lebih ringan dan berbeda dari halaman pengelolaan. Tradeoff: grid deck memakai lebih banyak ruang daripada daftar.

[Halaman deck](02-floating-decks-decks.png) · [Sesi SRS](02-floating-decks-srs.png)

## 3. Study Workspace

Pemilih deck berada di kiri, sementara tabel kosakata menjadi area utama di kanan. SRS memisahkan kata/arti di kiri dengan konteks bacaan di kanan. Cocok untuk koleksi besar dan belajar sambil mengingat penggunaan kata dalam beberapa bacaan. Tradeoff: komposisi lebih padat dan perlu reflow khusus pada jendela kecil.

[Halaman deck](03-study-workspace-decks.png) · [Sesi SRS](03-study-workspace-srs.png)

Semua mempertahankan Plus Jakarta Sans, Noto Serif JP, toolbar mengambang, panel membulat serta palet mint–sky/charcoal. Gambar SRS menampilkan **keadaan setelah jawaban dibuka**: pada sisi depan yang sebenarnya, bacaan/arti/konteks tetap disembunyikan. Empat penilaian adalah Ulangi/Sulit/Baik/Mudah, bukan pilihan jawaban kuis. Nama deck, angka, kutipan dan interval hanya ilustrasi; penjadwalan tetap ditentukan FSRS pada aplikasi.

Prompt lengkap dan referensi tersedia di [prompts.json](prompts.json). Mockup ini tidak mengubah kode aplikasi atau algoritma penjadwalan.
