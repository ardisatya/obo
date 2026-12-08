export type PitchMora = {
  text: string;
  high: boolean;
  drop: boolean;
};

export type PitchContour = {
  morae: PitchMora[];
  odaka: boolean;
};

const SMALL_KANA = new Set(['ゃ', 'ゅ', 'ょ', 'ぁ', 'ぃ', 'ぅ', 'ぇ', 'ぉ', 'ゎ', 'ャ', 'ュ', 'ョ', 'ァ', 'ィ', 'ゥ', 'ェ', 'ォ', 'ヮ']);

export function splitMorae(reading: string): string[] {
  const clean = reading.replace(/[↓・\s]/g, '');
  const chars = [...clean];
  const out: string[] = [];
  for (const ch of chars) {
    if (SMALL_KANA.has(ch) && out.length > 0) {
      out[out.length - 1] += ch;
    } else {
      out.push(ch);
    }
  }
  return out;
}

export function computePitchMorae(
  reading: string,
  pitch?: { pattern?: string; downstep?: number | null; label?: string }
): PitchContour {
  const moraeText = splitMorae(reading);
  const n = moraeText.length;
  const downstep = pitch?.downstep ?? null;

  if (downstep === null || downstep === undefined || n === 0) {
    return {
      morae: moraeText.map((text) => ({ text, high: false, drop: false })),
      odaka: false,
    };
  }

  const morae: PitchMora[] = moraeText.map((text, idx) => {
    const pos = idx + 1;
    let high = false;
    if (downstep === 0) {
      high = pos >= 2;
    } else if (downstep === 1) {
      high = pos === 1;
    } else {
      high = pos >= 2 && pos <= downstep;
    }
    const drop = downstep > 0 && pos === downstep;
    return { text, high, drop };
  });

  return {
    morae,
    odaka: downstep === n && n > 0,
  };
}

export default function PitchReading({
  reading,
  pitch,
}: {
  reading: string;
  pitch?: { pattern?: string; downstep?: number | null; label?: string };
}) {
  const contour = computePitchMorae(reading, pitch);
  return (
    <span className="pitch-reading" title={pitch?.label ?? pitch?.pattern}>
      {contour.morae.map((m, idx) => (
        <span
          key={idx}
          className={`pitch-mora${m.high ? ' is-high' : ''}${m.drop ? ' is-drop' : ''}`}
        >
          {m.text}
        </span>
      ))}
      {contour.odaka && <span className="pitch-particle-drop" aria-hidden="true">・</span>}
      {pitch?.downstep !== undefined && pitch?.downstep !== null && (
        <sup className="pitch-downstep">[{pitch.downstep}]</sup>
      )}
    </span>
  );
}
