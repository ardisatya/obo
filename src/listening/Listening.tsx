import {useEffect,useRef,useState} from 'react';
import type {LearnCourseId} from '../learn-shared';
import type {ListeningCatalog,ListeningMode,ListeningSession} from '../listening-shared';
import {useLanguage} from '../language';
import {useDelayedFlag} from '../motion';
import ListeningCatalogView from './ListeningCatalog';
import ListeningWorkspace from './ListeningWorkspace';
import './listening.css';

type Props={
 course:LearnCourseId;
 active:boolean;
 initialCatalog?:ListeningCatalog|null;
 onOpenGrammar:(objectiveId:string)=>void;
 onOpenSettings:()=>void;
 onExamLockChange?:(locked:boolean)=>void;
};

const readErr=(e:unknown)=>String(e instanceof Error?e.message:e).replace(/^Error invoking remote method '[^']+': Error: /,'');

export default function Listening({course,initialCatalog,onOpenGrammar,onOpenSettings,onExamLockChange}:Props){
 const {t,language}=useLanguage();
 const [catalog,setCatalog]=useState<ListeningCatalog|null>(initialCatalog??null);
 const [session,setSession]=useState<ListeningSession|null>(null);
 const [loading,setLoading]=useState(!initialCatalog);
 const [busy,setBusy]=useState(false);
 const [error,setError]=useState('');
 const showLoading=useDelayedFlag(loading,140);
 const epoch=useRef(0);
 const sessionRef=useRef<ListeningSession|null>(null);
 sessionRef.current=session;
 const skipInitialFetch=useRef(Boolean(initialCatalog));
 const renderedCourse=useRef(course);

 async function refreshCatalog(targetCourse:LearnCourseId){
  const id=++epoch.current;
  setError('');
  setLoading(true);
  try{
   const next=await window.obo.listening.catalog(targetCourse);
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
   window.obo.listening.catalog(course),
   activeSession?window.obo.listening.session(activeSession.id,course):Promise.resolve(null),
  ]).then(([nextCatalog,nextSession])=>{
   if(!alive)return;
   setCatalog(nextCatalog);
   setLoading(false);
   if(nextSession)setSession(prev=>prev?.id===nextSession.id?nextSession:prev);
  }).catch(e=>{if(alive){setError(readErr(e));setLoading(false);}});
  return()=>{alive=false;};
 },[language,course]);

 async function startSet(setId:string,mode:ListeningMode,fresh=false){
  if(busy)return;
  setBusy(true);
  setError('');
  try{
   const next=await window.obo.listening.start(course,setId,mode,fresh);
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
   const next=await window.obo.listening.answer({
    sessionId:session.id,
    courseId:course,
    questionId,
    optionId,
    submissionId:crypto.randomUUID(),
   });
   setSession(next);
   setCatalog(await window.obo.listening.catalog(course));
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
   const next=await window.obo.listening.submitExam({
    sessionId:session.id,
    courseId:course,
    answers:answers.map(item=>({...item,submissionId:crypto.randomUUID()})),
   });
   setSession(next);
   setCatalog(await window.obo.listening.catalog(course));
  }catch(e){
   setError(readErr(e));
  }finally{
   setBusy(false);
  }
 }

 async function handleBack(){
  onExamLockChange?.(false);
  setSession(null);
  try{
   setCatalog(await window.obo.listening.catalog(course));
  }catch(e){
   setError(readErr(e));
  }
 }

 return <section className="listening-page" aria-label={t('Learn Mendengarkan','Learn Listening')} aria-busy={loading}>
  <div className="listening-shell">
   {error&&<div className="learn-error" role="alert"><p>{error}</p><button type="button" className="secondary-button" onClick={()=>void refreshCatalog(course)}>{t('Coba lagi','Try again')}</button></div>}
   {showLoading?<p className="learn-loading" role="status">{t('Menyiapkan latihan mendengarkan…','Loading listening practice…')}</p>
    :!catalog?null
     :session?<ListeningWorkspace
      session={session}
      busy={busy}
      onBack={()=>void handleBack()}
      onAnswer={handleAnswer}
      onSubmitExam={handleSubmitExam}
      onRestart={mode=>void startSet(session.setId,mode,true)}
      onOpenGrammar={onOpenGrammar}
      onOpenSettings={onOpenSettings}
      onExamLockChange={locked=>onExamLockChange?.(locked)}
     />
     :<ListeningCatalogView catalog={catalog} busy={busy} onStart={(id,mode,fresh)=>void startSet(id,mode,fresh)}/>}
  </div>
 </section>;
}
