import { useEffect, useState } from 'react';
import { ArrowLeft, BookOpen } from 'lucide-react';
import type { LearnCourseId } from '../learn-shared';
import type { ReadingCatalog, ReadingSession } from '../reading-shared';
import { useLanguage } from '../language';

type Props = {
  course: LearnCourseId;
  active: boolean;
  initialCatalog?: ReadingCatalog | null;
  onOpenGrammar: (objectiveId: string) => void;
  onExamLockChange?: (locked: boolean) => void;
};

export default function Reading({ course, active, initialCatalog, onExamLockChange }: Props) {
  const { t } = useLanguage();
  const [catalog, setCatalog] = useState<ReadingCatalog | null>(initialCatalog ?? null);
  const [session, setSession] = useState<ReadingSession | null>(null);

  useEffect(() => {
    setCatalog(initialCatalog ?? null);
    setSession(null);
  }, [course, initialCatalog]);

  useEffect(() => {
    if (!active || catalog) return;
    void window.obo.reading.catalog(course).then(setCatalog).catch(() => {});
  }, [active, course, catalog]);

  useEffect(() => {
    onExamLockChange?.(session?.mode === 'exam' && !session.submitted);
  }, [session, onExamLockChange]);

  async function openPassage(passageId: string) {
    const s = await window.obo.reading.start(course, passageId, 'practice', true);
    setSession(s);
  }

  async function choose(questionId: string, optionId: 'a' | 'b' | 'c' | 'd') {
    if (!session) return;
    const next = await window.obo.reading.answer({ sessionId: session.id, questionId, optionId });
    setSession({ ...next });
  }

  async function submit() {
    if (!session) return;
    const next = await window.obo.reading.submitExam({ sessionId: session.id });
    setSession({ ...next });
  }

  if (session) {
    return (
      <section className="learn-page">
        <div className="learn-shell">
          <button type="button" className="text-button" onClick={() => setSession(null)}>
            <ArrowLeft size={15} /> {t('Semua bacaan', 'All passages')}
          </button>
          <h1>{session.title}</h1>
          <article className="reading-body-card" lang="ja">
            <p>{session.body}</p>
          </article>
          <div className="reading-questions">
            {session.questions.map((q, idx) => (
              <div key={q.id} className="reading-question-card">
                <p>
                  <strong>{idx + 1}.</strong> {q.prompt}
                </p>
                <div className="practice-options">
                  {q.options.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      className={`practice-option${q.selectedOptionId === opt.id ? ' is-selected' : ''}${session.submitted && q.correctOptionId === opt.id ? ' is-correct' : ''}`}
                      disabled={session.submitted}
                      onClick={() => void choose(q.id, opt.id)}
                    >
                      <span className="practice-option-letter">{opt.id.toUpperCase()}</span>
                      <span lang="ja">{opt.text}</span>
                    </button>
                  ))}
                </div>
                {session.submitted && q.explanation && <p className="intro">{q.explanation}</p>}
              </div>
            ))}
          </div>
          {!session.submitted ? (
            <button type="button" className="primary-button" onClick={() => void submit()}>
              {t('Periksa Jawaban', 'Check Answers')}
            </button>
          ) : (
            session.score && (
              <p className="intro">
                {t('Skor:', 'Score:')} {session.score.correct} / {session.score.total}
              </p>
            )
          )}
        </div>
      </section>
    );
  }

  return (
    <section className="learn-page">
      <div className="learn-shell">
        <header className="curriculum-heading">
          <div>
            <h1>{t('Latihan Membaca', 'Reading Practice')}</h1>
            <p>{t(`${catalog?.passages.length ?? 0} wacana tersedia.`, `${catalog?.passages.length ?? 0} passages available.`)}</p>
          </div>
        </header>
        <div className="reading-catalog-grid">
          {(catalog?.passages ?? []).map((p) => (
            <button key={p.id} type="button" className="reading-passage-card" onClick={() => void openPassage(p.id)}>
              <BookOpen size={18} aria-hidden="true" />
              <div>
                <strong>{p.title}</strong>
                <span>
                  {p.questionCount} {t('soal', 'questions')}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
