import {useEffect,useRef,useState,type KeyboardEvent} from 'react';
import Grammar from './Learn';
import {initialCatalogUnit} from './LearnCatalog';
import Lexicon from './Lexicon';
import Reading from './reading/Reading';
import Listening from './listening/Listening';
import MockExam from './mock/MockExam';
import {LearnScriptContext} from './LearnJapanese';
import type {LearnScript} from './learn-script';
import type {LearnTrack,ItemTrack,LexiconUnit,TrackCatalog,TrackState} from './lexicon-shared';
import {courseLevel,type LearnCatalog,type LearnCourseId,type LearnUnitPreview} from './learn-shared';
import type {ReadingCatalog} from './reading-shared';
import type {ListeningCatalog} from './listening-shared';
import type {MockCatalog,MockHistoryItem} from './mock-shared';
import {useLanguage} from './language';
import {prefersReducedMotion,useDelayedFlag,useSlidingIndicator,type SlideDirection} from './motion';
import './learn-tracks.css';
const trackOrder:Record<LearnTrack,number>={grammar:0,vocabulary:1,kanji:2,reading:3,listening:4,mock:5};
const courseOrder:Record<LearnCourseId,number>={'jlpt-n5':0,'jlpt-n4':1,'jlpt-n3':2};
type FuriganaMode=Exclude<LearnScript,'kana'>;
type CourseBundle={
 course:LearnCourseId;
 state:TrackState;
 grammarCatalog:LearnCatalog|null;
 grammarPreview:LearnUnitPreview|null;
 vocabulary:{catalog:TrackCatalog;unit:LexiconUnit}|null;
 kanji:{catalog:TrackCatalog;unit:LexiconUnit}|null;
 readingCatalog:ReadingCatalog|null;
 listeningCatalog:ListeningCatalog|null;
 mock:{catalog:MockCatalog;history:MockHistoryItem[]}|null;
};
type Props={active:boolean;script:LearnScript;scriptError?:{attempted:FuriganaMode;message:string}|null;onRetryScript?:(script:FuriganaMode)=>void;onFuriganaLockChange?:(locked:boolean)=>void;course:LearnCourseId;onCourseChange:(course:LearnCourseId)=>Promise<void>;aiConfigured:boolean;onOpenSettings:()=>void};

async function loadCourseBundle(course:LearnCourseId):Promise<CourseBundle>{
 if(course==='jlpt-n3'){
  const [state,grammarCatalog]=await Promise.all([
   window.obo.lexicon.state(course),
   window.obo.learn.catalog(course).catch(()=>null),
  ]);
  const initialUnitId=grammarCatalog?initialCatalogUnit(grammarCatalog):null;
  const vocabUnit=state.positions.vocabulary?.unitId??'U01';
  const kanjiUnit=state.positions.kanji?.unitId??'U01';
  const [grammarPreview,vocabulary,kanji]=await Promise.all([
   initialUnitId?window.obo.learn.previewUnit(course,initialUnitId).catch(()=>null):Promise.resolve(null),
   Promise.all([window.obo.lexicon.catalog('vocabulary',course),window.obo.lexicon.unit('vocabulary',vocabUnit,course)]).then(([catalog,unit])=>({catalog,unit})).catch(()=>null),
   Promise.all([window.obo.lexicon.catalog('kanji',course),window.obo.lexicon.unit('kanji',kanjiUnit,course)]).then(([catalog,unit])=>({catalog,unit})).catch(()=>null),
  ]);
  return {
   course,
   state,
   grammarCatalog,
   grammarPreview,
   vocabulary,
   kanji,
   readingCatalog:null,
   listeningCatalog:null,
   mock:null,
  };
 }
 const [state,grammarCatalog,readingCatalog,listeningCatalog,mockCatalog]=await Promise.all([
  window.obo.lexicon.state(course),
  window.obo.learn.catalog(course).catch(()=>null),
  window.obo.reading.catalog(course).catch(()=>null),
  window.obo.listening.catalog(course).catch(()=>null),
  window.obo.mock.catalog(course).catch(()=>null),
 ]);
 const initialUnitId=grammarCatalog?initialCatalogUnit(grammarCatalog):null;
 const vocabUnit=state.positions.vocabulary?.unitId??'U01';
 const kanjiUnit=state.positions.kanji?.unitId??'U01';
 const firstMockId=mockCatalog?.exams[0]?.id??null;
 const [grammarPreview,vocabulary,kanji,mockHistory]=await Promise.all([
  initialUnitId?window.obo.learn.previewUnit(course,initialUnitId).catch(()=>null):Promise.resolve(null),
  Promise.all([window.obo.lexicon.catalog('vocabulary',course),window.obo.lexicon.unit('vocabulary',vocabUnit,course)]).then(([catalog,unit])=>({catalog,unit})).catch(()=>null),
  Promise.all([window.obo.lexicon.catalog('kanji',course),window.obo.lexicon.unit('kanji',kanjiUnit,course)]).then(([catalog,unit])=>({catalog,unit})).catch(()=>null),
  firstMockId?window.obo.mock.history(firstMockId,course).catch(()=>[]):Promise.resolve([]),
 ]);
 return {
  course,
  state,
  grammarCatalog,
  grammarPreview,
  vocabulary,
  kanji,
  readingCatalog,
  listeningCatalog,
  mock:mockCatalog?{catalog:mockCatalog,history:mockHistory}:null,
 };
}

export default function LearnTracks(props:Props){
 const {t}=useLanguage();
 const [courses,setCourses]=useState<LearnCourseId[]|null>(null),[attempt,retry]=useState(0);
 const showCourseLoading=useDelayedFlag(!courses,120);
 useEffect(()=>{
  let alive=true;
  void window.obo.learn.courses().then(value=>{if(alive)setCourses(value);}).catch(()=>{if(alive)setCourses([]);});
  return()=>{alive=false;};
 },[attempt]);
 if(!courses)return showCourseLoading?<p role="status">{t('Menyiapkan Learn…','Loading Learn…')}</p>:null;
 if(!courses.length)return <div className="learn-error" role="alert"><p>{t('Materi Learn belum dapat dibuka.','Could not open the Learn materials.')}</p><button className="secondary-button" onClick={()=>{setCourses(null);retry(n=>n+1);}}>{t('Coba lagi','Try again')}</button></div>;
 const course=courses.includes(props.course)?props.course:courses[0];
 return <TrackWorkspace {...props} course={course} courses={courses}/>;
}

type WorkspaceProps=Props & {courses:LearnCourseId[]};
function TrackWorkspace({active,script,scriptError,onRetryScript,onFuriganaLockChange,course,courses,onCourseChange,aiConfigured,onOpenSettings}:WorkspaceProps){
 const {t}=useLanguage();
 const tracks:{id:LearnTrack;label:string}[]=[{id:'grammar',label:'Grammar'},{id:'vocabulary',label:t('Kosakata','Vocabulary')},{id:'kanji',label:'Kanji'},{id:'reading',label:t('Membaca','Reading')},{id:'listening',label:t('Mendengarkan','Listening')},{id:'mock',label:t('Simulasi','Mock Test')}];
 const [bundle,setBundle]=useState<CourseBundle|null>(null),[courseDir,setCourseDir]=useState<SlideDirection>('fade'),[trackDir,setTrackDir]=useState<SlideDirection>('fade'),[leaving,setLeaving]=useState<{id:LearnTrack;dir:SlideDirection}|null>(null);
 const [courseError,setCourseError]=useState(''),[error,setError]=useState(''),[changing,setChanging]=useState(false),[busy,setBusy]=useState(false),[jump,setJump]=useState<{track:ItemTrack;unitId:string;itemId?:string;nonce:number}>(),[grammarJump,setGrammarJump]=useState<{id:string;nonce:number}>(),[readingExamLocked,setReadingExamLocked]=useState(false),[listeningExamLocked,setListeningExamLocked]=useState(false),[mockExamLocked,setMockExamLocked]=useState(false);
 const state=bundle?.state??null;
 const showStateLoading=useDelayedFlag(!bundle&&!error,120);
 const tabs=useRef(new Map<LearnTrack,HTMLButtonElement>()),tabListRef=useRef<HTMLDivElement>(null),tabPillRef=useRef<HTMLSpanElement>(null),lock=useRef(false),alive=useRef(true),leaveTimer=useRef<ReturnType<typeof setTimeout>|undefined>(undefined),courseEpoch=useRef(0),inFlightCourse=useRef<LearnCourseId|null>(null);
 const bundleRef=useRef<CourseBundle|null>(null);bundleRef.current=bundle;
 useSlidingIndicator(tabListRef,tabPillRef,state?.selected??null);

 async function loadCourse(target:LearnCourseId){
  const epoch=++courseEpoch.current;
  inFlightCourse.current=target;
  setError('');
  try{
   const next=await loadCourseBundle(target);
   if(!alive.current||courseEpoch.current!==epoch)return;
   const prev=bundleRef.current?.course;
   setCourseDir(prev&&prev!==target?(courseOrder[target]>=courseOrder[prev]?'forward':'back'):'fade');
   setTrackDir('fade');
   setLeaving(null);
   setBundle(next);
  }catch(e){
   if(alive.current&&courseEpoch.current===epoch)setError(String(e));
  }finally{
   if(courseEpoch.current===epoch)inFlightCourse.current=null;
  }
 }

 useEffect(()=>{alive.current=true;return()=>{alive.current=false;clearTimeout(leaveTimer.current);};},[]);
 useEffect(()=>{
  if(bundleRef.current?.course===course||inFlightCourse.current===course)return;
  void loadCourse(course);
 },[course]);

 async function selectCourse(next:LearnCourseId){
  const activeCourse=bundleRef.current?.course??course;
  if(next===activeCourse||changing)return;
  const epoch=++courseEpoch.current;
  inFlightCourse.current=next;
  setChanging(true);setCourseError('');setError('');
  try{
   const [,nextBundle]=await Promise.all([onCourseChange(next),loadCourseBundle(next)]);
   if(!alive.current||courseEpoch.current!==epoch)return;
   const prev=bundleRef.current?.course;
   setCourseDir(prev&&prev!==next?(courseOrder[next]>=courseOrder[prev]?'forward':'back'):'fade');
   setTrackDir('fade');
   setLeaving(null);
   setBundle(nextBundle);
  }catch(e){
   if(alive.current&&courseEpoch.current===epoch)setCourseError(String(e));
  }finally{
   if(courseEpoch.current===epoch)inFlightCourse.current=null;
   if(alive.current)setChanging(false);
  }
 }

 async function select(track:LearnTrack,unitId?:string){
  const currentBundle=bundleRef.current;
  if(lock.current||!currentBundle)return;
  const activeCourse=currentBundle.course;
  lock.current=true;setBusy(true);setError('');
  try{
   if(unitId&&(track==='vocabulary'||track==='kanji'))await window.obo.lexicon.position(track,{view:'unit',unitId},activeCourse);
   await window.obo.lexicon.select(track,activeCourse);
   if(alive.current&&bundleRef.current?.course===activeCourse){
    const prev=bundleRef.current.state.selected;
    if(prev&&prev!==track){
     const dir:SlideDirection=trackOrder[track]>=trackOrder[prev]?'forward':'back';
     setTrackDir(dir);clearTimeout(leaveTimer.current);
     if(!prefersReducedMotion()){setLeaving({id:prev,dir});leaveTimer.current=setTimeout(()=>{if(alive.current)setLeaving(null);},180);}else setLeaving(null);
    }
    setBundle(b=>b&&b.course===activeCourse?{...b,state:{...b.state,selected:track}}:b);
    if(unitId&&(track==='vocabulary'||track==='kanji'))setJump({track,unitId,nonce:Date.now()});
   }
  }catch(e){if(alive.current)setError(String(e));}finally{lock.current=false;if(alive.current)setBusy(false);}
 }

 function openGrammarObjective(objectiveId:string){
  setGrammarJump({id:objectiveId,nonce:Date.now()});
  void select('grammar');
 }

 async function openKanjiItem(kanjiId:string){
  const currentBundle=bundleRef.current;
  if(!currentBundle)return;
  try{
   const kanji=await window.obo.lexicon.item('kanji',kanjiId,currentBundle.course);
   await window.obo.lexicon.position('kanji',{view:'item',unitId:kanji.unitId,itemId:kanji.id},currentBundle.course);
   await select('kanji');
   if(alive.current&&bundleRef.current?.course===currentBundle.course){
    setJump({track:'kanji',unitId:kanji.unitId,itemId:kanji.id,nonce:Date.now()});
   }
  }catch(e){
   if(alive.current)setError(String(e));
  }
 }

 async function openVocabularyItem(vocabId:string){
  const currentBundle=bundleRef.current;
  if(!currentBundle)return;
  try{
   const word=await window.obo.lexicon.item('vocabulary',vocabId,currentBundle.course);
   const unit=await window.obo.lexicon.unit('vocabulary',word.unitId,currentBundle.course);
   const ownerBatch=unit.batches.find(b=>b.itemIds.includes(word.id));
   const nextPos=ownerBatch
    ?{view:'batch' as const,unitId:word.unitId,contextId:ownerBatch.id,itemId:word.id}
    :{view:'item' as const,unitId:word.unitId,itemId:word.id};
   await window.obo.lexicon.position('vocabulary',nextPos,currentBundle.course);
   await select('vocabulary');
   if(alive.current&&bundleRef.current?.course===currentBundle.course){
    setJump({track:'vocabulary',unitId:word.unitId,itemId:word.id,nonce:Date.now()});
   }
  }catch(e){
   if(alive.current)setError(String(e));
  }
 }

 function key(event:KeyboardEvent<HTMLButtonElement>,index:number){const count=tracks.length;const n=event.key==='ArrowRight'?(index+1)%count:event.key==='ArrowLeft'?(index+count-1)%count:event.key==='Home'?0:event.key==='End'?count-1:null;if(n===null)return;event.preventDefault();if(!lock.current){void select(tracks[n].id);tabs.current.get(tracks[n].id)?.focus();}}

 const shownCourse=bundle?.course??course;
 const furiganaLocked=(readingExamLocked&&state?.selected==='reading')||(listeningExamLocked&&state?.selected==='listening')||(mockExamLocked&&state?.selected==='mock');
 useEffect(()=>{onFuriganaLockChange?.(furiganaLocked);},[furiganaLocked,onFuriganaLockChange]);
 useEffect(()=>()=>{onFuriganaLockChange?.(false);},[onFuriganaLockChange]);
 return <LearnScriptContext.Provider value={furiganaLocked?'kanji':script}><div className="learn-tracks">
  {courseError&&<p className="learn-error" role="alert">{t('Level belum dapat dibuka.','Could not open this level.')} {courseError}</p>}
  <div className="learn-track-header">
   {courses.length>1&&<div className="learn-course-select" role="group" aria-label={t('Level JLPT','JLPT level')}>
    {courses.map(value=><button type="button" key={value} className="secondary-button" disabled={changing} aria-pressed={shownCourse===value} onClick={()=>void selectCourse(value)}>{courseLevel(value)}</button>)}
   </div>}
   <div ref={tabListRef} className="learn-track-tabs" data-loading={!state||undefined} role="tablist" aria-label={t('Bagian Learn','Learn tracks')}><span ref={tabPillRef} className="sliding-pill" aria-hidden="true"/>{tracks.map((track,index)=><button key={track.id} ref={el=>{if(el)tabs.current.set(track.id,el);}} role="tab" id={`track-tab-${track.id}`} aria-controls={`track-panel-${track.id}`} aria-selected={state?.selected===track.id} tabIndex={state?.selected===track.id?0:-1} disabled={busy||!state} onClick={()=>void select(track.id)} onKeyDown={event=>key(event,index)}>{track.label}</button>)}</div>
  </div>
  {scriptError&&<div className="learn-error learn-script-error" role="alert"><p>{t('Pengaturan furigana belum tersimpan.','Furigana preference could not be saved.')} {scriptError.message}</p><button className="secondary-button" onClick={()=>onRetryScript?.(scriptError.attempted)}>{t('Coba simpan lagi','Try saving again')}</button></div>}
  {error&&<div className="learn-error" role="alert"><p>{t('Bagian Learn belum dapat dibuka.','Could not open the Learn workspace.')} {error}</p><button className="secondary-button" onClick={()=>state?void select(state.selected):void loadCourse(course)}>{t('Coba lagi','Try again')}</button></div>}
  {showStateLoading&&<p role="status">{t('Menyiapkan Learn…','Loading Learn…')}</p>}
  {bundle&&<div key={bundle.course} className="learn-course-view" data-dir={courseDir}><div className="learn-track-stage">{tracks.map(track=>{const selected=bundle.state.selected===track.id,isLeaving=leaving?.id===track.id&&!selected;const n3Unavailable=bundle.course==='jlpt-n3'&&((track.id==='vocabulary'&&!bundle.vocabulary)||(track.id==='kanji'&&!bundle.kanji)||(track.id==='reading'&&!bundle.readingCatalog)||(track.id==='listening'&&!bundle.listeningCatalog)||(track.id==='mock'&&!bundle.mock));return <div className={`learn-track-view${isLeaving?' is-leaving':''}`} data-dir={selected?trackDir:isLeaving?leaving.dir:undefined} role="tabpanel" tabIndex={-1} key={track.id} id={`track-panel-${track.id}`} aria-labelledby={`track-tab-${track.id}`} aria-hidden={!selected||undefined} hidden={!selected&&!isLeaving} inert={!selected}>
   {n3Unavailable?<section className="learn-page"><div className="learn-shell"><div className="learn-loading"><h2>{t(`JLPT N3 · ${track.label} sedang disiapkan`,`JLPT N3 · ${track.label} coming soon`)}</h2><p>{t('Kurikulum JLPT N3 saat ini mencakup 20 unit lengkap Grammar (140 pola + 4 review), Kosakata (1.200 kata), dan Kanji (350 huruf). Jalur Membaca, Mendengarkan, dan Simulasi akan ditambahkan bertahap.','The JLPT N3 curriculum currently covers all 20 units of Grammar (140 patterns + 4 reviews), Vocabulary (1,200 words), and Kanji (350 characters). Reading, Listening, and Mock Tests will follow incrementally.')}</p><button type="button" className="primary-button" onClick={()=>void select('grammar')}>{t('Buka Grammar N3','Open N3 Grammar')}</button></div></div></section>:track.id==='grammar'?<Grammar course={bundle.course} active={active&&selected} initialCatalog={bundle.grammarCatalog} initialUnitPreview={bundle.grammarPreview} jumpLesson={grammarJump} aiConfigured={aiConfigured} onOpenSettings={onOpenSettings}/>:track.id==='reading'?<Reading course={bundle.course} active={active&&selected} initialCatalog={bundle.readingCatalog} onOpenGrammar={openGrammarObjective} onExamLockChange={setReadingExamLocked}/>:track.id==='listening'?<Listening course={bundle.course} active={active&&selected} initialCatalog={bundle.listeningCatalog} onOpenGrammar={openGrammarObjective} onOpenSettings={onOpenSettings} onExamLockChange={setListeningExamLocked}/>:track.id==='mock'?<MockExam course={bundle.course} active={active&&selected} initialCatalog={bundle.mock?.catalog} initialHistory={bundle.mock?.history} onOpenGrammar={openGrammarObjective} onOpenSettings={onOpenSettings} onExamLockChange={setMockExamLocked}/>:<Lexicon course={bundle.course} track={track.id} active={active&&selected} initialPosition={bundle.state.positions[track.id]} initialCatalog={bundle[track.id]?.catalog} initialUnit={bundle[track.id]?.unit} jump={jump?.track===track.id?jump:undefined} onOpenKanji={track.id==='vocabulary'?id=>void openKanjiItem(id):undefined} onOpenVocabulary={track.id==='kanji'?id=>void openVocabularyItem(id):undefined}/>}
  </div>;})}</div></div>}
 </div></LearnScriptContext.Provider>;
}
