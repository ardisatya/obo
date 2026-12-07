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

const N4_ADVERBS = new Set([
  'いつか', 'そのうち', '先に', '後ほど', 'なるべく', 'できるだけ', 'ぜひ', 'きちんと', 'ちゃんと',
  'もし', '万一', '必ず', 'きっと', 'たぶん', 'もしかしたら', 'まったく', 'すっかり', 'うっかり',
  'はっきり', 'しっかり', 'ゆっくり', 'ぴったり', 'さっぱり', 'どんどん', 'そろそろ', 'いよいよ',
  'ちょうど', 'ほとんど', 'だいたい', 'ずいぶん', 'かなり', 'わりに', 'とくに', '特に', 'たまに',
  'めったに', 'なかなか', 'まるで', 'とにかく', 'やはり', 'やっぱり', 'もちろん', '実は', '急に',
  '直接', '別々に', '一緒に', '互いに', 'お互い', 'お互いに', 'ずっと', 'もっと', 'さらに', 'まだ', 'もう',
]);

const N4_EXPRESSIONS = new Set([
  '仕方がない', '都合がつく', '気がつく', '役に立つ', '間に合う', '気をつける',
  'おかげさまで', 'かしこまりました', '失礼します', 'お世話になります', 'お疲れ様',
  'お先に', 'いらっしゃいませ', '申し訳ありません', 'すみませんが', 'よろしく', 'らしい',
]);

const N4_NA_ADJECTIVES = new Set([
  '必要', '安全', '危険', '自由', '大切', '大事', '大変', '心配', '安心', '簡単', '複雑',
  '便利', '不便', '親切', '丁寧', '失礼', '熱心', '真面目', '無理', '無駄', '特別', '普通',
  '十分', '不十分', '有名', '盛ん', '静か', '賑やか', 'きれい', '立派', '素敵', '丈夫', '健康',
  '得意', '苦手', '上手', '下手', '好き', '嫌い', '大好き', '大嫌い', '残念', '不思議', '正直',
  '適当', '正確', '明確', '曖昧', '派手', '地味', '豊か', '確か', '明らか', '急', '暇', '大丈夫',
]);

const N4_NON_I_ADJ = new Set([
  '間違い', 'お願い', 'お祝い', '支払い', '色違い', 'せい', '好き嫌い', '手伝い',
  '思い', '戦い', '出会い', '付き合い', '話し合い', '知り合い', '見舞い', 'お見舞い',
  '使い', '買い物', '洗い物', '気配', '場合', '試合', '割合', '住まい', '違い', '願い',
  'きれい', '嫌い', '大嫌い', '仕方がない', 'らしい',
]);

const N4_CONJUNCTIONS = new Set([
  'しかし', 'けれど', 'けれども', 'だが', 'それで', 'そこで', 'すると', 'ところが',
  'しかも', 'それに', 'または', 'あるいは', 'つまり', 'たとえば', '例えば', 'ただし', 'なお',
]);

const cleanMeaning = (text) => String(text || '').split(';')[0].trim();

function classifyN4Pos(item) {
  const { term, meaningEn } = item;
  if (N4_CONJUNCTIONS.has(term)) return 'conjunction';
  if (N4_EXPRESSIONS.has(term)) {
    if (['都合がつく', '気がつく', '役に立つ', '間に合う', '気をつける'].includes(term)) return detectVerbGroup(term);
    return 'expression';
  }
  if (N4_ADVERBS.has(term)) return 'adverb';
  if (N4_NA_ADJECTIVES.has(term)) return 'na-adj';
  if (term.endsWith('する') || (/^to\b/i.test(meaningEn) && /[うくぐすつぬぶむる]$/u.test(term))) {
    return detectVerbGroup(term);
  }
  if (!N4_NON_I_ADJ.has(term) && term.endsWith('い') && !/^a\b|^the\b/i.test(meaningEn)) {
    return 'i-adj';
  }
  if (/(?:方|物|者|員|所|室|場|先|書|表|料|費|額|率|度|数|量|感|性|的)$/u.test(term)) return 'noun';
  return 'noun';
}

function buildN4Usage(item, pos, annTerm, phrase, locale, unitTitle) {
  const special = SENSEI_SPECIALS[item.term]?.[locale];
  if (special?.usage) return special.usage;
  const gloss = cleanMeaning(locale === 'id' ? item.meaningId : item.meaningEn);
  const phraseHint = phrase ? (locale === 'id' ? ` Salah satu pasangan lazimnya adalah 「${phrase}」.` : ` A natural collocation is 「${phrase}」.`) : '';

  if (pos === 'verb-1') {
    const conj = conjugateAnnotatedVerb(annTerm, pos);
    const pairMeta = TRANSITIVITY_PAIRS[item.term];
    const transNote = pairMeta
      ? (locale === 'id'
          ? (pairMeta.transitivity === 'intransitive' ? ' Termasuk verba intransitif (自動詞) yang fokus pada kejadiannya (pakai が).' : ' Termasuk verba transitif (他動詞) yang memerlukan objek tindakan (pakai を).')
          : (pairMeta.transitivity === 'intransitive' ? ' Intransitive verb (自動詞) focusing on what happens (takes が).' : ' Transitive verb (他動詞) taking a direct object (takes を).'))
      : '';
    return locale === 'id'
      ? `Verba Golongan 1 (五段) yang berarti “${gloss}” (sopan: ${conj.masu}, bentuk-て: ${conj.te}).${transNote}${phraseHint}`
      : `Group 1 (Godan) verb meaning “${gloss}” (polite: ${conj.masu}, te-form: ${conj.te}).${transNote}${phraseHint}`;
  }
  if (pos === 'verb-2') {
    const conj = conjugateAnnotatedVerb(annTerm, pos);
    const pairMeta = TRANSITIVITY_PAIRS[item.term];
    const transNote = pairMeta
      ? (locale === 'id'
          ? (pairMeta.transitivity === 'intransitive' ? ' Termasuk verba intransitif (自動詞, pakai が).' : ' Termasuk verba transitif (他動詞, pakai を).')
          : (pairMeta.transitivity === 'intransitive' ? ' Intransitive verb (自動詞, takes が).' : ' Transitive verb (他動詞, takes を).'))
      : '';
    return locale === 'id'
      ? `Verba Golongan 2 (一段) yang berarti “${gloss}” (sopan: ${conj.masu}, bentuk-て: ${conj.te}).${transNote}${phraseHint}`
      : `Group 2 (Ichidan) verb meaning “${gloss}” (polite: ${conj.masu}, te-form: ${conj.te}).${transNote}${phraseHint}`;
  }
  if (pos === 'verb-3') {
    const conj = conjugateAnnotatedVerb(annTerm, pos);
    return locale === 'id'
      ? `Verba Golongan 3 (する) yang berarti “${gloss}” (sopan: ${conj.masu}, bentuk-て: ${conj.te}).${phraseHint}`
      : `Group 3 (する) verb meaning “${gloss}” (polite: ${conj.masu}, te-form: ${conj.te}).${phraseHint}`;
  }
  if (pos === 'i-adj') {
    const stem = annTerm.slice(0, -1);
    return locale === 'id'
      ? `Kata sifat-い yang menyatakan “${gloss}” (negatif: ${stem}くない). Sering muncul pada topik ${unitTitle.toLowerCase()}.${phraseHint}`
      : `i-adjective expressing “${gloss}” (negative: ${stem}くない) in the context of ${unitTitle.toLowerCase()}.${phraseHint}`;
  }
  if (pos === 'na-adj') {
    return locale === 'id'
      ? `Kata sifat-な yang menyatakan “${gloss}”. Wajib menyisipkan な saat menerangkan kata benda (${annTerm}な + N).${phraseHint}`
      : `na-adjective expressing “${gloss}”. Requires な before nouns (${annTerm}な + N).${phraseHint}`;
  }
  if (pos === 'adverb') {
    return locale === 'id'
      ? `Kata keterangan (副詞) yang memberi nuansa “${gloss}” pada predikat yang mengikutinya.${phraseHint}`
      : `Adverb adding the nuance “${gloss}” to the predicate that follows.${phraseHint}`;
  }
  if (pos === 'conjunction') {
    return locale === 'id'
      ? `Kata penghubung antar-kalimat yang menyatakan hubungan “${gloss}”.${phraseHint}`
      : `Conjunction linking two clauses or sentences with the sense of “${gloss}”.${phraseHint}`;
  }
  if (pos === 'expression') {
    return locale === 'id'
      ? `Ungkapan idiomatis N4 yang bermakna “${gloss}”. Hafalkan sebagai satu frasa utuh beserta situasinya.${phraseHint}`
      : `Idiomatic N4 expression meaning “${gloss}”. Learn it as a complete set phrase in context.${phraseHint}`;
  }
  return locale === 'id'
    ? `Kata benda N4 yang berarti “${gloss}” dalam topik ${unitTitle.toLowerCase()}.${phraseHint}`
    : `N4 noun meaning “${gloss}” in the topic of ${unitTitle.toLowerCase()}.${phraseHint}`;
}

function buildN4SecondExample(annTerm, pos, phrase, gloss, ex0Ja, locale) {
  const norm0 = stripAnn(ex0Ja).replace(/[\s　、。！？]+/gu, '');
  let ex;
  if (pos === 'verb-1' || pos === 'verb-2' || pos === 'verb-3') {
    const conj = conjugateAnnotatedVerb(annTerm, pos);
    ex = {
      context: locale === 'id' ? 'Dialog singkat' : 'Short dialogue',
      ja: `A：明日[あした]までに${conj.masu}か。\nB：はい、できるだけ早[はや]く${conj.masu}。`,
      translation: locale === 'id'
        ? `A: Apakah akan ${gloss} sebelum besok?\nB: Ya, saya akan ${gloss} secepat mungkin.`
        : `A: Will you ${gloss} by tomorrow?\nB: Yes, I will ${gloss} as soon as possible.`,
    };
  } else if (pos === 'i-adj') {
    const stem = annTerm.slice(0, -1);
    ex = {
      context: locale === 'id' ? 'Dialog singkat' : 'Short dialogue',
      ja: `A：最近[さいきん]どうですか。${annTerm}ですか。\nB：いいえ、前[まえ]ほど${stem}くないですよ。`,
      translation: locale === 'id'
        ? `A: Bagaimana belakangan ini? Apakah terasa ${gloss}?\nB: Tidak kok, tidak se-${gloss} dulu.`
        : `A: How has it been lately? Is it ${gloss}?\nB: No, not as ${gloss} as before.`,
    };
  } else if (pos === 'na-adj') {
    ex = {
      context: locale === 'id' ? 'Percakapan' : 'Conversation',
      ja: `A：これは${annTerm}ですか。\nB：はい、とても${annTerm}だと思[おも]います。`,
      translation: locale === 'id'
        ? `A: Apakah ini ${gloss}?\nB: Ya, menurut saya sangat ${gloss}.`
        : `A: Is this ${gloss}?\nB: Yes, I think it is very ${gloss}.`,
    };
  } else if (phrase && stripAnn(phrase).replace(/[\s　、。！？]+/gu, '') !== norm0) {
    ex = {
      context: locale === 'id' ? 'Penerapan frasa' : 'In a phrase',
      ja: `A：次[つぎ]の予定[よてい]はどうしますか。\nB：まず「${phrase}」を確認[かくにん]しましょう。`,
      translation: locale === 'id'
        ? `A: Bagaimana rencana selanjutnya?\nB: Mari kita pastikan dulu hal terkait “${gloss}”.`
        : `A: What shall we do next?\nB: First, let’s check the part about “${gloss}”.`,
    };
  } else {
    ex = {
      context: locale === 'id' ? 'Percakapan' : 'Conversation',
      ja: `A：${annTerm}について少[すこ]し教[おし]えていただけますか。\nB：はい、こちらをごらんください。`,
      translation: locale === 'id'
        ? `A: Boleh tolong jelaskan sedikit tentang ${gloss}?\nB: Tentu, silakan lihat bagian ini.`
        : `A: Could you tell me a little about ${gloss}?\nB: Certainly, please take a look here.`,
    };
  }
  return ex;
}

function buildN4FreshContextStem(annTerm, pos, gloss, locale) {
  if (pos === 'verb-1' || pos === 'verb-2' || pos === 'verb-3') {
    const conj = conjugateAnnotatedVerb(annTerm, pos);
    return {
      answerForm: conj.masu,
      prompt: locale === 'id'
        ? `Pilih bentuk sopan kata kerja yang berarti “${gloss}” untuk melengkapi kalimat berikut.`
        : `Choose the polite verb meaning “${gloss}” to complete this sentence.`,
      stem: `今週[こんしゅう]中[じゅう]に必[かなら]ず（　）。`,
    };
  }
  if (pos === 'i-adj') {
    return {
      answerForm: annTerm,
      prompt: locale === 'id'
        ? `Pilih kata sifat yang menyatakan “${gloss}” dalam kalimat berikut.`
        : `Choose the adjective expressing “${gloss}” in this sentence.`,
      stem: `その話[はなし]を聞[き]いて、とても（　）と感[かん]じました。`,
    };
  }
  if (pos === 'na-adj') {
    return {
      answerForm: annTerm,
      prompt: locale === 'id'
        ? `Lengkapi kalimat berikut dengan kata sifat-な yang berarti “${gloss}”.`
        : `Complete the sentence with the na-adjective meaning “${gloss}”.`,
      stem: `仕事[しごと]を続[つづ]けるうえで、とても（　）な点[てん]です。`,
    };
  }
  if (pos === 'noun') {
    return {
      answerForm: annTerm,
      prompt: locale === 'id'
        ? `Pilih kata benda yang berarti “${gloss}” untuk melengkapi kalimat berikut.`
        : `Choose the noun meaning “${gloss}” to complete this sentence.`,
      stem: `メモを見[み]ながら、その（　）について相談[そうだん]しました。`,
    };
  }
  return {
    answerForm: annTerm,
    prompt: locale === 'id'
      ? `Pilih ungkapan atau keterangan yang berarti “${gloss}”.`
      : `Choose the expression or adverb meaning “${gloss}”.`,
    stem: `相手[あいて]に伝[つた]える時[とき]、まず「（　）」と言[い]います。`,
  };
}

let cachedN4Inventory = null;
function loadN4Inventory() {
  if (cachedN4Inventory) return cachedN4Inventory;
  try {
    cachedN4Inventory = JSON.parse(readFileSync('.obo-preview/learn/n4.json', 'utf8'));
  } catch {
    cachedN4Inventory = JSON.parse(readFileSync('resources/learn/n4.json', 'utf8'));
  }
  return cachedN4Inventory;
}

export async function buildN4UnitV2(unitId, locale) {
  const inventory = loadN4Inventory();
  const unit = inventory.units.find(u => u.id === unitId);
  const unitTitle = locale === 'en' ? (unit?.scenarioEn || unitId) : (unit?.title || unitId);
  const invItems = inventory.vocabulary.filter(v => v.unitId === unitId);
  const slug = unitId.toLowerCase();
  const rawRows = (await import(`../n4/lexicon/vocabulary/${slug}.mjs`)).default;
  const rowByTerm = new Map(rawRows.map(r => [r[0], r]));
  const unitItemByTerm = new Map(invItems.map(v => [v.term, v]));
  const unitReadings = invItems.map(v => v.reading).filter(Boolean);

  const classified = invItems.map(orig => {
    const row = rowByTerm.get(orig.term);
    const meaningId = row ? row[1] : orig.meaningEn;
    const before = row ? row[2] : '';
    const target = row ? row[3] : annotateTerm(orig.term, orig.reading);
    const after = row ? row[4] : '';
    const exId = row ? row[5] : orig.meaningEn;
    const exEn = row ? row[6] : orig.meaningEn;
    const phrase = row ? row[7] : '';
    const pos = classifyN4Pos(orig);
    const annTerm = target && stripAnn(target) === orig.term ? target : annotateTerm(orig.term, orig.reading);
    const meaning = locale === 'id' ? meaningId : orig.meaningEn;
    return { orig, meaningId, meaning, pos, annTerm, before, target, after, exId, exEn, phrase };
  });

  return classified.map((entry, idx) => {
    const { orig, meaning, pos, annTerm, before, target, after, exId, exEn, phrase } = entry;
    const gloss = cleanMeaning(meaning);
    const special = SENSEI_SPECIALS[orig.term]?.[locale];
    const ex0 = {
      context: locale === 'id' ? 'Contoh utama' : 'Core example',
      ja: before + target + after,
      translation: locale === 'id' ? exId : exEn,
    };
    const ex1 = buildN4SecondExample(annTerm, pos, phrase, gloss, ex0.ja, locale);

    const pairMeta = TRANSITIVITY_PAIRS[orig.term];
    const pairInUnit = pairMeta ? unitItemByTerm.get(pairMeta.pairTerm) : undefined;
    const isVerb = pos === 'verb-1' || pos === 'verb-2' || pos === 'verb-3';

    const collocations = special?.collocations ?? (phrase ? [{ ja: phrase, translation: locale === 'id' ? `pola lazim (${gloss})` : `common phrase (${gloss})` }] : []);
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
      ...(collocations.length ? { collocations } : {}),
      ...(special?.trap ? { trap: special.trap } : pos === 'na-adj' ? {
        trap: locale === 'id'
          ? { wrong: `${annTerm} + Kata Benda`, right: `${annTerm}な + Kata Benda`, note: `${annTerm} adalah Kata Sifat-な — selalu sisipkan な sebelum kata benda.` }
          : { wrong: `${annTerm} + Noun`, right: `${annTerm}な + Noun`, note: `${annTerm} is a na-adjective — always insert な before a noun.` },
      } : {}),
      ...(special?.nuance ? { nuance: special.nuance } : {}),
    };

    const usage = buildN4Usage({ ...orig, meaningId: entry.meaningId }, pos, annTerm, phrase, locale, unitTitle);

    // Q1: Kanji reading (漢字読み, hideFurigana: true) for kanji words; meaning/nuance for kana words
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
        prompt: locale === 'id' ? `Pilih cara baca yang tepat untuk ${orig.term} dalam ungkapan ini.` : `Choose the correct reading of ${orig.term} in this expression.`,
        stem: phrase || annTerm,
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
        prompt: locale === 'id' ? `Apa makna ${annTerm} dalam ungkapan berikut?` : `What does ${annTerm} mean in this expression?`,
        stem: phrase || annTerm,
        options: opts,
        answer: ansIdx,
        feedback: fb,
        skill: 'meaning',
      };
    }

    // Q2: Fresh non-recycled context question (文脈規定)
    const ctx = buildN4FreshContextStem(annTerm, pos, gloss, locale);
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
      q2Distractors.push({ form: candForm, gloss: cleanMeaning(cand.meaning) });
      if (q2Distractors.length === 3) break;
    }
    const q2Ans = (idx + 1) % 4;
    const q2Opts = q2Distractors.map(d => d.form);
    q2Opts.splice(q2Ans, 0, ctx.answerForm);
    const q2Fb = q2Opts.map(opt => {
      if (opt === ctx.answerForm) {
        return locale === 'id'
          ? `Tepat! ${ctx.answerForm} menyampaikan makna “${gloss}” pada konteks ini.`
          : `Correct! ${ctx.answerForm} conveys “${gloss}” in this context.`;
      }
      const d = q2Distractors.find(x => x.form === opt);
      return locale === 'id'
        ? `${opt} berarti “${d?.gloss ?? ''}”, bukan “${gloss}”.`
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
