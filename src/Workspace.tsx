import { useLanguage } from './language';
import { useEffect, useRef, type ReactNode } from 'react';
import { BookOpen, GraduationCap, ChevronDown, Layers, List, MessageCircle, Moon, Settings as SettingsIcon, Sparkles, Sun, Type, X, Check } from 'lucide-react';
import type { BookDetail, Chapter, Locator, Preferences, Settings } from './shared';
import { useSlidingIndicator } from './motion';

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
  speakingActive?: boolean; onSpeaking?:()=>void;
  furiganaVisible?: boolean; furiganaChecked?: boolean; furiganaLocked?: boolean; furiganaPending?: boolean;
  onFuriganaChange?: (enabled: boolean) => void;
};
export function WorkspaceToolbar(props: ToolbarProps) {
  const { t } = useLanguage();
  const typography = useDismiss(props.typographyOpen, () => props.onTypographyToggle(false));
  const navRef = useRef<HTMLElement>(null), pillRef = useRef<HTMLSpanElement>(null);
  const activeNav = props.libraryActive ? 'library' : props.learnActive ? 'learn' : props.speakingActive ? 'speaking' : props.studyActive ? 'study' : null;
  useSlidingIndicator(navRef, pillRef, activeNav);
  return <header className="workspace-toolbar">
    <div className="workspace-brand-group">
      <button className="brand-button" aria-label={t('Beranda Obo', 'Obo home')} onClick={props.onLibrary}><Brand /></button>
      {props.book && <div className="toolbar-book"><span className="book-mark"><BookOpen size={20} /></span><span lang="ja">{props.book.title}</span></div>}
    </div>
    <nav ref={navRef} aria-label={t('Navigasi aplikasi', 'App navigation')} className="workspace-navigation focus-switch-tabs">
      <span ref={pillRef} className="sliding-pill" aria-hidden="true" />
      <button className={`study-nav library-destination ${props.libraryActive?'active':''}`} aria-current={props.libraryActive?'page':undefined} onClick={props.onLibrary}><BookOpen size={19}/><span>{t('Perpustakaan', 'Library')}</span></button>
      <button className={`study-nav ${props.learnActive ? 'active' : ''}`} aria-label="Learn" aria-current={props.learnActive?'page':undefined} onClick={props.onLearn}><GraduationCap size={19}/><span>Learn</span></button>
      {__OBO_SPEAKING__&&props.onSpeaking&&<button className={`study-nav ${props.speakingActive ? 'active' : ''}`} aria-label={t('Percakapan', 'Speak')} aria-current={props.speakingActive?'page':undefined} onClick={props.onSpeaking}><MessageCircle size={18}/><span>{t('Percakapan', 'Speak')}</span></button>}
      <button className={`study-nav ${props.studyActive ? 'active' : ''}`} aria-label={t('Hafalan', 'Study')} aria-current={props.studyActive?'page':undefined} onClick={props.onStudy}><Layers size={18}/><span>{t('Hafalan', 'Study')}</span></button>
    </nav>
    <div className="workspace-actions">
      {props.book && <>
        <button className={`learning-toggle ${props.learningOpen ? 'active' : ''}`} aria-label={props.learningOpen ? t('Tutup panel penjelasan AI', 'Close AI notes panel') : t('Buka panel penjelasan AI', 'Open AI notes panel')} aria-expanded={props.learningOpen} onClick={props.onLearningToggle}><Sparkles size={17} /><span>{t('Penjelasan AI', 'AI notes')}</span></button>
        <div className="toolbar-menu" ref={typography.container}>
          <button ref={typography.trigger} className={`icon-button ${props.typographyOpen ? 'active' : ''}`} aria-label={t('Atur tipografi', 'Reading typography')} title={t('Atur tipografi', 'Reading typography')} aria-expanded={props.typographyOpen} onClick={() => props.onTypographyToggle(!props.typographyOpen)}><Type size={21} /></button>
          {props.typographyOpen && props.settings && <div className="type-popover">
            <div className="popover-heading">{t('Kenyamanan membaca', 'Reading comfort')}</div>
            <label>{t('Ukuran teks', 'Text size')} <span>{props.settings.fontSize}px</span><input aria-label={t('Ukuran teks', 'Text size')} type="range" min="16" max="36" value={props.settings.fontSize} onChange={e => props.onSave({ fontSize: +e.target.value })} /></label>
            <label>{t('Jarak baris', 'Line spacing')} <span>{props.settings.lineHeight.toFixed(1)}</span><input aria-label={t('Jarak baris', 'Line spacing')} type="range" min="1.4" max="2.8" step="0.1" value={props.settings.lineHeight} onChange={e => props.onSave({ lineHeight: +e.target.value })} /></label>
            <label>{t('Lebar bacaan', 'Reading width')} <span>{props.settings.width}em</span><input aria-label={t('Lebar bacaan', 'Reading width')} type="range" min="24" max="44" value={props.settings.width} onChange={e => props.onSave({ width: +e.target.value })} /></label>
          </div>}
        </div>
      </>}
      {props.furiganaVisible && <label className="toolbar-furigana" title={props.furiganaLocked ? t('Furigana otomatis nonaktif selama Mode Ujian', 'Furigana is automatically disabled during Exam Mode') : undefined}>
        <input aria-label={t('Tampilkan furigana', 'Show furigana')} type="checkbox" role="switch" checked={Boolean(props.furiganaChecked)} disabled={Boolean(props.furiganaLocked || props.furiganaPending)} onChange={e => props.onFuriganaChange?.(e.target.checked)} />
        <span className="toolbar-furigana-switch" aria-hidden="true" />
        <span>Furigana</span>
      </label>}
      <IconButton label={props.settings?.theme === 'dark' ? t('Tema terang', 'Light theme') : t('Tema gelap', 'Dark theme')} onClick={() => props.onSave({ theme: props.settings?.theme === 'dark' ? 'light' : 'dark' })}>{props.settings?.theme === 'dark' ? <Sun size={21} /> : <Moon size={21} />}</IconButton>
      <IconButton label={t('Pengaturan', 'Settings')} active={props.settingsActive} onClick={props.onSettings}><SettingsIcon size={21} /></IconButton>
    </div>
  </header>;
}

type ContentsProps = { book: BookDetail; chapter: Chapter; open: boolean; onToggle: (open: boolean) => void; onChapter: (path: string, locator?: Locator) => void };
export function ContentsMenu({ book, chapter, open, onToggle, onChapter }: ContentsProps) {
  const { t } = useLanguage();
  const menu = useDismiss(open, () => onToggle(false));
  return <div className="reader-tools">
    <span className="chapter-indicator" lang="ja">{chapter.title}<ChevronDown size={15} /></span>
    <div className="contents-menu" ref={menu.container}>
      <button ref={menu.trigger} className={`contents-trigger ${open ? 'active' : ''}`} aria-label={t('Daftar isi', 'Table of contents')} aria-expanded={open} aria-controls="book-contents" onClick={() => onToggle(!open)}><List size={18} /><span>{t('Daftar isi', 'Table of contents')}</span><ChevronDown size={15} /></button>
      {open && <div className="toc-popover" id="book-contents"><div className="toc-heading"><span>{t('Daftar isi', 'Table of contents')}</span><button className="icon-button" aria-label={t('Tutup daftar isi', 'Close table of contents')} onClick={() => { onToggle(false); menu.trigger.current?.focus(); }}><X size={17} /></button></div><nav className="toc" aria-label={t('Daftar isi', 'Table of contents')}>{book.toc.map((item, i) => <button key={i} className={chapter.path === item.chapter ? 'selected' : ''} aria-current={chapter.path === item.chapter ? 'location' : undefined} lang="ja" onClick={() => { onToggle(false); onChapter(item.chapter, item.fragment ? { chapter: item.chapter, block: item.fragment, offset: 0, quote: '' } : undefined); }}><span>{item.title}</span>{chapter.path === item.chapter && <Check size={17} />}</button>)}</nav></div>}
    </div>
  </div>;
}
