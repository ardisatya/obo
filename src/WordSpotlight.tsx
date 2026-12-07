import type { Ref } from 'react';
import { ArrowLeft, ArrowRight, BookmarkCheck, Plus } from 'lucide-react';
import type { LearnCourseId } from './learn-shared';
import type { ItemProgress, LexiconItem } from './lexicon-shared';
import { useLanguage } from './language';
import { Japanese, LessonText } from './LearnJapanese';
import LexiconAudioButton from './LexiconAudioButton';
import type { SlideDirection } from './motion';

export default function WordSpotlight({
  course,
  item,
  unitTitle,
  busy,
  headingRef,
  onBack,
  onImport,
  onOpenKanji,
}: {
  course: LearnCourseId;
  item: LexiconItem;
  direction?: SlideDirection;
  unitTitle: string;
  progress: ItemProgress;
  reading: boolean;
  busy: boolean;
  headingRef: Ref<HTMLHeadingElement>;
  session?: { title: string; items: LexiconItem[] };
  onBack: () => void;
  onReading: () => void;
  onImport: () => void;
  onWord: (id: string, keyboard?: boolean) => void;
  onOpenItem: (id: string) => void;
  onOpenKanji?: (kanjiId: string) => void;
  onSessionPractice: () => void;
}) {
  const { t } = useLanguage();
  return (
    <article className="kanji-workspace word-spotlight-card">
      <header className="kanji-workspace-header">
        <button type="button" className="text-button" disabled={busy} onClick={onBack}>
          <ArrowLeft size={16} />
          {t('Kembali', 'Back')}
        </button>
        <p>
          {t('Kosakata', 'Vocabulary')} · Unit {item.unitId.slice(1)} · {unitTitle}
        </p>
        <div className="kanji-header-actions">
          {item.inFlashcards && (
            <span className="spotlight-saved-chip">
              <BookmarkCheck size={14} aria-hidden="true" />
              {t('Di Hafalan', 'In Flashcards')}
            </span>
          )}
          <button type="button" className="secondary-button" disabled={busy} onClick={onImport}>
            <Plus size={16} />
            {t('Tambah ke Hafalan', 'Add to Flashcards')}
          </button>
        </div>
      </header>

      <div className="word-spotlight-body">
        <div className="word-spotlight-hero">
          <div className="kanji-example-word-row">
            <h1 ref={headingRef} tabIndex={-1} className="word-spotlight-term" lang="ja">
              <Japanese text={item.term} reading={item.reading} />
            </h1>
            <LexiconAudioButton
              courseId={course}
              itemId={item.id}
              slotId="vocab-term"
              text={item.reading || item.term}
              role="narrator"
              label={t(`Dengarkan ${item.term}`, `Listen to ${item.term}`)}
            />
          </div>
          {item.reading && item.reading !== item.term && (
            <p className="word-spotlight-reading" lang="ja">
              {item.reading}
            </p>
          )}
          <p className="word-spotlight-meaning">{item.meaning}</p>
        </div>

        {item.usage && (
          <section className="kanji-usage">
            <h2>{t('Penggunaan', 'Usage')}</h2>
            <p>
              <LessonText text={item.usage} />
            </p>
          </section>
        )}

        {item.examples.length > 0 && (
          <div className="kanji-examples">
            {item.examples.map((ex, idx) => (
              <section key={idx} className="kanji-example">
                <div className="kanji-example-context" style={{ gridColumn: '1 / -1' }}>
                  <div className="kanji-example-ja-row">
                    <p className="kanji-example-ja">
                      <Japanese text={ex.ja} />
                    </p>
                    <LexiconAudioButton
                      courseId={course}
                      itemId={item.id}
                      slotId={`vocab-ex-${idx}`}
                      text={ex.ja}
                      role="female"
                      label={t(`Dengarkan contoh ${idx + 1}`, `Listen to example ${idx + 1}`)}
                    />
                  </div>
                  {ex.translation && <p className="kanji-example-translation">{ex.translation}</p>}
                </div>
              </section>
            ))}
          </div>
        )}

        {item.guide?.kanjiLinks && item.guide.kanjiLinks.length > 0 && onOpenKanji && (
          <div className="kanji-more-vocab">
            <p className="kanji-more-vocab-label">{t('Kanji dalam kata ini', 'Kanji in this word')}</p>
            <div className="kanji-peer-chips">
              {item.guide.kanjiLinks.map(k =>
                k.kanjiId ? (
                  <button
                    key={k.kanjiId}
                    type="button"
                    className="kanji-peer-chip"
                    onClick={() => onOpenKanji(k.kanjiId!)}
                  >
                    <span className="kanji-peer-glyph" lang="ja">
                      {k.character}
                    </span>
                    <span className="kanji-peer-meaning">{k.meaning}</span>
                    <ArrowRight size={12} aria-hidden="true" />
                  </button>
                ) : null,
              )}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
