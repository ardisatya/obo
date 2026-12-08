import { useEffect, useState } from 'react';
import { LoaderCircle, Sparkles, X } from 'lucide-react';
import type { GrammarExplanation, LearnCourseId } from './learn-shared';
import { useLanguage } from './language';

type Props = {
  id: string;
  headingId: string;
  courseId: LearnCourseId;
  objectiveId: string;
  docked?: boolean;
  configured?: boolean;
  onClose: () => void;
  onOpenSettings: () => void;
};

export default function GrammarExplanationPanel({
  id,
  headingId,
  courseId,
  objectiveId,
  docked,
  configured,
  onClose,
  onOpenSettings,
}: Props) {
  const { t } = useLanguage();
  const [data, setData] = useState<GrammarExplanation | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let alive = true;
    window.obo.learn
      .grammarExplanation({ courseId, objectiveId })
      .then((res) => {
        if (alive) setData(res);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [courseId, objectiveId]);

  async function generate() {
    setLoading(true);
    setError('');
    try {
      const res = await window.obo.learn.generateGrammarExplanation({
        courseId,
        objectiveId,
        requestId: crypto.randomUUID(),
      });
      setData(res);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <aside id={id} className={`grammar-ai-panel${docked ? ' is-docked' : ''}`} aria-labelledby={headingId}>
      <header className="grammar-ai-panel-head">
        <h2 id={headingId}>
          <Sparkles size={16} aria-hidden="true" /> {t('Penjelasan AI', 'AI Explanation')}
        </h2>
        <button type="button" className="icon-button" aria-label={t('Tutup', 'Close')} onClick={onClose}>
          <X size={18} />
        </button>
      </header>
      <div className="grammar-ai-panel-body">
        {loading ? (
          <p className="grammar-ai-status">
            <LoaderCircle size={18} className="spin" /> {t('Menyusun penjelasan…', 'Generating explanation…')}
          </p>
        ) : error ? (
          <div className="grammar-ai-error" role="alert">
            <p>{error}</p>
            <button type="button" className="secondary-button" onClick={onOpenSettings}>
              {t('Buka Pengaturan', 'Open Settings')}
            </button>
          </div>
        ) : data ? (
          <div className="grammar-ai-content">
            {data.content.usage && <p>{data.content.usage}</p>}
            {data.content.examples?.length > 0 && (
              <ul>
                {data.content.examples.map((ex, i) => (
                  <li key={i}>
                    <div lang="ja">{ex.ja}</div>
                    <div>{ex.translation}</div>
                    {ex.note && <small>{ex.note}</small>}
                  </li>
                ))}
              </ul>
            )}
            {data.content.correction && (
              <div className="grammar-ai-correction">
                <p lang="ja">× {data.content.correction.before}</p>
                <p lang="ja">○ {data.content.correction.after}</p>
                <p>{data.content.correction.reason}</p>
              </div>
            )}
          </div>
        ) : (
          <div className="grammar-ai-empty">
            <p>
              {configured
                ? t('Minta penjelasan tambahan AI untuk pola ini kapan saja.', 'Request an on-demand AI explanation for this pattern.')
                : t('Konfigurasikan kunci OpenRouter di file .env untuk menggunakan Penjelasan AI.', 'Configure OPENROUTER_API_KEY in .env to use AI Explanations.')}
            </p>
            <div className="grammar-ai-actions">
              {configured ? (
                <button type="button" className="primary-button" onClick={() => void generate()}>
                  <Sparkles size={15} /> {t('Buat Penjelasan AI', 'Generate AI Explanation')}
                </button>
              ) : (
                <button type="button" className="secondary-button" onClick={onOpenSettings}>
                  {t('Buka Pengaturan', 'Open Settings')}
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
