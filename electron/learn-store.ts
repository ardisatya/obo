import type Database from 'better-sqlite3';
import { randomUUID, randomInt } from 'node:crypto';
import type { LearnCatalog, LearnCourse, LearnFeedback, LearnLesson, LearnPosition, LearnPractice, LearnProgress, LearnQuestionKey, LearnScore, LearnUnitDetail } from '../src/learn-shared';
import {migrateDatabase} from './migrations';

type Session={id:string;courseId:string;contextId:string;questions:string;completedAt:string|null};
type Answer={submissionId:string;sessionId:string;questionId:string;optionId:string;correct:number};
const parseKeys=(session:Session):LearnQuestionKey[]=>JSON.parse(session.questions);
/** Lessons have their own identities and history. They never create EPUB or FSRS records. */
export class LearnStore {
  /** Browsing an index must not replace the durable lesson/review resume position. */
  previewUnit(id:string):import('../src/learn-shared').LearnUnitPreview {
    const unit=this.course.units.find(u=>u.id===id);if(!unit)throw new Error('Unit tidak ditemukan.');
    const progress=this.progress(),saved=progress.position?.objectiveId;
    const selected=saved&&unit.objectiveIds.includes(saved)?saved:unit.objectiveIds.find(key=>!progress.objectives[key].completed)??unit.objectiveIds[0];
    const {title,pattern,explanation,examples}=this.objective(selected);
    return {unit,current:{id:selected,title,pattern,explanation,example:examples[0]??null,completed:progress.objectives[selected].completed,read:progress.objectives[selected].read}};
  }
  constructor(private db:Database.Database,private course:LearnCourse){migrateDatabase(db);}
  private objective(id:string){const item=this.course.objectives.find(o=>o.id===id);if(!item)throw new Error('Materi tidak ditemukan.');return item;}
  private position(value:LearnPosition){this.db.prepare('INSERT OR REPLACE INTO learn_position VALUES(?,?)').run(this.course.courseId,JSON.stringify(value));}
  private sessions(contextId:string){return this.db.prepare('SELECT * FROM learn_sessions WHERE courseId=? AND contextId=? ORDER BY rowid DESC').all(this.course.courseId,contextId) as Session[];}
  private answers(sessionId:string){return this.db.prepare('SELECT * FROM learn_answers WHERE sessionId=? ORDER BY rowid').all(sessionId) as Answer[];}
  private score(session:Session){const answers=this.answers(session.id);return Math.round(100*answers.filter(a=>a.correct).length/parseKeys(session).length);}
  private scores(contextId:string):LearnScore{const sessions=this.sessions(contextId).filter(s=>s.completedAt);return {latest:sessions.length?this.score(sessions[0]):null,best:sessions.length?Math.max(...sessions.map(s=>this.score(s))):null};}
  private syncCompletion(id:string){
    const row=this.db.prepare('SELECT readAt FROM learn_objectives WHERE courseId=? AND objectiveId=?').get(this.course.courseId,id) as {readAt:string}|undefined;
    if(row?.readAt&&this.sessions(id).some(s=>s.completedAt))this.db.prepare('UPDATE learn_objectives SET completedAt=COALESCE(completedAt,?) WHERE courseId=? AND objectiveId=?').run(new Date().toISOString(),this.course.courseId,id);
  }
  progress():LearnProgress{
    const rows=this.db.prepare('SELECT * FROM learn_objectives WHERE courseId=?').all(this.course.courseId) as {objectiveId:string;readAt:string|null;completedAt:string|null}[];
    const objectives=Object.fromEntries(this.course.objectives.map(o=>{const row=rows.find(r=>r.objectiveId===o.id);return [o.id,{read:!!row?.readAt,completed:!!row?.completedAt,...this.scores(o.id)}];}));
    const reviews=Object.fromEntries(this.course.reviews.map(r=>[r.id,{completed:this.sessions(r.id).some(s=>s.completedAt),...this.scores(r.id)}]));
    const units=Object.fromEntries(this.course.units.map(u=>[u.id,{completed:u.objectiveIds.filter(id=>objectives[id].completed).length,total:u.objectiveIds.length}]));
    const completed=Object.values(objectives).filter(o=>o.completed).length;
    const position=this.db.prepare('SELECT position FROM learn_position WHERE courseId=?').get(this.course.courseId) as {position:string}|undefined;
    return {courseId:this.course.courseId,objectives,units,reviews,completed,total:this.course.objectives.length,complete:completed===this.course.objectives.length&&Object.values(reviews).every(r=>r.completed),position:position?JSON.parse(position.position):null};
  }
  catalog():LearnCatalog{return {courseId:this.course.courseId,version:this.course.version,source:this.course.source,editorial:this.course.editorial,levels:([{id:'N5',available:true},{id:'N4',available:false},{id:'N3',available:false},{id:'N2',available:false},{id:'N1',available:false}]),units:this.course.units,reviews:this.course.reviews,progress:this.progress()};}
  unit(id:string):LearnUnitDetail{const unit=this.course.units.find(u=>u.id===id);if(!unit)throw new Error('Unit tidak ditemukan.');const saved=this.progress().position;this.position(saved?.objectiveId&&unit.objectiveIds.includes(saved.objectiveId)?{unitId:id,objectiveId:saved.objectiveId}:{unitId:id});return {unit,objectives:unit.objectiveIds.map(id=>{const {title,pattern,track,prerequisite}=this.objective(id);return {id,title,pattern,track,prerequisite};}),vocabulary:this.course.vocabulary.filter(w=>w.unitId===id),kanji:this.course.kanji.filter(k=>k.unitId===id)};}
  previewLesson(id:string):LearnLesson{const {questions,...item}=this.objective(id);const index=this.course.objectives.findIndex(o=>o.id===id);return {...item,questionCount:questions.length,previousId:this.course.objectives[index-1]?.id??null,nextId:this.course.objectives[index+1]?.id??null};}
  lesson(id:string):LearnLesson{const lesson=this.previewLesson(id);this.position({unitId:lesson.unitId,objectiveId:id});return lesson;}
  markRead(id:string):LearnProgress{this.objective(id);this.db.transaction(()=>{this.db.prepare('INSERT INTO learn_objectives(courseId,objectiveId,readAt) VALUES(?,?,?) ON CONFLICT(courseId,objectiveId) DO UPDATE SET readAt=COALESCE(readAt,excluded.readAt)').run(this.course.courseId,id,new Date().toISOString());this.syncCompletion(id);})();return this.progress();}
  private practice(session:Session):LearnPractice{
    const keys=parseKeys(session),answers=this.answers(session.id);
    const feedback:LearnFeedback[]=answers.map(a=>{const key=keys.find(q=>q.id===a.questionId)!;return {questionId:a.questionId,optionId:a.optionId,correct:!!a.correct,correctOptionId:key.correctOptionId,explanation:key.optionFeedback?.[a.optionId]??key.explanation};});
    return {id:session.id,contextId:session.contextId,title:this.course.objectives.find(o=>o.id===session.contextId)?.title??this.course.reviews.find(r=>r.id===session.contextId)!.title,questions:keys.map(({id,prompt,stem,options,skill})=>({id,prompt,stem,options:options.map(({id,text})=>({id,text})),...(skill?{skill}:{})})),answers:feedback,completed:!!session.completedAt,score:session.completedAt?this.score(session):null};
  }
  startPractice(contextId:string,fresh=false):LearnPractice{
    const objective=this.course.objectives.find(o=>o.id===contextId),review=this.course.reviews.find(r=>r.id===contextId);
    if(!objective&&!review)throw new Error('Latihan tidak ditemukan.');
    this.position(objective?{unitId:objective.unitId,objectiveId:objective.id}:{reviewId:contextId});
    const prior=this.sessions(contextId)[0];if(prior&&!fresh)return this.practice(prior);
    const all=this.course.objectives.flatMap(o=>o.questions);
    const keys=structuredClone(objective?objective.questions:review!.questionIds.map(id=>all.find(q=>q.id===id)!));
    for(const key of keys){for(let i=key.options.length-1;i>0;i--){const j=randomInt(i+1);[key.options[i],key.options[j]]=[key.options[j],key.options[i]];}}
    const id=randomUUID();this.db.prepare('INSERT INTO learn_sessions(id,courseId,contextId,contentVersion,questions,createdAt) VALUES(?,?,?,?,?,?)').run(id,this.course.courseId,contextId,this.course.version,JSON.stringify(keys),new Date().toISOString());
    return this.practice(this.db.prepare('SELECT * FROM learn_sessions WHERE id=?').get(id) as Session);
  }
  answer(input:{sessionId:string;questionId:string;optionId:string;submissionId:string}):{practice:LearnPractice;progress:LearnProgress}{
    if(!input||Object.values(input).some(v=>typeof v!=='string'||!v||v.length>150))throw new Error('Jawaban tidak valid.');
    return this.db.transaction(()=>{
      const session=this.db.prepare('SELECT * FROM learn_sessions WHERE id=? AND courseId=?').get(input.sessionId,this.course.courseId) as Session|undefined;
      if(!session)throw new Error('Sesi tidak ditemukan.');
      const prior=this.db.prepare('SELECT * FROM learn_answers WHERE submissionId=?').get(input.submissionId) as Answer|undefined;
      if(prior){if(prior.sessionId!==input.sessionId||prior.questionId!==input.questionId||prior.optionId!==input.optionId)throw new Error('Identitas jawaban sudah digunakan.');return {practice:this.practice(session),progress:this.progress()};}
      const keys=parseKeys(session),key=keys.find(q=>q.id===input.questionId);
      if(!key||!key.options.some(o=>o.id===input.optionId))throw new Error('Pilihan tidak tersedia dalam sesi ini.');
      if(session.completedAt||this.answers(session.id).some(a=>a.questionId===key.id))throw new Error('Jawaban sudah disimpan. Mulai ulang untuk mencoba lagi.');
      this.db.prepare('INSERT INTO learn_answers VALUES(?,?,?,?,?,?)').run(input.submissionId,session.id,key.id,input.optionId,Number(key.correctOptionId===input.optionId),new Date().toISOString());
      if(this.answers(session.id).length===keys.length){this.db.prepare('UPDATE learn_sessions SET completedAt=? WHERE id=?').run(new Date().toISOString(),session.id);if(this.course.objectives.some(o=>o.id===session.contextId))this.syncCompletion(session.contextId);}
      return {practice:this.practice(this.db.prepare('SELECT * FROM learn_sessions WHERE id=?').get(session.id) as Session),progress:this.progress()};
    })();
  }
}
