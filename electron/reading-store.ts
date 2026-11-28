import type Database from 'better-sqlite3';
import {randomInt,randomUUID} from 'node:crypto';
import type {LearnLanguage} from '../src/learn-shared';
import type {
 ReadingAnswerInput,
 ReadingBlock,
 ReadingCatalog,
 ReadingExamSubmitInput,
 ReadingFeedback,
 ReadingMode,
 ReadingPassageAuthored,
 ReadingPassageProgress,
 ReadingQuestionKey,
 ReadingQuestionPublic,
 ReadingResource,
 ReadingSession,
} from '../src/reading-shared';

type LocalizedPassage=Omit<ReadingPassageAuthored,'id'|'courseId'>;
type Snapshot={
 language:LearnLanguage;
 passage:LocalizedPassage;
 translation?:{language:LearnLanguage;passage:LocalizedPassage};
};
type SessionRow={
 id:string;
 courseId:string;
 passageId:string;
 mode:ReadingMode;
 contentVersion:string;
 snapshot:string;
 createdAt:string;
 completedAt:string|null;
};
type AnswerRow={
 submissionId:string;
 sessionId:string;
 questionId:string;
 optionId:string;
 correct:number;
 createdAt:string;
};

function shuffle<T>(items:T[]):T[]{
 const copy=[...items];
 for(let i=copy.length-1;i>0;i--){
  const j=randomInt(i+1);
  [copy[i],copy[j]]=[copy[j],copy[i]];
 }
 return copy;
}

function stripPassageData(passage:ReadingPassageAuthored):LocalizedPassage{
 const {id:_id,courseId:_courseId,...rest}=passage;
 return rest;
}

function shuffleQuestions(primary:ReadingQuestionKey[],alternate?:ReadingQuestionKey[]):{primary:ReadingQuestionKey[];alternate?:ReadingQuestionKey[]}{
 const nextPrimary=primary.map(question=>({...question,options:shuffle(question.options)}));
 if(!alternate)return {primary:nextPrimary};
 const altMap=new Map(alternate.map(question=>[question.id,question]));
 const nextAlternate=nextPrimary.map(question=>{
  const translated=altMap.get(question.id);
  if(!translated)return question;
  const order=question.options.map(option=>option.id);
  const byId=new Map(translated.options.map(option=>[option.id,option]));
  const ordered=order.map(id=>byId.get(id)).filter((option):option is NonNullable<typeof option>=>Boolean(option));
  return {...translated,options:ordered.length===translated.options.length?ordered:translated.options};
 });
 return {primary:nextPrimary,alternate:nextAlternate};
}

function stripBlockTranslations(blocks:ReadingBlock[]):ReadingBlock[]{
 return blocks.map(block=>{
  if(block.type==='paragraph'){
   const {translation:_t,...rest}=block;
   return rest;
  }
  if(block.type==='table'){
   return {
    ...block,
    rows:block.rows.map(({translation:_t,...row})=>row),
   };
  }
  return {
   ...block,
   items:block.items.map(({translation:_t,...item})=>item),
  };
 });
}

function toPublicQuestion(question:ReadingQuestionKey,allowPromptTranslation:boolean):ReadingQuestionPublic{
 return {
  id:question.id,
  skill:question.skill,
  prompt:question.prompt,
  ...(allowPromptTranslation&&question.promptTranslation?{promptTranslation:question.promptTranslation}:{}),
  ...(question.stem!==undefined?{stem:question.stem}:{}),
  options:question.options,
  ...(question.underlineSpanIds?.length?{underlineSpanIds:question.underlineSpanIds}:{}),
 };
}

function toFeedback(question:ReadingQuestionKey,answer:AnswerRow):ReadingFeedback{
 return {
  questionId:answer.questionId,
  optionId:answer.optionId,
  correct:Boolean(answer.correct),
  correctOptionId:question.correctOptionId,
  explanation:question.optionFeedback?.[answer.optionId]||question.explanation,
  evidenceSpanIds:question.evidenceSpanIds,
 };
}

export class ReadingStore{
 constructor(
  private db:Database.Database,
  private resource:ReadingResource,
  private language:LearnLanguage='id',
  private alternate?:{language:LearnLanguage;resource:ReadingResource},
 ){}

 private answers(sessionId:string):AnswerRow[]{
  return this.db.prepare('SELECT * FROM reading_answers WHERE sessionId=? ORDER BY rowid').all(sessionId) as AnswerRow[];
 }

 private sessionRow(sessionId:string):SessionRow{
  const row=this.db.prepare('SELECT * FROM reading_sessions WHERE id=? AND courseId=?').get(sessionId,this.resource.courseId) as SessionRow|undefined;
  if(!row)throw Error('Sesi membaca tidak ditemukan.');
  return row;
 }

 private localizedPassage(snapshot:Snapshot,language:LearnLanguage):LocalizedPassage{
  if(snapshot.translation&&snapshot.translation.language===language)return snapshot.translation.passage;
  return snapshot.passage;
 }

 private currentLocalizedPassage(passageId:string,language:LearnLanguage):ReadingPassageAuthored|undefined{
  const target=this.alternate&&this.alternate.language===language?this.alternate.resource:this.resource;
  return target.passages.find(p=>p.id===passageId)??this.resource.passages.find(p=>p.id===passageId);
 }

 private refreshStalePresentation(localized:LocalizedPassage,row:SessionRow,language:LearnLanguage):LocalizedPassage{
  if(row.contentVersion===this.resource.version)return localized;
  const latest=this.currentLocalizedPassage(row.passageId,language);
  if(!latest)return localized;
  const latestQMap=new Map(latest.questions.map(q=>[q.id,q]));
  return {
   ...localized,
   title:latest.title,
   subtitle:latest.subtitle,
   unitRange:latest.unitRange,
   documentHeader:latest.documentHeader,
   blocks:latest.blocks,
   glossary:latest.glossary,
   grammarLinks:latest.grammarLinks,
   questions:localized.questions.map(q=>{
    const fresh=latestQMap.get(q.id);
    if(!fresh)return q;
    const freshOptMap=new Map(fresh.options.map(o=>[o.id,o.text]));
    return {
     ...q,
     prompt:fresh.prompt,
     promptTranslation:fresh.promptTranslation,
     underlineSpanIds:fresh.underlineSpanIds,
     evidenceSpanIds:fresh.evidenceSpanIds,
     explanation:fresh.explanation,
     optionFeedback:fresh.optionFeedback,
     options:q.options.map(o=>({id:o.id,text:freshOptMap.get(o.id)??o.text})),
    };
   }),
  };
 }

 private projectSession(row:SessionRow,language=this.language):ReadingSession{
  const snapshot=JSON.parse(row.snapshot) as Snapshot;
  const localized=this.refreshStalePresentation(this.localizedPassage(snapshot,language),row,language);
  const saved=this.answers(row.id);
  const completed=Boolean(row.completedAt);
  const questionMap=new Map(localized.questions.map(question=>[question.id,question]));
  const revealAnswers=row.mode==='practice'||completed;
  const answers=revealAnswers
   ?saved.map(answer=>{
    const question=questionMap.get(answer.questionId);
    return question?toFeedback(question,answer):null;
   }).filter((item):item is ReadingFeedback=>Boolean(item))
   :[];
  const score=completed&&localized.questions.length
   ?Math.round(100*saved.filter(answer=>answer.correct).length/localized.questions.length)
   :null;
  return {
   id:row.id,
   courseId:this.resource.courseId,
   passageId:row.passageId,
   mode:row.mode,
   genre:localized.genre,
   format:localized.format,
   unitRange:localized.unitRange,
   title:localized.title,
   subtitle:localized.subtitle,
   estimatedMinutes:localized.estimatedMinutes,
   ...(localized.documentHeader?{documentHeader:localized.documentHeader}:{}),
   blocks:completed?localized.blocks:stripBlockTranslations(localized.blocks),
   glossary:row.mode==='exam'&&!completed?[]:localized.glossary,
   grammarLinks:completed?localized.grammarLinks:[],
   questions:localized.questions.map(question=>toPublicQuestion(question,this.resource.courseId==='jlpt-n5'&&(row.mode==='practice'||completed))),
   answers,
   completed,
   score,
  };
 }

 catalog():ReadingCatalog{
  const rows=this.db.prepare('SELECT * FROM reading_sessions WHERE courseId=? ORDER BY rowid DESC').all(this.resource.courseId) as SessionRow[];
  const byPassage=new Map<string,SessionRow[]>();
  for(const row of rows){
   const list=byPassage.get(row.passageId)??[];
   list.push(row);
   byPassage.set(row.passageId,list);
  }
  const passages=this.resource.passages.map(passage=>{
   const history=byPassage.get(passage.id)??[];
   let attempts=0,latestScore:number|null=null,bestPracticeScore:number|null=null,bestExamScore:number|null=null;
   let activePracticeSessionId:string|null=null,activeExamSessionId:string|null=null;
   for(const row of history){
    if(!row.completedAt){
     const isStaleEmpty=row.contentVersion!==this.resource.version&&this.answers(row.id).length===0;
     if(!isStaleEmpty){
      if(row.mode==='practice'&&!activePracticeSessionId)activePracticeSessionId=row.id;
      if(row.mode==='exam'&&!activeExamSessionId)activeExamSessionId=row.id;
     }
     continue;
    }
    const snapshot=JSON.parse(row.snapshot) as Snapshot;
    const total=snapshot.passage.questions.length||1;
    const saved=this.answers(row.id);
    const score=Math.round(100*saved.filter(answer=>answer.correct).length/total);
    attempts++;
    if(latestScore===null)latestScore=score;
    if(row.mode==='practice')bestPracticeScore=bestPracticeScore===null?score:Math.max(bestPracticeScore,score);
    if(row.mode==='exam')bestExamScore=bestExamScore===null?score:Math.max(bestExamScore,score);
   }
   const progress:ReadingPassageProgress={
    completed:attempts>0,
    attempts,
    latestScore,
    bestPracticeScore,
    bestExamScore,
    activePracticeSessionId,
    activeExamSessionId,
   };
   return {
    id:passage.id,
    courseId:this.resource.courseId,
    genre:passage.genre,
    format:passage.format,
    unitRange:passage.unitRange,
    title:passage.title,
    subtitle:passage.subtitle,
    estimatedMinutes:passage.estimatedMinutes,
    questionCount:passage.questions.length,
    progress,
   };
  });
  return {
   courseId:this.resource.courseId,
   completed:passages.filter(passage=>passage.progress.completed).length,
   total:passages.length,
   passages,
  };
 }

 session(sessionId:string,language=this.language):ReadingSession{
  return this.projectSession(this.sessionRow(sessionId),language);
 }

 start(passageId:string,mode:ReadingMode,fresh=false,language=this.language):ReadingSession{
  if(!fresh){
   const prior=this.db.prepare('SELECT * FROM reading_sessions WHERE courseId=? AND passageId=? AND mode=? ORDER BY rowid DESC LIMIT 1').get(this.resource.courseId,passageId,mode) as SessionRow|undefined;
   if(prior&&!prior.completedAt){
    const isStaleEmpty=prior.contentVersion!==this.resource.version&&this.answers(prior.id).length===0;
    if(!isStaleEmpty)return this.projectSession(prior,language);
   }
  }
  const primary=this.resource.passages.find(passage=>passage.id===passageId);
  if(!primary)throw Error('Bacaan tidak ditemukan.');
  const alternate=this.alternate?.resource.passages.find(passage=>passage.id===passageId);
  const shuffled=shuffleQuestions(primary.questions,alternate?.questions);
  const snapshot:Snapshot={
   language:this.language,
   passage:{...stripPassageData(primary),questions:shuffled.primary},
   ...(alternate&&this.alternate&&shuffled.alternate?{
    translation:{
     language:this.alternate.language,
     passage:{...stripPassageData(alternate),questions:shuffled.alternate},
    },
   }:{}),
  };
  const id=randomUUID(),now=new Date().toISOString();
  this.db.prepare('INSERT INTO reading_sessions(id,courseId,passageId,mode,contentVersion,snapshot,createdAt,completedAt) VALUES(?,?,?,?,?,?,?,NULL)').run(
   id,
   this.resource.courseId,
   passageId,
   mode,
   this.resource.version,
   JSON.stringify(snapshot),
   now,
  );
  return this.session(id,language);
 }

 answer(input:ReadingAnswerInput,language=this.language):ReadingSession{
  if(input.courseId!==undefined&&input.courseId!==this.resource.courseId)throw Error('Sesi membaca tidak ditemukan.');
  return this.db.transaction(()=>{
   const row=this.sessionRow(input.sessionId);
   if(row.mode!=='practice')throw Error('Mode ujian harus dikumpulkan sekaligus.');
   const snapshot=JSON.parse(row.snapshot) as Snapshot;
   const prior=this.db.prepare('SELECT * FROM reading_answers WHERE submissionId=?').get(input.submissionId) as AnswerRow|undefined;
   if(prior){
    if(prior.sessionId!==row.id||prior.questionId!==input.questionId||prior.optionId!==input.optionId)throw Error('Identitas jawaban sudah digunakan.');
    return this.projectSession(row,language);
   }
   const question=snapshot.passage.questions.find(item=>item.id===input.questionId);
   if(!question||!question.options.some(option=>option.id===input.optionId))throw Error('Pilihan tidak tersedia dalam sesi ini.');
   const existing=this.answers(row.id);
   if(row.completedAt||existing.some(answer=>answer.questionId===input.questionId))throw Error('Jawaban sudah disimpan. Mulai ulang untuk mencoba lagi.');
   const now=new Date().toISOString();
   this.db.prepare('INSERT INTO reading_answers(submissionId,sessionId,questionId,optionId,correct,createdAt) VALUES(?,?,?,?,?,?)').run(
    input.submissionId,
    row.id,
    input.questionId,
    input.optionId,
    Number(question.correctOptionId===input.optionId),
    now,
   );
   if(existing.length+1===snapshot.passage.questions.length){
    this.db.prepare('UPDATE reading_sessions SET completedAt=? WHERE id=?').run(now,row.id);
   }
   return this.session(row.id,language);
  })();
 }

 submitExam(input:ReadingExamSubmitInput,language=this.language):ReadingSession{
  if(input.courseId!==undefined&&input.courseId!==this.resource.courseId)throw Error('Sesi membaca tidak ditemukan.');
  return this.db.transaction(()=>{
   const row=this.sessionRow(input.sessionId);
   if(row.mode!=='exam')throw Error('Sesi ini bukan mode ujian.');
   const snapshot=JSON.parse(row.snapshot) as Snapshot;
   const questions=snapshot.passage.questions;
   if(input.answers.length!==questions.length)throw Error('Jawab semua soal sebelum mengumpulkan ujian.');
   const seenQuestions=new Set<string>(),seenSubmissions=new Set<string>();
   for(const item of input.answers){
    if(seenQuestions.has(item.questionId)||seenSubmissions.has(item.submissionId))throw Error('Daftar jawaban ujian tidak valid.');
    seenQuestions.add(item.questionId);
    seenSubmissions.add(item.submissionId);
   }
   if(row.completedAt){
    const saved=this.answers(row.id);
    const same=saved.length===input.answers.length&&input.answers.every(item=>saved.some(s=>s.submissionId===item.submissionId&&s.questionId===item.questionId&&s.optionId===item.optionId));
    if(same)return this.projectSession(row,language);
    throw Error('Sesi ujian ini sudah dikumpulkan.');
   }
   const now=new Date().toISOString();
   const insert=this.db.prepare('INSERT INTO reading_answers(submissionId,sessionId,questionId,optionId,correct,createdAt) VALUES(?,?,?,?,?,?)');
   for(const item of input.answers){
    const prior=this.db.prepare('SELECT * FROM reading_answers WHERE submissionId=?').get(item.submissionId) as AnswerRow|undefined;
    if(prior)throw Error('Identitas jawaban sudah digunakan.');
    const question=questions.find(q=>q.id===item.questionId);
    if(!question||!question.options.some(option=>option.id===item.optionId))throw Error('Pilihan tidak tersedia dalam sesi ini.');
    insert.run(item.submissionId,row.id,item.questionId,item.optionId,Number(question.correctOptionId===item.optionId),now);
   }
   this.db.prepare('UPDATE reading_sessions SET completedAt=? WHERE id=?').run(now,row.id);
   return this.session(row.id,language);
  })();
 }
}
