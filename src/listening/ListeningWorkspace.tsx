import {useEffect,useMemo,useRef,useState,type MouseEvent} from 'react';
import {ArrowLeft,ArrowRight,BookMarked,BookOpen,BookmarkPlus,CheckCircle2,ChevronLeft,ChevronRight,Eye,EyeOff,GraduationCap,Languages,LoaderCircle,MapPin,Play,RotateCcw,Settings,Sparkles,Square,Volume2,X,XCircle} from 'lucide-react';
import type {ListeningFeedback,ListeningMode,ListeningMondai,ListeningSession,ListeningSpeakerRole,ListeningTurn} from '../listening-shared';
import type {ReadingGlossaryEntry} from '../reading-shared';
import type {VocabularyDraft} from '../study-shared';
import {Japanese,LessonText} from '../LearnJapanese';
import SaveVocabularyDialog from '../SaveVocabularyDialog';
import ReadingDictionaryPopup,{type ReadingLookupRequest} from '../reading/ReadingDictionaryPopup';
import ReadingGlossaryPopover from '../reading/ReadingGlossaryPopover';
import {ListeningPlayer,type PlaybackSource} from './listening-player';
import ListeningVisualOption,{hasListeningVisual,isPurePictureVisual} from './ListeningVisualOption';
import {listeningSceneUrl} from './listening-scenes';
import {useLanguage} from '../language';

type Props={
 session:ListeningSession;
 busy:boolean;
 onBack:()=>void;
 onAnswer:(questionId:string,optionId:string)=>Promise<void>;
 onSubmitExam:(answers:{questionId:string;optionId:string}[])=>Promise<void>;
 onRestart:(mode:ListeningMode)=>void;
 onOpenGrammar:(objectiveId:string)=>void;
 onOpenSettings:()=>void;
 onExamLockChange:(locked:boolean)=>void;
};

const plainJapanese=(text:string)=>text.replace(/([\p{Script=Han}々〆ヵヶ]+)\[([^\]]+)\]/gu,'$1');
const escapeRegExp=(value:string)=>value.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const optionLetters=['A','B','C','D'];
const SPEEDS=[0.8,1.0,1.15];

function buildGlossaryMatcher(glossary:ReadingGlossaryEntry[]){
 if(!glossary.length)return null;
 const sorted=[...glossary].sort((a,b)=>b.term.length-a.term.length);
 const byPlain=new Map<string,ReadingGlossaryEntry>();
 const patterns:string[]=[];
 for(const item of sorted){
  if(!item.term.trim()||byPlain.has(item.term))continue;
  byPlain.set(item.term,item);
  patterns.push([...item.term].map(ch=>`${escapeRegExp(ch)}(?:\\[[^\\]]+\\])?`).join(''));
 }
 return patterns.length?{regex:new RegExp(`(${patterns.join('|')})`,'gu'),byPlain}:null;
}

export default function ListeningWorkspace({session,busy,onBack,onAnswer,onSubmitExam,onRestart,onOpenGrammar,onOpenSettings,onExamLockChange}:Props){
 const {t}=useLanguage();
 const [index,setIndex]=useState(()=>{
  if(session.completed)return 0;
  const firstOpen=session.questions.findIndex(q=>!session.answers.some(a=>a.questionId===q.id));
  return firstOpen>=0?firstOpen:0;
 });
 const [examDrafts,setExamDrafts]=useState<Record<string,string>>({});
 const [examPlaysUsed,setExamPlaysUsed]=useState<Record<string,number>>({});
 const [showRecap,setShowRecap]=useState(session.completed);
 const [showTranslations,setShowTranslations]=useState(false);
 const [showGlossary,setShowGlossary]=useState(false);
 const [peekTranscript,setPeekTranscript]=useState(false);
 const [showPromptTranslation,setShowPromptTranslation]=useState(false);
 const [showSituationTranslation,setShowSituationTranslation]=useState(false);
 const [speed,setSpeed]=useState(1.0);
 const [playing,setPlaying]=useState(false);
 const [activeTurnId,setActiveTurnId]=useState<string|null>(null);
 const [audioSource,setAudioSource]=useState<PlaybackSource|null>(null);
 const [audioNotice,setAudioNotice]=useState('');
 const [lookup,setLookup]=useState<ReadingLookupRequest|null>(null);
 const [saveDraft,setSaveDraft]=useState<VocabularyDraft|null>(null);
 const [savedNotice,setSavedNotice]=useState('');
 const glossaryBtnRef=useRef<HTMLButtonElement>(null);
 const playerRef=useRef<ListeningPlayer|null>(null);
 if(!playerRef.current)playerRef.current=new ListeningPlayer();

 const isExamActive=session.mode==='exam'&&!session.completed;

 useEffect(()=>{
  onExamLockChange(isExamActive);
  return()=>onExamLockChange(false);
 },[isExamActive,onExamLockChange]);

 useEffect(()=>()=>{playerRef.current?.stop();},[]);

 useEffect(()=>{
  playerRef.current?.stop();
  setPlaying(false);
  setActiveTurnId(null);
  setShowRecap(session.completed);
  setExamDrafts({});
  setExamPlaysUsed({});
  setShowTranslations(false);
  setShowGlossary(false);
  setPeekTranscript(false);
  setShowPromptTranslation(false);
  setShowSituationTranslation(false);
  setLookup(null);
  const firstOpen=session.questions.findIndex(q=>!session.answers.some(a=>a.questionId===q.id));
  setIndex(session.completed?0:firstOpen>=0?firstOpen:0);
 },[session.id]);

 useEffect(()=>{
  playerRef.current?.stop();
  setPlaying(false);
  setActiveTurnId(null);
  setPeekTranscript(false);
  setShowPromptTranslation(false);
  setShowSituationTranslation(false);
 },[index]);

 useEffect(()=>{
  if(session.completed&&session.mode==='exam')setShowRecap(true);
 },[session.completed,session.mode]);

 const question=session.questions[index]??session.questions[0];
 const answerMap=useMemo(()=>new Map<string,ListeningFeedback>(session.answers.map(a=>[a.questionId,a])),[session.answers]);
 const currentAnswer=question?answerMap.get(question.id):undefined;
 const answeredCount=isExamActive?Object.keys(examDrafts).length:session.answers.length;
 const allExamAnswered=isExamActive&&session.questions.every(q=>Boolean(examDrafts[q.id]));
 const examLockedReplay=isExamActive&&question&&(examPlaysUsed[question.id]??0)>=1;
 const canTranslateN5=session.courseId==='jlpt-n5'&&session.mode==='practice';
 const transcriptVisible=!isExamActive&&(Boolean(currentAnswer)||session.completed||peekTranscript);
 const lookupEnabled=transcriptVisible;
 const evidenceSet=useMemo(()=>new Set(currentAnswer?.evidenceTurnIds??[]),[currentAnswer]);
 const glossaryMatcher=useMemo(()=>lookupEnabled?buildGlossaryMatcher(session.glossary):null,[lookupEnabled,session.glossary]);

 const mondaiLabel=(mondai:ListeningMondai)=>{
  switch(mondai){
   case 'task':return '課題理解';
   case 'point':return 'ポイント理解';
   case 'utterance':return '発話表現';
   case 'response':return '即時応答';
  }
 };

 const roleLabel=(role:ListeningSpeakerRole)=>role==='narrator'?'ナレーター':role==='male'?'男の人':'女の人';

 const sourceLabel=(src:PlaybackSource)=>{
  switch(src){
   case 'bundled':return t('Audio Offline','Offline Audio');
   case 'cache':return t('Cache Lokal','Local Cache');
   case 'elevenlabs':return 'ElevenLabs';
   case 'voicevox':return 'VOICEVOX';
   case 'openai':return 'OpenAI TTS';
   case 'system':return t('Suara Windows','System Voice');
  }
 };

 async function playQuestionAudio(){
  if(!question)return;
  if(playing){
   playerRef.current?.stop();
   setPlaying(false);
   setActiveTurnId(null);
   return;
  }
  if(examLockedReplay)return;
  if(isExamActive){
   setExamPlaysUsed(prev=>({...prev,[question.id]:(prev[question.id]??0)+1}));
  }
  setPlaying(true);
  setAudioNotice('');
  await playerRef.current!.playTurns({
   sessionId:session.id,
   courseId:session.courseId,
   questionId:question.id,
   turns:question.turns,
   speed:isExamActive?1.0:speed,
   callbacks:{
    onTurnStart:turn=>setActiveTurnId(turn.id),
    onSource:(src,notice)=>{
     setAudioSource(src);
     if(notice)setAudioNotice(notice);
    },
    onFinish:()=>{
     setPlaying(false);
     setActiveTurnId(null);
    },
   },
  });
 }

 async function playSingleTurn(turn:ListeningTurn){
  if(!question||isExamActive)return;
  setPlaying(true);
  setAudioNotice('');
  await playerRef.current!.playTurns({
   sessionId:session.id,
   courseId:session.courseId,
   questionId:question.id,
   turns:[turn],
   speed,
   callbacks:{
    onTurnStart:tItem=>setActiveTurnId(tItem.id),
    onSource:(src,notice)=>{
     setAudioSource(src);
     if(notice)setAudioNotice(notice);
    },
    onFinish:()=>{
     setPlaying(false);
     setActiveTurnId(null);
    },
   },
  });
 }

 function handleTranscriptClick(turn:ListeningTurn,event:MouseEvent<HTMLParagraphElement>){
  if(!lookupEnabled||!turn.text)return;
  const plain=plainJapanese(turn.text);
  if(!plain.trim())return;
  const hitEl=(event.target as Element|null)?.closest?.('[data-glossary-term]');
  const hitTerm=hitEl?.getAttribute('data-glossary-term');
  const glossaryMatch=hitTerm?session.glossary.find(g=>g.term===hitTerm):undefined;
  let offset=0;
  if(glossaryMatch){
   const idx=plain.indexOf(glossaryMatch.term);
   if(idx>=0)offset=idx;
  }else{
   const doc=document as Document & {caretRangeFromPoint?:(x:number,y:number)=>Range|null};
   const range=doc.caretRangeFromPoint?.(event.clientX,event.clientY);
   if(range&&event.currentTarget.contains(range.startContainer)){
    let acc=0;
    const walk=(node:Node):boolean=>{
     if(node.nodeType===Node.ELEMENT_NODE&&(node as HTMLElement).tagName==='RT')return false;
     if(node===range.startContainer){acc+=range.startOffset;return true;}
     if(node.nodeType===Node.TEXT_NODE){acc+=(node.textContent??'').length;return false;}
     for(const child of Array.from(node.childNodes))if(walk(child))return true;
     return false;
    };
    walk(event.currentTarget);
    offset=Math.min(Math.max(0,acc),Math.max(0,plain.length-1));
   }
  }
  setShowGlossary(false);
  setLookup({text:plain,offset,x:event.clientX,y:event.clientY,glossaryMatch});
 }

 function renderTranscriptText(text:string){
  if(!glossaryMatcher)return <Japanese text={text}/>;
  const parts=text.split(glossaryMatcher.regex);
  if(parts.length<=1)return <Japanese text={text}/>;
  return parts.map((chunk,idx)=>{
   if(!chunk)return null;
   if(idx%2===1){
    const entry=glossaryMatcher.byPlain.get(plainJapanese(chunk));
    if(entry)return <span key={idx} className="reading-glossary-hit" data-glossary-term={entry.term}><Japanese text={chunk}/></span>;
   }
   return <Japanese key={idx} text={chunk}/>;
  });
 }

 function openSaveFromGlossary(entry:ReadingGlossaryEntry){
  setShowGlossary(false);
  setSaveDraft({
   term:entry.term,
   reading:entry.reading,
   meaning:entry.meaning,
   dictionary:t('Glosarium Choukai Obo','Obo Choukai Glossary'),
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
  playerRef.current?.stop();
  await onSubmitExam(session.questions.map(q=>({questionId:q.id,optionId:examDrafts[q.id]})));
 }

 const activeTurnIndex=question&&activeTurnId?question.turns.findIndex(item=>item.id===activeTurnId):-1;
 const activeTurn=activeTurnIndex>=0&&question?question.turns[activeTurnIndex]:null;

 return <div className="listening-workspace">
  <div className="listening-topbar">
   <div className="listening-topbar-left">
    <button type="button" className="text-button" disabled={busy} onClick={()=>{playerRef.current?.stop();onBack();}}><ArrowLeft size={15}/>{t('Daftar paket','All sets')}</button>
    <span className={`listening-mode-badge is-${session.mode}`}>
     {session.mode==='practice'?<BookOpen size={13} aria-hidden="true"/>:<GraduationCap size={13} aria-hidden="true"/>}
     {session.mode==='practice'?t('Mode Latihan','Practice Mode'):t('Mode Ujian','Exam Mode')}
    </span>
    <span className="listening-topbar-progress">{answeredCount} / {session.questions.length} {t('terjawab','answered')}</span>
    {audioSource&&<span className="listening-source-pill"><Volume2 size={13} aria-hidden="true"/>{sourceLabel(audioSource)}</span>}
   </div>
   <div className="listening-topbar-right">
    {isExamActive
     ?<span className="listening-exam-hint">{t('1× putar · Furigana, transkrip & kamus nonaktif selama ujian','1× play · Furigana, transcript & dictionary disabled during exam')}</span>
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

  {savedNotice&&<div className="listening-notice" role="status">
   <span>{savedNotice}</span>
   <button type="button" className="text-button" onClick={()=>setSavedNotice('')} aria-label={t('Tutup pemberitahuan','Dismiss notice')}><X size={14}/></button>
  </div>}

  {audioNotice&&audioSource==='system'&&<div className="listening-audio-notice" role="status">
   <span>{audioNotice}</span>
   <button type="button" className="text-button" onClick={onOpenSettings}><Settings size={14}/>{t('Pengaturan suara','Voice settings')}</button>
  </div>}

  <div className="listening-workspace-grid">
   <div className="listening-left-column">
    {question&&<section className="listening-player-card" aria-label={t('Pemutar audio soal','Question audio player')}>
     <div className="listening-player-row">
      <button
       type="button"
       className="primary-button listening-play-btn"
       disabled={examLockedReplay&&!playing}
       onClick={()=>void playQuestionAudio()}
      >
       {playing?<><Square size={15}/>{t('Hentikan','Stop')}</>
        :examLockedReplay?<><Volume2 size={15}/>{t('Sudah diputar (1×)','Played (1× limit)')}</>
         :<><Play size={15}/>{t('Putar audio','Play audio')}</>}
      </button>
      <div className="listening-player-status">
       <strong>{playing&&activeTurn
        ?`${roleLabel(activeTurn.role)} · ${activeTurnIndex+1} / ${question.turns.length}`
        :examLockedReplay
         ?t('Batas 1× putar ujian tercapai','Exam 1× playback limit reached')
         :t(`${question.turns.length} bagian audio siap diputar`,`${question.turns.length} audio turns ready`)}</strong>
       <div className="listening-turn-dots" aria-hidden="true">
        {question.turns.map(turn=><span key={turn.id} className={`listening-turn-dot${activeTurnId===turn.id?' is-active':''}${!isExamActive&&evidenceSet.has(turn.id)?' is-evidence':''}`}/>)}
       </div>
      </div>
     </div>

     {!isExamActive&&<div className="listening-player-controls">
      <div className="listening-speed-group" role="group" aria-label={t('Kecepatan audio','Audio speed')}>
       {SPEEDS.map(val=><button key={val} type="button" className="listening-speed-chip" aria-pressed={speed===val} onClick={()=>setSpeed(val)}>{val}x</button>)}
      </div>
      {!currentAnswer&&!session.completed&&<button type="button" className="text-button listening-peek-btn" aria-pressed={peekTranscript} onClick={()=>setPeekTranscript(v=>!v)}>
       {peekTranscript?<><EyeOff size={14}/>{t('Sembunyikan transkrip','Hide transcript')}</>:<><Eye size={14}/>{t('Intip transkrip','Peek transcript')}</>}
      </button>}
     </div>}
    </section>}

    {question?.situation&&(()=>{
     const sceneSrc=listeningSceneUrl(question.situation.illustration);
     return <section className="listening-situation-card" aria-label={t('Kartu situasi','Situation card')}>
      <div className="listening-situation-top">
       <span className="listening-place-chip"><MapPin size={13} aria-hidden="true"/><Japanese text={question.situation.place}/></span>
       {canTranslateN5&&question.situation.descriptionTranslation&&<button type="button" className="text-button reading-translate-btn" aria-pressed={showSituationTranslation} onClick={()=>setShowSituationTranslation(v=>!v)}>
        <Languages size={14}/>{showSituationTranslation?t('Sembunyikan arti situasi','Hide situation'):t('Terjemahkan situasi','Translate situation')}
       </button>}
      </div>
      {sceneSrc&&<figure className="listening-situation-illustration">
       <img src={sceneSrc} alt={t(`Ilustrasi situasi di ${plainJapanese(question.situation.place)}`,`Situation illustration at ${plainJapanese(question.situation.place)}`)}/>
      </figure>}
      <div className="listening-role-flow">
       <span className="listening-role-pill is-speaker"><Japanese text={question.situation.speakerRole}/></span>
       <ArrowRight size={16} aria-hidden="true"/>
       <span className="listening-role-pill"><Japanese text={question.situation.listenerRole}/></span>
      </div>
      <p className="listening-situation-desc"><Japanese text={question.situation.description}/></p>
      {canTranslateN5&&showSituationTranslation&&question.situation.descriptionTranslation&&<p className="reading-prompt-translation">{question.situation.descriptionTranslation}</p>}
     </section>;
    })()}

    {question&&transcriptVisible?<section className="listening-transcript-card" aria-label={t('Transkrip dialog','Dialogue transcript')}>
     <header className="listening-transcript-head">
      <h3>{t('Transkrip Interaktif','Interactive Transcript')}</h3>
      <span>{t('Klik ikon suara untuk putar baris · klik kata untuk kamus','Click speaker icon to replay line · click word for dictionary')}</span>
     </header>
     <ol className="listening-transcript-list">
      {question.turns.map(turn=>{
       const isEvidence=evidenceSet.has(turn.id);
       const isActive=activeTurnId===turn.id;
       return <li key={turn.id} className={`listening-turn-row${isEvidence?' is-evidence':''}${isActive?' is-playing':''}`}>
        <button type="button" className="listening-turn-play" aria-label={t(`Putar baris ${roleLabel(turn.role)}`,`Play ${roleLabel(turn.role)} line`)} onClick={()=>void playSingleTurn(turn)}>
         <Volume2 size={14}/>
        </button>
        <div className="listening-turn-content">
         <span className={`listening-speaker-tag is-${turn.role}`}>{roleLabel(turn.role)}</span>
         <p className="listening-turn-ja" onClick={e=>handleTranscriptClick(turn,e)}>{renderTranscriptText(turn.text)}</p>
         {session.completed&&showTranslations&&turn.translation&&<p className="listening-turn-translation">{turn.translation}</p>}
        </div>
       </li>;
      })}
     </ol>
    </section>
    :<section className="listening-transcript-locked" aria-label={t('Status transkrip','Transcript status')}>
     <Volume2 size={20} aria-hidden="true"/>
     <p>{isExamActive
      ?t('Transkrip tersembunyi selama Mode Ujian. Fokus dengarkan audio, lalu kumpulkan seluruh jawaban untuk membuka bedah transkrip.','Transcript is hidden during Exam Mode. Listen carefully, then submit all answers to unlock transcript review.')
      :t('Dengarkan audio dulu sebelum menjawab. Transkrip interaktif & sorotan kalimat bukti otomatis terbuka setelah kamu memilih jawaban.','Listen to the audio first. The interactive transcript & evidence highlight unlock automatically once you answer.')}</p>
    </section>}
   </div>

   <div className="listening-right-column">
    <nav className="reading-stepper" aria-label={t('Navigasi soal mendengarkan','Listening question navigation')}>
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

    {showRecap&&session.completed?<section className="reading-recap-card" aria-label={t('Bedah audio','Post-listening review')}>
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

     <p className="reading-recap-tip">{t('Klik nomor soal di atas untuk meninjau transkrip, sorotan baris bukti, dan memutar ulang kalimat per baris.','Click any question number above to review its transcript, evidence highlight, and replay individual lines.')}</p>

     {session.grammarLinks.length>0&&<div className="reading-recap-section">
      <h3>{t('Pola Grammar di Audio Ini','Grammar Patterns in This Audio')}</h3>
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
      <button type="button" className="text-button" disabled={busy} onClick={()=>{playerRef.current?.stop();onBack();}}>
       {t('Kembali ke daftar paket','Back to sets')}
      </button>
     </div>
    </section>
    :question&&<section className="reading-question-card" aria-label={t(`Soal ${index+1}`,`Question ${index+1}`)}>
     <div className="reading-question-meta">
      <span className="reading-skill-chip" lang="ja">{mondaiLabel(question.mondai)}</span>
      <div className="reading-question-meta-right">
       {canTranslateN5&&question.promptTranslation&&<button type="button" className="text-button reading-translate-btn" aria-pressed={showPromptTranslation} onClick={()=>setShowPromptTranslation(v=>!v)}>
        <Languages size={14}/>{showPromptTranslation?t('Sembunyikan arti soal','Hide translation'):t('Terjemahkan soal','Translate question')}
       </button>}
       <span>{t(`Soal ${index+1} dari ${session.questions.length}`,`Question ${index+1} of ${session.questions.length}`)}</span>
      </div>
     </div>
     <h2 className="reading-question-prompt"><LessonText text={question.prompt}/></h2>
     {canTranslateN5&&showPromptTranslation&&question.promptTranslation&&<p className="reading-prompt-translation">{question.promptTranslation}</p>}

     {(()=>{
      const visualGrid=!question.audioOnlyOptions&&question.options.every(o=>hasListeningVisual(o.visualId));
      return <div className={visualGrid?'reading-options listening-options-visual':'reading-options'} role="group" aria-label={t('Pilihan jawaban','Answer choices')}>
       {question.options.map((option,optIdx)=>{
        const isSelected=isExamActive?examDrafts[question.id]===option.id:currentAnswer?.optionId===option.id;
        const isCorrect=Boolean(currentAnswer&&currentAnswer.correctOptionId===option.id);
        const isWrong=Boolean(currentAnswer&&isSelected&&!currentAnswer.correct);
        const stateClass=isCorrect?'is-correct':isWrong?'is-wrong':isSelected?'is-selected':'';
        const revealedText=option.text??currentAnswer?.revealedOptionTexts?.[option.id];
        const badge=question.audioOnlyOptions||visualGrid?String(optIdx+1):(optionLetters[optIdx]??String(optIdx+1));
        const choiceTurn=option.audioTurnId?question.turns.find(item=>item.id===option.audioTurnId):undefined;
        const hideCaption=visualGrid&&isPurePictureVisual(option.visualId)&&!currentAnswer&&!session.completed;
        return <div key={option.id} className={visualGrid?'listening-visual-cell':'listening-option-row'}>
         <button
          type="button"
          className={`reading-option${visualGrid?' is-visual':''} ${stateClass}`}
          disabled={busy||(!isExamActive&&Boolean(currentAnswer))}
          aria-pressed={isSelected}
          aria-label={visualGrid&&hideCaption?t(`Pilihan gambar ${optIdx+1}`,`Picture choice ${optIdx+1}`):undefined}
          onClick={()=>void handleSelectOption(option.id)}
         >
          <span className="reading-option-badge">{badge}</span>
          {visualGrid&&option.visualId&&<ListeningVisualOption visualId={option.visualId}/>}
          {(!visualGrid||!hideCaption)&&<span className={visualGrid?'listening-visual-caption':'reading-option-text'}>
           {revealedText?<LessonText text={revealedText}/>:<span className="listening-audio-choice-placeholder">{t(`Pilihan audio ${optIdx+1}`,`Audio choice ${optIdx+1}`)}</span>}
          </span>}
         </button>
         {!isExamActive&&choiceTurn&&<button type="button" className="icon-button listening-choice-replay" aria-label={t(`Putar pilihan ${optIdx+1}`,`Play choice ${optIdx+1}`)} title={t(`Putar pilihan ${optIdx+1}`,`Play choice ${optIdx+1}`)} onClick={()=>void playSingleTurn(choiceTurn)}>
          <Volume2 size={15}/>
         </button>}
        </div>;
       })}
      </div>;
     })()}

     {currentAnswer&&<div className={`reading-feedback ${currentAnswer.correct?'is-correct':'is-wrong'}`} role="status">
      <div className="reading-feedback-head">
       {currentAnswer.correct?<CheckCircle2 size={18}/>:<XCircle size={18}/>}
       <strong>{currentAnswer.correct?t('Tepat.','Correct.'):t('Belum tepat.','Not quite.')}</strong>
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
          <Sparkles size={15}/>{t('Lihat bedah audio','View audio review')}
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
