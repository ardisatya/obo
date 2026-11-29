import type Database from 'better-sqlite3';
import {randomInt,randomUUID} from 'node:crypto';
import type {LearnLanguage} from '../src/learn-shared';
import type {
 ListeningAnswerInput,
 ListeningCatalog,
 ListeningExamSubmitInput,
 ListeningFeedback,
 ListeningMode,
 ListeningOptionPublic,
 ListeningQuestionKey,
 ListeningQuestionPublic,
 ListeningResource,
 ListeningSession,
 ListeningSetAuthored,
 ListeningSetProgress,
 ListeningSpeakerRole,
 ListeningTurn,
} from '../src/listening-shared';

type LocalizedSet=Omit<ListeningSetAuthored,'id'|'courseId'>;
type Snapshot={
 language:LearnLanguage;
 set:LocalizedSet;
 translation?:{language:LearnLanguage;set:LocalizedSet};
};
type SessionRow={
 id:string;
 courseId:string;
 setId:string;
 mode:ListeningMode;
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

function stripSetMeta(set:ListeningSetAuthored):LocalizedSet{
 const {id:_id,courseId:_c,...rest}=set;
 return rest;
}

function shuffleQuestions(primary:ListeningQuestionKey[],alternate?:ListeningQuestionKey[]):{primary:ListeningQuestionKey[];alternate?:ListeningQuestionKey[]}{
 // Audio-only mondai (utterance & response) keep spoken choice order 1, 2, 3 aligned with the dialogue audio.
 const nextPrimary=primary.map(q=>q.audioOnlyOptions?q:{...q,options:shuffle(q.options)});
 if(!alternate)return {primary:nextPrimary};
 const altMap=new Map(alternate.map(q=>[q.id,q]));
 const nextAlternate=nextPrimary.map(q=>{
  const translated=altMap.get(q.id);
  if(!translated)return q;
  if(q.audioOnlyOptions)return translated;
  const order=q.options.map(o=>o.id);
  const byId=new Map(translated.options.map(o=>[o.id,o]));
  const ordered=order.map(id=>byId.get(id)).filter((o):o is NonNullable<typeof o>=>Boolean(o));
  return {...translated,options:ordered.length===translated.options.length?ordered:translated.options};
 });
 return {primary:nextPrimary,alternate:nextAlternate};
}

function projectTurns(turns:ListeningTurn[],revealText:boolean,revealTranslation:boolean):ListeningTurn[]{
 return turns.map(turn=>({
  id:turn.id,
  role:turn.role,
  section:turn.section,
  ...(turn.choiceOptionId?{choiceOptionId:turn.choiceOptionId}:{}),
  text:revealText?turn.text:'',
  ...(revealTranslation&&turn.translation?{translation:turn.translation}:{}),
  ...(turn.pauseAfterMs!==undefined?{pauseAfterMs:turn.pauseAfterMs}:{}),
 }));
}

function toPublicQuestion(
 question:ListeningQuestionKey,
 opts:{allowN5Translation:boolean;revealTranscriptText:boolean;revealTranslations:boolean;revealAudioOptionText:boolean},
):ListeningQuestionPublic{
 const options:ListeningOptionPublic[]=question.options.map(o=>({
  id:o.id,
  ...(!question.audioOnlyOptions||opts.revealAudioOptionText?{text:o.text}:{}),
  ...(o.audioTurnId?{audioTurnId:o.audioTurnId}:{}),
  ...(o.visualId?{visualId:o.visualId}:{}),
 }));
 return {
  id:question.id,
  mondai:question.mondai,
  prompt:question.prompt,
  ...(opts.allowN5Translation&&question.promptTranslation?{promptTranslation:question.promptTranslation}:{}),
  ...(question.situation?{
   situation:{
    place:question.situation.place,
    speakerRole:question.situation.speakerRole,
    listenerRole:question.situation.listenerRole,
    description:question.situation.description,
    ...(opts.allowN5Translation&&question.situation.descriptionTranslation?{descriptionTranslation:question.situation.descriptionTranslation}:{}),
    ...(question.situation.illustration?{illustration:question.situation.illustration}:{}),
   },
  }:{}),
  turns:projectTurns(question.turns,opts.revealTranscriptText,opts.revealTranslations),
  options,
  audioOnlyOptions:question.audioOnlyOptions,
 };
}

function toFeedback(question:ListeningQuestionKey,answer:AnswerRow):ListeningFeedback{
 return {
  questionId:answer.questionId,
  optionId:answer.optionId,
  correct:Boolean(answer.correct),
  correctOptionId:question.correctOptionId,
  explanation:question.optionFeedback?.[answer.optionId]||question.explanation,
  evidenceTurnIds:question.evidenceTurnIds,
  ...(question.audioOnlyOptions?{revealedOptionTexts:Object.fromEntries(question.options.map(o=>[o.id,o.text]))}:{}),
 };
}

export class ListeningStore{
 constructor(
  private db:Database.Database,
  private resource:ListeningResource,
  private language:LearnLanguage='id',
  private alternate?:{language:LearnLanguage;resource:ListeningResource},
 ){}

 private answers(sessionId:string):AnswerRow[]{
  return this.db.prepare('SELECT * FROM listening_answers WHERE sessionId=? ORDER BY rowid').all(sessionId) as AnswerRow[];
 }

 private sessionRow(sessionId:string):SessionRow{
  const row=this.db.prepare('SELECT * FROM listening_sessions WHERE id=? AND courseId=?').get(sessionId,this.resource.courseId) as SessionRow|undefined;
  if(!row)throw Error('Sesi mendengarkan tidak ditemukan.');
  return row;
 }

 private localizedSet(snapshot:Snapshot,language:LearnLanguage):LocalizedSet{
  if(snapshot.translation&&snapshot.translation.language===language)return snapshot.translation.set;
  return snapshot.set;
 }

 private currentLocalizedSet(setId:string,language:LearnLanguage):ListeningSetAuthored|undefined{
  const target=this.alternate&&this.alternate.language===language?this.alternate.resource:this.resource;
  return target.sets.find(s=>s.id===setId)??this.resource.sets.find(s=>s.id===setId);
 }

 private refreshStalePresentation(localized:LocalizedSet,row:SessionRow,language:LearnLanguage):LocalizedSet{
  if(row.contentVersion===this.resource.version)return localized;
  const latest=this.currentLocalizedSet(row.setId,language);
  if(!latest)return localized;
  const latestQMap=new Map(latest.questions.map(q=>[q.id,q]));
  return {
   ...localized,
   title:latest.title,
   subtitle:latest.subtitle,
   unitRange:latest.unitRange,
   glossary:latest.glossary,
   grammarLinks:latest.grammarLinks,
   questions:localized.questions.map(q=>{
    const fresh=latestQMap.get(q.id);
    if(!fresh)return q;
    const freshOptMap=new Map(fresh.options.map(o=>[o.id,o]));
    return {
     ...q,
     prompt:fresh.prompt,
     promptTranslation:fresh.promptTranslation,
     situation:fresh.situation,
     turns:fresh.turns,
     evidenceTurnIds:fresh.evidenceTurnIds,
     explanation:fresh.explanation,
     optionFeedback:fresh.optionFeedback,
     options:q.options.map(o=>freshOptMap.get(o.id)??o),
    };
   }),
  };
 }

 private projectSession(row:SessionRow,language=this.language):ListeningSession{
  const snapshot=JSON.parse(row.snapshot) as Snapshot;
  const localized=this.refreshStalePresentation(this.localizedSet(snapshot,language),row,language);
  const saved=this.answers(row.id);
  const completed=Boolean(row.completedAt);
  const savedIds=new Set(saved.map(a=>a.questionId));
  const questionMap=new Map(localized.questions.map(q=>[q.id,q]));
  const revealAnswers=row.mode==='practice'||completed;
  const answers=revealAnswers
   ?saved.map(answer=>{
    const q=questionMap.get(answer.questionId);
    return q?toFeedback(q,answer):null;
   }).filter((item):item is ListeningFeedback=>Boolean(item))
   :[];
  const score=completed&&localized.questions.length
   ?Math.round(100*saved.filter(a=>a.correct).length/localized.questions.length)
   :null;
  const allowN5Translation=this.resource.courseId==='jlpt-n5'&&(row.mode==='practice'||completed);
  return {
   id:row.id,
   courseId:this.resource.courseId,
   setId:row.setId,
   mode:row.mode,
   mondai:localized.mondai,
   unitRange:localized.unitRange,
   title:localized.title,
   subtitle:localized.subtitle,
   estimatedMinutes:localized.estimatedMinutes,
   glossary:row.mode==='exam'&&!completed?[]:localized.glossary,
   grammarLinks:completed?localized.grammarLinks:[],
   questions:localized.questions.map(question=>{
    const isQuestionAnswered=savedIds.has(question.id);
    const revealTranscriptText=row.mode==='practice'||completed;
    const revealTranslations=completed;
    const revealAudioOptionText=(row.mode==='practice'&&isQuestionAnswered)||completed;
    return toPublicQuestion(question,{allowN5Translation,revealTranscriptText,revealTranslations,revealAudioOptionText});
   }),
   answers,
   completed,
   score,
  };
 }

 catalog():ListeningCatalog{
  const rows=this.db.prepare('SELECT * FROM listening_sessions WHERE courseId=? ORDER BY rowid DESC').all(this.resource.courseId) as SessionRow[];
  const bySet=new Map<string,SessionRow[]>();
  for(const row of rows){
   const list=bySet.get(row.setId)??[];
   list.push(row);
   bySet.set(row.setId,list);
  }
  const sets=this.resource.sets.map(set=>{
   const history=bySet.get(set.id)??[];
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
    const total=snapshot.set.questions.length||1;
    const saved=this.answers(row.id);
    const score=Math.round(100*saved.filter(a=>a.correct).length/total);
    attempts++;
    if(latestScore===null)latestScore=score;
    if(row.mode==='practice')bestPracticeScore=bestPracticeScore===null?score:Math.max(bestPracticeScore,score);
    if(row.mode==='exam')bestExamScore=bestExamScore===null?score:Math.max(bestExamScore,score);
   }
   const progress:ListeningSetProgress={
    completed:attempts>0,
    attempts,
    latestScore,
    bestPracticeScore,
    bestExamScore,
    activePracticeSessionId,
    activeExamSessionId,
   };
   return {
    id:set.id,
    courseId:this.resource.courseId,
    mondai:set.mondai,
    ...(set.difficulty?{difficulty:set.difficulty}:{}),
    unitRange:set.unitRange,
    title:set.title,
    subtitle:set.subtitle,
    estimatedMinutes:set.estimatedMinutes,
    questionCount:set.questions.length,
    progress,
   };
  });
  return {
   courseId:this.resource.courseId,
   completed:sets.filter(s=>s.progress.completed).length,
   total:sets.length,
   sets,
  };
 }

 session(sessionId:string,language=this.language):ListeningSession{
  return this.projectSession(this.sessionRow(sessionId),language);
 }

 /** Resolve the authoritative Japanese text & speaker role for audio playback without exposing Exam Mode transcripts. */
 turnForAudio(sessionId:string,questionId:string,turnId:string):{setId:string;role:ListeningSpeakerRole;text:string}{
  const row=this.sessionRow(sessionId);
  const snapshot=JSON.parse(row.snapshot) as Snapshot;
  const localized=this.refreshStalePresentation(snapshot.set,row,snapshot.language);
  const question=localized.questions.find(q=>q.id===questionId);
  const turn=question?.turns.find(t=>t.id===turnId);
  if(!turn)throw Error('Baris audio tidak ditemukan.');
  return {setId:row.setId,role:turn.role,text:turn.text};
 }

 start(setId:string,mode:ListeningMode,fresh=false,language=this.language):ListeningSession{
  if(!fresh){
   const prior=this.db.prepare('SELECT * FROM listening_sessions WHERE courseId=? AND setId=? AND mode=? ORDER BY rowid DESC LIMIT 1').get(this.resource.courseId,setId,mode) as SessionRow|undefined;
   if(prior&&!prior.completedAt){
    const isStaleEmpty=prior.contentVersion!==this.resource.version&&this.answers(prior.id).length===0;
    if(!isStaleEmpty)return this.projectSession(prior,language);
   }
  }
  const primary=this.resource.sets.find(s=>s.id===setId);
  if(!primary)throw Error('Paket mendengarkan tidak ditemukan.');
  const alternate=this.alternate?.resource.sets.find(s=>s.id===setId);
  const shuffled=shuffleQuestions(primary.questions,alternate?.questions);
  const snapshot:Snapshot={
   language:this.language,
   set:{...stripSetMeta(primary),questions:shuffled.primary},
   ...(alternate&&this.alternate&&shuffled.alternate?{
    translation:{
     language:this.alternate.language,
     set:{...stripSetMeta(alternate),questions:shuffled.alternate},
    },
   }:{}),
  };
  const id=randomUUID(),now=new Date().toISOString();
  this.db.prepare('INSERT INTO listening_sessions(id,courseId,setId,mode,contentVersion,snapshot,createdAt,completedAt) VALUES(?,?,?,?,?,?,?,NULL)').run(
   id,
   this.resource.courseId,
   setId,
   mode,
   this.resource.version,
   JSON.stringify(snapshot),
   now,
  );
  return this.session(id,language);
 }

 answer(input:ListeningAnswerInput,language=this.language):ListeningSession{
  if(input.courseId!==undefined&&input.courseId!==this.resource.courseId)throw Error('Sesi mendengarkan tidak ditemukan.');
  return this.db.transaction(()=>{
   const row=this.sessionRow(input.sessionId);
   if(row.mode!=='practice')throw Error('Mode ujian harus dikumpulkan sekaligus.');
   const snapshot=JSON.parse(row.snapshot) as Snapshot;
   const prior=this.db.prepare('SELECT * FROM listening_answers WHERE submissionId=?').get(input.submissionId) as AnswerRow|undefined;
   if(prior){
    if(prior.sessionId!==row.id||prior.questionId!==input.questionId||prior.optionId!==input.optionId)throw Error('Identitas jawaban sudah digunakan.');
    return this.projectSession(row,language);
   }
   const question=snapshot.set.questions.find(q=>q.id===input.questionId);
   if(!question||!question.options.some(o=>o.id===input.optionId))throw Error('Pilihan tidak tersedia dalam sesi ini.');
   const existing=this.answers(row.id);
   if(row.completedAt||existing.some(a=>a.questionId===input.questionId))throw Error('Jawaban sudah disimpan. Mulai ulang untuk mencoba lagi.');
   const now=new Date().toISOString();
   this.db.prepare('INSERT INTO listening_answers(submissionId,sessionId,questionId,optionId,correct,createdAt) VALUES(?,?,?,?,?,?)').run(
    input.submissionId,
    row.id,
    input.questionId,
    input.optionId,
    Number(question.correctOptionId===input.optionId),
    now,
   );
   if(existing.length+1===snapshot.set.questions.length){
    this.db.prepare('UPDATE listening_sessions SET completedAt=? WHERE id=?').run(now,row.id);
   }
   return this.session(row.id,language);
  })();
 }

 submitExam(input:ListeningExamSubmitInput,language=this.language):ListeningSession{
  if(input.courseId!==undefined&&input.courseId!==this.resource.courseId)throw Error('Sesi mendengarkan tidak ditemukan.');
  return this.db.transaction(()=>{
   const row=this.sessionRow(input.sessionId);
   if(row.mode!=='exam')throw Error('Sesi ini bukan mode ujian.');
   const snapshot=JSON.parse(row.snapshot) as Snapshot;
   const questions=snapshot.set.questions;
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
   const insert=this.db.prepare('INSERT INTO listening_answers(submissionId,sessionId,questionId,optionId,correct,createdAt) VALUES(?,?,?,?,?,?)');
   for(const item of input.answers){
    const prior=this.db.prepare('SELECT * FROM listening_answers WHERE submissionId=?').get(item.submissionId) as AnswerRow|undefined;
    if(prior)throw Error('Identitas jawaban sudah digunakan.');
    const question=questions.find(q=>q.id===item.questionId);
    if(!question||!question.options.some(o=>o.id===item.optionId))throw Error('Pilihan tidak tersedia dalam sesi ini.');
    insert.run(item.submissionId,row.id,item.questionId,item.optionId,Number(question.correctOptionId===item.optionId),now);
   }
   this.db.prepare('UPDATE listening_sessions SET completedAt=? WHERE id=?').run(now,row.id);
   return this.session(row.id,language);
  })();
 }
}
