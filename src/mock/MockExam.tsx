import { useEffect, useState } from 'react';
import { ClipboardCheck } from 'lucide-react';
import type { LearnCourseId } from '../learn-shared';
import type { MockCatalog, MockHistoryItem } from '../mock-shared';
import { useLanguage } from '../language';

type Props = {
  course: LearnCourseId;
  active: boolean;
  initialCatalog?: MockCatalog | null;
  initialHistory?: MockHistoryItem[];
  onOpenGrammar: (objectiveId: string) => void;
  onOpenSettings: () => void;
  onExamLockChange?: (locked: boolean) => void;
};

export default function MockExam({ course, active, initialCatalog }: Props) {
  const { t } = useLanguage();
  const [catalog, setCatalog] = useState<MockCatalog | null>(initialCatalog ?? null);

  useEffect(() => {
    setCatalog(initialCatalog ?? null);
  }, [course, initialCatalog]);

  useEffect(() => {
    if (!active || catalog) return;
    void window.obo.mock.catalog(course).then(setCatalog).catch(() => {});
  }, [active, course, catalog]);

  const exams = catalog?.exams ?? [];

  return (
    <section className="learn-page">
      <div className="learn-shell">
        <header className="curriculum-heading">
          <div>
            <h1>{t('Simulasi Ujian JLPT', 'JLPT Mock Test')}</h1>
            <p>{t(`${exams.length} paket simulasi tersedia.`, `${exams.length} mock exam packages available.`)}</p>
          </div>
        </header>
        <div className="reading-catalog-grid">
          {exams.map((exam) => (
            <div key={exam.id} className="reading-passage-card">
              <ClipboardCheck size={18} aria-hidden="true" />
              <div>
                <strong>{exam.title}</strong>
                <span>
                  {exam.sections.length} {t('bagian', 'sections')}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
