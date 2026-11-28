const ending = 'いただけませんか';
const review = 'この書類[しょるい]を確認[かくにん]して';
const request = review + ending + '。';
const requestTranslation = ['Bisakah Anda memeriksa berkas ini?', 'Could you check this document for me?'];
const email = 'お時間[じかん]のあるときに、資料[しりょう]を送[おく]っていただけませんか。';
const reception = 'この用紙[ようし]に名前[なまえ]を書[か]いていただけませんか。';
const situation = [
  'Mika meminta bantuan petugas kantor untuk memeriksa berkas sebelum diserahkan.',
  'Mika asks an office clerk to check a document before she submits it.',
];
const tones = [
  {
    tone: 'neutral',
    label: ['Permintaan akrab', 'Informal request'],
    context: ['Rekan dekat sudah tahu berkas mana yang sedang dikerjakan.', 'A close colleague already knows which document they are working on.'],
    pattern: '〜て',
    ja: review + '。',
    translation: ['Cek berkas ini, ya.', 'Check this document for me, okay?'],
    note: ['Sesuai untuk relasi akrab dan percakapan santai.', 'Fits a close relationship and a casual conversation.'],
  },
  {
    tone: 'sky',
    label: ['Instruksi sopan', 'Polite instruction'],
    context: ['Petugas menjelaskan langkah berikutnya dalam prosedur.', 'A clerk explains the next step in a procedure.'],
    pattern: '〜てください',
    ja: review + 'ください。',
    translation: ['Silakan periksa berkas ini.', 'Please check this document.'],
    note: ['Memberi arahan yang jelas dengan bentuk sopan.', 'Gives a clear direction in polite language.'],
  },
  {
    tone: 'mint',
    label: ['Permintaan bantuan', 'Request for help'],
    context: ['Mika meminta petugas meluangkan waktu untuk membantunya.', 'Mika asks a clerk to spare some time to help her.'],
    pattern: '〜ていただけませんか',
    ja: request,
    translation: requestTranslation,
    note: ['Memberi ruang bagi petugas untuk menanggapi permintaan.', 'Leaves room for the clerk to respond to the request.'],
  },
];
const examples = [
  {
    label: ['Email · memberi kelonggaran waktu', 'Email · allowing time'],
    context: ['Mika memberi kelonggaran waktu kepada panitia yang diminta mengirim materi.', 'Mika gives the organizers flexibility about when to send the materials.'],
    ja: email,
    translation: ['Jika ada waktu, bisakah Anda mengirimkan materinya?', 'When you have time, could you send me the materials?'],
  },
  {
    label: ['Kutipan dialog · meminta bantuan langsung', 'Dialogue excerpt · asking in person'],
    context: ['Mika dan petugas belum saling mengenal.', 'Mika and the clerk have not met before.'],
    ja: request,
    translation: requestTranslation,
  },
  {
    label: ['Pesan tertulis · meminta isian', 'Written message · asking for a form entry'],
    context: ['Petugas meminta peserta melengkapi satu bagian formulir.', 'A clerk asks a participant to fill in one field on the form.'],
    ja: reception,
    translation: ['Bisakah Anda menuliskan nama pada formulir ini?', 'Could you write your name on this form?'],
  },
];
const summarize = [
  ['Pengirim email dan panitia memakai ragam sopan.', 'Use polite language when emailing the organizers.'],
  ['Pakai 送[おく]って untuk menjelaskan tindakan yang diminta, yaitu mengirim jadwal acara.', 'Use 送[おく]って to describe the requested action of sending the event schedule.'],
  ['Tambahkan いただけませんか pada kata kerja bentuk て untuk meminta bantuan.', 'Add いただけませんか to the verb’s て form to ask for help.'],
];

export default {
  id: 'G139',
  unitId: 'U20',
  pattern: '〜ていただけませんか',
  objectiveEn: 'A very polite request',
  strand: 'Interaction & Politeness',
  title: ['Meminta bantuan dengan sopan', 'Asking for help politely'],
  formation: '確認[かくにん]して ＋ いただけませんか',
  explanation: [
    'Gunakan kata kerja bentuk て + いただけませんか untuk meminta seseorang melakukan sesuatu dengan sopan. Bentuk ini menempatkan pembicara sebagai penerima bantuan.',
    'Use the verb’s て form + いただけませんか to ask someone politely to do something. This form presents the speaker as receiving the help.',
  ],
  pitfalls: [
    ['Gunakan 送[おく]って sebelum いただけませんか saat meminta seseorang mengirim sesuatu.', 'Use 送[おく]って before いただけませんか when asking someone to send something.'],
    ['Pakai 〜てもいいですか untuk meminta izin melakukan tindakan sendiri.', 'Use 〜てもいいですか to ask permission to do something yourself.'],
  ],
  teaching: {
    goal: ['Tugas kali ini meminta bantuan panitia lewat email.', 'This time, ask the organizers for help by email.'],
    situation,
    meaning: ['Pakai 〜ていただけませんか saat meminta bantuan dengan sopan, misalnya saat berbicara dengan petugas yang belum akrab.',
      'Use 〜ていただけませんか to make a polite request, for example when asking an unfamiliar clerk for help.'],
    formation: {
      steps: [
        ['書[か]く','書[か]いて',['Ubah kata kerja ke bentuk て.', 'Put the verb in its て form.']],
        ['書[か]いて','書[か]いていただけませんか。',['Tambahkan いただけませんか untuk meminta bantuan.', 'Add いただけませんか to ask for help.']],
      ],
      rows: [
        ['確認[かくにん]する',request,requestTranslation],
        ['書[か]く','書[か]いていただけませんか。',['Bisakah Anda menuliskannya?', 'Could you write it for me?']],
        ['送[おく]る','送[おく]っていただけませんか。',['Bisakah Anda mengirimkannya?', 'Could you send it to me?']],
      ],
      note: ['Kata kerja bentuk て menjelaskan tindakannya. いただけませんか meminta orang lain membantu melakukan tindakan itu.',
        'The て form names the action. いただけませんか asks the other person to do it as a favor.'],
    },
    examples: [
      [examples[0].ja,examples[0].context,examples[0].translation,
        ['お時間[じかん]のあるときに memberi kelonggaran waktu.', 'お時間[じかん]のあるときに gives the recipient time.']],
      [`A：${request}\nB：はい。少々[しょうしょう]お待[ま]ちください。`,examples[1].context,
        ['A: Bisakah Anda memeriksa berkas ini?\nB: Baik. Mohon tunggu sebentar.',
          'A: Could you check this document for me?\nB: Certainly. Please wait a moment.'],
        ['Mika meminta bantuan. Petugas melakukan pemeriksaan.', 'Mika asks for help. The clerk does the checking.']],
      [`${reception}\n書[か]き終[お]わったら、受付[うけつけ]に出[だ]してください。`,examples[2].context,
        ['Bisakah Anda menuliskan nama pada formulir ini? Setelah selesai, serahkan ke meja penerima tamu.',
          'Could you write your name on this form? When you’re done, hand it in at reception.'],
        ['Kalimat pertama meminta bantuan mengisi nama. Kalimat kedua memberi arahan penyerahan formulir.',
          'The first sentence asks the recipient to write their name. The second tells them how to submit the form.']],
    ],
    usage: {
      when: ['Lihat cara menyampaikan tindakan yang sama saat konteksnya berubah.', 'See how the same action can be requested in different situations.'],
      nuance: ['〜てください sesuai untuk arahan yang jelas. 〜ていただけませんか cocok untuk meminta bantuan secara lebih halus.',
        '〜てください fits a clear direction. 〜ていただけませんか fits a more deferential request for help.'],
    },
    contrast: {
      title: ['Bandingkan nuansa dalam satu pandangan', 'Compare the nuances side by side'],
      left: [tones[1].ja,tones[1].translation,tones[1].note],
      right: [request,requestTranslation,tones[2].note],
      takeaway: ['Mulai dari hubungan dan tujuan ucapan. Bentuk yang cocok membantu pendengar memahami perannya.',
        'Start with the relationship and purpose. The form you choose helps the listener understand their role.'],
    },
    mistakes: [
      ['この書類[しょるい]を確認[かくにん]しますいただけませんか。',request,
        ['Ganti 確認[かくにん]します dengan bentuk て, 確認[かくにん]して.', 'Replace 確認[かくにん]します with the て form 確認[かくにん]して.']],
    ],
    summary: summarize,
    production: {
      prompt: ['Minta panitia mengirimkan jadwal acara lewat email.', 'Ask the organizers to email you the event schedule.'],
      sample: 'イベントの日程[にってい]をメールで送[おく]っていただけませんか。',
      translation: ['Bisakah Anda mengirimkan jadwal acara lewat email?', 'Could you email me the event schedule?'],
      note: ['Panitia melakukan tindakan mengirim. Pakai 送[おく]って sebelum いただけませんか.', 'The organizers do the sending. Use 送[おく]って before いただけませんか.'],
    },
  },
  politeness: {
    headings: {
      meaning: ['Satu tindakan, tiga cara menyampaikannya', 'One action, three ways to ask'],
      formation: ['Lihat apa yang berubah setelah bentuk て', 'See what changes after the て form'],
      examples: ['Cocokkan permintaan dengan situasinya', 'Match the request to the situation'],
      usage: ['Pilih berdasarkan hubungan dan tujuan', 'Choose based on the relationship and purpose'],
      practice: ['Pilih bentuk yang cocok untuk situasinya', 'Choose the form that fits the situation'],
      summary: ['Cek situasi sebelum menulis permintaan', 'Check the situation before writing your request'],
    },
    tones,
    examples,
    practiceCases: {
      'G139-Q1': {
        relationship: ['Mika meminta bantuan petugas yang belum akrab dengannya.', 'Mika is asking an unfamiliar clerk for help.'],
        goal: ['Meminta petugas mengecek berkas sebelum diserahkan.', 'Ask the clerk to check the document before submission.'],
      },
      'G139-Q2': {
        relationship: ['Mika mengirim email kepada panitia.', 'Mika is writing an email to the organizers.'],
        goal: ['Meminta panitia mengirimkan materi.', 'Ask the organizers to send the materials.'],
      },
      'G139-Q3': {
        relationship: ['Peserta berbicara kepada pengajar.', 'A participant is speaking to an instructor.'],
        goal: ['Meminta pengajar menjelaskan sekali lagi.', 'Ask the instructor to explain one more time.'],
      },
      'G139-Q4': {
        relationship: ['Petugas meminta seorang peserta membantu mengisi formulir.', 'The clerk asks a participant to help complete a form.'],
        goal: ['Menentukan siapa yang diminta menulis nama.', 'Identify who is being asked to write a name.'],
      },
    },
  },
  questions: [
    {
      number: 1, skill: 'context', correctOptionId: 'b', stem: '',
      prompt: [situation[0] + '\n\nPilih cara meminta bantuan petugas dengan sopan.', situation[1] + '\n\nChoose the polite request for the clerk’s help.'],
      choices: [
        [tones[0].ja,['Akhiran bentuk て saja terdengar akrab. Dalam situasi ini Mika meminta bantuan petugas yang belum dikenalnya.', 'The bare て form sounds casual. Here Mika is asking an unfamiliar clerk for help.']],
        [request,['確認[かくにん]して menyebut tindakan yang diminta. いただけませんか membingkai tindakan itu sebagai permintaan bantuan.', '確認[かくにん]して names the action. いただけませんか frames it as a request for help.']],
        [review+'いますか。',['確認[かくにん]していますか menanyakan apakah pemeriksaan sedang dilakukan.', '確認[かくにん]していますか asks whether the checking is already underway.']],
        [review+'もいいですか。',['〜てもいいですか meminta izin agar Mika dapat memeriksa berkasnya sendiri.', '〜てもいいですか asks permission for Mika to check the document herself.']],
      ],
    },
    {
      number: 2, skill: 'form', correctOptionId: 'c', stem: '資料[しりょう]を（　）いただけませんか。',
      prompt: ['Mika meminta panitia mengirimkan materi lewat email. Pilih bentuk て dari 送[おく]る.', 'Mika emails the organizers to ask for the materials. Choose the て form of 送[おく]る.'],
      choices: [
        ['送[おく]る',['送[おく]る adalah bentuk kamus. Gunakan bentuk て di bagian kosong.', '送[おく]る is the dictionary form. The blank needs the て form.']],
        ['送[おく]ります',['送[おく]ります adalah bentuk ます. Ubah dulu ke bentuk て.', '送[おく]ります is the ます form. Change it to the て form first.']],
        ['送[おく]って',['Bentuk て dari 送[おく]る adalah 送[おく]って. Gabungkan dengan いただけませんか.', '送[おく]って is the て form of 送[おく]る. It fits before いただけませんか.']],
        ['送[おく]りて',['Untuk 送[おく]る, bentuk て memakai って.', 'The て form of 送[おく]る ends in って.']],
      ],
    },
    {
      number: 3, skill: 'application', correctOptionId: 'd', stem: '',
      prompt: ['Peserta belum memahami penjelasan pengajar. Pilih ucapan untuk meminta pengajar menjelaskan sekali lagi dengan 〜ていただけませんか.',
        'A participant did not understand the instructor’s explanation. Choose the request asking them to explain again with 〜ていただけませんか.'],
      choices: [
        ['もう一度[いちど]説明[せつめい]してもいいですか。',['Pembicara meminta izin untuk memberi penjelasan sendiri.', 'The speaker asks permission to explain something themselves.']],
        ['もう一度[いちど]聞[き]いていただけませんか。',['聞[き]いて meminta pengajar mendengarkan sekali lagi.', '聞[き]いて asks the instructor to listen once more.']],
        ['もう一度[いちど]説明[せつめい]したいです。',['〜たいです menyatakan bahwa pembicara ingin menjelaskan.', '〜たいです says the speaker wants to explain.']],
        ['もう一度[いちど]説明[せつめい]していただけませんか。',['説明[せつめい]して menyebut tindakan menjelaskan. いただけませんか meminta bantuan pengajar.', '説明[せつめい]して names the action of explaining. いただけませんか asks the instructor for help.']],
      ],
    },
    {
      number: 4, skill: 'meaning', correctOptionId: 'a', stem: reception,
      prompt: ['Petugas mengucapkan kalimat ini kepada Mika saat penyerahan formulir. Siapa yang diminta menulis nama?',
        'The clerk says this to Mika as she hands in the form. Who is being asked to write a name?'],
      choices: [
        ['ミカ',['Mika adalah lawan bicara yang diminta menulis nama.', 'Mika is the listener being asked to write her name.']],
        ['受付[うけつけ]の人[ひと]',['Petugas adalah orang yang mengajukan permintaan kepada Mika.', 'The clerk is the one making the request to Mika.']],
        ['先生[せんせい]',['Situasi ini melibatkan Mika dan petugas. Pengajar tidak disebut.', 'This situation involves Mika and the clerk. An instructor is not mentioned.']],
        ['ミカの友達[ともだち]',['Permintaan ditujukan kepada Mika, yang sedang menyerahkan formulir.', 'The request is addressed to Mika, who is handing in the form.']],
      ],
    },
  ],
};
