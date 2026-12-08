import { useEffect, useState } from 'react';
import { Layers, Plus, RotateCcw } from 'lucide-react';
import type { CourseCardSource, ReviewQueue, ReviewRating, StudyCard, StudyDeck, VocabularySource } from './study-shared';
import { useLanguage } from './language';

type Props = {
  active: boolean;
  onCourse: (source: CourseCardSource) => void;
  onChange: () => void;
  onSource: (source: VocabularySource) => void;
};

export default function Study({ active, onChange }: Props) {
  const { t } = useLanguage();
  const [decks, setDecks] = useState<StudyDeck[]>([]);
  const [selectedDeckId, setSelectedDeckId] = useState<string>('');
  const [cards, setCards] = useState<StudyCard[]>([]);
  const [queue, setQueue] = useState<ReviewQueue | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [reviewing, setReviewing] = useState(false);

  async function refresh() {
    const list = await window.obo.study.decks();
    setDecks(list);
    const targetId = selectedDeckId && list.some((d) => d.id === selectedDeckId) ? selectedDeckId : list[0]?.id ?? '';
    setSelectedDeckId(targetId);
    if (targetId) {
      setCards(await window.obo.study.cards(targetId));
    }
  }

  useEffect(() => {
    if (active) void refresh();
  }, [active]);

  useEffect(() => {
    if (!selectedDeckId) return;
    void window.obo.study.cards(selectedDeckId).then(setCards);
  }, [selectedDeckId]);

  async function startReview(deckId: string) {
    const q = await window.obo.study.queue(deckId);
    setQueue(q);
    setRevealed(false);
    setReviewing(true);
  }

  async function rate(rating: ReviewRating) {
    if (!queue?.item) return;
    const next = await window.obo.study.rate({ token: queue.item.token, rating, durationMs: 2000 });
    setQueue(next);
    setRevealed(false);
    onChange();
    await refresh();
  }

  async function createDeck() {
    const deck = await window.obo.study.createDeck(`${t('Dek', 'Deck')} ${decks.length + 1}`);
    setSelectedDeckId(deck.id);
    await refresh();
  }

  const activeDeck = decks.find((d) => d.id === selectedDeckId);

  return (
    <section className="study-workspace">
      <div className="learn-shell">
        <header className="library-header">
          <div>
            <h1>{t('Hafalan (FSRS)', 'Study Decks (FSRS)')}</h1>
            <p className="intro">
              {t('Kelola kartu kosakata dan kanji yang kamu simpan dari bacaan maupun materi Learn.', 'Review vocabulary and kanji flashcards saved from reading and Learn.')}
            </p>
          </div>
          <button type="button" className="secondary-button" onClick={() => void createDeck()}>
            <Plus size={16} /> {t('Buat Dek', 'New Deck')}
          </button>
        </header>

        {reviewing && queue ? (
          <div className="study-review-card">
            {queue.item ? (
              <>
                <p className="study-review-term" lang="ja">{queue.item.card.term}</p>
                {revealed ? (
                  <>
                    {queue.item.card.reading && <p className="study-review-reading" lang="ja">{queue.item.card.reading}</p>}
                    <p className="study-review-meaning">{queue.item.card.meaning}</p>
                    <div className="popup-actions">
                      {queue.item.previews.map((p) => (
                        <button key={p.rating} type="button" className="secondary-button" onClick={() => void rate(p.rating)}>
                          {p.label} ({p.interval})
                        </button>
                      ))}
                    </div>
                  </>
                ) : (
                  <button type="button" className="primary-button" onClick={() => setRevealed(true)}>
                    {t('Tampilkan Jawaban', 'Show Answer')}
                  </button>
                )}
              </>
            ) : (
              <div className="empty-library">
                <Layers size={32} />
                <h2>{t('Semua kartu jatuh tempo sudah selesai!', 'All due cards reviewed!')}</h2>
                <button type="button" className="secondary-button" onClick={() => setReviewing(false)}>
                  <RotateCcw size={15} /> {t('Kembali ke Dek', 'Back to Decks')}
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="study-decks-grid">
            {decks.map((deck) => (
              <article key={deck.id} className={`study-deck-card${deck.id === selectedDeckId ? ' active' : ''}`}>
                <div onClick={() => setSelectedDeckId(deck.id)}>
                  <h3>{deck.name}</h3>
                  <p>
                    {deck.total} {t('kartu', 'cards')} · {deck.newCount} {t('baru', 'new')} · {deck.dueCount} {t('jatuh tempo', 'due')}
                  </p>
                </div>
                <button
                  type="button"
                  className="primary-button"
                  disabled={deck.newCount + deck.dueCount === 0}
                  onClick={() => void startReview(deck.id)}
                >
                  {t('Mulai Review', 'Start Review')}
                </button>
              </article>
            ))}
          </div>
        )}

        {activeDeck && !reviewing && cards.length > 0 && (
          <div className="study-card-list">
            <h2>{activeDeck.name} ({cards.length})</h2>
            <ul>
              {cards.slice(0, 50).map((c) => (
                <li key={c.id}>
                  <strong lang="ja">{c.term}</strong>
                  {c.reading && <span lang="ja">{c.reading}</span>}
                  <span>{c.meaning}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
