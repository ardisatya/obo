import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { unzipSync, strFromU8 } from 'fflate';
import { buildCumulativeReviews, validatePracticeQuestion, validateTeaching } from './learn-content.mjs';
import { attachN3GrammarV3Guides, validateGuide } from './grammar-v3.mjs';
import { buildAuthoredN3Pattern } from '../content/learn/n3/author-n3.mjs';
import { compileN3Lexicon } from '../content/learn/n3/author-lexicon-n3.mjs';
import { compileN3Reading } from '../content/learn/n3/reading/index.mjs';
import { compileN3Listening } from '../content/learn/n3/listening/index.mjs';
import n3UnitReviews from '../content/learn/n3/unit-reviews.mjs';
import { UNIT_SHUNKAN_DECKS, UNIT_MINI_SCENARIOS } from '../content/learn/unit-labs/index.mjs';
import g001 from '../content/learn/n3/grammar/G001.mjs';
import u01Specs from '../content/learn/n3/units/u01.mjs';
import u02Specs from '../content/learn/n3/units/u02.mjs';
import u03Specs from '../content/learn/n3/units/u03.mjs';
import u04Specs from '../content/learn/n3/units/u04.mjs';
import u05Specs from '../content/learn/n3/units/u05.mjs';
import u06Specs from '../content/learn/n3/units/u06.mjs';
import u07Specs from '../content/learn/n3/units/u07.mjs';
import u08Specs from '../content/learn/n3/units/u08.mjs';
import u09Specs from '../content/learn/n3/units/u09.mjs';
import u10Specs from '../content/learn/n3/units/u10.mjs';
import u11Specs from '../content/learn/n3/units/u11.mjs';
import u12Specs from '../content/learn/n3/units/u12.mjs';
import u13Specs from '../content/learn/n3/units/u13.mjs';
import u14Specs from '../content/learn/n3/units/u14.mjs';
import u15Specs from '../content/learn/n3/units/u15.mjs';
import u16Specs from '../content/learn/n3/units/u16.mjs';
import u17Specs from '../content/learn/n3/units/u17.mjs';
import u18Specs from '../content/learn/n3/units/u18.mjs';
import u19Specs from '../content/learn/n3/units/u19.mjs';
import u20Specs from '../content/learn/n3/units/u20.mjs';

const SOURCE_FILE = 'resources/syllabus/JLPT_N3_Canonical_Content_Inventory_v1_0.xlsx';
const VERSION = '1.0.0';

const ALL_UNIT_SPECS = [
  ...u01Specs,
  ...u02Specs,
  ...u03Specs,
  ...u04Specs,
  ...u05Specs,
  ...u06Specs,
  ...u07Specs,
  ...u08Specs,
  ...u09Specs,
  ...u10Specs,
  ...u11Specs,
  ...u12Specs,
  ...u13Specs,
  ...u14Specs,
  ...u15Specs,
  ...u16Specs,
  ...u17Specs,
  ...u18Specs,
  ...u19Specs,
  ...u20Specs,
];

const UNIT_TITLE_EN = {
  U01: 'New Life & Daily Rhythm',
  U02: 'Work, Rules & Responsibility',
  U03: 'News, Media & Information Sources',
  U04: 'Health, Habits & Physical Condition',
  U05: 'Travel, Strolling & Cultural Exploration',
  U06: 'Relationships, Attitude & Empathy',
  U07: 'Judgment, Conviction & Decisions',
  U08: 'Cause, Effect, Conditions & Risk',
  U09: 'Contrast, Concession & Evaluation',
  U10: 'Urban Life & Social Dynamics',
  U11: 'Education, Research & Academic Explanation',
  U12: 'Economy, Trends & Comparisons',
  U13: 'Science, Technology & Workflows',
  U14: 'Nature, Climate & Global Change',
  U15: 'Arts, Entertainment, Emotion & Experience',
  U16: 'Business Communication, Keigo & Requests',
  U17: 'Arguments, Opinions & Rebuttals',
  U18: 'Chronology, Deadlines & Sudden Shifts',
  U19: 'Casual Conversation, Contractions & Spoken Nuance',
  U20: 'JLPT N3 Synthesis & Strategy',
};

const digest = (value) => createHash('sha256').update(value).digest('hex');

function parseInlineXlsxSheet(xml) {
  return [...xml.matchAll(/<row[^>]*>([\s\S]*?)<\/row>/g)].map((r) =>
    [...r[1].matchAll(/<c[^>]*>([\s\S]*?)<\/c>/g)].map((c) => {
      const text = [...c[1].matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g)].map((t) => t[1]).join('');
      if (text) return text.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
      return c[1].match(/<v>([\s\S]*?)<\/v>/)?.[1] ?? '';
    })
  );
}

async function readN3SourceMeta() {
  const bytes = await readFile(SOURCE_FILE);
  const sha256 = digest(bytes);
  const files = unzipSync(new Uint8Array(bytes));
  const unitRows = parseInlineXlsxSheet(strFromU8(files['xl/worksheets/sheet2.xml']));
  const grammarRows = parseInlineXlsxSheet(strFromU8(files['xl/worksheets/sheet3.xml']));
  const vocabRows = parseInlineXlsxSheet(strFromU8(files['xl/worksheets/sheet4.xml']));
  const kanjiRows = parseInlineXlsxSheet(strFromU8(files['xl/worksheets/sheet5.xml']));

  const unitMetaById = new Map();
  const unitOrder = [];
  for (const row of unitRows) {
    if (/^U\d{2}$/.test(row[0] ?? '')) {
      const id = row[0];
      unitOrder.push(id);
      unitMetaById.set(id, {
        id,
        titleJa: row[2] ?? id,
        titleId: row[3] ?? id,
        titleEn: UNIT_TITLE_EN[id] ?? row[3] ?? id,
        scenarioEn: row[4] ?? '',
      });
    }
  }

  const grammarById = new Map();
  for (const row of grammarRows.slice(3)) {
    if (/^G\d{3}$/.test(row[0] ?? '')) {
      grammarById.set(row[0], {
        id: row[0],
        unitId: row[1],
        pattern: row[2],
        formation: row[3],
        meaningId: row[4],
        objectiveEn: row[5],
        strand: row[6],
        track: /bridge/i.test(row[7] ?? '') ? 'bridge' : 'core',
        prerequisite: row[8] ?? '',
        contrastPair: row[11] ?? '',
        clauseConstraint: row[12] ?? '',
        register: row[13] ?? 'Netral (lisan & tulisan)',
      });
    }
  }

  const vocabByUnit = new Map();
  for (const row of vocabRows.slice(3)) {
    if (/^V\d{3,4}$/.test(row[0] ?? '')) {
      const unitId = row[1];
      if (!vocabByUnit.has(unitId)) vocabByUnit.set(unitId, []);
      vocabByUnit.get(unitId).push({
        id: row[0],
        unitId,
        term: row[2] ?? '',
        reading: row[3] ?? '',
        meaningId: row[4] ?? '',
        meaningEn: row[5] ?? row[4] ?? '',
        form: row[6] ?? 'Noun',
        readingPolicy: row[9] ?? '',
        otherKanji: row[10] ?? '',
      });
    }
  }

  const kanjiByUnit = new Map();
  for (const row of kanjiRows.slice(3)) {
    if (/^K\d{3,4}$/.test(row[0] ?? '')) {
      const unitId = row[1];
      if (!kanjiByUnit.has(unitId)) kanjiByUnit.set(unitId, []);
      kanjiByUnit.get(unitId).push({
        id: row[0],
        unitId,
        character: row[2] ?? '',
        meaningId: row[3] ?? '',
        meaningEn: row[4] ?? row[3] ?? '',
        on: row[5] ?? '',
        kun: row[6] ?? '',
        example: row[7] ?? '',
        reading: row[8] ?? '',
        reference: row[9] ?? '',
        note: row[10] ?? '',
      });
    }
  }

  return { sha256, unitOrder, unitMetaById, grammarById, vocabByUnit, kanjiByUnit };
}

function localizeQuestion(q, lang) {
  const localized = {
    id: q.id,
    kind: q.kind,
    skill: q.skill,
    prompt: q.prompt[lang],
    stem: q.stem,
    options: q.options,
    correctOptionId: q.correctOptionId,
    explanation: q.explanation[lang],
    ...(q.optionFeedback ? { optionFeedback: q.optionFeedback[lang] } : {}),
    ...(q.correctOrder ? { correctOrder: q.correctOrder } : {}),
    ...(q.starOrder
      ? {
          starOrder: {
            before: q.starOrder.before,
            after: q.starOrder.after,
            starSlot: q.starOrder.starSlot,
            ...(q.starOrder.translation ? { translation: q.starOrder.translation[lang] } : {}),
          },
        }
      : {}),
    ...(q.productionKey
      ? {
          productionKey: {
            mode: q.productionKey.mode,
            ...(q.productionKey.dialogue ? { dialogue: q.productionKey.dialogue } : {}),
            template: q.productionKey.template,
            cues: q.productionKey.cues,
            ...(q.productionKey.hint ? { hint: q.productionKey.hint[lang] } : {}),
            accepted: q.productionKey.accepted,
            sample: q.productionKey.sample,
            ...(q.productionKey.traps
              ? {
                  traps: q.productionKey.traps.map((t) => ({
                    patterns: t.patterns,
                    feedback: t.feedback[lang],
                  })),
                }
              : {}),
          },
        }
      : {}),
  };
  validatePracticeQuestion(localized, `N3/${lang}/${q.id}`);
  return localized;
}

function assertNoInternalGrammarCode(guide, locale) {
  const serialized = JSON.stringify({ ...guide, id: '' });
  const match = serialized.match(/\bG[01]\d{2}\b/);
  if (match) {
    throw new Error(`Internal grammar code ${match[0]} leaked into learner-facing guide N3/${locale}/${guide.id}`);
  }
}

export async function compileN3Course(locale = 'id') {
  const meta = await readN3SourceMeta();

  // Compile authored specs (G002..G140) alongside bespoke G001
  const compiledLessons = [g001];
  const generatedGuides = new Map();

  for (const spec of ALL_UNIT_SPECS) {
    const canonical = meta.grammarById.get(spec.id);
    if (!canonical) throw new Error(`N3 syllabus entry not found: ${spec.id}`);
    const unitVocab = meta.vocabByUnit.get(canonical.unitId) ?? [];
    const { lesson, guides } = buildAuthoredN3Pattern(spec, canonical, unitVocab);
    compiledLessons.push(lesson);
    generatedGuides.set(spec.id, guides[locale]);
  }

  compiledLessons.sort((a, b) => Number(a.id.slice(1)) - Number(b.id.slice(1)));

  if (compiledLessons.length !== 140) {
    throw new Error(`Expected 140 JLPT N3 lessons, got ${compiledLessons.length}`);
  }

  const objectives = compiledLessons.map((lesson) => {
    const canonical = meta.grammarById.get(lesson.id);
    if (!canonical) throw new Error(`N3 syllabus entry not found: ${lesson.id}`);
    if (canonical.unitId !== lesson.unitId) {
      throw new Error(`N3 unit mismatch for ${lesson.id}: expected ${canonical.unitId}, got ${lesson.unitId}`);
    }
    const teaching = lesson.teaching[locale];
    validateTeaching(teaching, `N3/${locale}/${lesson.id}`);
    const questions = lesson.questions.map((q) => localizeQuestion(q, locale));
    return {
      id: lesson.id,
      unitId: lesson.unitId,
      pattern: canonical.pattern,
      objectiveEn: canonical.objectiveEn,
      strand: canonical.strand,
      track: canonical.track,
      prerequisite: lesson.prerequisite ?? canonical.prerequisite,
      title: lesson.title[locale],
      formation: canonical.formation,
      explanation: lesson.explanation[locale],
      pitfalls: lesson.pitfalls[locale],
      examples: lesson.examples[locale],
      teaching,
      questions,
    };
  });

  const unitIds = meta.unitOrder;
  const vocabulary = unitIds.flatMap((uId) =>
    (meta.vocabByUnit.get(uId) ?? []).map(({ meaningId: _m, form: _f, ...rest }) => rest)
  );
  const kanji = unitIds.flatMap((uId) =>
    (meta.kanjiByUnit.get(uId) ?? []).map(({ meaningId: _m, ...rest }) => rest)
  );
  const units = unitIds.map((uId) => {
    const info = meta.unitMetaById.get(uId) ?? { titleJa: uId, titleId: uId, titleEn: uId, scenarioEn: '' };
    const unitObjectives = objectives.filter((o) => o.unitId === uId);
    const unitVocab = meta.vocabByUnit.get(uId) ?? [];
    const unitKanji = meta.kanjiByUnit.get(uId) ?? [];
    return {
      id: uId,
      titleJa: info.titleJa,
      title: locale === 'en' ? info.titleEn : info.titleId,
      scenarioEn: info.scenarioEn,
      grammarTarget: unitObjectives.length,
      objectiveIds: unitObjectives.map((o) => o.id),
      vocabularyIds: unitVocab.map((v) => v.id),
      kanjiIds: unitKanji.map((k) => k.id),
    };
  });

  const reviews = buildCumulativeReviews(units, objectives, {
    reviewQuestionCount: 20,
    milestones: [5, 10, 15, 20],
    titleFor: (index, count) =>
      locale === 'en'
        ? `Review ${index + 1} · Units 01–${String(count).padStart(2, '0')}`
        : `Review ${index + 1} · Unit 01–${String(count).padStart(2, '0')}`,
  });

  const unitReviews = n3UnitReviews[locale] ?? [];
  for (const review of unitReviews) {
    for (const q of review.questions) {
      validatePracticeQuestion(q, `N3/${locale}/${q.id}`);
    }
  }
  const shunkan = UNIT_SHUNKAN_DECKS.n3?.[locale] ?? {};
  const scenarios = UNIT_MINI_SCENARIOS.n3?.[locale] ?? {};

  const baseCourse = {
    courseId: 'jlpt-n3',
    version: VERSION,
    source: {
      file: path.basename(SOURCE_FILE),
      sha256: meta.sha256,
      note:
        locale === 'en'
          ? 'JLPT N3 canonical syllabus · 20 units, 140 grammar patterns, 1,200 vocabulary, 350 kanji.'
          : 'Silabus kanonik JLPT N3 · 20 unit, 140 pola tata bahasa, 1.200 kosakata, 350 kanji.',
    },
    editorial: {
      method:
        locale === 'en'
          ? 'Authored from the locked JLPT N3 canonical syllabus with Grammar v3 bilingual guides, Unit Labs, and Cloze Mini-Reviews.'
          : 'Disusun dari silabus kanonik JLPT N3 terkunci dengan panduan Grammar v3 bilingual, Unit Labs, dan Mini-Review Cloze.',
      status: 'complete',
      nativeHumanReviewed: false,
      contentSha256: '',
    },
    units,
    objectives,
    vocabulary,
    kanji,
    reviews,
    unitReviews,
    shunkan,
    scenarios,
  };

  // First attach bespoke file-based guides (G001)
  const { course: withBespoke, attached: bespokeAttached } = await attachN3GrammarV3Guides(baseCourse, locale);

  // Then validate & attach all generated Grammar v3 guides (G002..G140)
  let generatedAttached = 0;
  const warnings = [];
  const finalObjectives = withBespoke.objectives.map((objective) => {
    if (objective.teaching.guide) {
      assertNoInternalGrammarCode(objective.teaching.guide, locale);
      return objective;
    }
    const guide = generatedGuides.get(objective.id);
    if (!guide) {
      throw new Error(`Missing Grammar v3 guide for N3/${locale}/${objective.id}`);
    }
    validateGuide(guide, locale, warnings);
    assertNoInternalGrammarCode(guide, locale);
    generatedAttached++;
    return {
      ...objective,
      teaching: {
        ...objective.teaching,
        guide: structuredClone(guide),
      },
    };
  });

  return {
    course: { ...withBespoke, objectives: finalObjectives },
    attached: bespokeAttached + generatedAttached,
    warnings,
  };
}

export async function buildN3(outputRoot = '.obo-preview') {
  const [meta, idBuilt, enBuilt] = await Promise.all([
    readN3SourceMeta(),
    compileN3Course('id'),
    compileN3Course('en'),
  ]);
  const idLexicon = compileN3Lexicon(meta, 'id');
  const enLexicon = compileN3Lexicon(meta, 'en');

  const sharedHash = digest(
    JSON.stringify({
      version: VERSION,
      source: idBuilt.course.source.sha256,
      id: idBuilt.course.objectives.map((o) => ({ id: o.id, q: o.questions.length, guide: o.teaching.guide?.id })),
      en: enBuilt.course.objectives.map((o) => ({ id: o.id, q: o.questions.length, guide: o.teaching.guide?.id })),
      reviews: idBuilt.course.reviews.map((r) => ({ id: r.id, n: r.questionIds.length })),
      unitReviews: idBuilt.course.unitReviews.map((r) => ({ id: r.id, n: r.questions.length })),
      shunkanUnits: Object.keys(idBuilt.course.shunkan).length,
      scenarioUnits: Object.keys(idBuilt.course.scenarios).length,
      lexiconId: idLexicon.items.length,
      lexiconEn: enLexicon.items.length,
    })
  );
  idBuilt.course.editorial.contentSha256 = sharedHash;
  enBuilt.course.editorial.contentSha256 = sharedHash;
  idLexicon.editorial = {
    method: 'Disusun dari silabus kanonik JLPT N3 terkunci dengan Vocabulary v2 dan Kanji bilingual.',
    status: 'complete',
    nativeHumanReviewed: false,
    contentSha256: sharedHash,
  };
  enLexicon.editorial = {
    method: 'Authored from the locked JLPT N3 canonical syllabus with Vocabulary v2 and bilingual Kanji.',
    status: 'complete',
    nativeHumanReviewed: false,
    contentSha256: sharedHash,
  };

  const validObjectiveIds = new Set(idBuilt.course.objectives.map((o) => o.id));
  const idReading = compileN3Reading('id', validObjectiveIds);
  const enReading = compileN3Reading('en', validObjectiveIds);
  const idListening = compileN3Listening('id', validObjectiveIds);
  const enListening = compileN3Listening('en', validObjectiveIds);

  const dir = path.join(outputRoot, 'learn');
  await mkdir(dir, { recursive: true });
  await Promise.all([
    writeFile(path.join(dir, 'n3.json'), JSON.stringify(idBuilt.course)),
    writeFile(path.join(dir, 'n3.en.json'), JSON.stringify(enBuilt.course)),
    writeFile(path.join(dir, 'n3-lexicon.json'), JSON.stringify(idLexicon)),
    writeFile(path.join(dir, 'n3-lexicon.en.json'), JSON.stringify(enLexicon)),
    writeFile(path.join(dir, 'reading-n3.json'), JSON.stringify(idReading)),
    writeFile(path.join(dir, 'reading-n3-en.json'), JSON.stringify(enReading)),
    writeFile(path.join(dir, 'listening-n3.json'), JSON.stringify(idListening)),
    writeFile(path.join(dir, 'listening-n3-en.json'), JSON.stringify(enListening)),
  ]);
  const vocabCount = idLexicon.items.filter((i) => i.track === 'vocabulary').length;
  const kanjiCount = idLexicon.items.filter((i) => i.track === 'kanji').length;
  return {
    units: idBuilt.course.units.length,
    objectives: idBuilt.course.objectives.length,
    vocabCount,
    kanjiCount,
    reviews: idBuilt.course.reviews.length,
    readingPassages: idReading.passages.length,
    listeningSets: idListening.sets.length,
    attachedId: idBuilt.attached,
    attachedEn: enBuilt.attached,
    contentSha256: sharedHash,
  };
}

if (process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url) {
  const outRoot = process.argv[2] || '.obo-preview';
  buildN3(outRoot).then(
    (stats) => {
      console.log(
        `Built JLPT N3 (${outRoot}): ${stats.units} units, ${stats.objectives} objectives, ${stats.vocabCount} vocab, ${stats.kanjiCount} kanji, ${stats.readingPassages} reading, ${stats.listeningSets} listening, ${stats.reviews} cumulative reviews, grammar-v3 ${stats.attachedId} ID / ${stats.attachedEn} EN`
      );
    },
    (err) => {
      console.error(err);
      process.exitCode = 1;
    }
  );
}
