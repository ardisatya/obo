import {useCallback,useContext,useEffect,useId,useRef,useState} from 'react';
import {ArrowLeft,ArrowRight,Check,Keyboard,Sparkles,Target} from 'lucide-react';
import type {LearnAnswerPayload,LearnCourseId,LearnLesson,LearnPractice,LearnQuestion,LearnTeachingExample,ObjectiveProgress} from './learn-shared';
import {readRomajiPref,writeRomajiPref} from './practice/ProductionQuestion';
import {convertRomajiAtCursor} from './romaji-kana';
import {Japanese,LessonText,LearnObjectiveContext,LearnScriptContext} from './LearnJapanese';
import Practice from './LearnPractice';
import {grammarPatternWithReadings} from './learn-pattern';
import type {LearnScript} from './learn-script';
import './guided-lesson.css';
import GrammarConcept from './GrammarConcept';
import GrammarExplanationPanel from './GrammarExplanationPanel';
import './grammar-revamp.css';
import {DemonstrativeFormation,DemonstrativeExamples,DemonstrativeUsage,DemonstrativeComparison,DemonstrativeSummary} from './DemonstrativePanels';
import {ParticleMeaning,ParticleUsage,ParticleTutorMeaning} from './ParticlePanels';
import {VerbMeaning,VerbFormation} from './VerbPanels';
import {TutorExamples,TutorUsage,TutorComparison,TutorSummary,VerbTutorFormation, TutorMeaning} from './TutorPanels';
import {SentenceTutorMeaning,SentenceTutorFormation,FrameTutorFormation,FrameTutorMeaning} from './SentenceTutorPanels';
import {TimeCounterMeaning,TimeCounterFormation} from './TimeCounterPanels';
import {TimeAspectComparison,TimeAspectExamples,TimeAspectFormation,TimeAspectMeaning,TimeAspectSummary,TimeAspectUsage} from './TimeAspectPanels';
import {AbilityPlansComparison,AbilityPlansExamples,AbilityPlansFormation,AbilityPlansMeaning,AbilityPlansSummary,AbilityPlansUsage} from './AbilityPlansPanels';
import {ComparisonQuantityContrast,ComparisonQuantityExamples,ComparisonQuantityFormation,ComparisonQuantityMeaning,ComparisonQuantitySummary,ComparisonQuantityUsage,ParallelScale} from './ComparisonQuantityPanels';
import {ClauseAnswerDetail,ClausePairComparison,ClausePairExamples,ClausePairFormation,ClausePairMeaning,ClausePairSummary,ClausePairUsage} from './ClausePairPanels';
import {WordChangeAnswerDetail,WordChangeComparison,WordChangeExamples,WordChangeFormation,WordChangeMeaning,WordChangeSummary,WordChangeUsage} from './WordChangePanels';
import {SourceTraceAnswerDetail,SourceTraceComparison,SourceTraceExamples,SourceTraceFormation,SourceTraceMeaning,SourceTraceSummary,SourceTraceUsage} from './SourceTracePanels';
import {PolitenessAnswerDetail,PolitenessComparison,PolitenessExamples,PolitenessFormation,PolitenessMeaning,PolitenessSummary,PolitenessUsage} from './PolitenessPanels';
import {PassiveVoiceAnswerDetail,PassiveVoiceComparison,PassiveVoiceExamples,PassiveVoiceFormation,PassiveVoiceMeaning,PassiveVoiceSummary,PassiveVoiceUsage} from './PassiveVoicePanels';
import './sentence-pages.css';
import GrammarLessonView from './GrammarLessonView';
import {LessonFormationSteps} from './LearningSequence';

import {useLanguage} from './language';
import type {SlideDirection} from './motion';

const indonesianSteps=['Makna','Pola','Contoh','Penggunaan','Perbandingan','Latihan','Ringkasan'] as const;
const englishSteps=['Meaning','Formation','Examples','Usage','Comparison','Practice','Summary'] as const;
const englishStrands:Record<string,string>={
 'Sentence patterns':'Sentence Patterns',
 'Verb forms / syntax':'Verb Forms & Syntax',
 'Time & counters':'Time & Counters',
};
const indonesianStrands:Record<string,string>={
 'Sentence patterns':'Pola Kalimat',
 'Verb forms / syntax':'Bentuk Kata Kerja & Sintaksis',
 'Particles':'Partikel',
 'Demonstratives':'Kata Tunjuk',
 'Time & counters':'Waktu & Kata Bantu Bilangan',
 'Adjectives':'Kata Sifat',
 'Time, Aspect & Change':'Waktu, Aspek & Perubahan',
 'Ability, Plans & Intentions':'Kemampuan, Rencana & Niat',
 'Comparison & Quantity':'Perbandingan & Jumlah',
 'Conditions, Reasons & Purpose':'Syarat, Alasan & Tujuan',
 'Feelings & Perception':'Perasaan & Persepsi',
 'Information & Sentence Structure':'Informasi & Struktur Kalimat',
 'Interaction & Politeness':'Interaksi & Kesopanan',
 'Verb Forms & Voice':'Bentuk Kata Kerja & Diatesis',
};
const paragraphs=(text:string)=>text.split(/\n\s*\n/u).map((paragraph,index)=><p key={index}><LessonText text={paragraph}/></p>);
const aiDockingQuery='(min-width: 1440px)';
// Preserve authored text; dialogue speaker labels start a new visual line even
// when an author entered the translated turns together on one source line.
const exampleTranslation=(example:LearnTeachingExample)=>example.kind==='dialogue'?example.translation.replace(/[ \t]+(?=[A-ZＡ-Ｚ][ \t]*[:：])/gu,'\n'):example.translation;
type Props={lesson:LearnLesson;level?:'N5'|'N4'|'N3';progress:ObjectiveProgress;busy:boolean;active:boolean;practice:LearnPractice|null;focusRequest:number;onStart:()=>void;onRestart:()=>void;onAnswer:(id:string,answer:LearnAnswerPayload)=>void;onLesson:(id:string)=>void;onUnitReview?:(reviewId:string)=>void;onBack:()=>void;
 ai?:{course:LearnCourseId;active:boolean;configured:boolean;onOpenSettings:()=>void};
 // Compatibility for callers that rendered the lesson before the control moved to LearnTracks.
 script?:LearnScript;scriptBusy?:boolean;onScriptChange?:(script:LearnScript)=>void};
export default function GuidedLesson(props:Props){
 const guide=props.lesson.teaching?.guide;
 if(guide)return <GrammarLessonView {...props} level={props.level??'N5'} data={guide}/>;
 return <StandardGuidedLesson {...props}/>;
}
function StandardGuidedLesson({lesson,level='N5',progress,busy,active,practice,focusRequest,script,onStart,onRestart,onAnswer,onLesson,onUnitReview,onBack,ai}:Props){
 const {t,language}=useLanguage();
 const steps=language==='en'?englishSteps:indonesianSteps;
 const inheritedScript=useContext(LearnScriptContext);
 const [step,setStep]=useState(0),[stepDir,setStepDir]=useState<SlideDirection>('fade'),[draft,setDraft]=useState(''),[focus,setFocus]=useState(0);
 const [writingRomaji,setWritingRomaji]=useState<boolean>(readRomajiPref);
 const writingComposing=useRef(false),writingRef=useRef<HTMLTextAreaElement>(null);
 function toggleWritingRomaji(){const next=!writingRomaji;setWritingRomaji(next);writeRomajiPref(next);}
 function handleWritingChange(raw:string,caret:number){
  if(writingRomaji&&!writingComposing.current){
   const converted=convertRomajiAtCursor(raw,caret);
   setDraft(converted.value);
   requestAnimationFrame(()=>{if(writingRef.current&&document.activeElement===writingRef.current)writingRef.current.setSelectionRange(converted.cursor,converted.cursor);});
   return;
  }
  setDraft(raw);
 }
 const [aiOpen,setAiOpen]=useState(false);
 const [aiDocked,setAiDocked]=useState(false);
 const aiTrigger=useRef<HTMLButtonElement>(null);
 const returnFromAiSettings=useRef(false);
 const aiPanelId=useId();
 const aiAvailable=Boolean(ai?.active && step!==5);
 const showAi=aiAvailable && aiOpen;
 useEffect(()=>{
  if(!window.matchMedia)return;
  const query=window.matchMedia(aiDockingQuery);
  const update=()=>setAiDocked(query.matches);
  query.addEventListener('change',update);
  update();
  return()=>query.removeEventListener('change',update);
 },[]);
 useEffect(()=>{
  if(!aiAvailable)setAiOpen(false);
  else if(returnFromAiSettings.current){
   returnFromAiSettings.current=false;
   aiTrigger.current?.focus();
  }
 },[aiAvailable]);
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
 const headings=useRef<(HTMLHeadingElement|null)[]>([]),root=useRef<HTMLDivElement>(null);
 const patternText=grammarPatternWithReadings(lesson.pattern);
 const teaching=lesson.teaching,enhanced=teaching?.version===2?teaching:null,lessonPractice=practice?.contextId===lesson.id?practice:null;
 const timeAspect=level==='N4'&&lesson.strand==='Time, Aspect & Change'?teaching?.timeAspect:undefined;
 const abilityPlans=level==='N4'&&lesson.strand==='Ability, Plans & Intentions'?teaching?.abilityPlans:undefined;
 const comparisonQuantity=level==='N4'&&lesson.strand==='Comparison & Quantity'?teaching?.comparisonQuantity:undefined;
 const clausePairs=level==='N4'&&lesson.strand==='Conditions, Reasons & Purpose'?teaching?.clausePairs:undefined;
 const wordChange=level==='N4'&&lesson.strand==='Feelings & Perception'?teaching?.wordChange:undefined;
 const informationStrand=level==='N4'&&lesson.strand==='Information & Sentence Structure';
 const sourceTrace=informationStrand?teaching?.sourceTrace:undefined;
 const politenessStrand=level==='N4'&&lesson.strand==='Interaction & Politeness';
 const politeness=politenessStrand?teaching?.politeness:undefined;
 const verbStrand=level==='N4'&&lesson.strand==='Verb Forms & Voice';
 const passiveVoice=verbStrand?teaching?.passiveVoice:undefined;
 const strandPattern=sourceTrace?patternText.replace(/ \(hearsay\)$/u,''):patternText;
 const strandLayout=verbStrand?'passive-voice':politenessStrand?'politeness':informationStrand?'source-trace':wordChange?'word-change':clausePairs?'clause-pairs':comparisonQuantity?'comparison-quantity':timeAspect?'time-aspect':abilityPlans?'ability-plans':undefined;
 const meaningPage=enhanced?.meaningPage;
 const adjective=enhanced?.adjectivePages;
 const timeCounter=enhanced?.timeCounterPages;
 const particle=enhanced?.particlePages,verb=enhanced?.verbPages,standardReference=enhanced?.demonstrativePages??enhanced?.sentencePages,basicReference=standardReference??particle,reference=timeCounter??adjective??basicReference??verb;
 const sentence=enhanced?.sentencePages;
 const demonstrative=enhanced?.demonstrativePages,demonstrativeTutor=demonstrative?.tutor,demonstrativeTutorPages=demonstrative&&demonstrativeTutor?{...demonstrative,tutor:demonstrativeTutor}:null;
 const verbTutor=verb?.tutor,verbTutorPages=verb&&verbTutor?{...verb,tutor:verbTutor}:null;
 const sentenceTutor=sentence?.tutor,sentenceTutorPages=sentence&&sentenceTutor?{...sentence,tutor:sentenceTutor}:null;
 const particleTutor=particle?.tutor,particleTutorPages=particle&&particleTutor?{...particle,usage:{...particle.usage,borderline:particle.usage.note},tutor:particleTutor}:null;
 const tutorPages=timeCounter??verbTutorPages??sentenceTutorPages??particleTutorPages??adjective??demonstrativeTutorPages,tutor=tutorPages?.tutor;
 const summaryMeaning=timeCounter?{example:timeCounter.tutor.summary.reminder}:particleTutor?{example:particleTutor.summary.reminder}:meaningPage&&'example' in meaningPage?meaningPage:null;
 const questionCount=lessonPractice?.questions.length??lesson.questionCount;
 function select(index:number){
  if(index!==step){
   setStepDir(index>step?'forward':'back');
   setStep(index);
  }
  setFocus(n=>n+1);
 }
 // Section navigation starts a new page; Settings never changes this focus counter.
 useEffect(()=>{if(focus&&active){root.current?.closest('.learn-page')?.scrollTo({top:0,behavior:'auto'});if(step===5&&lessonPractice)headings.current[step]?.scrollIntoView({block:'start',behavior:'auto'});headings.current[step]?.focus({preventScroll:true});}},[focus]);
 const h=(i:number,title:string)=><h2 id={`lesson-${lesson.id}-${i}`} ref={el=>{headings.current[i]=el;}} tabIndex={-1}><LessonText text={title}/></h2>;
 const sectionProps=(i:number)=>({'aria-labelledby':`lesson-${lesson.id}-${i}`,hidden:step!==i,className:'lesson-section','data-lesson-panel':i,'data-dir':step===i?stepDir:undefined});
 function start(){if(step!==5){setStepDir('forward');setStep(5);}onStart();}
 const questionContext=comparisonQuantity?({contextScale}:LearnQuestion)=>contextScale?<ParallelScale scale={contextScale}/>:null:undefined;
 const answerDetail=verbStrand&&teaching?(text:string,correct:boolean)=><PassiveVoiceAnswerDetail guide={passiveVoice} teaching={teaching} id={lesson.id} text={text} correct={correct}/>:politenessStrand?(text:string,correct:boolean,questionId:string)=><PolitenessAnswerDetail guide={politeness} text={text} correct={correct} questionId={questionId}/>:informationStrand?(text:string,correct:boolean,questionId:string)=><SourceTraceAnswerDetail text={text} correct={correct} questionId={questionId} guide={sourceTrace}/>:wordChange&&teaching?(text:string)=><WordChangeAnswerDetail text={text} guide={wordChange} teaching={teaching}/>:clausePairs?(text:string,correct:boolean)=><ClauseAnswerDetail text={text} correct={correct} roles={clausePairs.roles}/>:undefined;
 const returnToUnit=Boolean(strandLayout)||(level==='N4'&&!lesson.nextId);
 const sectionNavigation=(step!==5||!lessonPractice)&&<nav className="lesson-section-nav" aria-label={t('Navigasi bagian','Lesson section navigation')}>
  <button className="secondary-button" aria-label={step===0?t('Kembali ke unit dari Makna','Back to unit from Meaning'):undefined} disabled={step===0&&busy} onClick={()=>step===0?onBack():select(step-1)}><ArrowLeft size={15}/>{step===0?t('Kembali ke unit','Back to unit'):t(`Kembali ke ${steps[step-1]}`,`Back to ${steps[step-1]}`)}</button>
  <span role="status">{t(`Bagian ${step+1} dari 7`,`Section ${step+1} of 7`)}</span>
  <div className="lesson-section-actions">
   {step===6&&lesson.unitReview&&onUnitReview&&<button className="secondary-button" disabled={busy} onClick={()=>onUnitReview(lesson.unitReview!.id)}>{t(`Mini-review Unit ${lesson.unitReview.unitId.slice(1)}`,`Unit ${lesson.unitReview.unitId.slice(1)} mini-review`)}<ArrowRight size={15}/></button>}
   <button className="primary-button" disabled={step===6&&(busy||(!returnToUnit&&(reference?!progress.completed:!lesson.nextId)))} onClick={()=>step===6?(reference||returnToUnit?onBack():onLesson(lesson.nextId!)):select(step+1)}>
    {step===6?(returnToUnit?t('Kembali ke unit','Back to unit'):reference?t('Selesai','Finish'):t('Materi berikutnya','Next lesson')):t(`Lanjut ke ${steps[step+1]}`,`Continue to ${steps[step+1]}`)}{step===6&&reference&&!returnToUnit?<Check size={15}/>:<ArrowRight size={15}/>}
   </button>
  </div>
 </nav>;
 if(!teaching)return <div className="learn-error" role="alert">{t("Panduan materi belum lengkap. Instal ulang versi terbaru Obo.","Lesson guide unavailable. Reinstall the latest version of Obo.")}</div>;
 return <LearnScriptContext.Provider value={script??inheritedScript}><LearnObjectiveContext.Provider value={lesson.id}>
 <div ref={root} className="guided-lesson" data-strand-lesson={strandLayout} data-meaning-layout={step===0?meaningPage?.layout:undefined} data-reference-pages={reference?'true':undefined} data-time-counter-tutor={timeCounter?'true':undefined} data-demonstrative-tutor={demonstrativeTutor?'true':undefined} data-adjective-tutor={adjective?'true':undefined} data-balanced-tutor={tutor?'true':undefined} data-verb-tutor={verbTutor?'true':undefined} data-particle-tutor={particleTutor?'true':undefined} data-sentence-tutor={sentenceTutor?'true':undefined}>
  <header className="learn-detail-heading lesson-heading">
   <div className="strand-header">
    <div><h1><LessonText text={lesson.title}/></h1><p>JLPT {level}{lesson.strand?` · ${language==='en'?(englishStrands[lesson.strand]??lesson.strand):(indonesianStrands[lesson.strand]??lesson.strand)}`:''}{lesson.track==='bridge'?t(' · Jembatan',' · Bridge'):''}</p></div>
    <p className="strand-pattern"><Japanese text={strandPattern}/></p>
   </div>
   {aiAvailable&&<button ref={aiTrigger} type="button" className="secondary-button grammar-ai-trigger" aria-expanded={showAi} aria-controls={showAi?aiPanelId:undefined} aria-haspopup={aiDocked?undefined:'dialog'} onClick={()=>setAiOpen(open=>!open)}><Sparkles size={16}/>{t('Penjelasan AI','AI explanation')}</button>}
  </header>
  <div className="guided-layout">
   <aside className="lesson-index"><h2>{t("Isi materi","Lesson contents")}</h2><nav aria-label={t("Isi materi","Lesson contents")}>{steps.map((title,i)=><button key={i} data-lesson-step={i} aria-current={step===i?'step':undefined} onClick={()=>select(i)}>{title}</button>)}</nav></aside>
   <div className="guided-main">
    <section {...sectionProps(0)} className={`lesson-section${meaningPage?(meaningPage.layout==='particles'?' lesson-particle-meaning':meaningPage.layout==='verb-forms'?' lesson-verb-meaning':meaningPage.layout==='sentence-patterns'?' lesson-sentence-meaning':meaningPage.layout==='time-counters'?' lesson-time-counter-meaning':meaningPage.layout==='adjectives'?' lesson-adjective-meaning':' lesson-demonstrative-meaning'):''}`}>
     {verbStrand?<>{h(0,passiveVoice?.headings.meaning??t('Lihat dua sudut pandang','Look at two perspectives'))}<PassiveVoiceMeaning guide={passiveVoice} teaching={teaching} id={lesson.id}/></>:politenessStrand?<>{h(0,politeness?.headings.meaning??t('Bandingkan maksud dan nada','Compare intent and tone'))}<PolitenessMeaning guide={politeness} teaching={teaching}/></>:informationStrand?<>{h(0,sourceTrace?.headings.meaning??t('Telusuri informasi dalam kalimat','Trace the information in the sentence'))}<SourceTraceMeaning guide={sourceTrace} teaching={teaching} id={lesson.id}/></>:wordChange?<>{h(0,wordChange.headings.meaning)}<WordChangeMeaning guide={wordChange} teaching={teaching}/></>:clausePairs?<>{h(0,clausePairs.headings.meaning)}<ClausePairMeaning guide={clausePairs} teaching={teaching}/></>:comparisonQuantity?<>{h(0,t('Makna dalam konteks','Meaning in context'))}<ComparisonQuantityMeaning guide={comparisonQuantity} teaching={teaching}/></>:abilityPlans?<>{h(0,abilityPlans.meaningHeading)}<AbilityPlansMeaning guide={abilityPlans} teaching={teaching}/></>:timeAspect?<>{h(0,timeAspect.heading)}<TimeAspectMeaning guide={timeAspect} teaching={teaching}/></>:meaningPage&&enhanced?<>
      {h(0,enhanced.concept.heading)}
      <p className="lesson-concept-definition"><LessonText text={enhanced.concept.definition}/></p>
      {meaningPage.layout==='time-counters'&&timeCounter?<TimeCounterMeaning data={timeCounter.tutor.meaning}/>:meaningPage.layout==='demonstratives'&&demonstrativeTutor?<FrameTutorMeaning visual={enhanced.concept.visual} data={demonstrativeTutor.meaning} relation="alternatives" className="demonstrative-tutor-concept" pairDialogue/>:meaningPage.layout==='adjectives'&&adjective?<FrameTutorMeaning visual={enhanced.concept.visual} data={adjective.tutor.meaning} className="adjective-tutor-concept"/>:meaningPage.layout==='particles'?(particleTutor?.meaning?<ParticleTutorMeaning visual={enhanced.concept.visual} data={particleTutor.meaning}/>:<ParticleMeaning visual={enhanced.concept.visual} data={meaningPage}/>):meaningPage.layout==='verb-forms'?(verbTutor?<TutorMeaning data={meaningPage} tutor={verbTutor}/>:<VerbMeaning data={meaningPage}/>):meaningPage.layout==='sentence-patterns'&&sentenceTutor?<SentenceTutorMeaning visual={enhanced.concept.visual} example={meaningPage.example} tutor={sentenceTutor}/>:<><GrammarConcept singleRow={lesson.strand!=='Time & counters'} visual={enhanced.concept.visual} presentation={meaningPage.layout==='demonstratives'||meaningPage.layout==='sentence-patterns'?meaningPage.layout:undefined}/>
      <div className="lesson-well lesson-meaning-example"><p className="lesson-ja"><Japanese text={meaningPage.example.ja}/></p><p className="lesson-translation"><LessonText text={meaningPage.example.translation}/></p></div></>}
     </>:<>
     {h(0,teaching.meaningSpotlight?.heading||t("Pahami maksud kalimatnya.","Understand what the sentence means."))}
     <div className="lesson-meaning-purpose"><h3><Target size={20} aria-hidden="true"/>{t("Tujuan belajar","Learning goal")}</h3><p><LessonText text={teaching.goal}/></p></div>
     {enhanced&&<><p className="lesson-concept-definition"><LessonText text={enhanced.concept.definition}/></p><GrammarConcept singleRow={lesson.strand!=='Time & counters'} visual={enhanced.concept.visual}/></>}
     <p className="lesson-meaning-situation"><strong>{t("Situasinya: ","Situation: ")}</strong><LessonText text={teaching.situation}/></p>
     <div className="lesson-well lesson-meaning-example"><p className="lesson-ja"><Japanese text={teaching.examples[0].ja}/></p><p className="lesson-translation">{teaching.examples[0].translation}</p></div>
     <div className="lesson-meaning-columns"><div className="lesson-meaning-interpretation"><h3>{t("Apa maksud ucapan ini?","What does this mean?")}</h3>{paragraphs(teaching.meaningSpotlight?.interpretation||teaching.examples[0].note)}</div><div className="lesson-meaning-function"><h3>{t('Fungsi','Use of')} <Japanese text={patternText}/></h3>{paragraphs(teaching.meaning)}</div></div>
     </>}
    </section>
    <section {...sectionProps(1)} className={`lesson-section${reference?' demonstrative-panel':''}`}>
     {verbStrand?<>{h(1,passiveVoice?.headings.formation??t('Lacak perubahan kata kerjanya','Trace the change in the verb'))}<PassiveVoiceFormation guide={passiveVoice} teaching={teaching} id={lesson.id}/></>:politenessStrand?<>{h(1,politeness?.headings.formation??t('Bentuk ungkapannya','Build the expression'))}<PolitenessFormation guide={politeness} teaching={teaching}/></>:informationStrand?<>{h(1,sourceTrace?.headings.formation??t('Susun bagian kalimatnya','Put the sentence together'))}<SourceTraceFormation guide={sourceTrace} teaching={teaching}/></>:wordChange?<>{h(1,wordChange.headings.formation)}<WordChangeFormation guide={wordChange} teaching={teaching}/></>:clausePairs?<>{h(1,clausePairs.headings.formation)}<ClausePairFormation guide={clausePairs} teaching={teaching}/></>:comparisonQuantity?<>{h(1,t('Susun ungkapannya','Build the expression'))}<ComparisonQuantityFormation guide={comparisonQuantity} teaching={teaching}/></>:abilityPlans?<>{h(1,t('Pilih bentuk sesuai tujuan','Choose the form that fits your goal'))}<AbilityPlansFormation guide={abilityPlans} teaching={teaching}/></>:timeAspect?<>{h(1,timeAspect.change?t('Bentuk biasa sebelum ように','Plain form before ように'):t('Susunan bentuk','Build the form'))}<TimeAspectFormation guide={timeAspect} teaching={teaching}/></>:reference?<>{h(1,reference.formation.heading)}{timeCounter?<TimeCounterFormation data={timeCounter}/>:demonstrativeTutorPages?<FrameTutorFormation data={demonstrativeTutorPages}/>:adjective?<FrameTutorFormation data={adjective}/>:particleTutor?.formation&&particle?<FrameTutorFormation data={{formation:particle.formation,tutor:{formation:particleTutor.formation}}}/>:sentenceTutorPages?<SentenceTutorFormation data={sentenceTutorPages}/>:verbTutorPages?<VerbTutorFormation data={verbTutorPages}/>:verb?<VerbFormation data={verb.formation}/>:basicReference&&<DemonstrativeFormation data={basicReference.formation}/>}</>:<>
     {h(1,t("Susun kalimatnya, langkah demi langkah.","Build the sentence step by step."))}
     <div className="lesson-formula"><h3>{t("Pola utama","Main pattern")}</h3><p className="lesson-ja"><Japanese text={lesson.formation}/></p></div>
     <LessonFormationSteps steps={teaching.formation.steps} singleRow={lesson.strand!=='Time & counters'}/>
     <table className="lesson-formation-table"><thead><tr><th>{t("Bentuk awal","Base form")}</th><th>{t("Dengan pola ini","With this pattern")}</th><th>{t("Perhatikan","Note")}</th></tr></thead><tbody>{teaching.formation.rows.map((row,i)=><tr key={i}><td><Japanese text={row.base}/></td><td><Japanese text={row.formed}/></td><td><LessonText text={row.note}/></td></tr>)}</tbody></table><p className="lesson-formation-note"><LessonText text={teaching.formation.note}/></p></>}
    </section>
    <section {...sectionProps(2)} className={`lesson-section${reference?' demonstrative-panel':''}`}>
     {verbStrand?<>{h(2,passiveVoice?.headings.examples??t('Kenali bentuk di dalam kalimat','Recognize the form in a sentence'))}<PassiveVoiceExamples guide={passiveVoice} teaching={teaching} id={lesson.id}/></>:politenessStrand?<>{h(2,politeness?.headings.examples??t('Baca ungkapan dalam konteks','Read each expression in context'))}<PolitenessExamples guide={politeness} teaching={teaching}/></>:informationStrand?<>{h(2,sourceTrace?.headings.examples??t('Temukan pola dalam tiap contoh','Find the pattern in each example'))}<SourceTraceExamples guide={sourceTrace} teaching={teaching}/></>:wordChange?<>{h(2,wordChange.headings.examples)}<WordChangeExamples guide={wordChange} teaching={teaching}/></>:clausePairs?<>{h(2,clausePairs.headings.examples)}<ClausePairExamples guide={clausePairs}/></>:comparisonQuantity?<>{h(2,t('Baca angka dan temukan ungkapannya','Read the numbers and find the expression'))}<ComparisonQuantityExamples guide={comparisonQuantity} teaching={teaching}/></>:abilityPlans?<>{h(2,t('Temukan tujuan di setiap contoh','Find the goal in each example'))}<AbilityPlansExamples teaching={teaching}/></>:timeAspect?<>{h(2,timeAspect.change?t('Tiga perubahan dalam kehidupan sehari-hari','Three changes in everyday life'):t('Lihat tahap kegiatan dalam konteks','See the stage of an activity in context'))}<TimeAspectExamples guide={timeAspect} teaching={teaching}/></>:reference?<>{h(2,reference.examples.heading)}{tutorPages?<TutorExamples data={tutorPages}/>:<DemonstrativeExamples data={reference.examples}/>}</>:<>
     {h(2,t("Lihat polanya dalam situasi nyata.","See the pattern in context."))}
     <div className="learn-examples">{teaching.examples.map((example,i)=><div className="lesson-example" key={example.kind}><p className="lesson-context-label">{(language==='en'?['Sentence','Dialogue','Short reading']:['Kalimat','Percakapan','Bacaan singkat'])[i]} · {example.context}</p><div className="lesson-example-pair"><p className="lesson-ja"><Japanese text={example.ja}/></p><p className="lesson-translation">{exampleTranslation(example)}</p></div><p className="lesson-explanation"><LessonText text={example.note}/></p></div>)}</div></>}
    </section>
    <section {...sectionProps(3)} className={`lesson-section${reference?' demonstrative-panel':''}`}>
     {verbStrand?<>{h(3,passiveVoice?.headings.usage??t('Pilih bentuk sesuai maksud','Choose the form that fits your intent'))}<PassiveVoiceUsage guide={passiveVoice} teaching={teaching} id={lesson.id}/></>:politenessStrand?<>{h(3,politeness?.headings.usage??t('Sesuaikan ungkapan dengan situasi','Match the expression to the situation'))}<PolitenessUsage guide={politeness} teaching={teaching}/></>:informationStrand?<>{h(3,sourceTrace?.headings.usage??t('Gunakan petunjuk dalam konteks','Use the clues in the context'))}<SourceTraceUsage guide={sourceTrace} teaching={teaching}/></>:wordChange?<>{h(3,wordChange.headings.usage)}<WordChangeUsage guide={wordChange} teaching={teaching}/></>:clausePairs?<>{h(3,clausePairs.headings.usage)}<ClausePairUsage guide={clausePairs} teaching={teaching}/></>:comparisonQuantity?<>{h(3,t('Pilih bentuk sesuai situasi','Match the form to the situation'))}<ComparisonQuantityUsage guide={comparisonQuantity} teaching={teaching}/></>:abilityPlans?<>{h(3,t('Pilih ungkapan berdasarkan situasi','Choose an expression for the situation'))}<AbilityPlansUsage guide={abilityPlans} teaching={teaching}/></>:timeAspect?<>{h(3,timeAspect.change?t('Cari apa yang berubah','Find what changed'):t('Tentukan tahap yang ingin disampaikan','Identify the stage you want to describe'))}<TimeAspectUsage guide={timeAspect} teaching={teaching}/></>:reference?<>{h(3,reference.usage.heading)}{tutorPages?<TutorUsage data={tutorPages}/>:particle?<ParticleUsage data={particle.usage}/>:verb?<DemonstrativeUsage data={verb.usage}/>:standardReference&&<DemonstrativeUsage data={standardReference.usage}/>}</>:<>
     {h(3,t("Pilih ungkapan yang sesuai situasi.","Choose a pattern for the situation."))}
     <div className="lesson-usage-intro">{paragraphs(teaching.usage.when)}</div>
     {enhanced?<><ol className="lesson-decision-steps">{enhanced.decisions.steps.map((text,index)=><li key={index}><LessonText text={text}/></li>)}</ol><section className="lesson-borderline"><h3>{t("Ketika situasinya berubah","When the situation changes")}</h3><p><LessonText text={enhanced.decisions.borderline.situation}/></p><p className="lesson-borderline-choice"><LessonText text={enhanced.decisions.borderline.choice}/></p><p><LessonText text={enhanced.decisions.borderline.reason}/></p></section></>:<div className="lesson-usage-cases">{teaching.examples.slice(0,2).map(example=><div className="lesson-usage-case" key={example.kind}><p className="lesson-context-label">{example.context}</p><div><div className="lesson-example-pair"><p className="lesson-ja"><Japanese text={example.ja}/></p><p className="lesson-translation">{exampleTranslation(example)}</p></div><p className="lesson-explanation"><LessonText text={example.note}/></p></div></div>)}</div>}
     <div className="lesson-usage-nuance"><h3>{t("Nuansa yang perlu diperhatikan","Nuance")}</h3>{paragraphs(teaching.usage.nuance)}</div></>}
    </section>
    <section {...sectionProps(4)} className={`lesson-section${reference?' demonstrative-panel':''}`}>
     {verbStrand?<>{h(4,teaching.contrast.title)}<PassiveVoiceComparison guide={passiveVoice} teaching={teaching} id={lesson.id}/></>:politenessStrand?<>{h(4,politeness?teaching.contrast.title:t('Bandingkan dua ungkapan','Compare the two expressions'))}<PolitenessComparison guide={politeness} teaching={teaching}/></>:informationStrand?<>{h(4,teaching.contrast.title)}<SourceTraceComparison guide={sourceTrace} teaching={teaching}/></>:wordChange?<>{h(4,teaching.contrast.title)}<WordChangeComparison guide={wordChange} teaching={teaching}/></>:clausePairs?<>{h(4,teaching.contrast.title)}<ClausePairComparison guide={clausePairs} teaching={teaching}/></>:comparisonQuantity?<>{h(4,teaching.contrast.title)}<ComparisonQuantityContrast guide={comparisonQuantity} teaching={teaching}/></>:abilityPlans?<>{h(4,abilityPlans.comparison.heading)}<AbilityPlansComparison guide={abilityPlans} teaching={teaching}/></>:timeAspect?<>{h(4,timeAspect.change?t('Kemampuan saat ini atau kemampuan baru?','Current ability or gained ability?'):teaching.contrast.title)}<TimeAspectComparison guide={timeAspect} teaching={teaching}/></>:reference?<>{h(4,reference.comparison.heading)}{tutorPages?<TutorComparison data={tutorPages}/>:<DemonstrativeComparison data={reference.comparison}/>}</>:<>
     {h(4,enhanced?.comparison.title??teaching.contrast.title)}
     {enhanced?<div className="lesson-contrast"><table className="lesson-comparison-table"><thead><tr><th scope="col">{t("Aspek","Aspect")}</th><th scope="col"><LessonText text={enhanced.comparison.leftLabel}/></th><th scope="col"><LessonText text={enhanced.comparison.rightLabel}/></th></tr></thead><tbody>{enhanced.comparison.rows.map((row,index)=><tr key={index}><th scope="row"><LessonText text={row.aspect}/></th><td><LessonText text={row.left}/></td><td><LessonText text={row.right}/></td></tr>)}</tbody></table></div>:<div className="lesson-contrast"><div className="lesson-comparison">{(['left','right'] as const).map((side,i)=><div key={side}><p className="lesson-context-label">{i===0?t("Pola pertama","First pattern"):t("Pola pembanding","Comparison pattern")}</p><p className="lesson-ja"><Japanese text={teaching.contrast[side].ja}/></p><p className="lesson-translation">{teaching.contrast[side].translation}</p><p className="lesson-explanation"><LessonText text={teaching.contrast[side].note}/></p></div>)}</div><div className="lesson-contrast-takeaway"><h3>{t("Apa pembeda utamanya?","What is the main difference?")}</h3>{paragraphs(teaching.contrast.takeaway)}</div></div>}
     {teaching.mistakes.length>0&&<div className="lesson-mistakes"><h3>{enhanced?t("Perhatikan bentuk dan konteksnya","Form and context to watch for"):t("Kesalahan yang perlu diperhatikan","Common mistakes")}</h3>{teaching.mistakes.map((mistake,i)=><div className="lesson-mistake-row" key={i}><div><p><strong className={enhanced?undefined:"lesson-error-label"}>{enhanced?t("Perhatikan: ","Note: "):t("Keliru: ","Incorrect: ")}</strong><Japanese text={mistake.wrong}/></p><p><strong>{t("Perbaikan: ","Correction: ")}</strong><Japanese text={mistake.right}/></p></div><p><LessonText text={mistake.reason}/></p></div>)}</div>}</>}
    </section>
    <section {...sectionProps(5)} className={`lesson-section${reference?' demonstrative-panel':''}${strandLayout?` strand-practice ${strandLayout}-practice`:''}`}>
     {h(5,verbStrand?(passiveVoice?.headings.practice??t('Pilih bentuk kata kerja yang sesuai','Choose the verb form that fits')):politenessStrand?(politeness?.headings.practice??t('Pilih ungkapan yang sesuai situasi','Choose the expression that fits the situation')):informationStrand?(sourceTrace?.headings.practice??t('Pilih kalimat yang menyampaikan maksudnya','Choose the sentence that conveys the meaning')):wordChange?wordChange.headings.practice:clausePairs?clausePairs.headings.practice:comparisonQuantity?t('Periksa angka dan maknanya','Check the numbers and the meaning'):abilityPlans?t('Pilih ucapan untuk tiap situasi','Choose what to say in each situation'):timeAspect?t('Pilih ucapan yang sesuai dengan situasi','Choose the statement that fits the situation'):reference?.practice.heading??t("Cek pemahamanmu.","Check your understanding."))}
     {strandLayout&&<p className="strand-lead">{passiveVoice?t("Sesudah menjawab, periksa bentuk pasif dan waktu kejadiannya.","After submitting, check the passive form and its tense."):politeness?t("Sesudah menjawab, periksa hubungan, tujuan, dan bentuknya.","After submitting, review the relationship, purpose, and wording."):sourceTrace?<LessonText text={t("Periksa bentuk sebelum そうです setelah mengirim jawaban.","After submitting, check the form before そうです.")}/>:verbStrand?t('Sesudah menjawab, periksa bentuk dan maknanya.','After submitting, review the form and its meaning.'):politenessStrand?t('Perhatikan siapa yang berbicara dan apa tujuannya.','Consider who is speaking and what they want to convey.'):informationStrand?t('Sesudah menjawab, baca kembali kalimat dan alasannya.','After submitting, review the sentence and the explanation.'):wordChange?t('Cocokkan bentuk yang kamu pilih dengan petunjuk pada soal.','Match the form you chose to the clues in the question.'):clausePairs?t('Cocokkan hubungan kedua bagian dengan situasinya.','Match the relationship between the two parts to the situation.'):comparisonQuantity?t('Periksa apakah bentuk yang kamu pilih sesuai dengan data dan situasinya.','Check that your choice fits the data and situation.'):abilityPlans?t('Cari petunjuk yang membedakan rencana, upaya, dan perubahan.','Look for clues that distinguish plans, efforts, and changes.'):t('Gunakan petunjuk waktu dan konteks. Setelah memilih jawaban, baca alasannya.','Use the time and context clues. After choosing an answer, read the explanation.')}</p>}
     {tutorPages&&lessonPractice&&<p className="tutor-intro"><LessonText text={tutorPages.practice.intro}/></p>}
     {lessonPractice?<Practice key={lessonPractice.id} practice={lessonPractice} focusRequest={focusRequest} busy={busy} active={active&&step===5} onAnswer={onAnswer} onRestart={onRestart} lesson layout={strandLayout?'strand':undefined} questionContext={questionContext} answerDetail={answerDetail} tutor={tutor?{headings:tutor.practice.headings}:undefined} onBack={()=>select(4)} onFinish={()=>select(6)}/>:<div className="lesson-practice-start"><p>{reference?<LessonText text={reference.practice.intro}/>:<>{t(`Jawab ${questionCount} soal satu per satu, lalu baca pembahasannya.`,`Answer ${questionCount} questions one at a time and review the explanations.`)}</>}</p><button className="primary-button" disabled={busy} onClick={start}>{t('Mulai latihan','Start practice')}<ArrowRight size={16}/></button>{!reference&&!strandLayout&&<p className="lesson-explanation">{t("Jawaban tersimpan di komputer ini. Kamu boleh mengulang latihan tanpa mengunci materi berikutnya.","Answers are saved on this computer. You can retry and open the next lesson at any time.")}</p>}</div>}
    </section>
    <section {...sectionProps(6)} className={`lesson-section${reference?' demonstrative-panel':''}`}>
     {verbStrand?<>{h(6,passiveVoice?.headings.summary??t('Terapkan perubahan bentuk','Apply the change in form'))}<PassiveVoiceSummary guide={passiveVoice} teaching={teaching} id={lesson.id} draft={draft} onDraft={setDraft}/></>:politenessStrand?<>{h(6,politeness?.headings.summary??t('Cek situasi sebelum menulis','Check the situation before writing'))}<PolitenessSummary guide={politeness} teaching={teaching} id={lesson.id} draft={draft} onDraft={setDraft}/></>:informationStrand?<>{h(6,sourceTrace?.headings.summary??t('Gunakan pola dalam kalimat baru','Use the pattern in a new sentence'))}<SourceTraceSummary guide={sourceTrace} teaching={teaching} id={lesson.id} draft={draft} onDraft={setDraft}/></>:wordChange?<>{h(6,wordChange.headings.summary)}<WordChangeSummary guide={wordChange} teaching={teaching} id={lesson.id} draft={draft} onDraft={setDraft}/></>:clausePairs?<>{h(6,clausePairs.headings.summary)}<ClausePairSummary guide={clausePairs} teaching={teaching} id={lesson.id} draft={draft} onDraft={setDraft}/></>:comparisonQuantity?<>{h(6,t('Gunakan pola dalam kalimatmu','Use the pattern in your own sentence'))}<ComparisonQuantitySummary guide={comparisonQuantity} teaching={teaching} id={lesson.id} draft={draft} onDraft={setDraft}/></>:abilityPlans?<>{h(6,abilityPlans.summaryHeading)}<AbilityPlansSummary guide={abilityPlans} teaching={teaching} id={lesson.id} draft={draft} onDraft={setDraft}/></>:timeAspect?<>{h(6,timeAspect.change?t('Ingat keadaan dulu dan sekarang','Remember what changed from before to now'):t('Ingat tahap yang disampaikan','Remember which stage the pattern describes'))}<TimeAspectSummary guide={timeAspect} teaching={teaching} id={lesson.id} draft={draft} onDraft={setDraft}/></>:reference?<>{h(6,reference.summary.heading)}{tutorPages&&summaryMeaning?<TutorSummary data={tutorPages} meaning={summaryMeaning} id={lesson.id} draft={draft} onDraft={setDraft} completed={progress.completed} questionCount={questionCount} pairDialogue={Boolean(demonstrativeTutor)}/>:<DemonstrativeSummary data={reference.summary} id={lesson.id} draft={draft} onDraft={setDraft}/>}</>:<>
     {h(6,t("Yang perlu kamu ingat.","What to remember."))}
     <div className="lesson-summary-points">{teaching.summary.map((point,i)=><div className="lesson-summary-row" key={point}><span className="lesson-context-label">{t('Poin','Point')} {i+1}</span><p><LessonText text={point}/></p></div>)}</div>
     <div className="lesson-summary-reminder"><h3>{t("Contoh pengingat","Reminder example")}</h3><div className="lesson-example-pair"><p className="lesson-ja"><Japanese text={teaching.examples[0].ja}/></p><div><p className="lesson-translation">{teaching.examples[0].translation}</p><p className="lesson-explanation"><LessonText text={teaching.examples[0].note}/></p></div></div></div>
     <div className="lesson-writing"><h3>{enhanced?t("Coba terapkan polanya.","Try using the pattern."):t("Coba buat satu kalimat.","Try writing a sentence.")}</h3><p><LessonText text={teaching.production.prompt}/></p>{enhanced&&<div className="lesson-production-given" aria-label={t("Unsur yang diberikan","Given elements")}>{enhanced.production.given.map((text,index)=><span key={index}><LessonText text={text}/></span>)}</div>}<div className="lesson-writing-toolbar"><label className="lesson-writing-label" htmlFor={`lesson-writing-${lesson.id}`}>{t("Kalimatmu","Your sentence")}</label><button type="button" role="switch" aria-checked={writingRomaji} className={`romaji-toggle${writingRomaji?' is-active':''}`} onClick={toggleWritingRomaji}><Keyboard size={15} aria-hidden="true"/><span>あ Romaji → Hiragana</span><span className="romaji-toggle-state">{writingRomaji?t('Aktif','On'):t('Nonaktif','Off')}</span></button></div><textarea ref={writingRef} id={`lesson-writing-${lesson.id}`} lang="ja" value={draft} onCompositionStart={()=>{writingComposing.current=true;}} onCompositionEnd={e=>{writingComposing.current=false;setDraft(e.currentTarget.value);}} onChange={e=>handleWritingChange(e.target.value,e.target.selectionStart??e.target.value.length)} placeholder={writingRomaji?t("Ketik romaji atau kalimat Jepangmu di sini…","Type romaji or your Japanese sentence here…"):t("Tulis kalimat Jepangmu di sini…","Write your Japanese sentence here…")} spellCheck={false}/><p className="lesson-explanation">{t("Latihan mandiri · tidak dinilai otomatis. Draf hanya disimpan selama materi ini terbuka.","Self-guided practice. Your draft is kept while the lesson is open.")}</p>{enhanced&&<div className="lesson-production-rubric"><h4>{t("Periksa kalimatmu","Check your sentence")}</h4><ul>{enhanced.production.rubric.map((text,index)=><li key={index}><LessonText text={text}/></li>)}</ul></div>}{level==='N4'&&!enhanced&&<p className="lesson-explanation"><LessonText text={teaching.production.note}/></p>}</div>
     <section className="lesson-status" aria-label={t("Progres materi","Lesson progress")}><div><h3>{progress.completed?t("Materi selesai","Lesson complete"):t("Progres belajarmu","Your progress")}</h3><p>{t(`Jawab seluruh ${questionCount} soal latihan untuk menyelesaikan materi.`,`Answer all ${questionCount} practice questions to complete the lesson.`)}</p><p className="lesson-explanation">{t('Nilai terakhir','Latest score')}: {progress.latest??'—'} · {t('Terbaik','Best')}: {progress.best??'—'}</p></div></section></>}
    </section>
    {!strandLayout&&sectionNavigation}
   </div>
  </div>
  {strandLayout&&sectionNavigation}
 </div>
 {showAi&&ai&&<GrammarExplanationPanel key={language} id={aiPanelId} headingId={`${aiPanelId}-title`} courseId={ai.course} objectiveId={lesson.id} docked={aiDocked} configured={ai.configured} onClose={closeAi} onOpenSettings={()=>{
  returnFromAiSettings.current=true;
  ai.onOpenSettings();
 }}/>}
 </LearnObjectiveContext.Provider></LearnScriptContext.Provider>;
}
