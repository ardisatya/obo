import type { ReactNode } from 'react';
import {
  isKnownOptionVisualId,
  isKnownSituationIllustrationId,
  ListeningOptionVisual,
  ListeningSituationIllustration,
} from '../listening/listening-visuals';

function renderClock(hhmm: string): ReactNode {
  const h = Number(hhmm.slice(0, 2));
  const m = Number(hhmm.slice(2, 4));
  const hourAngle = ((h % 12) + m / 60) * 30 - 90;
  const minAngle = m * 6 - 90;
  const rad = (deg: number) => (deg * Math.PI) / 180;
  const hx = 46 + Math.cos(rad(hourAngle)) * 12;
  const hy = 38 + Math.sin(rad(hourAngle)) * 12;
  const mx = 46 + Math.cos(rad(minAngle)) * 18;
  const my = 38 + Math.sin(rad(minAngle)) * 18;
  const label = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
  return (
    <>
      <circle cx="46" cy="38" r="24" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.7" />
      <circle cx="46" cy="18" r="1.2" fill="var(--muted)" />
      <circle cx="66" cy="38" r="1.2" fill="var(--muted)" />
      <circle cx="46" cy="58" r="1.2" fill="var(--muted)" />
      <circle cx="26" cy="38" r="1.2" fill="var(--muted)" />
      <line x1="46" y1="38" x2={hx} y2={hy} stroke="var(--ink)" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="46" y1="38" x2={mx} y2={my} stroke="var(--mint-ink)" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="46" cy="38" r="2.5" fill="var(--ink)" />
      <rect x="76" y="25" width="38" height="26" rx="6" fill="var(--sky)" stroke="var(--ink)" strokeWidth="1.5" />
      <text x="95" y="42" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ink)">
        {label}
      </text>
    </>
  );
}

function renderMiniItem(kind: string, cx: number, cy: number): ReactNode {
  switch (kind) {
    case 'shoes':
      return (
        <g transform={`translate(${cx - 18},${cy - 12})`}>
          <path d="M4 18h28c2 0 3-2 2-4l-6-4-6-6-7 4-9 2c-2 1-3 8-2 8z" fill="var(--sky)" stroke="var(--ink)" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M4 21h30" stroke="var(--ink)" strokeWidth="1.6" strokeLinecap="round" />
        </g>
      );
    case 'drink':
    case 'drinks':
    case 'water':
      return (
        <g transform={`translate(${cx - 10},${cy - 18})`}>
          <rect x="4" y="8" width="12" height="24" rx="4" fill="var(--sky)" stroke="var(--ink)" strokeWidth="1.5" />
          <rect x="7" y="3" width="6" height="5" rx="1.5" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.4" />
          <path d="M4 18h12" stroke="var(--ink)" strokeWidth="1.2" />
        </g>
      );
    case 'towel':
      return (
        <g transform={`translate(${cx - 15},${cy - 14})`}>
          <rect x="3" y="4" width="24" height="20" rx="4" fill="var(--sand)" stroke="var(--ink)" strokeWidth="1.5" />
          <path d="M3 10h24M3 18h24" stroke="var(--ink)" strokeWidth="1.3" />
        </g>
      );
    case 'bread':
      return (
        <g transform={`translate(${cx - 16},${cy - 14})`}>
          <path d="M5 14c-2-7 3-11 11-11s13 4 11 11v12H5z" fill="var(--sand)" stroke="var(--ink)" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M11 13v8M21 13v8" stroke="var(--muted)" strokeWidth="1.3" strokeLinecap="round" />
        </g>
      );
    case 'milk':
      return (
        <g transform={`translate(${cx - 11},${cy - 18})`}>
          <path d="M4 12l7-7 7 7v20H4z" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M4 12h14M6 20h10" stroke="var(--sky)" strokeWidth="2.4" />
        </g>
      );
    case 'eggs':
      return (
        <g transform={`translate(${cx - 16},${cy - 12})`}>
          <ellipse cx="10" cy="13" rx="6" ry="8" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.5" />
          <ellipse cx="22" cy="13" rx="6" ry="8" fill="var(--sand)" stroke="var(--ink)" strokeWidth="1.5" />
        </g>
      );
    case 'sandwich':
      return (
        <g transform={`translate(${cx - 16},${cy - 13})`}>
          <polygon points="16,3 30,23 2,23" fill="var(--sand)" stroke="var(--ink)" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M7 18h18" stroke="var(--mint-ink)" strokeWidth="2" strokeLinecap="round" />
        </g>
      );
    case 'snacks':
      return (
        <g transform={`translate(${cx - 13},${cy - 16})`}>
          <rect x="4" y="4" width="18" height="24" rx="4" fill="var(--mint)" stroke="var(--ink)" strokeWidth="1.5" />
          <circle cx="13" cy="16" r="5" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.3" />
        </g>
      );
    case 'copy':
      return (
        <g transform={`translate(${cx - 14},${cy - 15})`}>
          <rect x="4" y="4" width="18" height="22" rx="3" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.5" />
          <path d="M8 11h10M8 16h10M8 21h6" stroke="var(--ink)" strokeWidth="1.4" strokeLinecap="round" />
        </g>
      );
    case 'proj':
      return (
        <g transform={`translate(${cx - 16},${cy - 12})`}>
          <rect x="2" y="6" width="28" height="14" rx="4" fill="var(--sky)" stroke="var(--ink)" strokeWidth="1.5" />
          <circle cx="22" cy="13" r="4" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.4" />
          <path d="M6 13h8" stroke="var(--ink)" strokeWidth="1.4" strokeLinecap="round" />
        </g>
      );
    case 'cam':
      return (
        <g transform={`translate(${cx - 16},${cy - 12})`}>
          <rect x="3" y="6" width="26" height="18" rx="4" fill="var(--sky)" stroke="var(--ink)" strokeWidth="1.5" />
          <circle cx="16" cy="15" r="5" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.5" />
        </g>
      );
    case 'dict':
      return (
        <g transform={`translate(${cx - 13},${cy - 15})`}>
          <rect x="4" y="3" width="18" height="24" rx="3" fill="var(--mint)" stroke="var(--ink)" strokeWidth="1.5" />
          <text x="13" y="18" textAnchor="middle" fontSize="9" fontWeight="800" fill="var(--ink)">辞</text>
        </g>
      );
    case 'note':
      return (
        <g transform={`translate(${cx - 13},${cy - 15})`}>
          <rect x="4" y="3" width="18" height="24" rx="3" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.5" />
          <path d="M8 10h10M8 15h10M8 20h7" stroke="var(--ink)" strokeWidth="1.4" strokeLinecap="round" />
        </g>
      );
    case 'pen':
      return (
        <g transform={`translate(${cx - 10},${cy - 15})`}>
          <path d="M4 24L18 6l4 3-14 18-5 1z" fill="var(--sand)" stroke="var(--ink)" strokeWidth="1.5" strokeLinejoin="round" />
        </g>
      );
    default:
      return <circle cx={cx} cy={cy} r="10" fill="var(--mint)" stroke="var(--ink)" strokeWidth="1.5" />;
  }
}

function renderPairCard(left: string, right: string | null, arrow = false): ReactNode {
  if (!right) {
    return (
      <>
        <rect x="30" y="14" width="60" height="48" rx="10" fill="var(--surface-subtle)" stroke="var(--border)" strokeWidth="1.4" />
        {renderMiniItem(left, 60, 38)}
      </>
    );
  }
  return (
    <>
      <rect x="12" y="14" width="42" height="48" rx="9" fill="var(--surface-subtle)" stroke="var(--border)" strokeWidth="1.3" />
      <rect x="66" y="14" width="42" height="48" rx="9" fill="var(--surface-subtle)" stroke="var(--border)" strokeWidth="1.3" />
      {renderMiniItem(left, 33, 38)}
      {renderMiniItem(right, 87, 38)}
      {arrow ? (
        <path d="M55 38h10M61 34l4 4-4 4" fill="none" stroke="var(--ink)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      ) : (
        <path d="M56 38h8M60 34v8" stroke="var(--muted)" strokeWidth="1.7" strokeLinecap="round" />
      )}
    </>
  );
}

function renderExtendedOptionGlyph(visualId: string): ReactNode {
  if (visualId.startsWith('clock-')) {
    return renderClock(visualId.slice(6));
  }

  // Pair/kit families
  if (visualId === 'gym-shoes-only') return renderPairCard('shoes', null);
  if (visualId === 'gym-shoes-towel') return renderPairCard('shoes', 'towel');
  if (visualId === 'gym-shoes-drink') return renderPairCard('shoes', 'drink');
  if (visualId === 'gym-towel-drink') return renderPairCard('towel', 'drink');

  if (visualId === 'picnic-drinks-only') return renderPairCard('drinks', null);
  if (visualId === 'picnic-drinks-snacks') return renderPairCard('drinks', 'snacks');
  if (visualId === 'picnic-sandwich-drinks') return renderPairCard('sandwich', 'drinks');
  if (visualId === 'picnic-sandwich-snacks') return renderPairCard('sandwich', 'snacks');

  if (visualId === 'shop-bread' || visualId === 'shop-bread-only') return renderPairCard('bread', null);
  if (visualId === 'shop-milk') return renderPairCard('milk', null);
  if (visualId === 'shop-eggs-bread') return renderPairCard('eggs', 'bread');
  if (visualId === 'shop-eggs-milk') return renderPairCard('eggs', 'milk');
  if (visualId === 'shop-milk-bread') return renderPairCard('milk', 'bread');
  if (visualId === 'shop-milk-eggs') return renderPairCard('milk', 'eggs');

  if (visualId === 'prep-copy-proj') return renderPairCard('copy', 'proj', true);
  if (visualId === 'prep-proj-copy') return renderPairCard('proj', 'copy', true);
  if (visualId === 'prep-copy-water') return renderPairCard('copy', 'water', true);
  if (visualId === 'prep-water-proj') return renderPairCard('water', 'proj', true);

  if (visualId === 'sports-cam-dict') return renderPairCard('cam', 'dict');
  if (visualId === 'sports-dict') return renderPairCard('dict', null);
  if (visualId === 'sports-note-pen') return renderPairCard('note', 'pen');
  if (visualId === 'sports-water-towel') return renderPairCard('water', 'towel');

  // Hall seating layouts
  if (visualId.startsWith('hall-')) {
    return (
      <>
        <rect x="16" y="10" width="88" height="56" rx="8" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.6" />
        <rect x="44" y="14" width="32" height="6" rx="2" fill="var(--sand)" stroke="var(--ink)" strokeWidth="1.2" />
        {visualId === 'hall-rows' && (
          <>
            <rect x="26" y="28" width="28" height="8" rx="2" fill="var(--sky)" stroke="var(--ink)" strokeWidth="1.3" />
            <rect x="66" y="28" width="28" height="8" rx="2" fill="var(--sky)" stroke="var(--ink)" strokeWidth="1.3" />
            <rect x="26" y="42" width="28" height="8" rx="2" fill="var(--sky)" stroke="var(--ink)" strokeWidth="1.3" />
            <rect x="66" y="42" width="28" height="8" rx="2" fill="var(--sky)" stroke="var(--ink)" strokeWidth="1.3" />
          </>
        )}
        {visualId === 'hall-u-shape' && (
          <path d="M30 26v28h60V26" fill="none" stroke="var(--mint-ink)" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        )}
        {visualId === 'hall-circle' && (
          <circle cx="60" cy="43" r="16" fill="none" stroke="var(--mint-ink)" strokeWidth="6" strokeDasharray="7 5" />
        )}
        {visualId === 'hall-island' && (
          <>
            <rect x="28" y="27" width="18" height="12" rx="3" fill="var(--mint)" stroke="var(--ink)" strokeWidth="1.3" />
            <rect x="74" y="27" width="18" height="12" rx="3" fill="var(--mint)" stroke="var(--ink)" strokeWidth="1.3" />
            <rect x="28" y="46" width="18" height="12" rx="3" fill="var(--mint)" stroke="var(--ink)" strokeWidth="1.3" />
            <rect x="74" y="46" width="18" height="12" rx="3" fill="var(--mint)" stroke="var(--ink)" strokeWidth="1.3" />
          </>
        )}
      </>
    );
  }

  // Meetup station exits
  if (visualId.startsWith('meetup-')) {
    const isNorth = visualId.includes('north');
    const isCafe = visualId.includes('cafe');
    return (
      <>
        <rect x="14" y="14" width="44" height="48" rx="8" fill={isNorth ? 'var(--sky)' : 'var(--sand)'} stroke="var(--ink)" strokeWidth="1.6" />
        <text x="36" y="34" textAnchor="middle" fontSize="14" fontWeight="800" fill="var(--ink)">
          {isNorth ? '北口' : '南口'}
        </text>
        <text x="36" y="50" textAnchor="middle" fontSize="9" fontWeight="600" fill="var(--muted)">
          {isNorth ? 'North' : 'South'}
        </text>
        <rect x="64" y="14" width="42" height="48" rx="8" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.6" />
        {isCafe ? (
          <>
            <path d="M75 33h18v12a6 6 0 0 1-6 6h-6a6 6 0 0 1-6-6z" fill="var(--mint)" stroke="var(--ink)" strokeWidth="1.5" />
            <path d="M93 36h4a3 3 0 0 1 0 6h-4" fill="none" stroke="var(--ink)" strokeWidth="1.5" />
          </>
        ) : (
          <>
            <rect x="74" y="25" width="22" height="26" rx="3" fill="var(--mint)" stroke="var(--ink)" strokeWidth="1.5" />
            <path d="M79 33h12M79 39h10" stroke="var(--ink)" strokeWidth="1.4" strokeLinecap="round" />
          </>
        )}
      </>
    );
  }

  // Shipping day + temperature
  if (visualId.startsWith('ship-')) {
    const isThu = visualId.includes('thu');
    const isCool = visualId.includes('cool');
    return (
      <>
        <rect x="16" y="14" width="38" height="46" rx="7" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.6" />
        <rect x="16" y="14" width="38" height="13" rx="5" fill={isThu ? 'var(--mint)' : 'var(--sand)'} stroke="var(--ink)" strokeWidth="1.4" />
        <text x="35" y="48" textAnchor="middle" fontSize="16" fontWeight="800" fill="var(--ink)">
          {isThu ? '木' : '金'}
        </text>
        <rect x="64" y="18" width="40" height="38" rx="7" fill={isCool ? 'var(--sky)' : 'var(--sand)'} stroke="var(--ink)" strokeWidth="1.6" />
        <text x="84" y="42" textAnchor="middle" fontSize="12" fontWeight="800" fill="var(--ink)">
          {isCool ? '冷蔵' : '常温'}
        </text>
      </>
    );
  }

  // Classroom tasks
  switch (visualId) {
    case 'class-board':
      return (
        <>
          <rect x="20" y="14" width="80" height="42" rx="5" fill="var(--mint)" stroke="var(--ink)" strokeWidth="1.7" />
          <path d="M32 30h38M32 40h24" stroke="var(--ink)" strokeWidth="1.6" strokeLinecap="round" />
          <rect x="72" y="48" width="18" height="8" rx="2" fill="var(--sand)" stroke="var(--ink)" strokeWidth="1.4" />
        </>
      );
    case 'class-desks':
      return (
        <>
          <rect x="22" y="20" width="32" height="16" rx="3" fill="var(--sand)" stroke="var(--ink)" strokeWidth="1.5" />
          <rect x="66" y="20" width="32" height="16" rx="3" fill="var(--sand)" stroke="var(--ink)" strokeWidth="1.5" />
          <rect x="22" y="44" width="32" height="16" rx="3" fill="var(--sky)" stroke="var(--ink)" strokeWidth="1.5" />
          <rect x="66" y="44" width="32" height="16" rx="3" fill="var(--sky)" stroke="var(--ink)" strokeWidth="1.5" />
        </>
      );
    case 'class-window':
      return (
        <>
          <rect x="26" y="12" width="68" height="50" rx="5" fill="var(--sky)" stroke="var(--ink)" strokeWidth="1.7" />
          <path d="M60 12v50M26 37h68" stroke="var(--ink)" strokeWidth="1.6" />
          <path d="M72 26l10 10M82 26l-10 10" stroke="var(--surface)" strokeWidth="1.6" strokeLinecap="round" />
        </>
      );
    case 'class-trash':
      return (
        <>
          <path d="M40 24h40l-4 38H44z" fill="var(--surface-subtle)" stroke="var(--ink)" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M34 24h52M52 16h16v8H52zM52 34v18M60 34v18M68 34v18" stroke="var(--ink)" strokeWidth="1.6" strokeLinecap="round" />
        </>
      );
    case 'lib-borrow-book':
      return (
        <>
          <rect x="28" y="18" width="36" height="44" rx="4" fill="var(--mint)" stroke="var(--ink)" strokeWidth="1.6" />
          <path d="M36 30h20M36 38h16" stroke="var(--ink)" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M70 40h22M84 33l8 7-8 7" fill="none" stroke="var(--ink)" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'lib-form-name-addr':
    case 'lib-form-name-phone':
      return (
        <>
          <rect x="24" y="12" width="72" height="52" rx="6" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.6" />
          <text x="60" y="31" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ink)">名前</text>
          <path d="M34 38h52" stroke="var(--border)" strokeWidth="1.3" />
          <text x="60" y="54" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--mint-ink)">
            {visualId.endsWith('addr') ? '住所' : '電話番号'}
          </text>
        </>
      );
    case 'lib-photo':
      return (
        <>
          <rect x="34" y="14" width="52" height="48" rx="6" fill="var(--sky)" stroke="var(--ink)" strokeWidth="1.6" />
          <circle cx="60" cy="32" r="8" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.5" />
          <path d="M46 54c0-7 6-11 14-11s14 4 14 11" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.5" />
        </>
      );
    case 'party-cake':
      return (
        <>
          <rect x="32" y="34" width="56" height="24" rx="5" fill="var(--sand)" stroke="var(--ink)" strokeWidth="1.6" />
          <path d="M32 45h56" stroke="var(--surface)" strokeWidth="3" />
          <path d="M48 22v12M60 20v14M72 22v12" stroke="var(--ink)" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="48" cy="18" r="2.5" fill="var(--mint-ink)" />
          <circle cx="60" cy="16" r="2.5" fill="var(--mint-ink)" />
          <circle cx="72" cy="18" r="2.5" fill="var(--mint-ink)" />
        </>
      );
    case 'party-drinks':
      return renderPairCard('drinks', 'drinks');
    case 'party-pizza-salad':
      return (
        <>
          <circle cx="42" cy="38" r="18" fill="var(--sand)" stroke="var(--ink)" strokeWidth="1.6" />
          <path d="M42 20v36M24 38h36" stroke="var(--ink)" strokeWidth="1.2" />
          <path d="M70 42a16 14 0 0 0 32 0z" fill="var(--mint)" stroke="var(--ink)" strokeWidth="1.6" />
          <circle cx="80" cy="36" r="4" fill="var(--mint)" stroke="var(--ink)" strokeWidth="1.3" />
          <circle cx="92" cy="36" r="4" fill="var(--mint)" stroke="var(--ink)" strokeWidth="1.3" />
        </>
      );
    case 'party-plates-cups':
      return (
        <>
          <circle cx="42" cy="38" r="18" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.6" />
          <circle cx="42" cy="38" r="11" fill="var(--sky)" stroke="var(--ink)" strokeWidth="1.2" />
          <path d="M74 24h22l-3 28H77z" fill="var(--mint)" stroke="var(--ink)" strokeWidth="1.6" strokeLinejoin="round" />
        </>
      );
    case 'renew-card':
      return (
        <>
          <rect x="24" y="20" width="72" height="38" rx="7" fill="var(--mint)" stroke="var(--ink)" strokeWidth="1.7" />
          <rect x="34" y="30" width="18" height="14" rx="2" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.4" />
          <path d="M58 34h28M58 42h20" stroke="var(--ink)" strokeWidth="1.6" strokeLinecap="round" />
        </>
      );
    case 'renew-counter':
      return (
        <>
          <rect x="20" y="44" width="80" height="18" rx="4" fill="var(--sand)" stroke="var(--ink)" strokeWidth="1.6" />
          <circle cx="60" cy="26" r="8" fill="var(--sky)" stroke="var(--ink)" strokeWidth="1.6" />
          <path d="M46 44c0-7 6-11 14-11s14 4 14 11" fill="var(--sky)" stroke="var(--ink)" strokeWidth="1.6" />
        </>
      );
    case 'renew-reserve':
      return (
        <>
          <rect x="28" y="14" width="64" height="48" rx="7" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.6" />
          <rect x="28" y="14" width="64" height="13" rx="5" fill="var(--sky)" stroke="var(--ink)" strokeWidth="1.4" />
          <path d="M48 43l8 8 16-16" fill="none" stroke="var(--mint-ink)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'renew-web':
      return (
        <>
          <rect x="22" y="14" width="76" height="44" rx="6" fill="var(--sky)" stroke="var(--ink)" strokeWidth="1.7" />
          <rect x="28" y="20" width="64" height="30" rx="3" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.3" />
          <text x="60" y="39" textAnchor="middle" fontSize="11" fontWeight="800" fill="var(--ink)">WEB</text>
          <path d="M16 62h88" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" />
        </>
      );
    case 'sports-soccer':
      return (
        <>
          <circle cx="60" cy="38" r="22" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.7" />
          <polygon points="60,28 69,34 65,45 55,45 51,34" fill="var(--ink)" />
        </>
      );
    case 'sports-swim':
      return (
        <>
          <path d="M20 46c8-5 16 5 24 0s16 5 24 0 16 5 24 0" fill="none" stroke="var(--sky)" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M20 56c8-5 16 5 24 0s16 5 24 0 16 5 24 0" fill="none" stroke="var(--ink)" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="72" cy="28" r="7" fill="var(--mint)" stroke="var(--ink)" strokeWidth="1.6" />
          <path d="M42 38l20-6 10 6" fill="none" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" />
        </>
      );
    case 'sports-tennis':
      return (
        <>
          <ellipse cx="52" cy="30" rx="14" ry="17" fill="var(--mint)" stroke="var(--ink)" strokeWidth="1.7" />
          <path d="M52 47v16" stroke="var(--ink)" strokeWidth="3" strokeLinecap="round" />
          <circle cx="82" cy="32" r="7" fill="var(--sand)" stroke="var(--ink)" strokeWidth="1.6" />
        </>
      );
    case 'sports-walk':
      return (
        <>
          <circle cx="60" cy="20" r="7" fill="var(--mint)" stroke="var(--ink)" strokeWidth="1.6" />
          <path d="M60 28v16l-10 16M60 44l12 16M48 36l12-4 12 6" fill="none" stroke="var(--ink)" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'trip-call-hotel':
      return (
        <>
          <rect x="22" y="16" width="38" height="46" rx="5" fill="var(--sand)" stroke="var(--ink)" strokeWidth="1.6" />
          <text x="41" y="43" textAnchor="middle" fontSize="13" fontWeight="800" fill="var(--ink)">H</text>
          <rect x="72" y="20" width="24" height="38" rx="5" fill="var(--mint)" stroke="var(--ink)" strokeWidth="1.6" />
          <circle cx="84" cy="52" r="2" fill="var(--ink)" />
        </>
      );
    case 'trip-email':
      return (
        <>
          <rect x="24" y="18" width="72" height="42" rx="6" fill="var(--sky)" stroke="var(--ink)" strokeWidth="1.7" />
          <path d="M26 21l34 22 34-22" fill="none" stroke="var(--ink)" strokeWidth="1.7" strokeLinejoin="round" />
        </>
      );
    case 'trip-print':
      return (
        <>
          <rect x="34" y="14" width="52" height="18" rx="3" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.6" />
          <rect x="24" y="28" width="72" height="24" rx="6" fill="var(--mint)" stroke="var(--ink)" strokeWidth="1.7" />
          <rect x="36" y="44" width="48" height="18" rx="3" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.6" />
        </>
      );
    case 'trip-shinkansen':
      return (
        <>
          <path d="M22 46h64c12 0 18-6 18-12 0-7-8-14-22-14H22z" fill="var(--sky)" stroke="var(--ink)" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M22 36h68" stroke="var(--ink)" strokeWidth="1.5" />
          <rect x="32" y="26" width="12" height="6" rx="1.5" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.2" />
          <rect x="50" y="26" width="12" height="6" rx="1.5" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.2" />
          <path d="M18 54h84" stroke="var(--muted)" strokeWidth="1.8" strokeLinecap="round" />
        </>
      );
    default:
      return (
        <>
          <rect x="28" y="16" width="64" height="44" rx="8" fill="var(--surface-subtle)" stroke="var(--border)" strokeWidth="1.6" />
          <circle cx="60" cy="38" r="10" fill="var(--mint)" stroke="var(--ink)" strokeWidth="1.5" />
        </>
      );
  }
}

export function MockOptionVisual({ visualId }: { visualId: string }) {
  if (isKnownOptionVisualId(visualId)) {
    return <ListeningOptionVisual visualId={visualId} />;
  }
  return (
    <div className="listening-opt-visual" aria-hidden="true">
      <svg viewBox="0 0 120 76" width="120" height="76" role="presentation">
        {renderExtendedOptionGlyph(visualId)}
      </svg>
    </div>
  );
}

function renderExtendedSituationScene(illustration: string): ReactNode {
  const twoPersonBase = (prop: ReactNode, leftTint = 'var(--mint)', rightTint = 'var(--sand)') => (
    <>
      <path d="M14 92h152" stroke="var(--border)" strokeWidth="2" strokeLinecap="round" />
      <circle cx="46" cy="38" r="10" fill={leftTint} stroke="var(--ink)" strokeWidth="1.7" />
      <path d="M30 88c0-13 7-21 16-21s16 8 16 21" fill={leftTint} stroke="var(--ink)" strokeWidth="1.7" />
      <circle cx="134" cy="38" r="10" fill={rightTint} stroke="var(--ink)" strokeWidth="1.7" />
      <path d="M118 88c0-13 7-21 16-21s16 8 16 21" fill={rightTint} stroke="var(--ink)" strokeWidth="1.7" />
      {/* Speaker-to-listener arrow bubble */}
      <rect x="64" y="12" width="44" height="20" rx="8" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.6" />
      <path d="M74 22h24M92 18l6 4-6 4" fill="none" stroke="var(--ink)" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      {prop}
    </>
  );

  switch (illustration) {
    case 'cafe-seat':
      return twoPersonBase(
        <>
          <rect x="74" y="56" width="32" height="8" rx="3" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.5" />
          <path d="M90 64v24" stroke="var(--ink)" strokeWidth="1.7" />
          <rect x="83" y="46" width="14" height="10" rx="2" fill="var(--sky)" stroke="var(--ink)" strokeWidth="1.4" />
        </>
      );
    case 'classroom-fast':
    case 'classroom-late':
      return twoPersonBase(
        <>
          <rect x="70" y="42" width="40" height="26" rx="4" fill="var(--sky)" stroke="var(--ink)" strokeWidth="1.5" />
          {illustration === 'classroom-late' ? (
            <>
              <circle cx="90" cy="55" r="8" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.4" />
              <path d="M90 50v5l3 2" stroke="var(--ink)" strokeWidth="1.4" strokeLinecap="round" />
            </>
          ) : (
            <path d="M78 52h24M78 59h16" stroke="var(--ink)" strokeWidth="1.5" strokeLinecap="round" />
          )}
        </>
      );
    case 'clinic-reschedule':
      return twoPersonBase(
        <>
          <rect x="72" y="44" width="36" height="32" rx="5" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.5" />
          <path d="M90 51v14M83 58h14" stroke="var(--danger)" strokeWidth="2.4" strokeLinecap="round" />
        </>
      );
    case 'office-fever':
    case 'office-sick-coworker':
      return twoPersonBase(
        <>
          <rect x="72" y="54" width="36" height="24" rx="4" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.5" />
          <path d="M84 62l12 8M96 62l-12 8" stroke="var(--danger)" strokeWidth="1.6" strokeLinecap="round" />
        </>
      );
    case 'office-leave':
      return twoPersonBase(
        <>
          <rect x="76" y="44" width="28" height="44" rx="3" fill="var(--sky)" stroke="var(--ink)" strokeWidth="1.5" />
          <circle cx="97" cy="66" r="2.2" fill="var(--ink)" />
        </>
      );
    case 'restaurant-cold':
    case 'restaurant-menu':
      return twoPersonBase(
        <>
          <rect x="68" y="64" width="44" height="10" rx="3" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.5" />
          {illustration === 'restaurant-menu' ? (
            <rect x="78" y="44" width="24" height="20" rx="3" fill="var(--sand)" stroke="var(--ink)" strokeWidth="1.5" />
          ) : (
            <path d="M78 50c4-4 8 4 12 0s8 4 12 0" fill="none" stroke="var(--sky)" strokeWidth="2.2" strokeLinecap="round" />
          )}
        </>
      );
    case 'shop-tryon':
      return twoPersonBase(
        <>
          <path d="M80 48l10-6 10 6-3 7-3-2v18H86V53l-3 2z" fill="var(--sky)" stroke="var(--ink)" strokeWidth="1.5" strokeLinejoin="round" />
        </>
      );
    default:
      return twoPersonBase(null);
  }
}

export function MockSituationIllustration({ illustration }: { illustration?: string }) {
  if (!illustration) return null;
  if (isKnownSituationIllustrationId(illustration)) {
    return <ListeningSituationIllustration illustration={illustration} />;
  }
  return (
    <div className="listening-situation-visual" aria-hidden="true">
      <svg viewBox="0 0 180 104" width="180" height="104" role="presentation">
        {renderExtendedSituationScene(illustration)}
      </svg>
    </div>
  );
}
