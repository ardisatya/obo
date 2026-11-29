import { useEffect, useState } from 'react';
import oboEmblem from '../assets/branding/page-loop-sizes/256.png';
import { useLanguage } from './language';
import { prefersReducedMotion } from './motion';
import './launch-curtain.css';

type Phase = 'visible' | 'leaving' | 'done';

const MIN_VISIBLE_MS = 560;
const LEAVE_DURATION_MS = 380;

export default function LaunchCurtain({ ready }: { ready: boolean }) {
  const { t } = useLanguage();
  const [phase, setPhase] = useState<Phase>(() => (prefersReducedMotion() ? 'done' : 'visible'));
  const [minElapsed, setMinElapsed] = useState(() => prefersReducedMotion());

  useEffect(() => {
    if (phase !== 'visible') return;
    const timer = setTimeout(() => setMinElapsed(true), MIN_VISIBLE_MS);
    return () => clearTimeout(timer);
  }, [phase]);

  useEffect(() => {
    if (phase === 'visible' && ready && minElapsed) {
      setPhase('leaving');
    }
  }, [phase, ready, minElapsed]);

  useEffect(() => {
    if (phase !== 'leaving') return;
    const timer = setTimeout(() => setPhase('done'), LEAVE_DURATION_MS);
    return () => clearTimeout(timer);
  }, [phase]);

  if (phase === 'done') return null;

  return (
    <div className={`launch-curtain${phase === 'leaving' ? ' is-leaving' : ''}`} aria-hidden="true">
      <div className="launch-curtain-glass" />
      <div className="launch-curtain-stage">
        <div className="launch-emblem-halo">
          <img className="launch-emblem" src={oboEmblem} alt="" width={88} height={88} />
        </div>
        <div className="launch-wordmark">obo</div>
        <div className="launch-tagline-ja" lang="ja">日本語を、静かに深く。</div>
        <p className="launch-tagline-sub">{t('Ruang tenang untuk membaca dan belajar bahasa Jepang', 'A quiet space to read and learn Japanese')}</p>
        <div className="launch-hairline">
          <div className={`launch-hairline-fill${ready ? ' is-ready' : ''}`} />
        </div>
      </div>
    </div>
  );
}
