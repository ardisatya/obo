import {useEffect,useRef,useState} from 'react';
import type {LearnCourseId} from '../learn-shared';
import type {ReadingCatalog,ReadingMode,ReadingSession} from '../reading-shared';
import {useLanguage} from '../language';
import {useDelayedFlag} from '../motion';
import ReadingCatalogView from './ReadingCatalog';
import ReadingWorkspace from './ReadingWorkspace';
import './reading.css';

type Props={
 course:LearnCourseId;
 active:boolean;
 initialCatalog?:ReadingCatalog|null;
 onOpenGrammar:(objectiveId:string)=>void;
 onExamLockChange?:(locked:boolean)=>void;
};

const readErr=(e:unknown)=>String(e instanceof Error?e.message:e).replace(/^Error invoking remote method '[^']+': Error: /,'');

export default function Reading({course,initialCatalog,onOpenGrammar,onExamLockChange}:Props){
 const {t,language}=useLanguage();
 const [catalog,setCatalog]=useState<ReadingCatalog|null>(initialCatalog??null);
 const [session,setSession]=useState<ReadingSession|null>(null);
 const [loading,setLoading]=useState(!initialCatalog);
 const [busy,setBusy]=useState(false);
 const [error,setError]=useState('');
 const showLoading=useDelayedFlag(loading,140);
 const epoch=useRef(0);
 const sessionRef=useRef<ReadingSession|null>(null);
 sessionRef.current=session;
 const skipInitialFetch=useRef(Boolean(initialCatalog));
 const renderedCourse=useRef(course);

 async function refreshCatalog(targetCourse:LearnCourseId){
  const id=++epoch.current;
  setError('');
  setLoading(true);
  try{
   const next=await window.obo.reading.catalog(targetCourse);
   if(epoch.current!==id)return;
   setCatalog(next);
   setSession(null);
  }catch(e){
   if(epoch.current===id)setError(readErr(e));
  }finally{
   if(epoch.current===id)setLoading(false);
  }
 }

 useEffect(()=>{
  if(skipInitialFetch.current&&renderedCourse.current===course){
   skipInitialFetch.current=false;
   return;
  }
  const courseChanged=renderedCourse.current!==course;
  renderedCourse.current=course;
  if(courseChanged){
   onExamLockChange?.(false);
   void refreshCatalog(course);
   return;
  }
  let alive=true;
  const activeSession=sessionRef.current;
  void Promise.all([
   window.obo.reading.catalog(course),
   activeSession?window.obo.reading.session(activeSession.id,course):Promise.resolve(null),
  ]).then(([nextCatalog,nextSession])=>{
   if(!alive)return;
   setCatalog(nextCatalog);
   setLoading(false);
   if(nextSession)setSession(prev=>prev?.id===nextSession.id?nextSession:prev);
  }).catch(e=>{if(alive){setError(readErr(e));setLoading(false);}});
  return()=>{alive=false;};
 },[language,course]);

 async function startPassage(passageId:string,mode:ReadingMode,fresh=false){
  if(busy)return;
  setBusy(true);
  setError('');
  try{
   const next=await window.obo.reading.start(course,passageId,mode,fresh);
   setSession(next);
  }catch(e){
   setError(readErr(e));
  }finally{
   setBusy(false);
  }
 }

 async function handleAnswer(questionId:string,optionId:string){
  if(!session||busy)return;
  setBusy(true);
  setError('');
  try{
   const next=await window.obo.reading.answer({
    sessionId:session.id,
    courseId:course,
    questionId,
    optionId,
    submissionId:crypto.randomUUID(),
   });
   setSession(next);
   const updated=await window.obo.reading.catalog(course);
   setCatalog(updated);
  }catch(e){
   setError(readErr(e));
  }finally{
   setBusy(false);
  }
 }

 async function handleSubmitExam(answers:{questionId:string;optionId:string}[]){
  if(!session||busy)return;
  setBusy(true);
  setError('');
  try{
   const next=await window.obo.reading.submitExam({
    sessionId:session.id,
    courseId:course,
    answers:answers.map(item=>({...item,submissionId:crypto.randomUUID()})),
   });
   setSession(next);
   const updated=await window.obo.reading.catalog(course);
   setCatalog(updated);
  }catch(e){
   setError(readErr(e));
  }finally{
   setBusy(false);
  }
 }

 async function handleBack(){
  setSession(null);
  try{
   setCatalog(await window.obo.reading.catalog(course));
  }catch(e){
   setError(readErr(e));
  }
 }

 return <section className="reading-page" aria-label={t('Learn Membaca','Learn Reading')} aria-busy={loading}>
  <div className="reading-shell">
   {error&&<div className="learn-error" role="alert"><p>{error}</p><button type="button" className="secondary-button" onClick={()=>void refreshCatalog(course)}>{t('Coba lagi','Try again')}</button></div>}
   {showLoading?<p className="learn-loading" role="status">{t('Menyiapkan bacaan Dokkai…','Loading Dokkai passages…')}</p>
    :!catalog?null
     :session?<ReadingWorkspace
      session={session}
      busy={busy}
      onBack={()=>void handleBack()}
      onAnswer={handleAnswer}
      onSubmitExam={handleSubmitExam}
      onRestart={mode=>void startPassage(session.passageId,mode,true)}
      onOpenGrammar={onOpenGrammar}
      onExamLockChange={locked=>onExamLockChange?.(locked)}
     />
     :<ReadingCatalogView catalog={catalog} busy={busy} onStart={(id,mode,fresh)=>void startPassage(id,mode,fresh)}/>}
  </div>
 </section>;
}
