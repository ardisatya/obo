import {useState} from 'react';
import {BookOpen,Clock,FileText,GraduationCap,Table2} from 'lucide-react';
import type {ReadingCatalog,ReadingFormat,ReadingGenre,ReadingMode,ReadingPassageSummary} from '../reading-shared';
import {useLanguage} from '../language';

type Props={
 catalog:ReadingCatalog;
 busy:boolean;
 onStart:(passageId:string,mode:ReadingMode,fresh?:boolean)=>void;
};

type GenreFilter='all'|ReadingGenre;

export default function ReadingCatalogView({catalog,busy,onStart}:Props){
 const {t}=useLanguage();
 const [filter,setFilter]=useState<GenreFilter>('all');

 const genreLabel=(genre:ReadingGenre)=>genre==='short'
  ?t('Teks Pendek','Short Passage')
  :genre==='medium'
   ?t('Teks Sedang','Medium Passage')
   :t('Pencarian Informasi','Information Retrieval');

 const genreIcon=(genre:ReadingGenre)=>genre==='info'
  ?<Table2 size={14} aria-hidden="true"/>
  :<FileText size={14} aria-hidden="true"/>;

 const formatLabel=(format:ReadingFormat)=>({
  memo:t('Memo','Memo'),
  email:t('Email','Email'),
  notice:t('Pengumuman','Notice'),
  essay:t('Esai','Essay'),
  story:t('Cerita','Story'),
  flyer:t('Brosur','Flyer'),
  schedule:t('Jadwal','Schedule'),
  article:t('Berita Koran','News Article'),
  column:t('Kolom','Column'),
  letter:t('Surat','Letter'),
  chat:t('Pesan','Message'),
  guide:t('Panduan','Guide'),
 }[format]);

 const visible=filter==='all'?catalog.passages:catalog.passages.filter(item=>item.genre===filter);
 const filters:{id:GenreFilter;label:string}[]=[
  {id:'all',label:t(`Semua (${catalog.passages.length})`,`All (${catalog.passages.length})`)},
  {id:'short',label:t('Teks Pendek','Short')},
  {id:'medium',label:t('Teks Sedang','Medium')},
  {id:'info',label:t('Pencarian Informasi','Info Search')},
 ];

 const renderCard=(item:ReadingPassageSummary)=>{
  const {progress}=item;
  const hasPracticeResume=Boolean(progress.activePracticeSessionId);
  const hasExamResume=Boolean(progress.activeExamSessionId);
  return <article key={item.id} className={`reading-card${progress.completed?' is-completed':''}`}>
   <div className="reading-card-top">
    <span className={`reading-genre-badge is-${item.genre}`}>{genreIcon(item.genre)}{genreLabel(item.genre)}</span>
    <span className="reading-format-badge">{formatLabel(item.format)}</span>
    <span className="reading-unit-badge">{item.unitRange.label}</span>
    <span className="reading-meta-pill"><Clock size={13} aria-hidden="true"/>{t(`~${item.estimatedMinutes} menit`,`~${item.estimatedMinutes} min`)}</span>
    <span className="reading-meta-pill">{t(`${item.questionCount} soal`,`${item.questionCount} questions`)}</span>
   </div>
   <div className="reading-card-body">
    <h2>{item.title}</h2>
    <p>{item.subtitle}</p>
   </div>
   <div className="reading-card-scores">
    {progress.completed?<>
     <span className="reading-done-chip">{t('Selesai','Completed')}</span>
     {progress.bestPracticeScore!==null&&<span>{t('Terbaik Latihan','Best Practice')}: <strong>{progress.bestPracticeScore}%</strong></span>}
     {progress.bestExamScore!==null&&<span>{t('Terbaik Ujian','Best Exam')}: <strong>{progress.bestExamScore}%</strong></span>}
    </>:<span className="reading-muted">{t('Belum dikerjakan · Tersedia Mode Latihan & Mode Ujian','Not started · Practice & Exam modes available')}</span>}
   </div>
   <div className="reading-card-actions">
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

 const totalQuestions=catalog.passages.reduce((sum,item)=>sum+item.questionCount,0);
 const levelLabel=catalog.courseId==='jlpt-n4'?'N4':'N5';

 return <div className="learn-shell reading-catalog-shell">
  <div className="reading-catalog">
   <header className="lexicon-heading reading-heading">
    <div>
     <h1>{t('Membaca Jepang','Japanese Reading')}</h1>
     <p>{t(`${catalog.total} bacaan ${levelLabel} · ${totalQuestions} soal`,`${catalog.total} ${levelLabel} passages · ${totalQuestions} questions`)}</p>
    </div>
   </header>
   <div className="learn-course-progress">
    <p><strong>{catalog.completed}</strong> {t(`dari ${catalog.total} bacaan selesai`,`of ${catalog.total} passages completed`)}</p>
    <progress aria-label={t('Progres membaca','Reading progress')} value={catalog.completed} max={Math.max(1,catalog.total)}/>
   </div>

   <div className="reading-filter-row" role="group" aria-label={t('Filter jenis bacaan','Filter passage genre')}>
    {filters.map(item=><button key={item.id} type="button" className="reading-filter-chip" aria-pressed={filter===item.id} onClick={()=>setFilter(item.id)}>{item.label}</button>)}
   </div>

   {visible.length
    ?<div className="reading-card-grid">{visible.map(renderCard)}</div>
    :<div className="reading-empty"><p>{t('Belum ada bacaan untuk kategori ini.','No passages are available in this category yet.')}</p></div>}
  </div>
 </div>;
}
