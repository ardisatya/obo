import {useCallback,useContext,useEffect,useId,useRef,useState} from 'react';
import {ArrowLeft,ArrowRight,ArrowUpRight,Check,ChevronDown,Eye,EyeOff,Keyboard,LoaderCircle,Plus,Settings,Sparkles,Trash2,X} from 'lucide-react';
import type {GrammarGuideData,GrammarGuideSlot,GrammarGuideTrap,LearnAnswerPayload,LearnCourseId,LearnLesson,LearnPractice,ObjectiveProgress,WritingCheckResult} from './learn-shared';
import type {LearnScript} from './learn-script';
import {readRomajiPref,writeRomajiPref} from './practice/ProductionQuestion';
import {convertRomajiAtCursor} from './romaji-kana';
import {Japanese,LessonText,LearnObjectiveContext,LearnScriptContext} from './LearnJapanese';
import Practice from './LearnPractice';
import GrammarExplanationPanel from './GrammarExplanationPanel';
import GrammarAudioButton, {stopAllGrammarAudio} from './GrammarAudioButton';
import {grammarPatternWithReadings} from './learn-pattern';
import {useFrameLayout} from './frame-layout';
import {SequenceViewport} from './LearningSequence';
import {useLanguage} from './language';
import './grammar-lesson-view.css';

const aiDockingQuery='(min-width: 1440px)';
const HIDE_TRANSLATIONS_KEY='obo.learn.hideExampleTranslations';
const AUDIO_SPEED_KEY='obo.learn.grammarAudioSpeed';

function readAudioSpeedPref():number{
 try{return window.localStorage.getItem(AUDIO_SPEED_KEY)==='0.8'?0.8:1.0;}catch{return 1.0;}
}
function writeAudioSpeedPref(speed:number){
 try{window.localStorage.setItem(AUDIO_SPEED_KEY,speed===0.8?'0.8':'1.0');}catch{}
}

type SavedWritingState={draft:string;rubric:boolean[]};

function readHideTranslationsPref():boolean{
 try{return window.localStorage.getItem(HIDE_TRANSLATIONS_KEY)==='1';}catch{return false;}
}
function writeHideTranslationsPref(hidden:boolean){
 try{window.localStorage.setItem(HIDE_TRANSLATIONS_KEY,hidden?'1':'0');}catch{}
}
function writingStorageKey(level:string,lessonId:string){
 return `obo.learn.writing.${level}.${lessonId}`;
}
function readSavedWriting(level:string,lessonId:string,rubricCount:number):SavedWritingState{
 try{
  const raw=window.localStorage.getItem(writingStorageKey(level,lessonId));
  if(!raw)return {draft:'',rubric:Array.from({length:rubricCount},()=>false)};
  const parsed=JSON.parse(raw) as Partial<SavedWritingState>;
  const draft=typeof parsed.draft==='string'?parsed.draft:'';
  const rubric=Array.from({length:rubricCount},(_,i)=>Boolean(Array.isArray(parsed.rubric)&&parsed.rubric[i]));
  return {draft,rubric};
 }catch{
  return {draft:'',rubric:Array.from({length:rubricCount},()=>false)};
 }
}
function saveWritingState(level:string,lessonId:string,state:SavedWritingState){
 try{
  if(!state.draft&&state.rubric.every(v=>!v))window.localStorage.removeItem(writingStorageKey(level,lessonId));
  else window.localStorage.setItem(writingStorageKey(level,lessonId),JSON.stringify(state));
 }catch{}
}
function cleanIpcError(error:unknown){
 return String(error instanceof Error?error.message:error).replace(/^Error invoking remote method '[^']+': Error: /,'');
}

type Props={
 lesson:LearnLesson;
 level?:'N5'|'N4'|'N3';
 data:GrammarGuideData;
 progress:ObjectiveProgress;
 busy:boolean;
 active:boolean;
 practice:LearnPractice|null;
 focusRequest:number;
 onStart:()=>void;
 onRestart:()=>void;
 onAnswer:(id:string,answer:LearnAnswerPayload)=>void;
 onLesson:(id:string)=>void;
 onUnitReview?:(reviewId:string)=>void;
 onBack:()=>void;
 ai?:{course:LearnCourseId;active:boolean;configured:boolean;onOpenSettings:()=>void};
 script?:LearnScript;
};

function GuideJa({text}:{text:string}){
 const parts=text.split(/(==[^=]+==)/u);
 if(parts.length===1)return <Japanese text={text}/>;
 return <>{parts.map((part,i)=>!part?null:part.startsWith('==')&&part.endsWith('==')
  ?<mark className="grammar-guide-hl" key={i}><Japanese text={part.slice(2,-2)}/></mark>
  :<Japanese key={i} text={part}/>)}</>;
}

function GuideText({text}:{text:string}){
 const parts=text.split(/(==[^=]+==)/u);
 if(parts.length===1)return <LessonText text={text}/>;
 return <>{parts.map((part,i)=>!part?null:part.startsWith('==')&&part.endsWith('==')
  ?<mark className="grammar-guide-hl" key={i}><LessonText text={part.slice(2,-2)}/></mark>
  :<LessonText key={i} text={part}/>)}</>;
}

function GuideFlowTrack({slots,kind,workedParts}:{slots:GrammarGuideSlot[];kind:'transform'|'formula'|'compare';workedParts?:string[]}){
 const {t}=useLanguage();
 const {columns,scrollable,...layout}=useFrameLayout(slots.length);
 return <SequenceViewport scrollable={scrollable} label={t('Struktur pola','Pattern structure')}>
  <ol className="grammar-guide-flow-track single-row-track" data-kind={kind} data-worked={workedParts?'true':undefined} {...layout}>
   {slots.map((slot,i)=><li className="grammar-guide-flow-item" data-focus={slot.focus?'true':undefined} data-row-start={i>0&&i%columns===0?'true':undefined} key={i}>
    <div className="grammar-guide-flow-card">
     {i>0&&(kind==='transform'
      ?<ArrowRight className="grammar-guide-flow-op" size={18} aria-label={t('menjadi','becomes')}/>
      :kind==='compare'
       ?<span className="grammar-guide-flow-op is-vs" aria-label={t('dibandingkan dengan','versus')}>vs</span>
       :<Plus className="grammar-guide-flow-op" size={18} aria-label={t('ditambah','plus')}/>)}
     <p className="grammar-concept-form"><GuideJa text={slot.form}/></p>
     <p className="grammar-guide-flow-label"><GuideText text={slot.label}/></p>
    </div>
    {workedParts&&<div className="grammar-guide-flow-worked"><p className="lesson-ja"><GuideJa text={workedParts[i]??''}/></p></div>}
   </li>)}
  </ol>
 </SequenceViewport>;
}

function visibleTrapLength(text:string){
 return text.replace(/\[[^\]]+\]/gu,'').replace(/==|\*\*/gu,'').replace(/\s+/gu,'').length;
}

function shouldStackTrap(trap:GrammarGuideTrap){
 if(!trap.right)return false;
 if(typeof trap.stacked==='boolean')return trap.stacked;
 return visibleTrapLength(trap.wrong)+visibleTrapLength(trap.right)>22;
}

export default function GrammarLessonView({lesson,level='N5',data,progress,busy,active,practice,focusRequest,script,onStart,onRestart,onAnswer,onLesson,onUnitReview,onBack,ai}:Props){
 const {t,language}=useLanguage();
 const inheritedScript=useContext(LearnScriptContext);
 const [mode,setMode]=useState<'study'|'practice'>('study');
 const [activeSection,setActiveSection]=useState(0);
 const initialWriting=readSavedWriting(level,lesson.id,data.writing.rubric.length);
 const [draft,setDraft]=useState(initialWriting.draft);
 const [rubricChecked,setRubricChecked]=useState<boolean[]>(initialWriting.rubric);
 const [showSample,setShowSample]=useState(false);
 const [hideTranslations,setHideTranslations]=useState<boolean>(readHideTranslationsPref);
 const [audioSpeed,setAudioSpeed]=useState<number>(readAudioSpeedPref);
 const [revealedExamples,setRevealedExamples]=useState<Record<string,boolean>>({});
 const audioCourseId:LearnCourseId=ai?.course??(level==='N3'?'jlpt-n3':level==='N4'?'jlpt-n4':'jlpt-n5');

 function changeAudioSpeed(next:number){
  setAudioSpeed(next);
  writeAudioSpeedPref(next);
  stopAllGrammarAudio();
 }
 const [writingCheck,setWritingCheck]=useState<WritingCheckResult|null>(null);
 const [writingCheckError,setWritingCheckError]=useState('');
 const [writingChecking,setWritingChecking]=useState(false);
 const writingCheckReq=useRef<{id:string;canceled:boolean}|null>(null);
 const [writingRomaji,setWritingRomaji]=useState<boolean>(readRomajiPref);
 const writingComposing=useRef(false);
 const writingRef=useRef<HTMLTextAreaElement>(null);

 function toggleHideTranslations(){
  const next=!hideTranslations;
  setHideTranslations(next);
  setRevealedExamples({});
  writeHideTranslationsPref(next);
 }
 function revealExample(key:string){
  setRevealedExamples(prev=>({...prev,[key]:true}));
 }
 function updateDraft(next:string){
  setDraft(next);
  setWritingCheck(null);
  setWritingCheckError('');
  saveWritingState(level,lesson.id,{draft:next,rubric:rubricChecked});
 }
 function toggleRubric(index:number){
  const next=rubricChecked.map((val,i)=>i===index?!val:val);
  setRubricChecked(next);
  saveWritingState(level,lesson.id,{draft,rubric:next});
 }
 function clearDraft(){
  const resetRubric=Array.from({length:data.writing.rubric.length},()=>false);
  setDraft('');
  setRubricChecked(resetRubric);
  setWritingCheck(null);
  setWritingCheckError('');
  saveWritingState(level,lesson.id,{draft:'',rubric:resetRubric});
 }
 async function runWritingCheck(){
  if(!ai?.active||writingChecking)return;
  if(!ai.configured){
   setWritingCheckError(t('Siapkan kunci API OpenRouter di Pengaturan untuk memakai fitur cek kalimat AI.','Set up an OpenRouter API key in Settings to use AI sentence feedback.'));
   return;
  }
  const sentence=draft.trim();
  if(sentence.length<2)return;
  const req={id:crypto.randomUUID(),canceled:false};
  writingCheckReq.current=req;
  setWritingChecking(true);
  setWritingCheckError('');
  try{
   const result=await window.obo.learn.checkWriting({courseId:ai.course,objectiveId:lesson.id,sentence,requestId:req.id});
   if(writingCheckReq.current===req&&!req.canceled)setWritingCheck(result);
  }catch(err){
   if(writingCheckReq.current===req&&!req.canceled)setWritingCheckError(cleanIpcError(err));
  }finally{
   if(writingCheckReq.current===req){
    writingCheckReq.current=null;
    setWritingChecking(false);
   }
  }
 }
 async function cancelWritingCheck(){
  const req=writingCheckReq.current;
  if(!req||req.canceled)return;
  req.canceled=true;
  try{await window.obo.cancel(req.id);}catch{}
 }

 function toggleWritingRomaji(){const next=!writingRomaji;setWritingRomaji(next);writeRomajiPref(next);}
 function handleWritingChange(raw:string,caret:number){
  if(writingRomaji&&!writingComposing.current){
   const converted=convertRomajiAtCursor(raw,caret);
   updateDraft(converted.value);
   requestAnimationFrame(()=>{if(writingRef.current&&document.activeElement===writingRef.current)writingRef.current.setSelectionRange(converted.cursor,converted.cursor);});
   return;
  }
  updateDraft(raw);
 }

 const [aiOpen,setAiOpen]=useState(false);
 const [aiDocked,setAiDocked]=useState(false);
 const [cheatPeekOpen,setCheatPeekOpen]=useState(false);
 const cheatPeekDialog=useRef<HTMLDialogElement>(null);
 const aiTrigger=useRef<HTMLButtonElement>(null);
 const returnFromAiSettings=useRef(false);
 const aiPanelId=useId();
 const aiAvailable=Boolean(ai?.active && mode==='study');
 const showAi=Boolean(ai?.active && aiOpen);

 useEffect(()=>{
  const dialog=cheatPeekDialog.current;
  if(!dialog)return;
  if(cheatPeekOpen){
   if(!dialog.open)dialog.showModal();
  }else if(dialog.open){
   dialog.close();
  }
 },[cheatPeekOpen]);

 useEffect(()=>{
  setCheatPeekOpen(false);
  if(mode==='practice'){setAiOpen(false);stopAllGrammarAudio();}
 },[mode]);

 useEffect(()=>{
  if(!window.matchMedia)return;
  const query=window.matchMedia(aiDockingQuery);
  const update=()=>setAiDocked(query.matches);
  query.addEventListener('change',update);
  update();
  return()=>query.removeEventListener('change',update);
 },[]);
 useEffect(()=>{
  if(!ai?.active)setAiOpen(false);
  else if(aiAvailable && returnFromAiSettings.current){
   returnFromAiSettings.current=false;
   aiTrigger.current?.focus();
  }
 },[ai?.active,aiAvailable]);
 const closeAi=useCallback(()=>{
  setAiOpen(false);
  requestAnimationFrame(()=>aiTrigger.current?.focus());
 },[]);
 useEffect(()=>{
  if(!showAi||!aiDocked)return;
  const closeOnEscape=(event:KeyboardEvent)=>{
   if(event.key==='Escape'&&!event.defaultPrevented){event.preventDefault();closeAi();}
  };
  window.addEventListener('keydown',closeOnEscape);
  return()=>window.removeEventListener('keydown',closeOnEscape);
 },[showAi,aiDocked,closeAi]);

 const headings=useRef<(HTMLHeadingElement|null)[]>([]);
 const sections=useRef<(HTMLElement|null)[]>([]);
 const pinned=useRef<{index:number;scrollTop:number}|null>(null);
 const practiceHeading=useRef<HTMLHeadingElement|null>(null);
 const root=useRef<HTMLDivElement>(null);
 const patternText=grammarPatternWithReadings(lesson.pattern);
 const lessonPractice=practice?.contextId===lesson.id?practice:null;
 const practiceInProgress=Boolean(lessonPractice&&!lessonPractice.completed);
 const practiceDone=Boolean(lessonPractice?.completed||progress.completed);
 const questionCount=lessonPractice?.questions.length??lesson.questionCount;
 const enhanced=lesson.teaching?.version===2?lesson.teaching:null;
 const tutorPracticeHeadings=(enhanced?.timeCounterPages?.tutor??enhanced?.verbPages?.tutor??enhanced?.sentencePages?.tutor??enhanced?.particlePages?.tutor??enhanced?.adjectivePages?.tutor??enhanced?.demonstrativePages?.tutor)?.practice.headings;

 const isN3=level==='N3';
 const isN4=level==='N4';
 const tocLabels=isN3
  ?(language==='en'
   ?['1. Core Meaning & Nuance','2. Formation & Usage Limits','3. Examples, Choice Map & Traps','4. Try Writing']
   :['1. Inti Makna & Nuansa','2. Cara Membentuk & Batas Pakai','3. Contoh, Peta Pilih & Jebakan','4. Coba Tulis Sendiri'])
  :isN4
  ?(language==='en'
   ?['1. Core, Nuance & Perspective','2. Formation & Connection','3. Examples, Choice Map & Traps','4. Try Writing']
   :['1. Inti, Nuansa & Perspektif','2. Cara Membentuk & Sambungan','3. Contoh, Peta Pilih & Jebakan','4. Coba Tulis Sendiri'])
  :(language==='en'
   ?['1. Core & Contrast','2. How to Form','3. Examples & Traps','4. Try Writing']
   :['1. Inti & Transformasi','2. Cara Membentuk','3. Contoh & Jebakan','4. Coba Tulis Sendiri']);
 const secEyebrows=isN3
  ?[
   t('Inti Makna & Nuansa','Core Meaning & Nuance'),
   t('Cara Membentuk & Batas Pakai','Formation & Usage Limits'),
   t('Contoh, Peta Pilih & Jebakan','Examples, Choice Map & Traps'),
   t('Coba Tulis Sendiri','Try Writing'),
  ]
  :isN4
  ?[
   t('Inti, Nuansa & Perspektif','Core, Nuance & Perspective'),
   t('Cara Membentuk & Sambungan','Formation & Connection'),
   t('Contoh, Peta Pilih & Jebakan','Examples, Choice Map & Traps'),
   t('Coba Tulis Sendiri','Try Writing'),
  ]
  :[
   t('Inti & Transformasi','Core & Contrast'),
   t('Cara Membentuk','How to Form'),
   t('Contoh, Perbandingan & Jebakan','Examples, Contrast & Traps'),
   t('Coba Tulis Sendiri','Try Writing'),
  ];

 useEffect(()=>{
  stopAllGrammarAudio();
  pinned.current=null;
  setMode('study');
  setActiveSection(0);
  const saved=readSavedWriting(level,lesson.id,data.writing.rubric.length);
  setDraft(saved.draft);
  setRubricChecked(saved.rubric);
  setShowSample(false);
  setRevealedExamples({});
  setWritingCheck(null);
  setWritingCheckError('');
  setAiOpen(false);
  setCheatPeekOpen(false);
  if(writingCheckReq.current){
   const prev=writingCheckReq.current;
   prev.canceled=true;
   writingCheckReq.current=null;
   void window.obo.cancel(prev.id).catch(()=>{});
  }
 },[lesson.id,level,data.writing.rubric.length]);

 useEffect(()=>{
  if(mode!=='study')return;
  const scroller=root.current?.closest('.learn-page') as HTMLElement|null;
  let raf=0;
  const sync=()=>{
   raf=0;
   const panels=sections.current;
   if(!panels.length)return;
   const scrollTop=scroller?scroller.scrollTop:window.scrollY;
   if(pinned.current){
    if(Math.abs(scrollTop-pinned.current.scrollTop)<4){
     setActiveSection(pinned.current.index);
     return;
    }
    pinned.current=null;
   }
   const viewHeight=scroller?scroller.clientHeight:window.innerHeight;
   const scrollHeight=scroller?scroller.scrollHeight:document.documentElement.scrollHeight;
   const containerTop=scroller?scroller.getBoundingClientRect().top:0;
   if(scrollTop<=16){setActiveSection(0);return;}
   const last=panels[panels.length-1];
   if(last&&scrollHeight-viewHeight>16&&scrollTop+viewHeight>=scrollHeight-12&&last.getBoundingClientRect().top<=containerTop+viewHeight*0.75){
    setActiveSection(panels.length-1);
    return;
   }
   const anchorY=containerTop+Math.min(180,Math.max(88,viewHeight*0.26));
   let next=0;
   for(let i=0;i<panels.length;i++){
    const el=panels[i];
    if(el&&el.getBoundingClientRect().top<=anchorY)next=i;
   }
   setActiveSection(next);
  };
  const schedule=()=>{if(!raf)raf=requestAnimationFrame(sync);};
  const target:EventTarget=scroller??window;
  target.addEventListener('scroll',schedule,{passive:true});
  window.addEventListener('resize',schedule);
  schedule();
  return()=>{
   target.removeEventListener('scroll',schedule);
   window.removeEventListener('resize',schedule);
   if(raf)cancelAnimationFrame(raf);
  };
 },[mode,lesson.id]);

 function jumpToSection(index:number){
  setMode('study');
  setActiveSection(index);
  const run=()=>{
   const scroller=root.current?.closest('.learn-page') as HTMLElement|null;
   const section=sections.current[index];
   const heading=headings.current[index];
   if(!section&&!heading)return;
   if(index===0){
    if(scroller)scroller.scrollTo({top:0,behavior:'auto'});
    else section?.scrollIntoView({block:'start',behavior:'auto'});
   }else{
    (section??heading)?.scrollIntoView({block:'start',behavior:'auto'});
   }
   pinned.current={index,scrollTop:scroller?scroller.scrollTop:window.scrollY};
   heading?.focus({preventScroll:true});
  };
  if(mode==='study')run();
  else requestAnimationFrame(run);
 }

 function openPractice(action:'view'|'start'|'restart'='view'){
  setMode('practice');
  if(action==='restart')onRestart();
  else if(action==='start'&&!lessonPractice)onStart();
  requestAnimationFrame(()=>{
   root.current?.closest('.learn-page')?.scrollTo({top:0,behavior:'auto'});
   practiceHeading.current?.focus({preventScroll:true});
  });
 }

 return <LearnScriptContext.Provider value={script??inheritedScript}><LearnObjectiveContext.Provider value={lesson.id}>
  <div ref={root} className="guided-lesson grammar-guide-lesson" data-grammar-guide="true" data-grammar-mode={mode}>
   <header className="learn-detail-heading lesson-heading grammar-guide-header">
    <div className="grammar-guide-header-main">
     <div className="grammar-guide-header-title">
      <h1><LessonText text={lesson.title}/></h1>
      <div className="grammar-guide-meta-row">
       <p>JLPT {level} · {data.strandLabel}{lesson.track==='bridge'?t(' · Jembatan',' · Bridge'):''}</p>
       <p className="strand-pattern"><Japanese text={patternText}/></p>
      </div>
     </div>
     <div className="grammar-guide-header-actions">
      {aiAvailable&&<button ref={aiTrigger} type="button" className="secondary-button grammar-ai-trigger" aria-expanded={showAi} aria-controls={showAi?aiPanelId:undefined} aria-haspopup={aiDocked?undefined:'dialog'} onClick={()=>setAiOpen(open=>!open)}><Sparkles size={16}/>{t('Penjelasan AI','AI explanation')}</button>}
      <div className="grammar-guide-mode-switch" role="tablist" aria-label={t('Mode belajar','Study mode')}>
       <button type="button" role="tab" aria-selected={mode==='study'} className={mode==='study'?'is-active':undefined} onClick={()=>setMode('study')}>{t('Materi','Lesson')}</button>
       <button type="button" role="tab" aria-selected={mode==='practice'} className={mode==='practice'?'is-active':undefined} onClick={()=>openPractice('view')}>{t(`Latihan (${questionCount} soal)`,`Practice (${questionCount})`)}</button>
      </div>
     </div>
    </div>
   </header>

   {mode==='study'?(
    <div className="grammar-guide-workspace">
     <div className="grammar-guide-main">
      {/* Section 1: Core & Contrast / Nuance & Perspective */}
      <section ref={el=>{sections.current[0]=el;}} className="grammar-guide-block" data-lesson-panel="0" aria-labelledby={`lesson-${lesson.id}-0`}>
       <div className="grammar-guide-sec-eyebrow"><span className="grammar-guide-sec-num" aria-hidden="true">1</span><span>{secEyebrows[0]}</span></div>
       <h2 id={`lesson-${lesson.id}-0`} ref={el=>{headings.current[0]=el;}} tabIndex={-1}><GuideText text={data.meaning.heading}/></h2>
       <p className="grammar-guide-lead"><GuideText text={data.meaning.lead}/></p>

       {data.meaning.paraphrase&&(
        <div className="grammar-guide-paraphrase" aria-label={t('Parafrase bahasa Jepang sederhana','Simple Japanese paraphrase')}>
         <span className="grammar-guide-paraphrase-badge">{data.meaning.paraphrase.label??t('いいかえ · JP Sederhana','いいかえ · Simple JP')}</span>
         <div className="grammar-guide-paraphrase-body">
          <p className="lesson-ja" lang="ja"><GuideJa text={data.meaning.paraphrase.ja}/></p>
          <p className="grammar-guide-paraphrase-trans"><GuideText text={data.meaning.paraphrase.translation}/></p>
         </div>
        </div>
       )}

       {data.meaning.visual?.mode==='clause-bridge'?(
        <div className="grammar-guide-clause-bridge" data-visual-mode="clause-bridge">
         <div className="grammar-guide-ba-box">
          <p className="grammar-guide-ba-label">{data.meaning.visual.leftLabel}</p>
          <p className="lesson-ja"><GuideJa text={data.meaning.visual.leftJa}/></p>
          <p className="grammar-guide-ba-sub"><GuideText text={data.meaning.visual.leftSub}/></p>
         </div>
         <div className="grammar-guide-ba-arrow" aria-hidden="true"><ArrowRight size={20}/></div>
         <div className="grammar-guide-bridge-knot">
          <p className="lesson-ja"><GuideJa text={data.meaning.visual.bridgeJa}/></p>
          <p className="grammar-guide-bridge-label"><GuideText text={data.meaning.visual.bridgeLabel}/></p>
         </div>
         <div className="grammar-guide-ba-arrow" aria-hidden="true"><ArrowRight size={20}/></div>
         <div className="grammar-guide-ba-box is-after">
          <p className="grammar-guide-ba-label">{data.meaning.visual.rightLabel}</p>
          <p className="lesson-ja"><GuideJa text={data.meaning.visual.rightJa}/></p>
          <p className="grammar-guide-ba-sub"><GuideText text={data.meaning.visual.rightSub}/></p>
         </div>
        </div>
       ):data.meaning.visual?.mode==='perspective'?(
        <div className="grammar-guide-perspective" data-visual-mode="perspective">
         <div className="grammar-guide-ba-box is-after">
          <p className="grammar-guide-ba-label">{data.meaning.visual.actorRole}</p>
          <p className="lesson-ja"><GuideJa text={data.meaning.visual.actorJa}/></p>
          <p className="grammar-guide-ba-sub"><GuideText text={data.meaning.visual.actorSub}/></p>
         </div>
         <div className="grammar-guide-perspective-flow">
          <div className="grammar-guide-perspective-pill">
           <p className="lesson-ja"><GuideJa text={data.meaning.visual.actionJa}/></p>
          </div>
          <div className="grammar-guide-perspective-arrow" aria-hidden="true">
           <span className="grammar-guide-perspective-line"/>
           <ArrowRight size={18}/>
          </div>
          <p className="grammar-guide-perspective-caption"><GuideText text={data.meaning.visual.actionLabel}/></p>
         </div>
         <div className="grammar-guide-ba-box">
          <p className="grammar-guide-ba-label">{data.meaning.visual.targetRole}</p>
          <p className="lesson-ja"><GuideJa text={data.meaning.visual.targetJa}/></p>
          <p className="grammar-guide-ba-sub"><GuideText text={data.meaning.visual.targetSub}/></p>
         </div>
        </div>
       ):data.meaning.beforeAfter?(
        <div className="grammar-guide-before-after" data-visual-mode="before-after">
         <div className="grammar-guide-ba-box">
          <p className="grammar-guide-ba-label">{data.meaning.beforeAfter.beforeLabel}</p>
          <p className={data.meaning.beforeAfter.beforeIsJapanese?'lesson-ja':'grammar-guide-ba-text'}>
           {data.meaning.beforeAfter.beforeIsJapanese?<GuideJa text={data.meaning.beforeAfter.beforeText}/>:<GuideText text={data.meaning.beforeAfter.beforeText}/>}
          </p>
          <p className="grammar-guide-ba-sub"><GuideText text={data.meaning.beforeAfter.beforeSub}/></p>
         </div>
         <div className="grammar-guide-ba-arrow" aria-hidden="true"><ArrowRight size={20}/></div>
         <div className="grammar-guide-ba-box is-after">
          <p className="grammar-guide-ba-label">{data.meaning.beforeAfter.afterLabel}</p>
          <p className="lesson-ja"><GuideJa text={data.meaning.beforeAfter.afterJa}/></p>
          <p className="grammar-guide-ba-sub"><GuideText text={data.meaning.beforeAfter.afterSub}/></p>
         </div>
        </div>
       ):null}

       <div className="grammar-guide-annotated-card">
        <p className="grammar-guide-eyebrow">{data.meaning.breakdownTitle}</p>
        <div className="grammar-guide-tokens-row">
         {data.meaning.tokens.map((tok,i)=><div className={`grammar-guide-token-chip${tok.focus?' is-focus':''}`} key={i}>
          <p className="grammar-guide-token-ja"><GuideJa text={tok.ja}/></p>
          <p className="grammar-guide-token-role"><GuideText text={tok.role}/></p>
          <p className="grammar-guide-token-lit"><GuideText text={tok.literal}/></p>
         </div>)}
        </div>
       </div>

       {data.meaning.contextSignals&&data.meaning.contextSignals.length>0&&(
        <div className="grammar-guide-signals-row">
         <span className="grammar-guide-signals-title">{t('Sinyal Konteks','Context Signals')}</span>
         {data.meaning.contextSignals.map((sig,i)=><span className="grammar-guide-signal-chip" key={i}><GuideText text={sig}/></span>)}
        </div>
       )}
      </section>

      {/* Section 2: How to Form */}
      <section ref={el=>{sections.current[1]=el;}} className="grammar-guide-block" data-lesson-panel="1" aria-labelledby={`lesson-${lesson.id}-1`}>
       <div className="grammar-guide-sec-eyebrow"><span className="grammar-guide-sec-num" aria-hidden="true">2</span><span>{secEyebrows[1]}</span></div>
       <h2 id={`lesson-${lesson.id}-1`} ref={el=>{headings.current[1]=el;}} tabIndex={-1}><GuideText text={data.formation.heading}/></h2>
       <p className="grammar-guide-lead"><GuideText text={data.formation.lead}/></p>

       <div className="grammar-guide-flow-box">
        <p className="grammar-guide-eyebrow">{data.formation.chainTitle}</p>
        <GuideFlowTrack slots={data.formation.steps} kind={data.formation.chainKind} workedParts={data.formation.workedParts}/>
        {data.formation.workedTranslation&&<p className="grammar-guide-worked-translation"><strong>{t('Arti:','Meaning:')}</strong> <GuideText text={data.formation.workedTranslation}/></p>}
       </div>

       {data.formation.tables.map((table,ti)=><div className="grammar-guide-table-group" key={ti}>
        <h3 className="grammar-guide-subheading"><GuideText text={table.heading}/></h3>
        <table className="grammar-guide-table">
         <thead><tr>{table.headers.map((header,hi)=><th scope="col" key={hi}><GuideText text={header}/></th>)}</tr></thead>
         <tbody>{table.rows.map((row,ri)=><tr key={ri}>
          {row.cells.map((cell,ci)=>{
           const isJa=Boolean(row.jaCols?.includes(ci));
           const content=isJa?<GuideJa text={cell}/>:<GuideText text={cell}/>;
           const badge=ci===0?row.badge:undefined;
           const badgeTone=badge?.tone==='sand'?' is-sand':badge?.tone==='mint'?' is-mint':'';
           return <td key={ci} className={isJa?'grammar-guide-ja-cell':undefined}>
            {badge
             ?(cell.trim()===badge.text.trim()
              ?<span className={`grammar-guide-row-badge${badgeTone}`}><GuideText text={badge.text}/></span>
              :<div className="grammar-guide-cell-stack">
               <div className="grammar-guide-cell-main">{content}</div>
               <span className={`grammar-guide-row-badge${badgeTone}`}><GuideText text={badge.text}/></span>
              </div>)
             :content}
           </td>;
          })}
         </tr>)}</tbody>
        </table>
       </div>)}

       {data.formation.constraintNote&&<div className="grammar-guide-constraint-note"><p><GuideText text={data.formation.constraintNote}/></p></div>}

       {data.formation.qa&&<div className="grammar-guide-qa-box" aria-label={t('Contoh tanya jawab','Question and answer example')}>
        {data.formation.qa.map((turn,i)=><div className="grammar-guide-qa-row" key={i}>
         <span className={`grammar-guide-speaker${turn.speaker==='B'?' is-b':''}`}>{turn.speaker}</span>
         <p className="grammar-guide-qa-ja">
          <GuideJa text={turn.ja}/>{' '}
          <GrammarAudioButton compact courseId={audioCourseId} objectiveId={lesson.id} speed={audioSpeed} label={t(`Putar tanya jawab ${turn.speaker}`,`Play Q&A line ${turn.speaker}`)} turns={[{slotId:`qa-${i}`,role:turn.speaker==='B'?'male':'female',text:turn.ja}]}/>
         </p>
         <p className="grammar-guide-qa-trans"><GuideText text={turn.translation}/></p>
        </div>)}
       </div>}
      </section>

      {/* Section 3: Examples, Contrast & Traps */}
      <section ref={el=>{sections.current[2]=el;}} className="grammar-guide-block" data-lesson-panel="2" aria-labelledby={`lesson-${lesson.id}-2`}>
       <div className="grammar-guide-sec-header-row">
        <div className="grammar-guide-sec-eyebrow"><span className="grammar-guide-sec-num" aria-hidden="true">3</span><span>{secEyebrows[2]}</span></div>
        <div className="grammar-guide-sec-controls">
         <div className="grammar-audio-speed" role="group" aria-label={t('Kecepatan suara','Audio speed')}>
          <button type="button" className={audioSpeed===0.8?'is-active':undefined} aria-pressed={audioSpeed===0.8} onClick={()=>changeAudioSpeed(0.8)}>0.8×</button>
          <button type="button" className={audioSpeed===1.0?'is-active':undefined} aria-pressed={audioSpeed===1.0} onClick={()=>changeAudioSpeed(1.0)}>1.0×</button>
         </div>
         <button type="button" role="switch" aria-checked={hideTranslations} className={`grammar-guide-trans-toggle${hideTranslations?' is-active':''}`} onClick={toggleHideTranslations}>
          {hideTranslations?<EyeOff size={14} aria-hidden="true"/>:<Eye size={14} aria-hidden="true"/>}
          <span>{hideTranslations?t('Terjemahan disembunyikan','Translations hidden'):t('Sembunyikan terjemahan','Hide translations')}</span>
         </button>
        </div>
       </div>
       <h2 id={`lesson-${lesson.id}-2`} ref={el=>{headings.current[2]=el;}} tabIndex={-1}><GuideText text={data.examples.heading}/></h2>
       <p className="grammar-guide-lead"><GuideText text={data.examples.lead}/></p>

       <div className="grammar-guide-examples-list">
        <article className="grammar-guide-example-item">
         <div className="grammar-guide-example-head">
          <span className="lesson-context-label">{data.examples.sentence.label}</span>
          <GrammarAudioButton courseId={audioCourseId} objectiveId={lesson.id} speed={audioSpeed} turns={[{slotId:'sentence',role:'narrator',text:data.examples.sentence.ja}]}/>
         </div>
         <div className="grammar-guide-open-pair">
          <p className="lesson-ja"><GuideJa text={data.examples.sentence.ja}/></p>
          {hideTranslations&&!revealedExamples.sentence
           ?<div className="lesson-translation is-hidden"><button type="button" className="text-button grammar-guide-reveal-btn" onClick={()=>revealExample('sentence')}><Eye size={14} aria-hidden="true"/>{t('Tampilkan terjemahan','Show translation')}</button></div>
           :<p className="lesson-translation"><GuideText text={data.examples.sentence.translation}/></p>}
         </div>
         <p className="grammar-guide-editorial-note"><GuideText text={data.examples.sentence.note}/></p>
        </article>
        <article className="grammar-guide-example-item">
         <div className="grammar-guide-example-head">
          <span className="lesson-context-label">{data.examples.dialogue.label}</span>
          <GrammarAudioButton
           courseId={audioCourseId}
           objectiveId={lesson.id}
           speed={audioSpeed}
           label={t('Putar dialog','Play dialogue')}
           turns={data.examples.dialogue.turns.map((turn,idx)=>({slotId:`dialogue-${idx}`,role:turn.speaker==='B'?'male':'female',text:turn.ja}))}
          />
         </div>
         <div className="grammar-guide-qa-box">
          {data.examples.dialogue.turns.map((turn,i)=>{
           const key=`dialogue-${i}`;
           return <div className="grammar-guide-qa-row" key={i}>
            <span className={`grammar-guide-speaker${turn.speaker==='B'?' is-b':''}`}>{turn.speaker}</span>
            <p className="grammar-guide-qa-ja">
             <GuideJa text={turn.ja}/>{' '}
             <GrammarAudioButton compact courseId={audioCourseId} objectiveId={lesson.id} speed={audioSpeed} label={t(`Putar ucapan ${turn.speaker}`,`Play line ${turn.speaker}`)} turns={[{slotId:`dialogue-${i}`,role:turn.speaker==='B'?'male':'female',text:turn.ja}]}/>
            </p>
            {hideTranslations&&!revealedExamples[key]
             ?<div className="grammar-guide-qa-trans is-hidden"><button type="button" className="text-button grammar-guide-reveal-btn" onClick={()=>revealExample(key)}><Eye size={14} aria-hidden="true"/>{t('Tampilkan terjemahan','Show translation')}</button></div>
             :<p className="grammar-guide-qa-trans"><GuideText text={turn.translation}/></p>}
           </div>;
          })}
         </div>
         <p className="grammar-guide-editorial-note"><GuideText text={data.examples.dialogue.note}/></p>
        </article>
        <article className="grammar-guide-example-item">
         <div className="grammar-guide-example-head">
          <span className="lesson-context-label">{data.examples.reading.label}</span>
          <GrammarAudioButton courseId={audioCourseId} objectiveId={lesson.id} speed={audioSpeed} turns={[{slotId:'reading',role:'narrator',text:data.examples.reading.ja}]}/>
         </div>
         <div className="grammar-guide-open-pair">
          <p className="lesson-ja"><GuideJa text={data.examples.reading.ja}/></p>
          {hideTranslations&&!revealedExamples.reading
           ?<div className="lesson-translation is-hidden"><button type="button" className="text-button grammar-guide-reveal-btn" onClick={()=>revealExample('reading')}><Eye size={14} aria-hidden="true"/>{t('Tampilkan terjemahan','Show translation')}</button></div>
           :<p className="lesson-translation"><GuideText text={data.examples.reading.translation}/></p>}
         </div>
         <p className="grammar-guide-editorial-note"><GuideText text={data.examples.reading.note}/></p>
        </article>
       </div>

       <h3 className="grammar-guide-subheading"><GuideText text={data.examples.comparison.heading}/></h3>
       {'columns' in data.examples.comparison?(
        <div className="grammar-guide-table-scroll">
         <table className="grammar-guide-table grammar-guide-compare-table" data-columns={data.examples.comparison.columns.length}>
          <thead><tr>
           <th scope="col">{t('Aspek','Aspect')}</th>
           {data.examples.comparison.columns.map((col,ci)=><th scope="col" className={col.tone&&col.tone!=='neutral'?`is-${col.tone}`:undefined} key={ci}><GuideText text={col.label}/></th>)}
          </tr></thead>
          <tbody>{data.examples.comparison.rows.map((row,i)=><tr key={i}>
           <th scope="row"><GuideText text={row.aspect}/></th>
           {row.cells.map((cell,ci)=><td key={ci} className={row.ja?'grammar-guide-ja-cell':undefined}>{row.ja?<GuideJa text={cell}/>:<GuideText text={cell}/>}</td>)}
          </tr>)}</tbody>
         </table>
        </div>
       ):(
        <table className="grammar-guide-table grammar-guide-compare-table">
         <thead><tr>
          <th scope="col">{t('Aspek','Aspect')}</th>
          <th scope="col" className="is-left"><GuideText text={data.examples.comparison.leftLabel}/></th>
          <th scope="col" className="is-right"><GuideText text={data.examples.comparison.rightLabel}/></th>
         </tr></thead>
         <tbody>{data.examples.comparison.rows.map((row,i)=><tr key={i}>
          <th scope="row"><GuideText text={row.aspect}/></th>
          <td className={row.ja?'grammar-guide-ja-cell':undefined}>{row.ja?<GuideJa text={row.left}/>:<GuideText text={row.left}/>}</td>
          <td className={row.ja?'grammar-guide-ja-cell':undefined}>{row.ja?<GuideJa text={row.right}/>:<GuideText text={row.right}/>}</td>
         </tr>)}</tbody>
        </table>
       )}

       <div className="grammar-guide-trap-grid">
        {data.examples.traps.map((trap,i)=>{
         const stacked=shouldStackTrap(trap);
         return <article className={`grammar-guide-trap-card${trap.kind==='boundary'?' is-sand':''}`} key={i}>
          <span className={`grammar-guide-trap-badge${trap.kind==='error'?' is-err':' is-warn'}`}>{trap.badge}</span>
          {stacked&&trap.right?(
           <div className="grammar-guide-trap-stack">
            <div className="grammar-guide-trap-row is-wrong">
             <span className="grammar-guide-trap-mark is-wrong" aria-label={t('Salah','Incorrect')}><X size={12} strokeWidth={3} aria-hidden="true"/></span>
             <span className="grammar-guide-trap-text"><del><GuideJa text={trap.wrong}/></del></span>
            </div>
            <div className="grammar-guide-trap-row is-right">
             <span className="grammar-guide-trap-mark is-right" aria-label={t('Benar','Correct')}><Check size={12} strokeWidth={3} aria-hidden="true"/></span>
             <span className="grammar-guide-trap-text"><strong><GuideJa text={trap.right}/></strong></span>
            </div>
           </div>
          ):(
           <p className="grammar-guide-trap-ja">
            <del><GuideJa text={trap.wrong}/></del>
            {trap.right&&<><span className="grammar-guide-trap-arrow" aria-hidden="true">→</span><strong><GuideJa text={trap.right}/></strong></>}
           </p>
          )}
          <p className="grammar-guide-trap-desc"><GuideText text={trap.reason}/></p>
         </article>;
        })}
       </div>
      </section>

      {/* Section 4: Try Writing */}
      <section ref={el=>{sections.current[3]=el;}} className="grammar-guide-block" data-lesson-panel="3" aria-labelledby={`lesson-${lesson.id}-3`}>
       <div className="grammar-guide-sec-eyebrow"><span className="grammar-guide-sec-num" aria-hidden="true">4</span><span>{secEyebrows[3]}</span></div>
       <h2 id={`lesson-${lesson.id}-3`} ref={el=>{headings.current[3]=el;}} tabIndex={-1}><GuideText text={data.writing.heading}/></h2>
       <p className="grammar-guide-lead"><GuideText text={data.writing.prompt}/></p>
       {data.writing.starter&&(
        <div className="grammar-guide-starter-box">
         <span className="grammar-guide-starter-label">{t('Kerangka opsional','Optional frame')}</span>
         <span className="grammar-guide-starter-ja"><GuideText text={data.writing.starter}/></span>
        </div>
       )}
       <p className="grammar-guide-eyebrow">{t('Bantuan kata','Writing aids')}</p>
       <div className="grammar-guide-aids-chips">
        {data.writing.aids.map((aid,i)=><span className="grammar-guide-aid-chip" key={i}>
         <GuideJa text={aid.ja}/>
         <span>— <GuideText text={aid.meaning}/></span>
        </span>)}
       </div>
       <div className="lesson-writing-toolbar">
        <label className="lesson-writing-label" htmlFor={`lesson-writing-${lesson.id}`}>{t('Kalimatmu','Your sentence')}</label>
        <div className="grammar-guide-writing-toolbar-right">
         {draft&&<button type="button" className="text-button grammar-guide-clear-btn" onClick={clearDraft}><Trash2 size={14} aria-hidden="true"/>{t('Bersihkan','Clear')}</button>}
         <button type="button" role="switch" aria-checked={writingRomaji} className={`romaji-toggle${writingRomaji?' is-active':''}`} onClick={toggleWritingRomaji}>
          <Keyboard size={15} aria-hidden="true"/>
          <span>あ Romaji → Hiragana</span>
          <span className="romaji-toggle-state">{writingRomaji?t('Aktif','On'):t('Nonaktif','Off')}</span>
         </button>
        </div>
       </div>
       <textarea ref={writingRef} id={`lesson-writing-${lesson.id}`} lang="ja" value={draft} onCompositionStart={()=>{writingComposing.current=true;}} onCompositionEnd={e=>{writingComposing.current=false;updateDraft(e.currentTarget.value);}} onChange={e=>handleWritingChange(e.target.value,e.target.selectionStart??e.target.value.length)} placeholder={data.writing.placeholder} spellCheck={false}/>
       <div className="grammar-guide-writing-actions">
        {ai?.active&&(writingChecking
         ?<button type="button" className="secondary-button" onClick={()=>void cancelWritingCheck()}><LoaderCircle className="spin" size={15} aria-hidden="true"/>{t('Batalkan cek AI','Cancel AI check')}</button>
         :<button type="button" className="secondary-button" disabled={ai.configured&&draft.trim().length<2} onClick={()=>void runWritingCheck()}><Sparkles size={15} aria-hidden="true"/>{t('Cek kalimatku dengan AI','Check my sentence with AI')}</button>)}
        {lesson.teaching?.production?.sample&&<button type="button" className="text-button grammar-guide-sample-toggle" aria-expanded={showSample} onClick={()=>setShowSample(v=>!v)}>
         <ChevronDown size={15} className={showSample?'is-open':undefined} aria-hidden="true"/>
         {showSample?t('Sembunyikan contoh jawaban','Hide sample answer'):t('Lihat contoh jawaban','Show sample answer')}
        </button>}
       </div>
       {writingCheckError&&<div className="grammar-guide-ai-check-error" role="alert">
        <p>{writingCheckError}</p>
        {ai&&!ai.configured&&<button type="button" className="secondary-button" onClick={ai.onOpenSettings}><Settings size={14} aria-hidden="true"/>{t('Buka Pengaturan','Open Settings')}</button>}
       </div>}
       {writingCheck&&<div className={`grammar-guide-ai-check-card is-${writingCheck.verdict}`} role="status">
        <div className="grammar-guide-ai-check-head">
         <span className={`grammar-guide-ai-verdict is-${writingCheck.verdict}`}>
          {writingCheck.verdict==='natural'?t('Sudah alami','Natural'):writingCheck.verdict==='close'?t('Hampir tepat','Almost there'):t('Perlu perbaikan','Needs adjustment')}
         </span>
         <span className="grammar-guide-ai-model">{t('Masukan Sensei AI','AI Sensei feedback')}</span>
        </div>
        <p className="grammar-guide-ai-natural" lang="ja"><GuideJa text={writingCheck.naturalJa}/></p>
        <p className="grammar-guide-ai-feedback"><GuideText text={writingCheck.feedback}/></p>
       </div>}
       {showSample&&lesson.teaching?.production?.sample&&<div className="grammar-guide-sample-card">
        <span className="grammar-guide-sample-label">{t('Contoh jawaban','Sample answer')}</span>
        <p className="lesson-ja"><GuideJa text={lesson.teaching.production.sample}/></p>
        {lesson.teaching.production.translation&&<p className="grammar-guide-sample-trans"><GuideText text={lesson.teaching.production.translation}/></p>}
       </div>}
       <p className="lesson-explanation">{t('Latihan mandiri · draf tersimpan otomatis di perangkat ini dan tidak memengaruhi progres materi.','Self-guided practice · your draft is saved automatically on this device and does not affect lesson completion.')}</p>
       <ul className="grammar-guide-rubric is-checklist">{data.writing.rubric.map((item,i)=><li key={i}>
        <label className={`grammar-guide-rubric-item${rubricChecked[i]?' is-checked':''}`}>
         <input type="checkbox" checked={Boolean(rubricChecked[i])} onChange={()=>toggleRubric(i)}/>
         <span><GuideText text={item}/></span>
        </label>
       </li>)}</ul>
      </section>
     </div>

     {/* Sticky Right Column: Sections + Cheat Sheet + Related + CTA */}
     <aside className="grammar-guide-side" aria-label={t('Kartu pegangan materi','Lesson cheat sheet')}>
      <div className="grammar-guide-side-card is-plain">
       <p className="grammar-guide-side-title">{t('Daftar bagian','Sections')}</p>
       <nav className="grammar-guide-toc" aria-label={t('Daftar bagian materi','Lesson sections')}>
        {tocLabels.map((label,i)=><button key={i} type="button" data-lesson-step={i} aria-current={activeSection===i?'step':undefined} onClick={()=>jumpToSection(i)}>
         <span className="grammar-guide-toc-dot" aria-hidden="true"/>
         <span>{label}</span>
        </button>)}
       </nav>
      </div>

      <div className="grammar-guide-side-card">
       <p className="grammar-guide-side-title">{t('Kartu Pegangan · Cheat Sheet','Quick Cheat Sheet')}</p>
       <ul className="grammar-guide-cheat-list">
        {data.cheatSheet.rules.map((rule,i)=><li className="grammar-guide-cheat-row" key={i}>
         <span className="grammar-guide-cheat-k">{rule.key}</span>
         <span className={rule.isJa?'grammar-guide-cheat-v is-ja':'grammar-guide-cheat-v'}>
          {rule.isJa?<GuideJa text={rule.value}/>:<GuideText text={rule.value}/>}
         </span>
        </li>)}
       </ul>

       <div className="grammar-guide-side-callout is-sand">
        <h3><GuideText text={data.cheatSheet.exceptionTitle}/></h3>
        <p><GuideText text={data.cheatSheet.exceptionBody}/></p>
       </div>

       <div className="grammar-guide-side-callout is-sky">
        <div className="grammar-guide-callout-head">
         <h3>{t('Contoh pengingat','Reminder example')}</h3>
         <GrammarAudioButton compact courseId={audioCourseId} objectiveId={lesson.id} speed={audioSpeed} label={t('Putar contoh pengingat','Play reminder example')} turns={[{slotId:'reminder',role:'narrator',text:data.cheatSheet.reminder.ja}]}/>
        </div>
        <p className="grammar-guide-side-ja"><GuideJa text={data.cheatSheet.reminder.ja}/></p>
        <p className="grammar-guide-side-trans"><GuideText text={data.cheatSheet.reminder.translation}/></p>
       </div>
      </div>

      <div className="grammar-guide-side-card is-plain">
       <p className="grammar-guide-side-title"><GuideText text={data.cheatSheet.relatedTitle}/></p>
       <div className="grammar-guide-related-pills">
        {data.cheatSheet.related.map((item,i)=>item.objectiveId
         ?<button type="button" className="grammar-guide-related-pill is-link" key={i} title={t(`Buka materi ${item.objectiveId}`,`Open lesson ${item.objectiveId}`)} onClick={()=>onLesson(item.objectiveId!)}>
          <GuideJa text={item.ja}/>
          <span>{item.meaning}</span>
          <ArrowUpRight size={12} className="grammar-guide-related-arrow" aria-hidden="true"/>
         </button>
         :<span className="grammar-guide-related-pill" key={i}>
          <GuideJa text={item.ja}/>
          <span>{item.meaning}</span>
         </span>)}
       </div>
      </div>

      <div className="grammar-guide-cta-card">
       <h3>{practiceDone?t('Materi selesai','Lesson complete'):t('Siap cek pemahaman?','Ready to practice?')}</h3>
       <p>{practiceDone?t(`Nilai terakhir: ${progress.latest??'—'} · Terbaik: ${progress.best??'—'}`,`Latest: ${progress.latest??'—'} · Best: ${progress.best??'—'}`):t(`Jawab ${questionCount} soal bertahap untuk menyelesaikan materi ini.`,`Answer ${questionCount} questions to complete this lesson.`)}</p>
       <button type="button" className={`${practiceDone&&!practiceInProgress?'secondary-button':'primary-button'} grammar-guide-cta-btn`} disabled={busy} onClick={()=>openPractice(practiceInProgress?'start':practiceDone?'restart':'start')}>
        {practiceInProgress?t('Lanjutkan Latihan','Continue practice'):practiceDone?t(`Ulangi Latihan (${questionCount} soal)`,`Retry practice (${questionCount})`):t(`Mulai Latihan (${questionCount} soal)`,`Start practice (${questionCount})`)}
        <ArrowRight size={16}/>
       </button>
      </div>
     </aside>
    </div>
   ):(
    <section className="grammar-guide-practice-wrap" aria-labelledby={`lesson-${lesson.id}-practice`}>
     <h2 id={`lesson-${lesson.id}-practice`} ref={practiceHeading} tabIndex={-1}>{t('Uji pemahamanmu.','Check your understanding.')}</h2>
     <p className="grammar-guide-lead"><GuideText text={data.practiceLead}/></p>
     {lessonPractice?<Practice
      key={lessonPractice.id}
      practice={lessonPractice}
      focusRequest={focusRequest}
      busy={busy}
      active={active&&mode==='practice'}
      onAnswer={onAnswer}
      onRestart={onRestart}
      lesson
      guideMode
      tutor={tutorPracticeHeadings?{headings:tutorPracticeHeadings}:undefined}
      onBack={()=>setMode('study')}
      onFinish={()=>setMode('study')}
      onPeekCheatSheet={()=>setCheatPeekOpen(true)}
      onOpenAi={ai?.active?()=>setAiOpen(true):undefined}
      recap={{
       backLabel:t('Kembali ke Materi','Back to Lesson'),
       onBack:()=>setMode('study'),
       bestScore:progress.best,
       latestScore:progress.latest,
       nextLabel:lesson.nextId?t('Materi berikutnya','Next lesson'):undefined,
       onNext:lesson.nextId?()=>onLesson(lesson.nextId!):undefined,
       unitReviewLabel:lesson.unitReview&&onUnitReview?t(`Mini-review Unit ${lesson.unitReview.unitId.slice(1)}`,`Unit ${lesson.unitReview.unitId.slice(1)} mini-review`):undefined,
       onUnitReview:lesson.unitReview&&onUnitReview?()=>onUnitReview(lesson.unitReview!.id):undefined,
      }}
     />
      :<div className="lesson-practice-start">
       <p>{t(`Jawab ${questionCount} soal bertahap dan baca pembahasannya setelah memilih jawaban.`,`Answer ${questionCount} questions one at a time and review the explanations.`)}</p>
       <button className="primary-button" disabled={busy} onClick={onStart}>{t('Mulai latihan','Start practice')}<ArrowRight size={16}/></button>
       <p className="lesson-explanation">{t('Jawaban tersimpan di komputer ini. Kamu boleh mengulang latihan kapan saja.','Answers are saved on this computer. You can retry at any time.')}</p>
      </div>}
    </section>
   )}

   {(mode==='study'||!lessonPractice)&&<nav className="lesson-section-nav" aria-label={t('Navigasi materi','Lesson navigation')}>
    <button className="secondary-button" disabled={busy} onClick={()=>mode==='practice'?setMode('study'):onBack()}>
     <ArrowLeft size={15}/>{mode==='practice'?t('Kembali ke Materi','Back to Lesson'):t('Kembali ke unit','Back to unit')}
    </button>
    <span role="status">
     {progress.completed?t('Materi selesai','Lesson complete'):t(`Latihan: ${questionCount} soal`,`Practice: ${questionCount} questions`)}
    </span>
    <div className="lesson-section-actions">
     {lesson.unitReview&&onUnitReview&&<button className="secondary-button" disabled={busy} onClick={()=>onUnitReview(lesson.unitReview!.id)}>{t(`Mini-review Unit ${lesson.unitReview.unitId.slice(1)}`,`Unit ${lesson.unitReview.unitId.slice(1)} mini-review`)}<ArrowRight size={15}/></button>}
     {lesson.nextId
      ?<button className={progress.completed?'primary-button':'secondary-button'} disabled={busy} onClick={()=>onLesson(lesson.nextId!)}>{t('Materi berikutnya','Next lesson')}<ArrowRight size={15}/></button>
      :progress.completed&&<button className="primary-button" disabled={busy} onClick={onBack}>{t('Selesai','Finish')}<Check size={15}/></button>}
    </div>
   </nav>}
  </div>

  {cheatPeekOpen&&<dialog ref={cheatPeekDialog} className="grammar-cheat-peek-dialog" aria-labelledby={`cheat-peek-${lesson.id}`} onCancel={event=>{event.preventDefault();setCheatPeekOpen(false);}} onClick={event=>{if(event.target===event.currentTarget)setCheatPeekOpen(false);}}>
   <div className="grammar-cheat-peek-body">
    <header className="grammar-cheat-peek-header">
     <h3 id={`cheat-peek-${lesson.id}`}>{t('Kartu Pegangan · Cheat Sheet','Quick Cheat Sheet')}</h3>
     <button type="button" className="icon-button" aria-label={t('Tutup Kartu Pegangan','Close Cheat Sheet')} onClick={()=>setCheatPeekOpen(false)}><X size={18}/></button>
    </header>
    <ul className="grammar-guide-cheat-list">
     {data.cheatSheet.rules.map((rule,i)=><li className="grammar-guide-cheat-row" key={i}>
      <span className="grammar-guide-cheat-k">{rule.key}</span>
      <span className={rule.isJa?'grammar-guide-cheat-v is-ja':'grammar-guide-cheat-v'}>
       {rule.isJa?<GuideJa text={rule.value}/>:<GuideText text={rule.value}/>}
      </span>
     </li>)}
    </ul>
    <div className="grammar-guide-side-callout is-sand">
     <h4><GuideText text={data.cheatSheet.exceptionTitle}/></h4>
     <p><GuideText text={data.cheatSheet.exceptionBody}/></p>
    </div>
    <div className="grammar-guide-side-callout is-sky">
     <h4>{t('Contoh pengingat','Reminder example')}</h4>
     <p className="grammar-guide-side-ja"><GuideJa text={data.cheatSheet.reminder.ja}/></p>
     <p className="grammar-guide-side-trans"><GuideText text={data.cheatSheet.reminder.translation}/></p>
    </div>
   </div>
  </dialog>}

  {showAi&&ai&&<GrammarExplanationPanel key={language} id={aiPanelId} headingId={`${aiPanelId}-title`} courseId={ai.course} objectiveId={lesson.id} docked={aiDocked} configured={ai.configured} onClose={closeAi} onOpenSettings={()=>{
   returnFromAiSettings.current=true;
   ai.onOpenSettings();
  }}/>}
 </LearnObjectiveContext.Provider></LearnScriptContext.Provider>;
}
