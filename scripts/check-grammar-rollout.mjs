import { readFileSync } from 'node:fs';
import path from 'node:path';
import { UPGRADED_N5_UNITS, UPGRADED_N4_UNITS, PENDING_N4_LESSONS_IN_UPGRADED_UNITS } from './rollout-status.mjs';

const previewRoot = process.argv[2] || '.obo-preview';

function load(name) {
  return JSON.parse(readFileSync(path.join(previewRoot, 'learn', name), 'utf8'));
}

function assert(cond, msg) {
  if (!cond) throw new Error(msg);
}

function checkQuestionCommon(q, ctx) {
  const kind = q.kind ?? 'mcq';
  if (kind === 'mcq' || kind === 'cloze' || kind === 'star-order') {
    assert(Array.isArray(q.options) && q.options.length === 4, `${ctx}: must have 4 options`);
    const texts = new Set(q.options.map(o => o.text.trim()));
    assert(texts.size === 4, `${ctx}: duplicate option texts`);
    assert(q.options.some(o => o.id === q.correctOptionId), `${ctx}: invalid correctOptionId`);
    if (kind === 'star-order') {
      assert(q.starOrder && [0, 1, 2, 3].includes(q.starOrder.starSlot), `${ctx}: invalid starOrder`);
      assert(Array.isArray(q.correctOrder) && q.correctOrder.length === 4, `${ctx}: invalid correctOrder`);
      assert(q.correctOrder[q.starOrder.starSlot] === q.correctOptionId, `${ctx}: correctOrder[starSlot] !== correctOptionId`);
    }
  } else if (kind === 'production') {
    assert(q.productionKey && Array.isArray(q.productionKey.accepted) && q.productionKey.accepted.length >= 1, `${ctx}: production missing accepted`);
    assert(Array.isArray(q.productionKey.traps) && q.productionKey.traps.length >= 1, `${ctx}: production must have >= 1 trap`);
    assert(typeof q.productionKey.sample === 'string' && q.productionKey.sample.trim().length > 0, `${ctx}: production missing sample`);
    assert(Array.isArray(q.productionKey.cues) && q.productionKey.cues.length >= 1, `${ctx}: production missing cues`);
  } else {
    throw new Error(`${ctx}: unknown kind ${kind}`);
  }
}

function auditCourse(level, idCourse, enCourse, upgradedUnits) {
  const expectedKinds = level === 'n5'
    ? ['mcq', 'mcq', 'star-order', 'production', 'production']
    : ['mcq', 'mcq', 'star-order', 'production', 'production', 'production'];

  assert(idCourse.objectives.length === enCourse.objectives.length, `${level}: objective count ID vs EN mismatch`);
  assert((idCourse.unitReviews?.length ?? 0) === 20, `${level}: expected 20 unitReviews`);
  assert((enCourse.unitReviews?.length ?? 0) === 20, `${level}: expected 20 EN unitReviews`);

  const unitById = new Map(idCourse.units.map(u => [u.id, u]));
  const lessonStems = new Set(idCourse.objectives.flatMap(o => o.questions.map(q => q.stem).filter(Boolean)));
  let upgradedLessonCount = 0;

  for (let i = 0; i < idCourse.objectives.length; i++) {
    const objId = idCourse.objectives[i];
    const objEn = enCourse.objectives[i];
    assert(objId.id === objEn.id, `${level}: objective order mismatch at ${i}`);
    assert(objId.questions.length === objEn.questions.length, `${level} ${objId.id}: question count ID vs EN mismatch`);

    const isUpgraded = upgradedUnits.has(objId.unitId) && !(level === 'n4' && PENDING_N4_LESSONS_IN_UPGRADED_UNITS.has(objId.id));
    if (isUpgraded) {
      upgradedLessonCount++;
      const kindsId = objId.questions.map(q => q.kind ?? 'mcq');
      const kindsEn = objEn.questions.map(q => q.kind ?? 'mcq');
      assert(JSON.stringify(kindsId) === JSON.stringify(expectedKinds), `${level} ${objId.id}: expected kinds ${expectedKinds.join(',')}, got ${kindsId.join(',')}`);
      assert(JSON.stringify(kindsEn) === JSON.stringify(expectedKinds), `${level} ${objId.id} (EN): kinds mismatch`);
      if (level === 'n5' && objId.teaching?.version === 2) {
        const pagesKey = Object.keys(objId.teaching).find(k => k.endsWith('Pages') && objId.teaching[k]?.tutor?.practice?.headings);
        if (pagesKey) {
          const hIds = objId.teaching[pagesKey].tutor.practice.headings.map(h => h.questionId);
          const qIds = objId.questions.map(q => q.id);
          assert(JSON.stringify(hIds) === JSON.stringify(qIds), `${level} ${objId.id}: tutor.practice.headings ${hIds.join(',')} !== ${qIds.join(',')}`);
        }
      }
    }
    for (const q of objId.questions) checkQuestionCommon(q, `${level} ${objId.id}/${q.id} (ID)`);
    for (const q of objEn.questions) checkQuestionCommon(q, `${level} ${objId.id}/${q.id} (EN)`);
  }

  let upgradedMRCount = 0;
  for (let i = 0; i < idCourse.unitReviews.length; i++) {
    const mrId = idCourse.unitReviews[i];
    const mrEn = enCourse.unitReviews[i];
    assert(mrId.id === mrEn.id, `${level}: unitReview mismatch at ${i}`);
    assert(mrId.questions.length === mrEn.questions.length, `${level} ${mrId.id}: MR count ID vs EN mismatch`);

    const unit = unitById.get(mrId.unitId);
    const covered = new Set(mrId.questions.map(q => q.objectiveId));
    for (const oid of unit.objectiveIds) {
      assert(covered.has(oid), `${level} ${mrId.id}: missing objective ${oid}`);
    }
    for (const q of mrId.questions) {
      if (q.stem) assert(!lessonStems.has(q.stem), `${level} ${mrId.id}/${q.id}: duplicates a lesson stem`);
      checkQuestionCommon(q, `${level} ${mrId.id}/${q.id} (ID)`);
    }
    for (const q of mrEn.questions) checkQuestionCommon(q, `${level} ${mrId.id}/${q.id} (EN)`);

    if (upgradedUnits.has(mrId.unitId)) {
      upgradedMRCount++;
      assert(mrId.questions.length === 15, `${level} ${mrId.id}: expected 15 questions, got ${mrId.questions.length}`);
      const expectedMrKinds = [
        'mcq', 'mcq', 'mcq', 'mcq', 'mcq',
        'star-order', 'star-order', 'star-order',
        'cloze', 'cloze', 'cloze', 'cloze',
        'production', 'production', 'production',
      ];
      const gotKinds = mrId.questions.map(q => q.kind ?? 'mcq');
      assert(JSON.stringify(gotKinds) === JSON.stringify(expectedMrKinds), `${level} ${mrId.id}: expected MR kinds, got ${gotKinds.join(',')}`);
      const blanks = mrId.questions.filter(q => q.kind === 'cloze').map(q => q.cloze?.blank);
      assert(JSON.stringify(blanks) === JSON.stringify([1, 2, 3, 4]), `${level} ${mrId.id}: cloze blanks must be 1..4`);
    }
  }

  console.log(`${level.toUpperCase()} audit PASS: ${upgradedUnits.size}/20 units upgraded (${upgradedLessonCount} lessons, ${upgradedMRCount} mini-reviews).`);
}

auditCourse('n5', load('n5.json'), load('n5.en.json'), UPGRADED_N5_UNITS);
auditCourse('n4', load('n4.json'), load('n4.en.json'), UPGRADED_N4_UNITS);
