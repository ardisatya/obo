import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { validateAnnotated } from './learn-content.mjs';
import grammar from '../content/learn/n4/grammar.mjs';

const args = process.argv.slice(2);
const strandFlag = args.indexOf('--strand');
const targetStrand = strandFlag >= 0 ? args[strandFlag + 1] : null;
const idFlag = args.indexOf('--ids');
const targetIds = idFlag >= 0 ? new Set(args[idFlag + 1].split(',').map(s => s.trim()).filter(Boolean)) : null;
const reportOnly = args.includes('--report');

const MIN = {
  situation: 80,
  meaning: 150,
  formationNote: 100,
  usageWhen: 130,
  usageNuance: 140,
  takeaway: 100,
  mistakeReason: 100,
  optionFeedback: 25,
};

function auditEntry(entry, lang, srcText) {
  const issues = [];
  const t = entry.teaching;
  const tag = `${entry.id}[${lang}]`;

  if (srcText.includes('authorGrammar')) issues.push(`${tag}: still uses authorGrammar helper`);
  if (t.goal.trim() === entry.title.trim()) issues.push(`${tag}: teaching.goal duplicates title`);
  if (t.meaning.trim() === entry.explanation.trim()) issues.push(`${tag}: teaching.meaning duplicates explanation`);
  if (t.contrast.takeaway.trim() === t.usage.nuance.trim()) issues.push(`${tag}: contrast.takeaway duplicates usage.nuance`);
  if (t.formation.rows.some(r => r.note.trim() === t.formation.note.trim())) {
    issues.push(`${tag}: formation.note duplicates a formation row note`);
  }

  const summarySet = new Set(t.summary.map(s => s.trim()));
  if (summarySet.size !== 3) issues.push(`${tag}: summary must have 3 distinct points`);
  for (const s of t.summary) {
    if ([entry.explanation.trim(), t.meaning.trim(), t.usage.nuance.trim(), t.formation.note.trim()].includes(s.trim())) {
      issues.push(`${tag}: summary duplicates another teaching section verbatim`);
      break;
    }
  }

  const exNotes = t.examples.map(e => e.note.trim());
  if (new Set(exNotes).size !== 3) issues.push(`${tag}: example notes must all be distinct`);
  for (const note of exNotes) {
    if ([t.meaning.trim(), t.usage.when.trim(), t.usage.nuance.trim()].includes(note)) {
      issues.push(`${tag}: example note duplicates meaning/usage/nuance verbatim`);
      break;
    }
  }

  if (t.situation.length < MIN.situation) issues.push(`${tag}: situation too short (${t.situation.length} < ${MIN.situation})`);
  if (t.meaning.length < MIN.meaning) issues.push(`${tag}: meaning too short (${t.meaning.length} < ${MIN.meaning})`);
  if (t.formation.steps.length < 2) issues.push(`${tag}: formation.steps needs >= 2 (got ${t.formation.steps.length})`);
  if (t.formation.rows.length < 3) issues.push(`${tag}: formation.rows needs >= 3 (got ${t.formation.rows.length})`);
  if (t.formation.note.length < MIN.formationNote) issues.push(`${tag}: formation.note too short (${t.formation.note.length} < ${MIN.formationNote})`);
  if (t.usage.when.length < MIN.usageWhen) issues.push(`${tag}: usage.when too short (${t.usage.when.length} < ${MIN.usageWhen})`);
  if (t.usage.nuance.length < MIN.usageNuance) issues.push(`${tag}: usage.nuance too short (${t.usage.nuance.length} < ${MIN.usageNuance})`);
  if (t.contrast.takeaway.length < MIN.takeaway) issues.push(`${tag}: contrast.takeaway too short (${t.contrast.takeaway.length} < ${MIN.takeaway})`);
  if (!t.mistakes.length || t.mistakes[0].reason.length < MIN.mistakeReason) {
    issues.push(`${tag}: mistakes[0].reason too short (${t.mistakes[0]?.reason?.length ?? 0} < ${MIN.mistakeReason})`);
  }

  const proseFields = [
    ['explanation', entry.explanation],
    ['goal', t.goal],
    ['situation', t.situation],
    ['meaning', t.meaning],
    ['formation.note', t.formation.note],
    ['usage.when', t.usage.when],
    ['usage.nuance', t.usage.nuance],
    ['contrast.takeaway', t.contrast.takeaway],
    ...t.mistakes.map((m, i) => [`mistakes[${i}].reason`, m.reason]),
    ...t.examples.map((e, i) => [`examples[${i}].note`, e.note]),
  ];
  for (const [name, value] of proseFields) {
    try {
      validateAnnotated(value, `${tag}.${name}`);
    } catch (err) {
      issues.push(err.message);
    }
  }

  for (const q of entry.questions) {
    const fbs = Object.values(q.optionFeedback);
    if (fbs.some(fb => fb.length < MIN.optionFeedback)) {
      issues.push(`${tag}.${q.id}: optionFeedback too short (< ${MIN.optionFeedback} chars)`);
    }
    for (const [optId, fb] of Object.entries(q.optionFeedback)) {
      try { validateAnnotated(fb, `${tag}.${q.id}.${optId}`); } catch (err) { issues.push(err.message); }
    }
    try { validateAnnotated(q.prompt, `${tag}.${q.id}.prompt`); } catch (err) { issues.push(err.message); }
  }

  return issues;
}

export function runAudit() {
  const entriesId = grammar.id.filter(e => (!targetStrand || e.strand === targetStrand) && (!targetIds || targetIds.has(e.id)));
  const entriesEnMap = new Map(grammar.en.map(e => [e.id, e]));
  let totalIssues = 0;
  let passed = 0;

  for (const entryId of entriesId) {
    const srcText = fs.readFileSync(path.join('content/learn/n4/grammar', `${entryId.id}.mjs`), 'utf8');
    const entryEn = entriesEnMap.get(entryId.id);
    const issues = [...auditEntry(entryId, 'id', srcText), ...auditEntry(entryEn, 'en', srcText)];
    if (issues.length === 0) {
      passed += 1;
    } else {
      totalIssues += issues.length;
      console.log(`\n${entryId.id} (${entryId.strand} · ${entryId.pattern}): ${issues.length} issue(s)`);
      for (const issue of issues) console.log(`  - ${issue}`);
    }
  }

  console.log(`\nAudit summary: ${passed}/${entriesId.length} lessons passed (${totalIssues} total issues).`);
  if (!reportOnly && totalIssues > 0) process.exit(1);
}

if (process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url) {
  runAudit();
}
