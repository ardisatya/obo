import {afterEach,describe,expect,it} from 'vitest';
import {randomUUID} from 'node:crypto';
import {Store} from '../electron/store';
import {ReadingStore} from '../electron/reading-store';
import type {ReadingResource} from '../src/reading-shared';
import {compileReadingLevel} from '../scripts/build-reading.mjs';

const stores:Store[]=[];
afterEach(()=>{stores.splice(0).forEach(s=>s.db.close());});

async function setup(level:'n5'|'n4'='n5'){
 const store=new Store(':memory:');
 stores.push(store);
 const compiled=await compileReadingLevel(level);
 const idResource=compiled.id as ReadingResource;
 const enResource=compiled.en as ReadingResource;
 const reading=new ReadingStore(store.db,idResource,'id',{language:'en',resource:enResource});
 return {store,reading,idResource,enResource};
}

describe('ReadingStore (Dokkai Practice & Exam modes)',()=>{
 it('hides spoilers before submit, exposes optional promptTranslation only on N5 practice, and unlocks translations on completion',async()=>{
  const {reading,idResource}=await setup('n5');
  const passage=idResource.passages[0]; // N5-R01 (2 questions)
  const session=reading.start(passage.id,'practice');

  expect(session.mode).toBe('practice');
  expect(session.completed).toBe(false);
  expect(session.answers).toEqual([]);
  expect(session.glossary.length).toBeGreaterThan(0);
  expect(session.grammarLinks).toEqual([]);
  // Translations must be stripped before completion.
  for(const block of session.blocks){
   if(block.type==='paragraph')expect(block.translation).toBeUndefined();
  }
  // N5 practice includes optional promptTranslation, while hiding answer keys/evidence.
  for(const q of session.questions){
   expect(q.promptTranslation).toBeTruthy();
   expect((q as any).correctOptionId).toBeUndefined();
   expect((q as any).evidenceSpanIds).toBeUndefined();
   expect((q as any).optionFeedback).toBeUndefined();
  }

  // N5 Exam Mode must hide promptTranslation before completion.
  const n5Exam=reading.start(passage.id,'exam');
  for(const q of n5Exam.questions){
   expect(q.promptTranslation).toBeUndefined();
  }

  // Answer Q1 with the correct option.
  const q1=passage.questions[0];
  const sub1=randomUUID();
  const afterQ1=reading.answer({sessionId:session.id,courseId:'jlpt-n5',questionId:q1.id,optionId:q1.correctOptionId,submissionId:sub1});
  expect(afterQ1.completed).toBe(false);
  expect(afterQ1.answers).toHaveLength(1);
  expect(afterQ1.answers[0].correct).toBe(true);
  expect(afterQ1.answers[0].evidenceSpanIds).toEqual(q1.evidenceSpanIds);

  // Idempotent resubmission returns same state.
  const replay=reading.answer({sessionId:session.id,courseId:'jlpt-n5',questionId:q1.id,optionId:q1.correctOptionId,submissionId:sub1});
  expect(replay.answers).toHaveLength(1);

  // Answer Q2 with a wrong option to verify diagnostic optionFeedback & completion.
  const q2=passage.questions[1];
  const wrongOption=q2.options.find(o=>o.id!==q2.correctOptionId)!;
  const done=reading.answer({sessionId:session.id,courseId:'jlpt-n5',questionId:q2.id,optionId:wrongOption.id,submissionId:randomUUID()});
  expect(done.completed).toBe(true);
  expect(done.score).toBe(50);
  expect(done.answers[1].correct).toBe(false);
  expect(done.answers[1].explanation).toBe(q2.optionFeedback[wrongOption.id]);
  expect(done.grammarLinks.length).toBeGreaterThan(0);
  expect(done.blocks.some(b=>b.type==='paragraph'&&Boolean(b.translation))).toBe(true);

  // Live language switch to EN keeps answers & Japanese prompts while localizing explanations/translations.
  const inEnglish=reading.session(session.id,'en');
  expect(inEnglish.title).not.toBe(done.title);
  expect(inEnglish.questions[0].prompt).toBe(done.questions[0].prompt);
  expect(inEnglish.questions[0].promptTranslation).not.toBe(done.questions[0].promptTranslation);
  expect(inEnglish.answers).toHaveLength(2);
  expect(inEnglish.answers[0].explanation).not.toBe(done.answers[0].explanation);
 });

 it('never exposes promptTranslation on N4, withholds glossary during exam mode, and tracks Practice/Exam best scores separately',async()=>{
  const {reading,idResource}=await setup('n4');
  const passage=idResource.passages[5]; // N4-R06 (Part-time job info search, 3 questions)
  const n4Practice=reading.start(passage.id,'practice');
  expect(n4Practice.questions.every(q=>q.promptTranslation===undefined)).toBe(true);

  const exam=reading.start(passage.id,'exam');
  expect(exam.mode).toBe('exam');
  expect(exam.completed).toBe(false);
  expect(exam.glossary).toEqual([]);
  expect(exam.grammarLinks).toEqual([]);
  expect(exam.answers).toEqual([]);
  expect(exam.questions.every(q=>q.promptTranslation===undefined)).toBe(true);

  // Single-answer endpoint must reject exam sessions.
  expect(()=>reading.answer({
   sessionId:exam.id,
   courseId:'jlpt-n4',
   questionId:passage.questions[0].id,
   optionId:passage.questions[0].correctOptionId,
   submissionId:randomUUID(),
  })).toThrow();

  // Partial exam submit must be rejected.
  expect(()=>reading.submitExam({
   sessionId:exam.id,
   courseId:'jlpt-n4',
   answers:[{questionId:passage.questions[0].id,optionId:passage.questions[0].correctOptionId,submissionId:randomUUID()}],
  })).toThrow();

  // Full exam submit grades all questions, reveals glossary/grammarLinks/evidence/translations.
  const submission=passage.questions.map(q=>({questionId:q.id,optionId:q.correctOptionId,submissionId:randomUUID()}));
  const finished=reading.submitExam({sessionId:exam.id,courseId:'jlpt-n4',answers:submission});
  expect(finished.completed).toBe(true);
  expect(finished.score).toBe(100);
  expect(finished.answers).toHaveLength(passage.questions.length);
  expect(finished.glossary.length).toBeGreaterThan(0);
  expect(finished.grammarLinks.length).toBeGreaterThan(0);
  expect(finished.answers.every(a=>a.evidenceSpanIds.length>0)).toBe(true);

  // Catalog reflects Exam best score separately from Practice.
  const cat=reading.catalog();
  const summary=cat.passages.find(p=>p.id===passage.id)!;
  expect(cat.completed).toBe(1);
  expect(summary.progress.completed).toBe(true);
  expect(summary.progress.bestExamScore).toBe(100);
  expect(summary.progress.bestPracticeScore).toBeNull();
 });

 it('upgrades stale v1.0.0 sessions seamlessly: replaces empty sessions and refreshes Japanese prompts/headers for partially answered sessions',async()=>{
  const {store,reading,enResource}=await setup('n5');
  const passage=enResource.passages[2]; // N5-R03 (Info Retrieval)

  // Seed a legacy v1.0.0 snapshot with old English prompt & English flyer labels.
  const legacyPassage=structuredClone(passage);
  legacyPassage.documentHeader={...legacyPassage.documentHeader,badge:'Information Flyer'};
  legacyPassage.questions[0].prompt='Legacy English prompt?';
  const legacySnapshot={language:'en',passage:legacyPassage};

  // 1) Empty stale v1.0.0 session should NOT be resumed; start() creates a fresh v1.1.0 session.
  store.db.prepare('INSERT INTO reading_sessions VALUES(?,?,?,?,?,?,?,NULL)').run(
   '11111111-1111-4111-8111-111111111111','jlpt-n5',passage.id,'practice','1.0.0',JSON.stringify(legacySnapshot),'2026-01-01T00:00:00.000Z',
  );
  const fresh=reading.start(passage.id,'practice',false,'en');
  expect(fresh.id).not.toBe('11111111-1111-4111-8111-111111111111');
  expect(fresh.documentHeader?.badge).toBe('ご案内[あんない]');
  expect(fresh.questions[0].prompt).not.toBe('Legacy English prompt?');

  // 2) Partially answered stale v1.0.0 session keeps saved answer while refreshing Japanese prompt & header.
  const partialId='22222222-2222-4222-8222-222222222222';
  store.db.prepare('INSERT INTO reading_sessions VALUES(?,?,?,?,?,?,?,NULL)').run(
   partialId,'jlpt-n5',passage.id,'practice','1.0.0',JSON.stringify(legacySnapshot),'2026-01-02T00:00:00.000Z',
  );
  store.db.prepare('INSERT INTO reading_answers VALUES(?,?,?,?,?,?)').run(
   randomUUID(),partialId,passage.questions[0].id,passage.questions[0].correctOptionId,1,'2026-01-02T00:01:00.000Z',
  );
  const resumed=reading.session(partialId,'en');
  expect(resumed.answers).toHaveLength(1);
  expect(resumed.documentHeader?.badge).toBe('ご案内[あんない]');
  expect(resumed.questions[0].prompt).toBe(passage.questions[0].prompt);
 });
});
