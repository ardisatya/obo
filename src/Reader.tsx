import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { BookDetail, Chapter, Locator, Preferences, TextRange } from './shared';
import type { SavedVocabularyMark } from './study-shared';
import { useLanguage } from './language';

export type TextAction = {
  range: TextRange;
  x: number;
  y: number;
  word?: string;
  context?: string;
};

type Props = {
  book: BookDetail;
  chapter: Chapter;
  direction?: 'next' | 'prev' | 'none';
  preferences: Preferences;
  marks?: SavedVocabularyMark[];
  target?: Locator;
  onAction: (action: TextAction | null) => void;
  onChapter: (path: string, locator?: Locator) => void;
  onError: (err: unknown) => void;
};

export default function Reader({ book, chapter, preferences, onAction, onChapter }: Props) {
  const { t } = useLanguage();
  const idx = book.chapters.findIndex((c) => c.path === chapter.path);
  const prev = idx > 0 ? book.chapters[idx - 1] : null;
  const next = idx >= 0 && idx < book.chapters.length - 1 ? book.chapters[idx + 1] : null;

  function handleMouseUp() {
    const sel = window.getSelection();
    const text = sel?.toString().trim() ?? '';
    if (!text) {
      onAction(null);
      return;
    }
    const rect = sel?.rangeCount ? sel.getRangeAt(0).getBoundingClientRect() : { left: 240, bottom: 200 };
    const loc: Locator = { chapter: chapter.path, block: 'p-0', offset: 0, quote: text.slice(0, 120) };
    onAction({
      range: { start: loc, end: loc, text },
      x: rect.left,
      y: rect.bottom + 8,
      word: text.slice(0, 40),
      context: text.slice(0, 200),
    });
  }

  return (
    <div className="reader-shell">
      <div
        className="reader-content"
        lang="ja"
        style={{
          fontSize: `${preferences.fontSize}px`,
          lineHeight: preferences.lineHeight,
          maxWidth: `${preferences.width}em`,
          margin: '0 auto',
          fontFamily: 'var(--font-japanese)',
        }}
        onMouseUp={handleMouseUp}
        dangerouslySetInnerHTML={{ __html: chapter.html }}
      />
      <footer className="reader-footer">
        <button type="button" className="secondary-button chapter-pager" disabled={!prev} onClick={() => prev && onChapter(prev.path)}>
          <ChevronLeft size={16} /> {t('Bab sebelumnya', 'Previous chapter')}
        </button>
        <span className="chapter-indicator">
          {idx >= 0 ? idx + 1 : 1} / {book.chapters.length}
        </span>
        <button type="button" className="secondary-button chapter-pager" disabled={!next} onClick={() => next && onChapter(next.path)}>
          {t('Bab berikutnya', 'Next chapter')} <ChevronRight size={16} />
        </button>
      </footer>
    </div>
  );
}
