import { readFileSync } from 'node:fs';
import {
  annotateTerm,
  buildReadingDistractors,
  conjugateAnnotatedVerb,
  detectVerbGroup,
  stripAnn,
} from './shared-linguistics.mjs';
import { SENSEI_SPECIALS, TRANSITIVITY_PAIRS } from './sensei-notes.mjs';
import { lookupPitch } from './pitch-accent.mjs';

const PRONOUNS = new Set([
  'これ', 'それ', 'あれ', 'この', 'その', 'あの', 'どれ', 'どの', 'ここ', 'そこ', 'あそこ', 'どこ',
  '何の', '誰の', 'いつ', '何時', '何分', 'いくら', 'どんな', 'どちら', 'どっち', 'どうして', 'なぜ',
  '彼', '彼女', '私たち', 'みんな', '皆さん', 'どうやって',
]);

const CONJUNCTIONS = new Set(['それから', 'そして', 'でも', 'だから']);

const EXPRESSIONS = new Set(['どうでしたか', 'どうも', 'どうぞ', 'おかわり']);

const COUNTERS = new Set([
  '一', '二', '三', '四', '五', '六', '七', '八', '九', '十', '零',
  '時', '分', '半', '円', '百', '千', '万',
  '一つ', '二つ', '三つ', '四つ', '五つ', '六つ', '七つ', '八つ', '九つ', '十個',
  '一枚', '一本', '一個', '一人', '二人', '三人', '何人', '一日',
]);

const ADVERBS = new Set([
  '真っ直ぐ', 'いつも', 'よく', '時々', 'あまり', '全然', 'とても', '本当に',
  '一緒に', '別々に', 'もちろん', 'まだ', 'もう', 'まず', '静かに', 'すぐ', 'ちょっと',
  'たいてい', '普段', 'もっと', '少し', 'たくさん', 'きっと', 'いつか', '一番', 'たぶん',
  'ゆっくり', '早く',
]);

const NA_ADJECTIVES = new Set([
  '元気', '好き', '嫌い', '大好き', '大嫌い', '上手', '下手', '得意', '苦手',
  '便利', '不便', '静か', '賑やか', '有名', 'きれい', '大切', '素敵', '暇',
  '必要', '大丈夫', '安全', '危険', '自由', '熱心', '大変', '心配',
]);

const NON_I_ADJ_ENDING_I = new Set([
  'きれい', '嫌い', '大嫌い', 'お祝い', '間違い', 'たいてい',
]);

const VERB_OVERRIDES = new Set(['できる', '絵を描く', '気をつける', '持って行く']);

const BOILERPLATE_RE = /jangan menerjemahkan susunan bahasa Jepang secara kata per kata|bila termasuk な-adjektiva|Pilih bentuk sapaan hormat bila menyebut atau menyapa anggota keluarga|adalah bentuk kamus kata kerja\. Dalam contoh digunakan bentuk sopan|tidak kehilangan akhiran い|menerangkan sifat atau keadaan\./iu;

const cleanMeaning = (text) => String(text || '').split(';')[0].trim();

function classifyN5Pos(item) {
  const { term, meaningEn } = item;
  if (CONJUNCTIONS.has(term)) return 'conjunction';
  if (EXPRESSIONS.has(term)) return 'expression';
  if (PRONOUNS.has(term)) return 'pronoun';
  if (COUNTERS.has(term)) return 'counter';
  if (ADVERBS.has(term)) return 'adverb';
  if (NA_ADJECTIVES.has(term)) return 'na-adj';
  if (VERB_OVERRIDES.has(term) || /^to\b/i.test(meaningEn) || term.endsWith('する')) {
    return detectVerbGroup(term);
  }
  if (!NON_I_ADJ_ENDING_I.has(term) && term.endsWith('い') && !/^a\b|celebration|mistake/i.test(meaningEn)) {
    return 'i-adj';
  }
  return 'noun';
}

function buildTrickyNaTrap(annTerm, term, locale) {
  if (term === 'きれい' || term === '嫌い' || term === '大嫌い' || term === '有名') {
    return locale === 'id'
      ? { wrong: `${annTerm}くない`, right: `${annTerm}じゃない / ${annTerm}な + N`, note: `Meski bunyi akhirnya berujung い, ${annTerm} adalah Kata Sifat-な! Pakai な sebelum kata benda dan じゃない untuk bentuk negatif.` }
      : { wrong: `${annTerm}くない`, right: `${annTerm}じゃない / ${annTerm}な + N`, note: `Despite ending in い sound, ${annTerm} is a na-adjective! Use な before nouns and じゃない for negative.` };
  }
  if (['好き', '大好き', '上手', '下手', '得意', '苦手'].includes(term)) {
    return locale === 'id'
      ? { wrong: `〜を${annTerm}です`, right: `〜が${annTerm}です`, note: `${annTerm} adalah Kata Sifat-な yang menandai objek dengan partikel が (bukan を).` }
      : { wrong: `〜を${annTerm}です`, right: `〜が${annTerm}です`, note: `${annTerm} is a na-adjective that marks its object with particle が (never を).` };
  }
  return locale === 'id'
    ? { wrong: `${annTerm} + Kata Benda (tanpa な)`, right: `${annTerm}な + Kata Benda`, note: `${annTerm} adalah Kata Sifat-な — wajib menyisipkan な saat langsung menerangkan kata benda.` }
    : { wrong: `${annTerm} + Noun (without な)`, right: `${annTerm}な + Noun`, note: `${annTerm} is a na-adjective — always insert な when directly modifying a noun.` };
}

function buildSenseiUsage(item, pos, annTerm, baseUsage, locale, unitTitle) {
  const special = SENSEI_SPECIALS[item.term]?.[locale];
  if (special?.usage) return special.usage;
  if (locale === 'id' && baseUsage && !BOILERPLATE_RE.test(baseUsage)) return baseUsage;
  const gloss = cleanMeaning(locale === 'id' ? item.meaning : item.meaningEn);
  if (pos === 'verb-1') {
    const conj = conjugateAnnotatedVerb(annTerm, pos);
    return locale === 'id'
      ? `Kata kerja Golongan 1 (五段) yang berarti “${gloss}”. Bentuk sopannya ${conj.masu} dan bentuk-て ${conj.te}; perhatikan partikel yang mendahului objek atau tempatnya.`
      : `Group 1 (Godan) verb meaning “${gloss}”. Polite form is ${conj.masu} and te-form is ${conj.te}; pay attention to the particle linking its object or location.`;
  }
  if (pos === 'verb-2') {
    const conj = conjugateAnnotatedVerb(annTerm, pos);
    return locale === 'id'
      ? `Kata kerja Golongan 2 (一段) yang berarti “${gloss}”. Cukup lepas る untuk membentuk ${conj.masu} (sopan) atau ${conj.te} (bentuk-て).`
      : `Group 2 (Ichidan) verb meaning “${gloss}”. Drop る to form ${conj.masu} (polite) or ${conj.te} (te-form).`;
  }
  if (pos === 'verb-3') {
    const conj = conjugateAnnotatedVerb(annTerm, pos);
    return locale === 'id'
      ? `Kata kerja Golongan 3 (不規則 / berpola する) yang berarti “${gloss}”. Bentuk sopannya ${conj.masu} dan bentuk-て ${conj.te}.`
      : `Group 3 (irregular / する) verb meaning “${gloss}”. Polite form is ${conj.masu} and te-form is ${conj.te}.`;
  }
  if (pos === 'i-adj') {
    const stem = annTerm.slice(0, -1);
    return locale === 'id'
      ? `Kata sifat-い yang menyatakan “${gloss}”. Dapat langsung menerangkan kata benda (${annTerm} + N); bentuk negatifnya ${stem}くない.`
      : `i-adjective expressing “${gloss}”. Modifies nouns directly (${annTerm} + N); its negative form is ${stem}くない.`;
  }
  if (pos === 'na-adj') {
    return locale === 'id'
      ? `Kata sifat-な yang menyatakan “${gloss}”. Tambahkan な sebelum kata benda (${annTerm}な + N) dan gunakan ${annTerm}です untuk predikat sopan.`
      : `na-adjective expressing “${gloss}”. Insert な before a noun (${annTerm}な + N) and use ${annTerm}です as a polite predicate.`;
  }
  if (pos === 'adverb') {
    return locale === 'id'
      ? `Kata keterangan (副詞) yang memberi nuansa “${gloss}”. Diletakkan sebelum kata kerja atau kata sifat yang diterangkan dalam konteks ${unitTitle.toLowerCase()}.`
      : `Adverb conveying “${gloss}”. Placed before the verb or adjective it modifies in the context of ${unitTitle.toLowerCase()}.`;
  }
  if (pos === 'counter') {
    return locale === 'id'
      ? `Unsur bilangan/penghitung “${gloss}”. Hafalkan bacaan utuhnya bersama benda yang dihitung karena beberapa angka mengalami perubahan bunyi.`
      : `Number or counter for “${gloss}”. Learn its reading together with counted items, as several numerals undergo sound shifts.`;
  }
  if (pos === 'pronoun') {
    return locale === 'id'
      ? `Kata ganti / kata penunjuk untuk “${gloss}”. Perhatikan jarak pembicara–lawan bicara serta apakah kata ini berdiri sendiri atau harus diikuti kata benda.`
      : `Pronoun / demonstrative for “${gloss}”. Pay attention to speaker–listener distance and whether it stands alone or requires a noun.`;
  }
  if (pos === 'conjunction') {
    return locale === 'id'
      ? `Kata penghubung antar-kalimat yang berarti “${gloss}”. Diletakkan di awal kalimat kedua untuk memperjelas alur logika pembicaraan.`
      : `Sentence connector meaning “${gloss}”. Placed at the start of the next sentence to clarify the logical flow.`;
  }
  if (pos === 'expression') {
    return locale === 'id'
      ? `Ungkapan praktis sehari-hari yang berarti “${gloss}”. Dipakai sebagai satu kesatuan kalimat atau respons sopan.`
      : `Practical everyday expression meaning “${gloss}”. Used as a set phrase or polite conversational response.`;
  }
  return locale === 'id'
    ? `Kata benda yang berarti “${gloss}” dalam topik ${unitTitle.toLowerCase()}. Padukan dengan partikel が/を/に/で sesuai perannya sebagai subjek, objek, atau lokasi.`
    : `Noun meaning “${gloss}” in the topic of ${unitTitle.toLowerCase()}. Pair it with particles が/を/に/で according to its role in the sentence.`;
}

function buildDefaultCollocations(annTerm, pos, gloss, locale) {
  if (pos === 'verb-1' || pos === 'verb-2' || pos === 'verb-3') {
    const conj = conjugateAnnotatedVerb(annTerm, pos);
    return [
      { ja: `${conj.masu}`, translation: locale === 'id' ? `${gloss} (sopan)` : `${gloss} (polite)` },
      { ja: `${conj.te}ください`, translation: locale === 'id' ? `tolong ${gloss}` : `please ${gloss}` },
    ];
  }
  if (pos === 'i-adj') {
    const stem = annTerm.slice(0, -1);
    return [
      { ja: `とても${annTerm}です`, translation: locale === 'id' ? `sangat ${gloss}` : `very ${gloss}` },
      { ja: `あまり${stem}くないです`, translation: locale === 'id' ? `tidak terlalu ${gloss}` : `not very ${gloss}` },
    ];
  }
  if (pos === 'na-adj') {
    return [
      { ja: `${annTerm}な人[ひと]・もの`, translation: locale === 'id' ? `orang/hal yang ${gloss}` : `${gloss} person/thing` },
      { ja: `${annTerm}ではありません`, translation: locale === 'id' ? `tidak ${gloss}` : `not ${gloss}` },
    ];
  }
  if (pos === 'noun') {
    return [
      { ja: `${annTerm}があります`, translation: locale === 'id' ? `ada ${gloss}` : `there is ${gloss}` },
      { ja: `この${annTerm}`, translation: locale === 'id' ? `${gloss} ini` : `this ${gloss}` },
    ];
  }
  return [];
}

function buildSecondExample(item, pos, annTerm, ex0Ja, locale) {
  const gloss = cleanMeaning(locale === 'id' ? item.meaning : item.meaningEn);
  const candidates = [];

  if (pos === 'verb-1' || pos === 'verb-2' || pos === 'verb-3') {
    const conj = conjugateAnnotatedVerb(annTerm, pos);
    candidates.push(
      {
        context: locale === 'id' ? 'Dialog singkat' : 'Short dialogue',
        ja: `A：もう${conj.masu}か。\nB：はい、これから${conj.masu}。`,
        translation: locale === 'id' ? `A: Apakah akan segera ${gloss}?\nB: Ya, sebentar lagi saya akan ${gloss}.` : `A: Are you about to ${gloss}?\nB: Yes, I am going to ${gloss} now.`,
      },
      {
        context: locale === 'id' ? 'Percakapan' : 'Conversation',
        ja: `明日[あした]も${conj.masu}か。`,
        translation: locale === 'id' ? `Apakah besok juga akan ${gloss}?` : `Will you ${gloss} tomorrow as well?`,
      }
    );
  } else if (pos === 'i-adj') {
    const stem = annTerm === '良[い]い' ? 'よ' : annTerm.slice(0, -1);
    candidates.push(
      {
        context: locale === 'id' ? 'Dialog singkat' : 'Short dialogue',
        ja: `A：それは${annTerm}ですか。\nB：いいえ、あまり${stem}くないです。`,
        translation: locale === 'id' ? `A: Apakah itu ${gloss}?\nB: Tidak, tidak terlalu ${gloss}.` : `A: Is that ${gloss}?\nB: No, it is not very ${gloss}.`,
      },
      {
        context: locale === 'id' ? 'Kesan' : 'Impression',
        ja: `思[おも]ったよりとても${annTerm}ですね。`,
        translation: locale === 'id' ? `Ternyata sangat ${gloss} ya.` : `It is much more ${gloss} than I thought.`,
      }
    );
  } else if (pos === 'na-adj') {
    candidates.push(
      {
        context: locale === 'id' ? 'Dialog singkat' : 'Short dialogue',
        ja: `A：ここは${annTerm}ですか。\nB：はい、とても${annTerm}ですよ。`,
        translation: locale === 'id' ? `A: Apakah di sini ${gloss}?\nB: Ya, sangat ${gloss} lho.` : `A: Is it ${gloss} here?\nB: Yes, it is very ${gloss}.`,
      },
      {
        context: locale === 'id' ? 'Percakapan' : 'Conversation',
        ja: `思[おも]ったより${annTerm}ではありませんでした。`,
        translation: locale === 'id' ? `Ternyata tidak se-${gloss} yang saya kira.` : `It was not as ${gloss} as I expected.`,
      }
    );
  } else if (pos === 'adverb') {
    candidates.push({
      context: locale === 'id' ? 'Percakapan' : 'Conversation',
      ja: `A：日本語[にほんご]の勉強[べんきょう]はどうですか。\nB：${annTerm}を使[つか]って文[ぶん]を作[つく]れます。`,
      translation: locale === 'id' ? `A: Bagaimana belajar bahasa Jepangnya?\nB: Saya bisa membuat kalimat memakai “${gloss}”.` : `A: How is your Japanese study?\nB: I can make sentences using “${gloss}”.`,
    });
  } else if (pos === 'counter') {
    candidates.push({
      context: locale === 'id' ? 'Percakapan' : 'Conversation',
      ja: `メモに「${annTerm}」としっかり書[か]いておきました。`,
      translation: locale === 'id' ? `Saya sudah mencatat “${gloss}” dengan jelas di memo.` : `I wrote down “${gloss}” clearly on the memo.`,
    });
  } else if (pos === 'pronoun' || pos === 'conjunction' || pos === 'expression') {
    candidates.push({
      context: locale === 'id' ? 'Percakapan' : 'Conversation',
      ja: `会話[かいわ]の中[なか]で「${annTerm}」と自然[しぜん]に言[い]えるように練習[れんしゅう]します。`,
      translation: locale === 'id' ? `Saya berlatih mengucapkan “${gloss}” secara alami dalam percakapan.` : `I practice saying “${gloss}” naturally in conversation.`,
    });
  } else {
    candidates.push(
      {
        context: locale === 'id' ? 'Dialog singkat' : 'Short dialogue',
        ja: `A：すみません、${annTerm}について教[おし]えてください。\nB：はい、いいですよ。`,
        translation: locale === 'id' ? `A: Permisi, tolong jelaskan tentang ${gloss}.\nB: Ya, tentu saja.` : `A: Excuse me, could you tell me about ${gloss}?\nB: Yes, of course.`,
      },
      {
        context: locale === 'id' ? 'Catatan' : 'Note',
        ja: `今日[きょう]のメモに${annTerm}のことを書[か]きました。`,
        translation: locale === 'id' ? `Saya mencatat hal tentang ${gloss} di catatan hari ini.` : `I wrote a note about ${gloss} in today’s memo.`,
      }
    );
  }

  const norm0 = stripAnn(ex0Ja).replace(/[\s　、。！？]+/gu, '');
  return candidates.find(c => stripAnn(c.ja).replace(/[\s　、。！？]+/gu, '') !== norm0) ?? candidates[0];
}

function buildFreshContextStem(annTerm, pos, gloss, locale) {
  if (pos === 'verb-1' || pos === 'verb-2' || pos === 'verb-3') {
    const conj = conjugateAnnotatedVerb(annTerm, pos);
    return {
      answerForm: conj.masu,
      prompt: locale === 'id'
        ? `Pilih kata kerja sopan yang berarti “${gloss}” untuk melengkapi kalimat berikut.`
        : `Choose the polite verb meaning “${gloss}” to complete this sentence.`,
      stem: `毎週[まいしゅう]土曜日[どようび]に（　）。`,
    };
  }
  if (pos === 'i-adj') {
    return {
      answerForm: annTerm,
      prompt: locale === 'id'
        ? `Lengkapi kalimat berikut dengan kata sifat yang berarti “${gloss}”.`
        : `Complete the sentence with the adjective meaning “${gloss}”.`,
      stem: `昨日[きのう]見[み]たものは、思[おも]ったより（　）です。`,
    };
  }
  if (pos === 'na-adj') {
    return {
      answerForm: annTerm,
      prompt: locale === 'id'
        ? `Pilih kata sifat-な yang berarti “${gloss}” untuk melengkapi kalimat berikut.`
        : `Choose the na-adjective meaning “${gloss}” to complete this sentence.`,
      stem: `リナさんは「とても（　）ですね」と言[い]いました。`,
    };
  }
  if (pos === 'noun') {
    return {
      answerForm: annTerm,
      prompt: locale === 'id'
        ? `Pilih kata benda yang berarti “${gloss}” untuk melengkapi kalimat berikut.`
        : `Choose the noun meaning “${gloss}” to complete this sentence.`,
      stem: `先生[せんせい]に（　）について質問[しつもん]しました。`,
    };
  }
  return {
    answerForm: annTerm,
    prompt: locale === 'id'
      ? `Pilih kata atau ungkapan yang tepat untuk makna “${gloss}”.`
      : `Choose the word or expression that means “${gloss}”.`,
    stem: `次[つぎ]の場面[ばめん]で「（　）」を使[つか]います。`,
  };
}

let cachedBase = null;
function loadBaseData() {
  if (cachedBase) return cachedBase;
  const inventory = JSON.parse(readFileSync('content/learn/n5/inventory.json', 'utf8'));
  const baseId = JSON.parse(readFileSync('resources/learn/n5-lexicon.json', 'utf8'));
  let baseEn = null;
  try {
    baseEn = JSON.parse(readFileSync('.obo-preview/learn/n5-lexicon.en.json', 'utf8'));
  } catch {
    baseEn = null;
  }
  cachedBase = { inventory, baseId, baseEn };
  return cachedBase;
}

export function buildN5UnitV2(unitId, locale) {
  const { inventory, baseId, baseEn } = loadBaseData();
  const unit = inventory.units.find(u => u.id === unitId);
  const unitTitle = locale === 'en' ? (unit?.scenarioEn || unitId) : (unit?.title || unitId);
  const invItems = inventory.vocabulary.filter(v => v.unitId === unitId);
  const baseIdMap = new Map(baseId.items.filter(i => i.track === 'vocabulary' && i.unitId === unitId).map(i => [i.id, i]));
  const baseEnMap = new Map((baseEn?.items ?? []).filter(i => i.track === 'vocabulary' && i.unitId === unitId).map(i => [i.id, i]));

  const unitItemByTerm = new Map(invItems.map(v => [v.term, v]));
  const unitReadings = invItems.map(v => v.reading).filter(Boolean);

  // Pre-classify all items in unit so Q2 can pick smart same-POS distractors
  const classified = invItems.map(orig => {
    const idItem = baseIdMap.get(orig.id);
    const enItem = baseEnMap.get(orig.id);
    const pos = classifyN5Pos(orig);
    const annTerm = annotateTerm(orig.term, orig.reading);
    const meaning = locale === 'id' ? (idItem?.meaning || orig.meaningEn) : (enItem?.meaning || orig.meaningEn);
    return { orig, idItem, enItem, pos, annTerm, meaning };
  });

  return classified.map((entry, idx) => {
    const { orig, idItem, enItem, pos, annTerm, meaning } = entry;
    const gloss = cleanMeaning(meaning);
    const special = SENSEI_SPECIALS[orig.term]?.[locale];
    const baseExample0 = locale === 'id' ? idItem?.examples?.[0] : (enItem?.examples?.[0] ?? idItem?.examples?.[0]);
    const ex0 = special?.fixedEx0 ?? {
      context: locale === 'id' ? 'Contoh utama' : 'Core example',
      ja: baseExample0?.ja || `${annTerm}を使[つか]います。`,
      translation: baseExample0?.translation || meaning,
    };
    const ex1 = buildSecondExample({ ...orig, meaning }, pos, annTerm, ex0.ja, locale);

    // Transitivity & pair resolution
    const pairMeta = TRANSITIVITY_PAIRS[orig.term];
    const pairInUnit = pairMeta ? unitItemByTerm.get(pairMeta.pairTerm) : undefined;
    const isVerb = pos === 'verb-1' || pos === 'verb-2' || pos === 'verb-3';

    const guide = {
      pos,
      ...(pairMeta ? { transitivity: pairMeta.transitivity } : {}),
      ...(pairMeta ? {
        pair: {
          ...(pairInUnit ? { itemId: pairInUnit.id } : {}),
          term: pairMeta.pairTerm,
          reading: pairMeta.pairReading,
          role: pairMeta.pairRole,
          note: locale === 'id' ? pairMeta.idNote : pairMeta.enNote,
        },
      } : {}),
      ...(lookupPitch(orig.term, orig.reading) ? { pitch: lookupPitch(orig.term, orig.reading) } : {}),
      ...(isVerb ? { conjugations: conjugateAnnotatedVerb(annTerm, pos) } : {}),
      collocations: special?.collocations ?? buildDefaultCollocations(annTerm, pos, gloss, locale),
      ...(special?.trap ? { trap: special.trap } : pos === 'na-adj' ? { trap: buildTrickyNaTrap(annTerm, orig.term, locale) } : {}),
      ...(special?.nuance ? { nuance: special.nuance } : {}),
    };
    if (!guide.collocations.length) delete guide.collocations;

    const usage = buildSenseiUsage({ ...orig, meaning }, pos, annTerm, idItem?.usage, locale, unitTitle);

    // Q1: Kanji reading question (漢字読み, hideFurigana: true) for all kanji words; meaning/nuance for kana words
    const hasKanji = /\p{Script=Han}/u.test(orig.term);
    let q1;
    if (hasKanji && orig.reading) {
      const distractors = buildReadingDistractors(orig.reading, unitReadings);
      const ansIdx = idx % 4;
      const opts = distractors.slice(0, 3);
      opts.splice(ansIdx, 0, orig.reading);
      const fb = opts.map(opt =>
        opt === orig.reading
          ? (locale === 'id' ? `Tepat! ${annTerm} dibaca ${orig.reading} (“${gloss}”).` : `Correct! ${annTerm} is read ${orig.reading} (“${gloss}”).`)
          : (locale === 'id' ? `${opt} bukan bacaan ${orig.term}; bacaan yang benar adalah ${orig.reading}.` : `${opt} is not the reading of ${orig.term}; the correct reading is ${orig.reading}.`)
      );
      q1 = {
        prompt: locale === 'id' ? 'Pilih cara baca yang benar untuk kata berikut.' : 'Choose the correct reading for this word.',
        stem: annTerm,
        options: opts,
        answer: ansIdx,
        feedback: fb,
        hideFurigana: true,
        skill: 'form',
      };
    } else {
      const pool = classified.filter(c => c.orig.id !== orig.id && cleanMeaning(c.meaning) !== gloss);
      const samePos = pool.filter(c => c.pos === pos);
      const picked = [...samePos, ...pool].filter((c, i, arr) => arr.findIndex(x => cleanMeaning(x.meaning) === cleanMeaning(c.meaning)) === i).slice(0, 3);
      const ansIdx = idx % 4;
      const opts = picked.map(p => cleanMeaning(p.meaning));
      opts.splice(ansIdx, 0, gloss);
      const fb = opts.map(opt => {
        if (opt === gloss) {
          return locale === 'id' ? `Tepat! ${annTerm} berarti “${gloss}”.` : `Correct! ${annTerm} means “${gloss}”.`;
        }
        const match = picked.find(p => cleanMeaning(p.meaning) === opt);
        return locale === 'id'
          ? `“${opt}” adalah arti ${match?.annTerm ?? 'kata lain'}, bukan ${annTerm}.`
          : `“${opt}” is the meaning of ${match?.annTerm ?? 'another word'}, not ${annTerm}.`;
      });
      q1 = {
        prompt: locale === 'id' ? 'Apa arti kata atau ungkapan berikut?' : 'What does this word or expression mean?',
        stem: annTerm,
        options: opts,
        answer: ansIdx,
        feedback: fb,
        skill: 'meaning',
      };
    }

    // Q2: Fresh non-recycled context question (文脈規定) with same-POS/same-unit distractors
    const ctx = buildFreshContextStem(annTerm, pos, gloss, locale);
    const distPool = classified
      .filter(c => c.orig.id !== orig.id)
      .sort((a, b) => Number(b.pos === pos) - Number(a.pos === pos));
    const q2Distractors = [];
    const seenOpt = new Set([ctx.answerForm]);
    for (const cand of distPool) {
      const candForm = (pos === 'verb-1' || pos === 'verb-2' || pos === 'verb-3') && (cand.pos === 'verb-1' || cand.pos === 'verb-2' || cand.pos === 'verb-3')
        ? conjugateAnnotatedVerb(cand.annTerm, cand.pos).masu
        : cand.annTerm;
      if (seenOpt.has(candForm)) continue;
      seenOpt.add(candForm);
      q2Distractors.push({ form: candForm, gloss: cleanMeaning(cand.meaning), annTerm: cand.annTerm });
      if (q2Distractors.length === 3) break;
    }
    const q2Ans = (idx + 1) % 4;
    const q2Opts = q2Distractors.map(d => d.form);
    q2Opts.splice(q2Ans, 0, ctx.answerForm);
    const q2Fb = q2Opts.map(opt => {
      if (opt === ctx.answerForm) {
        return locale === 'id'
          ? `Tepat! Gunakan ${ctx.answerForm} untuk menyatakan “${gloss}” pada kalimat ini.`
          : `Correct! Use ${ctx.answerForm} to express “${gloss}” in this sentence.`;
      }
      const d = q2Distractors.find(x => x.form === opt);
      return locale === 'id'
        ? `${opt} bermakna “${d?.gloss ?? ''}”, bukan “${gloss}”.`
        : `${opt} means “${d?.gloss ?? ''}”, not “${gloss}”.`;
    });
    const q2 = {
      prompt: ctx.prompt,
      stem: ctx.stem,
      options: q2Opts,
      answer: q2Ans,
      feedback: q2Fb,
      skill: 'context',
    };

    return {
      id: orig.id,
      meaning,
      usage,
      guide,
      examples: [ex0, ex1],
      questions: [q1, q2],
    };
  });
}
