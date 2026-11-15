import {useEffect,useRef,useState} from 'react';
import {ArrowLeft,ArrowRight,Check,Target} from 'lucide-react';
import type {LearnLesson,LearnPractice,LearnTeachingExample,ObjectiveProgress} from './learn-shared';
import {Japanese,LessonText,LearnObjectiveContext} from './LearnJapanese';
import Practice from './LearnPractice';
import {grammarPatternWithReadings} from './learn-pattern';
import {displayLearnText,type LearnScript} from './learn-script';
import {useLearnWords} from './learn-tokenizer';
import {readableLearnText} from './learn-reading-layout';
import './guided-lesson.css';
import GrammarConcept from './GrammarConcept';
import './grammar-revamp.css';
import {DemonstrativeFormation,DemonstrativeExamples,DemonstrativeUsage,DemonstrativeComparison,DemonstrativeSummary} from './DemonstrativePanels';
import {ParticleMeaning,ParticleUsage} from './ParticlePanels';
import {VerbMeaning,VerbFormation} from './VerbPanels';
import './sentence-pages.css';

const steps=['Makna','Pola','Contoh','Penggunaan','Perbandingan','Latihan','Ringkasan'] as const;
const paragraphs=(text:string)=>text.split(/\n\s*\n/u).map((paragraph,index)=><p key={index}><LessonText text={paragraph}/></p>);
// Preserve authored text; dialogue speaker labels start a new visual line even
// when an author entered the translated turns together on one source line.
const exampleTranslation=(example:LearnTeachingExample)=>example.kind==='dialogue'?example.translation.replace(/[ \t]+(?=[A-ZＡ-Ｚ][ \t]*[:：])/gu,'\n'):example.translation;
type Props={lesson:LearnLesson;progress:ObjectiveProgress;busy:boolean;active:boolean;practice:LearnPractice|null;focusRequest:number;script:LearnScript;scriptBusy:boolean;onScriptChange:(script:LearnScript)=>void;onStart:()=>void;onRestart:()=>void;onAnswer:(id:string,option:string)=>void;onLesson:(id:string)=>void;onBack:()=>void};
export default function GuidedLesson({lesson,progress,busy,active,practice,focusRequest,script,scriptBusy,onScriptChange,onStart,onRestart,onAnswer,onLesson,onBack}:Props){
 const [step,setStep]=useState(0),[draft,setDraft]=useState(''),[focus,setFocus]=useState(0);
 const headings=useRef<(HTMLHeadingElement|null)[]>([]),root=useRef<HTMLDivElement>(null);
 const patternText=grammarPatternWithReadings(lesson.pattern),{words:patternWords}=useLearnWords(displayLearnText(patternText,'kanji'),script==='kana');
 const teaching=lesson.teaching,enhanced=teaching?.version===2?teaching:null,lessonPractice=practice?.contextId===lesson.id?practice:null;
 const meaningPage=enhanced?.meaningPage;
 const particle=enhanced?.particlePages,verb=enhanced?.verbPages,standardReference=enhanced?.demonstrativePages??enhanced?.sentencePages,basicReference=standardReference??particle,reference=basicReference??verb;
 const questionCount=lessonPractice?.questions.length??lesson.questionCount;
 function select(index:number){setStep(index);setFocus(n=>n+1);}
 // Section navigation starts a new page; Settings never changes this focus counter.
 useEffect(()=>{if(focus&&active){root.current?.closest('.learn-page')?.scrollTo({top:0,behavior:'auto'});if(step===5&&lessonPractice)headings.current[step]?.scrollIntoView({block:'start',behavior:'auto'});headings.current[step]?.focus({preventScroll:true});}},[focus]);
 const h=(i:number,title:string)=><h2 id={`lesson-${lesson.id}-${i}`} ref={el=>{headings.current[i]=el;}} tabIndex={-1}><LessonText text={title}/></h2>;
 const sectionProps=(i:number)=>({'aria-labelledby':`lesson-${lesson.id}-${i}`,hidden:step!==i,className:'lesson-section','data-lesson-panel':i});
 function start(){setStep(5);onStart();}
 if(!teaching)return <div className="learn-error" role="alert">Panduan materi belum lengkap. Instal ulang versi terbaru Obo.</div>;
 return <LearnObjectiveContext.Provider value={lesson.id}><div ref={root} className="guided-lesson" data-meaning-layout={step===0?meaningPage?.layout:undefined} data-reference-pages={reference?'true':undefined}>
  <header className="learn-detail-heading lesson-heading">
   <h1><LessonText text={lesson.title}/></h1>
   <div className="lesson-header-row"><p className="learn-pattern"><Japanese text={grammarPatternWithReadings(lesson.pattern)}/></p><span className="learn-badge">JLPT N5{lesson.track==='bridge'?' · Jembatan':''}</span><label className="lesson-script-control"><input aria-label="Gunakan kana" type="checkbox" role="switch" checked={script==='kana'} disabled={scriptBusy} onChange={e=>onScriptChange(e.target.checked?'kana':'kanji')}/><span className="lesson-switch-track" aria-hidden="true"/>Kana</label></div>
  </header>
  <div className="guided-layout">
   <aside className="lesson-index"><h2>Isi materi</h2><nav aria-label="Isi materi">{steps.map((title,i)=><button key={title} data-lesson-step={i} aria-current={step===i?'step':undefined} onClick={()=>select(i)}>{title}</button>)}</nav></aside>
   <div className="guided-main">
    <section {...sectionProps(0)} className={`lesson-section${meaningPage?(meaningPage.layout==='particles'?' lesson-particle-meaning':meaningPage.layout==='verb-forms'?' lesson-verb-meaning':meaningPage.layout==='sentence-patterns'?' lesson-sentence-meaning':' lesson-demonstrative-meaning'):''}`}>
     {meaningPage&&enhanced?<>
      {h(0,enhanced.concept.heading)}
      <p className="lesson-concept-definition"><LessonText text={enhanced.concept.definition}/></p>
      {meaningPage.layout==='particles'?<ParticleMeaning visual={enhanced.concept.visual} data={meaningPage}/>:meaningPage.layout==='verb-forms'?<VerbMeaning data={meaningPage}/>:<><GrammarConcept visual={enhanced.concept.visual} presentation={meaningPage.layout}/>
      <div className="lesson-well lesson-meaning-example"><p className="lesson-ja"><Japanese text={meaningPage.example.ja}/></p><p className="lesson-translation"><LessonText text={meaningPage.example.translation}/></p></div></>}
     </>:<>
     {h(0,teaching.meaningSpotlight?.heading||'Pahami maksud kalimatnya.')}
     <div className="lesson-meaning-purpose"><h3><Target size={20} aria-hidden="true"/>Tujuan belajar</h3><p><LessonText text={teaching.goal}/></p></div>
     {enhanced&&<><p className="lesson-concept-definition"><LessonText text={enhanced.concept.definition}/></p><GrammarConcept visual={enhanced.concept.visual}/></>}
     <p className="lesson-meaning-situation"><strong>Situasinya: </strong><LessonText text={teaching.situation}/></p>
     <div className="lesson-well lesson-meaning-example"><p className="lesson-ja"><Japanese text={teaching.examples[0].ja}/></p><p className="lesson-translation">{teaching.examples[0].translation}</p></div>
     <div className="lesson-meaning-columns"><div className="lesson-meaning-interpretation"><h3>Apa maksud ucapan ini?</h3>{paragraphs(teaching.meaningSpotlight?.interpretation||teaching.examples[0].note)}</div><div className="lesson-meaning-function"><h3>Fungsi <span lang="ja">{readableLearnText(patternText,script,lesson.id,patternWords)}</span></h3>{paragraphs(teaching.meaning)}</div></div>
     </>}
    </section>
    <section {...sectionProps(1)} className={`lesson-section${reference?' demonstrative-panel':''}`}>
     {reference?<>{h(1,reference.formation.heading)}{verb?<VerbFormation data={verb.formation}/>:basicReference&&<DemonstrativeFormation data={basicReference.formation}/>}</>:<>
     {h(1,'Susun kalimatnya, langkah demi langkah.')}
     <div className="lesson-formula"><h3>Pola utama</h3><p className="lesson-ja"><Japanese text={lesson.formation}/></p></div>
     <div className="lesson-formation-steps">{teaching.formation.steps.map((item,i)=><div className="lesson-formation-step" key={i}><div className="lesson-transformation"><Japanese text={item.from}/><ArrowRight size={20} aria-label="menjadi"/><Japanese text={item.to}/></div><p className="lesson-explanation"><LessonText text={item.note}/></p></div>)}</div>
     <table className="lesson-formation-table"><thead><tr><th>Bentuk awal</th><th>Dengan pola ini</th><th>Perhatikan</th></tr></thead><tbody>{teaching.formation.rows.map((row,i)=><tr key={i}><td><Japanese text={row.base}/></td><td><Japanese text={row.formed}/></td><td><LessonText text={row.note}/></td></tr>)}</tbody></table><p className="lesson-formation-note"><LessonText text={teaching.formation.note}/></p></>}
    </section>
    <section {...sectionProps(2)} className={`lesson-section${reference?' demonstrative-panel':''}`}>
     {reference?<>{h(2,reference.examples.heading)}<DemonstrativeExamples data={reference.examples}/></>:<>
     {h(2,'Lihat polanya dalam situasi nyata.')}
     <div className="learn-examples">{teaching.examples.map((example,i)=><div className="lesson-example" key={example.kind}><p className="lesson-context-label">{['Kalimat','Percakapan','Bacaan singkat'][i]} · {example.context}</p><div className="lesson-example-pair"><p className="lesson-ja"><Japanese text={example.ja}/></p><p className="lesson-translation">{exampleTranslation(example)}</p></div><p className="lesson-explanation"><LessonText text={example.note}/></p></div>)}</div></>}
    </section>
    <section {...sectionProps(3)} className={`lesson-section${reference?' demonstrative-panel':''}`}>
     {reference?<>{h(3,reference.usage.heading)}{particle?<ParticleUsage data={particle.usage}/>:verb?<DemonstrativeUsage data={verb.usage}/>:standardReference&&<DemonstrativeUsage data={standardReference.usage}/>}</>:<>
     {h(3,'Pilih ungkapan yang sesuai situasi.')}
     <div className="lesson-usage-intro">{paragraphs(teaching.usage.when)}</div>
     {enhanced?<><ol className="lesson-decision-steps">{enhanced.decisions.steps.map((text,index)=><li key={index}><LessonText text={text}/></li>)}</ol><section className="lesson-borderline"><h3>Ketika situasinya berubah</h3><p><LessonText text={enhanced.decisions.borderline.situation}/></p><p className="lesson-borderline-choice"><LessonText text={enhanced.decisions.borderline.choice}/></p><p><LessonText text={enhanced.decisions.borderline.reason}/></p></section></>:<div className="lesson-usage-cases">{teaching.examples.slice(0,2).map(example=><div className="lesson-usage-case" key={example.kind}><p className="lesson-context-label">{example.context}</p><div><div className="lesson-example-pair"><p className="lesson-ja"><Japanese text={example.ja}/></p><p className="lesson-translation">{exampleTranslation(example)}</p></div><p className="lesson-explanation"><LessonText text={example.note}/></p></div></div>)}</div>}
     <div className="lesson-usage-nuance"><h3>Nuansa yang perlu diperhatikan</h3>{paragraphs(teaching.usage.nuance)}</div></>}
    </section>
    <section {...sectionProps(4)} className={`lesson-section${reference?' demonstrative-panel':''}`}>
     {reference?<>{h(4,reference.comparison.heading)}<DemonstrativeComparison data={reference.comparison}/></>:<>
     {h(4,enhanced?.comparison.title??teaching.contrast.title)}
     {enhanced?<div className="lesson-contrast"><table className="lesson-comparison-table"><thead><tr><th scope="col">Aspek</th><th scope="col"><LessonText text={enhanced.comparison.leftLabel}/></th><th scope="col"><LessonText text={enhanced.comparison.rightLabel}/></th></tr></thead><tbody>{enhanced.comparison.rows.map((row,index)=><tr key={index}><th scope="row"><LessonText text={row.aspect}/></th><td><LessonText text={row.left}/></td><td><LessonText text={row.right}/></td></tr>)}</tbody></table></div>:<div className="lesson-contrast"><div className="lesson-comparison">{(['left','right'] as const).map((side,i)=><div key={side}><p className="lesson-context-label">{i===0?'Pola pertama':'Pola pembanding'}</p><p className="lesson-ja"><Japanese text={teaching.contrast[side].ja}/></p><p className="lesson-translation">{teaching.contrast[side].translation}</p><p className="lesson-explanation"><LessonText text={teaching.contrast[side].note}/></p></div>)}</div><div className="lesson-contrast-takeaway"><h3>Apa pembeda utamanya?</h3>{paragraphs(teaching.contrast.takeaway)}</div></div>}
     <div className="lesson-mistakes"><h3>{enhanced?'Perhatikan bentuk dan konteksnya':'Kesalahan yang perlu diperhatikan'}</h3>{teaching.mistakes.map((mistake,i)=><div className="lesson-mistake-row" key={i}><div><p><strong className={enhanced?undefined:"lesson-error-label"}>{enhanced?'Perhatikan: ':'Keliru: '}</strong><Japanese text={mistake.wrong}/></p><p><strong>Perbaikan: </strong><Japanese text={mistake.right}/></p></div><p><LessonText text={mistake.reason}/></p></div>)}</div></>}
    </section>
    <section {...sectionProps(5)} className={`lesson-section${reference?' demonstrative-panel':''}`}>
     {h(5,reference?.practice.heading??'Cek pemahamanmu.')}
     {lessonPractice?<Practice key={lessonPractice.id} practice={lessonPractice} focusRequest={focusRequest} busy={busy} active={active&&step===5} onAnswer={onAnswer} onRestart={onRestart} lesson onBack={()=>select(4)} onFinish={()=>select(6)}/>:<div className="lesson-practice-start"><p>{reference?<LessonText text={reference.practice.intro}/>:<>{enhanced?'Empat soal menguji konteks, makna, koreksi, dan penerapan.':'Tiga soal menguji bentuk, makna, dan penerapan.'} Jawab satu per satu, lalu baca pembahasannya.</>}</p><button className="primary-button" disabled={busy} onClick={start}>Mulai latihan<ArrowRight size={16}/></button>{!reference&&<p className="lesson-explanation">Jawaban tersimpan di komputer ini. Kamu boleh mengulang latihan tanpa mengunci materi berikutnya.</p>}</div>}
    </section>
    <section {...sectionProps(6)} className={`lesson-section${reference?' demonstrative-panel':''}`}>
     {reference?<>{h(6,reference.summary.heading)}<DemonstrativeSummary data={reference.summary} id={lesson.id} draft={draft} onDraft={setDraft}/></>:<>
     {h(6,'Yang perlu kamu ingat.')}
     <div className="lesson-summary-points">{teaching.summary.map((point,i)=><div className="lesson-summary-row" key={point}><span className="lesson-context-label">Poin {i+1}</span><p><LessonText text={point}/></p></div>)}</div>
     <div className="lesson-summary-reminder"><h3>Contoh pengingat</h3><div className="lesson-example-pair"><p className="lesson-ja"><Japanese text={teaching.examples[0].ja}/></p><div><p className="lesson-translation">{teaching.examples[0].translation}</p><p className="lesson-explanation"><LessonText text={teaching.examples[0].note}/></p></div></div></div>
     <div className="lesson-writing"><h3>{enhanced?'Coba terapkan polanya.':'Coba buat satu kalimat.'}</h3><p><LessonText text={teaching.production.prompt}/></p>{enhanced&&<div className="lesson-production-given" aria-label="Unsur yang diberikan">{enhanced.production.given.map((text,index)=><span key={index}><LessonText text={text}/></span>)}</div>}<label className="lesson-writing-label" htmlFor={`lesson-writing-${lesson.id}`}>Kalimatmu</label><textarea id={`lesson-writing-${lesson.id}`} lang="ja" value={draft} onChange={e=>setDraft(e.target.value)} placeholder="Tulis kalimat Jepangmu di sini…" spellCheck={false}/><p className="lesson-explanation">Latihan mandiri · tidak dinilai otomatis. Draf hanya disimpan selama materi ini terbuka.</p>{enhanced&&<div className="lesson-production-rubric"><h4>Periksa kalimatmu</h4><ul>{enhanced.production.rubric.map((text,index)=><li key={index}><LessonText text={text}/></li>)}</ul></div>}</div>
     <section className="lesson-status" aria-label="Progres materi"><div><h3>{progress.completed?'Materi selesai':'Progres belajarmu'}</h3><p>Mulai latihan mencatat materi sebagai dipelajari. Jawab seluruh {questionCount} soal latihan untuk menyelesaikan materi. Nilai dicatat terpisah.</p><p className="lesson-explanation">Nilai terakhir: {progress.latest??'—'} · Terbaik: {progress.best??'—'}</p></div></section></>}
    </section>
    {(step!==5||!lessonPractice)&&<nav className="lesson-section-nav" aria-label="Navigasi bagian"><button className="secondary-button" aria-label={step===0?'Kembali ke unit dari Makna':undefined} disabled={step===0&&busy} onClick={()=>step===0?onBack():select(step-1)}><ArrowLeft size={15}/>{step===0?'Kembali ke unit':`Kembali ke ${steps[step-1]}`}</button><span role="status">Bagian {step+1} dari 7</span><button className="primary-button" disabled={step===6&&(busy||(reference?!progress.completed:!lesson.nextId))} onClick={()=>step===6?(reference?onBack():onLesson(lesson.nextId!)):select(step+1)}>{step===6?(reference?'Selesai':'Materi berikutnya'):`Lanjut ke ${steps[step+1]}`}{step===6&&reference?<Check size={15}/>:<ArrowRight size={15}/>}</button></nav>}
   </div>
  </div>
 </div></LearnObjectiveContext.Provider>;
}
