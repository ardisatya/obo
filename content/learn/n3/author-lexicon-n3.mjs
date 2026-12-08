import {
  annotateTerm,
  buildReadingDistractors,
  conjugateAnnotatedVerb,
  detectVerbGroup,
  stripAnn,
} from '../vocabulary-v2/shared-linguistics.mjs';
import { TRANSITIVITY_PAIRS } from '../vocabulary-v2/sensei-notes.mjs';
import { lookupPitch } from '../vocabulary-v2/pitch-accent.mjs';
import { N3_KANJI_ANCHOR_GLOSSES, N3_KANJI_COMPANIONS } from './kanji-companions.mjs';

const OPTION_IDS = ['a', 'b', 'c', 'd'];

// Accurate English meaning overrides where JMdict primary gloss points to a non-target homonym
const EN_MEANING_OVERRIDES = {
  V0941: 'to be; to exist (humble)',
  V0943: 'to give; to offer (humble)',
  V0946: 'to receive an order / accept (humble)',
};

// Extra N3 transitive/intransitive pairs beyond N5/N4 TRANSITIVITY_PAIRS
const N3_EXTRA_PAIRS = {
  増える: { transitivity: 'intransitive', pairTerm: '増やす', pairReading: 'ふやす', pairRole: 'transitive', idNote: '増える fokus pada jumlah yang bertambah sendiri (が); 増やす berarti sengaja menambah sesuatu (を).', enNote: '増える focuses on something increasing on its own (が); 増やす means deliberately increasing something (を).' },
  増やす: { transitivity: 'transitive', pairTerm: '増える', pairReading: 'ふえる', pairRole: 'intransitive', idNote: '増やす memerlukan objek yang ditambah (を); 増える fokus pada hal yang bertambah (が).', enNote: '増やす takes a direct object (を); 増える focuses on what increases (が).' },
  減る: { transitivity: 'intransitive', pairTerm: '減らす', pairReading: 'へらす', pairRole: 'transitive', idNote: '減る menyatakan jumlah berkurang sendiri (が); 減らす berarti mengurangi sesuatu (を).', enNote: '減る describes something decreasing on its own (が); 減らす means reducing something (を).' },
  減らす: { transitivity: 'transitive', pairTerm: '減る', pairReading: 'へる', pairRole: 'intransitive', idNote: '減らす memerlukan objek yang dikurangi (を); 減る fokus pada hal yang berkurang (が).', enNote: '減らす takes an object to reduce (を); 減る focuses on what decreases (が).' },
  広がる: { transitivity: 'intransitive', pairTerm: '広げる', pairReading: 'ひろげる', pairRole: 'transitive', idNote: '広がる berarti meluas dengan sendirinya (が); 広げる berarti memperluas sesuatu (を).', enNote: '広がる means to spread on its own (が); 広げる means to widen or spread something (を).' },
  広げる: { transitivity: 'transitive', pairTerm: '広がる', pairReading: 'ひろがる', pairRole: 'intransitive', idNote: '広げる memerlukan objek yang diperluas (を); 広がる fokus pada perluasan yang terjadi (が).', enNote: '広げる takes a direct object (を); 広がる focuses on the spreading itself (が).' },
  深まる: { transitivity: 'intransitive', pairTerm: '深める', pairReading: 'ふかめる', pairRole: 'transitive', idNote: '深まる berarti makin mendalam secara alami (が); 深める berarti memperdalam sesuatu (を).', enNote: '深まる means to deepen naturally (が); 深める means to deepen something intentionally (を).' },
  深める: { transitivity: 'transitive', pairTerm: '深まる', pairReading: 'ふかまる', pairRole: 'intransitive', idNote: '深める memakai objek (を) seperti 理解を深める; 深まる memakai が.', enNote: '深める takes an object (を) like 理解を深める; 深まる takes が.' },
  高まる: { transitivity: 'intransitive', pairTerm: '高める', pairReading: 'たかめる', pairRole: 'transitive', idNote: '高まる berarti meningkat/menguat sendiri (が); 高める berarti meningkatkan sesuatu (を).', enNote: '高まる means to rise/heighten on its own (が); 高める means to raise/enhance something (を).' },
  高める: { transitivity: 'transitive', pairTerm: '高まる', pairReading: 'たかまる', pairRole: 'intransitive', idNote: '高める memakai objek (を) seperti 質を高める; 高まる memakai が.', enNote: '高める takes an object (を) like 質を高める; 高まる takes が.' },
  進む: { transitivity: 'intransitive', pairTerm: '進める', pairReading: 'すすめる', pairRole: 'transitive', idNote: '進む berarti maju/berjalan lancar (が); 進める berarti memajukan/melanjutkan proses (を).', enNote: '進む means to advance/progress (が); 進める means to move something forward (を).' },
  進める: { transitivity: 'transitive', pairTerm: '進む', pairReading: 'すすむ', pairRole: 'intransitive', idNote: '進める memakai objek (を) seperti 計画を進める; 進む memakai が.', enNote: '進める takes an object (を) like 計画を進める; 進む takes が.' },
  届く: { transitivity: 'intransitive', pairTerm: '届ける', pairReading: 'とどける', pairRole: 'transitive', idNote: '届く berarti paket/pesan sampai (が); 届ける berarti mengantar/melaporkan sesuatu (を).', enNote: '届く means to arrive/reach (が); 届ける means to deliver or report something (を).' },
  届ける: { transitivity: 'transitive', pairTerm: '届く', pairReading: 'とどく', pairRole: 'intransitive', idNote: '届ける memerlukan objek yang diantar (を); 届く fokus pada sampainya barang (が).', enNote: '届ける takes an object being delivered (を); 届く focuses on arrival (が).' },
  片付く: { transitivity: 'intransitive', pairTerm: '片付ける', pairReading: 'かたづける', pairRole: 'transitive', idNote: '片付く berarti sudah rapi/beres (が); 片付ける berarti merapikan/membereskan (を).', enNote: '片付く means to be tidied up/settled (が); 片付ける means to tidy up something (を).' },
  片付ける: { transitivity: 'transitive', pairTerm: '片付く', pairReading: 'かたづく', pairRole: 'intransitive', idNote: '片付ける memakai objek (を) seperti 部屋を片付ける; 片付く memakai が.', enNote: '片付ける takes an object (を) like 部屋を片付ける; 片付く takes が.' },
  壊れる: { transitivity: 'intransitive', pairTerm: '壊す', pairReading: 'こわす', pairRole: 'transitive', idNote: '壊れる menyatakan benda rusak (が); 壊す berarti merusak sesuatu (を).', enNote: '壊れる means to break/get broken (が); 壊す means to break something (を).' },
  壊す: { transitivity: 'transitive', pairTerm: '壊れる', pairReading: 'こわれる', pairRole: 'intransitive', idNote: '壊す memerlukan objek (を) seperti 体調を壊す; 壊れる fokus pada rusaknya benda (が).', enNote: '壊す takes an object (を) like 体調を壊す; 壊れる focuses on what breaks (が).' },
  縮む: { transitivity: 'intransitive', pairTerm: '縮める', pairReading: 'ちぢめる', pairRole: 'transitive', idNote: '縮む berarti menyusut sendiri (が); 縮める berarti memperpendek/mempersingkat (を).', enNote: '縮む means to shrink on its own (が); 縮める means to shorten/reduce something (を).' },
  縮める: { transitivity: 'transitive', pairTerm: '縮む', pairReading: 'ちぢむ', pairRole: 'intransitive', idNote: '縮める memakai objek (を) seperti 距離を縮める; 縮む memakai が.', enNote: '縮める takes an object (を) like 距離を縮める; 縮む takes が.' },
  揺れる: { transitivity: 'intransitive', pairTerm: '揺らす', pairReading: 'ゆらす', pairRole: 'transitive', idNote: '揺れる berarti berguncang/bergoyang sendiri (が); 揺らす berarti menggoyangkan sesuatu (を).', enNote: '揺れる means to shake/sway (が); 揺らす means to shake something (を).' },
  折れる: { transitivity: 'intransitive', pairTerm: '折る', pairReading: 'おる', pairRole: 'transitive', idNote: '折れる berarti patah/terlipat sendiri (が); 折る berarti mematahkan/melipat sesuatu (を).', enNote: '折れる means to snap/fold (が); 折る means to break or fold something (を).' },
  折る: { transitivity: 'transitive', pairTerm: '折れる', pairReading: 'おれる', pairRole: 'intransitive', idNote: '折る memerlukan objek (を); 折れる fokus pada benda yang patah (が).', enNote: '折る takes an object (を); 折れる focuses on what snaps (が).' },
  破れる: { transitivity: 'intransitive', pairTerm: '破る', pairReading: 'やぶる', pairRole: 'transitive', idNote: '破れる berarti robek sendiri (が); 破る berarti merobek/melanggar janji (を).', enNote: '破れる means to tear/rip (が); 破る means to tear or break a promise (を).' },
  破る: { transitivity: 'transitive', pairTerm: '破れる', pairReading: 'やぶれる', pairRole: 'intransitive', idNote: '破る memakai objek (を) seperti 約束を破る; 破れる memakai が.', enNote: '破る takes an object (を) like 約束を破る; 破れる takes が.' },
  落ちる: { transitivity: 'intransitive', pairTerm: '落とす', pairReading: 'おとす', pairRole: 'transitive', idNote: '落ちる berarti jatuh/gagal sendiri (が); 落とす berarti menjatuhkan sesuatu (を).', enNote: '落ちる means to fall/fail (が); 落とす means to drop something (を).' },
  落とす: { transitivity: 'transitive', pairTerm: '落ちる', pairReading: 'おちる', pairRole: 'intransitive', idNote: '落とす memerlukan objek (を); 落ちる fokus pada hal yang jatuh (が).', enNote: '落とす takes an object (を); 落ちる focuses on what falls (が).' },
  冷える: { transitivity: 'intransitive', pairTerm: '冷やす', pairReading: 'ひやす', pairRole: 'transitive', idNote: '冷える berarti menjadi dingin sendiri (が); 冷やす berarti mendinginkan sesuatu (を).', enNote: '冷える means to get cold naturally (が); 冷やす means to chill/cool something (を).' },
  冷やす: { transitivity: 'transitive', pairTerm: '冷える', pairReading: 'ひえる', pairRole: 'intransitive', idNote: '冷やす memakai objek (を) seperti 飲み物を冷やす; 冷える memakai が.', enNote: '冷やす takes an object (を) like 飲み物を冷やす; 冷える takes が.' },
  温まる: { transitivity: 'intransitive', pairTerm: '温める', pairReading: 'あたためる', pairRole: 'transitive', idNote: '温まる berarti menjadi hangat sendiri (が); 温める berarti menghangatkan sesuatu (を).', enNote: '温まる means to warm up on its own (が); 温める means to heat something up (を).' },
  温める: { transitivity: 'transitive', pairTerm: '温まる', pairReading: 'あたたまる', pairRole: 'intransitive', idNote: '温める memakai objek (を) seperti スープを温める; 温まる memakai が.', enNote: '温める takes an object (を) like スープを温める; 温まる takes が.' },
  延びる: { transitivity: 'intransitive', pairTerm: '延ばす', pairReading: 'のばす', pairRole: 'transitive', idNote: '延びる berarti jadwal/durasi mundur sendiri (が); 延ばす berarti memperpanjang/menunda (を).', enNote: '延びる means a deadline/time extends on its own (が); 延ばす means to extend/postpone something (を).' },
  延ばす: { transitivity: 'transitive', pairTerm: '延びる', pairReading: 'のびる', pairRole: 'intransitive', idNote: '延ばす memakai objek (を) seperti 締切を延ばす; 延びる memakai が.', enNote: '延ばす takes an object (を) like 締切を延ばす; 延びる takes が.' },
  遅れる: { transitivity: 'intransitive', pairTerm: '遅らせる', pairReading: 'おくらせる', pairRole: 'transitive', idNote: '遅れる berarti terlambat/tertinggal (が); 遅らせる berarti memundurkan jadwal (を).', enNote: '遅れる means to be late/delayed (が); 遅らせる means to delay/push back something (を).' },
};

// Unit-specific contextual scene anchors for natural N3 examples & fresh Q2 stems
const UNIT_SCENES = {
  U01: {
    ctxA: ['Kehidupan apartemen', 'Apartment life'],
    ctxB: ['Ritme harian', 'Daily routine'],
    ctxQ: ['Penyesuaian tempat tinggal', 'Settling into a new place'],
    leadJa: '新[あたら]しい部屋[へや]に引[ひ]っ越[こ]してから、',
    leadId: 'Sejak pindah ke kamar baru, ',
    leadEn: 'Since moving into the new apartment, ',
    sceneJa: '毎日[まいにち]の暮[く]らしの中[なか]で',
    sceneId: 'Dalam kehidupan sehari-hari, ',
    sceneEn: 'In everyday life, ',
    qLeadJa: '一人暮[ひとりぐ]らしを始[はじ]めてから、',
    nounTalkJa: (t) => `引[ひ]っ越[こ]しの準備[じゅんび]で${t}について詳[くわ]しく確認[かくにん]しました。`,
    nounTalkId: (g) => `Saat persiapan pindahan, saya memeriksa detail mengenai “${g}”.`,
    nounTalkEn: (g) => `While preparing to move, I carefully checked the details about “${g}”.`,
  },
  U02: {
    ctxA: ['Lingkungan kerja', 'Workplace'],
    ctxB: ['Koordinasi tim', 'Team coordination'],
    ctxQ: ['Tanggung jawab kantor', 'Office responsibility'],
    leadJa: '今朝[けさ]の社内[しゃない]ミーティングで、',
    leadId: 'Dalam rapat kantor pagi ini, ',
    leadEn: 'In this morning’s office meeting, ',
    sceneJa: '仕事[しごと]を円滑[えんかつ]に進[すす]めるため、',
    sceneId: 'Agar pekerjaan berjalan lancar, ',
    sceneEn: 'To keep work running smoothly, ',
    qLeadJa: '新[あたら]しい部署[ぶしょ]に配属[はいぞく]されてから、',
    nounTalkJa: (t) => `入社[にゅうしゃ]オリエンテーションで${t}に関[かん]するルールを学[まな]びました。`,
    nounTalkId: (g) => `Pada orientasi kerja, saya mempelajari aturan terkait “${g}”.`,
    nounTalkEn: (g) => `At onboarding orientation, I learned the rules regarding “${g}”.`,
  },
  U03: {
    ctxA: ['Berita & media', 'News & media'],
    ctxB: ['Diskusi informasi', 'Information check'],
    ctxQ: ['Sumber berita', 'News source'],
    leadJa: '今朝[けさ]のニュース記事[きじ]によると、',
    leadId: 'Menurut artikel berita pagi ini, ',
    leadEn: 'According to this morning’s news article, ',
    sceneJa: '情報[じょうほう]を正[ただ]しく理解[りかい]するため、',
    sceneId: 'Agar memahami informasi dengan tepat, ',
    sceneEn: 'To understand information accurately, ',
    qLeadJa: 'テレビの特集[とくしゅう]番組[ばんぐみ]を見[み]て、',
    nounTalkJa: (t) => `インターネットの報道[ほうどう]で${t}が大きな話題[わだい]になっています。`,
    nounTalkId: (g) => `Dalam pemberitaan daring, “${g}” sedang menjadi topik besar.`,
    nounTalkEn: (g) => `In online news coverage, “${g}” has become a major topic.`,
  },
  U04: {
    ctxA: ['Kesehatan harian', 'Daily health'],
    ctxB: ['Konsultasi klinik', 'Clinic visit'],
    ctxQ: ['Kebiasaan sehat', 'Healthy habits'],
    leadJa: '最近[さいきん]の健康[けんこう]診断[しんだん]をきっかけに、',
    leadId: 'Berawal dari pemeriksaan kesehatan terbaru, ',
    leadEn: 'Prompted by a recent health checkup, ',
    sceneJa: '体調[たいちょう]を整[ととの]えるために、',
    sceneId: 'Demi menjaga kondisi tubuh, ',
    sceneEn: 'To keep in good physical shape, ',
    qLeadJa: '医者[いしゃ]からのアドバイスを受[う]けて、',
    nounTalkJa: (t) => `病院[びょういん]の先生[せんせい]に${t}について丁寧[ていねい]に相談[そうだん]しました。`,
    nounTalkId: (g) => `Saya berkonsultasi dengan dokter mengenai “${g}”.`,
    nounTalkEn: (g) => `I consulted the doctor carefully about “${g}”.`,
  },
  U05: {
    ctxA: ['Perjalanan wisata', 'Travel & sightseeing'],
    ctxB: ['Jelajah budaya', 'Cultural exploration'],
    ctxQ: ['Rencana wisata', 'Travel plan'],
    leadJa: '連休[れんきゅう]の国内[こくない]旅行[りょこう]では、',
    leadId: 'Pada liburan panjang wisata domestik, ',
    leadEn: 'During the long-weekend domestic trip, ',
    sceneJa: '旅先[たびさき]の文化[ぶんか]を楽[たの]しむため、',
    sceneId: 'Untuk menikmati budaya tempat tujuan, ',
    sceneEn: 'To enjoy the local culture while traveling, ',
    qLeadJa: '古[ふる]い観光地[かんこうち]を歩[ある]きながら、',
    nounTalkJa: (t) => `ガイドブックを開[ひら]いて、地元[じもと]の${t}を調[しら]べました。`,
    nounTalkId: (g) => `Saya membuka buku panduan untuk mencari tahu soal “${g}” setempat.`,
    nounTalkEn: (g) => `I opened the guidebook to look up local “${g}”.`,
  },
  U06: {
    ctxA: ['Hubungan sosial', 'Interpersonal ties'],
    ctxB: ['Sikap & empati', 'Attitude & empathy'],
    ctxQ: ['Interaksi antarorang', 'Social interaction'],
    leadJa: '長[なが]い付[つ]き合[あ]いの友人[ゆうじん]と話[はな]して、',
    leadId: 'Setelah berbincang dengan teman lama, ',
    leadEn: 'After talking with a longtime friend, ',
    sceneJa: '相手[あいて]の気持[きも]ちを大切[たいせつ]にして、',
    sceneId: 'Dengan menghargai perasaan lawan bicara, ',
    sceneEn: 'While respecting the other person’s feelings, ',
    qLeadJa: '周囲[しゅうい]の人[ひと]との信頼[しんらい]を築[きず]くため、',
    nounTalkJa: (t) => `人間[にんげん]関係[かんけい]では${t}を忘[わす]れないことが大切[たいせつ]です。`,
    nounTalkId: (g) => `Dalam hubungan antarmanusia, tidak melupakan “${g}” itu penting.`,
    nounTalkEn: (g) => `In personal relationships, it is important not to forget “${g}”.`,
  },
  U07: {
    ctxA: ['Pengambilan keputusan', 'Decision making'],
    ctxB: ['Rencana masa depan', 'Future planning'],
    ctxQ: ['Pertimbangan matang', 'Careful judgment'],
    leadJa: '進路[しんろ]を慎重[しんちょう]に考[かんが]えた結果[けっか]、',
    leadId: 'Setelah mempertimbangkan masa depan dengan matang, ',
    leadEn: 'After carefully considering my path forward, ',
    sceneJa: '目標[もくひょう]を達成[たっせい]するために、',
    sceneId: 'Untuk mencapai target yang ditetapkan, ',
    sceneEn: 'In order to reach the goal, ',
    qLeadJa: 'いくつかの案[あん]を比較[ひかく]したうえで、',
    nounTalkJa: (t) => `次[つぎ]のステップを決[き]める前[まえ]に、${t}をしっかり整理[せいり]しました。`,
    nounTalkId: (g) => `Sebelum menentukan langkah berikutnya, saya merapikan hal terkait “${g}”.`,
    nounTalkEn: (g) => `Before deciding the next step, I carefully organized “${g}”.`,
  },
  U08: {
    ctxA: ['Situasi & risiko', 'Situations & risk'],
    ctxB: ['Pencegahan masalah', 'Risk prevention'],
    ctxQ: ['Analisis sebab-akibat', 'Cause & effect'],
    leadJa: '予想外[よそうがい]のトラブルに備[そな]えて、',
    leadId: 'Sebagai persiapan menghadapi kendala tak terduga, ',
    leadEn: 'In preparation for unexpected trouble, ',
    sceneJa: '問題[もんだい]の原因[げんいん]を分析[ぶんせき]すると、',
    sceneId: 'Saat menganalisis penyebab masalahnya, ',
    sceneEn: 'When analyzing the cause of the issue, ',
    qLeadJa: '安全[あんぜん]対策[たいさく]を見直[みなお]した際[さい]に、',
    nounTalkJa: (t) => `万が一[まんがいち]に備[そな]えて、${t}への対応[たいおう]を確認[かくにん]しておきます。`,
    nounTalkId: (g) => `Untuk berjaga-jaga, kita pastikan dulu penanganan terhadap “${g}”.`,
    nounTalkEn: (g) => `Just in case, let’s confirm how to handle “${g}”.`,
  },
  U09: {
    ctxA: ['Perbandingan & penilaian', 'Comparison & review'],
    ctxB: ['Sudut pandang berbeda', 'Contrasting views'],
    ctxQ: ['Evaluasi objektif', 'Objective evaluation'],
    leadJa: '二つの案[あん]を比[くら]べてみると、',
    leadId: 'Jika membandingkan kedua usulan tersebut, ',
    leadEn: 'When comparing the two proposals, ',
    sceneJa: '長所[ちょうしょ]と短所[たんしょ]を踏[ふ]まえると、',
    sceneId: 'Dengan menimbang kelebihan dan kekurangannya, ',
    sceneEn: 'Taking both strengths and drawbacks into account, ',
    qLeadJa: '実際[じっさい]に使[つか]ってみた感想[かんそう]として、',
    nounTalkJa: (t) => `商品[しょうひん]レビューでは、${t}の点[てん]が特[とく]に高[たか]く評価[ひょうか]されています。`,
    nounTalkId: (g) => `Dalam ulasan produk, aspek “${g}” dinilai sangat tinggi.`,
    nounTalkEn: (g) => `In product reviews, the aspect of “${g}” is especially well rated.`,
  },
  U10: {
    ctxA: ['Kehidupan kota', 'Urban life'],
    ctxB: ['Dinamika sosial', 'Social dynamics'],
    ctxQ: ['Layanan masyarakat', 'Civic life'],
    leadJa: '都市[とし]の生活[せいかつ]環境[かんきょう]を見直[みなお]すなかで、',
    leadId: 'Saat meninjau lingkungan hidup perkotaan, ',
    leadEn: 'While reviewing the urban living environment, ',
    sceneJa: '地域[ちいき]社会[しゃかい]の一員[いちいん]として、',
    sceneId: 'Sebagai bagian dari masyarakat setempat, ',
    sceneEn: 'As a member of the local community, ',
    qLeadJa: '市役所[しやくしょ]の案内[あんない]資料[しりょう]を読[よ]んで、',
    nounTalkJa: (t) => `住[す]みやすい街[まち]づくりのため、${t}の整備[せいび]が進[すす]められています。`,
    nounTalkId: (g) => `Demi kota yang nyaman dihuni, pembenahan “${g}” terus dilakukan.`,
    nounTalkEn: (g) => `To build a more livable city, improvements to “${g}” are underway.`,
  },
  U11: {
    ctxA: ['Kampus & kuliah', 'Campus & lectures'],
    ctxB: ['Riset akademik', 'Academic research'],
    ctxQ: ['Penulisan laporan', 'Report writing'],
    leadJa: '大学[だいがく]のゼミ発表[はっぴょう]に向けて、',
    leadId: 'Menjelang presentasi seminar kampus, ',
    leadEn: 'Ahead of the university seminar presentation, ',
    sceneJa: '研究[けんきゅう]データをもとに考[かんが]えると、',
    sceneId: 'Jika ditelaah berdasarkan data penelitian, ',
    sceneEn: 'Looking at the research data, ',
    qLeadJa: '卒業[そつぎょう]論文[ろんぶん]を執筆[しっぴつ]する過程[かてい]で、',
    nounTalkJa: (t) => `今学期[こんがっき]の講義[こうぎ]では${t}をテーマに調査[ちょうさ]を行[おこな]います。`,
    nounTalkId: (g) => `Pada kuliah semester ini, kami meneliti topik “${g}”.`,
    nounTalkEn: (g) => `In this semester’s lecture, we are researching the topic of “${g}”.`,
  },
  U12: {
    ctxA: ['Ekonomi & keuangan', 'Economy & finance'],
    ctxB: ['Tren pasar', 'Market trends'],
    ctxQ: ['Pengelolaan anggaran', 'Budget management'],
    leadJa: '今年度[こんねんど]の経済[けいざい]レポートによると、',
    leadId: 'Menurut laporan ekonomi tahun ini, ',
    leadEn: 'According to this fiscal year’s economic report, ',
    sceneJa: '家計[かけい]と市場[しじょう]の動[うご]きを見[み]ながら、',
    sceneId: 'Sambil mencermati keuangan rumah tangga dan pasar, ',
    sceneEn: 'While watching household finances and market shifts, ',
    qLeadJa: '物価[ぶっか]の変化[へんか]が続[つづ]くなかで、',
    nounTalkJa: (t) => `最近[さいきん]のニュースでは${t}の動向[どうこう]が注目[ちゅうもく]されています。`,
    nounTalkId: (g) => `Dalam berita terkini, perkembangan “${g}” menjadi sorotan.`,
    nounTalkEn: (g) => `In recent news, trends in “${g}” are drawing close attention.`,
  },
  U13: {
    ctxA: ['Teknologi & perangkat', 'Tech & devices'],
    ctxB: ['Alur kerja digital', 'Digital workflow'],
    ctxQ: ['Sistem & prosedur', 'Systems & procedures'],
    leadJa: '新[あたら]しいアプリを導入[どうにゅう]してから、',
    leadId: 'Sejak menerapkan aplikasi baru, ',
    leadEn: 'Since introducing the new application, ',
    sceneJa: '作業[さぎょう]の効率[こうりつ]を上[あ]げるため、',
    sceneId: 'Untuk meningkatkan efisiensi kerja, ',
    sceneEn: 'To improve work efficiency, ',
    qLeadJa: '最新[さいしん]のシステムに更新[こうしん]したあと、',
    nounTalkJa: (t) => `マニュアルの手順[てじゅん]どおりに${t}の設定[せってい]を完了[かんりょう]しました。`,
    nounTalkId: (g) => `Sesuai langkah di panduan, saya menyelesaikan pengaturan “${g}”.`,
    nounTalkEn: (g) => `Following the manual steps, I completed the setup for “${g}”.`,
  },
  U14: {
    ctxA: ['Alam & iklim', 'Nature & climate'],
    ctxB: ['Perubahan lingkungan', 'Environmental shift'],
    ctxQ: ['Pelestarian alam', 'Conservation'],
    leadJa: '今年[ことし]の気象[きしょう]観測[かんそく]データを見ると、',
    leadId: 'Melihat data pengamatan cuaca tahun ini, ',
    leadEn: 'Looking at this year’s weather observation data, ',
    sceneJa: '自然[しぜん]環境[かんきょう]を守[まも]るために、',
    sceneId: 'Demi melindungi lingkungan alam, ',
    sceneEn: 'In order to protect the natural environment, ',
    qLeadJa: '季節[きせつ]の移[うつ]り変[か]わりを感[かん]じながら、',
    nounTalkJa: (t) => `環境[かんきょう]保護[ほご]の活動[かつどう]を通じて、${t}への関心[かんしん]が高[たか]まりました。`,
    nounTalkId: (g) => `Melalui kegiatan pelestarian lingkungan, kepedulian terhadap “${g}” meningkat.`,
    nounTalkEn: (g) => `Through conservation activities, awareness of “${g}” has grown.`,
  },
  U15: {
    ctxA: ['Seni & hiburan', 'Arts & entertainment'],
    ctxB: ['Kesan & emosi', 'Impressions & emotion'],
    ctxQ: ['Apresiasi karya', 'Art appreciation'],
    leadJa: '週末[しゅうまつ]に訪[おとず]れた展覧会[てんらんかい]で、',
    leadId: 'Di pameran yang saya kunjungi akhir pekan lalu, ',
    leadEn: 'At the exhibition I visited over the weekend, ',
    sceneJa: '作品[さくひん]の魅力[みりょく]を味[あじ]わいながら、',
    sceneId: 'Sambil menikmati daya tarik karya tersebut, ',
    sceneEn: 'While savoring the appeal of the work, ',
    qLeadJa: '映画[えいが]や音楽[おんがく]の鑑賞[かんしょう]を通して、',
    nounTalkJa: (t) => `観客[かんきゃく]の多[おお]くが、その舞台[ぶたい]の${t}に深[ふか]く感動[かんどう]しました。`,
    nounTalkId: (g) => `Banyak penonton terkesan mendalam oleh “${g}” di panggung itu.`,
    nounTalkEn: (g) => `Many audience members were deeply moved by the “${g}” on stage.`,
  },
  U16: {
    ctxA: ['Komunikasi bisnis', 'Business communication'],
    ctxB: ['Etika & korespondensi', 'Business etiquette'],
    ctxQ: ['Layanan klien', 'Client correspondence'],
    leadJa: '取引先[とりひきさき]へのご案内[あんない]メールで、',
    leadId: 'Dalam email resmi kepada mitra bisnis, ',
    leadEn: 'In a formal email to a business partner, ',
    sceneJa: '大切[たいせつ]なお客様[きゃくさま]に対応[たいおう]する際[さい]、',
    sceneId: 'Saat melayani klien penting, ',
    sceneEn: 'When assisting an important client, ',
    qLeadJa: '社外[しゃがい]との打[う]ち合[あ]わせの場[ば]で、',
    nounTalkJa: (t) => `ビジネスメールでは、${t}を丁寧[ていねい]かつ正確[せいかく]に伝[つた]えます。`,
    nounTalkId: (g) => `Dalam email bisnis, kita menyampaikan “${g}” secara sopan dan tepat.`,
    nounTalkEn: (g) => `In business emails, we convey “${g}” politely and accurately.`,
  },
  U17: {
    ctxA: ['Diskusi & argumen', 'Debate & argument'],
    ctxB: ['Opini & bukti', 'Opinion & evidence'],
    ctxQ: ['Forum pendapat', 'Opinion forum'],
    leadJa: 'パネルディスカッションの場[ば]で、',
    leadId: 'Dalam forum diskusi panel, ',
    leadEn: 'During the panel discussion, ',
    sceneJa: '根拠[こんきょ]を示[しめ]して議論[ぎろん]する際[さい]、',
    sceneId: 'Saat berdiskusi dengan menunjukkan dasar argumen, ',
    sceneEn: 'When debating with clear evidence, ',
    qLeadJa: '異[こと]なる立場[たちば]の意見[いけん]を聞[き]いたうえで、',
    nounTalkJa: (t) => `説得力[せっとくりょく]のある発表[はっぴょう]には、明確[めいかく]な${t}が欠[か]かせません。`,
    nounTalkId: (g) => `Untuk presentasi yang meyakinkan, “${g}” yang jelas sangat diperlukan.`,
    nounTalkEn: (g) => `For a persuasive presentation, clear “${g}” is indispensable.`,
  },
  U18: {
    ctxA: ['Kronologi & jadwal', 'Timeline & deadlines'],
    ctxB: ['Perubahan mendadak', 'Sudden transitions'],
    ctxQ: ['Manajemen waktu', 'Time management'],
    leadJa: '締切[しめきり]直前[ちょくぜん]の進行[しんこう]確認[かくにん]で、',
    leadId: 'Saat pengecekan progres menjelang tenggat, ',
    leadEn: 'During a progress check just before the deadline, ',
    sceneJa: '限[かぎ]られた時間[じかん]のなかで、',
    sceneId: 'Dalam batas waktu yang tersedia, ',
    sceneEn: 'Within the limited time available, ',
    qLeadJa: '予定[よてい]の変更[へんこう]が重[かさ]なった結果[けっか]、',
    nounTalkJa: (t) => `プロジェクトの計画表[けいかくひょう]で${t}を最優先[さいゆうせん]に確認[かくにん]しました。`,
    nounTalkId: (g) => `Pada jadwal proyek, saya memeriksa “${g}” sebagai prioritas utama.`,
    nounTalkEn: (g) => `On the project schedule, I checked “${g}” as the top priority.`,
  },
  U19: {
    ctxA: ['Obrolan santai', 'Casual chat'],
    ctxB: ['Nuansa lisan', 'Spoken nuance'],
    ctxQ: ['Percakapan sehari-hari', 'Everyday speech'],
    leadJa: '仲[なか]のいい友達[ともだち]との会話[かいわ]で、',
    leadId: 'Dalam obrolan bersama teman akrab, ',
    leadEn: 'In a chat with close friends, ',
    sceneJa: '気楽[きらく]に本音[ほんね]を話[はな]すとき、',
    sceneId: 'Saat berbicara santai dan apa adanya, ',
    sceneEn: 'When speaking candidly and casually, ',
    qLeadJa: '仕事[しごと]終[お]わりのカフェで話[はな]していて、',
    nounTalkJa: (t) => `普段[ふだん]の会話[かいわ]では、${t}という言[い]い方[かた]をよく耳[みみ]にします。`,
    nounTalkId: (g) => `Dalam obrolan sehari-hari, kita sering mendengar hal tentang “${g}”.`,
    nounTalkEn: (g) => `In everyday conversation, you often hear people bring up “${g}”.`,
  },
  U20: {
    ctxA: ['Persiapan JLPT N3', 'JLPT N3 prep'],
    ctxB: ['Strategi ujian', 'Exam strategy'],
    ctxQ: ['Evaluasi belajar', 'Study review'],
    leadJa: '模擬[もぎ]試験[しけん]の復習[ふくしゅう]をするなかで、',
    leadId: 'Saat mengulas hasil ujian simulasi, ',
    leadEn: 'While reviewing the mock exam results, ',
    sceneJa: '合格[ごうかく]レベルを目指すために、',
    sceneId: 'Untuk mencapai tingkat kelulusan, ',
    sceneEn: 'In order to reach a passing level, ',
    qLeadJa: '本番[ほんばん]直前[ちょくぜん]の総復習[そうふくしゅう]で、',
    nounTalkJa: (t) => `試験[しけん]対策[たいさく]ノートに${t}のポイントをまとめておきました。`,
    nounTalkId: (g) => `Saya merangkum poin penting tentang “${g}” di catatan persiapan ujian.`,
    nounTalkEn: (g) => `I summarized key points about “${g}” in my exam prep notebook.`,
  },
};

const cleanGloss = (text) =>
  String(text || '')
    .split(/[;/]/)[0]
    .trim();

const plainText = (text) => stripAnn(text).replace(/[\s　、。！？,.!?「」『』（）()・〜~]+/gu, '');

export function validateAnnotationSafe(text, label) {
  if (typeof text !== 'string' || !text.trim()) {
    throw new Error(`Invalid empty text (${label})`);
  }
  const stripped = text.replace(/([\p{Script=Han}々〆ヵヶ]+)\[([ぁ-ゖァ-ヺー・\s]+)\]/gu, '');
  if (/[\[\]<>]/u.test(stripped)) {
    throw new Error(`Malformed kanji[kana] annotation (${label}): ${text}`);
  }
}

/** Map canonical N3 Excel Form string to VocabPos, posLabel, transitivity, and register. */
function classifyN3Form(row) {
  const form = String(row.form || 'Noun').trim();
  const term = row.term;
  const unitId = row.unitId;
  let pos = 'noun';
  let posLabelId;
  let posLabelEn;
  let transitivity;
  let register = unitId === 'U16' ? 'formal' : unitId === 'U19' ? 'casual' : 'neutral';

  if (/\(vi\)/i.test(form)) transitivity = 'intransitive';
  else if (/\(vt\)/i.test(form)) transitivity = 'transitive';

  if (/^Conjunction/i.test(form)) {
    pos = 'conjunction';
  } else if (/^Pronoun/i.test(form)) {
    pos = 'pronoun';
  } else if (/^Expression/i.test(form)) {
    pos = 'expression';
    if (unitId === 'U16' || /いらっしゃい|かしこまり|ご苦労/.test(term)) register = 'polite';
  } else if (/^Adverb/i.test(form)) {
    pos = 'adverb';
    if (/Suru-verb/i.test(form)) {
      posLabelId = 'Adverbia / Verba する · 副詞';
      posLabelEn = 'Adverb / Suru-verb · 副詞';
    } else if (/な-adjective/i.test(form)) {
      posLabelId = 'Adverbia / Sifat-な · 副詞';
      posLabelEn = 'Adverb / na-Adj · 副詞';
    }
  } else if (/^い-adjective/i.test(form)) {
    pos = 'i-adj';
  } else if (/^な-adjective/i.test(form)) {
    pos = 'na-adj';
  } else if (/^Honorific verb/i.test(form)) {
    pos = detectVerbGroup(term);
    posLabelId = 'Verba Hormat · 尊敬語';
    posLabelEn = 'Honorific Verb · 尊敬語';
    register = 'polite';
  } else if (/^Humble verb/i.test(form)) {
    pos = term === '存じる' || term === '申し上げる' || term === '差し上げる' ? 'verb-2' : 'verb-1';
    posLabelId = 'Verba Merendah · 謙譲語';
    posLabelEn = 'Humble Verb · 謙譲語';
    register = 'polite';
  } else if (/^Suru-verb/i.test(form)) {
    pos = 'verb-3';
  } else if (/^Ichidan verb/i.test(form)) {
    pos = 'verb-2';
  } else if (/^Godan verb/i.test(form)) {
    pos = 'verb-1';
  } else if (/^Noun \/ Suru-verb/i.test(form)) {
    pos = 'noun';
    posLabelId = 'Kata Benda / Verba する · 名詞';
    posLabelEn = 'Noun / Suru-verb · 名詞';
  } else if (/^Noun \/ な-adjective/i.test(form)) {
    pos = 'na-adj';
    posLabelId = 'Kata Benda / Sifat-な · な形容詞';
    posLabelEn = 'Noun / na-Adj · な形容詞';
  } else {
    pos = 'noun';
  }

  return {
    pos,
    posLabelId,
    posLabelEn,
    transitivity,
    register,
    isSuruNoun: /Noun \/ Suru-verb/i.test(form),
    isKeigo: /Honorific|Humble/i.test(form),
    keigoKind: /Honorific/i.test(form) ? 'honorific' : /Humble/i.test(form) ? 'humble' : null,
  };
}

function buildPlainPast(annotatedTerm, pos, teForm) {
  const plain = stripAnn(annotatedTerm);
  if (plain === '行く' || plain.endsWith('行く')) return `${annotatedTerm.slice(0, -1)}った`;
  if (teForm.endsWith('んで')) return `${teForm.slice(0, -1)}だ`;
  if (teForm.endsWith('いで')) return `${teForm.slice(0, -1)}だ`;
  if (teForm.endsWith('て')) return `${teForm.slice(0, -1)}た`;
  return `${teForm}た`;
}

function conjugateN3Verb(annotatedTerm, pos) {
  const plain = stripAnn(annotatedTerm);
  if (plain === '存じる') {
    return {
      masu: '存[ぞん]じます',
      te: '存[ぞん]じて',
      nai: '存[ぞん]じない',
      plainPast: '存[ぞん]じた',
    };
  }
  if (plain === 'おる') {
    return { masu: 'おります', te: 'おって', nai: 'おらない', plainPast: 'おった' };
  }
  const base = conjugateAnnotatedVerb(annotatedTerm, pos);
  return {
    ...base,
    plainPast: buildPlainPast(annotatedTerm, pos, base.te),
  };
}

function buildCollocations(annTerm, info, glossId, glossEn, locale) {
  const isId = locale === 'id';
  const g = isId ? glossId : glossEn;
  const { pos, transitivity, isSuruNoun, keigoKind } = info;

  if (keigoKind === 'honorific') {
    const conj = conjugateN3Verb(annTerm, pos);
    return [
      { ja: `先生[せんせい]が${conj.masu}`, translation: isId ? `guru ${g} (hormat)` : `the teacher ${g} (honorific)` },
      { ja: `どうぞ${conj.te}ください`, translation: isId ? `silakan ${g} (sopan)` : `please ${g} (polite)` },
    ];
  }
  if (keigoKind === 'humble') {
    const conj = conjugateN3Verb(annTerm, pos);
    return [
      { ja: `私[わたし]から${conj.masu}`, translation: isId ? `dari pihak saya ${g} (merendah)` : `I humbly ${g}` },
      { ja: `丁寧[ていねい]に${conj.masu}`, translation: isId ? `${g} dengan hormat` : `${g} respectfully` },
    ];
  }
  if (pos === 'verb-1' || pos === 'verb-2' || pos === 'verb-3') {
    const conj = conjugateN3Verb(annTerm, pos);
    const particle = transitivity === 'intransitive' ? 'が' : 'を';
    return [
      {
        ja: `〜${particle}${annTerm}`,
        translation: isId
          ? `${g} (${particle === 'が' ? 'subjek yang mengalami' : 'objek tindakan'})`
          : `${g} (${particle === 'が' ? 'subject marker が' : 'direct object を'})`,
      },
      {
        ja: `${conj.te}おく`,
        translation: isId ? `${g} lebih dulu sebagai persiapan` : `${g} in advance`,
      },
    ];
  }
  if (isSuruNoun) {
    return [
      { ja: `${annTerm}する`, translation: isId ? `melakukan ${g}` : `to do / carry out ${g}` },
      { ja: `${annTerm}を行[おこな]う`, translation: isId ? `melaksanakan ${g} (resmi)` : `conduct ${g} (formal)` },
    ];
  }
  if (pos === 'na-adj') {
    return [
      { ja: `${annTerm}な点[てん]`, translation: isId ? `poin yang ${g}` : `a ${g} point` },
      { ja: `${annTerm}に説明[せつめい]する`, translation: isId ? `menjelaskan secara ${g}` : `explain in a ${g} way` },
    ];
  }
  if (pos === 'i-adj') {
    const stem = annTerm.slice(0, -1);
    return [
      { ja: `${annTerm}状況[じょうきょう]`, translation: isId ? `situasi yang ${g}` : `a ${g} situation` },
      { ja: `${stem}くなる`, translation: isId ? `menjadi semakin ${g}` : `become more ${g}` },
    ];
  }
  if (pos === 'adverb') {
    return [
      { ja: `${annTerm}＋動詞[どうし]`, translation: isId ? `menerangkan tindakan (${g})` : `modifies a verb (${g})` },
      { ja: `${annTerm}変[か]わる`, translation: isId ? `berubah secara ${g}` : `change (${g})` },
    ];
  }
  if (pos === 'conjunction') {
    return [
      { ja: `文[ぶん]１。${annTerm}、文[ぶん]２。`, translation: isId ? `menghubungkan kalimat (${g})` : `links two sentences (${g})` },
    ];
  }
  if (pos === 'pronoun') {
    return [
      { ja: `${annTerm}の方[ほう]`, translation: isId ? `sebelah / pihak (${g})` : `this/that side (${g})` },
      { ja: `${annTerm}へどうぞ`, translation: isId ? `silakan ke ${g}` : `this way please (${g})` },
    ];
  }
  if (pos === 'expression') {
    return [
      { ja: `${annTerm}`, translation: isId ? `ungkapan utuh: “${g}”` : `set expression: “${g}”` },
    ];
  }
  return [
    { ja: `${annTerm}を確認[かくにん]する`, translation: isId ? `memeriksa ${g}` : `check ${g}` },
    { ja: `${annTerm}について話[はな]す`, translation: isId ? `membicarakan ${g}` : `talk about ${g}` },
  ];
}

function buildVocabUsage(row, info, annTerm, pairMeta, locale) {
  const isId = locale === 'id';
  const gloss = cleanGloss(isId ? row.meaningId : row.meaningEn);
  const { pos, transitivity, isSuruNoun, keigoKind } = info;
  const sceneTitle = row.unitTitle;

  if (keigoKind === 'honorific') {
    const conj = conjugateN3Verb(annTerm, pos);
    return isId
      ? `${annTerm} adalah bentuk hormat (尊敬語) untuk “${gloss}” yang meninggikan tindakan lawan bicara atau atasan (sopan: ${conj.masu}). Jangan dipakai untuk tindakan diri sendiri.`
      : `${annTerm} is an honorific verb (尊敬語) for “${gloss}” that elevates the actions of a superior or customer (polite: ${conj.masu}). Never use it for your own actions.`;
  }
  if (keigoKind === 'humble') {
    const conj = conjugateN3Verb(annTerm, pos);
    return isId
      ? `${annTerm} adalah bentuk merendah (謙譲語) untuk “${gloss}” yang digunakan untuk tindakan diri sendiri atau pihak sendiri kepada atasan/klien (sopan: ${conj.masu}).`
      : `${annTerm} is a humble verb (謙譲語) for “${gloss}”, used for your own or your company’s actions toward a superior or client (polite: ${conj.masu}).`;
  }
  if (pos === 'verb-1' || pos === 'verb-2' || pos === 'verb-3') {
    const conj = conjugateN3Verb(annTerm, pos);
    const groupLabel =
      pos === 'verb-1'
        ? isId ? 'verba Golongan 1 (五段)' : 'a Group 1 (Godan) verb'
        : pos === 'verb-2'
          ? isId ? 'verba Golongan 2 (一段)' : 'a Group 2 (Ichidan) verb'
          : isId ? 'verba Golongan 3 (する)' : 'a Group 3 (する) verb';
    const transNote =
      transitivity === 'intransitive'
        ? isId ? ' Bersifat intransitif (自動詞), subjek ditandai partikel が.' : ' Intransitive (自動詞), marking its subject with が.'
        : transitivity === 'transitive'
          ? isId ? ' Bersifat transitif (他動詞), objek langsung ditandai partikel を.' : ' Transitive (他動詞), marking its direct object with を.'
          : '';
    const pairHint = pairMeta
      ? isId
        ? ` Bedakan dengan pasangannya ${pairMeta.pairTerm} (${pairMeta.pairReading}).`
        : ` Contrast with its counterpart ${pairMeta.pairTerm} (${pairMeta.pairReading}).`
      : '';
    return isId
      ? `${annTerm} termasuk ${groupLabel} bermakna “${gloss}” (sopan: ${conj.masu}, bentuk-て: ${conj.te}).${transNote}${pairHint}`
      : `${annTerm} is ${groupLabel} meaning “${gloss}” (polite: ${conj.masu}, te-form: ${conj.te}).${transNote}${pairHint}`;
  }
  if (isSuruNoun) {
    return isId
      ? `${annTerm} dipakai sebagai kata benda (“${gloss}”) sekaligus bisa langsung digabung dengan する (${annTerm}する) untuk menyatakan tindakannya dalam topik ${sceneTitle.toLowerCase()}.`
      : `${annTerm} works both as a noun (“${gloss}”) and as a する-verb (${annTerm}する) in the context of ${sceneTitle.toLowerCase()}.`;
  }
  if (pos === 'na-adj') {
    return isId
      ? `${annTerm} merupakan kata sifat-な bermakna “${gloss}”. Saat menerangkan kata benda, sisipkan な (${annTerm}な + kata benda), dan pakai に saat menerangkan verba.`
      : `${annTerm} is a na-adjective meaning “${gloss}”. Insert な before a noun (${annTerm}な + noun), and use に before a verb.`;
  }
  if (pos === 'i-adj') {
    const stem = annTerm.slice(0, -1);
    return isId
      ? `${annTerm} adalah kata sifat-い bermakna “${gloss}” (negatif: ${stem}くない, bentuk keterangan: ${stem}く). Lazim muncul dalam konteks ${sceneTitle.toLowerCase()}.`
      : `${annTerm} is an i-adjective meaning “${gloss}” (negative: ${stem}くない, adverbial: ${stem}く), common in ${sceneTitle.toLowerCase()}.`;
  }
  if (pos === 'adverb') {
    return isId
      ? `${annTerm} adalah adverbia yang memberi nuansa “${gloss}” pada predikat di belakangnya. Perhatikan pasangan predikat yang alami pada contoh kalimat.`
      : `${annTerm} is an adverb adding the nuance “${gloss}” to the following predicate. Pay attention to natural predicate pairings in the examples.`;
  }
  if (pos === 'conjunction') {
    return isId
      ? `${annTerm} digunakan di awal kalimat atau klausa untuk menghubungkan alur gagasan dengan makna “${gloss}”.`
      : `${annTerm} stands at the head of a clause or sentence to connect ideas with the sense of “${gloss}”.`;
  }
  if (pos === 'pronoun') {
    return isId
      ? `${annTerm} dipakai sebagai kata tunjuk sopan bermakna “${gloss}” untuk arah, benda, maupun pihak dalam situasi resmi atau layanan.`
      : `${annTerm} is a polite demonstrative meaning “${gloss}”, used for direction, items, or people in formal and service contexts.`;
  }
  if (pos === 'expression') {
    return isId
      ? `${annTerm} adalah ungkapan tetap bermakna “${gloss}”. Kuasai situasi pemakaian serta tingkat kesopanannya sebagai satu frasa utuh.`
      : `${annTerm} is a set expression meaning “${gloss}”. Memorize it as a complete phrase together with its social context.`;
  }
  return isId
    ? `${annTerm} adalah kosakata N3 inti yang berarti “${gloss}” pada tema ${sceneTitle.toLowerCase()}.`
    : `${annTerm} is a core N3 noun meaning “${gloss}” in the theme of ${sceneTitle.toLowerCase()}.`;
}

function buildVocabExamples(row, info, annTerm, locale) {
  const isId = locale === 'id';
  const gloss = cleanGloss(isId ? row.meaningId : row.meaningEn);
  const scene = UNIT_SCENES[row.unitId] ?? UNIT_SCENES.U01;
  const { pos, transitivity, isSuruNoun, keigoKind } = info;

  if (keigoKind === 'honorific') {
    const conj = conjugateN3Verb(annTerm, pos);
    return [
      {
        context: isId ? 'Situasi hormat (atasan/tamu)' : 'Honorific (superior/guest)',
        ja: `部長[ぶちょう]が先[さき]ほど${conj.plainPast}通[とお]り、予定[よてい]を進[すす]めます。`,
        translation: isId
          ? `Kami akan menjalankan rencana sesuai dengan yang ${gloss} oleh kepala bagian tadi.`
          : `We will proceed with the plan just as the department manager ${gloss} earlier.`,
      },
      {
        context: isId ? 'Dialog layanan' : 'Service dialogue',
        ja: `A：お客様[きゃくさま]はもう${conj.masu}か。\nB：はい、こちらで${conj.te}いらっしゃいます。`,
        translation: isId
          ? `A: Apakah tamu sudah ${gloss}?\nB: Ya, beliau sedang ${gloss} di sebelah sini.`
          : `A: Has the guest already ${gloss}?\nB: Yes, they are doing so right over here.`,
      },
    ];
  }
  if (keigoKind === 'humble') {
    const conj = conjugateN3Verb(annTerm, pos);
    return [
      {
        context: isId ? 'Korespondensi klien' : 'Client correspondence',
        ja: `改[あらた]めて私[わたし]のほうから${conj.masu}ので、よろしくお願[ねが]いいたします。`,
        translation: isId
          ? `Dari pihak saya akan kembali ${gloss}, mohon kerja samanya.`
          : `I will ${gloss} from my side again; thank you for your consideration.`,
      },
      {
        context: isId ? 'Panggilan bisnis' : 'Business call',
        ja: `A：詳細[しょうさい]は既[すで]にご確認[かくにん]でしょうか。\nB：はい、担当者[たんとうしゃ]より${conj.te}おります。`,
        translation: isId
          ? `A: Apakah Anda sudah memeriksa detailnya?\nB: Ya, dari pihak kami sudah ${gloss}.`
          : `A: Have you already checked the details?\nB: Yes, on our side we have already ${gloss}.`,
      },
    ];
  }
  if (pos === 'verb-1' || pos === 'verb-2' || pos === 'verb-3') {
    const conj = conjugateN3Verb(annTerm, pos);
    if (transitivity === 'intransitive') {
      return [
        {
          context: isId ? scene.ctxA[0] : scene.ctxA[1],
          ja: `${scene.leadJa}状況[じょうきょう]が少[すこ]しずつ${conj.te}きました。`,
          translation: isId
            ? `${scene.leadId}keadaan perlahan mulai ${gloss}.`
            : `${scene.leadEn}the situation has gradually begun to ${gloss}.`,
        },
        {
          context: isId ? scene.ctxB[0] : scene.ctxB[1],
          ja: `${scene.sceneJa}自然[しぜん]に${annTerm}ことが増[ふ]えています。`,
          translation: isId
            ? `${scene.sceneId}kejadian yang secara alami ${gloss} semakin bertambah.`
            : `${scene.sceneEn}cases where things naturally ${gloss} are increasing.`,
        },
      ];
    }
    return [
      {
        context: isId ? scene.ctxA[0] : scene.ctxA[1],
        ja: `${scene.leadJa}必要[ひつよう]な点[てん]を丁寧[ていねい]に${conj.masu}。`,
        translation: isId
          ? `${scene.leadId}saya akan ${gloss} poin-poin penting dengan cermat.`
          : `${scene.leadEn}I will carefully ${gloss} the necessary points.`,
      },
      {
        context: isId ? scene.ctxB[0] : scene.ctxB[1],
        ja: `${scene.sceneJa}早[はや]めに${conj.te}おくと安心[あんしん]です。`,
        translation: isId
          ? `${scene.sceneId}lebih tenang jika kita sudah ${gloss} lebih awal.`
          : `${scene.sceneEn}it is reassuring to ${gloss} in advance.`,
      },
    ];
  }
  if (isSuruNoun) {
    return [
      {
        context: isId ? scene.ctxA[0] : scene.ctxA[1],
        ja: `${scene.leadJa}チーム全体[ぜんたい]で${annTerm}することになりました。`,
        translation: isId
          ? `${scene.leadId}diputuskan bahwa seluruh tim akan melakukan ${gloss}.`
          : `${scene.leadEn}it was decided that the whole team will carry out ${gloss}.`,
      },
      {
        context: isId ? scene.ctxB[0] : scene.ctxB[1],
        ja: `${scene.sceneJa}今回[こんかい]の${annTerm}の結果[けっか]を共有[きょうゆう]します。`,
        translation: isId
          ? `${scene.sceneId}kami membagikan hasil ${gloss} kali ini.`
          : `${scene.sceneEn}we will share the outcome of this ${gloss}.`,
      },
    ];
  }
  if (pos === 'na-adj') {
    return [
      {
        context: isId ? scene.ctxA[0] : scene.ctxA[1],
        ja: `${scene.leadJa}とても${annTerm}な対応[たいおう]が必要[ひつよう]だと感[かん]じました。`,
        translation: isId
          ? `${scene.leadId}saya merasa diperlukan sikap yang sangat ${gloss}.`
          : `${scene.leadEn}I felt that a very ${gloss} response was needed.`,
      },
      {
        context: isId ? scene.ctxB[0] : scene.ctxB[1],
        ja: `${scene.sceneJa}${annTerm}に判断[はんだん]するよう心[こころ]がけています。`,
        translation: isId
          ? `${scene.sceneId}saya berusaha membuat keputusan secara ${gloss}.`
          : `${scene.sceneEn}I try to make judgments in a ${gloss} manner.`,
      },
    ];
  }
  if (pos === 'i-adj') {
    const stem = annTerm.slice(0, -1);
    return [
      {
        context: isId ? scene.ctxA[0] : scene.ctxA[1],
        ja: `${scene.leadJa}想像[そうぞう]していたよりも${annTerm}と分[わ]かりました。`,
        translation: isId
          ? `${scene.leadId}ternyata kondisinya lebih ${gloss} daripada perkiraan.`
          : `${scene.leadEn}it turned out to be more ${gloss} than expected.`,
      },
      {
        context: isId ? scene.ctxB[0] : scene.ctxB[1],
        ja: `${scene.sceneJa}以前[いぜん]より${stem}く感[かん]じられる場面[ばめん]が増[ふ]えました。`,
        translation: isId
          ? `${scene.sceneId}situasi yang terasa ${gloss} kini lebih sering terjadi dibanding dulu.`
          : `${scene.sceneEn}moments that feel ${gloss} have become more common than before.`,
      },
    ];
  }
  if (pos === 'adverb') {
    return [
      {
        context: isId ? scene.ctxA[0] : scene.ctxA[1],
        ja: `${scene.leadJa}${annTerm}状況[じょうきょう]が変[か]わってきました。`,
        translation: isId
          ? `${scene.leadId}situasi mulai berubah (${gloss}).`
          : `${scene.leadEn}the situation has started changing (${gloss}).`,
      },
      {
        context: isId ? scene.ctxB[0] : scene.ctxB[1],
        ja: `${scene.sceneJa}${annTerm}対応[たいおう]することが求[もと]められます。`,
        translation: isId
          ? `${scene.sceneId}kita dituntut untuk bertindak secara ${gloss}.`
          : `${scene.sceneEn}we are expected to respond (${gloss}).`,
      },
    ];
  }
  if (pos === 'conjunction') {
    return [
      {
        context: isId ? scene.ctxA[0] : scene.ctxA[1],
        ja: `計画[けいかく]は順調[じゅんちょう]です。${annTerm}、細[こま]かい確認[かくにん]も忘[わす]れません。`,
        translation: isId
          ? `Rencana berjalan lancar. (${gloss}), kami juga tidak lupa mengecek detailnya.`
          : `The plan is on track. (${gloss}), we won’t forget the fine checks.`,
      },
      {
        context: isId ? scene.ctxB[0] : scene.ctxB[1],
        ja: `時間[じかん]が限[かぎ]られています。${annTerm}、優先[ゆうせん]順位[じゅんい]を決[き]めましょう。`,
        translation: isId
          ? `Waktu kita terbatas. (${gloss}), mari tentukan skala prioritas.`
          : `Time is limited. (${gloss}), let’s set our priorities.`,
      },
    ];
  }
  if (pos === 'pronoun') {
    return [
      {
        context: isId ? 'Penyambutan sopan' : 'Polite guidance',
        ja: `受付[うけつけ]は${annTerm}にございますので、お進[すす]みください。`,
        translation: isId
          ? `Meja resepsionis ada di ${gloss}, silakan melangkah ke sana.`
          : `The reception desk is at ${gloss}; please proceed that way.`,
      },
      {
        context: isId ? 'Korespondensi resmi' : 'Formal exchange',
        ja: `${annTerm}の資料[しりょう]をご覧[らん]いただきながらご説明[せつめい]します。`,
        translation: isId
          ? `Saya akan menjelaskan sambil Anda melihat materi di ${gloss}.`
          : `I will explain while you look at the materials on ${gloss}.`,
      },
    ];
  }
  if (pos === 'expression') {
    return [
      {
        context: isId ? scene.ctxA[0] : scene.ctxA[1],
        ja: `A：本日[ほんじつ]はどうもありがとうございました。\nB：いいえ、${annTerm}。`,
        translation: isId
          ? `A: Terima kasih banyak untuk hari ini.\nB: Sama-sama, “${gloss}”.`
          : `A: Thank you very much for today.\nB: Not at all — “${gloss}”.`,
      },
      {
        context: isId ? scene.ctxB[0] : scene.ctxB[1],
        ja: `${scene.sceneJa}相手[あいて]に「${annTerm}」と自然[しぜん]に伝[つた]えられると丁寧[ていねい]です。`,
        translation: isId
          ? `${scene.sceneId}sangat sopan bila dapat menyampaikan “${gloss}” secara alami.`
          : `${scene.sceneEn}it sounds polite to naturally say “${gloss}” in this situation.`,
      },
    ];
  }
  // Noun
  return [
    {
      context: isId ? scene.ctxA[0] : scene.ctxA[1],
      ja: scene.nounTalkJa(annTerm),
      translation: isId ? scene.nounTalkId(gloss) : scene.nounTalkEn(gloss),
    },
    {
      context: isId ? scene.ctxB[0] : scene.ctxB[1],
      ja: `${scene.leadJa}${annTerm}の大切[たいせつ]さを改[あらた]めて実感[じっかん]しました。`,
      translation: isId
        ? `${scene.leadId}saya kembali merasakan pentingnya “${gloss}”.`
        : `${scene.leadEn}I once again realized the importance of “${gloss}”.`,
    },
  ];
}

function buildVocabTrap(info, annTerm, pairMeta, locale) {
  const isId = locale === 'id';
  if (info.keigoKind === 'honorific') {
    return {
      wrong: isId ? `私[わたし]が${annTerm}` : `私[わたし]が${annTerm}`,
      right: isId ? `先生[せんせい]・部長[ぶちょう]が${annTerm}` : `先生[せんせい]・部長[ぶちょう]が${annTerm}`,
      note: isId
        ? `${annTerm} adalah 尊敬語 (hormat) — hanya untuk tindakan atasan/lawan bicara, jangan dipakai untuk diri sendiri.`
        : `${annTerm} is honorific (尊敬語) — use it for a superior or guest’s actions, never for your own.`,
    };
  }
  if (info.keigoKind === 'humble') {
    return {
      wrong: isId ? `お客様[きゃくさま]が${annTerm}` : `お客様[きゃくさま]が${annTerm}`,
      right: isId ? `私[わたし]（弊社[へいしゃ]）が${annTerm}` : `私[わたし]（弊社[へいしゃ]）が${annTerm}`,
      note: isId
        ? `${annTerm} adalah 謙譲語 (merendah) — khusus untuk tindakan diri sendiri atau pihak sendiri.`
        : `${annTerm} is humble (謙譲語) — use it only for your own or your in-group’s actions.`,
    };
  }
  if (info.pos === 'na-adj') {
    return {
      wrong: isId ? `${annTerm}＋名詞[めいし]` : `${annTerm} + Noun`,
      right: isId ? `${annTerm}な＋名詞[めいし]` : `${annTerm}な + Noun`,
      note: isId
        ? `${annTerm} adalah kata sifat-な; selalu sisipkan な saat langsung menerangkan kata benda.`
        : `${annTerm} is a na-adjective; always insert な when directly modifying a noun.`,
    };
  }
  if (pairMeta) {
    return {
      wrong: pairMeta.transitivity === 'intransitive' ? `〜を${annTerm}` : `〜が${annTerm}`,
      right: pairMeta.transitivity === 'intransitive' ? `〜が${annTerm}` : `〜を${annTerm}`,
      note: isId ? pairMeta.idNote : pairMeta.enNote,
    };
  }
  return undefined;
}

function buildQuestionObj(id, { prompt, stem, options, answerIdx, feedback, skill, hideFurigana }) {
  const opts = options.map((text, idx) => ({ id: OPTION_IDS[idx], text }));
  const correctOptionId = OPTION_IDS[answerIdx];
  const optionFeedback = Object.fromEntries(feedback.map((fb, idx) => [OPTION_IDS[idx], fb]));
  validateAnnotationSafe(prompt, `${id} prompt`);
  if (stem) validateAnnotationSafe(stem, `${id} stem`);
  opts.forEach((o, i) => validateAnnotationSafe(o.text, `${id} opt[${i}]`));
  feedback.forEach((f, i) => validateAnnotationSafe(f, `${id} fb[${i}]`));
  return {
    id,
    prompt,
    stem,
    skill,
    ...(hideFurigana ? { hideFurigana: true } : {}),
    options: opts,
    correctOptionId,
    explanation: optionFeedback[correctOptionId],
    optionFeedback,
  };
}

function buildFreshQ2Stem(row, info, annTerm, gloss, locale, idx) {
  const isId = locale === 'id';
  const scene = UNIT_SCENES[row.unitId] ?? UNIT_SCENES.U01;
  const { pos, isSuruNoun } = info;
  const variant = idx % 3;

  if (pos === 'verb-1' || pos === 'verb-2' || pos === 'verb-3') {
    const conj = conjugateN3Verb(annTerm, pos);
    const stems = [
      `${scene.qLeadJa}今月[こんげつ]中[じゅう]に（　）つもりです。`,
      `${scene.qLeadJa}まず最初[さいしょ]に（　）ことにしました。`,
      `${scene.qLeadJa}状況[じょうきょう]を見[み]てから（　）ようにしています。`,
    ];
    return {
      answerForm: annTerm,
      useMasu: false,
      prompt: isId
        ? `Pilih kata kerja yang berarti “${gloss}” untuk melengkapi kalimat berikut.`
        : `Choose the verb meaning “${gloss}” to complete the sentence.`,
      stem: variant === 0 ? `${scene.qLeadJa}できるだけ早[はや]く（　）。` : stems[variant],
      answerText: variant === 0 ? conj.masu : annTerm,
    };
  }
  if (isSuruNoun) {
    const stems = [
      `${scene.qLeadJa}チームで（　）することが決[き]まりました。`,
      `${scene.qLeadJa}今回[こんかい]の（　）について報告書[ほうこくしょ]を書[か]きました。`,
      `${scene.qLeadJa}事前[じぜん]に（　）しておけば安心[あんしん]です。`,
    ];
    return {
      answerText: annTerm,
      prompt: isId
        ? `Pilih kosakata yang berarti “${gloss}” untuk melengkapi kalimat berikut.`
        : `Choose the word meaning “${gloss}” to complete this sentence.`,
      stem: stems[variant],
    };
  }
  if (pos === 'na-adj') {
    const stems = [
      `${scene.qLeadJa}とても（　）な要素[ようそ]だと気[き]づきました。`,
      `${scene.qLeadJa}より（　）に改善[かいぜん]する案[あん]が出[で]ました。`,
      `${scene.qLeadJa}この点[てん]は特[とく]に（　）だと言[い]えます。`,
    ];
    return {
      answerText: annTerm,
      prompt: isId
        ? `Lengkapi kalimat berikut dengan kata sifat-な yang berarti “${gloss}”.`
        : `Complete the sentence with the na-adjective meaning “${gloss}”.`,
      stem: stems[variant],
    };
  }
  if (pos === 'i-adj') {
    const stems = [
      `${scene.qLeadJa}思[おも]っていた以上に（　）と感[かん]じました。`,
      `${scene.qLeadJa}かなり（　）印象[いんしょう]を受[う]けました。`,
      `${scene.qLeadJa}前[まえ]よりもずっと（　）ですね。`,
    ];
    return {
      answerText: annTerm,
      prompt: isId
        ? `Pilih kata sifat-い yang berarti “${gloss}” untuk melengkapi kalimat berikut.`
        : `Choose the i-adjective meaning “${gloss}” to complete this sentence.`,
      stem: stems[variant],
    };
  }
  if (pos === 'adverb') {
    const stems = [
      `${scene.qLeadJa}（　）準備[じゅんび]を進[すす]める必要[ひつよう]があります。`,
      `${scene.qLeadJa}結果[けっか]が（　）表[あらわ]れてきました。`,
      `${scene.qLeadJa}（　）確認[かくにん]してから判断[はんだん]しましょう。`,
    ];
    return {
      answerText: annTerm,
      prompt: isId
        ? `Pilih kata keterangan yang berarti “${gloss}” untuk melengkapi kalimat ini.`
        : `Choose the adverb meaning “${gloss}” to complete this sentence.`,
      stem: stems[variant],
    };
  }
  if (pos === 'conjunction') {
    return {
      answerText: annTerm,
      prompt: isId
        ? `Pilih kata penghubung yang berarti “${gloss}”.`
        : `Choose the conjunction meaning “${gloss}”.`,
      stem: `条件[じょうけん]は整[ととの]いました。（　）、最終[さいしゅう]確認[かくにん]を行[おこな]います。`,
    };
  }
  const stems = [
    `${scene.qLeadJa}（　）に関[かん]する情報[じょうほう]を整理[せいり]しました。`,
    `${scene.qLeadJa}新[あたら]しい（　）に注目[ちゅうもく]が集[あつ]まっています。`,
    `${scene.qLeadJa}メモに（　）の要点を書き留[かきと]めました。`,
  ];
  return {
    answerText: annTerm,
    prompt: isId
      ? `Pilih kosakata yang berarti “${gloss}” untuk melengkapi kalimat berikut.`
      : `Choose the word meaning “${gloss}” to complete the sentence.`,
    stem: stems[variant],
  };
}

/** Compile all 1,200 N3 vocabulary items and 350 N3 kanji items into a LexiconResource for `locale` ('id' | 'en'). */
export function compileN3Lexicon(meta, locale = 'id') {
  const isId = locale === 'id';
  const unitOrder = meta.unitOrder;

  // Build kanji lookup across all 350 N3 kanji
  const allKanjiRows = unitOrder.flatMap((uId) => meta.kanjiByUnit.get(uId) ?? []);
  const kanjiByChar = new Map(
    allKanjiRows.map((k) => [
      k.character,
      {
        id: k.id,
        unitId: k.unitId,
        meaningId: k.meaningId,
        meaningEn: k.meaningEn,
      },
    ])
  );

  // Build all vocabulary rows enriched with unitTitle and overridden EN glosses
  const allVocabRows = unitOrder.flatMap((uId) => {
    const uInfo = meta.unitMetaById.get(uId);
    const unitTitle = isId ? uInfo?.titleId ?? uId : uInfo?.titleEn ?? uId;
    return (meta.vocabByUnit.get(uId) ?? []).map((v) => ({
      ...v,
      meaningEn: EN_MEANING_OVERRIDES[v.id] ?? v.meaningEn,
      sourceMeaningEn: v.meaningEn,
      unitTitle,
    }));
  });

  const vocabByTerm = new Map(allVocabRows.map((v) => [v.term, v]));

  // 1. Compile all 1,200 Vocabulary items
  const vocabItems = [];
  for (const uId of unitOrder) {
    const unitRows = allVocabRows.filter((v) => v.unitId === uId);
    const unitReadings = unitRows.map((v) => v.reading).filter(Boolean);
    const classified = unitRows.map((row) => {
      const info = classifyN3Form(row);
      const annTerm = annotateTerm(row.term, row.reading);
      const meaning = isId ? row.meaningId : row.meaningEn;
      return { row, info, annTerm, meaning };
    });

    classified.forEach((entry, idx) => {
      const { row, info, annTerm, meaning } = entry;
      const glossId = cleanGloss(row.meaningId);
      const glossEn = cleanGloss(row.meaningEn);
      const gloss = isId ? glossId : glossEn;
      const isVerb = info.pos === 'verb-1' || info.pos === 'verb-2' || info.pos === 'verb-3';

      const pairMeta = TRANSITIVITY_PAIRS[row.term] ?? N3_EXTRA_PAIRS[row.term];
      const pairTarget = pairMeta ? vocabByTerm.get(pairMeta.pairTerm) : undefined;
      const pitch = lookupPitch(row.term, row.reading);
      const collocations = buildCollocations(annTerm, info, glossId, glossEn, locale);
      const trap = buildVocabTrap(info, annTerm, pairMeta, locale);

      // Kanji links for every N3 kanji appearing in this word
      const seenKanji = new Set();
      const kanjiLinks = [];
      for (const ch of [...row.term]) {
        if (!/\p{Script=Han}/u.test(ch) || seenKanji.has(ch)) continue;
        const found = kanjiByChar.get(ch);
        if (!found) continue;
        seenKanji.add(ch);
        kanjiLinks.push({
          character: ch,
          kanjiId: found.id,
          meaning: isId ? found.meaningId : found.meaningEn,
        });
      }

      // Nuance link: when another item in the same unit shares the same POS and is adjacent, optionally compare on every 6th word
      const nuance = [];
      if (pairMeta) {
        nuance.push({
          compareTerm: annotateTerm(pairMeta.pairTerm, pairMeta.pairReading),
          compareReading: pairMeta.pairReading,
          diff: isId ? pairMeta.idNote : pairMeta.enNote,
        });
      }

      const guide = {
        pos: info.pos,
        ...(isId && info.posLabelId ? { posLabel: info.posLabelId } : !isId && info.posLabelEn ? { posLabel: info.posLabelEn } : {}),
        ...(info.transitivity ? { transitivity: info.transitivity } : pairMeta ? { transitivity: pairMeta.transitivity } : {}),
        ...(pairMeta
          ? {
              pair: {
                ...(pairTarget ? { itemId: pairTarget.id } : {}),
                term: pairMeta.pairTerm,
                reading: pairMeta.pairReading,
                role: pairMeta.pairRole,
                note: isId ? pairMeta.idNote : pairMeta.enNote,
              },
            }
          : {}),
        ...(pitch ? { pitch } : {}),
        ...(isVerb ? { conjugations: conjugateN3Verb(annTerm, info.pos) } : {}),
        ...(info.register && info.register !== 'neutral' ? { register: info.register } : {}),
        ...(collocations.length ? { collocations } : {}),
        ...(trap ? { trap } : {}),
        ...(nuance.length ? { nuance } : {}),
        ...(kanjiLinks.length ? { kanjiLinks } : {}),
      };

      const usage = buildVocabUsage(row, info, annTerm, pairMeta, locale);
      const examples = buildVocabExamples(row, info, annTerm, locale);

      // Validate annotations on usage and examples
      validateAnnotationSafe(usage, `${row.id} usage`);
      examples.forEach((ex, i) => validateAnnotationSafe(ex.ja, `${row.id} ex[${i}]`));

      // Q1: Kanji reading (hideFurigana: true) for kanji terms; Meaning MCQ for kana-only terms
      const hasKanji = /\p{Script=Han}/u.test(row.term);
      let q1;
      if (hasKanji && row.reading) {
        const distractors = buildReadingDistractors(row.reading, unitReadings);
        while (distractors.length < 3) {
          distractors.push(`${row.reading}ん`.slice(0, row.reading.length + 1));
        }
        const ansIdx = idx % 4;
        const opts = distractors.slice(0, 3);
        opts.splice(ansIdx, 0, row.reading);
        const fb = opts.map((opt) =>
          opt === row.reading
            ? isId
              ? `Tepat! ${annTerm} dibaca ${row.reading} (“${gloss}”).`
              : `Correct! ${annTerm} is read ${row.reading} (“${gloss}”).`
            : isId
              ? `${opt} bukan bacaan ${row.term}; bacaan yang benar adalah ${row.reading}.`
              : `${opt} is not the reading of ${row.term}; the correct reading is ${row.reading}.`
        );
        q1 = buildQuestionObj(`${row.id}-Q1`, {
          prompt: isId
            ? `Pilih cara baca yang tepat untuk 「${row.term}」.`
            : `Choose the correct reading for 「${row.term}」.`,
          stem: collocations[0]?.ja ? stripAnn(collocations[0].ja) : row.term,
          options: opts,
          answerIdx: ansIdx,
          feedback: fb,
          skill: 'form',
          hideFurigana: true,
        });
      } else {
        const pool = classified.filter((c) => c.row.id !== row.id && cleanGloss(c.meaning) !== gloss);
        const ordered = [...pool.filter((c) => c.info.pos === info.pos), ...pool];
        const picked = [];
        const seenM = new Set([gloss]);
        for (const cand of ordered) {
          const cm = cleanGloss(cand.meaning);
          if (seenM.has(cm)) continue;
          seenM.add(cm);
          picked.push({ gloss: cm, annTerm: cand.annTerm });
          if (picked.length === 3) break;
        }
        const ansIdx = idx % 4;
        const opts = picked.map((p) => p.gloss);
        opts.splice(ansIdx, 0, gloss);
        const fb = opts.map((opt) => {
          if (opt === gloss) {
            return isId ? `Tepat! ${annTerm} berarti “${gloss}”.` : `Correct! ${annTerm} means “${gloss}”.`;
          }
          const match = picked.find((p) => p.gloss === opt);
          return isId
            ? `“${opt}” adalah makna ${match?.annTerm ?? 'kata lain'}, bukan ${annTerm}.`
            : `“${opt}” is the meaning of ${match?.annTerm ?? 'another word'}, not ${annTerm}.`;
        });
        q1 = buildQuestionObj(`${row.id}-Q1`, {
          prompt: isId ? `Apa makna ${annTerm} dalam konteks berikut?` : `What does ${annTerm} mean in this context?`,
          stem: collocations[0]?.ja ?? annTerm,
          options: opts,
          answerIdx: ansIdx,
          feedback: fb,
          skill: 'meaning',
        });
      }

      // Q2: Fresh non-recycled contextual completion
      const q2Spec = buildFreshQ2Stem(row, info, annTerm, gloss, locale, idx);
      const useMasuForm = isVerb && q2Spec.answerText.endsWith('ます');
      const distPool = classified
        .filter((c) => c.row.id !== row.id)
        .sort((a, b) => Number(b.info.pos === info.pos) - Number(a.info.pos === info.pos));
      const q2Dist = [];
      const seenOpt = new Set([q2Spec.answerText]);
      for (const cand of distPool) {
        const candIsVerb = cand.info.pos === 'verb-1' || cand.info.pos === 'verb-2' || cand.info.pos === 'verb-3';
        const formText = useMasuForm && candIsVerb ? conjugateN3Verb(cand.annTerm, cand.info.pos).masu : cand.annTerm;
        if (seenOpt.has(formText)) continue;
        seenOpt.add(formText);
        q2Dist.push({ form: formText, gloss: cleanGloss(cand.meaning) });
        if (q2Dist.length === 3) break;
      }
      const q2Ans = (idx + 1) % 4;
      const q2Opts = q2Dist.map((d) => d.form);
      q2Opts.splice(q2Ans, 0, q2Spec.answerText);
      const q2Fb = q2Opts.map((opt) => {
        if (opt === q2Spec.answerText) {
          return isId
            ? `Tepat! ${q2Spec.answerText} menyampaikan makna “${gloss}” pada konteks ini.`
            : `Correct! ${q2Spec.answerText} conveys “${gloss}” in this context.`;
        }
        const d = q2Dist.find((x) => x.form === opt);
        return isId
          ? `${opt} berarti “${d?.gloss ?? ''}”, bukan “${gloss}”.`
          : `${opt} means “${d?.gloss ?? ''}”, not “${gloss}”.`;
      });
      const q2 = buildQuestionObj(`${row.id}-Q2`, {
        prompt: q2Spec.prompt,
        stem: q2Spec.stem,
        options: q2Opts,
        answerIdx: q2Ans,
        feedback: q2Fb,
        skill: 'context',
      });

      vocabItems.push({
        id: row.id,
        track: 'vocabulary',
        unitId: row.unitId,
        term: row.term,
        reading: row.reading,
        meaning,
        sourceMeaningEn: row.sourceMeaningEn,
        usage,
        guide,
        examples,
        questions: [q1, q2],
      });
    });
  }

  // 2. Compile all 350 Kanji items
  const kanjiItems = [];
  for (const uId of unitOrder) {
    const unitKanji = meta.kanjiByUnit.get(uId) ?? [];
    const scene = UNIT_SCENES[uId] ?? UNIT_SCENES.U01;

    // Pre-build both examples for every kanji in the unit so we can build distinct unit distractors
    const prepared = unitKanji.map((k) => {
      const meaning = isId ? k.meaningId : k.meaningEn;
      const anchorWord = k.example;
      const anchorReading = k.reading;
      const anchorAnn = annotateTerm(anchorWord, anchorReading);
      const anchorVocab = vocabByTerm.get(anchorWord);
      const anchorOverride = N3_KANJI_ANCHOR_GLOSSES[anchorWord];
      const anchorGlossId = anchorVocab
        ? cleanGloss(anchorVocab.meaningId)
        : anchorOverride?.id ?? cleanGloss(k.meaningId);
      const anchorGlossEn = anchorVocab
        ? cleanGloss(anchorVocab.meaningEn)
        : anchorOverride?.en ?? cleanGloss(k.meaningEn);
      const anchorGloss = isId ? anchorGlossId : anchorGlossEn;

      const ex1 = {
        word: anchorWord,
        reading: anchorReading,
        annotated: anchorAnn,
        glossId: anchorGlossId,
        glossEn: anchorGlossEn,
        gloss: anchorGloss,
        ja: anchorVocab || anchorOverride
          ? `${scene.leadJa}${anchorAnn}について丁寧[ていねい]に確認[かくにん]しました。`
          : `${scene.leadJa}「${anchorAnn}」という表現[ひょうげん]をよく使[つか]います。`,
        translation: isId
          ? anchorVocab || anchorOverride
            ? `${scene.leadId}saya memeriksa dengan cermat hal terkait “${anchorGlossId}”.`
            : `${scene.leadId}ungkapan “${anchorGlossId}” (${anchorWord}) sering digunakan.`
          : anchorVocab || anchorOverride
            ? `${scene.leadEn}I carefully checked the details regarding “${anchorGlossEn}”.`
            : `${scene.leadEn}the expression “${anchorGlossEn}” (${anchorWord}) is frequently used.`,
      };

      // Find a distinct second compound word containing k.character
      const vocabMatches = allVocabRows.filter((v) => v.term.includes(k.character) && v.term.trim() !== anchorWord.trim());
      vocabMatches.sort((a, b) => Number(b.unitId === uId) - Number(a.unitId === uId) || a.id.localeCompare(b.id));
      const pickedVocab = vocabMatches[0];
      const companion = N3_KANJI_COMPANIONS[k.character];

      let ex2;
      if (pickedVocab) {
        const wAnn = annotateTerm(pickedVocab.term, pickedVocab.reading);
        const wGlossId = cleanGloss(pickedVocab.meaningId);
        const wGlossEn = cleanGloss(pickedVocab.meaningEn);
        const wInfo = classifyN3Form(pickedVocab);
        const wExamples = buildVocabExamples(pickedVocab, wInfo, wAnn, locale);
        ex2 = {
          word: pickedVocab.term,
          reading: pickedVocab.reading,
          annotated: wAnn,
          glossId: wGlossId,
          glossEn: wGlossEn,
          gloss: isId ? wGlossId : wGlossEn,
          ja: wExamples[0].ja,
          translation: wExamples[0].translation,
        };
      } else if (companion) {
        ex2 = {
          word: companion.word,
          reading: companion.reading,
          annotated: companion.annotated,
          glossId: companion.meaningId,
          glossEn: companion.meaningEn,
          gloss: isId ? companion.meaningId : companion.meaningEn,
          ja: companion.ja,
          translation: isId ? companion.id : companion.en,
        };
      } else {
        throw new Error(`Missing second example word for N3 kanji ${k.id} (${k.character})`);
      }

      return { k, meaning, ex1, ex2 };
    });

    const unitKanjiReadings = prepared.flatMap((p) => [p.ex1.reading, p.ex2.reading]).filter(Boolean);

    prepared.forEach((entry, idx) => {
      const { k, meaning, ex1, ex2 } = entry;
      const onLabel = k.on && k.on !== '-' ? k.on : null;
      const kunLabel = k.kun && k.kun !== '-' ? k.kun : null;
      const readingSummary = [
        onLabel ? `On: ${onLabel}` : null,
        kunLabel ? `Kun: ${kunLabel}` : null,
      ]
        .filter(Boolean)
        .join(' · ');

      const usage = isId
        ? `Kanji ${k.character} bermakna inti “${k.meaningId}”${readingSummary ? ` (${readingSummary})` : ''}. Bandingkan bacaannya pada dua kata nyata: ${ex1.annotated} (${ex1.reading}, “${ex1.glossId}”) dan ${ex2.annotated} (${ex2.reading}, “${ex2.glossId}”).`
        : `The kanji ${k.character} carries the core meaning “${k.meaningEn}”${readingSummary ? ` (${readingSummary})` : ''}. Compare its readings in two real words: ${ex1.annotated} (${ex1.reading}, “${ex1.glossEn}”) and ${ex2.annotated} (${ex2.reading}, “${ex2.glossEn}”).`;

      validateAnnotationSafe(usage, `${k.id} usage`);
      validateAnnotationSafe(ex1.ja, `${k.id} ex1`);
      validateAnnotationSafe(ex2.ja, `${k.id} ex2`);

      // Q1: Contextual meaning of anchor compound (ex1)
      const meaningDist = [];
      const seenM = new Set([ex1.gloss]);
      const rotatedNeighbors = prepared
        .slice((idx + 1) % prepared.length)
        .concat(prepared.slice(0, (idx + 1) % prepared.length))
        .filter((p) => p.k.id !== k.id);
      for (const nb of rotatedNeighbors) {
        if (seenM.has(nb.ex1.gloss)) continue;
        seenM.add(nb.ex1.gloss);
        meaningDist.push({ gloss: nb.ex1.gloss, ann: nb.ex1.annotated });
        if (meaningDist.length === 3) break;
      }
      // Fallback from global kanji if unit had overlapping glosses
      if (meaningDist.length < 3) {
        for (const fallback of allKanjiRows) {
          const fg = cleanGloss(isId ? fallback.meaningId : fallback.meaningEn);
          if (seenM.has(fg)) continue;
          seenM.add(fg);
          meaningDist.push({ gloss: fg, ann: annotateTerm(fallback.example, fallback.reading) });
          if (meaningDist.length === 3) break;
        }
      }
      const q1Ans = idx % 4;
      const q1Opts = meaningDist.map((d) => d.gloss);
      q1Opts.splice(q1Ans, 0, ex1.gloss);
      const q1Fb = q1Opts.map((opt) => {
        if (opt === ex1.gloss) {
          return isId
            ? `Tepat! Pada kalimat ini, ${ex1.annotated} berarti “${ex1.gloss}”.`
            : `Correct! In this sentence, ${ex1.annotated} means “${ex1.gloss}”.`;
        }
        const match = meaningDist.find((d) => d.gloss === opt);
        return isId
          ? `“${opt}” adalah arti ${match?.ann ?? 'kata lain'}. Kalimat ini memakai ${ex1.annotated}.`
          : `“${opt}” matches ${match?.ann ?? 'another word'}. This sentence uses ${ex1.annotated}.`;
      });
      const q1 = buildQuestionObj(`${k.id}-Q1`, {
        prompt: isId
          ? `Apa arti ${ex1.annotated} dalam kalimat berikut?`
          : `What does ${ex1.annotated} mean in this sentence?`,
        stem: ex1.ja,
        options: q1Opts,
        answerIdx: q1Ans,
        feedback: q1Fb,
        skill: 'meaning',
      });

      // Q2: Contextual reading of second word (ex2), hideFurigana: true
      const readDist = buildReadingDistractors(ex2.reading, [ex1.reading, ...unitKanjiReadings]);
      while (readDist.length < 3) {
        readDist.push(`${ex2.reading}う`.slice(0, ex2.reading.length + 1));
      }
      const q2Ans = (idx + 1) % 4;
      const q2Opts = readDist.slice(0, 3);
      q2Opts.splice(q2Ans, 0, ex2.reading);
      const q2Fb = q2Opts.map((opt) =>
        opt === ex2.reading
          ? isId
            ? `Tepat! ${ex2.annotated} dibaca ${ex2.reading} (“${ex2.gloss}”).`
            : `Correct! ${ex2.annotated} is read ${ex2.reading} (“${ex2.gloss}”).`
          : isId
            ? `${opt} bukan bacaan ${ex2.word}. Bacaan yang tepat adalah ${ex2.reading}.`
            : `${opt} is not the reading of ${ex2.word}. The correct reading is ${ex2.reading}.`
      );
      const q2 = buildQuestionObj(`${k.id}-Q2`, {
        prompt: isId
          ? `Pilih cara baca kata ${ex2.word} dalam kalimat berikut.`
          : `Choose the reading of ${ex2.word} in this sentence.`,
        stem: stripAnn(ex2.ja),
        options: q2Opts,
        answerIdx: q2Ans,
        feedback: q2Fb,
        skill: 'form',
        hideFurigana: true,
      });

      kanjiItems.push({
        id: k.id,
        track: 'kanji',
        unitId: k.unitId,
        term: k.character,
        reading: k.reading,
        meaning,
        sourceMeaningEn: k.meaningEn,
        usage,
        on: k.on === '-' ? '' : k.on,
        kun: k.kun === '-' ? '' : k.kun,
        examples: [
          { word: ex1.word, reading: ex1.reading, ja: ex1.ja, translation: ex1.translation },
          { word: ex2.word, reading: ex2.reading, ja: ex2.ja, translation: ex2.translation },
        ],
        questions: [q1, q2],
      });
    });
  }

  return {
    courseId: 'jlpt-n3',
    version: '1.0.0',
    sourceSha256: meta.sha256,
    readyUnits: [...unitOrder],
    editorial: {
      status: 'complete',
      contentSha256: '',
    },
    items: [...vocabItems, ...kanjiItems],
  };
}
