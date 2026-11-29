import {useContext,useEffect,useRef,useState,type CSSProperties,type ReactNode,type Ref} from 'react';
import {ArrowLeft,ArrowRight,Check,Plus,RotateCcw} from 'lucide-react';
import type {LearnAnswerPayload,LearnPractice,LearnQuestion} from './learn-shared';
import {isReadingPracticePrompt} from './learn-shared';
import {Japanese,LearnScriptContext,LessonText} from './LearnJapanese';
import StarOrderQuestion from './practice/StarOrderQuestion';
import ClozePassageView from './practice/ClozePassageView';
import ProductionQuestion from './practice/ProductionQuestion';
import './question-spotlight.css';
import './practice-formats.css';
import {useLanguage} from './language';

function StemDisplay({stem,targetText,objectiveId,reading}:{stem:string;targetText?:string;objectiveId:string;reading?:string}){
 if(!targetText)return <Japanese text={stem} objectiveId={objectiveId} reading={reading}/>;
 const idx=stem.indexOf(targetText);
 if(idx<0)return <Japanese text={stem} objectiveId={objectiveId} reading={reading}/>;
 const before=stem.slice(0,idx),after=stem.slice(idx+targetText.length);
 return <>{before&&<Japanese text={before} objectiveId={objectiveId}/>}<u className="learn-target-underline"><Japanese text={targetText} objectiveId={objectiveId}/></u>{after&&<Japanese text={after} objectiveId={objectiveId}/>}</>;
}

function parseDialogueStem(stem:string):{speaker:string;text:string}[]|null{
 const lines=stem.split(/\r?\n/u).map(line=>line.trim()).filter(Boolean);
 if(lines.length<2)return null;
 const turns:{speaker:string;text:string}[]=[];
 for(const line of lines){
  const match=/^([A-ZＡ-Ｚ])\s*[:：]\s*(.+)$/u.exec(line);
  if(!match)return null;
  turns.push({speaker:match[1].normalize('NFKC'),text:match[2]});
 }
 return turns;
}

export type PracticeRecap={backLabel:string;onBack:()=>void;latestScore?:number|null;bestScore?:number|null};
export type PracticeProps={practice:LearnPractice;focusRequest:number;busy:boolean;onAnswer:(id:string,answer:LearnAnswerPayload)=>void;onRestart:()=>void;stacked?:boolean;active?:boolean;lesson?:boolean;layout?:'strand';onBack?:()=>void;onFinish?:()=>void;onOpenObjective?:(objectiveId:string)=>void;recap?:PracticeRecap;label?:string;tutor?:{headings:{questionId:string;heading:string}[]};spotlight?:{context:string;headingRef:Ref<HTMLHeadingElement>;onExit:()=>void;onImport:()=>void};stemReading?:(question:LearnQuestion)=>string|undefined;questionContext?:(question:LearnQuestion)=>ReactNode;answerDetail?:(text:string,correct:boolean,questionId:string)=>ReactNode};

/** Uses only the safe public questions and submitted-answer feedback from main. */
export default function Practice({practice,focusRequest,busy,onAnswer,onRestart,stacked=false,active:visible=true,lesson=false,layout,onBack,onFinish,onOpenObjective,recap,label:customLabel,spotlight,tutor,stemReading,questionContext,answerDetail}:PracticeProps){
 const {t,language}=useLanguage();
 const label=customLabel??t('Latihan grammar','Grammar practice');
 const usesOriginalLanguage=practice.language&&practice.language!==language;
 const hasTranslatedPrompts=practice.questions.some(question=>question.promptLanguage===language);
 const retryInCurrentLanguage=practice.retryLanguage===language;
 const retryLabel=retryInCurrentLanguage?t('Latihan dalam bahasa Indonesia','Practice in English'):t('Ulangi latihan','Retry practice');
 const script=useContext(LearnScriptContext);
 const [index,setIndex]=useState(()=>{const first=practice.questions.findIndex(q=>!practice.answers.some(a=>a.questionId===q.id));return first<0?practice.questions.length-1:first;});
 const [showRecap,setShowRecap]=useState(()=>Boolean(recap&&practice.completed));
 const active=practice.questions[index],answer=practice.answers.find(a=>a.questionId===active.id);
 const containerRef=useRef<HTMLElement|null>(null),recapHeadingRef=useRef<HTMLHeadingElement|null>(null);
 const headings=useRef<Record<string,HTMLHeadingElement|null>>({}),feedbacks=useRef<Record<string,HTMLDivElement|null>>({}),pending=useRef<string|null>(null);
 const inRecap=Boolean(recap&&practice.completed&&showRecap);
 useEffect(()=>{
  if(!visible)return;
  if(inRecap){
   containerRef.current?.closest('.learn-page')?.scrollTo(0,0);
   recapHeadingRef.current?.focus({preventScroll:true});
   return;
  }
  const target=headings.current[active.id];
  if(spotlight)target?.closest('.learn-page')?.scrollTo(0,0);
  else if(recap)containerRef.current?.scrollIntoView({behavior:'auto',block:'start'});
  else target?.scrollIntoView({behavior:'auto',block:'start'});
  target?.focus({preventScroll:true});
 },[active.id,focusRequest,inRecap]);
 useEffect(()=>{
  if(busy||!pending.current)return;
  const id=pending.current;pending.current=null;
  if(visible&&!inRecap){const target=feedbacks.current[id]??headings.current[id];target?.scrollIntoView({behavior:'auto',block:'nearest'});target?.focus({preventScroll:true});}
 },[busy,practice.answers,inRecap]);
 const questions=stacked?practice.questions:[active];
 const last=index===practice.questions.length-1;
 const strand=layout==='strand';
 const answerByQuestion=new Map(practice.answers.map(item=>[item.questionId,item]));
 const correctCount=practice.answers.filter(item=>item.correct).length;
 const incorrectCount=practice.answers.length-correctCount;
 const firstUnansweredIndex=practice.questions.findIndex(q=>!answerByQuestion.has(q.id));
 const maxReachableIndex=firstUnansweredIndex<0?practice.questions.length-1:firstUnansweredIndex;
 const nextAction=<button className="primary-button" disabled={!answer||busy||(!spotlight&&!lesson&&!recap&&last)} onClick={()=>spotlight&&last?spotlight.onExit():lesson&&last?onFinish?.():recap&&last?setShowRecap(true):setIndex(i=>i+1)}>{spotlight&&last?t("Kembali ke unit","Back to unit"):lesson&&last?t("Lanjut ke Ringkasan","Continue to Summary"):recap&&last?t("Lihat rekapitulasi","View summary"):t("Soal berikutnya","Next question")}<ArrowRight size={15}/></button>;
 const diagnostics=(()=>{
  if(!practice.completed||!onOpenObjective)return [];
  const grouped=new Map<string,{objectiveId:string;title?:string;correct:number;total:number}>();
  for(const item of practice.answers){
   if(!item.objectiveId)continue;
   const entry=grouped.get(item.objectiveId)??{objectiveId:item.objectiveId,title:item.objectiveTitle,correct:0,total:0};
   entry.total+=1;if(item.correct)entry.correct+=1;if(!entry.title&&item.objectiveTitle)entry.title=item.objectiveTitle;
   grouped.set(item.objectiveId,entry);
  }
  return [...grouped.values()].sort((a,b)=>(a.correct/a.total)-(b.correct/b.total)||a.objectiveId.localeCompare(b.objectiveId));
 })();
 const diagnosticsSection=diagnostics.length>0&&<section className="review-diagnostics" aria-label={t('Ringkasan per materi','Breakdown by lesson')}>
  <h3>{t('Ringkasan per materi','Breakdown by lesson')}</h3>
  <ul>{diagnostics.map(item=>{const needsReview=item.correct<item.total;return <li key={item.objectiveId} className={needsReview?'needs-review':'mastered'}>
   <div className="review-diagnostic-info">
    <span className={`review-diagnostic-badge ${needsReview?'needs-review':'mastered'}`}>{needsReview?t('Perlu ditinjau','Review suggested'):<><Check size={13}/>{t('Mantap','Solid')}</>}</span>
    <div><strong>{item.objectiveId}{item.title?<> · <LessonText text={item.title} objectiveId={item.objectiveId}/></>:''}</strong><span>{t(`${item.correct}/${item.total} tepat`,`${item.correct}/${item.total} correct`)}</span></div>
   </div>
   <button className={needsReview?'secondary-button':'text-button'} disabled={busy} onClick={()=>onOpenObjective!(item.objectiveId)}>{t('Tinjau materi','Review lesson')}<ArrowRight size={14}/></button>
  </li>;})}</ul>
 </section>;
 return <section ref={containerRef} className={`learn-practice ${stacked||lesson?'lesson-practice':''} ${recap?'is-review':''} ${spotlight?'question-spotlight-practice':''} ${tutor?'tutor-practice':''} ${active.kind==='cloze'?'has-cloze':''}`} aria-label={label}>
  {!tutor&&!strand&&<div className="learn-practice-header">{spotlight?<><button className="text-button" disabled={busy} onClick={spotlight.onExit}><ArrowLeft size={16}/>{t("Kembali ke unit","Back to unit")}</button><div><h1 ref={spotlight.headingRef} tabIndex={-1}>{label}</h1><p className="question-spotlight-context">{spotlight.context}</p></div></>:<h2>{label}</h2>}<span>{t(`${practice.answers.length} / ${practice.questions.length} dijawab`,`${practice.answers.length} / ${practice.questions.length} answered`)}</span></div>}
  {usesOriginalLanguage&&<p className="learn-muted">{hasTranslatedPrompts?t('Pilihan jawaban dan pembahasan memakai bahasa aslinya.','Answer choices and feedback use their original language.'):t('Latihan ini memakai bahasa aslinya.','This attempt uses its original language.')}</p>}
  {!lesson&&(recap?<div className="learn-progress-track">
   <div className="learn-progress-segments" data-dense={practice.questions.length>15||undefined} style={{'--segment-count':practice.questions.length} as CSSProperties} role="group" aria-label={t('Progres per soal','Progress by question')}>
    {practice.questions.map((q,i)=>{
     const item=answerByQuestion.get(q.id);
     const state=item?(item.correct?'correct':'incorrect'):'unanswered';
     const current=!inRecap&&i===index;
     const reachable=Boolean(item)||i<=maxReachableIndex;
     const stateLabel=state==='correct'?t('tepat','correct'):state==='incorrect'?t('belum tepat','incorrect'):t('belum dijawab','unanswered');
     return <button key={q.id} type="button" className={`learn-progress-segment ${state}${current?' current':''}`} data-state={state} data-current={current||undefined} disabled={busy||!reachable} aria-current={current?'step':undefined} aria-label={t(`Soal ${i+1} dari ${practice.questions.length}: ${stateLabel}`,`Question ${i+1} of ${practice.questions.length}: ${stateLabel}`)} title={t(`Soal ${i+1}: ${stateLabel}`,`Question ${i+1}: ${stateLabel}`)} onClick={()=>{setShowRecap(false);setIndex(i);}}/>;
    })}
   </div>
   <div className="learn-progress-meta">
    <span>{inRecap?t('Selesai · Klik segmen untuk meninjau soal','Complete · Click a segment to review a question'):t(`Posisi: Soal ${index+1} dari ${practice.questions.length}`,`Position: Question ${index+1} of ${practice.questions.length}`)}</span>
    <div className="learn-progress-legend">
     <span className="legend-correct"><i aria-hidden="true"/>{t(`${correctCount} tepat`,`${correctCount} correct`)}</span>
     <span className="legend-incorrect"><i aria-hidden="true"/>{t(`${incorrectCount} salah`,`${incorrectCount} wrong`)}</span>
     <span className="legend-unanswered"><i aria-hidden="true"/>{t(`${practice.questions.length-practice.answers.length} tersisa`,`${practice.questions.length-practice.answers.length} left`)}</span>
    </div>
   </div>
  </div>:<progress aria-label={t("Progres latihan","Practice progress")} max={practice.questions.length} value={practice.answers.length}/>)}
  {inRecap&&recap?<div className="learn-recap">
   <div className="learn-recap-summary" role="status">
    <div className="learn-recap-score" aria-hidden="true">
     <strong>{practice.score}%</strong>
     <span>{correctCount}/{practice.questions.length}</span>
    </div>
    <div className="learn-recap-copy">
     <h2 ref={recapHeadingRef} tabIndex={-1}>{t('Latihan selesai','Practice complete')} · {practice.score}%</h2>
     <p>{retryInCurrentLanguage?t('Skor ini tetap tersimpan saat kamu memulai latihan baru.','Your score stays saved when you start a new attempt.'):incorrectCount>0?t(`${correctCount} dari ${practice.questions.length} soal tepat, ${incorrectCount} soal perlu ditinjau. Tinjau materi yang ditandai di bawah sebelum mencoba lagi.`,`${correctCount} of ${practice.questions.length} questions correct, ${incorrectCount} to review. Review the highlighted lessons below before trying again.`):t(`Semua ${practice.questions.length} soal terjawab tepat. Kamu siap melanjutkan ke materi berikutnya.`,`All ${practice.questions.length} questions answered correctly. You are ready to move on.`)}</p>
     {recap.bestScore!=null&&<span className="learn-recap-best">{t(`Nilai terbaik: ${recap.bestScore}%`,`Best score: ${recap.bestScore}%`)}</span>}
    </div>
   </div>
   {diagnosticsSection}
   <div className="learn-recap-actions">
    <button className="primary-button" disabled={busy} onClick={recap.onBack}><ArrowLeft size={16}/>{recap.backLabel}</button>
    <div className="learn-recap-secondary">
     <button className="secondary-button" disabled={busy} onClick={onRestart}><RotateCcw size={15}/>{retryLabel}</button>
     <button className="text-button" disabled={busy} onClick={()=>{const firstWrong=practice.questions.findIndex(q=>answerByQuestion.get(q.id)?.correct===false);setIndex(firstWrong>=0?firstWrong:0);setShowRecap(false);}}>{t('Lihat pembahasan soal','Review answers')}<ArrowRight size={15}/></button>
    </div>
   </div>
  </div>:<>
   {!recap&&practice.completed&&<div className="learn-practice-result" role="status"><Check size={21}/><div><h2>{t('Latihan selesai','Practice complete')} · {practice.score}%</h2><p>{retryInCurrentLanguage?t('Skor ini tetap tersimpan saat kamu memulai latihan baru.','Your score stays saved when you start a new attempt.'):t('Jawabanmu tersimpan. Baca kembali pembahasannya atau coba lagi.','Your answers are saved. Review the explanations or try again.')}</p></div><button className="secondary-button" disabled={busy} onClick={onRestart}><RotateCcw size={15}/>{retryLabel}</button></div>}
   {!recap&&diagnosticsSection}
   {questions.map(question=>{
    const n=practice.questions.indexOf(question),submitted=practice.answers.find(a=>a.questionId===question.id);
    const kind=question.kind??'mcq';
    const tutorHeading=usesOriginalLanguage?undefined:tutor?.headings.find(item=>item.questionId===question.id)?.heading;
    const objectiveId=question.id.split('-Q')[0];
    const hide=script==='furigana'&&!submitted&&(question.hideFurigana??isReadingPracticePrompt(question.prompt));
    const context=questionContext?.(question);
    const promptParts=answerDetail&&kind==='mcq'?question.prompt.split(/\n\s*\n/u):[question.prompt];
    const questionTitle=promptParts.pop()??question.prompt;
    const formatBadge=kind==='star-order'?t('Susun ★','Star order'):kind==='cloze'?t('Paragraf rumpang','Cloze passage'):kind==='production'?(question.production?.mode==='dialogue-response'?t('Respon dialog','Dialogue response'):t('Produksi kalimat','Sentence completion')):undefined;
    const skillLabel=question.skill?({form:t("Bentuk","Form"),meaning:t("Makna","Meaning"),application:t("Penerapan","Application"),context:t("Konteks","Context"),nuance:t("Nuansa","Nuance"),correction:t("Perbaikan","Correction"),exam:t("Latihan ujian","Exam practice")}[question.skill]):undefined;
    const metaTag=formatBadge??(!tutor&&!strand?skillLabel:undefined);
    const submitAnswer=(payload:LearnAnswerPayload)=>{pending.current=question.id;setIndex(n);headings.current[question.id]?.focus({preventScroll:true});onAnswer(question.id,payload);};
    const prompt=<>
     <span className={`learn-muted${tutor||strand?' tutor-question-count':''}`}>{spotlight||tutor||strand?t(`Soal ${n+1} dari ${practice.questions.length}`,`Question ${n+1} of ${practice.questions.length}`):t(`SOAL ${n+1} / ${practice.questions.length}`,`QUESTION ${n+1} / ${practice.questions.length}`)}{metaTag?' · '+metaTag:''}</span>
     {promptParts.map((part,index)=><p key={index} className="strand-practice-intro" lang={question.promptLanguage}><LessonText text={part} objectiveId={objectiveId}/></p>)}
     {tutor?<div className="tutor-question-prompt"><h2 ref={el=>{headings.current[question.id]=el;}} tabIndex={-1} lang={tutorHeading?undefined:question.promptLanguage}><LessonText text={tutorHeading??questionTitle} objectiveId={objectiveId}/></h2>{tutorHeading&&<p lang={question.promptLanguage}><LessonText text={questionTitle} objectiveId={objectiveId}/></p>}</div>:<h2 ref={el=>{headings.current[question.id]=el;}} tabIndex={-1} lang={question.promptLanguage}><LessonText text={questionTitle} objectiveId={objectiveId}/></h2>}
     {kind==='mcq'&&question.stem&&(()=>{const turns=parseDialogueStem(question.stem);return turns?<div className="learn-stem-dialogue" role="group" aria-label={t('Percakapan','Dialogue')}>{turns.map((turn,i)=><div key={i} className={`learn-stem-turn${turn.speaker==='B'?' is-second':''}`}><span className="learn-stem-speaker" aria-hidden="true">{turn.speaker}</span><p className="learn-stem-line"><StemDisplay stem={turn.text} targetText={question.targetText} objectiveId={objectiveId} reading={script==='furigana'&&!hide?stemReading?.(question):undefined}/></p></div>)}</div>:<p className="learn-stem"><StemDisplay stem={question.stem} targetText={question.targetText} objectiveId={objectiveId} reading={script==='furigana'&&!hide?stemReading?.(question):undefined}/></p>;})()}
    </>;
    const feedback=submitted&&<div ref={el=>{feedbacks.current[question.id]=el;}} tabIndex={-1} className={`learn-feedback ${submitted.correct?'correct':'incorrect'}`} role="status"><strong>{submitted.correct?t("Tepat.","Correct."):t("Belum tepat.","Incorrect.")}</strong>{submitted.sampleAnswer&&<div className="learn-feedback-model"><span className="learn-feedback-model-label">{t('Jawaban model','Model answer')}</span><p className="learn-feedback-model-ja"><Japanese text={submitted.sampleAnswer} objectiveId={submitted.objectiveId??objectiveId}/></p></div>}<p><LessonText text={submitted.explanation} objectiveId={submitted.objectiveId??objectiveId}/></p>{submitted.objectiveId&&onOpenObjective&&<div className="learn-feedback-source"><span>{t('Materi terkait','Related lesson')}: <strong>{submitted.objectiveId}</strong>{submitted.objectiveTitle?<> · <LessonText text={submitted.objectiveTitle} objectiveId={submitted.objectiveId}/></>:''}</span><button className="text-button" disabled={busy} onClick={()=>onOpenObjective(submitted.objectiveId!)}>{t('Tinjau materi','Review lesson')}<ArrowRight size={14}/></button></div>}</div>;
    if(kind==='cloze'&&question.cloze){
     return <LearnScriptContext.Provider key={question.id} value={hide?'kanji':script}><div className="learn-question" lang={practice.language??language} data-current={n===index||undefined}>
      <ClozePassageView practice={practice} question={question} objectiveId={objectiveId} submitted={submitted} busy={busy} promptHeader={prompt} feedbackNode={feedback} onChoose={optionId=>submitAnswer({optionId})}/>
     </div></LearnScriptContext.Provider>;
    }
    const interactive=kind==='star-order'&&question.starOrder?<StarOrderQuestion key={question.id} question={question} objectiveId={objectiveId} submitted={submitted} busy={busy} onSubmit={orderedOptionIds=>submitAnswer({orderedOptionIds})}/>
     :kind==='production'&&question.production?<ProductionQuestion key={question.id} question={question} objectiveId={objectiveId} submitted={submitted} busy={busy} onSubmit={inputs=>submitAnswer({inputs})}/>
     :<><div className="learn-options">{question.options.map((option,i)=><button key={option.id} data-option-id={option.id} aria-pressed={submitted?submitted.optionId===option.id:undefined} disabled={busy||!!submitted} className={`${submitted?.correctOptionId===option.id?'correct':''} ${submitted?.optionId===option.id&&!submitted.correct?'incorrect':''}`} onClick={()=>submitAnswer({optionId:option.id})}><span>{String.fromCharCode(65+i)}</span>{/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u.test(option.text)?<Japanese text={option.text} objectiveId={objectiveId}/>:<span className="learn-option-text">{option.text}</span>}{submitted?.correctOptionId===option.id&&<Check size={17}/>}</button>)}</div>{tutor&&!submitted&&<p className="tutor-save-hint">{t("Jawabanmu akan tersimpan setelah dipilih.","Selecting an answer saves it.")}</p>}</>;
    const body=<>
     {context?<div className="strand-question-context">{context}<div className="strand-practice-prompt">{prompt}</div></div>:strand?<div className="strand-practice-prompt">{prompt}</div>:prompt}
     {interactive}
    </>;
    const selected=answerDetail&&kind==='mcq'&&submitted?question.options.find(option=>option.id===submitted.optionId):undefined;
    return <LearnScriptContext.Provider key={question.id} value={hide?'kanji':script}><div className="learn-question" lang={practice.language??language} data-current={n===index||undefined}>
     {answerDetail&&kind==='mcq'?<div className="strand-answer-layout"><div>{body}</div>{submitted&&<div>{selected&&answerDetail(selected.text,submitted.correct,question.id)}{feedback}</div>}</div>:<>{body}{feedback}</>}
    </div></LearnScriptContext.Provider>;
   })}
   <div className="learn-practice-footer"><div>{lesson&&<button className="secondary-button" onClick={onBack}><ArrowLeft size={15}/>{t("Kembali ke Perbandingan","Back to Comparison")}</button>}{(!tutor||index>0)&&<button className="text-button" disabled={index===0||busy} onClick={()=>setIndex(i=>i-1)}><ArrowLeft size={15}/>{lesson?t("Soal sebelumnya","Previous question"):t("Sebelumnya","Previous")}</button>}</div>{(tutor||strand)&&<span className="tutor-section-count">{t("Bagian 6 dari 7","Section 6 of 7")}</span>}{spotlight?<div className="question-spotlight-actions">{practice.completed&&<button className="secondary-button" disabled={busy} onClick={spotlight.onImport}><Plus size={16}/>{t("Tambah ke Hafalan","Add to Flashcards")}</button>}{nextAction}</div>:recap&&practice.completed&&!last?<div className="learn-practice-footer-actions"><button className="secondary-button" disabled={busy} onClick={()=>setShowRecap(true)}>{t('Lihat rekapitulasi','View summary')}</button>{nextAction}</div>:nextAction}</div>
  </>}
 </section>;
}
