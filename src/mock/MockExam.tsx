import {useCallback,useEffect,useRef,useState} from 'react';
import type {LearnCourseId} from '../learn-shared';
import type {MockCatalog as MockCatalogData,MockHistoryItem,MockSaveDraftInput,MockSession,MockSubmitSectionInput,MockTimerMode} from '../mock-shared';
import {useLanguage} from '../language';
import {useDelayedFlag} from '../motion';
import MockCatalog from './MockCatalog';
import MockWorkspace from './MockWorkspace';
import MockResultView from './MockResultView';
import '../practice-formats.css';
import './mock.css';

type Props={
 course:LearnCourseId;
 active:boolean;
 initialCatalog?:MockCatalogData|null;
 initialHistory?:MockHistoryItem[];
 onOpenGrammar:(objectiveId:string)=>void;
 onOpenSettings:()=>void;
 onExamLockChange:(locked:boolean)=>void;
};

export default function MockExam({course,active,initialCatalog,initialHistory,onOpenGrammar,onOpenSettings,onExamLockChange}:Props){
 const {t,language}=useLanguage();
 const [catalog,setCatalog]=useState<MockCatalogData|null>(initialCatalog??null);
 const [selectedId,setSelectedId]=useState<string>(()=>initialCatalog?.exams[0]?.id??'');
 const [history,setHistory]=useState<MockHistoryItem[]>(()=>initialHistory??[]);
 const [session,setSession]=useState<MockSession|null>(null);
 const [busy,setBusy]=useState(false);
 const [error,setError]=useState('');
 const showLoading=useDelayedFlag(!catalog&&!error,140);
 const alive=useRef(true);
 const skipInitialCatalog=useRef(Boolean(initialCatalog));
 const skipInitialHistory=useRef(Boolean(initialCatalog&&initialHistory!==undefined));
 const renderedCourse=useRef(course);

 useEffect(()=>{alive.current=true;return()=>{alive.current=false;};},[]);

 const isExamLocked=Boolean(session&&session.status!=='completed'&&active);
 useEffect(()=>{
  onExamLockChange(isExamLocked);
  return()=>onExamLockChange(false);
 },[isExamLocked,onExamLockChange]);

 const refreshCatalog=useCallback(async(targetCourse=course)=>{
  setError('');
  try{
   const data=await window.obo.mock.catalog(targetCourse);
   if(!alive.current)return;
   setCatalog(data);
   setSelectedId(prev=>prev&&data.exams.some(e=>e.id===prev)?prev:(data.exams[0]?.id??''));
  }catch(e){
   if(alive.current)setError(String(e));
  }
 },[course]);

 useEffect(()=>{
  if(skipInitialCatalog.current&&renderedCourse.current===course){
   skipInitialCatalog.current=false;
   return;
  }
  const courseChanged=renderedCourse.current!==course;
  renderedCourse.current=course;
  if(courseChanged){
   setSession(null);
   setSelectedId('');
   setHistory([]);
  }
  void refreshCatalog(course);
 },[course,language,refreshCatalog]);

 useEffect(()=>{
  if(!selectedId)return;
  if(skipInitialHistory.current&&renderedCourse.current===course&&!session){
   skipInitialHistory.current=false;
   return;
  }
  let cancelled=false;
  void window.obo.mock.history(selectedId,course).then(items=>{
   if(!cancelled&&alive.current)setHistory(items);
  }).catch(()=>{if(!cancelled&&alive.current)setHistory([]);});
  return()=>{cancelled=true;};
 },[selectedId,course,session?.status]);

 // Refresh localized presentation if language changed while viewing a session.
 useEffect(()=>{
  if(!session)return;
  let cancelled=false;
  void window.obo.mock.session(session.id,course).then(updated=>{
   if(!cancelled&&alive.current)setSession(updated);
  }).catch(()=>{});
  return()=>{cancelled=true;};
 },[language]);

 async function handleStart(examId:string,timerMode:MockTimerMode,fresh:boolean){
  if(busy)return;
  setBusy(true);setError('');
  try{
   const next=await window.obo.mock.start({courseId:course,examId,timerMode,fresh});
   if(alive.current)setSession(next);
  }catch(e){
   if(alive.current)setError(String(e));
  }finally{
   if(alive.current)setBusy(false);
  }
 }

 async function handleOpenSession(sessionId:string){
  if(busy)return;
  setBusy(true);setError('');
  try{
   const next=await window.obo.mock.session(sessionId,course);
   if(alive.current)setSession(next);
  }catch(e){
   if(alive.current)setError(String(e));
  }finally{
   if(alive.current)setBusy(false);
  }
 }

 const handleSaveDraft=useCallback(async(input:MockSaveDraftInput)=>{
  try{
   await window.obo.mock.saveDraft({...input,courseId:course});
  }catch{}
 },[course]);

 async function handleSubmitSection(input:MockSubmitSectionInput){
  if(busy)return;
  setBusy(true);setError('');
  try{
   const updated=await window.obo.mock.submitSection({...input,courseId:course});
   if(alive.current){
    setSession(updated);
    if(updated.status==='completed')void refreshCatalog(course);
   }
  }catch(e){
   if(alive.current)setError(String(e));
  }finally{
   if(alive.current)setBusy(false);
  }
 }

 async function handleAdvanceBreak(){
  if(!session||busy)return;
  setBusy(true);setError('');
  try{
   const updated=await window.obo.mock.advanceBreak(session.id,course);
   if(alive.current)setSession(updated);
  }catch(e){
   if(alive.current)setError(String(e));
  }finally{
   if(alive.current)setBusy(false);
  }
 }

 function handleBackToCatalog(){
  setSession(null);
  void refreshCatalog(course);
 }

 if(error&&!catalog&&!session){
  return <div className="learn-error" role="alert"><p>{error}</p><button type="button" className="secondary-button" onClick={()=>void refreshCatalog(course)}>{t('Coba lagi','Try again')}</button></div>;
 }

 if(!catalog){
  return showLoading?<p role="status" className="mock-loading">{t('Menyiapkan simulasi JLPT…','Loading JLPT mock exams…')}</p>:null;
 }

 if(session&&session.status==='completed'){
  return <div className="mock-root">
   {error&&<p className="learn-error" role="alert">{error}</p>}
   <MockResultView
    session={session}
    onBack={handleBackToCatalog}
    onRetake={timerMode=>void handleStart(session.examId,timerMode,true)}
    onOpenGrammar={onOpenGrammar}
    onOpenSettings={onOpenSettings}
   />
  </div>;
 }

 if(session){
  return <div className="mock-root">
   {error&&<p className="learn-error" role="alert">{error}</p>}
   <MockWorkspace
    session={session}
    active={active}
    busy={busy}
    onBack={handleBackToCatalog}
    onSaveDraft={handleSaveDraft}
    onSubmitSection={handleSubmitSection}
    onAdvanceBreak={handleAdvanceBreak}
    onOpenSettings={onOpenSettings}
   />
  </div>;
 }

 return <div className="mock-root">
  {error&&<p className="learn-error" role="alert">{error}</p>}
  <MockCatalog
   catalog={catalog}
   selectedId={selectedId}
   history={history}
   busy={busy}
   onSelect={setSelectedId}
   onStart={(examId,timerMode,fresh)=>void handleStart(examId,timerMode,fresh)}
   onOpenSession={id=>void handleOpenSession(id)}
  />
 </div>;
}
