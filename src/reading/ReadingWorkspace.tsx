import {useEffect,useMemo,useRef,useState} from 'react';
import {ArrowLeft,BookMarked,BookOpen,BookmarkPlus,CheckCircle2,ChevronLeft,ChevronRight,GraduationCap,Highlighter,Languages,LoaderCircle,RotateCcw,Sparkles,X,XCircle} from 'lucide-react';
import type {ReadingFeedback,ReadingGlossaryEntry,ReadingMode,ReadingQuestionSkill,ReadingSession} from '../reading-shared';
import type {VocabularyDraft} from '../study-shared';
import {LessonText} from '../LearnJapanese';
import SaveVocabularyDialog from '../SaveVocabularyDialog';
import ReadingPassageView from './ReadingPassageView';
import ReadingDictionaryPopup,{type ReadingLookupRequest} from './ReadingDictionaryPopup';
import ReadingGlossaryPopover from './ReadingGlossaryPopover';
import {useLanguage} from '../language';

type Props={
 session:ReadingSession;
 busy:boolean;
 onBack:()=>void;
 onAnswer:(questionId:string,optionId:string)=>Promise<void>;
 onSubmitExam:(answers:{questionId:string;optionId:string}[])=>Promise<void>;
 onRestart:(mode:ReadingMode)=>void;
 onOpenGrammar:(objectiveId:string)=>void;
 onExamLockChange:(locked:boolean)=>void;
};

const optionLabels=['A','B','C','D'];

export default function ReadingWorkspace({session,busy,onBack,onAnswer,onSubmitExam,onRestart,onOpenGrammar,onExamLockChange}:Props){
 const {t}=useLanguage();
 const [index,setIndex]=useState(()=>{
  if(session.completed)return 0;
  const firstOpen=session.questions.findIndex(q=>!session.answers.some(a=>a.questionId===q.id));
  return firstOpen>=0?firstOpen:0;
 });
 const [examDrafts,setExamDrafts]=useState<Record<string,string>>({});
 const [showRecap,setShowRecap]=useState(session.completed);
 const [showTranslations,setShowTranslations]=useState(false);
 const [showGlossary,setShowGlossary]=useState(false);
 const [showPromptTranslation,setShowPromptTranslation]=useState(false);
 const [evidenceNonce,setEvidenceNonce]=useState(0);
 const [lookup,setLookup]=useState<ReadingLookupRequest|null>(null);
 const [saveDraft,setSaveDraft]=useState<VocabularyDraft|null>(null);
 const [savedNotice,setSavedNotice]=useState('');
 const glossaryBtnRef=useRef<HTMLButtonElement>(null);

 const isExamActive=session.mode==='exam'&&!session.completed;

 useEffect(()=>{
  onExamLockChange(isExamActive);
  return()=>onExamLockChange(false);
 },[isExamActive,onExamLockChange]);

 useEffect(()=>{
  setShowRecap(session.completed);
  setExamDrafts({});
  setShowTranslations(false);
  setShowGlossary(false);
  setShowPromptTranslation(false);
  setLookup(null);
  const firstOpen=session.questions.findIndex(q=>!session.answers.some(a=>a.questionId===q.id));
  setIndex(session.completed?0:firstOpen>=0?firstOpen:0);
 },[session.id]);

 useEffect(()=>{
  setShowPromptTranslation(false);
 },[index]);

 useEffect(()=>{
  if(session.completed&&session.mode==='exam')setShowRecap(true);
 },[session.completed,session.mode]);

 const question=session.questions[index]??session.questions[0];
 const answerMap=useMemo(()=>new Map<string,ReadingFeedback>(session.answers.map(a=>[a.questionId,a])),[session.answers]);
 const currentAnswer=question?answerMap.get(question.id):undefined;
 const lookupEnabled=session.mode==='practice'||session.completed;
 const answeredCount=isExamActive?Object.keys(examDrafts).length:session.answers.length;
 const allExamAnswered=isExamActive&&session.questions.every(q=>Boolean(examDrafts[q.id]));
 const canTranslatePrompt=session.courseId==='jlpt-n5'&&session.mode==='practice'&&Boolean(question?.promptTranslation);

 const activeUnderlineIds=question?.underlineSpanIds??[];
 const activeEvidenceIds=currentAnswer?.evidenceSpanIds??[];

 const skillLabel=(skill:ReadingQuestionSkill)=>{
  switch(skill){
   case 'detail':return t('Pemahaman Detail','Detail');
   case 'reference':return t('Rujukan Kata','Reference');
   case 'inference':return t('Inferensi & Alasan','Inference');
   case 'match':return t('Kesesuaian Isi','Content Match');
   case 'info-search':return t('Pencarian Informasi','Info Search');
  }
 };

 function openSaveFromGlossary(entry:ReadingGlossaryEntry){
  setShowGlossary(false);
  setSaveDraft({
   term:entry.term,
   reading:entry.reading,
   meaning:entry.meaning,
   dictionary:t('Glosarium Dokkai Obo','Obo Dokkai Glossary'),
  });
 }

 async function handleSelectOption(optionId:string){
  if(!question||busy)return;
  if(isExamActive){
   setExamDrafts(prev=>({...prev,[question.id]:optionId}));
   return;
  }
  if(currentAnswer)return;
  await onAnswer(question.id,optionId);
 }

 async function handleSubmitExam(){
  if(!allExamAnswered||busy)return;
  await onSubmitExam(session.questions.map(q=>({questionId:q.id,optionId:examDrafts[q.id]})));
 }

 return <div className="reading-workspace">
  <div className="reading-topbar">
   <div className="reading-topbar-left">
    <button type="button" className="text-button" disabled={busy} onClick={onBack}><ArrowLeft size={15}/>{t('Daftar bacaan','All passages')}</button>
    <span className={`reading-mode-badge is-${session.mode}`}>
     {session.mode==='practice'?<BookOpen size={13} aria-hidden="true"/>:<GraduationCap size={13} aria-hidden="true"/>}
     {session.mode==='practice'?t('Mode Latihan','Practice Mode'):t('Mode Ujian','Exam Mode')}
    </span>
    <span className="reading-topbar-progress">{answeredCount} / {session.questions.length} {t('terjawab','answered')}</span>
   </div>
   <div className="reading-topbar-right">
    {isExamActive
     ?<span className="reading-exam-hint">{t('Furigana, glosarium & kamus nonaktif selama ujian','Furigana, glossary & dictionary disabled during exam')}</span>
     :<>
      {session.glossary.length>0&&<button ref={glossaryBtnRef} type="button" className="secondary-button reading-compact-btn" aria-expanded={showGlossary} onClick={()=>{setLookup(null);setShowGlossary(v=>!v);}}>
       <BookMarked size={14}/>{t(`Glosarium (${session.glossary.length})`,`Glossary (${session.glossary.length})`)}
      </button>}
      {session.completed&&<button type="button" className="secondary-button reading-compact-btn" aria-pressed={showTranslations} onClick={()=>setShowTranslations(v=>!v)}>
       <Languages size={14}/>{showTranslations?t('Sembunyikan terjemahan','Hide translation'):t('Tampilkan terjemahan','Show translation')}
      </button>}
     </>}
   </div>
  </div>

  {savedNotice&&<div className="reading-notice" role="status">
   <span>{savedNotice}</span>
   <button type="button" className="text-button" onClick={()=>setSavedNotice('')} aria-label={t('Tutup pemberitahuan','Dismiss notice')}><X size={14}/></button>
  </div>}

  <div className="reading-workspace-grid">
   <div className="reading-left-column">
    <ReadingPassageView
     format={session.format}
     header={session.documentHeader}
     blocks={session.blocks}
     glossary={session.glossary}
     activeUnderlineIds={showRecap?[]:activeUnderlineIds}
     activeEvidenceIds={showRecap?[]:activeEvidenceIds}
     evidenceNonce={evidenceNonce}
     showTranslations={session.completed&&showTranslations}
     lookupEnabled={lookupEnabled}
     scriptOverride={isExamActive?'kanji':undefined}
     onLookup={req=>{setShowGlossary(false);setLookup(req);}}
    />
    {lookupEnabled&&<p className="reading-lookup-tip">{t('Tip: Klik kata Jepang di bacaan untuk membuka kamus offline & simpan ke Hafalan.','Tip: Click any Japanese word in the passage for offline dictionary lookup & saving to Hafalan.')}</p>}
   </div>

   <div className="reading-right-column">
    <nav className="reading-stepper" aria-label={t('Navigasi soal bacaan','Reading question navigation')}>
     {session.questions.map((q,idx)=>{
      const fb=answerMap.get(q.id);
      const drafted=isExamActive&&Boolean(examDrafts[q.id]);
      const status=fb?(fb.correct?'is-correct':'is-wrong'):drafted?'is-draft':'';
      return <button
       key={q.id}
       type="button"
       className={`reading-step-pill ${status}${!showRecap&&idx===index?' is-current':''}`}
       aria-current={!showRecap&&idx===index?'step':undefined}
       onClick={()=>{setShowRecap(false);setIndex(idx);}}
      >
       {idx+1}
      </button>;
     })}
     {session.completed&&<button
      type="button"
      className={`reading-step-pill reading-recap-pill${showRecap?' is-current':''}`}
      onClick={()=>setShowRecap(true)}
     >
      <Sparkles size={13} aria-hidden="true"/>{t('Bedah','Review')}
     </button>}
    </nav>

    {showRecap&&session.completed?<section className="reading-recap-card" aria-label={t('Bedah bacaan','Post-reading review')}>
     <div className="reading-recap-score">
      <div>
       <span className="reading-recap-kicker">{session.mode==='exam'?t('Hasil Mode Ujian','Exam Result'):t('Latihan Selesai','Practice Complete')}</span>
       <h2>{session.score??0}%</h2>
       <p>{t(`${session.answers.filter(a=>a.correct).length} dari ${session.questions.length} soal tepat.`,`${session.answers.filter(a=>a.correct).length} of ${session.questions.length} questions correct.`)}</p>
      </div>
      <div className="reading-recap-quick">
       <button type="button" className="secondary-button" aria-pressed={showTranslations} onClick={()=>setShowTranslations(v=>!v)}>
        <Languages size={15}/>{showTranslations?t('Sembunyikan terjemahan','Hide translation'):t('Tampilkan terjemahan','Show translation')}
       </button>
      </div>
     </div>

     <p className="reading-recap-tip">{t('Klik nomor soal di atas kapan saja untuk meninjau pembahasan dan menyorot kalimat bukti di teks kiri.','Click any question number above to review its explanation and highlight its evidence sentence on the left.')}</p>

     {session.grammarLinks.length>0&&<div className="reading-recap-section">
      <h3>{t('Pola Grammar di Bacaan Ini','Grammar Patterns in This Passage')}</h3>
      <ul className="reading-grammar-links">
       {session.grammarLinks.map(link=><li key={link.objectiveId}>
        <div>
         <strong lang="ja">{link.pattern}</strong>
         <p>{link.note}</p>
        </div>
        <button type="button" className="secondary-button reading-compact-btn" onClick={()=>onOpenGrammar(link.objectiveId)}>
         {t('Buka materi','Open lesson')}
        </button>
       </li>)}
      </ul>
     </div>}

     {session.glossary.length>0&&<div className="reading-recap-section">
      <h3>{t('Kosakata Kunci untuk Hafalan','Key Vocabulary for Hafalan')}</h3>
      <ul className="reading-glossary-list">
       {session.glossary.map(item=><li key={`${item.term}-${item.reading}`}>
        <div className="reading-glossary-term">
         <strong lang="ja">{item.term}</strong>
         <span lang="ja">{item.reading}</span>
        </div>
        <p>{item.meaning}</p>
        <button type="button" className="secondary-button reading-save-mini" onClick={()=>openSaveFromGlossary(item)}>
         <BookmarkPlus size={14}/>{t('Hafalan','Save')}
        </button>
       </li>)}
      </ul>
     </div>}

     <div className="reading-recap-actions">
      <button type="button" className="primary-button" disabled={busy} onClick={()=>onRestart(session.mode==='practice'?'exam':'practice')}>
       {session.mode==='practice'?<GraduationCap size={15}/>:<BookOpen size={15}/>}
       {session.mode==='practice'?t('Coba Mode Ujian','Try Exam Mode'):t('Ulangi Mode Latihan','Retry Practice Mode')}
      </button>
      <button type="button" className="secondary-button" disabled={busy} onClick={()=>onRestart(session.mode)}>
       <RotateCcw size={15}/>{t('Ulangi mode ini','Retake this mode')}
      </button>
      <button type="button" className="text-button" disabled={busy} onClick={onBack}>
       {t('Kembali ke daftar bacaan','Back to passages')}
      </button>
     </div>
    </section>
    :question&&<section className="reading-question-card" aria-label={t(`Soal ${index+1}`,`Question ${index+1}`)}>
     <div className="reading-question-meta">
      <span className="reading-skill-chip">{skillLabel(question.skill)}</span>
      <div className="reading-question-meta-right">
       {canTranslatePrompt&&<button type="button" className="text-button reading-translate-btn" aria-pressed={showPromptTranslation} onClick={()=>setShowPromptTranslation(v=>!v)}>
        <Languages size={14}/>{showPromptTranslation?t('Sembunyikan arti soal','Hide translation'):t('Terjemahkan soal','Translate question')}
       </button>}
       <span>{t(`Soal ${index+1} dari ${session.questions.length}`,`Question ${index+1} of ${session.questions.length}`)}</span>
      </div>
     </div>
     <h2 className="reading-question-prompt"><LessonText text={question.prompt}/></h2>
     {canTranslatePrompt&&showPromptTranslation&&<p className="reading-prompt-translation">{question.promptTranslation}</p>}
     {question.stem&&<p className="reading-question-stem"><LessonText text={question.stem}/></p>}

     <div className="reading-options" role="group" aria-label={t('Pilihan jawaban','Answer choices')}>
      {question.options.map((option,optIdx)=>{
       const isSelected=isExamActive?examDrafts[question.id]===option.id:currentAnswer?.optionId===option.id;
       const isCorrect=Boolean(currentAnswer&&currentAnswer.correctOptionId===option.id);
       const isWrong=Boolean(currentAnswer&&isSelected&&!currentAnswer.correct);
       const stateClass=isCorrect?'is-correct':isWrong?'is-wrong':isSelected?'is-selected':'';
       return <button
        key={option.id}
        type="button"
        className={`reading-option ${stateClass}`}
        disabled={busy||(!isExamActive&&Boolean(currentAnswer))}
        aria-pressed={isSelected}
        onClick={()=>void handleSelectOption(option.id)}
       >
        <span className="reading-option-badge">{optionLabels[optIdx]??optIdx+1}</span>
        <span className="reading-option-text"><LessonText text={option.text}/></span>
       </button>;
      })}
     </div>

     {currentAnswer&&<div className={`reading-feedback ${currentAnswer.correct?'is-correct':'is-wrong'}`} role="status">
      <div className="reading-feedback-head">
       {currentAnswer.correct?<CheckCircle2 size={18}/>:<XCircle size={18}/>}
       <strong>{currentAnswer.correct?t('Tepat.','Correct.'):t('Belum tepat.','Not quite.')}</strong>
       {currentAnswer.evidenceSpanIds.length>0&&<button type="button" className="text-button reading-evidence-btn" onClick={()=>setEvidenceNonce(n=>n+1)}>
        <Highlighter size={14}/>{t('Sorot bukti di teks','Highlight evidence')}
       </button>}
      </div>
      <p><LessonText text={currentAnswer.explanation}/></p>
     </div>}

     <footer className="reading-question-footer">
      <button type="button" className="secondary-button" disabled={index===0} onClick={()=>setIndex(i=>Math.max(0,i-1))}>
       <ChevronLeft size={15}/>{t('Sebelumnya','Previous')}
      </button>
      {index<session.questions.length-1
       ?<button type="button" className="primary-button" onClick={()=>setIndex(i=>Math.min(session.questions.length-1,i+1))}>
        {t('Soal berikutnya','Next question')}<ChevronRight size={15}/>
       </button>
       :isExamActive
        ?<button type="button" className="primary-button" disabled={!allExamAnswered||busy} onClick={()=>void handleSubmitExam()}>
         {busy?<><LoaderCircle size={15} className="spin"/>{t('Menilai…','Grading…')}</>:t('Kumpulkan & Lihat Hasil','Submit & View Results')}
        </button>
        :session.completed
         ?<button type="button" className="primary-button" onClick={()=>setShowRecap(true)}>
          <Sparkles size={15}/>{t('Lihat bedah bacaan','View reading review')}
         </button>
         :null}
     </footer>
    </section>}
   </div>
  </div>

  {showGlossary&&session.glossary.length>0&&<ReadingGlossaryPopover
   entries={session.glossary}
   anchorEl={glossaryBtnRef.current}
   onClose={()=>setShowGlossary(false)}
   onSave={openSaveFromGlossary}
  />}

  {lookup&&lookupEnabled&&<ReadingDictionaryPopup
   action={lookup}
   onClose={()=>setLookup(null)}
   onSave={draft=>{setLookup(null);setSaveDraft(draft);}}
  />}

  {saveDraft&&<SaveVocabularyDialog
   draft={saveDraft}
   onClose={()=>setSaveDraft(null)}
   onSaved={result=>{
    setSaveDraft(null);
    setSavedNotice(result.duplicate
     ?t(`“${result.card.term}” sudah ada di dek Hafalan; progres tetap tersimpan.`,`“${result.card.term}” is already in your Hafalan deck; progress preserved.`)
     :t(`“${result.card.term}” berhasil disimpan ke Hafalan.`,`“${result.card.term}” saved to Hafalan.`));
   }}
  />}
 </div>;
}
