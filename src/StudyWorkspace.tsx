import { useLanguage } from './language';
import { localizeMessage, readMessage } from './language-messages';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowLeft, BookOpen, Check, ChevronRight, Layers, LoaderCircle, Pencil, Play, Plus, RotateCcw, Search, Settings2, Trash2, X } from 'lucide-react';
import type { ReviewQueue, ReviewRating, StudyDeck, StudyCard, VocabularySource } from './study-shared';
import { StudyDialog, CardEditor, DeckSettings } from './StudyDialogs';
import SourceList from './StudySources';
import './study-workspace.css';
import CreateDeckDialog from './CreateDeckDialog';
import CourseSources from './CourseSources';
import type {CourseCardSource} from './study-shared';
import { prefersReducedMotion, useDelayedFlag, useExitPulse, type SlideDirection } from './motion';

const intervalUnits = { detik: 'second', menit: 'minute', jam: 'hour', hari: 'day', bulan: 'month', tahun: 'year' } as const;
function reviewInterval(interval: string, language: 'id'|'en') {
  if (language === 'id') return interval;
  const match = /^(\d+) (detik|menit|jam|hari|bulan|tahun)$/.exec(interval);
  if (!match) return interval;
  const unit = intervalUnits[match[2] as keyof typeof intervalUnits];
  return new Intl.NumberFormat('en-US', { style: 'unit', unit, unitDisplay: 'long' }).format(Number(match[1]));
}

export default function StudyWorkspace({ onSource, onCourse, onChange, active=true }: { active?:boolean; onSource:(source:VocabularySource)=>void; onCourse?:(source:CourseCardSource)=>void; onChange?:()=>void }) {
  const { t, language } = useLanguage();
  const fullDate=(value:string)=>new Date(value).toLocaleString(language==='id'?'id-ID':'en-US',{dateStyle:'medium',timeStyle:'short'});
  const labels=[t('Ulangi', 'Again'),t('Sulit', 'Hard'),t('Baik', 'Good'),t('Mudah', 'Easy')];
  function cardDate(card:StudyCard) {
    if(card.suspended)return t('Ditangguhkan', 'Suspended');
    if(card.state==='new')return t('Baru', 'New');
    const due=new Date(card.dueAt),today=new Date(),tomorrow=new Date();tomorrow.setDate(today.getDate()+1);
    if(due<=today||due.toDateString()===today.toDateString())return t('Hari ini', 'Today');
    if(due.toDateString()===tomorrow.toDateString())return t('Besok', 'Tomorrow');
    return due.toLocaleDateString(language==='id'?'id-ID':'en-US',{day:'numeric',month:'short',year:due.getFullYear()!==today.getFullYear()?'numeric':undefined});
  }
  const [decks,setDecks]=useState<StudyDeck[]>([]),[deckId,setDeckId]=useState<string|null>(null),[displayedDeckId,setDisplayedDeckId]=useState<string|null>(null),[cards,setCards]=useState<StudyCard[]>([]);
  const [loading,setLoading]=useState(true),[loadedOnce,setLoadedOnce]=useState(false),[busy,setBusy]=useState(false),[error,setError]=useState(''),[search,setSearch]=useState('');
  const showLoading=useDelayedFlag(loading,140);
  const [review,setReview]=useState(false),[pageDir,setPageDir]=useState<SlideDirection>('fade'),[queue,setQueue]=useState<ReviewQueue|null>(null),[revealed,setRevealed]=useState(false);
  const [create,setCreate]=useState(false),[name,setName]=useState(''),[settings,setSettings]=useState(false),[editing,setEditing]=useState<StudyCard|null>(null);
  const [deleting,setDeleting]=useState<{deck?:StudyDeck;card?:StudyCard}|null>(null);
  const dialogExiting=useExitPulse(create||settings||!!editing||!!deleting,160);
  const alive=useRef(true),lock=useRef(false),started=useRef(Date.now()),loadId=useRef(0),selectedId=useRef<string|null>(null),renderedLanguage=useRef(language);
  const wordHeroRef=useRef<HTMLDivElement>(null),flipFromRef=useRef<DOMRect|null>(null);
  const deck=decks.find(item=>item.id===displayedDeckId);

  async function refresh(preferred=selectedId.current) {
    const version=++loadId.current;setLoading(true);
    try {
      const nextDecks=await window.obo.study.decks();
      if(!alive.current||version!==loadId.current)return false;
      const id=nextDecks.some(item=>item.id===preferred)?preferred:nextDecks[0]?.id??null;
      const nextCards=id?await window.obo.study.cards(id):[];
      if(!alive.current||version!==loadId.current)return false;
      selectedId.current=id;setDeckId(id);setDisplayedDeckId(id);setDecks(nextDecks);setCards(nextCards);setLoadedOnce(true);return true;
    } catch(e){if(alive.current&&version===loadId.current){setLoadedOnce(true);setError(readMessage(e));}return false;}
    finally{if(alive.current&&version===loadId.current)setLoading(false);}
  }
  useEffect(()=>{alive.current=true;void refresh();return()=>{alive.current=false;loadId.current++;};},[]);
  useEffect(()=>{
    if(renderedLanguage.current===language)return;
    renderedLanguage.current=language;
    const id=selectedId.current;
    if(!id)return;
    let current=true;
    void Promise.all([
      window.obo.study.cards(id),
      review?window.obo.study.queue(id):Promise.resolve(null),
    ]).then(([nextCards,nextQueue])=>{
      if(!current||selectedId.current!==id)return;
      setCards(nextCards);
      if(nextQueue)setQueue(nextQueue);
      setEditing(prev=>prev?(nextCards.find(card=>card.id===prev.id)??prev):null);
    }).catch(()=>{});
    return()=>{current=false;};
  },[language,review]);
  async function run(action:()=>Promise<void>) {
    if(lock.current)return;lock.current=true;setBusy(true);setError('');
    try{await action();}catch(e){if(alive.current)setError(readMessage(e));}
    finally{lock.current=false;if(alive.current)setBusy(false);}
  }
  function openDeck(id:string){if(lock.current)return;selectedId.current=id;setPageDir('fade');setDeckId(id);setReview(false);setQueue(null);setSearch('');setError('');void refresh(id);}
  function createDeck(){setName('');setError('');setCreate(true);}
  async function startReview(){if(!deck)return;await run(async()=>{const result=await window.obo.study.queue(deck.id);if(alive.current){setPageDir('forward');setQueue(result);setReview(true);setRevealed(false);started.current=Date.now();}});}
  async function rate(rating:ReviewRating){if(!queue?.item||!revealed)return;const item=queue.item;await run(async()=>{const next=await window.obo.study.rate({token:item.token,rating,durationMs:Math.max(0,Date.now()-started.current)});if(alive.current){setQueue(next);setRevealed(false);started.current=Date.now();onChange?.();}});}
  async function undo(){if(!deck)return;await run(async()=>{const next=await window.obo.study.undo(deck.id);if(alive.current){setQueue(next);setRevealed(false);started.current=Date.now();onChange?.();}});}
  function backToDeck(){if(lock.current)return;setPageDir('back');setReview(false);setQueue(null);setRevealed(false);void refresh();}
  function reveal(){
    if(!prefersReducedMotion()&&wordHeroRef.current)flipFromRef.current=wordHeroRef.current.getBoundingClientRect();
    setRevealed(true);
  }
  useLayoutEffect(()=>{
    if(!revealed){flipFromRef.current=null;return;}
    const from=flipFromRef.current;flipFromRef.current=null;
    const el=wordHeroRef.current;
    if(!from||!el||prefersReducedMotion())return;
    const to=el.getBoundingClientRect();
    const dx=(from.left+from.width/2)-(to.left+to.width/2);
    const dy=(from.top+from.height/2)-(to.top+to.height/2);
    if(Math.abs(dx)<0.5&&Math.abs(dy)<0.5)return;
    const animation=el.animate(
      [{transform:`translate3d(${dx}px,${dy}px,0)`},{transform:'translate3d(0,0,0)'}],
      {duration:280,easing:'cubic-bezier(.22, 1, .36, 1)'},
    );
    return()=>animation.cancel();
  },[revealed,queue?.item?.token]);
  useEffect(()=>{
    if(!active||!review||settings||editing||deleting||create)return;
    const key=(event:KeyboardEvent)=>{
      if(event.repeat||event.ctrlKey||event.metaKey||event.altKey||(event.target as HTMLElement)?.closest('input,textarea,select,[contenteditable="true"]'))return;
      if(event.code==='Space'&&!(event.target as HTMLElement)?.closest('button')&&queue?.item&&!busy&&!revealed){event.preventDefault();reveal();}
      else if(revealed&&/^[1-4]$/.test(event.key)){event.preventDefault();void rate(Number(event.key) as ReviewRating);}
    };
    document.addEventListener('keydown',key);return()=>document.removeEventListener('keydown',key);
  });
  const shown=cards.filter(card=>`${card.term} ${card.reading} ${card.meaning}`.toLocaleLowerCase().includes(search.toLocaleLowerCase()));
  return <div className={`study-workspace${review?' reviewing':''}`}>
    {!review&&<aside className="study-sidebar"><header><h2>{t('Dek kosakata', 'Vocabulary decks')}</h2><button className="primary-button" disabled={busy} onClick={createDeck}><Plus size={15}/>{t('Buat dek', 'Create deck')}</button></header>
      <nav aria-label={t('Dek kosakata', 'Vocabulary decks')} className="study-decks">{decks.map(item=><button className={`study-deck${item.id===deckId?' selected':''}`} key={item.id} aria-label={t(`Pilih dek ${item.name}`, `Select deck ${item.name}`)} aria-pressed={item.id===deckId} disabled={busy} onClick={()=>openDeck(item.id)}>
        <span className="study-deck-name"><strong title={item.name}>{item.name}</strong><span>{t(`${item.total} kartu`, `${item.total} ${item.total===1?'card':'cards'}`)}</span></span><span className="study-deck-counts"><span title={t(`${item.dueCount} perlu diulang`, `${item.dueCount} due`)} aria-label={t(`${item.dueCount} perlu diulang`, `${item.dueCount} due`)}>{item.dueCount}</span><span title={t(`${item.newCount} baru`, `${item.newCount} new`)} aria-label={t(`${item.newCount} baru`, `${item.newCount} new`)}>{item.newCount}</span>{item.suspendedCount>0&&<span title={t(`${item.suspendedCount} ditangguhkan`, `${item.suspendedCount} suspended`)} aria-label={t(`${item.suspendedCount} ditangguhkan`, `${item.suspendedCount} suspended`)}>{item.suspendedCount}</span>}</span><ChevronRight size={16}/>
      </button>)}</nav>{!decks.length&&!loading&&<p className="study-sidebar-hint">{t('Dek yang kamu buat akan muncul di sini.', 'Your decks will appear here.')}</p>}
    </aside>}
    <section key={review?'review':'deck'} data-dir={pageDir} className={`study-page ${review?'study-review-page':'study-card-page'}`} aria-label={t('Hafalan', 'Study')}>
      <header className="study-header"><div className="study-heading-copy">{review&&<button className="text-button" disabled={busy} onClick={backToDeck}><ArrowLeft size={16}/>{t('Kembali ke dek', 'Back to deck')}</button>}<div className="study-heading-line"><h1 title={deck?.name}>{deck?.name??t('Hafalan kosakata', 'Vocabulary study')}</h1>{review&&<div className="study-chips"><span>{t(`${queue?.dueRemaining??0} pengulangan`, `${queue?.dueRemaining??0} due`)}</span><span>{t(`${queue?.newRemaining??0} baru`, `${queue?.newRemaining??0} new`)}</span></div>}</div>{!review&&(deck?<p className="study-summary">{t(`${deck.total} kartu · ${deck.dueCount} perlu diulang · ${deck.newCount} baru`, `${deck.total} ${deck.total===1?'card':'cards'} · ${deck.dueCount} due · ${deck.newCount} new`)}{deck.suspendedCount?t(` · ${deck.suspendedCount} ditangguhkan`, ` · ${deck.suspendedCount} suspended`):''}</p>:<p className="intro">{t('Kata dari bacaanmu, semakin akrab setiap hari.', 'Get to know the words from your reading a little better each day.')}</p>)}</div>
        <div className="study-actions">{review?<button className="text-button" disabled={busy||!queue?.canUndo} onClick={()=>void undo()}><RotateCcw size={16}/>{t('Urungkan terakhir', 'Undo last review')}</button>:deck&&<><button className="secondary-button" aria-label={t('Pengaturan dek', 'Deck settings')} disabled={busy||loading} onClick={()=>setSettings(true)}><Settings2 size={17}/><span>{t('Pengaturan dek', 'Deck settings')}</span></button><button className="primary-button" disabled={busy||loading||!deck.total} onClick={()=>void startReview()}><Play size={16} fill="currentColor"/>{t('Mulai hafalan', 'Start review')}</button></>}</div>
      </header>
      {error&&<div className="study-error" role="alert"><span>{localizeMessage(error, language)}</span><button className="text-button" disabled={busy} onClick={()=>{setError('');void refresh();}}>{t('Coba lagi', 'Try again')}</button><button className="icon-button" aria-label={t('Tutup pesan kesalahan', 'Dismiss error message')} onClick={()=>setError('')}><X size={16}/></button></div>}
      {showLoading?<div className="study-empty" role="status"><LoaderCircle className="spin" size={28}/><h2>{t('Menyiapkan hafalan…', 'Loading study…')}</h2></div>:!loadedOnce?null:!deck?<div className="study-empty"><Layers size={42}/><h2>{t('Simpan kata pertamamu', 'Save your first word')}</h2><p>{t('Temukan kosakata saat membaca, lalu simpan ke dek. Kamu juga bisa menyiapkan dek sekarang.', 'Save new words to a deck while you read, or create a deck now.')}</p><button className="secondary-button" onClick={createDeck}><Plus size={16}/>{t('Buat dek pertama', 'Create your first deck')}</button></div>:review?<>
        {queue?.item?<><div className={`study-review-layout${revealed?' has-answer':''}`}>
          <div key={queue.item.token} className="study-word-stage"><div ref={wordHeroRef} className="study-word-hero"><div className="study-review-word" lang="ja">{queue.item.card.term}</div>{queue.item.card.kind==='kanji'&&<p className="study-kanji-prompt" lang="ja">{queue.item.card.courseSources[0]?.examples[0]?.text}</p>}</div>{revealed?<div className="study-answer-reveal"><p className="study-reading study-review-reading" lang="ja">{queue.item.card.kind==='kanji'?queue.item.card.courseSources[0]?.examples[0]?.reading:queue.item.card.reading}</p><p className="study-meaning">{queue.item.card.meaning}</p></div>:<p className="study-review-hint">{queue.item.card.kind==='kanji'?t('Ingat arti karakter dan bacaan kata contoh ini sebelum membuka jawaban.', 'Recall the character’s meaning and the reading of the example word before revealing the answer.'):t('Ingat arti kata ini sebelum membuka jawaban.', 'Recall the word’s meaning before revealing the answer.')}</p>}</div>
          {revealed&&<section className="study-context-pane" aria-label={t('Konteks bacaan', 'Reading context')}><h2>{queue.item.card.courseSources.length&&!queue.item.card.sources.length?t('Dari materi Learn', 'From Learn'):t('Dari bacaanmu', 'From your reading')}</h2>{queue.item.card.sources.length>0&&<SourceList sources={queue.item.card.sources} onSource={onSource} highlight/>}{queue.item.card.courseSources.length>0&&<CourseSources sources={queue.item.card.courseSources} onCourse={onCourse}/>} {!queue.item.card.sources.length&&!queue.item.card.courseSources.length&&<p className="study-context-empty">{t('Kartu ini belum memiliki kutipan bacaan.', 'This card has no excerpts yet.')}</p>}</section>}
        </div><footer className="study-review-footer">{revealed?<div className="study-ratings">{([1,2,3,4] as const).map(rating=><button className={`study-rating study-rating-${rating}`} key={rating} disabled={busy} onClick={()=>void rate(rating)}><span><kbd>{rating}</kbd>{labels[rating-1]}</span><small>{reviewInterval(queue.item?.previews.find(item=>item.rating===rating)?.interval??'—', language)}</small></button>)}</div>:<button className="primary-button study-reveal-button" disabled={busy} onClick={reveal}>{t('Tampilkan jawaban', 'Show answer')}<kbd>{t('Spasi', 'Space')}</kbd></button>}</footer></>:<div className="study-empty"><Check size={42}/><h2>{t('Hafalan saat ini selesai', 'Review complete')}</h2><p>{queue?.nextDueAt?t(`Jadwal berikutnya ${fullDate(queue.nextDueAt)}.`, `Next review: ${fullDate(queue.nextDueAt)}.`):t('Belum ada kartu yang perlu diulang. Simpan kata dari bacaanmu untuk mulai belajar.', 'No cards are due. Save some words from your reading to get started.')}</p><button className="secondary-button" disabled={busy} onClick={()=>void startReview()}>{t('Periksa jadwal lagi', 'Check schedule again')}</button></div>}
      </> : <div key={displayedDeckId??'empty'} className="study-deck-content">
        <label className="search-box study-card-search"><Search size={18}/><input aria-label={t('Cari kartu', 'Search cards')} placeholder={t('Cari kata atau arti', 'Search by word or meaning')} value={search} onChange={event=>setSearch(event.target.value)}/></label>
        {!cards.length?<div className="study-empty"><BookOpen size={38}/><h2>{t('Dek ini menunggu kata', 'This deck is empty')}</h2><p>{t('Saat membaca, klik kata lalu pilih Simpan ke dek dan dek ini.', 'While reading, click a word, select Save to a deck, and choose this deck.')}</p></div>:!shown.length?<div className="study-empty"><Search size={30}/><h2>{t('Kata belum ditemukan', 'No matching words')}</h2><p>{t('Coba kata, bacaan, atau arti lainnya.', 'Try another word, reading, or meaning.')}</p></div>:<div className="study-table-scroll"><table className="study-card-table" aria-label={t(`Kosakata dek ${deck.name}`, `Vocabulary in ${deck.name}`)}><thead><tr><th scope="col">{t('Kosakata', 'Vocabulary')}</th><th scope="col" className="study-reading-column">{t('Bacaan', 'Reading')}</th><th scope="col">{t('Arti', 'Meaning')}</th><th scope="col">{t('Jadwal', 'Schedule')}</th><th scope="col"><span className="study-sr-only">{t('Aksi', 'Actions')}</span></th></tr></thead><tbody>{shown.map(card=><tr className="study-card-row" key={card.id} onClick={()=>!busy&&setEditing(card)}>
          <td><strong className="study-table-word" lang="ja">{card.term}</strong><span className="study-table-reading" lang="ja">{card.reading}</span>{card.sources[0]&&<span className="study-table-source" title={`${card.sources[0].bookTitle} · ${card.sources[0].chapterTitle}`}>{card.sources[0].bookTitle} · {card.sources[0].chapterTitle}</span>}</td><td className="study-reading-column" lang="ja">{card.reading||'—'}</td><td className="study-table-meaning">{card.meaning}</td><td><span className={`study-schedule-badge${card.suspended?' suspended':card.state==='new'?' new':new Date(card.dueAt)<=new Date()?' due':''}`} title={card.suspended?t('Ditangguhkan', 'Suspended'):fullDate(card.dueAt)}>{cardDate(card)}</span></td><td><button className="icon-button study-edit-card" aria-label={t(`Edit kartu ${card.term}`, `Edit card ${card.term}`)} disabled={busy} onClick={event=>{event.stopPropagation();setEditing(card);}}><Pencil size={17}/></button></td>
        </tr>)}</tbody></table></div>}
        <footer className="study-detail-footer"><span className="study-muted">{t('Jadwal FSRS menyesuaikan jawabanmu.', 'FSRS adjusts your schedule based on your answers.')}</span><button className="text-button study-danger-text" disabled={busy} onClick={()=>{setError('');setDeleting({deck});}}><Trash2 size={14}/>{t('Hapus dek', 'Delete deck')}</button></footer>
      </div>}
    </section>
    {create&&<CreateDeckDialog name={name} onName={setName} busy={busy} error={error} onClose={()=>setCreate(false)} onCreate={()=>void run(async()=>{const created=await window.obo.study.createDeck(name.trim());if(await refresh(created.id)){if(alive.current){setCreate(false);setSearch('');onChange?.();}}})}/>}
    {settings&&deck&&<DeckSettings deck={deck} onClose={()=>setSettings(false)} onSaved={result=>{setDecks(all=>all.map(item=>item.id===result.id?result:item));onChange?.();}}/>}
    {editing&&<CardEditor card={editing} decks={decks} onCourse={onCourse} onClose={()=>setEditing(null)} onSource={onSource} onSaved={()=>{setEditing(null);void refresh();onChange?.();}} onDelete={()=>{setError('');setDeleting({card:editing});setEditing(null);}}/>}
    {deleting&&<StudyDialog title={deleting.deck?t('Hapus dek?', 'Delete deck?'):t('Hapus kartu?', 'Delete card?')} onClose={()=>!busy&&setDeleting(null)}><div className="study-dialog-body"><p>{deleting.deck?t(`Dek “${deleting.deck.name}” berisi ${deleting.deck.total} kartu. Semua kartu, konteks, dan riwayat hafalan di dek ini akan dihapus.`, `The deck “${deleting.deck.name}” contains ${deleting.deck.total} ${deleting.deck.total===1?'card':'cards'}. Deleting the deck also removes its cards, excerpts, and review history.`):t(`Kartu “${deleting.card!.term}” beserta ${deleting.card!.sources.length} konteks dan riwayat hafalannya akan dihapus.`, `This will delete the card “${deleting.card!.term}”, its ${deleting.card!.sources.length} ${deleting.card!.sources.length===1?'excerpt':'excerpts'}, and its review history.`)}</p><p className="study-muted">{t('Tindakan ini tidak dapat diurungkan.', 'This action cannot be undone.')}</p>{error&&<p className="study-error" role="alert">{localizeMessage(error, language)}</p>}</div><footer><button className="secondary-button" disabled={busy} onClick={()=>setDeleting(null)}>{t('Batal', 'Cancel')}</button><button className="primary-button study-danger" disabled={busy} onClick={()=>void run(async()=>{if(deleting.deck)await window.obo.study.deleteDeck(deleting.deck.id);else await window.obo.study.deleteCard(deleting.card!.id);await refresh();if(alive.current){setDeleting(null);onChange?.();}})}>{deleting.deck?t('Hapus dek dan kartu', 'Delete deck and cards'):t('Hapus kartu', 'Delete card')}</button></footer></StudyDialog>}
    {dialogExiting&&<div className="backdrop-exit-ghost" aria-hidden="true"/>}
  </div>;
}
