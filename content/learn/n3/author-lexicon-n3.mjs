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
import { N3_VOCAB_CONTENT, N3_KANJI_CONTENT } from './lexicon/index.mjs';

const OPTION_IDS = ['a', 'b', 'c', 'd'];

// Accurate English meaning overrides where JMdict primary gloss points to a non-target homonym
const EN_MEANING_OVERRIDES = {
  V0296: 'with trouble; at great pains; rare opportunity',
  V0355: 'please; somehow; by all means',
  V0418: 'eventually; sooner or later; someday',
  V0472: 'even if; even though',
  V0540: 'although; though; mind you',
  V0658: 'again; also; furthermore; moreover',
  V0941: 'to be; to exist (humble)',
  V0943: 'to give; to offer (humble)',
  V0946: 'to receive an order / accept (humble)',
  V1070: 'right now; at present (polite)',
  V1074: 'at last; finally; when the time comes',
  V1126: 'quite; fairly; fine / no thank you',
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
      const authored = N3_VOCAB_CONTENT[row.id];
      if (!authored) {
        throw new Error(`Missing authored N3 vocab entry for ${row.id} (${row.term})`);
      }
      const glossId = cleanGloss(row.meaningId);
      const glossEn = cleanGloss(row.meaningEn);
      const gloss = isId ? glossId : glossEn;
      const isVerb = info.pos === 'verb-1' || info.pos === 'verb-2' || info.pos === 'verb-3';

      const pairMeta = TRANSITIVITY_PAIRS[row.term] ?? N3_EXTRA_PAIRS[row.term];
      const pairTarget = pairMeta ? vocabByTerm.get(pairMeta.pairTerm) : undefined;
      const pitch = lookupPitch(row.term, row.reading);
      const authoredMeta = authored[3] ?? {};
      const effectiveRegister = authoredMeta.reg ?? info.register;

      const collocations = authored[0].map(([ja, idTr, enTr]) => ({ ja, translation: isId ? idTr : enTr }));

      const trap = authoredMeta.trap
        ? {
            wrong: authoredMeta.trap[0],
            right: authoredMeta.trap[1],
            note: isId ? authoredMeta.trap[2] : authoredMeta.trap[3],
          }
        : buildVocabTrap(info, annTerm, pairMeta, locale);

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

      const nuance = [];
      const seenNuance = new Set();
      if (pairMeta) {
        const cmp = annotateTerm(pairMeta.pairTerm, pairMeta.pairReading);
        seenNuance.add(stripAnn(cmp));
        nuance.push({
          compareTerm: cmp,
          compareReading: pairMeta.pairReading,
          diff: isId ? pairMeta.idNote : pairMeta.enNote,
        });
      }
      if (Array.isArray(authoredMeta.nuance)) {
        for (const [cmpTerm, cmpReading, idDiff, enDiff] of authoredMeta.nuance) {
          const key = stripAnn(cmpTerm);
          if (seenNuance.has(key)) continue;
          seenNuance.add(key);
          nuance.push({
            compareTerm: cmpTerm,
            compareReading: cmpReading,
            diff: isId ? idDiff : enDiff,
          });
        }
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
        ...(effectiveRegister && effectiveRegister !== 'neutral' ? { register: effectiveRegister } : {}),
        ...(collocations.length ? { collocations } : {}),
        ...(trap ? { trap } : {}),
        ...(nuance.length ? { nuance } : {}),
        ...(kanjiLinks.length ? { kanjiLinks } : {}),
      };

      const usage = buildVocabUsage(row, info, annTerm, pairMeta, locale);
      const examples = authored[1].map(([ctxId, ctxEn, ja, idTr, enTr]) => ({
        context: isId ? ctxId : ctxEn,
        ja,
        translation: isId ? idTr : enTr,
      }));

      // Validate annotations on usage, collocations, examples, trap, and nuance
      validateAnnotationSafe(usage, `${row.id} usage`);
      collocations.forEach((c, i) => validateAnnotationSafe(c.ja, `${row.id} col[${i}]`));
      examples.forEach((ex, i) => validateAnnotationSafe(ex.ja, `${row.id} ex[${i}]`));
      if (trap) {
        validateAnnotationSafe(trap.wrong, `${row.id} trap.wrong`);
        validateAnnotationSafe(trap.right, `${row.id} trap.right`);
      }
      nuance.forEach((n, i) => validateAnnotationSafe(n.compareTerm, `${row.id} nuance[${i}]`));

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
      const [stemJa, ansOverride] = authored[2];
      const afterBlankQ2 = stemJa.split('（　）')[1] ?? '';
      let answerText = ansOverride ?? annTerm;
      if (!ansOverride && info.pos === 'verb-3' && annTerm.endsWith('する') && /^(し|さ|でき|せ|する)/.test(afterBlankQ2)) {
        answerText = annTerm.slice(0, -2);
      }
      const promptByPos = {
        'verb-1': isId ? `Pilih kata kerja yang berarti “${gloss}” untuk melengkapi kalimat berikut.` : `Choose the verb meaning “${gloss}” to complete the sentence.`,
        'verb-2': isId ? `Pilih kata kerja yang berarti “${gloss}” untuk melengkapi kalimat berikut.` : `Choose the verb meaning “${gloss}” to complete the sentence.`,
        'verb-3': isId ? `Pilih kata kerja yang berarti “${gloss}” untuk melengkapi kalimat berikut.` : `Choose the verb meaning “${gloss}” to complete the sentence.`,
        'na-adj': isId ? `Lengkapi kalimat berikut dengan kata sifat-な yang berarti “${gloss}”.` : `Complete the sentence with the na-adjective meaning “${gloss}”.`,
        'i-adj': isId ? `Pilih kata sifat-い yang berarti “${gloss}” untuk melengkapi kalimat berikut.` : `Choose the i-adjective meaning “${gloss}” to complete this sentence.`,
        adverb: isId ? `Pilih kata keterangan yang berarti “${gloss}” untuk melengkapi kalimat ini.` : `Choose the adverb meaning “${gloss}” to complete this sentence.`,
        conjunction: isId ? `Pilih kata penghubung yang berarti “${gloss}”.` : `Choose the conjunction meaning “${gloss}”.`,
      };
      const q2Spec = {
        prompt:
          promptByPos[info.pos] ??
          (isId
            ? `Pilih kosakata yang berarti “${gloss}” untuk melengkapi kalimat berikut.`
            : `Choose the word meaning “${gloss}” to complete the sentence.`),
        stem: stemJa,
        answerText,
        afterBlank: afterBlankQ2,
      };

      const afterBlank = q2Spec.afterBlank ?? '';
      const ansPlain = stripAnn(q2Spec.answerText);
      const needsSuruStem = info.pos === 'verb-3' && /^(し|さ|でき|せ|する)/.test(afterBlank);
      const needsMasuStem = isVerb && /^ま(す|した|せん|しょう)/.test(afterBlank);
      const needsTeStem = isVerb && /^(て|た|たり|たら)/.test(afterBlank);
      const needsDeStem = isVerb && /^(で|だ|だり|だら)/.test(afterBlank);
      const needsNaiStem = isVerb && /^(ない|なかっ|ず|ぬ|れ|られ|せ|させ)/.test(afterBlank);
      const useMasuForm = isVerb && ansPlain.endsWith('ます');
      const useMasuPast = isVerb && ansPlain.endsWith('ました');
      const useTeForm = isVerb && !needsTeStem && !needsDeStem && (ansPlain.endsWith('て') || ansPlain.endsWith('で'));
      const usePlainPast = isVerb && !needsTeStem && !needsDeStem && (ansPlain.endsWith('た') || ansPlain.endsWith('だ')) && !useMasuPast;
      const useNaiForm = isVerb && ansPlain.endsWith('ない');
      const needsIAdjStem = info.pos === 'i-adj' && !ansPlain.endsWith('い') && /^(く|かっ|さ|そう)/.test(afterBlank);

      const distPool = classified
        .filter((c) => c.row.id !== row.id)
        .sort((a, b) => Number(b.info.pos === info.pos) - Number(a.info.pos === info.pos));
      const q2Dist = [];
      const seenOpt = new Set([q2Spec.answerText]);
      for (const cand of distPool) {
        const candPos = cand.info.pos;
        const candIsVerb = candPos === 'verb-1' || candPos === 'verb-2' || candPos === 'verb-3';
        let formText = cand.annTerm;
        if (needsSuruStem) {
          if (candPos === 'verb-3' && cand.annTerm.endsWith('する')) formText = cand.annTerm.slice(0, -2);
          else if (!cand.info.isSuruNoun) continue;
        } else if (candIsVerb) {
          const conj = conjugateN3Verb(cand.annTerm, candPos);
          if (needsMasuStem) {
            formText = conj.masu.slice(0, -2);
          } else if (needsTeStem) {
            if (!conj.te.endsWith('て')) continue;
            formText = conj.te.slice(0, -1);
          } else if (needsDeStem) {
            if (!conj.te.endsWith('で')) continue;
            formText = conj.te.slice(0, -1);
          } else if (needsNaiStem) {
            if (afterBlank.startsWith('られ') && candPos !== 'verb-2') continue;
            if (afterBlank.startsWith('れ') && !afterBlank.startsWith('られ') && candPos !== 'verb-1') continue;
            formText = conj.nai.slice(0, -2);
          } else if (useMasuForm) {
            formText = conj.masu;
          } else if (useMasuPast) {
            formText = `${conj.masu.slice(0, -1)}した`;
          } else if (useTeForm) {
            formText = conj.te;
          } else if (usePlainPast) {
            formText = conj.plainPast;
          } else if (useNaiForm) {
            formText = conj.nai;
          }
        } else if (needsIAdjStem && candPos === 'i-adj' && cand.annTerm.endsWith('い')) {
          formText = cand.annTerm.slice(0, -1);
        }
        if (!formText || seenOpt.has(formText)) continue;
        seenOpt.add(formText);
        q2Dist.push({ form: formText, gloss: cleanGloss(cand.meaning) });
        if (q2Dist.length === 3) break;
      }
      // Fallback if strict inflection filter yielded fewer than 3 distractors in this unit
      if (q2Dist.length < 3) {
        for (const cand of distPool) {
          let formText = cand.annTerm;
          if (cand.info.pos === 'verb-3' && needsSuruStem && formText.endsWith('する')) {
            formText = formText.slice(0, -2);
          }
          if (!formText || seenOpt.has(formText)) continue;
          seenOpt.add(formText);
          q2Dist.push({ form: formText, gloss: cleanGloss(cand.meaning) });
          if (q2Dist.length === 3) break;
        }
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

  const compiledVocabById = new Map(vocabItems.map((v) => [v.id, v]));

  // 2. Compile all 350 Kanji items
  const kanjiItems = [];
  for (const uId of unitOrder) {
    const unitKanji = meta.kanjiByUnit.get(uId) ?? [];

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

      const authoredKanji = N3_KANJI_CONTENT[k.id];
      if (!authoredKanji) {
        throw new Error(`Missing authored N3 kanji entry for ${k.id} (${k.character})`);
      }
      const ex1 = {
        word: anchorWord,
        reading: anchorReading,
        annotated: anchorAnn,
        glossId: anchorGlossId,
        glossEn: anchorGlossEn,
        gloss: anchorGloss,
        ja: authoredKanji[0],
        translation: isId ? authoredKanji[1] : authoredKanji[2],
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
        const compiledV = compiledVocabById.get(pickedVocab.id);
        const pickedEx =
          compiledV?.examples.find((e) => e.ja !== ex1.ja) ??
          compiledV?.examples[0];
        if (!pickedEx) {
          throw new Error(`Missing compiled vocab example for ${pickedVocab.id} (kanji ${k.id})`);
        }
        ex2 = {
          word: pickedVocab.term,
          reading: pickedVocab.reading,
          annotated: wAnn,
          glossId: wGlossId,
          glossEn: wGlossEn,
          gloss: isId ? wGlossId : wGlossEn,
          ja: pickedEx.ja,
          translation: pickedEx.translation,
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
