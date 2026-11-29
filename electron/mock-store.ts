import type Database from 'better-sqlite3';
import {randomUUID} from 'node:crypto';
import type {LearnLanguage} from '../src/learn-shared';
import type {ListeningSpeakerRole,ListeningTurn} from '../src/listening-shared';
import type {
 MockAnswerFeedback,
 MockCatalog,
 MockDraftEntry,
 MockExamFormat,
 MockExamPack,
 MockHistoryItem,
 MockQuestionBase,
 MockQuestionKey,
 MockResource,
 MockSaveDraftInput,
 MockScoreReport,
 MockSession,
 MockSessionState,
 MockSessionStatus,
 MockSubSkill,
 MockSubmitSectionInput,
 MockTimerMode,
} from '../src/mock-shared';

type LocalizedExam=Omit<MockExamPack,'id'|'courseId'|'format'>;
type Snapshot={
 language:LearnLanguage;
 exam:LocalizedExam;
 translation?:{language:LearnLanguage;exam:LocalizedExam};
};

type SessionRow={
 id:string;
 courseId:string;
 examId:string;
 format:MockExamFormat;
 timerMode:MockTimerMode;
 status:MockSessionStatus;
 contentVersion:string;
 snapshot:string;
 stateJson:string;
 resultJson:string|null;
 createdAt:string;
 updatedAt:string;
 completedAt:string|null;
};

type AnswerRow={
 submissionId:string;
 sessionId:string;
 sectionIndex:number;
 questionId:string;
 optionId:string;
 response:string|null;
 correct:number;
 createdAt:string;
};

const MOJI_GOI_SKILLS=new Set<MockSubSkill>(['kanji-reading','orthography','context-vocab','paraphrase']);
const BUNPOU_SKILLS=new Set<MockSubSkill>(['grammar-mcq','star-order','cloze']);
const DOKKAI_SKILLS=new Set<MockSubSkill>(['reading-short','reading-medium','reading-info']);
const CHOUKAI_SKILLS=new Set<MockSubSkill>(['listening-task','listening-point','listening-utterance','listening-response']);

const SUBSKILL_ORDER:MockSubSkill[]=[
 'kanji-reading','orthography','context-vocab','paraphrase',
 'grammar-mcq','star-order','cloze',
 'reading-short','reading-medium','reading-info',
 'listening-task','listening-point','listening-utterance','listening-response',
];

function stripExamMeta(exam:MockExamPack):LocalizedExam{
 const {id:_id,courseId:_c,format:_f,...rest}=exam;
 return rest;
}

function activeSectionForStatus(status:MockSessionStatus):0|1|2|null{
 if(status==='section_1')return 0;
 if(status==='section_2')return 1;
 if(status==='section_3')return 2;
 return null;
}

function projectTurns(turns:ListeningTurn[],revealText:boolean):ListeningTurn[]{
 return turns.map(turn=>({
  id:turn.id,
  role:turn.role,
  section:turn.section,
  ...(turn.choiceOptionId?{choiceOptionId:turn.choiceOptionId}:{}),
  text:revealText?turn.text:'',
  ...(revealText&&turn.translation?{translation:turn.translation}:{}),
  ...(turn.pauseAfterMs!==undefined?{pauseAfterMs:turn.pauseAfterMs}:{}),
 }));
}

function toPublicQuestion(q:MockQuestionKey,completed:boolean):MockQuestionBase{
 const hideListeningOptions=!completed&&Boolean(q.listening?.audioOnlyOptions);
 return {
  id:q.id,
  sectionIndex:q.sectionIndex,
  kind:q.kind,
  subSkill:q.subSkill,
  number:q.number,
  prompt:q.prompt,
  ...(q.mondaiLabel?{mondaiLabel:q.mondaiLabel}:{}),
  ...(q.underlinedTarget?{underlinedTarget:q.underlinedTarget}:{}),
  ...(q.noFurigana?{noFurigana:true}:{}),
  options:q.options.map(o=>({
   id:o.id,
   text:hideListeningOptions?'':o.text,
   ...(o.visualId?{visualId:o.visualId}:{}),
  })),
  ...(completed&&q.grammarObjectiveId?{grammarObjectiveId:q.grammarObjectiveId}:{}),
  ...(q.starOrder?{starOrder:q.starOrder}:{}),
  ...(q.clozePassageId?{clozePassageId:q.clozePassageId}:{}),
  ...(q.blankNumber!==undefined?{blankNumber:q.blankNumber}:{}),
  ...(q.readingPassageId?{readingPassageId:q.readingPassageId}:{}),
  ...(q.listening?{
   listening:{
    mondai:q.listening.mondai,
    ...(q.listening.audioOnlyOptions?{audioOnlyOptions:true}:{}),
    ...(q.listening.situationCard?{
     situationCard:{
      place:q.listening.situationCard.place,
      speakerRole:q.listening.situationCard.speakerRole,
      listenerRole:q.listening.situationCard.listenerRole,
      description:q.listening.situationCard.description,
      ...(completed&&q.listening.situationCard.descriptionTranslation?{descriptionTranslation:q.listening.situationCard.descriptionTranslation}:{}),
      ...(q.listening.situationCard.illustration?{illustration:q.listening.situationCard.illustration}:{}),
     },
    }:{}),
    turns:projectTurns(q.listening.turns,completed),
    glossary:completed?q.listening.glossary:[],
   },
  }:{}),
 };
}

function parseOrderedOptionIds(response:string|null):string[]|undefined{
 if(!response)return undefined;
 try{
  const parsed=JSON.parse(response);
  if(Array.isArray(parsed)&&parsed.every(x=>typeof x==='string'))return parsed;
 }catch{}
 return undefined;
}

export function computeMockScoreReport(
 exam:LocalizedExam,
 answersByQuestion:Map<string,AnswerRow>,
 state:MockSessionState,
):MockScoreReport{
 const countGroup=(predicate:(q:MockQuestionKey)=>boolean)=>{
  let correct=0,total=0;
  for(const q of exam.questions){
   if(!predicate(q))continue;
   total++;
   if(answersByQuestion.get(q.id)?.correct===1)correct++;
  }
  return {correct,total,ratio:total>0?correct/total:0};
 };

 const moji=countGroup(q=>MOJI_GOI_SKILLS.has(q.subSkill));
 const bunpou=countGroup(q=>BUNPOU_SKILLS.has(q.subSkill));
 const dokkai=countGroup(q=>DOKKAI_SKILLS.has(q.subSkill));
 const choukai=countGroup(q=>CHOUKAI_SKILLS.has(q.subSkill));

 const langReadScore=Math.max(0,Math.min(120,Math.round(moji.ratio*45+bunpou.ratio*35+dokkai.ratio*40)));
 const listeningScore=Math.max(0,Math.min(60,Math.round(choukai.ratio*60)));
 const totalScore=langReadScore+listeningScore;

 const failReasons:('total'|'lang-read'|'listening')[]=[];
 if(langReadScore<exam.langReadThreshold)failReasons.push('lang-read');
 if(listeningScore<exam.listeningThreshold)failReasons.push('listening');
 if(totalScore<exam.passThreshold)failReasons.push('total');

 const sectionStats:MockScoreReport['sectionStats']=([0,1,2] as const).map(idx=>{
  const g=countGroup(q=>q.sectionIndex===idx);
  return {
   sectionIndex:idx,
   correct:g.correct,
   total:g.total,
   timeUsedSec:Math.max(0,Math.round(state.sectionElapsedSec[idx]??0)),
  };
 });

 const subSkillStats:MockScoreReport['subSkillStats']=[];
 for(const skill of SUBSKILL_ORDER){
  const g=countGroup(q=>q.subSkill===skill);
  if(g.total>0)subSkillStats.push({skill,correct:g.correct,total:g.total});
 }

 const weakCounts=new Map<string,number>();
 for(const q of exam.questions){
  if(!q.grammarObjectiveId)continue;
  const ans=answersByQuestion.get(q.id);
  if(!ans||ans.correct!==1){
   weakCounts.set(q.grammarObjectiveId,(weakCounts.get(q.grammarObjectiveId)??0)+1);
  }
 }
 const weakGrammarIds=[...weakCounts.entries()]
  .sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]))
  .map(([id])=>id);

 return {
  totalScore,
  passThreshold:exam.passThreshold,
  langReadScore,
  langReadThreshold:exam.langReadThreshold,
  listeningScore,
  listeningThreshold:exam.listeningThreshold,
  passed:failReasons.length===0,
  failReasons,
  sectionStats,
  subSkillStats,
  weakGrammarIds,
 };
}

export class MockStore{
 private readonly examsById:Map<string,MockExamPack>;
 private readonly altExamsById:Map<string,MockExamPack>;

 constructor(
  private readonly db:Database.Database,
  private readonly resource:MockResource,
  private readonly language:LearnLanguage,
  private readonly alternate?:{language:LearnLanguage;resource:MockResource},
 ){
  this.examsById=new Map(resource.exams.map(e=>[e.id,e]));
  this.altExamsById=new Map((alternate?.resource.exams??[]).map(e=>[e.id,e]));
 }

 private pickExam(snapshot:Snapshot,language:LearnLanguage):LocalizedExam{
  if(snapshot.translation&&snapshot.translation.language===language)return snapshot.translation.exam;
  return snapshot.exam;
 }

 private readSessionRow(sessionId:string):SessionRow{
  const row=this.db.prepare('SELECT * FROM mock_sessions WHERE id=? AND courseId=?').get(sessionId,this.resource.courseId) as SessionRow|undefined;
  if(!row)throw Error('Sesi simulasi JLPT tidak ditemukan.');
  return row;
 }

 private readAnswers(sessionId:string):AnswerRow[]{
  return this.db.prepare('SELECT * FROM mock_answers WHERE sessionId=? ORDER BY sectionIndex ASC, createdAt ASC').all(sessionId) as AnswerRow[];
 }

 private buildSession(row:SessionRow,language:LearnLanguage):MockSession{
  const snapshot=JSON.parse(row.snapshot) as Snapshot;
  const exam=this.pickExam(snapshot,language);
  const state=JSON.parse(row.stateJson) as MockSessionState;
  const completed=row.status==='completed';
  const answerRows=completed?this.readAnswers(row.id):[];
  const byQ=new Map(answerRows.map(a=>[a.questionId,a]));
  const answers:MockAnswerFeedback[]=completed
   ?exam.questions.map(q=>{
     const ans=byQ.get(q.id);
     return {
      questionId:q.id,
      sectionIndex:q.sectionIndex,
      optionId:ans?.optionId??'',
      orderedOptionIds:parseOrderedOptionIds(ans?.response??null),
      correct:ans?.correct===1,
      correctOptionId:q.answerId,
      ...(q.correctOrder?{correctOrder:q.correctOrder}:{}),
      explanation:q.explanation,
      ...(q.evidenceSentenceIds?{evidenceSentenceIds:q.evidenceSentenceIds}:{}),
      ...(q.evidenceTurnIds?{evidenceTurnIds:q.evidenceTurnIds}:{}),
      ...(q.grammarObjectiveId?{grammarObjectiveId:q.grammarObjectiveId}:{}),
     };
    })
   :[];

  const result=completed&&row.resultJson?(JSON.parse(row.resultJson) as MockScoreReport):null;

  return {
   id:row.id,
   courseId:this.resource.courseId,
   examId:row.examId,
   format:row.format,
   timerMode:row.timerMode,
   status:row.status,
   title:exam.title,
   subtitle:exam.subtitle,
   passThreshold:exam.passThreshold,
   langReadThreshold:exam.langReadThreshold,
   listeningThreshold:exam.listeningThreshold,
   sections:exam.sections,
   clozePassages:exam.clozePassages.map(p=>({
    ...p,
    fullTranslation:completed?p.fullTranslation:'',
   })),
   readingPassages:exam.readingPassages.map(p=>({
    ...p,
    glossary:completed?p.glossary:[],
    fullTranslation:completed?p.fullTranslation:'',
   })),
   questions:exam.questions.map(q=>toPublicQuestion(q,completed)),
   state,
   answers,
   result,
   createdAt:row.createdAt,
   updatedAt:row.updatedAt,
   completedAt:row.completedAt,
  };
 }

 catalog():MockCatalog{
  const rows=this.db.prepare('SELECT id,examId,format,timerMode,status,resultJson,createdAt,completedAt FROM mock_sessions WHERE courseId=? ORDER BY createdAt DESC').all(this.resource.courseId) as Pick<SessionRow,'id'|'examId'|'format'|'timerMode'|'status'|'resultJson'|'createdAt'|'completedAt'>[];

  const exams=this.resource.exams.map(exam=>{
   const matching=rows.filter(r=>r.examId===exam.id);
   const active=matching.find(r=>r.status!=='completed');
   const completed=matching.filter(r=>r.status==='completed'&&r.resultJson);
   let bestScore:number|null=null;
   for(const c of completed){
    const rep=JSON.parse(c.resultJson!) as MockScoreReport;
    if(bestScore===null||rep.totalScore>bestScore)bestScore=rep.totalScore;
   }
   const latest=completed[0];
   const latestRep=latest?.resultJson?(JSON.parse(latest.resultJson) as MockScoreReport):null;

   return {
    id:exam.id,
    courseId:this.resource.courseId,
    format:exam.format,
    title:exam.title,
    subtitle:exam.subtitle,
    summary:exam.summary,
    totalDurationSec:exam.totalDurationSec,
    totalQuestions:exam.questions.length,
    passThreshold:exam.passThreshold,
    langReadThreshold:exam.langReadThreshold,
    listeningThreshold:exam.listeningThreshold,
    sections:exam.sections,
    activeSessionId:active?.id??null,
    activeStatus:active?.status??null,
    activeTimerMode:active?.timerMode??null,
    attempts:completed.length,
    bestScore,
    latestScore:latestRep?.totalScore??null,
    latestPassed:latestRep?.passed??null,
    latestCompletedSessionId:latest?.id??null,
    latestCompletedAt:latest?.completedAt??null,
   };
  });

  return {courseId:this.resource.courseId,exams};
 }

 history(examId:string):MockHistoryItem[]{
  const rows=this.db.prepare("SELECT id,examId,format,timerMode,resultJson,completedAt FROM mock_sessions WHERE courseId=? AND examId=? AND status='completed' AND resultJson IS NOT NULL ORDER BY completedAt DESC LIMIT 25").all(this.resource.courseId,examId) as Pick<SessionRow,'id'|'examId'|'format'|'timerMode'|'resultJson'|'completedAt'>[];
  return rows.map(row=>{
   const rep=JSON.parse(row.resultJson!) as MockScoreReport;
   return {
    sessionId:row.id,
    examId:row.examId,
    format:row.format,
    timerMode:row.timerMode,
    totalScore:rep.totalScore,
    langReadScore:rep.langReadScore,
    listeningScore:rep.listeningScore,
    passed:rep.passed,
    completedAt:row.completedAt??'',
   };
  });
 }

 start(examId:string,timerMode:MockTimerMode,fresh=false,language=this.language):MockSession{
  const exam=this.examsById.get(examId);
  if(!exam)throw Error('Paket simulasi JLPT tidak ditemukan.');

  if(!fresh){
   const existing=this.db.prepare("SELECT * FROM mock_sessions WHERE courseId=? AND examId=? AND status!='completed' ORDER BY createdAt DESC LIMIT 1").get(this.resource.courseId,examId) as SessionRow|undefined;
   if(existing&&existing.contentVersion===this.resource.version){
    return this.buildSession(existing,language);
   }
  }

  const alt=this.altExamsById.get(examId);
  const snapshot:Snapshot={
   language:this.language,
   exam:stripExamMeta(exam),
   ...(alt&&this.alternate?{translation:{language:this.alternate.language,exam:stripExamMeta(alt)}}:{}),
  };

  const initialState:MockSessionState={
   sectionRemainingSec:[
    exam.sections[0].durationSec,
    exam.sections[1].durationSec,
    exam.sections[2].durationSec,
   ],
   sectionElapsedSec:[0,0,0],
   drafts:{},
   flaggedIds:[],
   listeningPlays:{},
   paused:false,
  };

  const id=randomUUID();
  const now=new Date().toISOString();
  this.db.prepare(`INSERT INTO mock_sessions(id,courseId,examId,format,timerMode,status,contentVersion,snapshot,stateJson,resultJson,createdAt,updatedAt,completedAt)
   VALUES(?,?,?,?,?,?,?,?,?,NULL,?,?,NULL)`).run(
   id,
   this.resource.courseId,
   exam.id,
   exam.format,
   timerMode,
   'section_1',
   this.resource.version,
   JSON.stringify(snapshot),
   JSON.stringify(initialState),
   now,
   now,
  );

  return this.buildSession(this.readSessionRow(id),language);
 }

 session(sessionId:string,language=this.language):MockSession{
  return this.buildSession(this.readSessionRow(sessionId),language);
 }

 saveDraft(input:MockSaveDraftInput):void{
  const row=this.readSessionRow(input.sessionId);
  const expected=activeSectionForStatus(row.status);
  if(expected===null||expected!==input.sectionIndex){
   throw Error('Seksi ini sudah dikunci dan tidak dapat diubah.');
  }
  const snapshot=JSON.parse(row.snapshot) as Snapshot;
  const allowedIds=new Set(snapshot.exam.questions.filter(q=>q.sectionIndex===expected).map(q=>q.id));
  const state=JSON.parse(row.stateJson) as MockSessionState;

  const nextDrafts:Record<string,MockDraftEntry>={...state.drafts};
  for(const [qId,entry] of Object.entries(input.drafts)){
   if(allowedIds.has(qId))nextDrafts[qId]=entry;
  }

  const keepOtherFlags=state.flaggedIds.filter(id=>!allowedIds.has(id));
  const nextFlags=[...new Set([...keepOtherFlags,...input.flaggedIds.filter(id=>allowedIds.has(id))])];

  const nextPlays:Record<string,number>={...state.listeningPlays};
  if(expected===2){
   for(const [qId,count] of Object.entries(input.listeningPlays)){
    if(allowedIds.has(qId)){
     nextPlays[qId]=Math.max(nextPlays[qId]??0,Math.min(1,Math.max(0,Math.floor(count))));
    }
   }
  }

  const maxDuration=snapshot.exam.sections[expected].durationSec;
  state.sectionRemainingSec[expected]=Math.max(0,Math.min(maxDuration,Math.floor(input.remainingSec)));
  state.sectionElapsedSec[expected]=Math.max(state.sectionElapsedSec[expected]??0,Math.min(maxDuration,Math.floor(input.elapsedSec)));
  state.drafts=nextDrafts;
  state.flaggedIds=nextFlags;
  state.listeningPlays=nextPlays;
  state.paused=row.timerMode==='pauseable'?Boolean(input.paused):false;

  this.db.prepare('UPDATE mock_sessions SET stateJson=?,updatedAt=? WHERE id=?').run(
   JSON.stringify(state),
   new Date().toISOString(),
   row.id,
  );
 }

 submitSection(input:MockSubmitSectionInput,language=this.language):MockSession{
  const row=this.readSessionRow(input.sessionId);
  const expected=activeSectionForStatus(row.status);
  if(expected===null||expected!==input.sectionIndex){
   throw Error('Seksi ini sudah dikunci atau belum aktif.');
  }

  const snapshot=JSON.parse(row.snapshot) as Snapshot;
  const exam=snapshot.exam;
  const sectionQuestions=exam.questions.filter(q=>q.sectionIndex===expected);
  const state=JSON.parse(row.stateJson) as MockSessionState;
  const maxDuration=exam.sections[expected].durationSec;
  state.sectionRemainingSec[expected]=Math.max(0,Math.min(maxDuration,Math.floor(input.remainingSec)));
  state.sectionElapsedSec[expected]=Math.max(state.sectionElapsedSec[expected]??0,Math.min(maxDuration,Math.floor(input.elapsedSec)));
  state.paused=false;

  if(expected===2&&input.listeningPlays){
   for(const q of sectionQuestions){
    const c=input.listeningPlays[q.id];
    if(typeof c==='number')state.listeningPlays[q.id]=Math.max(state.listeningPlays[q.id]??0,Math.min(1,Math.floor(c)));
   }
  }

  const now=new Date().toISOString();
  const nextStatus:MockSessionStatus=expected===0?'break_1':expected===1?'break_2':'completed';

  const insertAnswer=this.db.prepare(
   'INSERT OR REPLACE INTO mock_answers(submissionId,sessionId,sectionIndex,questionId,optionId,response,correct,createdAt) VALUES(?,?,?,?,?,?,?,?)',
  );

  this.db.transaction(()=>{
   for(const q of sectionQuestions){
    const draft=input.drafts[q.id]??state.drafts[q.id];
    let chosenOptionId=draft?.optionId??'';
    let orderedOptionIds=draft?.orderedOptionIds;
    let isCorrect=false;

    if(q.kind==='star-order'&&q.starOrder){
     if(Array.isArray(orderedOptionIds)&&orderedOptionIds.length===4){
      chosenOptionId=orderedOptionIds[q.starOrder.starSlot]??'';
      isCorrect=chosenOptionId===q.answerId;
     }else{
      orderedOptionIds=undefined;
      isCorrect=false;
     }
    }else{
     isCorrect=Boolean(chosenOptionId)&&chosenOptionId===q.answerId;
    }

    if(draft)state.drafts[q.id]={optionId:chosenOptionId,...(orderedOptionIds?{orderedOptionIds}:{})};

    insertAnswer.run(
     randomUUID(),
     row.id,
     expected,
     q.id,
     chosenOptionId,
     orderedOptionIds?JSON.stringify(orderedOptionIds):null,
     isCorrect?1:0,
     now,
    );
   }

   let resultJson:string|null=null;
   let completedAt:string|null=null;
   if(nextStatus==='completed'){
    const allAnswers=this.readAnswers(row.id);
    const byQ=new Map(allAnswers.map(a=>[a.questionId,a]));
    const report=computeMockScoreReport(exam,byQ,state);
    resultJson=JSON.stringify(report);
    completedAt=now;
   }

   this.db.prepare('UPDATE mock_sessions SET status=?,stateJson=?,resultJson=COALESCE(?,resultJson),updatedAt=?,completedAt=COALESCE(?,completedAt) WHERE id=?').run(
    nextStatus,
    JSON.stringify(state),
    resultJson,
    now,
    completedAt,
    row.id,
   );
  })();

  return this.buildSession(this.readSessionRow(row.id),language);
 }

 advanceBreak(sessionId:string,language=this.language):MockSession{
  const row=this.readSessionRow(sessionId);
  const nextStatus:MockSessionStatus|null=row.status==='break_1'?'section_2':row.status==='break_2'?'section_3':null;
  if(!nextStatus)throw Error('Sesi simulasi tidak sedang berada di layar jeda.');
  this.db.prepare('UPDATE mock_sessions SET status=?,updatedAt=? WHERE id=?').run(
   nextStatus,
   new Date().toISOString(),
   row.id,
  );
  return this.buildSession(this.readSessionRow(row.id),language);
 }

 turnForAudio(sessionId:string,questionId:string,turnId:string):{examId:string;role:ListeningSpeakerRole;text:string}{
  const row=this.readSessionRow(sessionId);
  if(row.status!=='section_3'&&row.status!=='completed'){
   throw Error('Audio hanya tersedia pada Seksi 3 (Mendengarkan) atau saat review hasil.');
  }
  const snapshot=JSON.parse(row.snapshot) as Snapshot;
  const question=snapshot.exam.questions.find(q=>q.id===questionId&&q.kind==='listening');
  const turn=question?.listening?.turns.find(t=>t.id===turnId);
  if(!question||!turn)throw Error('Audio soal tidak ditemukan.');
  return {examId:row.examId,role:turn.role,text:turn.text};
 }
}
