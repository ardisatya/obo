import {useContext,useEffect,useRef,useState,type KeyboardEvent,type Ref} from 'react';
import {AlertTriangle,ArrowLeft,ArrowRight,BookmarkCheck,Check,Plus,Repeat} from 'lucide-react';
import type {LearnCourseId} from './learn-shared';
import type {ItemProgress,LexiconItem,VocabPos,VocabRegister} from './lexicon-shared';
import {useLanguage} from './language';
import {Japanese,LearnScriptContext,LessonText} from './LearnJapanese';
import {learnFuriganaParts} from './learn-script';
import {prefersReducedMotion,type SlideDirection} from './motion';
import LexiconAudioButton, {stopAllLexiconAudio} from './LexiconAudioButton';
import PitchReading from './PitchReading';
import './word-spotlight.css';

type Session={title:string;items:LexiconItem[]};
type Snapshot={item:LexiconItem;progress:ItemProgress;reading:boolean};
type Props={
 course:LearnCourseId;
 item:LexiconItem;
 direction?:SlideDirection;
 unitTitle:string;
 progress:ItemProgress;
 reading:boolean;
 busy:boolean;
 headingRef:Ref<HTMLHeadingElement>;
 session?:Session;
 onBack:()=>void;
 onReading:()=>void;
 onImport:()=>void;
 onWord:(id:string,keyboard?:boolean)=>void;
 onOpenItem?:(id:string)=>void;
 onOpenKanji?:(kanjiId:string)=>void;
 onSessionPractice:()=>void;
};

export function formatVocabPos(pos:VocabPos,t:(id:string,en:string)=>string){
 switch(pos){
  case 'noun': return t('Kata Benda · 名詞','Noun · 名詞');
  case 'verb-1': return t('Verba Gol. 1 · 五段','Group 1 Verb · 五段');
  case 'verb-2': return t('Verba Gol. 2 · 一段','Group 2 Verb · 一段');
  case 'verb-3': return t('Verba Gol. 3 · 不規則','Group 3 Verb · 不規則');
  case 'i-adj': return t('Kata Sifat-い · い形容詞','i-Adjective · い形容詞');
  case 'na-adj': return t('Kata Sifat-な · な形容詞','na-Adjective · な形容詞');
  case 'adverb': return t('Adverbia · 副詞','Adverb · 副詞');
  case 'pronoun': return t('Kata Ganti · 代名詞','Pronoun · 代名詞');
  case 'counter': return t('Kata Bilangan · 助数詞','Counter · 助数詞');
  case 'conjunction': return t('Konjungsi · 接続詞','Conjunction · 接続詞');
  case 'particle': return t('Partikel · 助詞','Particle · 助詞');
  case 'expression': return t('Ungkapan · 表現','Expression · 表現');
 }
}

function formatRegister(register:VocabRegister,t:(id:string,en:string)=>string){
 switch(register){
  case 'polite': return t('Sopan · 丁寧','Polite · 丁寧');
  case 'formal': return t('Resmi','Formal');
  case 'casual': return t('Santai','Casual');
  case 'neutral': return '';
 }
}

/** Layout only: all marks, practice snapshots, card imports and saved navigation remain in Lexicon. */
export default function WordSpotlight({
 course,item,direction='fade',unitTitle,progress,reading,busy,headingRef,session,
 onBack,onReading,onImport,onWord,onOpenItem,onOpenKanji,onSessionPractice,
}:Props){
 const {t,language}=useLanguage();
 const [shown,setShown]=useState<Snapshot>({item,progress,reading});
 const [leaving,setLeaving]=useState<(Snapshot&{dir:SlideDirection})|null>(null);
 const leaveTimer=useRef<ReturnType<typeof setTimeout>|undefined>(undefined);
 if(shown.item.id!==item.id){
  setLeaving(prefersReducedMotion()?null:{...shown,dir:direction});
  setShown({item,progress,reading});
 }else if(shown.item!==item||shown.progress!==progress||shown.reading!==reading){
  setShown({item,progress,reading});
 }
 useEffect(()=>{
  stopAllLexiconAudio();
  return()=>stopAllLexiconAudio();
 },[item.id]);
 useEffect(()=>{
  if(!leaving)return;
  clearTimeout(leaveTimer.current);
  leaveTimer.current=setTimeout(()=>setLeaving(null),180);
  return()=>clearTimeout(leaveTimer.current);
 },[leaving]);
 const index=session?.items.findIndex(value=>value.id===item.id)??-1;
 const last=!!session&&index===session.items.length-1;
 const questionCount=session?.items.reduce((sum,value)=>sum+value.questionCount,0)??0;
 const showFurigana=useContext(LearnScriptContext)==='furigana';
 const hasInlineReading=(entry:LexiconItem)=>showFurigana&&learnFuriganaParts(entry.term,entry.reading).some(part=>part.reading);
 const inlineReading=hasInlineReading(item);
 const guide=item.guide;
 const hasSidebar=Boolean(
  item.available&&guide&&(
   guide.conjugations||guide.pair||(guide.collocations&&guide.collocations.length>0)||(guide.kanjiLinks&&guide.kanjiLinks.length>0)
  )
 );
 const registerLabel=guide?.register?formatRegister(guide.register,t):'';
 const hasDistinctReading=Boolean(item.reading&&item.reading!==item.term);
 const showReadingBlock=!inlineReading&&((reading&&hasDistinctReading)||(!item.available&&!!item.reading));
 const showInlineFuriganaPitch=Boolean(item.available&&inlineReading&&hasDistinctReading&&guide?.pitch);

 function key(event:KeyboardEvent<HTMLButtonElement>,at:number){
  if(!session||busy)return;const next=event.key==='ArrowRight'?Math.min(at+1,session.items.length-1):event.key==='ArrowLeft'?Math.max(at-1,0):event.key==='Home'?0:event.key==='End'?session.items.length-1:null;
  if(next===null)return;event.preventDefault();if(next!==at)onWord(session.items[next].id,true);
 }

 return <article className={`word-spotlight${hasSidebar?' has-guide':''}`}>
  <header className="spotlight-header">
   <button className="text-button" disabled={busy} onClick={onBack}><ArrowLeft size={16}/>{t('Kembali ke unit','Back to unit')}</button>
   <p>Unit {item.unitId.slice(1)} · {unitTitle}</p>
   <div className="spotlight-header-actions">
    {item.available&&item.inFlashcards&&<span className="spotlight-saved-chip" title={t('Kata ini sudah ada di dek Hafalan','This word is already in Flashcards')}><BookmarkCheck size={14} aria-hidden="true"/>{t('Di Hafalan','In Flashcards')}</span>}
    {item.available&&<button className="secondary-button" disabled={busy} onClick={onImport}><Plus size={16}/>{t('Tambah ke Hafalan','Add to Flashcards')}</button>}
   </div>
  </header>
  {session&&<div className="spotlight-session"><p className="spotlight-position">{session.title} · {t(`Kata ${index+1} dari ${session.items.length}`,`Word ${index+1} of ${session.items.length}`)}</p><nav className="spotlight-word-nav" aria-label={t('Kata dalam sesi','Words in this session')}>{session.items.map((value,at)=><button key={value.id} data-word-id={value.id} disabled={busy} aria-label={t(`Buka kata ${value.term}`,`Open word ${value.term}`)} aria-current={value.id===item.id?'step':undefined} onClick={()=>onWord(value.id)} onKeyDown={event=>key(event,at)}><Japanese text={value.term} reading={value.reading}/></button>)}</nav></div>}
  <div className="spotlight-stage-stack">
   {leaving&&(()=>{const ghostInline=hasInlineReading(leaving.item);return <div key={`leave:${leaving.item.id}`} className="spotlight-stage is-leaving" data-dir={leaving.dir} aria-hidden="true" inert>
    <div className="spotlight-ghost-identity"><p className="spotlight-ghost-term" lang="ja" data-wide={[...leaving.item.term].length>8||undefined}><Japanese text={leaving.item.term} reading={leaving.item.reading}/></p>{!ghostInline&&(leaving.reading||!leaving.item.available)&&leaving.item.reading&&<p className="spotlight-ghost-reading" lang="ja">{leaving.item.reading}</p>}<p className="spotlight-meaning" lang={leaving.item.available?language:'en'}>{leaving.item.meaning}</p>{leaving.item.available&&!ghostInline&&<span className="secondary-button spotlight-reading-control">{leaving.reading?t('Sembunyikan bacaan','Hide reading'):t('Tampilkan bacaan','Show reading')}</span>}{leaving.progress.completed&&<span className="learn-badge spotlight-complete"><Check size={14}/>{t('Selesai dipelajari','Completed')}</span>}</div>
    <div className="spotlight-ghost-teaching">
     {!leaving.item.available?<p className="spotlight-reference"><span className="learn-badge">{t('Referensi sumber (Inggris)','English source reference')}</span>{t('Materi Indonesia dan latihan untuk unit ini belum tersedia.','Lessons and practice for this unit are not yet available.')}</p>:<>
      <div><h2>{t('Penggunaan','Usage')}</h2><p className="spotlight-ghost-usage"><LessonText text={leaving.item.usage}/></p></div>
      {leaving.item.examples.map((example,at)=><blockquote className="spotlight-ghost-example" key={at}><p><Japanese text={example.ja}/></p><p lang={language}>{example.translation}</p></blockquote>)}
      {leaving.progress.latest!==null&&<p className="spotlight-ghost-score">{t(`Nilai terakhir ${leaving.progress.latest}% · Terbaik ${leaving.progress.best}%`,`Latest score ${leaving.progress.latest}% · Best ${leaving.progress.best}%`)}</p>}
     </>}
    </div>
   </div>;})()}
   <div key={item.id} className="spotlight-stage" data-dir={direction}>
    <div className="spotlight-identity">
     {item.available&&guide&&<div className="spotlight-meta-pills" aria-label={t('Info tata bahasa kata','Word grammar tags')}>
      <span className="spotlight-pos-pill">{guide.posLabel??formatVocabPos(guide.pos,t)}</span>
      {guide.transitivity&&<span className="spotlight-tag-pill">{guide.transitivity==='intransitive'?t('Intransitif · 自動詞','Intransitive · 自動詞'):guide.transitivity==='transitive'?t('Transitif · 他動詞','Transitive · 他動詞'):t('Transitif / Intransitif','Transitive / Intransitive')}</span>}
      {registerLabel&&<span className="spotlight-tag-pill is-register">{registerLabel}</span>}
     </div>}
     <div className="spotlight-term-row">
      <h1 ref={headingRef} tabIndex={-1} lang="ja" data-wide={[...item.term].length>8||undefined}>{item.available&&!hasDistinctReading&&guide?.pitch?<PitchReading reading={item.term} pitch={guide.pitch}/>:<Japanese text={item.term} reading={item.reading}/>}</h1>
      {item.available&&<LexiconAudioButton courseId={course} itemId={item.id} slotId="term" text={item.reading||item.term} role="narrator" label={t(`Dengarkan ${item.term}`,`Listen to ${item.term}`)}/>}
     </div>
     {(showReadingBlock||showInlineFuriganaPitch)&&<div className="spotlight-reading-row">
      {showReadingBlock&&<p className="spotlight-reading lexicon-reading" lang="ja"><PitchReading reading={item.reading} pitch={item.available?guide?.pitch:undefined}/></p>}
      {showInlineFuriganaPitch&&guide?.pitch&&<p className="spotlight-pitch-inline" lang="ja"><PitchReading reading={item.reading} pitch={guide.pitch}/></p>}
     </div>}
     <p className="spotlight-meaning" lang={item.available?language:'en'}>{item.meaning}</p>
     {((item.available&&!inlineReading&&hasDistinctReading)||progress.completed)&&<div className="spotlight-identity-bar">
      {item.available&&!inlineReading&&hasDistinctReading&&<button className="secondary-button spotlight-reading-control" aria-expanded={reading} onClick={onReading}>{reading?t('Sembunyikan bacaan','Hide reading'):t('Tampilkan bacaan','Show reading')}</button>}
      {progress.completed&&<div className="spotlight-status-row">
       <span className="learn-badge spotlight-complete"><Check size={14}/>{t('Selesai dipelajari','Completed')}</span>
       {progress.mastered?<span className="spotlight-mastery-badge is-mastered">{t('Dikuasai 100%','Mastered 100%')}</span>:progress.needsReview?<span className="spotlight-mastery-badge is-review"><Repeat size={13} aria-hidden="true"/>{t('Perlu diulang','Review suggested')}</span>:null}
      </div>}
     </div>}
    </div>
    <div className={hasSidebar?'spotlight-v2-grid':'spotlight-teaching'}>
     {!item.available?<p className="spotlight-reference"><span className="learn-badge">{t('Referensi sumber (Inggris)','English source reference')}</span>{t('Materi Indonesia dan latihan untuk unit ini belum tersedia.','Lessons and practice for this unit are not yet available.')}</p>:<>
      <div className="spotlight-main-col">
       <section className="spotlight-block" aria-label={t('Penggunaan kata','Word usage')}>
        <h2>{t('Penggunaan','Usage')}</h2>
        <p className="spotlight-usage"><LessonText text={item.usage}/></p>
       </section>
       {guide?.nuance&&guide.nuance.length>0&&<section className="spotlight-nuance" aria-label={t('Perbedaan nuansa','Nuance comparison')}>
        <h2>{t('Beda dengan kata mirip','Compare similar words')}</h2>
        <ul>{guide.nuance.map((entry,at)=><li key={at}><strong><Japanese text={entry.compareTerm}/></strong><p><LessonText text={entry.diff}/></p></li>)}</ul>
       </section>}
       <section className="spotlight-examples-section" aria-label={t('Contoh kalimat','Example sentences')}>
        {item.examples.length>1&&<h2>{t('Contoh dalam konteks','Examples in context')}</h2>}
        <div className="spotlight-examples-panel">
         {item.examples.map((example,at)=><blockquote className="spotlight-example" key={at}>
          <div className="spotlight-example-head">
           {example.context&&<span className="spotlight-example-tag">{example.context}</span>}
           <LexiconAudioButton courseId={course} itemId={item.id} slotId={`ex-${at}`} text={example.ja} role={at%2===0?'female':'male'} label={t(`Dengarkan contoh ${at+1}`,`Listen to example ${at+1}`)}/>
          </div>
          <p><Japanese text={example.ja}/></p>
          <p lang={language}>{example.translation}</p>
         </blockquote>)}
        </div>
       </section>
       {guide?.trap&&<aside className="spotlight-trap" aria-label={t('Catatan jebakan','Common pitfall')}>
        <div className="spotlight-trap-title"><AlertTriangle size={15} aria-hidden="true"/><strong>{t('Perhatian & Jebakan','Watch out')}</strong></div>
        {(guide.trap.wrong||guide.trap.right)&&<div className="spotlight-trap-pair">
         {guide.trap.wrong&&<p className="spotlight-trap-wrong"><span aria-hidden="true">✕</span><span><LessonText text={guide.trap.wrong}/></span></p>}
         {guide.trap.right&&<p className="spotlight-trap-right"><span aria-hidden="true">✓</span><span><LessonText text={guide.trap.right}/></span></p>}
        </div>}
        <p className="spotlight-trap-note"><LessonText text={guide.trap.note}/></p>
       </aside>}
       {progress.latest!==null&&<p className="spotlight-score">{t(`Nilai terakhir ${progress.latest}% · Terbaik ${progress.best}%`,`Latest score ${progress.latest}% · Best ${progress.best}%`)}</p>}
      </div>
      {hasSidebar&&guide&&<aside className="spotlight-side-col" aria-label={t('Ringkasan tata bahasa dan pola','Grammar and pattern quick sheet')}>
       {(guide.conjugations||guide.pair)&&<section className="spotlight-side-section">
        <h3>{t('Bentuk kunci','Key forms')}</h3>
        {guide.conjugations&&<dl className="spotlight-conj-list">
         {guide.conjugations.masu&&<div><dt>{t('Sopan (ます)','Polite (ます)')}</dt><dd><Japanese text={guide.conjugations.masu}/></dd></div>}
         {guide.conjugations.te&&<div><dt>{t('Bentuk-て','Te-form')}</dt><dd><Japanese text={guide.conjugations.te}/></dd></div>}
         {guide.conjugations.nai&&<div><dt>{t('Negatif (ない)','Negative (ない)')}</dt><dd><Japanese text={guide.conjugations.nai}/></dd></div>}
         {guide.conjugations.plainPast&&<div><dt>{t('Lampau (た)','Past (た)')}</dt><dd><Japanese text={guide.conjugations.plainPast}/></dd></div>}
        </dl>}
        {guide.pair&&<div className="spotlight-pair-box">
         <span className="spotlight-pair-role">{guide.pair.role==='transitive'?t('Pasangan Transitif (他動詞)','Transitive pair (他動詞)'):t('Pasangan Intransitif (自動詞)','Intransitive pair (自動詞)')}</span>
         {guide.pair.itemId&&onOpenItem?<button type="button" className="spotlight-pair-link" onClick={()=>onOpenItem(guide.pair!.itemId!)}><span lang="ja">{guide.pair.term}</span><small lang="ja">{guide.pair.reading}</small><ArrowRight size={14}/></button>:<p className="spotlight-pair-static"><strong lang="ja">{guide.pair.term}</strong><span lang="ja">{guide.pair.reading}</span></p>}
         {guide.pair.note&&<p className="spotlight-pair-note"><LessonText text={guide.pair.note}/></p>}
        </div>}
       </section>}
       {guide.collocations&&guide.collocations.length>0&&<section className="spotlight-side-section">
        <h3>{t('Kolokasi & partikel','Collocations & particles')}</h3>
        <ul className="spotlight-collocations">{guide.collocations.map((col,at)=><li key={at}><span className="spotlight-col-ja"><Japanese text={col.ja}/></span><span className="spotlight-col-tr">{col.translation}</span></li>)}</ul>
       </section>}
       {guide.kanjiLinks&&guide.kanjiLinks.length>0&&<section className="spotlight-side-section">
        <h3>{t('Kanji pembentuk','Kanji breakdown')}</h3>
        <div className="spotlight-kanji-chips">{guide.kanjiLinks.map(link=>link.kanjiId&&onOpenKanji?<button key={link.character} type="button" className="spotlight-kanji-chip is-link" onClick={()=>onOpenKanji(link.kanjiId!)} aria-label={t(`Buka materi kanji ${link.character}`,`Open kanji lesson ${link.character}`)}><strong lang="ja">{link.character}</strong><span>{link.meaning}</span></button>:<span key={link.character} className="spotlight-kanji-chip"><strong lang="ja">{link.character}</strong><span>{link.meaning}</span></span>)}</div>
       </section>}
      </aside>}
     </>}
    </div>
   </div>
  </div>
  {session&&<footer className="spotlight-session-footer"><button className="text-button" data-edge={index===0||undefined} disabled={busy||index===0} onClick={()=>onWord(session.items[index-1].id)}><ArrowLeft size={16}/>{t('Sebelumnya','Previous')}</button>{!last?<button className="primary-button" disabled={busy} onClick={()=>onWord(session.items[index+1].id)}>{t('Materi berikutnya','Next item')}<ArrowRight size={16}/></button>:<button className="primary-button" aria-label={t('Latihan sesi','Session practice')} aria-describedby={`spotlight-session-count-${item.id}`} disabled={busy} onClick={onSessionPractice}>{t('Latihan sesi','Session practice')}<span id={`spotlight-session-count-${item.id}`} className="spotlight-question-count">· {t(`${questionCount} soal`,`${questionCount} ${questionCount===1?'question':'questions'}`)}</span><ArrowRight size={16}/></button>}</footer>}
 </article>;
}
