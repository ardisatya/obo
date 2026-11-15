export default {
  id: 'G033',
  title:'Menandai subjek dengan ～が',
  heading: 'が menyorot: “yang ini — dialah pelakunya.”',
  definition: 'Bahasa Indonesia tidak menandai subjek dengan partikel, jadi が sering diterjemahkan hilang begitu saja. Padahal fungsinya jelas: memperkenalkan subjek sebagai informasi baru, atau menyorot subjek sebagai jawaban atas “siapa / apa yang...?”',
  meaningPage:{layout:'particles',examples:[
    {label:'が',description:'Subjek baru / disorot — pertama kali muncul, atau penekanan “siapa”.',ja:'猫[ねこ]がいます。',translation:'Ada kucing. (Kucingnya baru diperkenalkan.)'},
    {label:'は',description:'Topik sudah diketahui — lanjutan pembicaraan tentang hal yang sama.',ja:'その猫[ねこ]は白[しろ]いです。',translation:'Kucing itu putih. (Sekarang kucingnya sudah jadi topik.)'}
  ],note:'Perhatikan alurnya: subjek baru masuk dengan が, lalu setelah dikenal, ia naik jadi topik dengan は. Dua kalimat di atas adalah satu cerita, bukan dua pola yang bertengkar.'},
  particlePages:{
    formation:{heading:'Subjek dulu, sorotan menyusul.',pattern:'N ＋ が ＋ predikat',rows:[
      {use:'Keberadaan',ja:'雨[あめ]が降[ふ]っています。',translation:'Hujan sedang turun.'},
      {use:'Jawaban “siapa”',ja:'誰[だれ]が来[き]ますか。— 私[わたし]が行[い]きます。',translation:'Siapa yang datang? — Saya yang pergi.'},
      {use:'Suka / bisa / paham',ja:'すしが好[す]きです。',translation:'Saya suka sushi. (Objek rasa ditandai が.)'}
    ],explanation:'Yang tidak boleh dilakukan: kata tanya subjek tidak pernah diikuti は. 誰[だれ]は… salah — yang ditanyakan belum diketahui, jadi belum bisa jadi topik. Selalu 誰[だれ]が…; dan jawabannya pun が.',note:'Baca が sebagai sorotan, bukan sebagai terjemahan. Ia tidak berarti “adalah” dan tidak bisa diganti kata Indonesia apa pun — fungsinya murni menandai peran.'},
    examples:{heading:'Tiga situasi, satu alur sorotan.',
      sentence:{label:'1 · Kalimat tunggal — fenomena alam',ja:'雨[あめ]が強[つよ]く降[ふ]っています。',translation:'Hujan turun dengan deras. Hujan di sini kejadian yang dilaporkan, bukan topik lama — jadi が.'},
      dialogue:{label:'2 · Dialog — bertanya siapa',turns:[
        {ja:'A：明日[あした]、誰[だれ]が会議[かいぎ]に行[い]きますか。',translation:'Besok, siapa yang pergi ke rapat?'},
        {ja:'B：私[わたし]が行[い]きます。',translation:'Saya yang pergi.'}
      ],note:'Kenapa dua-duanya が? Pertanyaan “siapa” menyorot subjek yang belum diketahui, dan jawaban B menyorot dirinya sebagai orangnya. Kalau B menjawab 私[わたし]は行[い]きます, artinya bergeser jadi sekadar “kalau saya, saya pergi” — bukan jawaban penekanan.'},
      reading:{label:'3 · Bacaan singkat — が masuk, は melanjutkan',ja:'庭[にわ]に猫[ねこ]がいます。その猫[ねこ]は毎日[まいにち]ここで寝[ね]ます。',translation:'Di halaman ada seekor kucing. Kucing itu tidur di sini setiap hari. Kalimat pertama memperkenalkan dengan が; kalimat kedua membicarakannya dengan は.'}
    },
    usage:{heading:'Cara memilih は atau が dalam 4 langkah.',steps:[
      'Subjeknya kata tanya (誰[だれ]・何[なに]) atau jawaban atas pertanyaan itu? → が',
      'Subjeknya baru pertama kali muncul dalam cerita? → が',
      'Kamu ingin menekankan “dialah orangnya” (bukan yang lain)? → が',
      'Selain itu — topik sudah diketahui bersama → は'
    ],borderlineTitle:'Kasus batas yang wajib dikenali',cases:[
      {ja:'私[わたし]は行[い]きます。',description:'Pernyataan biasa tentang saya. Topiknya saya, beritanya “pergi”. Netral.'},
      {ja:'私[わたし]が行[い]きます。',description:'“Saya yang pergi.” (Bukan dia.) Menjawab “siapa?”, atau mengoreksi asumsi.'}
    ],note:'Dua kalimat itu sama-sama benar — yang berbeda adalah pertanyaannya. が tanpa konteks penekanan bisa terdengar seperti menunjuk diri sendiri secara berlebihan, jadi jangan pakai sebagai default.'},
    comparison:{heading:'は vs が — pasangan klasik Particles.',leftLabel:'は',rightLabel:'が',rows:[
      {aspect:'Peran',left:'Penanda topik',right:'Penanda subjek'},
      {aspect:'Info',left:'Sudah diketahui bersama',right:'Baru / disorot'},
      {aspect:'Fokus kalimat',left:'Pada predikat (“...itu bagaimana?”)',right:'Pada subjek (“siapa / apa yang...?”)'},
      {aspect:'Setelah kata tanya',left:'Tidak bisa',right:'Wajib'}
    ],mistakesHeading:'Kesalahan yang paling sering muncul',mistakes:[
      {wrong:'誰[だれ]は来[き]ますか。',right:'誰[だれ]が来[き]ますか。',reason:'“Siapa” belum diketahui, jadi tidak bisa menjadi topik. Kata tanya subjek selalu diikuti が.'},
      {wrong:'私[わたし]は学生[がくせい]です — dijawab untuk “siapa yang mahasiswa?”',right:'私[わたし]が学生[がくせい]です。',reason:'Kalimat identitas biasa memang は. Tapi sebagai jawaban penekanan “siapa”, subjeknya harus disorot dengan が.'},
      {wrong:'すしは好[す]きです — saat pertama menyebut sushi yang disukai',right:'すしが好[す]きです。',reason:'Dengan 好[す]き・上手[じょうず]・わかる, hal yang dirasakan berperan sebagai subjek dan ditandai が, bukan は — kecuali memang sedang dikontraskan.'}
    ]},
    practice:{heading:'Cek pemahamanmu.',intro:'Empat soal pilihan mengikuti kode template: L1 pilih konteks, L2 makna/nuansa, L3 koreksi, L5 gaya JLPT — tanpa petunjuk pola. Soal L4 (produksi terikat) ada di bagian Ringkasan.'},
    summary:{heading:'Yang perlu diingat.',points:[
      'が menyorot subjek: baru muncul, atau “dialah” yang dimaksud.',
      'Kata tanya subjek dan jawabannya selalu が — tidak pernah は.',
      'Setelah subjek dikenal, ia naik jadi topik: が memperkenalkan, は melanjutkan.'
    ],production:{heading:'Produksi terikat (L4)',prompt:'Temanmu bertanya siapa yang akan membawa dokumen itu. Jawab bahwa kamulah yang membawanya — dengan penekanan.'}}
  },
  indonesianContrast: 'Bahasa Indonesia dapat menonjolkan identitas dengan “Ayah yang datang” atau tekanan suara. Dalam pola Jepang ini, が menghubungkan identitas orang dengan keterangan yang sedang ditanyakan; kata “yang” hanya bantuan terjemahan.',
  meaning: 'Bayangkan petugas sudah tahu ada anggota keluargamu yang akan datang, tetapi belum tahu orangnya. Pertanyaan だれが来[き]ますか membuka satu tempat kosong: siapa? Jawaban 母[はは]が来[き]ます mengisi tempat itu dengan ibu. が menandai ibu sebagai subjek yang diidentifikasi.\n\nFokus di sini terbatas pada pencarian identitas subjek. は dapat membahas orang sebagai topik dan tetap membentuk kalimat gramatikal. Pilihan は atau が mengikuti alur percakapan; bukan aturan bahwa nama orang selalu memakai が, atau semua informasi baru selalu harus memakai が.',
  visual: { kind: 'focus', caption: 'Kalau topiknya sudah terang bagi berdua, pakai は. Kalau kamu yang menyalakan sorotan ke subjeknya, pakai が.', items: [
    { label: 'LAMPU RUANGAN', form: 'は', description: 'topik sudah diketahui bersama, dibicarakan dengan tenang' },
    { label: 'LAMPU SOROT', form: 'が', description: 'subjek diterangi: baru muncul, atau “dia” yang dimaksud' }
  ] },
  decisions: { steps: [
    'Cari informasi yang belum diketahui: apakah orangnya yang sedang ditanyakan?',
    'Jika orang itu menjadi subjek, tanyakan だれが diikuti predikat yang sesuai.',
    'Saat menjawab, ganti だれ dengan identitas orang dan pertahankan が.',
    'Jika percakapan sudah membahas seseorang sebagai topik, jangan menganggap は otomatis salah; periksa tujuan ujarannya.'
  ], borderline: { situation: 'Kamu sedang membicarakan rencana kakak. Teman bertanya apakah kakak akan datang, bukan siapa yang akan datang.', choice: '兄[あに]は来[き]ます。', reason: 'Kakak sudah menjadi topik, jadi は sesuai. 兄[あに]が来[き]ます juga gramatikal, tetapi dapat menonjolkan identitas kakak; bukan satu-satunya jawaban untuk setiap percakapan tentang orang.' } },
  comparison: { title: 'Mengidentifikasi orang atau membahas orang', leftLabel: '母[はは]が来[き]ます。', rightLabel: '母[はは]は来[き]ます。', rows: [
    { aspect: 'Alur percakapan contoh', left: 'Siapa yang akan datang? Ibu yang datang.', right: 'Bagaimana dengan ibu? Ibu akan datang.' },
    { aspect: 'Peran ibu', left: 'Identitas subjek yang dicari.', right: 'Topik yang sedang dibahas.' },
    { aspect: 'Penilaian bentuk', left: 'Gramatikal; sesuai untuk identifikasi ini.', right: 'Gramatikal; konteks dapat memberi nuansa pembahasan atau kontras.' }
  ] },
  examples: [
    { kind: 'sentence', context: 'Petugas menanyakan anggota keluargamu yang datang ke sekolah. Kamu menunjuk ibu.', ja: '母[はは]が来[き]ます。', translation: 'Ibu saya yang akan datang.', note: '母[はは] mengisi identitas yang diminta petugas.' },
    { kind: 'dialogue', context: 'Teman melihat foto keluargamu dan ingin tahu siapa yang berprofesi guru.', ja: 'A：だれが先生[せんせい]ですか。\nB：兄[あに]が先生[せんせい]です。', translation: 'A: Siapa yang guru?\nB: Kakak laki-laki saya yang guru.', note: 'が pada jawaban menghubungkan kakak dengan keterangan “guru” yang identitasnya sedang dicari.' },
    { kind: 'reading', context: 'Penerima tamu bertanya siapa kakak laki-lakimu di antara orang-orang di depan pintu. Kamu menunjuknya, lalu menambahkan informasi tentangnya.', ja: 'あの人[ひと]が私[わたし]の兄[あに]です。兄[あに]は学生[がくせい]です。', translation: 'Orang itulah kakak laki-laki saya. Kakak saya seorang pelajar.', note: 'が mengisi identitas yang diminta penerima tamu. Setelah kakak dikenali, は membahasnya sebagai topik.' }
  ],
  production: { prompt: 'Petugas bertanya siapa yang akan datang dari keluargamu. Jawab bahwa adik perempuanmu yang datang.', given: ['だれが来[き]ますか。', '妹[いもうと] — adik perempuan sendiri', '来[き]ます — datang'], rubric: ['Identitas yang diberikan ialah 妹[いもうと], bukan waktu atau tujuan.', 'が langsung mengikuti orang yang menggantikan だれ.', 'Predikat menyatakan datang secara sopan.'], sample: '妹[いもうと]が来[き]ます。', translation: 'Adik perempuan saya yang akan datang.', note: 'Baca pertanyaan dan jawaban berurutan: apakah jawaban mengisi “siapa”? Tidak perlu menambah kata khusus untuk “yang”.' },
  questions: [
    { prompt: 'Penerima tamu belum tahu anggota keluargamu yang akan datang. Ia bertanya siapa orangnya. Lengkapi jawaban dengan partikel subjek.', stem: 'A：だれが来[き]ますか。\nB：姉[あね]＿＿来[き]ます。', options: ['を', 'に', 'が', 'で'], answer: 2, feedback: ['を menandai objek; kakak adalah orang yang datang, bukan objek 来[き]ます.', 'に tidak menandai kakak sebagai subjek yang datang dalam jawaban ini.', 'Tepat. 姉[あね]が mengisi identitas orang yang ditanyakan oleh だれが.', 'で tidak menandai orang yang datang sebagai subjek dalam pola ini.'] },
    { prompt: 'Apa informasi utama yang diberikan jawaban berikut?', stem: 'A：だれが先生[せんせい]ですか。\nB：父[ちち]が先生[せんせい]です。', options: ['Ayah adalah orang yang dimaksud sebagai guru.', 'Semua ayah selalu memakai partikel が.', 'Guru itu akan datang bersama ayah.', 'Ayah adalah topik untuk semua percakapan berikutnya.'], answer: 0, feedback: ['Tepat. Jawaban mengidentifikasi ayah sebagai orang yang berprofesi guru.', 'が di sini mengikuti kebutuhan identifikasi dalam konteks; bukan aturan untuk semua ayah atau semua orang.', 'Tidak ada keterangan datang atau bersama pada jawaban tersebut.', 'Jawaban mengisi identitas yang ditanyakan. Kalimat itu tidak menetapkan topik semua percakapan berikutnya.'] },
    { prompt: 'Seorang pemula ingin bertanya netral “Siapa yang datang?” Pilih perbaikan partikelnya.', stem: 'だれを来[き]ますか。', options: ['だれの来[き]ますか。', 'だれが来[き]ますか。', 'だれで来[き]ますか。', 'だれに来[き]ますか。'], answer: 1, feedback: ['の tidak menghubungkan kata tanya orang sebagai subjek dengan 来[き]ます dalam kalimat ini.', 'Tepat. Orang yang datang adalah subjek; だれが menanyakan identitasnya.', 'で tidak membentuk pertanyaan netral tentang siapa subjek yang datang.', 'に tidak menandai identitas subjek yang datang dalam pertanyaan ini.'] },
    { prompt: 'Lihat foto keluarga. Ani menunjuk orang di tengah untuk menjawab pertanyaan “Siapa kakak laki-laki Anda?” Lengkapi jawabannya.', stem: 'あの人[ひと]＿＿私[わたし]の兄[あに]です。', options: ['の', 'を', 'に', 'が'], answer: 3, feedback: ['の menghubungkan kata benda dan tidak melengkapi identifikasi “orang itu adalah kakak saya” di sini.', 'を menandai objek tindakan, sedangkan kalimat ini menyatakan identitas.', 'に tidak menandai subjek yang sedang diidentifikasi pada pola ini.', 'Tepat. あの人[ひと]が mengidentifikasi orang yang diminta dalam pertanyaan.'] }
  ],
  summary: ['が dapat mengidentifikasi subjek yang sedang dicari.', 'Ganti だれ dalam pertanyaan dengan orangnya, lalu pertahankan が pada jawaban identifikasi.', 'は dan が dapat sama-sama gramatikal; pilihan mengikuti alur informasi dalam konteks.']
};
