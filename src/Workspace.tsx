import type { ReactNode } from 'react';
import { BookOpen, GraduationCap, Layers, Moon, Settings as SettingsIcon, Sparkles, Sun, Menu } from 'lucide-react';
import type { BookDetail, Chapter, Preferences, Settings } from './shared';
import { useLanguage } from './language';

export function Brand({ onClick }: { onClick?: () => void }) {
  return onClick ? (
    <button type="button" className="brand brand-button" onClick={onClick}>
      obo
    </button>
  ) : (
    <span className="brand">obo</span>
  );
}

export function IconButton({
  label,
  active,
  disabled,
  onClick,
  children,
}: {
  label: string;
  active?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      className={`icon-button${active ? ' active' : ''}`}
      aria-label={label}
      aria-pressed={active || undefined}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

type ToolbarProps = {
  learnActive?: boolean;
  onLearn: () => void;
  speakingActive?: boolean;
  onSpeaking?: () => void;
  settingsActive?: boolean;
  libraryActive?: boolean;
  studyActive?: boolean;
  onStudy: () => void;
  book?: BookDetail | null;
  settings?: Settings | null;
  onLibrary: () => void;
  typographyOpen?: boolean;
  onTypographyToggle?: (open: boolean) => void;
  onSave?: (patch: Partial<Preferences>) => void;
  onSettings: () => void;
  learningOpen?: boolean;
  onLearningToggle?: () => void;
  furiganaVisible?: boolean;
  furiganaChecked?: boolean;
  furiganaLocked?: boolean;
  furiganaPending?: boolean;
  onFuriganaChange?: (enabled: boolean) => void;
};

export function WorkspaceToolbar({
  learnActive,
  onLearn,
  settingsActive,
  libraryActive,
  studyActive,
  onStudy,
  book,
  settings,
  onLibrary,
  onSave,
  onSettings,
  learningOpen,
  onLearningToggle,
  furiganaVisible,
  furiganaChecked,
  furiganaLocked,
  furiganaPending,
  onFuriganaChange,
}: ToolbarProps) {
  const { t } = useLanguage();
  const isDark = settings?.theme === 'dark';

  return (
    <header className="workspace-toolbar">
      <div className="workspace-brand-group">
        <Brand onClick={onLibrary} />
        {book && (
          <>
            <span className="toolbar-divider book-divider" aria-hidden="true" />
            <div className="toolbar-book">
              <span className="book-mark" aria-hidden="true">
                <BookOpen size={16} />
              </span>
              <span>{book.title}</span>
            </div>
          </>
        )}
      </div>

      <nav className="focus-switch" aria-label={t('Navigasi utama', 'Main navigation')}>
        <button
          type="button"
          className={`focus-switch-tab${libraryActive ? ' active' : ''}`}
          aria-current={libraryActive ? 'page' : undefined}
          onClick={onLibrary}
        >
          <BookOpen size={16} aria-hidden="true" />
          <span>{t('Perpustakaan', 'Library')}</span>
        </button>
        <button
          type="button"
          className={`focus-switch-tab${learnActive ? ' active' : ''}`}
          aria-current={learnActive ? 'page' : undefined}
          onClick={onLearn}
        >
          <GraduationCap size={16} aria-hidden="true" />
          <span>Learn</span>
        </button>
        <button
          type="button"
          className={`focus-switch-tab${studyActive ? ' active' : ''}`}
          aria-current={studyActive ? 'page' : undefined}
          onClick={onStudy}
        >
          <Layers size={16} aria-hidden="true" />
          <span>{t('Hafalan', 'Study')}</span>
        </button>
      </nav>

      <div className="workspace-actions">
        {furiganaVisible && onFuriganaChange && (
          <label className="toolbar-furigana">
            <input
              type="checkbox"
              checked={Boolean(furiganaChecked)}
              disabled={Boolean(furiganaLocked || furiganaPending)}
              onChange={(e) => onFuriganaChange(e.target.checked)}
            />
            <span className="toolbar-furigana-switch" aria-hidden="true" />
            <span>Furigana</span>
          </label>
        )}
        {book && onLearningToggle && (
          <button
            type="button"
            className={`learning-toggle${learningOpen ? ' active' : ''}`}
            aria-pressed={learningOpen || undefined}
            onClick={onLearningToggle}
          >
            <Sparkles size={16} aria-hidden="true" />
            <span>{t('Belajar', 'Explain')}</span>
          </button>
        )}
        {onSave && (
          <IconButton
            label={isDark ? t('Mode terang', 'Light mode') : t('Mode gelap', 'Dark mode')}
            onClick={() => onSave({ theme: isDark ? 'light' : 'dark' })}
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </IconButton>
        )}
        <IconButton
          label={t('Pengaturan', 'Settings')}
          active={settingsActive}
          onClick={onSettings}
        >
          <SettingsIcon size={18} />
        </IconButton>
      </div>
    </header>
  );
}

export function ContentsMenu({
  book,
  chapter,
  open,
  onToggle,
  onChapter,
}: {
  book: BookDetail;
  chapter: Chapter;
  open: boolean;
  onToggle: (open: boolean) => void;
  onChapter: (path: string) => void;
}) {
  const { t } = useLanguage();
  return (
    <div className="contents-menu">
      <button
        type="button"
        className="icon-button contents-trigger"
        aria-label={t('Daftar isi', 'Table of contents')}
        aria-expanded={open}
        onClick={() => onToggle(!open)}
      >
        <Menu size={18} />
      </button>
      {open && (
        <div className="toc-popover" role="menu">
          <h3 className="toc-heading">{t('Daftar Bab', 'Chapters')}</h3>
          <ol className="toc">
            {book.chapters.map((ch) => (
              <li key={ch.path}>
                <button
                  type="button"
                  className={ch.path === chapter.path ? 'active' : undefined}
                  onClick={() => onChapter(ch.path)}
                >
                  {ch.title}
                </button>
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}
