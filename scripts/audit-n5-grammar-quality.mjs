import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { loadGrammarLessons } from './grammar-v2.mjs';
import { validateAnnotated } from './learn-content.mjs';

const digest = value => createHash('sha256').update(value).digest('hex');
const japaneseRe = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}々ー]+(?:\[[ぁ-ゖァ-ヺー・\s]+\])?/gu;
const latinRe = /[a-z]{2}/i;
const brokenEnRe = /\uFFFD|PLACEHOLDER|TODO|\[\s*#?\d+[\s,\d]*[\])]|[(]\s*\d+\s*\]|\[\d+(?=[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}])|\{[^}]*\]|\[[^\]]*\}|(?<![A-Z])&[a-z]{2,}\]|\bgiggles\b|\bgiant\b|\bJUNE\b|\bJUH\b|\bZebulun\b|\bE\.T\.A\.\b|\bHomeforming\b|\bverba\b|\bdictionary-shaped\b|\bV shape て\b/iu;
const leakedIdRe = /\b(nomina|periode|kalimat|partikel|adjektiva|klausa|kata kerja|kata benda|kata sifat|subjek|predikat|bentuk kamus|bilangan|penghitung|lampau|negatif|positif|sopan|biasa|tanya|tempat|waktu|benda|orang|tujuan|alasan|syarat|keadaan|perbandingan|frekuensi|keinginan)\b/iu;
const fixedKeys = new Set(['id', 'ids', 'unitId', 'objectiveId', 'contextId', 'ja', 'term', 'word', 'reading', 'titleJa', 'strand', 'kind', 'skill', 'prerequisite', 'reference', 'correctOptionId', 'correctOrder', 'starSlot', 'blank', 'mode', 'accepted', 'patterns', 'sample', 'speaker', 'before', 'after', 'targetText', 'vocabularyIds', 'kanjiIds', 'layout', 'questionId']);

function pageEntryOf(lesson) {
  const teaching = lesson.teaching || {};
  const pageKey = Object.keys(teaching).find(k => k.endsWith('Pages'));
  return { pageKey, pages: pageKey ? teaching[pageKey] : null };
}

function liveFieldsOf(lesson) {
  const { pageKey, pages } = pageEntryOf(lesson);
  return {
    title: lesson.title,
    ...(pageKey ? { [pageKey]: pages } : {}),
    questions: lesson.questions,
  };
}

function collectStrings(value, prefix = '', out = []) {
  if (typeof value === 'string') {
    out.push([prefix, value]);
    return out;
  }
  if (Array.isArray(value)) {
    value.forEach((item, index) => collectStrings(item, `${prefix}[${index}]`, out));
    return out;
  }
  if (value && typeof value === 'object') {
    for (const [key, item] of Object.entries(value)) {
      if (fixedKeys.has(key) && (key !== 'reading' || typeof item === 'string')) continue;
      collectStrings(item, prefix ? `${prefix}.${key}` : key, out);
    }
  }
  return out;
}

function normalizeJa(text = '') {
  return text.replace(/\[[^\]]+\]/gu, '').replace(/[。！？、\s]/gu, '');
}

function isDescriptiveTitle(title = '') {
  const prose = title.replace(japaneseRe, '').replace(/[＋+〜～・()（）\s\-\/]/gu, '');
  return /[a-z]{4,}/iu.test(prose);
}

export async function auditN5GrammarQuality({ strand = null, ids = null } = {}) {
  const [lessons, inventory, enDict] = await Promise.all([
    loadGrammarLessons(),
    readFile(path.resolve('content/learn/n5/inventory.json'), 'utf8').then(JSON.parse),
    readFile(path.resolve('content/learn/n5/en/grammar.json'), 'utf8').then(JSON.parse),
  ]);

  const metaById = new Map(inventory.grammar.map(item => [item.id, item]));
  const filtered = lessons.filter(lesson => {
    const meta = metaById.get(lesson.id);
    if (strand && meta?.strand !== strand) return false;
    if (ids && !ids.has(lesson.id)) return false;
    return true;
  });

  const issues = [];
  const stats = { total: filtered.length, byStrand: {} };

  for (const lesson of filtered) {
    const meta = metaById.get(lesson.id);
    const strandName = meta?.strand ?? 'Unknown';
    stats.byStrand[strandName] = (stats.byStrand[strandName] ?? 0) + 1;

    const { pageKey, pages } = pageEntryOf(lesson);
    const tag = `${lesson.id} (${strandName})`;

    if (!pages?.tutor) {
      issues.push(`${tag}: missing ${pageKey ?? '*Pages'}.tutor payload`);
      continue;
    }

    // 1. Descriptive title (ID + EN)
    if (!isDescriptiveTitle(lesson.title)) {
      issues.push(`${tag}: title "${lesson.title}" is not descriptive`);
    }
    const enTitle = enDict[digest(lesson.title)];
    if (!enTitle || !isDescriptiveTitle(enTitle)) {
      issues.push(`${tag}: English title missing or not descriptive`);
    }

    // 2. Structural completeness across all 6 strands
    const mistakes = pages.comparison?.mistakes ?? [];
    if (mistakes.length < 1) {
      issues.push(`${tag}: comparison.mistakes is empty`);
    }

    const summaryPoints = pages.summary?.points ?? [];
    if (summaryPoints.length < 3) {
      issues.push(`${tag}: summary.points has ${summaryPoints.length} (< 3)`);
    }

    const usageExamples = pages.tutor.usage?.examples ?? [];
    if (usageExamples.length < 2) {
      issues.push(`${tag}: tutor.usage.examples has ${usageExamples.length} (< 2)`);
    }

    const tex = pages.tutor.examples ?? {};
    if (!tex.sentenceContext?.trim()) {
      issues.push(`${tag}: missing tutor.examples.sentenceContext`);
    }
    if (strandName === 'Verb forms / syntax') {
      if (!tex.dialogueContext?.trim()) issues.push(`${tag}: missing tutor.examples.dialogueContext`);
      if (!tex.readingContext?.trim()) issues.push(`${tag}: missing tutor.examples.readingContext`);
      for (const kind of ['sentence', 'dialogue', 'reading']) {
        if (pages.examples?.[kind]?.label?.includes(' — ')) {
          issues.push(`${tag}: examples.${kind}.label still embeds context after " — "`);
        }
      }
    }

    // 3. Meaning vs Examples.sentence deduplication
    const meaningJa = pages.tutor.meaning?.example?.ja || lesson.teaching.meaningPage?.example?.ja || '';
    const exSentenceJa = pages.examples?.sentence?.ja || '';
    if (meaningJa && exSentenceJa && normalizeJa(meaningJa) === normalizeJa(exSentenceJa)) {
      issues.push(`${tag}: Examples.sentence duplicates Meaning example (${meaningJa})`);
    }

    // 4. Live Furigana (ID + EN) & English translation hygiene
    for (const [fieldPath, idText] of collectStrings(liveFieldsOf(lesson))) {
      if (/\p{Script=Han}/u.test(idText)) {
        try {
          validateAnnotated(idText, `${lesson.id}[id].${fieldPath}`);
        } catch (error) {
          issues.push(error.message);
        }
      }

      const proseOnly = idText.replace(japaneseRe, '');
      if (!latinRe.test(proseOnly)) continue;

      const enText = enDict[digest(idText)];
      if (typeof enText !== 'string' || !enText.trim()) {
        issues.push(`${tag}[en].${fieldPath}: missing English translation`);
        continue;
      }
      if (JSON.stringify(idText.match(japaneseRe)) !== JSON.stringify(enText.match(japaneseRe))) {
        issues.push(`${tag}[en].${fieldPath}: Japanese token sequence changed`);
      }
      if (brokenEnRe.test(enText)) {
        issues.push(`${tag}[en].${fieldPath}: broken MT artifact "${enText.match(brokenEnRe)[0]}"`);
      }
      if (leakedIdRe.test(enText)) {
        issues.push(`${tag}[en].${fieldPath}: leaked Indonesian term "${enText.match(leakedIdRe)[0]}"`);
      }
      if (/\p{Script=Han}/u.test(enText)) {
        try {
          validateAnnotated(enText, `${lesson.id}[en].${fieldPath}`);
        } catch (error) {
          issues.push(error.message);
        }
      }
    }
  }

  if (!strand && !ids) {
    for (const [index, count] of [5, 10, 15, 20].entries()) {
      const idTitle = `Review ${index + 1} · Unit01–${String(count).padStart(2, '0')}`;
      const expectedEn = `Review ${index + 1} · Unit 01–${String(count).padStart(2, '0')}`;
      const actualEn = enDict[digest(idTitle)];
      if (actualEn !== expectedEn) {
        issues.push(`R0${index + 1}[en]: cumulative review title mismatch (expected "${expectedEn}", got ${JSON.stringify(actualEn)})`);
      }
    }
  }

  return { stats, issues };
}

if (process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url) {
  const args = process.argv.slice(2);
  const strandIdx = args.indexOf('--strand');
  const strand = strandIdx >= 0 ? args[strandIdx + 1] : null;
  const idsIdx = args.indexOf('--ids');
  const ids = idsIdx >= 0 ? new Set(args[idsIdx + 1].split(',').map(s => s.trim()).filter(Boolean)) : null;

  const { stats, issues } = await auditN5GrammarQuality({ strand, ids });
  console.log(`N5 Grammar Quality Audit: ${stats.total} lessons checked across ${Object.keys(stats.byStrand).length} strand(s).`);
  for (const [name, count] of Object.entries(stats.byStrand)) {
    console.log(`  - ${name}: ${count}`);
  }
  if (issues.length) {
    console.error(`\nFound ${issues.length} issue(s):`);
    for (const issue of issues.slice(0, 40)) console.error('  ✗', issue);
    if (issues.length > 40) console.error(`  ... and ${issues.length - 40} more.`);
    process.exitCode = 1;
  } else {
    console.log(`\n✓ All ${stats.total}/${stats.total} N5 grammar lessons passed with 0 issues.`);
  }
}
