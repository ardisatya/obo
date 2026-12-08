import type Database from 'better-sqlite3';
import { createHash, randomUUID, randomInt } from 'node:crypto';
import type { LearnAnswerInput, LearnCatalog, LearnCourse, LearnCourseId, LearnFeedback, LearnLanguage, LearnLesson, LearnPosition, LearnPractice, LearnProgress, LearnQuestionKey, LearnScore, LearnUnitDetail } from '../src/learn-shared';
import {isReadingPracticePrompt} from '../src/learn-shared';
import {gradeProduction,gradeStarOrder,publicProduction} from './learn-grader';
import {migrateDatabase} from './migrations';

type Session={id:string;courseId:string;contextId:string;questions:string;completedAt:string|null};
type Answer={submissionId:string;sessionId:string;questionId:string;optionId:string;correct:number;response?:string|null};
type StoredResponse={order?:string[];inputs?:string[]};
export type PracticeText={title:string;questions:LearnQuestionKey[]};
type LocalizedPracticeText=PracticeText & {language:LearnLanguage};
export type PracticeSnapshot=LocalizedPracticeText & {translation?:LocalizedPracticeText};
export type Localized<T>={language:LearnLanguage;resource:T};
const parseSnapshot=(session:Session):LearnQuestionKey[]|PracticeSnapshot=>JSON.parse(session.questions);
const parseKeys=(session:Session)=>{const snapshot=parseSnapshot(session);return Array.isArray(snapshot)?snapshot:snapshot.questions;};
const parseResponse=(raw?:string|null):StoredResponse=>{if(!raw)return {};try{return JSON.parse(raw) as StoredResponse;}catch{return {};}};
const feedbackFor=(key:LearnQuestionKey,optionId:string)=>key.optionFeedback?.[optionId]??key.explanation;

function shuffleGroupedQuestions(questions:LearnQuestionKey[]):LearnQuestionKey[]{
  const groups:LearnQuestionKey[][]=[];
  const passageGroup=new Map<string,LearnQuestionKey[]>();
  for(const question of questions){
    const passageId=question.cloze?.passage.id;
    if(passageId){
      let group=passageGroup.get(passageId);
      if(!group){group=[];passageGroup.set(passageId,group);groups.push(group);}
      group.push(question);
    }else groups.push([question]);
  }
  for(const group of passageGroup.values())group.sort((a,b)=>(a.cloze?.blank??0)-(b.cloze?.blank??0));
  for(let i=groups.length-1;i>0;i--){const j=randomInt(i+1);[groups[i],groups[j]]=[groups[j],groups[i]];}
  return groups.flat();
}

export function makePracticeSnapshot(primary:LocalizedPracticeText,alternate?:LocalizedPracticeText,{shuffleQuestions=false}:{shuffleQuestions?:boolean}={}):PracticeSnapshot {
  const ordered=shuffleQuestions?shuffleGroupedQuestions(primary.questions):primary.questions.slice();
  const questions=ordered.map(question=>{
    const options=question.options.slice();
    for(let i=options.length-1;i>0;i--){const j=randomInt(i+1);[options[i],options[j]]=[options[j],options[i]];}
    return {...question,options};
  });
  const snapshot:PracticeSnapshot={...primary,questions};
  if(!alternate||alternate.questions.length!==questions.length)return snapshot;
  // Use the stored question and option IDs as the order and grading contract.
  const translated=new Map(alternate.questions.map(question=>[question.id,question]));
  const aligned:LearnQuestionKey[]=[];
  for(const question of questions){
    const variant=translated.get(question.id);
    if(!variant||(variant.kind??'mcq')!==(question.kind??'mcq')||variant.correctOptionId!==question.correctOptionId||variant.options.length!==question.options.length)return snapshot;
    const options=question.options.map(({id})=>variant.options.find(option=>option.id===id));
    if(!options.every(option=>option!==undefined))return snapshot;
    aligned.push({...variant,options,skill:question.skill??variant.skill,hideFurigana:question.hideFurigana??variant.hideFurigana,objectiveId:question.objectiveId??variant.objectiveId});
  }
  snapshot.questions=questions.map((question,index)=>({...question,skill:aligned[index].skill,hideFurigana:aligned[index].hideFurigana,objectiveId:question.objectiveId??aligned[index].objectiveId}));
  return {...snapshot,translation:{...alternate,questions:aligned}};
}

export function practiceText(snapshot:PracticeSnapshot,language:LearnLanguage,answers:Answer[],objectiveTitles?:Map<string,string>):Pick<LearnPractice,'title'|'language'|'questions'|'answers'> {
  const text=snapshot.translation?.language===language?snapshot.translation:snapshot;
  const feedback:LearnFeedback[]=answers.map(answer=>{
    const key=text.questions.find(question=>question.id===answer.questionId)!;
    const objectiveId=key.objectiveId;
    const objectiveTitle=objectiveId?objectiveTitles?.get(objectiveId):undefined;
    const parsed=parseResponse(answer.response);
    const kind=key.kind??'mcq';
    let explanation=feedbackFor(key,answer.optionId);
    let extra:Partial<LearnFeedback>={};
    if(kind==='star-order'&&parsed.order?.length===4){
      const graded=gradeStarOrder(key,parsed.order,text.language);
      explanation=graded.explanation;
      extra={orderedOptionIds:parsed.order,correctOrder:key.correctOrder,...(key.starOrder?.translation?{starOrderTranslation:key.starOrder.translation}:{})};
    }else if(kind==='production'&&parsed.inputs?.length){
      const graded=gradeProduction(key,parsed.inputs);
      explanation=graded.explanation;
      extra={
        submittedInputs:parsed.inputs,
        sampleAnswer:graded.sampleAnswer,
        ...(!graded.correct&&graded.diffs?.length?{productionDiffs:graded.diffs}:{}),
        ...(!graded.correct&&key.productionKey?.accepted?.length?{acceptedPatterns:key.productionKey.accepted}:{}),
      };
    }
    return {questionId:answer.questionId,optionId:answer.optionId,correct:!!answer.correct,correctOptionId:key.correctOptionId,explanation,...extra,...(objectiveId?{objectiveId}:{}),...(objectiveTitle?{objectiveTitle}:{})};
  });
  return {title:text.title,language:text.language,questions:text.questions.map(question=>{
    const {id,prompt,stem,options,kind,targetText,starOrder,cloze,skill,hideFurigana,contextScale}=question;
    const production=publicProduction(question);
    const publicStarOrder=starOrder?{before:starOrder.before,after:starOrder.after,starSlot:starOrder.starSlot}:undefined;
    return {
      id,prompt,stem,options:options.map(({id,text})=>({id,text})),
      ...(kind&&kind!=='mcq'?{kind}:{}),
      ...(targetText?{targetText}:{}),
      ...(publicStarOrder?{starOrder:publicStarOrder}:{}),
      ...(cloze?{cloze}:{}),
      ...(production?{production}:{}),
      ...(skill===undefined?{}:{skill}),...(hideFurigana===undefined?{}:{hideFurigana}),
      ...(contextScale?{contextScale}:{}),
    };
  }),answers:feedback};
}

function practiceContent(course:LearnCourse,contextId:string):PracticeText|undefined {
  const objective=course.objectives.find(o=>o.id===contextId);
  if(objective)return {title:objective.title,questions:objective.questions};
  const unitReview=course.unitReviews?.find(r=>r.id===contextId);
  if(unitReview)return {title:unitReview.title,questions:unitReview.questions};
  const review=course.reviews.find(r=>r.id===contextId);
  if(!review)return undefined;
  const keys=new Map(course.objectives.flatMap(o=>o.questions.map(q=>[q.id,{...q,objectiveId:o.id}] as const)));
  const questions=review.questionIds.map(id=>keys.get(id));
  if(questions.every(question=>question!==undefined)&&new Set(review.questionIds).size===questions.length)return {title:review.title,questions};
}

const practiceTitle=(course:LearnCourse,contextId:string)=>course.objectives.find(o=>o.id===contextId)?.title??course.unitReviews?.find(r=>r.id===contextId)?.title??course.reviews.find(r=>r.id===contextId)?.title;
/** Lessons have their own identities and history. They never create EPUB or FSRS records. */
export class LearnStore {
  /** Browsing an index must not replace the durable lesson/review resume position. */
  previewUnit(id:string):import('../src/learn-shared').LearnUnitPreview {
    const unit=this.course.units.find(u=>u.id===id);if(!unit)throw new Error('Unit tidak ditemukan.');
    if(!unit.objectiveIds.length)throw new Error('Materi tidak ditemukan.');
    const progress=this.progress(),saved=progress.position?.objectiveId;
    const selected=saved&&unit.objectiveIds.includes(saved)?saved:unit.objectiveIds.find(key=>!progress.objectives[key].completed)??unit.objectiveIds[0];
    const {title,pattern,explanation,examples,teaching}=this.objective(selected);
    const meaningExample=teaching?.version===2&&teaching.meaningPage&&'example' in teaching.meaningPage?teaching.meaningPage.example:undefined;
    return {unit,current:{id:selected,title,pattern,explanation,example:meaningExample??examples[0]??null,completed:progress.objectives[selected].completed,read:progress.objectives[selected].read}};
  }
  constructor(private db:Database.Database,private course:LearnCourse,private language:LearnLanguage='id',private alternate?:Localized<LearnCourse>){migrateDatabase(db);}
  private objective(id:string){const item=this.course.objectives.find(o=>o.id===id);if(!item)throw new Error('Materi tidak ditemukan.');return item;}
  private position(value:LearnPosition){this.db.prepare('INSERT OR REPLACE INTO learn_position VALUES(?,?)').run(this.course.courseId,JSON.stringify(value));}
  private sessions(contextId:string){return this.db.prepare('SELECT * FROM learn_sessions WHERE courseId=? AND contextId=? ORDER BY rowid DESC').all(this.course.courseId,contextId) as Session[];}
  private session(id:string){
    const session=this.db.prepare('SELECT * FROM learn_sessions WHERE id=? AND courseId=?').get(id,this.course.courseId) as Session|undefined;
    if(!session)throw new Error('Sesi tidak ditemukan.');
    return session;
  }
  private answers(sessionId:string){return this.db.prepare('SELECT * FROM learn_answers WHERE sessionId=? ORDER BY rowid').all(sessionId) as Answer[];}
  private score(session:Session){const answers=this.answers(session.id);return Math.round(100*answers.filter(a=>a.correct).length/parseKeys(session).length);}
  private scores(contextId:string):LearnScore{const sessions=this.sessions(contextId).filter(s=>s.completedAt);return {latest:sessions.length?this.score(sessions[0]):null,best:sessions.length?Math.max(...sessions.map(s=>this.score(s))):null};}
  private syncCompletion(id:string){
    const row=this.db.prepare('SELECT readAt FROM learn_objectives WHERE courseId=? AND objectiveId=?').get(this.course.courseId,id) as {readAt:string}|undefined;
    if(row?.readAt&&this.sessions(id).some(s=>s.completedAt))this.db.prepare('UPDATE learn_objectives SET completedAt=COALESCE(completedAt,?) WHERE courseId=? AND objectiveId=?').run(new Date().toISOString(),this.course.courseId,id);
  }
  private unitReviewSummary(unitId:string){const found=this.course.unitReviews?.find(r=>r.unitId===unitId);return found?{id:found.id,unitId:found.unitId,title:found.title,questionCount:found.questions.length}:undefined;}
  private objectiveTitles(language:LearnLanguage){const source=this.language===language?this.course:this.alternate?.language===language?this.alternate.resource:this.course;return new Map(source.objectives.map(o=>[o.id,o.title]));}
  progress():LearnProgress{
    const rows=this.db.prepare('SELECT * FROM learn_objectives WHERE courseId=?').all(this.course.courseId) as {objectiveId:string;readAt:string|null;completedAt:string|null}[];
    const objectives=Object.fromEntries(this.course.objectives.map(o=>{const row=rows.find(r=>r.objectiveId===o.id);return [o.id,{read:!!row?.readAt,completed:!!row?.completedAt,...this.scores(o.id)}];}));
    const reviews=Object.fromEntries(this.course.reviews.map(r=>[r.id,{completed:this.sessions(r.id).some(s=>s.completedAt),...this.scores(r.id)}]));
    const unitReviews=this.course.unitReviews?.length?Object.fromEntries(this.course.unitReviews.map(r=>[r.id,{completed:this.sessions(r.id).some(s=>s.completedAt),...this.scores(r.id)}])):undefined;
    const units=Object.fromEntries(this.course.units.map(u=>[u.id,{completed:u.objectiveIds.filter(id=>objectives[id].completed).length,total:u.objectiveIds.length}]));
    const completed=Object.values(objectives).filter(o=>o.completed).length;
    const position=this.db.prepare('SELECT position FROM learn_position WHERE courseId=?').get(this.course.courseId) as {position:string}|undefined;
    return {courseId:this.course.courseId,objectives,units,reviews,...(unitReviews?{unitReviews}:{}),completed,total:this.course.objectives.length,complete:completed===this.course.objectives.length&&Object.values(reviews).every(r=>r.completed),position:position?JSON.parse(position.position):null};
  }
  catalog(courses:LearnCourseId[]=[this.course.courseId]):LearnCatalog{const unitReviews=this.course.unitReviews?.map(r=>({id:r.id,unitId:r.unitId,title:r.title,questionCount:r.questions.length}));return {courseId:this.course.courseId,version:this.course.version,source:this.course.source,editorial:this.course.editorial,levels:([{id:'N5',available:courses.includes('jlpt-n5')},{id:'N4',available:courses.includes('jlpt-n4')},{id:'N3',available:courses.includes('jlpt-n3')},{id:'N2',available:false},{id:'N1',available:false}]),units:this.course.units,reviews:this.course.reviews,...(unitReviews?.length?{unitReviews}:{}),progress:this.progress()};}
  unit(id:string):LearnUnitDetail{const unit=this.course.units.find(u=>u.id===id);if(!unit)throw new Error('Unit tidak ditemukan.');const saved=this.progress().position;this.position(saved?.objectiveId&&unit.objectiveIds.includes(saved.objectiveId)?{unitId:id,objectiveId:saved.objectiveId}:{unitId:id});const unitReview=this.unitReviewSummary(unit.id);const shunkan=this.course.shunkan?.[unit.id];const scenario=this.course.scenarios?.[unit.id];return {unit,objectives:unit.objectiveIds.map(id=>{const {title,pattern,track,prerequisite}=this.objective(id);return {id,title,pattern,track,prerequisite};}),vocabulary:this.course.vocabulary.filter(w=>w.unitId===id),kanji:this.course.kanji.filter(k=>k.unitId===id),...(unitReview?{unitReview}:{}),...(shunkan?{shunkan}:{}),...(scenario?{scenario}:{})};}
  previewLesson(id:string):LearnLesson{const {questions,...item}=this.objective(id);const index=this.course.objectives.findIndex(o=>o.id===id);const unit=this.course.units.find(u=>u.id===item.unitId);const unitReview=unit&&unit.objectiveIds.at(-1)===id?this.unitReviewSummary(unit.id):undefined;return {...item,questionCount:questions.length,previousId:this.course.objectives[index-1]?.id??null,nextId:this.course.objectives[index+1]?.id??null,...(unitReview?{unitReview}:{})};}
  lesson(id:string):LearnLesson{const lesson=this.previewLesson(id);this.position({unitId:lesson.unitId,objectiveId:id});return lesson;}
  markRead(id:string):LearnProgress{this.objective(id);this.db.transaction(()=>{this.db.prepare('INSERT INTO learn_objectives(courseId,objectiveId,readAt) VALUES(?,?,?) ON CONFLICT(courseId,objectiveId) DO UPDATE SET readAt=COALESCE(readAt,excluded.readAt)').run(this.course.courseId,id,new Date().toISOString());this.syncCompletion(id);})();return this.progress();}
  practice(sessionId:string,language=this.language):LearnPractice{
    const session=this.session(sessionId),stored=parseSnapshot(session);
    const original=this.language==='id'?this.course:this.alternate?.resource;
    const snapshot=Array.isArray(stored)?{
      language:'id' as const,
      title:(original&&practiceTitle(original,session.contextId))??session.contextId,
      questions:stored,
    }:stored;
    const text=practiceText(snapshot,language,this.answers(session.id),this.objectiveTitles(language));
    if(language==='en'&&text.language==='id'){
      const english=this.language==='en'?this.course:this.alternate?.resource;
      const prompts=english?.englishPracticePrompts;
      if(prompts)text.questions=text.questions.map(question=>{
        const prompt=prompts[createHash('sha256').update(question.prompt).digest('hex')];
        return prompt?{...question,prompt,promptLanguage:'en',hideFurigana:question.hideFurigana??isReadingPracticePrompt(question.prompt)}:question;
      });
    }
    const completed=!!session.completedAt;
    const retryLanguage=completed&&text.language!==language&&this.language===language&&practiceContent(this.course,session.contextId)?language:undefined;
    return {id:session.id,contextId:session.contextId,...text,completed,score:completed?this.score(session):null,...(retryLanguage?{retryLanguage}:{})};
  }
  startPractice(contextId:string,fresh=false,language=this.language):LearnPractice{
    const objective=this.course.objectives.find(o=>o.id===contextId);
    const unitReview=this.course.unitReviews?.find(r=>r.id===contextId);
    if(!objective&&!unitReview&&!this.course.reviews.some(review=>review.id===contextId))throw new Error('Latihan tidak ditemukan.');
    const position=objective?{unitId:objective.unitId,objectiveId:objective.id}:unitReview?{unitId:unitReview.unitId,reviewId:unitReview.id}:{reviewId:contextId};
    const prior=this.sessions(contextId)[0];
    if(prior&&!fresh){
      this.position(position);
      return this.practice(prior.id,language);
    }
    const content=practiceContent(this.course,contextId);
    if(!content)throw new Error('Latihan tidak ditemukan.');
    const translation=this.alternate&&practiceContent(this.alternate.resource,contextId);
    const snapshot=makePracticeSnapshot({...content,language:this.language},translation&&this.alternate?{...translation,language:this.alternate.language}:undefined,{shuffleQuestions:Boolean(unitReview)});
    const id=randomUUID();
    this.db.transaction(()=>{
      this.db.prepare('INSERT INTO learn_sessions(id,courseId,contextId,contentVersion,questions,createdAt) VALUES(?,?,?,?,?,?)').run(id,this.course.courseId,contextId,this.course.version,JSON.stringify(snapshot),new Date().toISOString());
      this.position(position);
    })();
    return this.practice(id,language);
  }
  answer(input:LearnAnswerInput,language=this.language):{practice:LearnPractice;progress:LearnProgress}{
    if(!input||[input.sessionId,input.questionId,input.submissionId].some(v=>typeof v!=='string'||!v||v.length>150))throw new Error('Jawaban tidak valid.');
    if(input.courseId!==undefined&&input.courseId!==this.course.courseId)throw new Error('Sesi tidak ditemukan.');
    return this.db.transaction(()=>{
      const session=this.session(input.sessionId);
      const keys=parseKeys(session),key=keys.find(q=>q.id===input.questionId);
      if(!key)throw new Error('Pilihan tidak tersedia dalam sesi ini.');
      const kind=key.kind??'mcq';
      let optionId='';
      let correct=false;
      let response:string|null=null;
      if(kind==='star-order'){
        const ordered=input.orderedOptionIds;
        if(!Array.isArray(ordered)||ordered.length!==4)throw new Error('Susunan pilihan tidak valid.');
        const graded=gradeStarOrder(key,ordered,language);
        optionId=graded.starOptionId;
        correct=graded.correct;
        response=JSON.stringify({order:ordered});
      }else if(kind==='production'){
        const inputs=input.inputs;
        if(!Array.isArray(inputs)||!inputs.length||inputs.some(v=>typeof v!=='string'||v.length>300))throw new Error('Jawaban tidak valid.');
        const graded=gradeProduction(key,inputs);
        optionId='';
        correct=graded.correct;
        response=JSON.stringify({inputs});
      }else{
        if(typeof input.optionId!=='string'||!input.optionId||input.optionId.length>150||!key.options.some(o=>o.id===input.optionId))throw new Error('Pilihan tidak tersedia dalam sesi ini.');
        optionId=input.optionId;
        correct=key.correctOptionId===optionId;
      }
      const prior=this.db.prepare('SELECT * FROM learn_answers WHERE submissionId=?').get(input.submissionId) as Answer|undefined;
      if(prior){if(prior.sessionId!==input.sessionId||prior.questionId!==input.questionId||prior.optionId!==optionId||(prior.response??null)!==response)throw new Error('Identitas jawaban sudah digunakan.');return {practice:this.practice(session.id,language),progress:this.progress()};}
      if(session.completedAt||this.answers(session.id).some(a=>a.questionId===key.id))throw new Error('Jawaban sudah disimpan. Mulai ulang untuk mencoba lagi.');
      this.db.prepare('INSERT INTO learn_answers(submissionId,sessionId,questionId,optionId,correct,createdAt,response) VALUES(?,?,?,?,?,?,?)').run(input.submissionId,session.id,key.id,optionId,Number(correct),new Date().toISOString(),response);
      if(this.answers(session.id).length===keys.length){this.db.prepare('UPDATE learn_sessions SET completedAt=? WHERE id=?').run(new Date().toISOString(),session.id);if(this.course.objectives.some(o=>o.id===session.contextId))this.syncCompletion(session.contextId);}
      return {practice:this.practice(session.id,language),progress:this.progress()};
    })();
  }
}
