import {useMemo,useRef,useState,type MouseEvent} from 'react';
import {ArrowLeft,Award,BookMarked,BookOpen,CheckCircle2,Eye,EyeOff,Headphones,Play,RotateCcw,Sparkles,Square,Volume2,XCircle} from 'lucide-react';
import type {MockAnswerFeedback,MockQuestionBase,MockSession,MockSubSkill,MockTimerMode} from '../mock-shared';
import type {ListeningTurn} from '../listening-shared';
import type {VocabularyDraft} from '../study-shared';
import {Japanese,LearnScriptContext} from '../LearnJapanese';
import ReadingDictionaryPopup,{type ReadingLookupRequest} from '../reading/ReadingDictionaryPopup';
import ReadingGlossaryPopover from '../reading/ReadingGlossaryPopover';
import SaveVocabularyDialog from '../SaveVocabularyDialog';
import {ListeningPlayer} from '../listening/listening-player';
import ListeningVisualOption,{hasListeningVisual} from '../listening/ListeningVisualOption';
import {listeningSceneUrl} from '../listening/listening-scenes';
import {MockClozePassageCard,MockReadingPassageCard} from './MockPassageCard';
import {useLanguage} from '../language';

type Props={
 session:MockSession;
 onBack:()=>void;
 onRetake:(timerMode:MockTimerMode)=>void;
 onOpenGrammar:(objectiveId:string)=>void;
 onOpenSettings:()=>void;
};

type ReviewFilter='all'|'wrong'|'s0'|'s1'|'s2';
const optionLetters=['A','B','C','D'];
const plainJapanese=(text:string)=>text.replace(/([\p{Script=Han}々〆ヵヶ]+)\[([^\]]+)\]/gu,'$1');

function subSkillLabel(skill:MockSubSkill,lang:'id'|'en'){
 const map:Record<MockSubSkill,{id:string;en:string}>={
  'kanji-reading':{id:'Bacaan Kanji',en:'Kanji Reading'},
  'orthography':{id:'Penulisan Kanji',en:'Orthography'},
  'context-vocab':{id:'Kosakata Konteks',en:'Context Vocab'},
  'paraphrase':{id:'Persamaan Makna',en:'Paraphrase'},
  'word-usage':{id:'Pemakaian Kata',en:'Word Usage'},
  'grammar-mcq':{id:'Tata Bahasa Kalimat',en:'Sentence Grammar'},
  'star-order':{id:'Susun Kalimat ★',en:'Star-Order ★'},
  'cloze':{id:'Tata Bahasa Wacana',en:'Passage Cloze'},
  'reading-short':{id:'Membaca Pendek',en:'Short Reading'},
  'reading-medium':{id:'Membaca Menengah',en:'Medium Reading'},
  'reading-info':{id:'Pencarian Info',en:'Info Retrieval'},
  'listening-task':{id:'Choukai · Tugas',en:'Listening · Task'},
  'listening-point':{id:'Choukai · Poin',en:'Listening · Point'},
  'listening-utterance':{id:'Choukai · Ucapan',en:'Listening · Utterance'},
  'listening-response':{id:'Choukai · Respons',en:'Listening · Response'},
 };
 return map[skill][lang];
}

export default function MockResultView({session,onBack,onRetake,onOpenGrammar}:Props){
 const {t,language}=useLanguage();
 const [tab,setTab]=useState<'summary'|'review'>('summary');
 const [filter,setFilter]=useState<ReviewFilter>('wrong');
 const [showTranslations,setShowTranslations]=useState(false);
 const [lookup,setLookup]=useState<ReadingLookupRequest|null>(null);
 const [saveDraft,setSaveDraft]=useState<VocabularyDraft|null>(null);
 const [savedNotice,setSavedNotice]=useState('');
 const [glossaryQId,setGlossaryQId]=useState<string|null>(null);
 const [playingKey,setPlayingKey]=useState<string|null>(null);
 const glossaryBtnRef=useRef<HTMLButtonElement>(null);
 const playerRef=useRef<ListeningPlayer|null>(null);
 if(!playerRef.current)playerRef.current=new ListeningPlayer();

 const report=session.result;
 const answerMap=useMemo(()=>new Map<string,MockAnswerFeedback>(session.answers.map(a=>[a.questionId,a])),[session.answers]);
 const clozeMap=useMemo(()=>new Map(session.clozePassages.map(p=>[p.id,p])),[session.clozePassages]);
 const readingMap=useMemo(()=>new Map(session.readingPassages.map(p=>[p.id,p])),[session.readingPassages]);

 const filteredQuestions=useMemo(()=>{
  return session.questions.filter(q=>{
   const ans=answerMap.get(q.id);
   if(filter==='wrong')return !ans?.correct;
   if(filter==='s0')return q.sectionIndex===0;
   if(filter==='s1')return q.sectionIndex===1;
   if(filter==='s2')return q.sectionIndex===2;
   return true;
  });
 },[session.questions,answerMap,filter]);

 const wrongCount=useMemo(()=>session.questions.filter(q=>!answerMap.get(q.id)?.correct).length,[session.questions,answerMap]);

 async function playReviewAudio(q:MockQuestionBase,turns:ListeningTurn[],key:string){
  if(playingKey===key){
   playerRef.current?.stop();
   setPlayingKey(null);
   return;
  }
  setPlayingKey(key);
  await playerRef.current!.playTurns({
   sessionId:session.id,
   courseId:session.courseId,
   questionId:q.id,
   turns,
   speed:1.0,
   fetchAudio:turn=>window.obo.mock.audio({
    sessionId:session.id,
    courseId:session.courseId,
    questionId:q.id,
    turnId:turn.id,
    speed:1.0,
   }),
   callbacks:{onFinish:()=>setPlayingKey(null)},
  });
 }

 function lookupTurnText(event:MouseEvent<HTMLElement>,rawJa:string){
  const plain=plainJapanese(rawJa);
  if(!plain.trim())return;
  let offset=0;
  const doc=document as Document & {caretRangeFromPoint?:(x:number,y:number)=>Range|null};
  const range=doc.caretRangeFromPoint?.(event.clientX,event.clientY);
  if(range&&event.currentTarget.contains(range.startContainer)){
   const pre=document.createRange();
   pre.selectNodeContents(event.currentTarget);
   pre.setEnd(range.startContainer,range.startOffset);
   const clone=pre.cloneContents();
   clone.querySelectorAll('rt,rp').forEach(n=>n.remove());
   offset=(clone.textContent??'').length;
  }
  setLookup({
   text:plain,
   offset:Math.max(0,Math.min(Math.max(0,plain.length-1),offset)),
   x:event.clientX,
   y:event.clientY,
  });
 }

 if(!report)return null;

 const langReadPct=Math.round((report.langReadScore/120)*100);
 const langReadMinPct=Math.round((report.langReadThreshold/120)*100);
 const listeningPct=Math.round((report.listeningScore/60)*100);
 const listeningMinPct=Math.round((report.listeningThreshold/60)*100);

 return <section className="mock-result" aria-label={t('Hasil Simulasi JLPT','JLPT Mock Exam Report')}>
  <header className="mock-result-topbar">
   <button type="button" className="secondary-button" onClick={onBack}>
    <ArrowLeft size={15} aria-hidden="true"/> {t('Kembali ke Katalog','Back to Catalog')}
   </button>
   <div className="mock-result-tabs" role="tablist">
    <button type="button" role="tab" aria-selected={tab==='summary'} className={tab==='summary'?'is-active':undefined} onClick={()=>setTab('summary')}>
     <Award size={15} aria-hidden="true"/> {t('Skor & Diagnostik','Score & Diagnostics')}
    </button>
    <button type="button" role="tab" aria-selected={tab==='review'} className={tab==='review'?'is-active':undefined} onClick={()=>setTab('review')}>
     <BookOpen size={15} aria-hidden="true"/> {t(`Review Soal (${wrongCount} salah)`,`Review Questions (${wrongCount} missed)`)}
    </button>
   </div>
   <button type="button" className="primary-button" onClick={()=>onRetake(session.timerMode)}>
    <RotateCcw size={15} aria-hidden="true"/> {t('Ulangi Simulasi','Retake Mock')}
   </button>
  </header>

  {savedNotice&&<p className="mock-saved-toast" role="status">{savedNotice}</p>}

  {tab==='summary'?<div className="mock-summary-view">
   {/* Unified Score & Sectional Summary Panel (single calm Airy Focus surface) */}
   <div className={`mock-score-panel ${report.passed?'is-pass':'is-fail'}`}>
    <div className="mock-score-top">
     <div className="mock-score-title">
      <span className={`mock-verdict-badge ${report.passed?'is-pass':'is-fail'}`}>
       {report.passed?<><CheckCircle2 size={15} aria-hidden="true"/> {t('LULUS','PASSED')}</>:<><XCircle size={15} aria-hidden="true"/> {t('BELUM LULUS','NOT PASSED')}</>}
      </span>
      <h2>{session.title}</h2>
     </div>
     <div className="mock-score-figure">
      <div className="mock-score-num">
       <strong>{report.totalScore}</strong>
       <span>/ 180</span>
      </div>
      <small>{t(`Target lulus ≥ ${report.passThreshold}`,`Pass ≥ ${report.passThreshold}`)}</small>
     </div>
    </div>

    <div className="mock-sectional-inline">
     <div className={`mock-meter-row${report.langReadScore<report.langReadThreshold?' is-fail':''}`}>
      <div className="mock-meter-head">
       <span>{t('Bahasa & Membaca','Language & Reading')}</span>
       <strong>{report.langReadScore} / 120</strong>
      </div>
      <div className="mock-meter-track">
       <div className="mock-meter-fill" style={{width:`${langReadPct}%`}}/>
       <span className="mock-meter-threshold" style={{left:`${langReadMinPct}%`}} title={`Min ${report.langReadThreshold}`}/>
      </div>
      <div className="mock-meter-foot">
       <span>{t(`Min. seksi ${report.langReadThreshold}`,`Section min ${report.langReadThreshold}`)}</span>
       <strong>{report.langReadScore>=report.langReadThreshold?t('Memenuhi','Met'):t('Belum Memenuhi','Below Min')}</strong>
      </div>
     </div>

     <div className={`mock-meter-row${report.listeningScore<report.listeningThreshold?' is-fail':''}`}>
      <div className="mock-meter-head">
       <span>{t('Mendengarkan (聴解)','Listening (聴解)')}</span>
       <strong>{report.listeningScore} / 60</strong>
      </div>
      <div className="mock-meter-track">
       <div className="mock-meter-fill" style={{width:`${listeningPct}%`}}/>
       <span className="mock-meter-threshold" style={{left:`${listeningMinPct}%`}} title={`Min ${report.listeningThreshold}`}/>
      </div>
      <div className="mock-meter-foot">
       <span>{t(`Min. seksi ${report.listeningThreshold}`,`Section min ${report.listeningThreshold}`)}</span>
       <strong>{report.listeningScore>=report.listeningThreshold?t('Memenuhi','Met'):t('Belum Memenuhi','Below Min')}</strong>
      </div>
     </div>
    </div>

    {!report.passed&&report.failReasons.length>0&&<p className="mock-fail-summary">
     {report.failReasons.includes('listening')&&!report.failReasons.includes('total')
      ?t(`Skor total cukup, tetapi Mendengarkan (${report.listeningScore}/60) di bawah batas minimum seksi ${report.listeningThreshold}/60.`,`Total passed, but Listening (${report.listeningScore}/60) is below the ${report.listeningThreshold}/60 sectional minimum.`)
      :report.failReasons.includes('lang-read')&&!report.failReasons.includes('total')
       ?t(`Skor total cukup, tetapi Bahasa & Membaca (${report.langReadScore}/120) di bawah batas minimum seksi ${report.langReadThreshold}/120.`,`Total passed, but Language & Reading (${report.langReadScore}/120) is below the ${report.langReadThreshold}/120 sectional minimum.`)
       :t(`Belum memenuhi syarat lulus (total ≥ ${report.passThreshold}/180, Bahasa+Baca ≥ ${report.langReadThreshold}/120, Mendengarkan ≥ ${report.listeningThreshold}/60).`,`Did not meet pass criteria (total ≥ ${report.passThreshold}/180, Lang+Read ≥ ${report.langReadThreshold}/120, Listening ≥ ${report.listeningThreshold}/60).`)}
    </p>}

    <p className="mock-score-disclaimer">
     {t('Estimasi skor skala 180 mengikuti bobot JLPT resmi (bukan kalibrasi IRT JEES).','Estimated 180-point score follows official JLPT weights (not JEES IRT calibration).')}
    </p>
   </div>

   {/* Clean Flat Sub-Skill Diagnostic List (zero nested boxes) */}
   <div className="mock-diag-card">
    <div className="mock-diag-head">
     <h3><Sparkles size={16} aria-hidden="true"/> {t('Diagnostik per Sub-Skill','Sub-Skill Diagnostics')}</h3>
     <button type="button" className="text-button" onClick={()=>{setFilter('wrong');setTab('review');}}>
      {t('Bahas soal yang salah →','Review missed questions →')}
     </button>
    </div>
    <div className="mock-subskill-list">
     {report.subSkillStats.map(st=>{
      const pct=st.total>0?Math.round((st.correct/st.total)*100):0;
      const tone=pct>=80?'is-strong':pct>=50?'is-mid':'is-weak';
      return <div key={st.skill} className={`mock-subskill-row ${tone}`}>
       <span className="mock-subskill-name">{subSkillLabel(st.skill,language)}</span>
       <div className="mock-subskill-bar"><div style={{width:`${pct}%`}}/></div>
       <strong className="mock-subskill-val">{st.correct}/{st.total} <span>({pct}%)</span></strong>
      </div>;
     })}
    </div>

    {report.weakGrammarIds.length>0&&<div className="mock-weak-grammar">
     <h4>{t('Materi Grammar untuk Diulang','Grammar Lessons to Review')}</h4>
     <div className="mock-weak-grammar-pills">
      {report.weakGrammarIds.map(id=><button key={id} type="button" className="secondary-button" onClick={()=>onOpenGrammar(id)}>
       <BookMarked size={14} aria-hidden="true"/> {id}
      </button>)}
     </div>
    </div>}
   </div>
  </div>:<div className="mock-review-view">
   <div className="mock-review-toolbar">
    <div className="mock-review-filters" role="group" aria-label={t('Filter soal review','Review filters')}>
     {([
      ['wrong',t(`Salah (${wrongCount})`,`Missed (${wrongCount})`)],
      ['all',t(`Semua (${session.questions.length})`,`All (${session.questions.length})`)],
      ['s0',t('Seksi 1','Section 1')],
      ['s1',t('Seksi 2','Section 2')],
      ['s2',t('Seksi 3','Section 3')],
     ] as const).map(([key,label])=><button key={key} type="button" className={`mock-filter-pill${filter===key?' is-active':''}`} onClick={()=>setFilter(key)}>
      {label}
     </button>)}
    </div>
    <button type="button" className="secondary-button" onClick={()=>setShowTranslations(v=>!v)}>
     {showTranslations?<><EyeOff size={15} aria-hidden="true"/> {t('Sembunyikan Terjemahan','Hide Translations')}</>:<><Eye size={15} aria-hidden="true"/> {t('Tampilkan Terjemahan','Show Translations')}</>}
    </button>
   </div>

   <p className="mock-review-tip">{t('Klik kata Jepang mana pun pada bacaan atau transkrip audio untuk membuka kamus popup EPUB dan menyimpannya ke Hafalan.','Click any Japanese word in a passage or audio transcript to open the offline dictionary popup and save to Hafalan.')}</p>

   {filteredQuestions.length===0&&<div className="mock-empty-review">
    <CheckCircle2 size={24} aria-hidden="true"/>
    <p>{t('Tidak ada soal salah di filter ini — luar biasa!','No missed questions in this filter — great work!')}</p>
   </div>}

   <div className="mock-review-list">
    {filteredQuestions.map(q=>{
     const fb=answerMap.get(q.id);
     const cloze=q.clozePassageId?clozeMap.get(q.clozePassageId):undefined;
     const reading=q.readingPassageId?readingMap.get(q.readingPassageId):undefined;
     const activeGlossary=reading?.glossary.length?reading.glossary:(q.listening?.glossary??[]);
     const byId=new Map(q.options.map(o=>[o.id,o]));

     return <article key={q.id} className={`mock-review-item${fb?.correct?' is-correct':' is-wrong'}`}>
      <header className="mock-review-item-head">
       <div className="mock-question-tags">
        <span className={`mock-status-pill ${fb?.correct?'is-pass':'is-fail'}`}>
         {fb?.correct?t('Benar','Correct'):t('Salah','Missed')}
        </span>
        <span className="mock-q-num">{t(`Seksi ${q.sectionIndex+1} · Soal ${q.number}`,`Sec ${q.sectionIndex+1} · Q${q.number}`)}</span>
        <span className="mock-mondai-tag">{subSkillLabel(q.subSkill,language)}</span>
       </div>
       <div className="mock-review-item-actions">
        {activeGlossary.length>0&&<button
         ref={glossaryQId===q.id?glossaryBtnRef:undefined}
         type="button"
         className="secondary-button"
         onClick={()=>setGlossaryQId(cur=>cur===q.id?null:q.id)}
        >
         <BookOpen size={14} aria-hidden="true"/> {t(`Kosakata (${activeGlossary.length})`,`Glossary (${activeGlossary.length})`)}
        </button>}
        {fb?.grammarObjectiveId&&<button type="button" className="secondary-button" onClick={()=>onOpenGrammar(fb.grammarObjectiveId!)}>
         <BookMarked size={14} aria-hidden="true"/> {t(`Materi ${fb.grammarObjectiveId}`,`Lesson ${fb.grammarObjectiveId}`)}
        </button>}
       </div>
      </header>

      {glossaryQId===q.id&&activeGlossary.length>0&&<ReadingGlossaryPopover
       entries={activeGlossary}
       anchorEl={glossaryBtnRef.current}
       onClose={()=>setGlossaryQId(null)}
       onSave={entry=>{
        setGlossaryQId(null);
        setSaveDraft({
         term:entry.term,
         reading:entry.reading,
         meaning:entry.meaning,
         dictionary:'Obo Glossary',
         surface:entry.term,
        });
       }}
      />}

      {cloze&&<MockClozePassageCard passage={cloze} activeBlank={q.blankNumber} showTranslation={showTranslations} lookupEnabled onLookup={setLookup}/>}
      {reading&&<MockReadingPassageCard passage={reading} evidenceIds={fb?.evidenceSentenceIds??[]} showTranslation={showTranslations} lookupEnabled onLookup={setLookup}/>}

      <p className="mock-question-prompt" lang="ja" onClick={e=>lookupTurnText(e,q.prompt)}>
       {q.noFurigana?<LearnScriptContext.Provider value="kanji"><Japanese text={q.prompt}/></LearnScriptContext.Provider>:<Japanese text={q.prompt}/>}
      </p>

      {/* Star-Order Full Sentence Review */}
      {q.kind==='star-order'&&q.starOrder&&fb?.correctOrder&&<div className="mock-star-review">
       <p className="mock-star-review-line" lang="ja">
        <strong>{t('Susunan benar:','Correct order:')} </strong>
        <Japanese text={q.starOrder.before}/>
        {' '}
        {fb.correctOrder.map((oid,i)=><span key={oid} className={i===q.starOrder!.starSlot?'mock-star-highlight':undefined}>
         <Japanese text={byId.get(oid)?.text??''}/>
        </span>)}
        {' '}
        <Japanese text={q.starOrder.after}/>
       </p>
      </div>}

      {/* Situation Illustration Review for Mondai 3 */}
      {q.listening?.situationCard?.illustration&&(()=>{
       const sceneSrc=listeningSceneUrl(q.listening.situationCard.illustration);
       return sceneSrc?<figure className="listening-situation-illustration is-review">
        <img src={sceneSrc} alt={t('Ilustrasi situasi soal','Question situation illustration')}/>
       </figure>:null;
      })()}

      {/* Options Review */}
      {(()=>{
       const visualGrid=q.options.every(o=>hasListeningVisual(o.visualId));
       return <div className={`mock-review-options${visualGrid?' is-visual':''}`}>
        {q.options.map((opt,oi)=>{
         const isCorrect=fb?.correctOptionId===opt.id;
         const isChosen=fb?.optionId===opt.id;
         return <div key={opt.id} className={`mock-review-opt${visualGrid?' is-visual':''}${isCorrect?' is-correct':''}${isChosen&&!isCorrect?' is-wrong':''}`}>
          <div className="mock-review-opt-head">
           <span className="mock-option-letter">{visualGrid?String(oi+1):optionLetters[oi]}</span>
           {isCorrect&&<CheckCircle2 size={15} aria-hidden="true"/>}
           {isChosen&&!isCorrect&&<XCircle size={15} aria-hidden="true"/>}
          </div>
          {visualGrid&&opt.visualId&&<ListeningVisualOption visualId={opt.visualId}/>}
          <span className={visualGrid?'listening-visual-caption':undefined} lang="ja"><Japanese text={opt.text}/></span>
         </div>;
        })}
       </div>;
      })()}

      {/* Listening Interactive Transcript Review */}
      {q.kind==='listening'&&q.listening&&<div className="mock-review-transcript">
       <div className="mock-review-transcript-head">
        <strong><Headphones size={15} aria-hidden="true"/> {t('Transkrip & Bukti Audio','Audio Transcript & Evidence')}</strong>
        <button type="button" className="secondary-button" onClick={()=>void playReviewAudio(q,q.listening!.turns,`${q.id}:full`)}>
         {playingKey===`${q.id}:full`?<><Square size={14} aria-hidden="true"/> {t('Hentikan','Stop')}</>:<><Volume2 size={14} aria-hidden="true"/> {t('Putar Semua','Play All')}</>}
        </button>
       </div>
       <div className="mock-transcript-lines">
        {q.listening.turns.map(turn=>{
         const isEv=(fb?.evidenceTurnIds??[]).includes(turn.id);
         const lineKey=`${q.id}:${turn.id}`;
         return <div key={turn.id} className={`mock-transcript-row${isEv?' is-evidence':''}`}>
          <button type="button" className="mock-line-play" aria-label={t('Putar baris','Play line')} onClick={()=>void playReviewAudio(q,[turn],lineKey)}>
           {playingKey===lineKey?<Square size={12}/>:<Play size={12}/>}
          </button>
          <span className="mock-role-tag">{turn.role==='narrator'?'ナレーター':turn.role==='male'?'男の人':'女の人'}</span>
          <div className="mock-line-body">
           <p lang="ja" onClick={e=>lookupTurnText(e,turn.text)}><Japanese text={turn.text}/></p>
           {showTranslations&&turn.translation&&<small>{turn.translation}</small>}
          </div>
         </div>;
        })}
       </div>
      </div>}

      {fb?.explanation&&<div className="mock-explanation-box">
       <strong>{t('Pembahasan','Explanation')}</strong>
       <p>{fb.explanation}</p>
      </div>}
     </article>;
    })}
   </div>
  </div>}

  {lookup&&<ReadingDictionaryPopup
   action={lookup}
   onClose={()=>setLookup(null)}
   onSave={draft=>{
    setLookup(null);
    setSaveDraft(draft);
   }}
  />}

  {saveDraft&&<SaveVocabularyDialog
   draft={saveDraft}
   onClose={()=>setSaveDraft(null)}
   onSaved={()=>{
    setSaveDraft(null);
    setSavedNotice(t('Kosakata berhasil disimpan ke Hafalan.','Vocabulary saved to Hafalan.'));
    setTimeout(()=>setSavedNotice(''),3000);
   }}
  />}
 </section>;
}
