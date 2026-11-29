import {useState} from 'react';
import {BookOpen,Clock,GraduationCap,Headphones,MessageCircle,Sparkles} from 'lucide-react';
import type {ListeningCatalog,ListeningDifficulty,ListeningMode,ListeningMondai,ListeningSetSummary} from '../listening-shared';
import {useLanguage} from '../language';

type Props={
 catalog:ListeningCatalog;
 busy:boolean;
 onStart:(setId:string,mode:ListeningMode,fresh?:boolean)=>void;
};

type MondaiFilter='all'|ListeningMondai;

export default function ListeningCatalogView({catalog,busy,onStart}:Props){
 const {t}=useLanguage();
 const [filter,setFilter]=useState<MondaiFilter>('all');

 const mondaiBadge=(mondai:ListeningMondai)=>{
  switch(mondai){
   case 'task':return {ja:'課題理解',sub:t('Pemahaman Tugas','Task')};
   case 'point':return {ja:'ポイント理解',sub:t('Poin Utama','Key Point')};
   case 'utterance':return {ja:'発話表現',sub:t('Ekspresi Situasi','Utterance')};
   case 'response':return {ja:'即時応答',sub:t('Respons Cepat','Quick Response')};
  }
 };

 const mondaiIcon=(mondai:ListeningMondai)=>mondai==='utterance'||mondai==='response'
  ?<MessageCircle size={14} aria-hidden="true"/>
  :mondai==='point'
   ?<Sparkles size={14} aria-hidden="true"/>
   :<Headphones size={14} aria-hidden="true"/>;

 const difficultyLabel=(difficulty?:ListeningDifficulty)=>{
  switch(difficulty){
   case 'foundation':return t('Dasar','Foundation');
   case 'intermediate':return t('Menengah','Intermediate');
   case 'advanced':return t('Lanjutan','Advanced');
   default:return null;
  }
 };

 const visible=filter==='all'?catalog.sets:catalog.sets.filter(item=>item.mondai===filter);
 const filters:{id:MondaiFilter;label:string}[]=[
  {id:'all',label:t(`Semua (${catalog.sets.length})`,`All (${catalog.sets.length})`)},
  {id:'task',label:'課題理解'},
  {id:'point',label:'ポイント理解'},
  {id:'utterance',label:'発話表現'},
  {id:'response',label:'即時応答'},
 ];

 const renderCard=(item:ListeningSetSummary)=>{
  const {progress}=item;
  const badge=mondaiBadge(item.mondai);
  const hasPracticeResume=Boolean(progress.activePracticeSessionId);
  const hasExamResume=Boolean(progress.activeExamSessionId);
  const diffText=difficultyLabel(item.difficulty);
  return <article key={item.id} className={`listening-card${progress.completed?' is-completed':''}`}>
   <div className="listening-card-top">
    <span className={`listening-mondai-badge is-${item.mondai}`}>{mondaiIcon(item.mondai)}<span lang="ja">{badge.ja}</span></span>
    {diffText&&item.difficulty&&<span className={`listening-difficulty-badge is-${item.difficulty}`}>{diffText}</span>}
    <span className="listening-unit-badge">{item.unitRange.label}</span>
    <span className="listening-meta-pill"><Clock size={13} aria-hidden="true"/>{t(`~${item.estimatedMinutes} menit`,`~${item.estimatedMinutes} min`)}</span>
    <span className="listening-meta-pill">{t(`${item.questionCount} soal`,`${item.questionCount} questions`)}</span>
   </div>
   <div className="listening-card-body">
    <h2>{item.title}</h2>
    <p>{item.subtitle}</p>
   </div>
   <div className="listening-card-scores">
    {progress.completed?<>
     <span className="listening-done-chip">{t('Selesai','Completed')}</span>
     {progress.bestPracticeScore!==null&&<span>{t('Terbaik Latihan','Best Practice')}: <strong>{progress.bestPracticeScore}%</strong></span>}
     {progress.bestExamScore!==null&&<span>{t('Terbaik Ujian','Best Exam')}: <strong>{progress.bestExamScore}%</strong></span>}
    </>:<span className="listening-muted">{t('Belum dikerjakan · Tersedia Mode Latihan & Mode Ujian','Not started · Practice & Exam modes available')}</span>}
   </div>
   <div className="listening-card-actions">
    <button type="button" className="primary-button" disabled={busy} onClick={()=>onStart(item.id,'practice',!hasPracticeResume&&progress.completed)}>
     <BookOpen size={15} aria-hidden="true"/>
     {hasPracticeResume?t('Lanjutkan Latihan','Resume Practice'):t('Mode Latihan','Practice Mode')}
    </button>
    <button type="button" className="secondary-button" disabled={busy} onClick={()=>onStart(item.id,'exam',!hasExamResume&&progress.completed)}>
     <GraduationCap size={15} aria-hidden="true"/>
     {hasExamResume?t('Lanjutkan Ujian','Resume Exam'):t('Mode Ujian','Exam Mode')}
    </button>
   </div>
  </article>;
 };

 const totalQuestions=catalog.sets.reduce((sum,item)=>sum+item.questionCount,0);
 const levelLabel=catalog.courseId==='jlpt-n4'?'N4':'N5';

 return <div className="learn-shell listening-catalog-shell">
  <div className="listening-catalog">
   <header className="lexicon-heading listening-heading">
    <div>
     <h1>{t('Mendengarkan Jepang','Japanese Listening')}</h1>
     <p>{t(`${catalog.total} paket ${levelLabel} · ${totalQuestions} soal`,`${catalog.total} ${levelLabel} sets · ${totalQuestions} questions`)}</p>
    </div>
   </header>
   <div className="learn-course-progress">
    <p><strong>{catalog.completed}</strong> {t(`dari ${catalog.total} paket selesai`,`of ${catalog.total} sets completed`)}</p>
    <progress aria-label={t('Progres mendengarkan','Listening progress')} value={catalog.completed} max={Math.max(1,catalog.total)}/>
   </div>

   <div className="listening-filter-row" role="group" aria-label={t('Filter jenis mondai','Filter mondai type')}>
    {filters.map(item=><button key={item.id} type="button" className="listening-filter-chip" aria-pressed={filter===item.id} onClick={()=>setFilter(item.id)}>{item.label}</button>)}
   </div>

   {visible.length
    ?<div className="listening-card-grid">{visible.map(renderCard)}</div>
    :<div className="listening-empty"><p>{t('Belum ada paket mendengarkan untuk kategori ini.','No listening sets are available in this category yet.')}</p></div>}
  </div>
 </div>;
}
