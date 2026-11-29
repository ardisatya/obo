import { useLanguage } from './language';
import { localizeMessage, readMessage } from './language-messages';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { BookOpen, Plus, Search, MoreHorizontal, Play, Trash2, ArrowRight, LoaderCircle } from 'lucide-react';
import type { Book } from './shared';
import { StudyDialog } from './Study';
import { useExitPulse } from './motion';
import './library.css';

type Props = { books:Book[]; importing:boolean; onImport:(path?:string)=>void; onOpen:(id:string)=>void; onRemoved:()=>Promise<void> };

function Cover({book}:{book:Book}) {
  const { t } = useLanguage();
  const [failed,setFailed]=useState(false);
  useEffect(()=>setFailed(false),[book.cover]);
  return book.cover&&!failed ? <img src={book.cover} alt={t(`Sampul ${book.title}`, `Cover of ${book.title}`)} onError={()=>setFailed(true)}/> : <div className="library-cover-fallback"><span lang="ja">{book.title}</span><BookOpen size={22} strokeWidth={1.3}/></div>;
}

export default function Library({books,importing,onImport,onOpen,onRemoved}:Props) {
  const { t, language } = useLanguage();
  const readingPosition=(book:Book)=>book.currentChapter ? t(`Bab ${book.currentChapter} dari ${book.chapterCount}`, `Chapter ${book.currentChapter} of ${book.chapterCount}`) : book.progress ? t('Posisi baca tersimpan', 'Reading position saved') : t('Belum dibaca', 'Unread');
  const shortDate=(value?:string)=>value ? new Date(value).toLocaleDateString(language==='id'?'id-ID':'en-US',{day:'numeric',month:'short'}) : '—';
  const [filter,setFilter]=useState(''),[selectedId,setSelectedId]=useState<string|null>(null),[menuId,setMenuId]=useState<string|null>(null),[dragActive,setDragActive]=useState(false);
  const [deleting,setDeleting]=useState<Book|null>(null),[busy,setBusy]=useState(false),[error,setError]=useState(''),[menuPosition,setMenuPosition]=useState({top:0,left:0});
  const deleteExiting=useExitPulse(!!deleting,160);
  const menu=useRef<HTMLDivElement>(null), trigger=useRef<HTMLButtonElement|null>(null), alive=useRef(true),lock=useRef(false);
  useEffect(()=>{alive.current=true;return()=>{alive.current=false;};},[]);
  const shown=books.filter(book=>`${book.title} ${book.author}`.toLocaleLowerCase().includes(filter.trim().toLocaleLowerCase()));
  const selected=shown.find(book=>book.id===selectedId)??shown[0];
  useEffect(()=>{
    if(!menuId)return;
    const pointer=(event:PointerEvent)=>{if(!menu.current?.contains(event.target as Node)&&!trigger.current?.contains(event.target as Node))setMenuId(null);};
    const key=(event:KeyboardEvent)=>{
      if(event.key==='Escape'){event.preventDefault();event.stopImmediatePropagation();setMenuId(null);trigger.current?.focus();}
      else if(['ArrowDown','ArrowUp','Home','End'].includes(event.key)&&menu.current?.contains(document.activeElement)){
        event.preventDefault();const items=Array.from(menu.current.querySelectorAll<HTMLButtonElement>('[role="menuitem"]')),index=items.indexOf(document.activeElement as HTMLButtonElement);
        items[event.key==='Home'?0:event.key==='End'?items.length-1:(index+(event.key==='ArrowDown'?1:-1)+items.length)%items.length]?.focus();
      } else if(event.key==='Tab')setMenuId(null);
    };
    menu.current?.querySelector<HTMLButtonElement>('[role="menuitem"]')?.focus();
    const dismiss=()=>setMenuId(null);
    document.addEventListener('pointerdown',pointer);document.addEventListener('keydown',key,true);document.addEventListener('scroll',dismiss,true);window.addEventListener('resize',dismiss);
    return()=>{document.removeEventListener('pointerdown',pointer);document.removeEventListener('keydown',key,true);document.removeEventListener('scroll',dismiss,true);window.removeEventListener('resize',dismiss);};
  },[menuId]);
  useEffect(()=>setMenuId(null),[filter,books]);
  function confirmDelete(book:Book){setMenuId(null);setError('');setDeleting(book);}
  async function remove(){
    if(!deleting||lock.current)return;
    lock.current=true;setBusy(true);setError('');
    try {await window.obo.removeBook(deleting.id);await onRemoved();if(alive.current)setDeleting(null);}
    catch(e){if(alive.current)setError(readMessage(e));}
    finally{lock.current=false;if(alive.current)setBusy(false);}
  }
  if(!books.length)return <section
    className={`focus-landing editorial-library${dragActive?' is-drag-active':''}`}
    aria-label={t('Perpustakaan', 'Library')}
    onDragEnter={e=>{if(e.dataTransfer.types.includes('Files'))setDragActive(true);}}
    onDragOver={e=>{if(e.dataTransfer.types.includes('Files')){e.preventDefault();if(!dragActive)setDragActive(true);}}}
    onDragLeave={e=>{if(!e.currentTarget.contains(e.relatedTarget as Node|null))setDragActive(false);}}
    onDrop={()=>setDragActive(false)}
  >
    <div className="editorial-panel">
      <div className="editorial-invite">
        <div className="editorial-main">
          <div className="editorial-eyebrow"><span className="editorial-eyebrow-bar" aria-hidden="true"/>{t('Perpustakaan', 'Library')}</div>
          <h1>{t('Buka satu cerita, pahami setiap katanya.', 'Open a story, understand every word.')}</h1>
          <p className="editorial-lead">{t('Impor buku EPUB Jepang milikmu dan baca tanpa berpindah aplikasi. Klik kata untuk melihat kamus offline, atau simpan langsung ke Hafalan.', 'Import your Japanese EPUB books and read in one calm place. Click any word for the offline dictionary, or save it straight to Study.')}</p>
          <div className="editorial-actions">
            <div className="editorial-cta-row">
              <button type="button" className="primary-button" disabled={importing} onClick={()=>onImport()}>
                {importing?<LoaderCircle size={17} className="spin"/>:<Plus size={17}/>}
                {t('Pilih file EPUB', 'Choose an EPUB file')}
              </button>
              <button type="button" className="secondary-button editorial-sample-btn" aria-label={t('Coba dengan bacaan pendek', 'Try a short sample')} disabled={importing} onClick={()=>onImport('obo:sample')}>
                <span>{t('Coba', 'Try')} <span lang="ja" className="editorial-sample-ja">森の帰り道</span></span>
                <ArrowRight size={15} aria-hidden="true"/>
              </button>
            </div>
            <p className="editorial-drag-note">
              {dragActive
                ? <strong>{t('Lepaskan file .epub untuk membuka pratinjau impor.', 'Drop your .epub file to open the import preview.')}</strong>
                : <>{t('Atau cukup ', 'Or simply ')}<strong>{t('tarik file .epub', 'drag an .epub file')}</strong>{t(' langsung ke jendela ini.', ' directly into this window.')}</>}
            </p>
          </div>
        </div>
        <footer className="editorial-foot">
          <span>{t('File aslimu tidak pernah diubah · 100% lokal', 'Original files stay untouched · 100% local')}</span>
          <span>{t('EPUB tanpa DRM', 'DRM-free EPUB')}</span>
        </footer>
      </div>

      <div className="editorial-stage" aria-hidden="true">
        <span className="editorial-stage-tag">{t('Pratinjau Pengalaman Baca', 'Reading Preview')}</span>
        <div className="editorial-paper">
          <div className="editorial-paper-head">
            <span lang="ja">森の帰り道</span>
            <span>{t('Bab 1 · Halaman 1', 'Chapter 1 · Page 1')}</span>
          </div>
          <div className="editorial-paper-chapter" lang="ja">一、森の入り口</div>
          <div className="editorial-paper-body" lang="ja">
            <p><mark className="editorial-word-hl">夕暮れ</mark>の風が、木々の間を静かに通り抜けていった。</p>
            <p>小道の向こうには、いつもより少し明るい空が広がっている。</p>
          </div>
          <div className="editorial-dict-float">
            <div className="editorial-dict-head">
              <span className="editorial-dict-term" lang="ja">夕暮れ</span>
              <span className="editorial-dict-reading" lang="ja">ゆうぐれ</span>
            </div>
            <p className="editorial-dict-gloss">{t('Senja, waktu menjelang malam saat matahari terbenam.', 'Evening, dusk, the hour just before nightfall.')}</p>
            <div className="editorial-dict-actions">
              <span className="editorial-dict-save">{t('+ Simpan ke Hafalan', '+ Save to Study')}</span>
              <span className="editorial-dict-src">JMdict · Offline</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>;
  return <div className={`library-workspace${selected?' has-selection':''}`}>
    <section className="library-page library-index" aria-label={t('Perpustakaan', 'Library')}>
      <header className="library-header"><div><h1>{t('Perpustakaanmu', 'Your library')}</h1><p className="intro">{t('Satu halaman lagi. Satu kata yang mulai akrab.', 'One more page. One more familiar word.')}</p></div><button className="primary-button" disabled={importing} onClick={()=>onImport()}>{importing?<LoaderCircle size={17} className="spin"/>:<Plus size={18}/>}{t('Buka EPUB', 'Open EPUB')}</button></header>
        <label className="search-box library-search"><Search size={19}/><input aria-label={t('Cari buku', 'Search books')} placeholder={t('Cari judul atau penulis', 'Search by title or author')} value={filter} onChange={event=>setFilter(event.target.value)}/></label>
        {shown.length ? <><div className="library-column-headings" aria-hidden="true"><span>{t('Judul', 'Title')}</span><span>{t('Posisi baca', 'Reading position')}</span></div><ul className="library-book-list" aria-label={t('Daftar buku', 'Book list')}>{shown.map(book=><li className={`library-book-row${selected?.id===book.id?' selected':''}`} key={book.id}>
          <button className="library-row-select" aria-label={t(`Pilih ${book.title}`, `Select ${book.title}`)} aria-pressed={selected?.id===book.id} onClick={()=>{setSelectedId(book.id);setMenuId(null);}} onDoubleClick={()=>onOpen(book.id)}>
            <span className="library-row-cover"><Cover book={book}/></span><span className="library-row-title"><strong lang="ja">{book.title}</strong><span>{book.author||t('Penulis tidak diketahui', 'Unknown author')}</span><span className="library-position-compact">{readingPosition(book)}</span></span>
            <span className="library-row-position"><strong>{readingPosition(book)}</strong>{book.lastRead&&<span>{t(`Terakhir dibaca ${shortDate(book.lastRead)}`, `Last read ${shortDate(book.lastRead)}`)}</span>}</span>
          </button>
          <div className="library-row-menu"><button className="library-menu-trigger" aria-label={t(`Opsi ${book.title}`, `Options for ${book.title}`)} aria-haspopup="menu" aria-expanded={menuId===book.id} onClick={event=>{trigger.current=event.currentTarget;const rect=event.currentTarget.getBoundingClientRect();setMenuPosition({left:Math.max(12,Math.min(innerWidth-187,rect.right-175)),top:rect.bottom+106>innerHeight?Math.max(12,rect.top-102):rect.bottom+6});setSelectedId(book.id);setMenuId(menuId===book.id?null:book.id);}}><MoreHorizontal size={20}/></button>{menuId===book.id&&createPortal(<div ref={menu} className="library-book-menu" style={menuPosition} role="menu" aria-label={t(`Opsi ${book.title}`, `Options for ${book.title}`)}><button role="menuitem" onClick={()=>onOpen(book.id)}><BookOpen size={16}/>{t('Buka buku', 'Open book')}</button><button role="menuitem" onClick={()=>confirmDelete(book)}><Trash2 size={16}/>{t('Hapus buku', 'Delete book')}</button></div>,document.body)}</div>
        </li>)}</ul></> : <div className="library-no-results" role="status"><Search size={28}/><h2>{t(`Tidak ada buku yang cocok dengan “${filter}”.`, `No books match “${filter}”.`)}</h2><p>{t('Coba judul atau nama penulis lainnya.', 'Try another title or author.')}</p><button className="text-button" onClick={()=>setFilter('')}>{t('Hapus pencarian', 'Clear search')}</button></div>}
      <footer className="library-footer"><span><BookOpen size={15}/>{t('Ruang membaca, ruang memahami.', 'A place to read and understand.')}</span></footer>
    </section>
    {selected&&<aside className="library-inspector" aria-label={t('Detail buku', 'Book details')}><div key={selected.id} className="library-inspector-content"><div className="library-detail-cover"><Cover key={selected.id} book={selected}/></div><h2 lang="ja" title={selected.title}>{selected.title}</h2><p className="library-detail-author">{selected.author||t('Penulis tidak diketahui', 'Unknown author')}</p><dl><div><dt>{t('Posisi baca', 'Reading position')}</dt><dd>{readingPosition(selected)}</dd></div><div><dt>{t('Terakhir dibaca', 'Last read')}</dt><dd>{shortDate(selected.lastRead)}</dd></div></dl></div><div className="library-inspector-actions"><button className="primary-button library-open-book" aria-label={t(`Baca ${selected.title}`, `Read ${selected.title}`)} onClick={()=>onOpen(selected.id)}><Play size={17} fill="currentColor"/>{selected.progress?t('Lanjutkan membaca', 'Continue reading'):t('Mulai membaca', 'Start reading')}</button><button className="text-button library-delete-book" onClick={()=>confirmDelete(selected)}><Trash2 size={16}/>{t('Hapus dari perpustakaan', 'Remove from library')}</button></div></aside>}
    {deleting&&<StudyDialog title={t('Hapus buku?', 'Delete book?')} onClose={()=>!busy&&setDeleting(null)}><div className="study-dialog-body"><p>{t(`Hapus “${deleting.title}” beserta posisi baca dan riwayat penjelasannya dari perpustakaan?`, `Remove “${deleting.title}” and its reading position and explanation history from your library?`)}</p><p className="study-muted">{t('File EPUB aslimu tetap tersedia. Kosakata di dek dan salinan konteksnya tetap tersimpan.', 'Your original EPUB file remains available. Saved vocabulary and copied excerpts stay in your decks.')}</p>{error&&<p className="study-error" role="alert">{localizeMessage(error, language)}</p>}</div><footer><button className="secondary-button" disabled={busy} onClick={()=>setDeleting(null)}>{t('Batal', 'Cancel')}</button><button className="primary-button library-confirm-delete" disabled={busy} onClick={()=>void remove()}>{busy?t('Menghapus…', 'Deleting…'):t('Hapus buku', 'Delete book')}</button></footer></StudyDialog>}
    {deleteExiting&&<div className="backdrop-exit-ghost" aria-hidden="true"/>}
  </div>;
}
