import fs from 'node:fs';
import path from 'node:path';

const LEVELS = [
  {
    stem: 'n5',
    courseId: 'jlpt-n5',
    scoringModel: 'two-bucket',
    passThreshold: 80,
    langReadThreshold: 38,
    listeningThreshold: 19,
    requiredMondai: [
      'kanji-reading', 'orthography', 'context-vocab', 'paraphrase',
      'grammar-mcq', 'star-order', 'cloze', 'reading-short', 'reading-info',
      'listening-task', 'listening-point', 'listening-utterance', 'listening-response',
    ],
    files: ['mini-01.mjs', 'mini-02.mjs', 'full-01.mjs', 'full-02.mjs', 'full-03.mjs'],
  },
  {
    stem: 'n4',
    courseId: 'jlpt-n4',
    scoringModel: 'two-bucket',
    passThreshold: 90,
    langReadThreshold: 38,
    listeningThreshold: 19,
    requiredMondai: [
      'kanji-reading', 'orthography', 'context-vocab', 'paraphrase', 'word-usage',
      'grammar-mcq', 'star-order', 'cloze', 'reading-short', 'reading-info',
      'listening-task', 'listening-point', 'listening-utterance', 'listening-response',
    ],
    files: ['mini-01.mjs', 'mini-02.mjs', 'full-01.mjs', 'full-02.mjs', 'full-03.mjs'],
  },
  {
    stem: 'n3',
    courseId: 'jlpt-n3',
    scoringModel: 'three-bucket',
    passThreshold: 95,
    languageThreshold: 19,
    readingThreshold: 19,
    listeningThreshold: 19,
    requiredMondai: [
      'kanji-reading', 'orthography', 'context-vocab', 'paraphrase', 'word-usage',
      'grammar-mcq', 'star-order', 'cloze', 'reading-short', 'reading-medium', 'reading-long', 'reading-info',
      'listening-task', 'listening-point', 'listening-gist', 'listening-utterance', 'listening-response',
    ],
    files: ['mini-01.mjs', 'full-01.mjs', 'full-02.mjs'],
  },
];

const OPTION_IDS_4 = ['a', 'b', 'c', 'd'];
const OPTION_IDS_3 = ['a', 'b', 'c'];
const FULLWIDTH_NUMS = ['１', '２', '３', '４'];

function hashString(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function replaceChoicePrefix(text, newIdx) {
  if (typeof text !== 'string') return text;
  const fw = FULLWIDTH_NUMS[newIdx];
  const ascii = String(newIdx + 1);
  if (/^[１２３４][。．.]/.test(text)) return fw + text.slice(1);
  if (/^[1-4][.。]/.test(text)) return ascii + text.slice(1);
  return text;
}

/**
 * Deterministically balance answer key positions across an exam so no letter
 * (especially 'd') is starved, while preserving 100% consistency with star-order,
 * listening choice turns, choice prefixes (１。/２。/３。), and evidenceTurnIds.
 */
function balanceExamQuestions(rawQuestions, examId) {
  const questions = structuredClone(rawQuestions);
  const fourCounts = { a: 0, b: 0, c: 0, d: 0 };
  const threeCounts = { a: 0, b: 0, c: 0 };

  // Seed fixed star-order counts first so rotatable 4-choice questions compensate cleanly.
  for (const q of questions) {
    if (q.kind === 'star-order' && fourCounts[q.answerId] !== undefined) {
      fourCounts[q.answerId]++;
    }
  }

  for (let qi = 0; qi < questions.length; qi++) {
    const q = questions[qi];
    if (q.kind === 'star-order') continue;
    if (!Array.isArray(q.options) || (q.options.length !== 4 && q.options.length !== 3)) continue;

    const isThree = q.options.length === 3;
    const ids = isThree ? OPTION_IDS_3 : OPTION_IDS_4;
    const counts = isThree ? threeCounts : fourCounts;

    // Pick the least-used target slot (tie-broken deterministically by question id hash).
    const seed = hashString(`${examId}:${q.id}`) % ids.length;
    const orderedCandidates = ids.map((_, offset) => ids[(seed + offset) % ids.length]);
    orderedCandidates.sort((x, y) => counts[x] - counts[y]);
    const targetId = orderedCandidates[0];
    counts[targetId]++;

    const curIdx = q.options.findIndex((o) => o.id === q.answerId);
    const targetIdx = ids.indexOf(targetId);
    if (curIdx < 0 || targetIdx < 0 || curIdx === targetIdx) continue;

    // Swap option at curIdx and targetIdx, then re-assign sequential ids & prefixes.
    const nextOptions = [...q.options];
    const tmp = nextOptions[curIdx];
    nextOptions[curIdx] = nextOptions[targetIdx];
    nextOptions[targetIdx] = tmp;

    const oldIdToNewId = new Map();
    nextOptions.forEach((opt, idx) => {
      oldIdToNewId.set(opt.id, ids[idx]);
      opt.id = ids[idx];
      if (isThree) {
        opt.text = replaceChoicePrefix(opt.text, idx);
      }
    });

    q.options = nextOptions;
    q.answerId = targetId;

    // If listening question has spoken choice turns (utterance / response), reorder and renumber them too!
    if (q.listening && Array.isArray(q.listening.turns)) {
      const choiceTurns = q.listening.turns.filter((t) => t.section === 'choice' && t.choiceOptionId);
      if (choiceTurns.length === nextOptions.length) {
        const nonChoiceBefore = [];
        const nonChoiceAfter = [];
        let seenChoice = false;
        for (const t of q.listening.turns) {
          if (t.section === 'choice' && t.choiceOptionId) {
            seenChoice = true;
          } else if (!seenChoice) {
            nonChoiceBefore.push(t);
          } else {
            nonChoiceAfter.push(t);
          }
        }

        const byNewOptionId = new Map();
        for (const ct of choiceTurns) {
          const mapped = oldIdToNewId.get(ct.choiceOptionId) ?? ct.choiceOptionId;
          byNewOptionId.set(mapped, ct);
        }

        const reorderedChoices = ids.map((optId, idx) => {
          const turn = byNewOptionId.get(optId);
          if (!turn) return null;
          turn.choiceOptionId = optId;
          turn.text = replaceChoicePrefix(turn.text, idx);
          if (turn.translation && typeof turn.translation === 'object') {
            turn.translation = {
              id: replaceChoicePrefix(turn.translation.id, idx),
              en: replaceChoicePrefix(turn.translation.en, idx),
            };
          }
          return turn;
        }).filter(Boolean);

        q.listening.turns = [...nonChoiceBefore, ...reorderedChoices, ...nonChoiceAfter];
      }
    }
  }

  return questions;
}

function pickLang(value, lang) {
  if (value && typeof value === 'object' && !Array.isArray(value) && ('id' in value || 'en' in value)) {
    return String(value[lang] ?? value.id ?? value.en ?? '');
  }
  return value;
}

function localizeReadingPassage(p, lang) {
  return {
    ...p,
    blocks: (p.blocks ?? []).map((b) => ({
      ...b,
      sentences: b.sentences?.map((s) => ({
        ...s,
        translation: pickLang(s.translation, lang),
      })),
      rows: b.rows?.map((r) => ({
        ...r,
        translation: pickLang(r.translation, lang),
      })),
    })),
    glossary: (p.glossary ?? []).map((g) => ({
      ...g,
      meaning: pickLang(g.meaning, lang),
    })),
    fullTranslation: pickLang(p.fullTranslation, lang),
  };
}

function localizeClozePassage(p, lang) {
  return {
    ...p,
    fullTranslation: pickLang(p.fullTranslation, lang),
  };
}

function localizeQuestion(q, lang) {
  const out = {
    ...q,
    mondaiLabel: pickLang(q.mondaiLabel, lang),
    explanation: pickLang(q.explanation, lang),
  };
  if (q.listening) {
    out.listening = {
      ...q.listening,
      situationCard: q.listening.situationCard
        ? {
            ...q.listening.situationCard,
            descriptionTranslation: pickLang(q.listening.situationCard.descriptionTranslation, lang),
          }
        : undefined,
      glossary: (q.listening.glossary ?? []).map((g) => ({
        ...g,
        meaning: pickLang(g.meaning, lang),
      })),
      turns: (q.listening.turns ?? []).map((t) => ({
        ...t,
        translation: pickLang(t.translation, lang),
      })),
    };
  }
  return out;
}

function validateExam(exam, levelCfg) {
  const qs = exam.questions;
  const subSkills = new Set(qs.map((q) => q.subSkill));
  for (const req of levelCfg.requiredMondai) {
    if (!subSkills.has(req)) {
      throw new Error(`${exam.id}: missing required official JLPT Mondai "${req}"`);
    }
  }

  const fourKeyDist = { a: 0, b: 0, c: 0, d: 0 };
  let fourCount = 0;
  for (const q of qs) {
    if (!q.options?.some((o) => o.id === q.answerId)) {
      throw new Error(`${exam.id}/${q.id}: answerId "${q.answerId}" not in options`);
    }
    if (q.kind === 'star-order') {
      if (!Array.isArray(q.correctOrder) || q.correctOrder.length !== 4) {
        throw new Error(`${exam.id}/${q.id}: invalid star-order correctOrder`);
      }
      if (q.correctOrder[q.starOrder.starSlot] !== q.answerId) {
        throw new Error(`${exam.id}/${q.id}: star-order starSlot answer mismatch`);
      }
    }
    if (q.subSkill === 'listening-utterance' && !q.listening?.situationCard) {
      throw new Error(`${exam.id}/${q.id}: listening-utterance missing situationCard`);
    }
    if (q.options.length === 4) {
      fourCount++;
      fourKeyDist[q.answerId]++;
    }
  }

  const minShare = Math.min(...Object.values(fourKeyDist)) / Math.max(1, fourCount);
  if (minShare < 0.16) {
    throw new Error(`${exam.id}: answer key imbalance detected (${JSON.stringify(fourKeyDist)})`);
  }

  return fourKeyDist;
}

async function build() {
  const outDirs = [
    path.resolve('resources/learn'),
    path.resolve('.obo-preview/learn'),
  ];
  for (const dir of outDirs) fs.mkdirSync(dir, { recursive: true });

  for (const level of LEVELS) {
    const rawExams = [];
    for (const file of level.files) {
      const abs = path.resolve('content/learn/mock', level.stem, file);
      const mod = (await import(`file://${abs}`)).default;
      const balancedQuestions = balanceExamQuestions(mod.questions, mod.id);
      const enriched = { ...mod, questions: balancedQuestions };
      const dist = validateExam(enriched, level);
      console.log(`✓ ${mod.id.padEnd(10)} (${level.stem.toUpperCase()} ${mod.format.padEnd(4)}): ${balancedQuestions.length} Q · keys=${JSON.stringify(dist)}`);
      rawExams.push(enriched);
    }

    for (const lang of ['id', 'en']) {
      const payload = {
        version: `2026.06-${level.stem}-v2`,
        courseId: level.courseId,
        language: lang,
        exams: rawExams.map((raw) => {
          const sections = raw.sections.map((sec, index) => ({
            index,
            code: sec.code,
            titleJa: sec.titleJa,
            title: pickLang(sec.title, lang),
            description: pickLang(sec.description, lang),
            durationSec: sec.durationSec,
            questionCount: raw.questions.filter((q) => q.sectionIndex === index).length,
          }));
          const totalDurationSec = sections.reduce((sum, s) => sum + s.durationSec, 0);
          return {
            id: raw.id,
            courseId: level.courseId,
            format: raw.format,
            scoringModel: level.scoringModel,
            title: pickLang(raw.title, lang),
            subtitle: pickLang(raw.subtitle, lang),
            summary: pickLang(raw.summary, lang),
            totalDurationSec,
            passThreshold: level.passThreshold,
            ...(level.scoringModel === 'three-bucket'
              ? {
                  languageThreshold: level.languageThreshold,
                  readingThreshold: level.readingThreshold,
                  listeningThreshold: level.listeningThreshold,
                }
              : {
                  langReadThreshold: level.langReadThreshold,
                  listeningThreshold: level.listeningThreshold,
                }),
            sections,
            clozePassages: (raw.clozePassages ?? []).map((p) => localizeClozePassage(p, lang)),
            readingPassages: (raw.readingPassages ?? []).map((p) => localizeReadingPassage(p, lang)),
            questions: raw.questions.map((q) => localizeQuestion(q, lang)),
          };
        }),
      };

      const filename = `mock-${level.stem}${lang === 'en' ? '-en' : ''}.json`;
      const json = JSON.stringify(payload, null, 2);
      for (const dir of outDirs) {
        fs.writeFileSync(path.join(dir, filename), json, 'utf8');
      }
    }
  }
  console.log('All JLPT N5, N4, and N3 mock exam packs compiled and validated successfully.');
}

build().catch((err) => {
  console.error('Mock exam build failed:', err);
  process.exit(1);
});
