import { useEffect, useState } from 'react';
import { BookmarkPlus, Check, ChevronDown, ChevronUp } from 'lucide-react';
import type { LearnCourseId } from '../learn-shared';
import type { ReadingGlossaryEntry } from '../reading-shared';
import { useLanguage } from '../language';
import { glossaryDeckName, isMatchingGlossaryDeck } from './skill-helpers';

type Props = {
  course: LearnCourseId;
  sourceLabel: string;
  entries: ReadingGlossaryEntry[];
  open: boolean;
  onToggle: () => void;
};

export default function GlossaryPanel({ course, sourceLabel, entries, open, onToggle }: Props) {
  const { language, t } = useLanguage();
  const [deckId, setDeckId] = useState<string | null>(null);
  const [savedTerms, setSavedTerms] = useState<Set<string>>(() => new Set());
  const [savingTerm, setSavingTerm] = useState<string | null>(null);
  const [saveError, setSaveError] = useState('');

  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    void (async () => {
      try {
        const decks = await window.obo.study.decks();
        const existing = decks.find((d) => isMatchingGlossaryDeck(d.name, course));
        if (!existing || cancelled) return;
        setDeckId(existing.id);
        const cards = await window.obo.study.cards(existing.id);
        if (cancelled) return;
        setSavedTerms(new Set(cards.map((c) => c.term.trim())));
      } catch {
        // Ignore silent preload failures; saving will retry on demand
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [open, course]);

  async function saveToFlashcards(entry: ReadingGlossaryEntry) {
    const key = entry.term.trim();
    if (!key || savingTerm === key) return;
    setSavingTerm(key);
    setSaveError('');
    try {
      let targetDeckId = deckId;
      if (!targetDeckId) {
        const decks = await window.obo.study.decks();
        const existing = decks.find((d) => isMatchingGlossaryDeck(d.name, course));
        if (existing) {
          targetDeckId = existing.id;
        } else {
          const created = await window.obo.study.createDeck(glossaryDeckName(course, language));
          targetDeckId = created.id;
        }
        setDeckId(targetDeckId);
      }

      await window.obo.study.saveVocabulary({
        deckId: targetDeckId,
        term: entry.term,
        reading: entry.reading,
        meaning: entry.meaning,
        dictionary: sourceLabel,
      });

      setSavedTerms((prev) => {
        const next = new Set(prev);
        next.add(key);
        return next;
      });
    } catch (err) {
      setSaveError(err instanceof Error ? err.message : String(err));
    } finally {
      setSavingTerm(null);
    }
  }

  if (!entries.length) return null;

  return (
    <div className="skill-aid-card">
      <button type="button" className="skill-aid-toggle" aria-expanded={open} onClick={onToggle}>
        <span>
          {t('Glosarium Kosakata', 'Vocabulary Glossary')} ({entries.length})
        </span>
        {open ? <ChevronUp size={16} aria-hidden="true" /> : <ChevronDown size={16} aria-hidden="true" />}
      </button>
      {open && (
        <div className="skill-aid-body">
          {saveError && (
            <p className="learn-error" role="alert" style={{ margin: 0 }}>
              {saveError}
            </p>
          )}
          <div className="skill-glossary-list">
            {entries.map((g, idx) => {
              const key = g.term.trim();
              const isSaved = savedTerms.has(key);
              const isSaving = savingTerm === key;
              return (
                <div key={`${g.term}-${idx}`} className="skill-glossary-item">
                  <div className="skill-glossary-head">
                    <div className="skill-glossary-word">
                      <span className="skill-glossary-term">{g.term}</span>
                      <span className="skill-glossary-reading">{g.reading}</span>
                    </div>
                    <button
                      type="button"
                      className={`skill-glossary-save-btn${isSaved ? ' is-saved' : ''}`}
                      disabled={isSaved || isSaving}
                      onClick={() => void saveToFlashcards(g)}
                      aria-label={
                        isSaved
                          ? t(`${g.term} sudah tersimpan di Hafalan`, `${g.term} saved to Flashcards`)
                          : t(`Simpan ${g.term} ke Hafalan`, `Save ${g.term} to Flashcards`)
                      }
                    >
                      {isSaved ? (
                        <>
                          <Check size={12} aria-hidden="true" />
                          {t('Tersimpan', 'Saved')}
                        </>
                      ) : (
                        <>
                          <BookmarkPlus size={12} aria-hidden="true" />
                          {isSaving ? t('Menyimpan…', 'Saving…') : t('+ Hafalan', '+ Flashcards')}
                        </>
                      )}
                    </button>
                  </div>
                  <span className="skill-glossary-meaning">{g.meaning}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
