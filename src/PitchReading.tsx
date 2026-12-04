import type { VocabGuide } from './lexicon-shared';
import { useLanguage } from './language';
import './pitch-reading.css';

const SMALL_COMBINE = /^[ゃゅょぁぃぅぇぉゎャュョァィゥェォヮ]$/u;

export function splitMorae(text: string): string[] {
  const chars = [...text];
  const morae: string[] = [];
  for (const ch of chars) {
    if (SMALL_COMBINE.test(ch) && morae.length > 0) {
      morae[morae.length - 1] += ch;
    } else {
      morae.push(ch);
    }
  }
  return morae;
}

export type PitchMora = {
  text: string;
  high: boolean;
  drop: boolean;
  rise: boolean;
};

export function computePitchMorae(reading: string, pitch?: VocabGuide['pitch']): {
  morae: PitchMora[];
  downstep: number | null;
  odaka: boolean;
} {
  const raw = splitMorae(reading);
  if (!pitch || raw.length === 0) {
    return { morae: raw.map(text => ({ text, high: false, drop: false, rise: false })), downstep: null, odaka: false };
  }
  let downstep = pitch.downstep;
  if (downstep === null && pitch.pattern?.includes('↓')) {
    const beforeDrop = pitch.pattern.split('↓')[0];
    downstep = splitMorae(beforeDrop).length;
  }
  if (downstep === null || downstep < 0) {
    return { morae: raw.map(text => ({ text, high: false, drop: false, rise: false })), downstep: null, odaka: false };
  }

  const n = raw.length;
  const odaka = downstep > 0 && downstep >= n;
  const morae: PitchMora[] = raw.map((text, index) => {
    let high = false;
    let drop = false;
    if (downstep === 0) {
      high = index > 0;
    } else if (downstep === 1) {
      high = index === 0;
      drop = index === 0;
    } else {
      high = index > 0 && index < downstep;
      drop = index === Math.min(downstep, n) - 1;
    }
    const rise = index === 1 && high;
    return { text, high, drop, rise };
  });

  return { morae, downstep, odaka };
}

export default function PitchReading({
  reading,
  pitch,
  className,
}: {
  reading: string;
  pitch?: VocabGuide['pitch'];
  className?: string;
}) {
  const { t } = useLanguage();
  const { morae, downstep, odaka } = computePitchMorae(reading, pitch);

  if (downstep === null) {
    return <>{reading}</>;
  }

  const description =
    downstep === 0
      ? t('Aksen nada: naik lalu datar stabil', 'Pitch accent: rises and stays flat')
      : downstep === 1
        ? t('Aksen nada: tinggi di awal, lalu turun', 'Pitch accent: starts high, then drops')
        : odaka
          ? t('Aksen nada: naik hingga akhir kata, turun di partikel', 'Pitch accent: rises to the end, drops on particle')
          : t(
              `Aksen nada: naik, lalu turun setelah suku kata ke-${downstep}`,
              `Pitch accent: rises, then drops after mora ${downstep}`
            );

  return (
    <span className={`pitch-reading${className ? ` ${className}` : ''}`} data-downstep={downstep} title={description}>
      {morae.map((m, index) => (
        <span
          key={index}
          className={`pitch-mora${m.high ? ' is-high' : ' is-low'}${m.drop ? ' is-drop' : ''}${m.rise ? ' is-rise' : ''}`}
        >
          {m.text}
        </span>
      ))}
      {odaka && <span className="pitch-odaka-dot" aria-hidden="true" />}
    </span>
  );
}
