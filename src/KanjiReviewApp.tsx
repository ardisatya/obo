import { useEffect, useState } from 'react';
import { ArrowRight, BookmarkCheck, BookOpen, Languages, Moon, PenTool, Sun } from 'lucide-react';
import { LanguageProvider, useLanguage } from './language';
import { LearnScriptContext } from './LearnJapanese';
import type { LearnScriptMode } from './learn-shared';
import type { ItemTrack } from './lexicon-shared';
import Lexicon from './Lexicon';

type Tab = 'kanji' | 'vocabulary' | 'flashcards';
type SavedCard = {
  id: string;
  track: ItemTrack;
  unitId: string;
  term: string;
  reading: string;
  meaning: string;
  deckName: string;
};

function KanjiReviewShell() {
  const { language, setLanguage, t } = useLanguage();
  const [tab, setTab] = useState<Tab>('kanji');
  const [script, setScript] = useState<LearnScriptMode>('furigana');
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [kanjiJump, setKanjiJump] = useState<{ unitId: string; itemId?: string; nonce: number } | undefined>();
  const [vocabJump, setVocabJump] = useState<{ unitId: string; itemId?: string; nonce: number } | undefined>();
  const [flashcards, setFlashcards] = useState<SavedCard[]>([]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  async function refreshFlashcards() {
    try {
      const list = await window.obo.lexicon.flashcards();
      setFlashcards(list);
    } catch {
      // Ignore initial load error
    }
  }

  useEffect(() => {
    void refreshFlashcards();
  }, [tab]);

  async function openVocabularyById(vocabId: string) {
    try {
      // Find its unit via catalog/search or item ID lookup
      const catalog = await window.obo.lexicon.catalog('vocabulary', 'jlpt-n5');
      for (const u of catalog.units) {
        const detail = await window.obo.lexicon.unit('vocabulary', u.id, 'jlpt-n5');
        if (detail.items.some(i => i.id === vocabId)) {
          setVocabJump({ unitId: u.id, itemId: vocabId, nonce: Date.now() });
          setTab('vocabulary');
          return;
        }
      }
    } catch {
      // Ignore jump errors
    }
  }

  async function openKanjiById(kanjiId: string) {
    try {
      const catalog = await window.obo.lexicon.catalog('kanji', 'jlpt-n5');
      for (const u of catalog.units) {
        const detail = await window.obo.lexicon.unit('kanji', u.id, 'jlpt-n5');
        if (detail.items.some(i => i.id === kanjiId)) {
          setKanjiJump({ unitId: u.id, itemId: kanjiId, nonce: Date.now() });
          setTab('kanji');
          return;
        }
      }
    } catch {
      // Ignore jump errors
    }
  }

  return (
    <LearnScriptContext.Provider value={script}>
      <div className="obo-app-shell">
        <div className="obo-topbar-wrap">
          <header className="obo-topbar">
            <button
              type="button"
              className="obo-brand"
              onClick={() => setTab('kanji')}
              aria-label="Obo Kanji Studio"
            >
              <span className="obo-brand-mark" aria-hidden="true">
                漢
              </span>
              <span>Obo</span>
            </button>

            <nav className="obo-nav" aria-label={t('Navigasi utama', 'Main navigation')}>
              <button
                type="button"
                aria-current={tab === 'kanji' ? 'page' : undefined}
                onClick={() => setTab('kanji')}
              >
                <PenTool size={15} aria-hidden="true" />
                <span>Kanji</span>
              </button>
              <button
                type="button"
                aria-current={tab === 'vocabulary' ? 'page' : undefined}
                onClick={() => setTab('vocabulary')}
              >
                <BookOpen size={15} aria-hidden="true" />
                <span>{t('Kosakata', 'Vocabulary')}</span>
              </button>
              <button
                type="button"
                aria-current={tab === 'flashcards' ? 'page' : undefined}
                onClick={() => {
                  setTab('flashcards');
                  void refreshFlashcards();
                }}
              >
                <BookmarkCheck size={15} aria-hidden="true" />
                <span>{t('Hafalan', 'Flashcards')}</span>
                {flashcards.length > 0 && <span className="obo-nav-count">{flashcards.length}</span>}
              </button>
            </nav>

            <div className="obo-toolbar-controls">
              <button
                type="button"
                className="obo-chip-toggle"
                aria-pressed={script === 'furigana'}
                onClick={() => setScript(s => (s === 'furigana' ? 'kanji' : 'furigana'))}
                title={t('Tampilkan atau sembunyikan furigana', 'Toggle furigana readings')}
              >
                <span>{t('Furigana', 'Furigana')}</span>
              </button>

              <button
                type="button"
                className="obo-chip-toggle"
                onClick={() => setLanguage(language === 'id' ? 'en' : 'id')}
                aria-label={t('Ganti bahasa antarmuka', 'Switch UI language')}
              >
                <Languages size={14} aria-hidden="true" />
                <span>{language.toUpperCase()}</span>
              </button>

              <button
                type="button"
                className="obo-chip-toggle"
                onClick={() => setTheme(th => (th === 'light' ? 'dark' : 'light'))}
                aria-label={t('Ganti tema terang atau gelap', 'Toggle light or dark theme')}
              >
                {theme === 'light' ? <Moon size={14} aria-hidden="true" /> : <Sun size={14} aria-hidden="true" />}
              </button>
            </div>
          </header>
        </div>

        <main className="obo-main">
          <div hidden={tab !== 'kanji'}>
            <Lexicon
              course="jlpt-n5"
              track="kanji"
              active={tab === 'kanji'}
              jump={kanjiJump}
              onOpenVocabulary={id => void openVocabularyById(id)}
            />
          </div>

          <div hidden={tab !== 'vocabulary'}>
            <Lexicon
              course="jlpt-n5"
              track="vocabulary"
              active={tab === 'vocabulary'}
              jump={vocabJump}
              onOpenKanji={id => void openKanjiById(id)}
            />
          </div>

          {tab === 'flashcards' && (
            <section className="learn-page">
              <div className="learn-shell obo-flashcards-view">
                <header className="obo-flashcards-head">
                  <div>
                    <h1>{t('Dek Hafalan (SRS)', 'Flashcards Deck (SRS)')}</h1>
                    <p>
                      {t(
                        `${flashcards.length} kartu tersimpan dari materi, mini-review, dan latih tulis aktif.`,
                        `${flashcards.length} cards saved from lessons, mini-review, and write drill.`,
                      )}
                    </p>
                  </div>
                  <button type="button" className="secondary-button" onClick={() => setTab('kanji')}>
                    {t('Kembali ke Kanji', 'Back to Kanji')}
                    <ArrowRight size={15} />
                  </button>
                </header>

                {flashcards.length === 0 ? (
                  <div className="kanji-drill-empty">
                    <p>
                      {t(
                        'Belum ada kartu tersimpan. Klik “Tambah ke Hafalan” di halaman kanji atau ringkasan Latih Tulis untuk menyimpan kanji yang ingin diulang.',
                        'No cards saved yet. Click “Add to Flashcards” from a kanji lesson or Write Drill recap to add cards.',
                      )}
                    </p>
                  </div>
                ) : (
                  <div className="obo-flashcards-grid">
                    {flashcards.map(card => (
                      <button
                        key={card.id}
                        type="button"
                        className="obo-flashcard-item"
                        onClick={() => {
                          if (card.track === 'kanji') {
                            setKanjiJump({ unitId: card.unitId, itemId: card.id, nonce: Date.now() });
                            setTab('kanji');
                          } else {
                            setVocabJump({ unitId: card.unitId, itemId: card.id, nonce: Date.now() });
                            setTab('vocabulary');
                          }
                        }}
                      >
                        <span className="obo-flashcard-glyph" lang="ja">
                          {card.term}
                        </span>
                        <span className="obo-flashcard-copy">
                          <strong>{card.meaning}</strong>
                          <small>
                            Unit {card.unitId.slice(1)} · {card.deckName}
                          </small>
                        </span>
                        <ArrowRight size={15} aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </section>
          )}
        </main>
      </div>
    </LearnScriptContext.Provider>
  );
}

export default function KanjiReviewApp() {
  return (
    <LanguageProvider initial="id">
      <KanjiReviewShell />
    </LanguageProvider>
  );
}
