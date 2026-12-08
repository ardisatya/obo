import type { ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import { Japanese, LessonText } from './LearnJapanese';

export function SequenceViewport({
  scrollable,
  label,
  children,
}: {
  scrollable?: boolean;
  label?: string;
  children: ReactNode;
}) {
  return (
    <div className={`sequence-viewport${scrollable ? ' is-scrollable' : ''}`} role="region" aria-label={label}>
      {children}
    </div>
  );
}

export function LessonFormationSteps({
  steps,
  singleRow,
}: {
  steps?: Array<{ from: string; to: string; note?: string }>;
  singleRow?: boolean;
}) {
  if (!steps || steps.length === 0) return null;
  return (
    <ol className={`lesson-formation-steps${singleRow ? ' is-single-row' : ''}`}>
      {steps.map((step, i) => (
        <li key={i} className="lesson-formation-step">
          <span className="lesson-formation-from">
            <Japanese text={step.from} />
          </span>
          <ArrowRight size={15} aria-hidden="true" />
          <span className="lesson-formation-to">
            <Japanese text={step.to} />
          </span>
          {step.note && (
            <span className="lesson-formation-note">
              <LessonText text={step.note} />
            </span>
          )}
        </li>
      ))}
    </ol>
  );
}
