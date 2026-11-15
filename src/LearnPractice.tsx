import {useEffect,useRef,useState,type Ref} from 'react';
import {ArrowLeft,ArrowRight,Check,Plus,RotateCcw} from 'lucide-react';
import type {LearnPractice} from './learn-shared';
import {Japanese,LessonText} from './LearnJapanese';
import './question-spotlight.css';

export type PracticeProps={practice:LearnPractice;focusRequest:number;busy:boolean;onAnswer:(id:string,option:string)=>void;onRestart:()=>void;stacked?:boolean;active?:boolean;lesson?:boolean;onBack?:()=>void;onFinish?:()=>void;label?:string;spotlight?:{context:string;headingRef:Ref<HTMLHeadingElement>;onExit:()=>void;onImport:()=>void}};
/** Uses only the safe public questions and submitted-answer feedback from main. */
export default function Practice({practice,focusRequest,busy,onAnswer,onRestart,stacked=false,active:visible=true,lesson=false,onBack,onFinish,label='Latihan grammar',spotlight}:PracticeProps){
 const [index,setIndex]=useState(()=>{const first=practice.questions.findIndex(q=>!practice.answers.some(a=>a.questionId===q.id));return first<0?practice.questions.length-1:first;});
 const active=practice.questions[index],answer=practice.answers.find(a=>a.questionId===active.id);
 const headings=useRef<Record<string,HTMLHeadingElement|null>>({}),feedbacks=useRef<Record<string,HTMLDivElement|null>>({}),pending=useRef<string|null>(null);
 useEffect(()=>{if(visible){const target=headings.current[active.id];if(spotlight)target?.closest('.learn-page')?.scrollTo(0,0);else target?.scrollIntoView({behavior:'auto',block:'start'});target?.focus({preventScroll:true});}},[active.id,focusRequest]);
 useEffect(()=>{
  if(busy||!pending.current)return;
  const id=pending.current;pending.current=null;
  if(visible){const target=feedbacks.current[id]??headings.current[id];target?.scrollIntoView({behavior:'auto',block:'nearest'});target?.focus({preventScroll:true});}
 },[busy,practice.answers]);
 const questions=stacked?practice.questions:[active];
 const last=index===practice.questions.length-1;
 const nextAction=<button className="primary-button" disabled={!answer||busy||(!spotlight&&!lesson&&last)} onClick={()=>spotlight&&last?spotlight.onExit():lesson&&last?onFinish?.():setIndex(i=>i+1)}>{spotlight&&last?'Kembali ke unit':lesson&&last?'Lanjut ke Ringkasan':'Soal berikutnya'}<ArrowRight size={15}/></button>;
 return <section className={`learn-practice ${stacked||lesson?'lesson-practice':''} ${spotlight?'question-spotlight-practice':''}`} aria-label={label}>
  <div className="learn-practice-header">{spotlight?<><button className="text-button" disabled={busy} onClick={spotlight.onExit}><ArrowLeft size={16}/>Kembali ke unit</button><div><h1 ref={spotlight.headingRef} tabIndex={-1}>{label}</h1><p className="question-spotlight-context">{spotlight.context}</p></div></>:<h2>{label}</h2>}<span>{practice.answers.length} / {practice.questions.length} dijawab</span></div>
  {!lesson&&<progress aria-label="Progres latihan" max={practice.questions.length} value={practice.answers.length}/>}
  {practice.completed&&<div className="learn-practice-result" role="status"><Check size={21}/><div><h2>Latihan selesai · {practice.score}%</h2><p>Jawabanmu tersimpan. Baca kembali pembahasannya atau coba lagi.</p></div><button className="secondary-button" disabled={busy} onClick={onRestart}><RotateCcw size={15}/>Ulangi latihan</button></div>}
  {questions.map(question=>{
   const n=practice.questions.indexOf(question),submitted=practice.answers.find(a=>a.questionId===question.id);
   return <div className="learn-question" key={question.id} data-current={n===index||undefined}>
    <span className="learn-muted">{spotlight?`Soal ${n+1} dari ${practice.questions.length}`:`SOAL ${n+1} / ${practice.questions.length}`}{question.skill?' · '+({form:'Bentuk',meaning:'Makna',application:'Penerapan',context:'Konteks',nuance:'Nuansa',correction:'Perbaikan',exam:'Latihan ujian'}[question.skill]):''}</span>
    <h2 ref={el=>{headings.current[question.id]=el;}} tabIndex={-1}><LessonText text={question.prompt} objectiveId={question.id.split('-Q')[0]}/></h2>
    {question.stem&&<p className="learn-stem"><Japanese text={question.stem} objectiveId={question.id.split('-Q')[0]}/></p>}
    <div className="learn-options">{question.options.map((option,i)=><button key={option.id} data-option-id={option.id} aria-pressed={submitted?submitted.optionId===option.id:undefined} disabled={busy||!!submitted} className={`${submitted?.correctOptionId===option.id?'correct':''} ${submitted?.optionId===option.id&&!submitted.correct?'incorrect':''}`} onClick={()=>{pending.current=question.id;setIndex(n);headings.current[question.id]?.focus({preventScroll:true});onAnswer(question.id,option.id);}}><span>{String.fromCharCode(65+i)}</span>{/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u.test(option.text)?<Japanese text={option.text} objectiveId={question.id.split('-Q')[0]}/>:<span className="learn-option-text">{option.text}</span>}{submitted?.correctOptionId===option.id&&<Check size={17}/>}</button>)}</div>
    {submitted&&<div ref={el=>{feedbacks.current[question.id]=el;}} tabIndex={-1} className={`learn-feedback ${submitted.correct?'correct':'incorrect'}`} role="status"><strong>{submitted.correct?'Tepat.':'Belum tepat.'}</strong><p><LessonText text={submitted.explanation} objectiveId={question.id.split('-Q')[0]}/></p></div>}
   </div>;
  })}
  <div className="learn-practice-footer"><div>{lesson&&<button className="secondary-button" onClick={onBack}><ArrowLeft size={15}/>Kembali ke Perbandingan</button>}<button className="text-button" disabled={index===0||busy} onClick={()=>setIndex(i=>i-1)}><ArrowLeft size={15}/>{lesson?'Soal sebelumnya':'Sebelumnya'}</button></div>{spotlight?<div className="question-spotlight-actions">{practice.completed&&<button className="secondary-button" disabled={busy} onClick={spotlight.onImport}><Plus size={16}/>Tambah ke Hafalan</button>}{nextAction}</div>:nextAction}</div>
 </section>;
}
