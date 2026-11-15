import { useEffect, useRef, type ReactNode } from 'react';
import { BookOpen, GraduationCap, ChevronDown, Layers, List, Moon, Settings as SettingsIcon, Sparkles, Sun, Type, X, Check } from 'lucide-react';
import type { BookDetail, Chapter, Locator, Preferences, Settings } from './shared';

function useDismiss(open: boolean, close: () => void) {
  const container = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const latest = useRef(close); latest.current = close;
  useEffect(() => {
    if (!open) return;
    const outside = (event: PointerEvent) => { if (!container.current?.contains(event.target as Node)) latest.current(); };
    const escape = (event: KeyboardEvent) => { if (event.key === 'Escape') { latest.current(); trigger.current?.focus(); } };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape);
    return () => { document.removeEventListener('pointerdown', outside); document.removeEventListener('keydown', escape); };
  }, [open]);
  return { container, trigger };
}

export function Brand() { return <span className="brand" aria-label="Obo">obo</span>; }
export function IconButton({ label, onClick, children, active = false }: { label: string; onClick: () => void; children: ReactNode; active?: boolean }) {
  return <button className={`icon-button ${active ? 'active' : ''}`} title={label} aria-label={label} onClick={onClick}>{children}</button>;
}

type ToolbarProps = {
  book: BookDetail | null; settings: Settings | null;
  onLibrary: () => void;
  typographyOpen: boolean; onTypographyToggle: (open: boolean) => void;
  onSave: (value: Partial<Preferences>) => void; onSettings: () => void;
  learningOpen: boolean; onLearningToggle: () => void;
  studyActive?: boolean; libraryActive?: boolean; settingsActive?: boolean; onStudy: () => void;
  learnActive?: boolean; onLearn:()=>void;
};
export function WorkspaceToolbar(props: ToolbarProps) {
  const typography = useDismiss(props.typographyOpen, () => props.onTypographyToggle(false));
  return <header className="workspace-toolbar">
    <div className="workspace-brand-group">
      <button className="brand-button" aria-label="Beranda Obo" onClick={props.onLibrary}><Brand /></button>
      {props.book && <div className="toolbar-book"><span className="book-mark"><BookOpen size={20} /></span><span lang="ja">{props.book.title}</span></div>}
    </div>
    <nav aria-label="Navigasi aplikasi" className="workspace-navigation focus-switch-tabs">
      <button className={`study-nav library-destination ${props.libraryActive?'active':''}`} aria-current={props.libraryActive?'page':undefined} onClick={props.onLibrary}><BookOpen size={19}/><span>Perpustakaan</span></button>
      <button className={`study-nav ${props.learnActive ? 'active' : ''}`} aria-label="Learn" aria-current={props.learnActive?'page':undefined} onClick={props.onLearn}><GraduationCap size={19}/><span>Learn</span></button>
      <button className={`study-nav ${props.studyActive ? 'active' : ''}`} aria-label="Hafalan" aria-current={props.studyActive?'page':undefined} onClick={props.onStudy}><Layers size={18}/><span>Hafalan</span></button>
    </nav>
    <div className="workspace-actions">
      {props.book ? <>
        <button className={`learning-toggle ${props.learningOpen ? 'active' : ''}`} aria-label={props.learningOpen ? 'Tutup panel belajar' : 'Buka panel belajar'} aria-expanded={props.learningOpen} onClick={props.onLearningToggle}><Sparkles size={17} /><span>Belajar</span></button>
        <div className="toolbar-menu" ref={typography.container}>
          <button ref={typography.trigger} className={`icon-button ${props.typographyOpen ? 'active' : ''}`} aria-label="Atur tipografi" aria-expanded={props.typographyOpen} onClick={() => props.onTypographyToggle(!props.typographyOpen)}><Type size={21} /></button>
          {props.typographyOpen && props.settings && <div className="type-popover">
            <div className="popover-heading">Kenyamanan membaca</div>
            <label>Ukuran teks <span>{props.settings.fontSize}px</span><input aria-label="Ukuran teks" type="range" min="16" max="36" value={props.settings.fontSize} onChange={e => props.onSave({ fontSize: +e.target.value })} /></label>
            <label>Jarak baris <span>{props.settings.lineHeight.toFixed(1)}</span><input aria-label="Jarak baris" type="range" min="1.4" max="2.8" step="0.1" value={props.settings.lineHeight} onChange={e => props.onSave({ lineHeight: +e.target.value })} /></label>
            <label>Lebar bacaan <span>{props.settings.width}em</span><input aria-label="Lebar bacaan" type="range" min="24" max="44" value={props.settings.width} onChange={e => props.onSave({ width: +e.target.value })} /></label>
          </div>}
        </div>
      </> : <span className="offline-note"><span className="status-dot" />Buku & kamus lokal</span>}
      <IconButton label={props.settings?.theme === 'dark' ? 'Tema terang' : 'Tema gelap'} onClick={() => props.onSave({ theme: props.settings?.theme === 'dark' ? 'light' : 'dark' })}>{props.settings?.theme === 'dark' ? <Sun size={21} /> : <Moon size={21} />}</IconButton>
      <IconButton label="Pengaturan" active={props.settingsActive} onClick={props.onSettings}><SettingsIcon size={21} /></IconButton>
    </div>
  </header>;
}

type ContentsProps = { book: BookDetail; chapter: Chapter; open: boolean; onToggle: (open: boolean) => void; onChapter: (path: string, locator?: Locator) => void };
export function ContentsMenu({ book, chapter, open, onToggle, onChapter }: ContentsProps) {
  const menu = useDismiss(open, () => onToggle(false));
  return <div className="reader-tools">
    <span className="chapter-indicator" lang="ja">{chapter.title}<ChevronDown size={15} /></span>
    <div className="contents-menu" ref={menu.container}>
      <button ref={menu.trigger} className={`contents-trigger ${open ? 'active' : ''}`} aria-label="Daftar isi" aria-expanded={open} aria-controls="book-contents" onClick={() => onToggle(!open)}><List size={18} /><span>Daftar isi</span><ChevronDown size={15} /></button>
      {open && <div className="toc-popover" id="book-contents"><div className="toc-heading"><span>Daftar isi</span><button className="icon-button" aria-label="Tutup daftar isi" onClick={() => { onToggle(false); menu.trigger.current?.focus(); }}><X size={17} /></button></div><nav className="toc" aria-label="Daftar isi">{book.toc.map((item, i) => <button key={i} className={chapter.path === item.chapter ? 'selected' : ''} aria-current={chapter.path === item.chapter ? 'location' : undefined} lang="ja" onClick={() => { onToggle(false); onChapter(item.chapter, item.fragment ? { chapter: item.chapter, block: item.fragment, offset: 0, quote: '' } : undefined); }}><span>{item.title}</span>{chapter.path === item.chapter && <Check size={17} />}</button>)}</nav></div>}
    </div>
  </div>;
}
