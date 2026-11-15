import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Check, ChevronRight, Layers, LoaderCircle, Pencil, Play, Plus, RotateCcw, Search, Settings2, Trash2, X } from 'lucide-react';
import type { ReviewQueue, ReviewRating, StudyDeck, StudyCard, VocabularySource } from './study-shared';
import { StudyDialog, CardEditor, DeckSettings } from './StudyDialogs';
import SourceList from './StudySources';
import './study-workspace.css';
import CreateDeckDialog from './CreateDeckDialog';
import CourseSources from './CourseSources';
import type {CourseCardSource} from './study-shared';

const message=(error:unknown)=>String(error instanceof Error?error.message:error).replace(/^Error invoking remote method '[^']+': Error: /,'');
const fullDate=(value:string)=>new Date(value).toLocaleString('id-ID',{dateStyle:'medium',timeStyle:'short'});
const labels=['Ulangi','Sulit','Baik','Mudah'];
function cardDate(card:StudyCard) {
  if(card.suspended)return 'Ditangguhkan';
  if(card.state==='new')return 'Baru';
  const due=new Date(card.dueAt),today=new Date(),tomorrow=new Date();tomorrow.setDate(today.getDate()+1);
  if(due<=today||due.toDateString()===today.toDateString())return 'Hari ini';
  if(due.toDateString()===tomorrow.toDateString())return 'Besok';
  return due.toLocaleDateString('id-ID',{day:'numeric',month:'short',year:due.getFullYear()!==today.getFullYear()?'numeric':undefined});
}

export default function StudyWorkspace({ onSource, onCourse, onChange, active=true }: { active?:boolean; onSource:(source:VocabularySource)=>void; onCourse?:(source:CourseCardSource)=>void; onChange?:()=>void }) {
  const [decks,setDecks]=useState<StudyDeck[]>([]),[deckId,setDeckId]=useState<string|null>(null),[cards,setCards]=useState<StudyCard[]>([]);
  const [loading,setLoading]=useState(true),[busy,setBusy]=useState(false),[error,setError]=useState(''),[search,setSearch]=useState('');
  const [review,setReview]=useState(false),[queue,setQueue]=useState<ReviewQueue|null>(null),[revealed,setRevealed]=useState(false);
  const [create,setCreate]=useState(false),[name,setName]=useState(''),[settings,setSettings]=useState(false),[editing,setEditing]=useState<StudyCard|null>(null);
  const [deleting,setDeleting]=useState<{deck?:StudyDeck;card?:StudyCard}|null>(null);
  const alive=useRef(true),lock=useRef(false),started=useRef(Date.now()),loadId=useRef(0),selectedId=useRef<string|null>(null);
  const deck=decks.find(item=>item.id===deckId);

  async function refresh(preferred=selectedId.current) {
    const version=++loadId.current;setLoading(true);
    try {
      const nextDecks=await window.obo.study.decks();
      if(!alive.current||version!==loadId.current)return false;
      const id=nextDecks.some(item=>item.id===preferred)?preferred:nextDecks[0]?.id??null;
      const nextCards=id?await window.obo.study.cards(id):[];
      if(!alive.current||version!==loadId.current)return false;
      selectedId.current=id;setDeckId(id);setDecks(nextDecks);setCards(nextCards);return true;
    } catch(e){if(alive.current&&version===loadId.current)setError(message(e));return false;}
    finally{if(alive.current&&version===loadId.current)setLoading(false);}
  }
  useEffect(()=>{alive.current=true;void refresh();return()=>{alive.current=false;loadId.current++;};},[]);
  async function run(action:()=>Promise<void>) {
    if(lock.current)return;lock.current=true;setBusy(true);setError('');
    try{await action();}catch(e){if(alive.current)setError(message(e));}
    finally{lock.current=false;if(alive.current)setBusy(false);}
  }
  function openDeck(id:string){if(lock.current)return;selectedId.current=id;setDeckId(id);setReview(false);setQueue(null);setSearch('');setCards([]);setError('');void refresh(id);}
  function createDeck(){setName('');setError('');setCreate(true);}
  async function startReview(){if(!deck)return;await run(async()=>{const result=await window.obo.study.queue(deck.id);if(alive.current){setQueue(result);setReview(true);setRevealed(false);started.current=Date.now();}});}
  async function rate(rating:ReviewRating){if(!queue?.item||!revealed)return;const item=queue.item;await run(async()=>{const next=await window.obo.study.rate({token:item.token,rating,durationMs:Math.max(0,Date.now()-started.current)});if(alive.current){setQueue(next);setRevealed(false);started.current=Date.now();onChange?.();}});}
  async function undo(){if(!deck)return;await run(async()=>{const next=await window.obo.study.undo(deck.id);if(alive.current){setQueue(next);setRevealed(false);started.current=Date.now();onChange?.();}});}
  function backToDeck(){if(lock.current)return;setReview(false);setQueue(null);setRevealed(false);void refresh();}
  useEffect(()=>{
    if(!active||!review||settings||editing||deleting||create)return;
    const key=(event:KeyboardEvent)=>{
      if(event.repeat||event.ctrlKey||event.metaKey||event.altKey||(event.target as HTMLElement)?.closest('input,textarea,select,[contenteditable="true"]'))return;
      if(event.code==='Space'&&!(event.target as HTMLElement)?.closest('button')&&queue?.item&&!busy&&!revealed){event.preventDefault();setRevealed(true);}
      else if(revealed&&/^[1-4]$/.test(event.key)){event.preventDefault();void rate(Number(event.key) as ReviewRating);}
    };
    document.addEventListener('keydown',key);return()=>document.removeEventListener('keydown',key);
  });
  const shown=cards.filter(card=>`${card.term} ${card.reading} ${card.meaning}`.toLocaleLowerCase().includes(search.toLocaleLowerCase()));
  return <div className={`study-workspace${review?' reviewing':''}`}>
    {!review&&<aside className="study-sidebar"><header><h2>Dek kosakata</h2><button className="primary-button" disabled={busy} onClick={createDeck}><Plus size={15}/>Buat dek</button></header>
      <nav aria-label="Dek kosakata" className="study-decks">{decks.map(item=><button className={`study-deck${item.id===deckId?' selected':''}`} key={item.id} aria-label={`Pilih dek ${item.name}`} aria-pressed={item.id===deckId} disabled={busy} onClick={()=>openDeck(item.id)}>
        <span className="study-deck-name"><strong title={item.name}>{item.name}</strong><span>{item.total} kartu</span></span><span className="study-deck-counts"><span title={`${item.dueCount} perlu diulang`} aria-label={`${item.dueCount} perlu diulang`}>{item.dueCount}</span><span title={`${item.newCount} baru`} aria-label={`${item.newCount} baru`}>{item.newCount}</span>{item.suspendedCount>0&&<span title={`${item.suspendedCount} ditangguhkan`} aria-label={`${item.suspendedCount} ditangguhkan`}>{item.suspendedCount}</span>}</span><ChevronRight size={16}/>
      </button>)}</nav>{!decks.length&&!loading&&<p className="study-sidebar-hint">Dek yang kamu buat akan muncul di sini.</p>}
    </aside>}
    <section className={`study-page ${review?'study-review-page':'study-card-page'}`} aria-label="Hafalan">
      <header className="study-header"><div className="study-heading-copy">{review&&<button className="text-button" disabled={busy} onClick={backToDeck}><ArrowLeft size={16}/>Kembali ke dek</button>}<div className="study-heading-line"><h1 title={deck?.name}>{deck?.name??'Hafalan kosakata'}</h1>{review&&<div className="study-chips"><span>{queue?.dueRemaining??0} pengulangan</span><span>{queue?.newRemaining??0} baru</span></div>}</div>{!review&&(deck?<p className="study-summary">{deck.total} kartu · {deck.dueCount} perlu diulang · {deck.newCount} baru{deck.suspendedCount?` · ${deck.suspendedCount} ditangguhkan`:''}</p>:<p className="intro">Kata dari bacaanmu, semakin akrab setiap hari.</p>)}</div>
        <div className="study-actions">{review?<button className="text-button" disabled={busy||!queue?.canUndo} onClick={()=>void undo()}><RotateCcw size={16}/>Urungkan terakhir</button>:deck&&<><button className="secondary-button" aria-label="Pengaturan dek" disabled={busy||loading} onClick={()=>setSettings(true)}><Settings2 size={17}/><span>Pengaturan dek</span></button><button className="primary-button" disabled={busy||loading||!deck.total} onClick={()=>void startReview()}><Play size={16} fill="currentColor"/>Mulai hafalan</button></>}</div>
      </header>
      {error&&<div className="study-error" role="alert"><span>{error}</span><button className="text-button" disabled={busy} onClick={()=>{setError('');void refresh();}}>Coba lagi</button><button className="icon-button" aria-label="Tutup pesan kesalahan" onClick={()=>setError('')}><X size={16}/></button></div>}
      {loading?<div className="study-empty" role="status"><LoaderCircle className="spin" size={28}/><h2>Menyiapkan hafalan…</h2></div>:!deck?<div className="study-empty"><Layers size={42}/><h2>Simpan kata pertamamu</h2><p>Temukan kosakata saat membaca, lalu simpan ke dek. Kamu juga bisa menyiapkan dek sekarang.</p><button className="secondary-button" onClick={createDeck}><Plus size={16}/>Buat dek pertama</button></div>:review?<>
        {queue?.item?<><div className={`study-review-layout${revealed?' has-answer':''}`}>
          <div className="study-word-stage"><div className="study-review-word" lang="ja">{queue.item.card.term}</div>{queue.item.card.kind==='kanji'&&<p className="study-kanji-prompt" lang="ja">{queue.item.card.courseSources[0]?.examples[0]?.text}</p>}{revealed?<><p className="study-reading study-review-reading" lang="ja">{queue.item.card.kind==='kanji'?queue.item.card.courseSources[0]?.examples[0]?.reading:queue.item.card.reading}</p><p className="study-meaning">{queue.item.card.meaning}</p></>:<p className="study-review-hint">{queue.item.card.kind==='kanji'?'Ingat arti karakter dan bacaan kata contoh ini sebelum membuka jawaban.':'Ingat arti kata ini sebelum membuka jawaban.'}</p>}</div>
          {revealed&&<section className="study-context-pane" aria-label="Konteks bacaan"><h2>{queue.item.card.courseSources.length&&!queue.item.card.sources.length?'Dari materi Learn':'Dari bacaanmu'}</h2>{queue.item.card.sources.length>0&&<SourceList sources={queue.item.card.sources} onSource={onSource} highlight/>}{queue.item.card.courseSources.length>0&&<CourseSources sources={queue.item.card.courseSources} onCourse={onCourse}/>} {!queue.item.card.sources.length&&!queue.item.card.courseSources.length&&<p className="study-context-empty">Kartu ini belum memiliki kutipan bacaan.</p>}</section>}
        </div><footer className="study-review-footer">{revealed?<div className="study-ratings">{([1,2,3,4] as const).map(rating=><button className={`study-rating study-rating-${rating}`} key={rating} disabled={busy} onClick={()=>void rate(rating)}><span><kbd>{rating}</kbd>{labels[rating-1]}</span><small>{queue.item?.previews.find(item=>item.rating===rating)?.interval??'—'}</small></button>)}</div>:<button className="primary-button" disabled={busy} onClick={()=>setRevealed(true)}>Tampilkan jawaban<kbd>Spasi</kbd></button>}</footer></>:<div className="study-empty"><Check size={42}/><h2>Hafalan saat ini selesai</h2><p>{queue?.nextDueAt?`Jadwal berikutnya ${fullDate(queue.nextDueAt)}.`:'Belum ada kartu yang perlu diulang. Simpan kata dari bacaanmu untuk mulai belajar.'}</p><button className="secondary-button" disabled={busy} onClick={()=>void startReview()}>Periksa jadwal lagi</button></div>}
      </>:<>
        <label className="search-box study-card-search"><Search size={18}/><input aria-label="Cari kartu" placeholder="Cari kata atau arti" value={search} onChange={event=>setSearch(event.target.value)}/></label>
        {!cards.length?<div className="study-empty"><BookOpen size={38}/><h2>Dek ini menunggu kata</h2><p>Saat membaca, klik kata lalu pilih Simpan ke deck dan dek ini.</p></div>:!shown.length?<div className="study-empty"><Search size={30}/><h2>Kata belum ditemukan</h2><p>Coba kata, bacaan, atau arti lainnya.</p></div>:<div className="study-table-scroll"><table className="study-card-table" aria-label={`Kosakata dek ${deck.name}`}><thead><tr><th scope="col">Kosakata</th><th scope="col" className="study-reading-column">Bacaan</th><th scope="col">Arti</th><th scope="col">Jadwal</th><th scope="col"><span className="study-sr-only">Aksi</span></th></tr></thead><tbody>{shown.map(card=><tr className="study-card-row" key={card.id} onClick={()=>!busy&&setEditing(card)}>
          <td><strong className="study-table-word" lang="ja">{card.term}</strong><span className="study-table-reading" lang="ja">{card.reading}</span>{card.sources[0]&&<span className="study-table-source" title={`${card.sources[0].bookTitle} · ${card.sources[0].chapterTitle}`}>{card.sources[0].bookTitle} · {card.sources[0].chapterTitle}</span>}</td><td className="study-reading-column" lang="ja">{card.reading||'—'}</td><td className="study-table-meaning">{card.meaning}</td><td><span className={`study-schedule-badge${card.suspended?' suspended':card.state==='new'?' new':new Date(card.dueAt)<=new Date()?' due':''}`} title={card.suspended?'Ditangguhkan':fullDate(card.dueAt)}>{cardDate(card)}</span></td><td><button className="icon-button study-edit-card" aria-label={`Edit kartu ${card.term}`} disabled={busy} onClick={event=>{event.stopPropagation();setEditing(card);}}><Pencil size={17}/></button></td>
        </tr>)}</tbody></table></div>}
        <footer className="study-detail-footer"><span className="study-muted">Jadwal FSRS menyesuaikan jawabanmu.</span><button className="text-button study-danger-text" disabled={busy} onClick={()=>{setError('');setDeleting({deck});}}><Trash2 size={14}/>Hapus dek</button></footer>
      </>}
    </section>
    {create&&<CreateDeckDialog name={name} onName={setName} busy={busy} error={error} onClose={()=>setCreate(false)} onCreate={()=>void run(async()=>{const created=await window.obo.study.createDeck(name.trim());if(await refresh(created.id)){if(alive.current){setCreate(false);setSearch('');onChange?.();}}})}/>}
    {settings&&deck&&<DeckSettings deck={deck} onClose={()=>setSettings(false)} onSaved={result=>{setDecks(all=>all.map(item=>item.id===result.id?result:item));onChange?.();}}/>}
    {editing&&<CardEditor card={editing} decks={decks} onCourse={onCourse} onClose={()=>setEditing(null)} onSource={onSource} onSaved={()=>{setEditing(null);void refresh();onChange?.();}} onDelete={()=>{setError('');setDeleting({card:editing});setEditing(null);}}/>}
    {deleting&&<StudyDialog title={deleting.deck?'Hapus dek?':'Hapus kartu?'} onClose={()=>!busy&&setDeleting(null)}><div className="study-dialog-body"><p>{deleting.deck?`Dek “${deleting.deck.name}” berisi ${deleting.deck.total} kartu. Semua kartu, konteks, dan riwayat hafalan di dek ini akan dihapus.`:`Kartu “${deleting.card!.term}” beserta ${deleting.card!.sources.length} konteks dan riwayat hafalannya akan dihapus.`}</p><p className="study-muted">Tindakan ini tidak dapat diurungkan.</p>{error&&<p className="study-error" role="alert">{error}</p>}</div><footer><button className="secondary-button" disabled={busy} onClick={()=>setDeleting(null)}>Batal</button><button className="primary-button study-danger" disabled={busy} onClick={()=>void run(async()=>{if(deleting.deck)await window.obo.study.deleteDeck(deleting.deck.id);else await window.obo.study.deleteCard(deleting.card!.id);await refresh();if(alive.current){setDeleting(null);onChange?.();}})}>Hapus {deleting.deck?'dek dan kartu':'kartu'}</button></footer></StudyDialog>}
  </div>;
}
