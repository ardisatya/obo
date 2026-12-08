import { useEffect, useState } from 'react';
import { Headphones } from 'lucide-react';
import type { LearnCourseId } from '../learn-shared';
import type { ListeningCatalog } from '../listening-shared';
import { useLanguage } from '../language';

type Props = {
  course: LearnCourseId;
  active: boolean;
  initialCatalog?: ListeningCatalog | null;
  onOpenGrammar: (objectiveId: string) => void;
  onOpenSettings: () => void;
  onExamLockChange?: (locked: boolean) => void;
};

export default function Listening({ course, active, initialCatalog }: Props) {
  const { t } = useLanguage();
  const [catalog, setCatalog] = useState<ListeningCatalog | null>(initialCatalog ?? null);

  useEffect(() => {
    setCatalog(initialCatalog ?? null);
  }, [course, initialCatalog]);

  useEffect(() => {
    if (!active || catalog) return;
    void window.obo.listening.catalog(course).then(setCatalog).catch(() => {});
  }, [active, course, catalog]);

  const sets = (catalog as any)?.sets ?? [];

  return (
    <section className="learn-page">
      <div className="learn-shell">
        <header className="curriculum-heading">
          <div>
            <h1>{t('Latihan Mendengarkan', 'Listening Practice')}</h1>
            <p>{t(`${sets.length} sesi mendengarkan tersedia.`, `${sets.length} listening sets available.`)}</p>
          </div>
        </header>
        <div className="reading-catalog-grid">
          {sets.map((s: any) => (
            <div key={s.id} className="reading-passage-card">
              <Headphones size={18} aria-hidden="true" />
              <div>
                <strong>{s.title}</strong>
                <span>
                  {s.questionCount ?? 0} {t('soal', 'questions')}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
