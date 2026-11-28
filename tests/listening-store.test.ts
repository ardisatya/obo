import {afterEach,describe,expect,it} from 'vitest';
import {randomUUID} from 'node:crypto';
import {Store} from '../electron/store';
import {ListeningStore} from '../electron/listening-store';
import type {ListeningResource} from '../src/listening-shared';
import {compileListeningLevel} from '../scripts/build-listening.mjs';

const stores:Store[]=[];
afterEach(()=>{stores.splice(0).forEach(s=>s.db.close());});

async function setup(level:'n5'|'n4'='n5'){
 const store=new Store(':memory:');
 stores.push(store);
 const compiled=await compileListeningLevel(level);
 const idResource=compiled.id as ListeningResource;
 const enResource=compiled.en as ListeningResource;
 const listening=new ListeningStore(store.db,idResource,'id',{language:'en',resource:enResource});
 return {store,listening,idResource,enResource};
}

describe('ListeningStore (Choukai Practice & Exam modes)',()=>{
 it('hides audio-only option text until answered in N5 Practice Mode, exposes N5 translations, and unlocks grammarLinks on completion',async()=>{
  const {listening,idResource}=await setup('n5');
  const utteranceSet=idResource.sets[2]; // N5-L03 (発話表現, 2 questions)
  const session=listening.start(utteranceSet.id,'practice');

  expect(session.mode).toBe('practice');
  expect(session.completed).toBe(false);
  expect(session.glossary.length).toBeGreaterThan(0);
  expect(session.grammarLinks).toEqual([]);
  // N5 Practice Mode includes promptTranslation & situation descriptionTranslation, while hiding audio-only option texts.
  for(const q of session.questions){
   expect(q.audioOnlyOptions).toBe(true);
   expect(q.promptTranslation).toBeTruthy();
   expect(q.situation?.descriptionTranslation).toBeTruthy();
   expect(q.options.every(o=>o.text===undefined)).toBe(true);
   expect(q.turns.every(t=>t.translation===undefined)).toBe(true);
  }

  // Answer Q1 -> reveals Q1 option texts & evidenceTurnIds.
  const q1=utteranceSet.questions[0];
  const afterQ1=listening.answer({sessionId:session.id,courseId:'jlpt-n5',questionId:q1.id,optionId:q1.correctOptionId,submissionId:randomUUID()});
  expect(afterQ1.answers).toHaveLength(1);
  expect(afterQ1.answers[0].correct).toBe(true);
  expect(afterQ1.answers[0].evidenceTurnIds).toEqual(q1.evidenceTurnIds);
  expect(afterQ1.questions[0].options.every(o=>Boolean(o.text))).toBe(true);
  expect(afterQ1.questions[1].options.every(o=>o.text===undefined)).toBe(true);

  // Answer Q2 -> completes session & reveals translations and grammarLinks.
  const q2=utteranceSet.questions[1];
  const wrong=q2.options.find(o=>o.id!==q2.correctOptionId)!;
  const done=listening.answer({sessionId:session.id,courseId:'jlpt-n5',questionId:q2.id,optionId:wrong.id,submissionId:randomUUID()});
  expect(done.completed).toBe(true);
  expect(done.score).toBe(50);
  expect(done.grammarLinks.length).toBeGreaterThan(0);
  expect(done.questions[0].turns.every(t=>Boolean(t.translation))).toBe(true);

  // Live language switch keeps Japanese prompt while translating explanations & translations.
  const inEn=listening.session(session.id,'en');
  expect(inEn.title).not.toBe(done.title);
  expect(inEn.questions[0].prompt).toBe(done.questions[0].prompt);
  expect(inEn.answers[0].explanation).not.toBe(done.answers[0].explanation);
 });

 it('strips Exam Mode transcripts & audio-only options before submit while turnForAudio resolves real Japanese text, and hides N4 promptTranslation',async()=>{
  const {listening,idResource}=await setup('n4');
  const responseSet=idResource.sets[3]; // N4-L04 (即時応答, 2 questions)
  const n4Practice=listening.start(responseSet.id,'practice');
  expect(n4Practice.questions.every(q=>q.promptTranslation===undefined)).toBe(true);

  const exam=listening.start(responseSet.id,'exam');
  expect(exam.mode).toBe('exam');
  expect(exam.glossary).toEqual([]);
  expect(exam.grammarLinks).toEqual([]);
  for(const q of exam.questions){
   expect(q.promptTranslation).toBeUndefined();
   expect(q.turns.every(t=>t.text==='')).toBe(true);
   expect(q.options.every(o=>o.text===undefined)).toBe(true);
  }

  // Main-process audio resolver still retrieves authoritative Japanese text for playback.
  const audioTurn=listening.turnForAudio(exam.id,responseSet.questions[0].id,responseSet.questions[0].turns[0].id);
  expect(audioTurn.text).toBe(responseSet.questions[0].turns[0].text);
  expect(audioTurn.role).toBe(responseSet.questions[0].turns[0].role);

  // Batch submit unlocks transcripts, option texts, evidence, glossary, grammarLinks, and Exam score.
  const submission=responseSet.questions.map(q=>({questionId:q.id,optionId:q.correctOptionId,submissionId:randomUUID()}));
  const finished=listening.submitExam({sessionId:exam.id,courseId:'jlpt-n4',answers:submission});
  expect(finished.completed).toBe(true);
  expect(finished.score).toBe(100);
  expect(finished.glossary.length).toBeGreaterThan(0);
  expect(finished.grammarLinks.length).toBeGreaterThan(0);
  expect(finished.questions[0].turns.every(t=>Boolean(t.text)&&Boolean(t.translation))).toBe(true);
  expect(finished.questions[0].options.every(o=>Boolean(o.text))).toBe(true);

  const cat=listening.catalog();
  const summary=cat.sets.find(s=>s.id===responseSet.id)!;
  expect(summary.progress.completed).toBe(true);
  expect(summary.progress.bestExamScore).toBe(100);
  expect(summary.progress.bestPracticeScore).toBeNull();
 });
});
