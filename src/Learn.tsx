import { useContext, useEffect, useRef, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { courseLevel, type LearnCatalog, type LearnCourseId, type LearnLesson, type LearnPractice, type LearnProgress, type LearnQuestion, type LearnUnitDetail, type LearnUnitPreview } from './learn-shared';
import './learn.css';
import CurriculumIndex from './LearnCatalog';
import UnitWorkspace from './LearnUnit';
import Practice from './LearnPractice';
import GuidedLesson from './LearnLesson';
import ShunkanSakubunView from './ShunkanSakubunView';
import MiniScenarioView from './MiniScenarioView';
import {ParallelScale} from './ComparisonQuantityPanels';
import {LearnScriptContext,LessonText} from './LearnJapanese';
import {useLearnTokenizerStatus,retryLearnTokenizer} from './learn-tokenizer';
import {useLanguage} from './language';
import {useDelayedFlag,type SlideDirection} from './motion';
type Route={kind:'catalog'}|{kind:'unit';id:string}|{kind:'lesson';id:string}|{kind:'review';id:string}|{kind:'shunkan';id:string}|{kind:'scenario';id:string};
const routeKey=(route:Route)=>'id' in route?`${route.kind}:${route.id}`:route.kind;
const routeDepth=(route:Route)=>route.kind==='catalog'?0:route.kind==='unit'?1:2;
const message=(e:unknown)=>String(e instanceof Error?e.message:e).replace(/^Error invoking remote method '[^']+': Error: /,'');
export default function Learn({active,course,initialCatalog,initialUnitPreview,jumpLesson,aiConfigured,onOpenSettings}:{active:boolean;course:LearnCourseId;initialCatalog?:LearnCatalog|null;initialUnitPreview?:LearnUnitPreview|null;jumpLesson?:{id:string;nonce:number};aiConfigured:boolean;onOpenSettings:()=>void}){
  const {t,language}=useLanguage();
  const level=courseLevel(course);
  const [catalog,setCatalog]=useState<LearnCatalog|null>(initialCatalog??null),[route,setRoute]=useState<Route>({kind:'catalog'}),[displayedRoute,setDisplayedRoute]=useState<Route>({kind:'catalog'}),[routeDir,setRouteDir]=useState<SlideDirection>('fade'),[unit,setUnit]=useState<LearnUnitDetail|null>(null),[lesson,setLesson]=useState<LearnLesson|null>(null),[practice,setPractice]=useState<LearnPractice|null>(null),[error,setError]=useState(''),[loading,setLoading]=useState(!initialCatalog),[busy,setBusy]=useState(false);
  const showLoading=useDelayedFlag(loading,140);
  const epoch=useRef(0),root=useRef<HTMLElement>(null),lock=useRef(false),displayedRef=useRef(displayedRoute);
  displayedRef.current=displayedRoute;
  const [practiceFocusRequest,setPracticeFocusRequest]=useState(0);
  const script=useContext(LearnScriptContext);
  const renderedLanguage=useRef(language);
  const tokenizerStatus=useLearnTokenizerStatus();
  const fail=(e:unknown)=>setError(message(e));
  const progress=catalog?.progress;
  function updateProgress(value:LearnProgress){setCatalog(c=>c?{...c,progress:value}:c);}
  async function loadCatalog(){setLoading(true);setError('');try{setCatalog(await window.obo.learn.catalog(course));}catch(e){fail(e);}finally{setLoading(false);}}
  useEffect(()=>{if(!initialCatalog)void loadCatalog();},[]);
  useEffect(()=>{if(jumpLesson)setRoute({kind:'lesson',id:jumpLesson.id});},[jumpLesson?.nonce]);
  useEffect(()=>{
    if(renderedLanguage.current===language)return;
    renderedLanguage.current=language;
    let current=true;
    // Refresh translated data without remounting the workspace or saving another attempt.
    const localizedRoute=route.kind==='lesson'?window.obo.learn.previewLesson(course,route.id):
      (route.kind==='unit'||route.kind==='shunkan'||route.kind==='scenario')?window.obo.learn.unit(course,route.id):null;
    void Promise.all([window.obo.learn.catalog(course),localizedRoute]).then(([next,data])=>{
      if(!current)return;
      setCatalog(next);
      if(data&&'questionCount' in data)setLesson(previous=>previous?.id===data.id?data:previous);
      else if(data)setUnit(previous=>previous?.unit.id===data.unit.id?data:previous);
    }).catch(error=>{if(current)fail(error);});
    return()=>{current=false;};
  },[language,route]);
  const practiceId=practice?.id;
  useEffect(()=>{
    if(!practiceId)return;
    let current=true;
    void window.obo.learn.practice(practiceId,course).then(result=>{
      if(current)setPractice(previous=>previous?.id===result.id&&previous.answers.length<=result.answers.length?result:previous);
    }).catch(error=>{if(current)fail(error);});
    return()=>{current=false;};
  },[language,practiceId]);
  useEffect(()=>{
    const id=++epoch.current;setError('');
    if(route.kind==='catalog'){
      if(displayedRef.current.kind!=='catalog'){
        setRouteDir(routeDepth(route)>=routeDepth(displayedRef.current)?'forward':'back');
        setPractice(null);setLesson(null);setUnit(null);setDisplayedRoute(route);root.current?.scrollTo(0,0);
      }
      if(catalog)setLoading(false);
      return;
    }
    const run=async()=>{
      setLoading(true);
      try{
        let nextUnit:LearnUnitDetail|null=null,nextLesson:LearnLesson|null=null,nextPractice:LearnPractice|null=null;
        if(route.kind==='unit'||route.kind==='shunkan'||route.kind==='scenario')nextUnit=await window.obo.learn.unit(course,route.id);
        if(route.kind==='lesson')nextLesson=await window.obo.learn.lesson(course,route.id);
        if(route.kind==='review')nextPractice=await window.obo.learn.startPractice(course,route.id);
        const data=await window.obo.learn.progress(course);
        if(epoch.current!==id)return;
        setRouteDir(routeDepth(route)>=routeDepth(displayedRef.current)?'forward':'back');
        setUnit(nextUnit);setLesson(nextLesson);setPractice(nextPractice);updateProgress(data);setDisplayedRoute(route);root.current?.scrollTo(0,0);
      }catch(e){
        if(epoch.current===id){setUnit(null);setLesson(null);setPractice(null);setDisplayedRoute(route);fail(e);}
      }finally{
        if(epoch.current===id)setLoading(false);
      }
    };
    void run();return()=>{epoch.current++;};
  },[route]);
  function go(next:Route){if(lock.current)return;setRoute(next);}
  async function mutate(action:()=>Promise<void>){if(lock.current)return;lock.current=true;setBusy(true);setError('');try{await action();}catch(e){fail(e);}finally{lock.current=false;setBusy(false);}}
  async function start(id:string,fresh=false){await mutate(async()=>{const next=await window.obo.learn.startPractice(course,id,fresh);if(route.kind==='lesson'&&!catalog?.progress.objectives[next.contextId]?.read)updateProgress(await window.obo.learn.markRead(course,next.contextId));setPractice(next);setPracticeFocusRequest(n=>n+1);});}
  const activeRoute=displayedRoute;
  const unitReview=activeRoute.kind==='review'?catalog?.unitReviews?.find(r=>r.id===activeRoute.id):undefined;
  const reviewScore=activeRoute.kind==='review'?(unitReview?progress?.unitReviews?.[activeRoute.id]:progress?.reviews[activeRoute.id]):undefined;
  const heading=activeRoute.kind==='catalog'?'Learn · Grammar Jepang':activeRoute.kind==='unit'?unit?.unit.title:activeRoute.kind==='lesson'?lesson?.title:unitReview?.title??catalog?.reviews.find(r=>r.id===activeRoute.id)?.title??practice?.title;
  const backTarget=activeRoute.kind==='lesson'&&lesson?{kind:'unit' as const,id:lesson.unitId}:(activeRoute.kind==='shunkan'||activeRoute.kind==='scenario')?{kind:'unit' as const,id:activeRoute.id}:unitReview?{kind:'unit' as const,id:unitReview.unitId}:{kind:'catalog' as const};
  const backLabel=activeRoute.kind==='lesson'||activeRoute.kind==='shunkan'||activeRoute.kind==='scenario'||unitReview?t('Kembali ke unit','Back to unit'):t('Semua unit','All units');
  return <section ref={root} className={`learn-page ${activeRoute.kind==='catalog'?'curriculum-page':activeRoute.kind==='unit'?'unit-page':''}`} aria-label="Learn Grammar" tabIndex={0} aria-busy={loading}>
    <div className={`learn-shell ${activeRoute.kind==='catalog'?'curriculum-shell':activeRoute.kind==='unit'?'unit-shell':activeRoute.kind==='lesson'||activeRoute.kind==='shunkan'||activeRoute.kind==='scenario'?'lesson-shell':''}`}>
      {activeRoute.kind!=='catalog'&&<div className="learn-breadcrumb"><button className="text-button" disabled={busy} onClick={()=>go(backTarget)}><ArrowLeft size={15}/>{backLabel}</button><span>LEARN / {level}{' / '+('id' in activeRoute?activeRoute.id:'')}</span></div>}
      {error&&<div className="learn-error" role="alert"><p>{error}</p><button className="secondary-button" onClick={()=>route.kind==='catalog'?void loadCatalog():setRoute({...route})}>{t("Coba lagi","Try again")}</button></div>}
      {script==='kana'&&tokenizerStatus.error&&<div className="learn-error" role="alert"><p>{t("Pemisahan kata belum tersedia. Teks Kana tetap dapat dibaca.","Word spacing is unavailable. Kana remains readable.")}</p><button className="secondary-button" onClick={retryLearnTokenizer}>{t("Coba pisahkan lagi","Retry spacing")}</button></div>}
      {showLoading?<div className="learn-loading" role="status">{t("Menyiapkan ruang belajar…","Loading the lesson workspace…")}</div>:!catalog?(loading?null:<div className="learn-loading">{t("Materi belum dapat dibuka.","Could not open the lesson.")}</div>):<div key={routeKey(activeRoute)} data-dir={routeDir} className="learn-route-view">
      {activeRoute.kind==='catalog'?<CurriculumIndex catalog={catalog} initialPreview={initialUnitPreview} onUnit={id=>go({kind:'unit',id})} onLesson={id=>go({kind:'lesson',id})} onReview={id=>go({kind:'review',id})}/>:activeRoute.kind==='unit'&&unit?<UnitWorkspace key={unit.unit.id} detail={unit} progress={catalog.progress} onLesson={id=>go({kind:'lesson',id})} onUnitReview={id=>go({kind:'review',id})} onShunkan={id=>go({kind:'shunkan',id})} onScenario={id=>go({kind:'scenario',id})}/>:activeRoute.kind==='shunkan'&&unit?.shunkan?<ShunkanSakubunView key={unit.unit.id} courseId={course} level={level} deck={unit.shunkan} hasScenario={Boolean(unit.scenario)} onOpenScenario={()=>go({kind:'scenario',id:unit.unit.id})} onOpenLesson={id=>go({kind:'lesson',id})} onBack={()=>go({kind:'unit',id:unit.unit.id})}/>:activeRoute.kind==='scenario'&&unit?.scenario?<MiniScenarioView key={unit.unit.id} courseId={course} level={level} detail={unit} scenario={unit.scenario} ai={{active:active&&routeKey(route)===routeKey(activeRoute),configured:aiConfigured,onOpenSettings}} onOpenLesson={id=>go({kind:'lesson',id})} onBack={()=>go({kind:'unit',id:unit.unit.id})}/>:activeRoute.kind==='lesson'&&lesson?<GuidedLesson key={lesson.id} level={level} lesson={lesson} progress={catalog.progress.objectives[lesson.id]} active={active} busy={busy} practice={practice} focusRequest={practiceFocusRequest} onBack={()=>go({kind:'unit',id:lesson.unitId})} onStart={()=>void start(lesson.id)} onRestart={()=>void start(lesson.id,true)} onAnswer={(questionId,payload)=>{if(practice)void mutate(async()=>{const result=await window.obo.learn.answer({sessionId:practice.id,courseId:course,questionId,...payload,submissionId:crypto.randomUUID()});setPractice(result.practice);updateProgress(result.progress);});}} onLesson={id=>go({kind:'lesson',id})} onUnitReview={id=>go({kind:'review',id})} ai={{course,active:active&&routeKey(route)===routeKey(activeRoute),configured:aiConfigured,onOpenSettings}}/>:activeRoute.kind==='review'&&practice?<>
        <header className="learn-detail-heading"><h1>{heading&&<LessonText text={heading}/>}</h1><p>{unitReview?t(`${practice.questions.length} soal campur dari Unit ${unitReview.unitId.slice(1)}. Materi terkait baru ditampilkan setelah menjawab.`,`${practice.questions.length} mixed questions from Unit ${unitReview.unitId.slice(1)}. Related lessons appear only after you submit an answer.`):t(`${practice.questions.length} soal dari unit yang telah diperkenalkan. Boleh diulang kapan saja.`,`${practice.questions.length} questions from earlier units. You can try again at any time.`)}</p><span>{t('Nilai terakhir','Latest score')}: {reviewScore?.latest??'—'} · {t('Terbaik','Best')}: {reviewScore?.best??'—'}</span></header>
        <Practice key={practice.id} practice={practice} focusRequest={practiceFocusRequest} busy={busy} active={active} label={unitReview?t(`Mini-review Unit ${unitReview.unitId.slice(1)}`,`Unit ${unitReview.unitId.slice(1)} mini-review`):t('Review gabungan','Cumulative review')} questionContext={({contextScale}:LearnQuestion)=>contextScale?<ParallelScale scale={contextScale}/>:null} recap={{backLabel:unitReview?t('Kembali ke unit','Back to unit'):t('Kembali ke semua unit','Back to all units'),onBack:()=>go(backTarget),latestScore:reviewScore?.latest??null,bestScore:reviewScore?.best??null}} onOpenObjective={id=>go({kind:'lesson',id})} onAnswer={(questionId,payload)=>void mutate(async()=>{const result=await window.obo.learn.answer({sessionId:practice.id,courseId:course,questionId,...payload,submissionId:crypto.randomUUID()});setPractice(result.practice);updateProgress(result.progress);})} onRestart={()=>void start(activeRoute.id,true)}/>
      </>:null}
      </div>}
    </div>
  </section>;
}
