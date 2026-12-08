import {useContext,useEffect,useRef,useState} from 'react';
import {ArrowLeft,ArrowRight} from 'lucide-react';
import type {ItemTrack,TrackPosition,LexiconUnit,TrackCatalog,LexiconPractice,LexiconSearchHit} from './lexicon-shared';
import {courseLevel,type LearnCourseId,type LearnQuestion} from './learn-shared';
import {useLanguage} from './language';
import {Japanese,LearnScriptContext} from './LearnJapanese';
import Practice from './LearnPractice';
import CourseImportDialog from './CourseImportDialog';
import VocabularyHome from './VocabularyHome';
import KanjiHome from './KanjiHome';
import WordSpotlight from './WordSpotlight';
import KanjiReadingWorkspace from './KanjiReadingWorkspace';
import KanjiWriteDrill from './KanjiWriteDrill';
import {stopAllLexiconAudio} from './LexiconAudioButton';
import {useDelayedFlag,useExitPulse,type SlideDirection} from './motion';
import './kanji-spotlight.css';

const lexiconDepth=(view:TrackPosition['view'])=>view==='unit'?0:view==='practice'?2:1;

export default function Lexicon({course,track,active,initialPosition,initialCatalog,initialUnit,jump,onOpenKanji,onOpenVocabulary}:{course:LearnCourseId;track:ItemTrack;active:boolean;initialPosition?:TrackPosition;initialCatalog?:TrackCatalog|null;initialUnit?:LexiconUnit|null;jump?:{unitId:string;itemId?:string;nonce:number};onOpenKanji?:(kanjiId:string)=>void;onOpenVocabulary?:(vocabId:string)=>void}){
 const script=useContext(LearnScriptContext);
 const {language,t}=useLanguage();
 const [route,setRoute]=useState<TrackPosition>(initialPosition??{view:'unit',unitId:'U01'}),[viewDir,setViewDir]=useState<SlideDirection>('fade'),[itemDir,setItemDir]=useState<SlideDirection>('fade'),[catalog,setCatalog]=useState<TrackCatalog|null>(initialCatalog??null),[unit,setUnit]=useState<LexiconUnit|null>(initialUnit??null),[practice,setPractice]=useState<LexiconPractice|null>(null),[writeDrill,setWriteDrill]=useState<{unitId:string;unitTitle?:string;customTitle?:string;items:LexiconUnit['items']}|null>(null),[kanjiViewMode,setKanjiViewMode]=useState<'unit'|'map'>('unit'),[overviewRefresh,setOverviewRefresh]=useState(0),[error,setError]=useState(''),[busy,setBusy]=useState(false),[reading,setReading]=useState(false),[selection,setSelection]=useState<string[]>([]),[importIds,setImportIds]=useState<string[]|null>(null),[notice,setNotice]=useState(''),[focus,setFocus]=useState(0);
 const showInitialLoading=useDelayedFlag(!unit||!catalog,120);
 const importExiting=useExitPulse(!!importIds,160);
 const root=useRef<HTMLElement>(null),heading=useRef<HTMLHeadingElement>(null),version=useRef(0),alive=useRef(true),lock=useRef(false),wordChipFocus=useRef(false),skipInitialRefresh=useRef(Boolean(initialCatalog&&initialUnit&&initialUnit.unit.id===(initialPosition?.unitId??'U01')));
 const routeRef=useRef(route);routeRef.current=route;
 const unitRef=useRef(unit);unitRef.current=unit;
 const practiceRef=useRef(practice);practiceRef.current=practice;
 const pendingPractice=useRef<{context:string;fresh:boolean}|null>(null);
 const label=track==='vocabulary'?t('Kosakata','Vocabulary'):'Kanji',noun=track==='vocabulary'?t('kata','words'):'kanji';
 async function refresh(unitId=route.unitId){const id=++version.current;try{const [nextCatalog,nextUnit]=await Promise.all([window.obo.lexicon.catalog(track,course),window.obo.lexicon.unit(track,unitId,course)]);if(alive.current&&version.current===id){setCatalog(nextCatalog);setUnit(nextUnit);}}catch(error){if(alive.current&&version.current===id)throw error;}}
 useEffect(()=>{alive.current=true;return()=>{alive.current=false;version.current++;};},[]);
 useEffect(()=>{setError('');setSelection([]);setWriteDrill(null);},[route.unitId,route.view==='unit']);
 useEffect(()=>{if(skipInitialRefresh.current){skipInitialRefresh.current=false;return;}void refresh().catch(error=>{if(alive.current)setError(String(error));});},[route.unitId,route.view==='unit',language]);
 useEffect(()=>{if(!active)stopAllLexiconAudio();},[active]);
 useEffect(()=>{if(jump){pendingPractice.current=null;setWriteDrill(null);setRoute(jump.itemId?{view:'item',unitId:jump.unitId,itemId:jump.itemId}:{view:'unit',unitId:jump.unitId});setReading(false);setError('');}},[jump?.nonce]);
 useEffect(()=>{setReading(false);if(active){root.current?.scrollTo(0,0);const target=wordChipFocus.current?root.current?.querySelector<HTMLButtonElement>('.spotlight-word-nav button[aria-current="step"], .kanji-session-nav button[aria-current="step"]'):heading.current;target?.focus({preventScroll:true});}wordChipFocus.current=false;},[route.view,route.itemId,route.contextId,writeDrill?.unitId]);
 useEffect(()=>{let valid=true;if(route.view!=='practice'){setPractice(null);return;}if(!active||!route.contextId||practiceRef.current?.contextId===route.contextId)return;void loadPractice(route.contextId).then(p=>{if(valid)setPractice(p);}).catch(e=>{if(valid)setError(String(e));});return()=>{valid=false;};},[active,route.view,route.contextId]);
 const practiceId=practice?.id;
 useEffect(()=>{
  if(!practiceId)return;
  let current=true;
  void window.obo.lexicon.practice(practiceId,course).then(result=>{
   if(current)setPractice(previous=>previous?.id===result.id&&previous.answers.length<=result.answers.length?result:previous);
  }).catch(error=>{if(current)setError(String(error));});
  return()=>{current=false;};
 },[language,practiceId]);
 async function run(action:()=>Promise<void>){if(lock.current)return;lock.current=true;setBusy(true);setError('');try{await action();}catch(e){if(alive.current)setError(String(e));}finally{lock.current=false;if(alive.current)setBusy(false);}}
 async function navigate(next:TrackPosition){
  await window.obo.lexicon.position(track,next,course);
  if(!alive.current)return;
  const prev=routeRef.current;
  if(prev.view==='batch'&&next.view==='batch'&&prev.contextId===next.contextId&&prev.itemId!==next.itemId){
   const ids=unitRef.current?.batches.find(b=>b.id===next.contextId)?.itemIds??[];
   const prevIndex=prev.itemId?ids.indexOf(prev.itemId):-1,nextIndex=next.itemId?ids.indexOf(next.itemId):-1;
   setItemDir(nextIndex>=prevIndex?'forward':'back');
  }else if(prev.view!==next.view||prev.unitId!==next.unitId){
   setViewDir(lexiconDepth(next.view)>=lexiconDepth(prev.view)?'forward':'back');
   setItemDir('fade');
  }
  if(prev.view!==next.view||prev.itemId!==next.itemId||prev.contextId!==next.contextId)setReading(false);
  pendingPractice.current=null;setWriteDrill(null);setRoute(next);setNotice('');
 }
 async function loadPractice(context:string,fresh=false){
  const p=await window.obo.lexicon.start(track,context,fresh,course);
  if(pendingPractice.current?.context===context)pendingPractice.current.fresh=false;
  if(!context.endsWith('-VR')&&!context.endsWith('-WEAK')){
   await window.obo.lexicon.markRead(track,p.itemIds,course);
  }
  return p;
 }
 async function begin(context:string,fresh=false){await run(async()=>{pendingPractice.current={context,fresh};const p=await loadPractice(context,fresh);await navigate({view:'practice',unitId:route.unitId,contextId:context});if(alive.current){setPractice(p);setFocus(n=>n+1);}});}
 async function retry(){const pending=pendingPractice.current;if(pending){await begin(pending.context,pending.fresh);return;}await run(async()=>{await refresh();if(route.view==='practice'&&route.contextId)setPractice(await loadPractice(route.contextId));});}
 const batch=unit?.batches.find(b=>b.id===route.contextId),batchItems=batch?.itemIds.map(id=>unit!.items.find(i=>i.id===id)!)??[];
 const item=unit?.items.find(i=>i.id===route.itemId),current=item??batchItems[0];
 const questionSpotlight=route.view==='practice';
 const spotlight=track==='vocabulary'&&(route.view==='item'||route.view==='batch')&&!!current;
 const workspace=track==='kanji'&&(route.view==='item'||route.view==='batch')&&!!current;
 function stemReading(question:LearnQuestion){
  const owner=unit?.items.find(item=>item.id===question.id.split('-Q')[0]);
  if(!owner)return;
  const readings=new Set(owner.examples.filter(example=>example.word===question.stem).map(example=>example.reading).filter(Boolean));
  if(owner.term===question.stem&&owner.reading)readings.add(owner.reading);
  if(readings.size===1)return readings.values().next().value;
 }
 const openImport=(ids:string[])=>setImportIds(ids);
 const closeImport=()=>setImportIds(null);
 function openItemInCurrentUnit(id:string){
  const ownerBatch=unit?.batches.find(b=>b.itemIds.includes(id));
  if(ownerBatch)void run(()=>navigate({view:'batch',unitId:route.unitId,contextId:ownerBatch.id,itemId:id}));
  else void run(()=>navigate({view:'item',unitId:route.unitId,itemId:id}));
 }
 function openKanjiItem(itemId:string,targetUnitId:string){
  if(targetUnitId===route.unitId){openItemInCurrentUnit(itemId);return;}
  void run(()=>navigate({view:'item',unitId:targetUnitId,itemId}));
 }
 async function startSmartWriteDrill(ids:string[],title:string){
  if(!ids.length||!window.obo.lexicon.itemsByIds)return;
  await run(async()=>{
   const loaded=await window.obo.lexicon.itemsByIds!('kanji',ids,course);
   if(alive.current&&loaded.length){
    const lvl=courseLevel(course);
    setWriteDrill({unitId:route.unitId,unitTitle:t(`Lintas unit JLPT ${lvl}`,`Across JLPT ${lvl} units`),customTitle:title,items:loaded});
   }
  });
 }
 function openSearchHit(hit:LexiconSearchHit){
  if(hit.batchId)void run(()=>navigate({view:'batch',unitId:hit.unitId,contextId:hit.batchId,itemId:hit.id}));
  else void run(()=>navigate({view:'item',unitId:hit.unitId,itemId:hit.id}));
 }
 const words=unit&&<><div className="lexicon-list-heading"><h3>{unit.items.length} {noun}</h3>{selection.length>0&&<button className="primary-button" disabled={busy} onClick={()=>openImport(selection)}>{t(`Tambah ${selection.length} ke Hafalan`,`Add ${selection.length} to Flashcards`)}</button>}</div>
  <div className="lexicon-items">{unit.items.map(value=><div className="lexicon-item" key={value.id}>{value.available&&<label className="lexicon-select"><input type="checkbox" aria-label={t(`Pilih ${value.term} untuk Hafalan`,`Select ${value.term} for Flashcards`)} checked={selection.includes(value.id)} onChange={e=>setSelection(ids=>e.target.checked?[...ids,value.id]:ids.filter(id=>id!==value.id))}/></label>}<button className="lexicon-item-open" disabled={busy} aria-label={`${value.available?t('Pelajari','Study'):t('Lihat','View')} ${value.term}`} onClick={()=>void run(()=>navigate({view:'item',unitId:route.unitId,itemId:value.id}))}><strong><Japanese text={value.term} reading={value.reading}/></strong><span lang={value.available?language:'en'}>{value.meaning}</span>{value.available?<small>{unit.progress[value.id].completed?t('Selesai dipelajari','Completed'):unit.progress[value.id].read?t('Sudah dibaca','Read'):t('Belum dipelajari','Not studied')}</small>:<small lang="ja">{value.reading}</small>}<ArrowRight size={16}/></button></div>)}</div></>;
 const missedItemIds=practice?Array.from(new Set(
  practice.answers
   .filter(a=>!a.correct)
   .map(a=>a.objectiveId??a.questionId.split('-Q')[0])
   .filter(id=>practice.itemIds.includes(id))
 )):[];
 const isSpecialReview=Boolean(practice&&(practice.contextId.endsWith('-VR')||practice.contextId.endsWith('-WEAK')));
 const writeDrillActive=track==='kanji'&&route.view==='unit'&&Boolean(writeDrill&&writeDrill.unitId===route.unitId);
 return <LearnScriptContext.Provider value={script==='kana'?'kanji':script}><section ref={root} className={`learn-page lexicon-page ${route.view==='unit'&&!writeDrillActive?(track==='vocabulary'?'vocabulary-page':'kanji-home-page'):''} ${spotlight?'word-spotlight-page':''} ${workspace||writeDrillActive?'kanji-workspace-page':''} ${questionSpotlight?'question-spotlight-page':''} ${questionSpotlight&&track==='kanji'?'kanji-spotlight-page':''}`} aria-label={`Learn ${label}`}><div className="learn-shell lexicon-shell">
  {route.view!=='unit'&&!spotlight&&!workspace&&(!questionSpotlight||!practice)&&<div className="learn-breadcrumb"><button className="text-button" disabled={busy} onClick={()=>void run(()=>navigate({view:'unit',unitId:route.unitId}))}><ArrowLeft size={15}/>{t('Kembali ke unit','Back to unit')}</button><span>{label} · Unit {route.unitId.slice(1)}</span></div>}
  {error&&<div className="learn-error" role="alert"><p>{error}</p><button className="secondary-button" disabled={busy} onClick={()=>void retry()}>{t('Coba lagi','Try again')}</button></div>}
  {notice&&<p className="lexicon-notice" role="status">{notice}</p>}
   {!unit||!catalog?(showInitialLoading?<p role="status">{t(`Menyiapkan ${label.toLowerCase()}…`,`Loading ${label.toLowerCase()}…`)}</p>:null):<div key={`${route.view}:${route.unitId}:${route.contextId??''}:${writeDrillActive?'write':''}`} data-dir={viewDir} className="lexicon-view">{writeDrillActive&&writeDrill?<KanjiWriteDrill key={`${writeDrill.unitId}:${writeDrill.customTitle??'unit'}`} course={course} unitId={unit.unit.id} unitTitle={writeDrill.unitTitle??unit.unit.title} customTitle={writeDrill.customTitle} items={writeDrill.items} busy={busy} active={active} headingRef={heading} onBack={()=>setWriteDrill(null)} onImport={ids=>openImport(ids)} onOpenKanjiItem={id=>{const target=writeDrill.items.find(i=>i.id===id);setWriteDrill(null);if(target)openKanjiItem(target.id,target.unitId);else openItemInCurrentUnit(id);}}/>:route.view==='unit'?(track==='vocabulary'?<VocabularyHome key={route.unitId} course={course} level={courseLevel(course)} catalog={catalog} detail={unit} unitId={route.unitId} words={words} busy={busy} headingRef={heading} onUnit={id=>void run(()=>navigate({view:'unit',unitId:id}))} onOpenSearchHit={openSearchHit} onUnitReview={()=>void begin(`${route.unitId}-VR`)} onWeakPractice={()=>void begin(`${route.unitId}-WEAK`)} onSession={selected=>{const completed=selected.itemIds.every(id=>unit.progress[id].completed);if(selected.practiceStarted&&!completed)void begin(selected.id);else{const id=selected.itemIds.find(id=>!unit.progress[id].read)??selected.itemIds.find(id=>!unit.progress[id].completed)??selected.itemIds[0];void run(()=>navigate({view:'batch',unitId:route.unitId,contextId:selected.id,itemId:id}));}}}/>:<KanjiHome key={route.unitId} course={course} level={courseLevel(course)} catalog={catalog} detail={unit} unitId={route.unitId} words={words} busy={busy} headingRef={heading} viewMode={kanjiViewMode} onViewModeChange={setKanjiViewMode} refreshNonce={overviewRefresh} onUnit={id=>void run(()=>navigate({view:'unit',unitId:id}))} onOpenSearchHit={openSearchHit} onUnitReview={()=>void begin(`${route.unitId}-VR`)} onWeakPractice={()=>void begin(`${route.unitId}-WEAK`)} onWriteDrill={()=>setWriteDrill({unitId:unit.unit.id,items:unit.items})} onOpenKanjiItem={openKanjiItem} onStartSmartWriteDrill={(ids,title)=>void startSmartWriteDrill(ids,title)} onImportToFlashcards={ids=>openImport(ids)} onSession={selected=>{const completed=selected.itemIds.every(id=>unit.progress[id].completed);if(selected.practiceStarted&&!completed)void begin(selected.id);else{const id=selected.itemIds.find(id=>!unit.progress[id].read)??selected.itemIds.find(id=>!unit.progress[id].completed)??selected.itemIds[0];void run(()=>navigate({view:'batch',unitId:route.unitId,contextId:selected.id,itemId:id}));}}}/>):spotlight&&current?<WordSpotlight course={course} item={current} direction={itemDir} unitTitle={unit.unit.title} progress={unit.progress[current.id]} reading={reading} busy={busy} headingRef={heading} session={route.view==='batch'&&batch?{title:batch.title,items:batchItems}:undefined} onBack={()=>void run(()=>navigate({view:'unit',unitId:route.unitId}))} onReading={()=>setReading(value=>!value)} onImport={()=>openImport([current.id])} onWord={(id,keyboard)=>{if(lock.current)return;wordChipFocus.current=!!keyboard;void run(()=>navigate({...route,itemId:id}));}} onOpenItem={openItemInCurrentUnit} onOpenKanji={onOpenKanji} onSessionPractice={()=>batch&&void begin(batch.id)}/>:workspace&&current?<KanjiReadingWorkspace course={course} item={current} direction={itemDir} unitTitle={unit.unit.title} progress={unit.progress[current.id]} busy={busy} active={active} headingRef={heading} session={route.view==='batch'&&batch?{title:batch.title,items:batchItems}:undefined} onBack={()=>void run(()=>navigate({view:'unit',unitId:route.unitId}))} onImport={()=>openImport([current.id])} onKanji={(id,keyboard)=>{if(lock.current)return;wordChipFocus.current=!!keyboard;void run(()=>navigate({...route,itemId:id}));}} onOpenKanjiItem={openKanjiItem} onOpenVocabulary={onOpenVocabulary} onSessionPractice={()=>batch&&void begin(batch.id)}/>:route.view==='practice'?<>
    {(!questionSpotlight||!practice)&&<h1 ref={heading} tabIndex={-1} className="lexicon-practice-title">{practice?.title??t('Menyiapkan latihan…','Loading practice…')}</h1>}
    {practice&&<><Practice key={practice.id} practice={practice} recap={isSpecialReview?{backLabel:t('Kembali ke unit','Back to unit'),onBack:()=>void run(()=>navigate({view:'unit',unitId:route.unitId})),bestScore:practice.contextId.endsWith('-VR')?(unit.unitReview?.best??null):null,missedCount:missedItemIds.length,onImportMissed:missedItemIds.length>0?()=>openImport(missedItemIds):undefined,onImportAll:()=>openImport(practice.itemIds)}:undefined} spotlight={questionSpotlight?{context:isSpecialReview?practice.title:`Unit ${route.unitId.slice(1)} · ${practice.title}`,headingRef:heading,onExit:()=>void run(()=>navigate({view:'unit',unitId:route.unitId})),onImport:()=>openImport(practice.itemIds),...(missedItemIds.length>0&&missedItemIds.length<practice.itemIds.length?{missedCount:missedItemIds.length,onImportMissed:()=>openImport(missedItemIds)}:missedItemIds.length>0&&isSpecialReview?{missedCount:missedItemIds.length,onImportMissed:()=>openImport(missedItemIds)}:{})}:undefined} onOpenObjective={isSpecialReview?id=>openItemInCurrentUnit(id):undefined} label={isSpecialReview?(practice.contextId.endsWith('-VR')?(track==='kanji'?t('Mini-review kanji','Kanji mini-review'):t('Mini-review kosakata','Vocabulary mini-review')):(track==='kanji'?t('Drill kanji lemah','Weak-kanji drill'):t('Drill kata lemah','Weak-word drill'))):t(`Latihan ${label.toLowerCase()}`,`${label} practice`)} active={active} busy={busy} focusRequest={focus} stemReading={stemReading} onRestart={()=>void begin(practice.contextId,true)} onAnswer={(questionId,payload)=>void run(async()=>{const result=await window.obo.lexicon.answer({sessionId:practice.id,courseId:course,questionId,...(payload.optionId?{optionId:payload.optionId}:{}),...(payload.inputs?{inputs:payload.inputs}:{}),submissionId:crypto.randomUUID()});if(alive.current)setPractice(result);await refresh();})}/>
    {practice.completed&&!questionSpotlight&&<div className="lexicon-item-actions"><button className="secondary-button" disabled={busy} onClick={()=>openImport(practice.itemIds)}>{t('Tambah ke Hafalan','Add to Flashcards')}</button></div>}</>}
  </>:<p>{t('Materi tidak ditemukan. Kembali ke unit untuk memilih materi lain.','Lesson unavailable. Return to the unit to choose another lesson.')}</p>}</div>}
 </div>{importIds&&<CourseImportDialog course={course} track={track} ids={importIds} context={writeDrillActive?t(`Latih tulis Unit ${unit?.unit.id.slice(1)??''}`,`Unit ${unit?.unit.id.slice(1)??''} write drill`):route.view==='practice'?practice?.title:batch?.title} onClose={closeImport} onSaved={message=>{setImportIds(null);setNotice(message);setOverviewRefresh(n=>n+1);void refresh().catch(()=>{});}}/>}{importExiting&&<div className="backdrop-exit-ghost" aria-hidden="true"/>}</section></LearnScriptContext.Provider>;
}
