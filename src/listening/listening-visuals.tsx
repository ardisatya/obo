import type { ReactNode } from 'react';

export const KNOWN_OPTION_VISUAL_IDS = [
  // N3-L01-Q1 (event prep)
  'table-setup',
  'brochure-stack',
  'name-badge',
  'entrance-sign',
  // N3-L01-Q2 (pottery workshop)
  'bank-transfer',
  'cash-counter',
  'form-id-card',
  'pottery-tools',
  // N3-L01-Q3 (expense claim)
  'wed-manager-desk',
  'thu-accounting',
  'fri-accounting',
  'thu-manager-desk',
  // N3-L02-Q1 (meeting slides)
  'slide-print',
  'slide-cloud-folder',
  'designer-contact',
  'slide-delete',
  // N3-L02-Q2 (reschedule meeting)
  'client-call',
  'room-booking',
  'sales-manager',
  'engineer-schedule',
] as const;

export type ListeningOptionVisualId = (typeof KNOWN_OPTION_VISUAL_IDS)[number];

export const KNOWN_SITUATION_ILLUSTRATIONS = [
  'office-proposal-boss',
  'retail-return-counter',
  'hallway-heavy-box',
  'lobby-reception-seat',
  'phone-stock-callback',
] as const;

export type ListeningSituationIllustrationId = (typeof KNOWN_SITUATION_ILLUSTRATIONS)[number];

const OPTION_VISUAL_SET = new Set<string>(KNOWN_OPTION_VISUAL_IDS);
const SITUATION_VISUAL_SET = new Set<string>(KNOWN_SITUATION_ILLUSTRATIONS);

export function isKnownOptionVisualId(id: string | undefined): id is ListeningOptionVisualId {
  return Boolean(id && OPTION_VISUAL_SET.has(id));
}

export function isKnownSituationIllustrationId(id: string | undefined): id is ListeningSituationIllustrationId {
  return Boolean(id && SITUATION_VISUAL_SET.has(id));
}

function renderOptionGlyph(visualId: string): ReactNode {
  switch (visualId) {
    case 'table-setup':
      return (
        <>
          <rect x="22" y="34" width="76" height="10" rx="3" fill="var(--sky)" stroke="var(--ink)" strokeWidth="1.7" />
          <path d="M30 44v18M90 44v18" stroke="var(--ink)" strokeWidth="1.8" strokeLinecap="round" />
          <rect x="34" y="21" width="16" height="10" rx="3" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.5" />
          <rect x="70" y="21" width="16" height="10" rx="3" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.5" />
          <path d="M26 56h12M82 56h12" stroke="var(--muted)" strokeWidth="1.5" strokeLinecap="round" />
        </>
      );
    case 'brochure-stack':
      return (
        <>
          <rect x="32" y="24" width="44" height="36" rx="4" fill="var(--surface)" stroke="var(--muted)" strokeWidth="1.5" />
          <rect x="38" y="18" width="44" height="36" rx="4" fill="var(--mint)" stroke="var(--ink)" strokeWidth="1.7" />
          <path d="M46 28h28M46 35h22M46 42h18" stroke="var(--ink)" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="74" cy="44" r="5" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.5" />
        </>
      );
    case 'name-badge':
      return (
        <>
          <path d="M48 12l12 10 12-10" fill="none" stroke="var(--muted)" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="34" y="22" width="52" height="38" rx="7" fill="var(--sand)" stroke="var(--ink)" strokeWidth="1.7" />
          <circle cx="48" cy="39" r="6" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.5" />
          <path d="M60 35h18M60 42h14M60 48h10" stroke="var(--ink)" strokeWidth="1.6" strokeLinecap="round" />
        </>
      );
    case 'entrance-sign':
      return (
        <>
          <rect x="28" y="16" width="64" height="34" rx="6" fill="var(--sky)" stroke="var(--ink)" strokeWidth="1.7" />
          <path d="M42 33h28M62 25l8 8-8 8" fill="none" stroke="var(--ink)" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M44 50l-6 14M76 50l6 14M40 59h40" stroke="var(--ink)" strokeWidth="1.6" strokeLinecap="round" />
        </>
      );
    case 'bank-transfer':
      return (
        <>
          <path d="M28 28l32-12 32 12z" fill="var(--sky)" stroke="var(--ink)" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M36 28v24M52 28v24M68 28v24M84 28v24M26 52h68" stroke="var(--ink)" strokeWidth="1.7" strokeLinecap="round" />
          <circle cx="88" cy="54" r="11" fill="var(--mint)" stroke="var(--ink)" strokeWidth="1.6" />
          <text x="88" y="58" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ink)">¥</text>
        </>
      );
    case 'cash-counter':
      return (
        <>
          <rect x="24" y="42" width="72" height="20" rx="5" fill="var(--sand)" stroke="var(--ink)" strokeWidth="1.7" />
          <rect x="34" y="18" width="44" height="24" rx="4" fill="var(--mint)" stroke="var(--ink)" strokeWidth="1.7" />
          <text x="56" y="34" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--ink)">¥</text>
          <circle cx="84" cy="30" r="8" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.5" />
          <path d="M81 30h6M84 27v6" stroke="var(--ink)" strokeWidth="1.4" strokeLinecap="round" />
        </>
      );
    case 'form-id-card':
      return (
        <>
          <rect x="22" y="16" width="38" height="46" rx="5" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.7" />
          <path d="M30 27h22M30 35h22M30 43h15" stroke="var(--ink)" strokeWidth="1.6" strokeLinecap="round" />
          <rect x="52" y="28" width="46" height="32" rx="6" fill="var(--sky)" stroke="var(--ink)" strokeWidth="1.7" />
          <circle cx="65" cy="43" r="5" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.4" />
          <text x="84" y="47" textAnchor="middle" fontSize="10" fontWeight="800" fill="var(--ink)">ID</text>
        </>
      );
    case 'pottery-tools':
      return (
        <>
          <path d="M40 26c0-4 6-6 14-6s14 2 14 6l4 20c1 8-6 14-18 14s-19-6-18-14z" fill="var(--sand)" stroke="var(--ink)" strokeWidth="1.7" />
          <ellipse cx="54" cy="26" rx="14" ry="4" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.6" />
          <path d="M84 18v40M79 26h10M81 34h6" stroke="var(--ink)" strokeWidth="1.7" strokeLinecap="round" />
        </>
      );
    case 'wed-manager-desk':
      return (
        <>
          <rect x="20" y="16" width="36" height="40" rx="6" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.7" />
          <rect x="20" y="16" width="36" height="12" rx="5" fill="var(--sand)" stroke="var(--ink)" strokeWidth="1.5" />
          <text x="38" y="46" textAnchor="middle" fontSize="15" fontWeight="800" fill="var(--ink)">水</text>
          <circle cx="80" cy="27" r="7" fill="var(--sky)" stroke="var(--ink)" strokeWidth="1.6" />
          <path d="M68 48c0-7 5-11 12-11s12 4 12 11v6H68z" fill="var(--sky)" stroke="var(--ink)" strokeWidth="1.6" />
          <path d="M60 54h40" stroke="var(--ink)" strokeWidth="1.8" strokeLinecap="round" />
        </>
      );
    case 'thu-accounting':
      return (
        <>
          <rect x="20" y="16" width="36" height="40" rx="6" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.7" />
          <rect x="20" y="16" width="36" height="12" rx="5" fill="var(--mint)" stroke="var(--ink)" strokeWidth="1.5" />
          <text x="38" y="46" textAnchor="middle" fontSize="15" fontWeight="800" fill="var(--ink)">木</text>
          <rect x="64" y="18" width="36" height="40" rx="6" fill="var(--mint)" stroke="var(--ink)" strokeWidth="1.7" />
          <rect x="70" y="24" width="24" height="9" rx="2" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.3" />
          <path d="M72 41h4M80 41h4M88 41h4M72 48h4M80 48h4M88 48h4" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" />
        </>
      );
    case 'fri-accounting':
      return (
        <>
          <rect x="20" y="16" width="36" height="40" rx="6" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.7" />
          <rect x="20" y="16" width="36" height="12" rx="5" fill="var(--sky)" stroke="var(--ink)" strokeWidth="1.5" />
          <text x="38" y="46" textAnchor="middle" fontSize="15" fontWeight="800" fill="var(--ink)">金</text>
          <rect x="64" y="18" width="36" height="40" rx="6" fill="var(--surface-subtle)" stroke="var(--ink)" strokeWidth="1.7" />
          <rect x="70" y="24" width="24" height="9" rx="2" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.3" />
          <path d="M72 41h4M80 41h4M88 41h4M72 48h4M80 48h4M88 48h4" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" />
        </>
      );
    case 'thu-manager-desk':
      return (
        <>
          <rect x="20" y="16" width="36" height="40" rx="6" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.7" />
          <rect x="20" y="16" width="36" height="12" rx="5" fill="var(--sand)" stroke="var(--ink)" strokeWidth="1.5" />
          <text x="38" y="46" textAnchor="middle" fontSize="15" fontWeight="800" fill="var(--ink)">木</text>
          <circle cx="80" cy="27" r="7" fill="var(--sand)" stroke="var(--ink)" strokeWidth="1.6" />
          <path d="M68 48c0-7 5-11 12-11s12 4 12 11v6H68z" fill="var(--sand)" stroke="var(--ink)" strokeWidth="1.6" />
          <path d="M60 54h40" stroke="var(--ink)" strokeWidth="1.8" strokeLinecap="round" />
        </>
      );
    case 'slide-print':
      return (
        <>
          <rect x="34" y="14" width="52" height="18" rx="3" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.6" />
          <rect x="24" y="28" width="72" height="24" rx="6" fill="var(--sky)" stroke="var(--ink)" strokeWidth="1.7" />
          <rect x="36" y="44" width="48" height="20" rx="3" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.6" />
          <path d="M44 51h26M44 57h18" stroke="var(--ink)" strokeWidth="1.5" strokeLinecap="round" />
        </>
      );
    case 'slide-cloud-folder':
      return (
        <>
          <path d="M36 46h46a11 11 0 0 0 2-21.8A16 16 0 0 0 53 20a13 13 0 0 0-17 12.4A9 9 0 0 0 36 46z" fill="var(--mint)" stroke="var(--ink)" strokeWidth="1.7" />
          <path d="M60 56V36M53 43l7-7 7 7" fill="none" stroke="var(--ink)" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="44" y="54" width="32" height="10" rx="3" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.4" />
        </>
      );
    case 'designer-contact':
      return (
        <>
          <circle cx="42" cy="30" r="8" fill="var(--sand)" stroke="var(--ink)" strokeWidth="1.6" />
          <path d="M28 56c0-8 6-13 14-13s14 5 14 13" fill="var(--sand)" stroke="var(--ink)" strokeWidth="1.6" />
          <rect x="60" y="18" width="38" height="26" rx="6" fill="var(--sky)" stroke="var(--ink)" strokeWidth="1.6" />
          <path d="M68 27h22M68 34h16" stroke="var(--ink)" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M66 44l-4 7 10-7" fill="var(--sky)" stroke="var(--ink)" strokeWidth="1.5" strokeLinejoin="round" />
        </>
      );
    case 'slide-delete':
      return (
        <>
          <rect x="28" y="16" width="52" height="38" rx="5" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.7" />
          <path d="M36 28h28M36 36h22M36 44h18" stroke="var(--muted)" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="82" cy="48" r="12" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.7" />
          <path d="M77 43l10 10M87 43l-10 10" stroke="var(--danger)" strokeWidth="1.8" strokeLinecap="round" />
        </>
      );
    case 'client-call':
      return (
        <>
          <rect x="42" y="14" width="36" height="48" rx="7" fill="var(--mint)" stroke="var(--ink)" strokeWidth="1.7" />
          <rect x="48" y="21" width="24" height="30" rx="3" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.3" />
          <circle cx="60" cy="56" r="2.2" fill="var(--ink)" />
          <path d="M84 26c4 4 4 12 0 16M90 21c7 7 7 19 0 26" fill="none" stroke="var(--ink)" strokeWidth="1.7" strokeLinecap="round" />
        </>
      );
    case 'room-booking':
      return (
        <>
          <rect x="24" y="18" width="72" height="44" rx="6" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.7" />
          <rect x="24" y="18" width="72" height="13" rx="5" fill="var(--sky)" stroke="var(--ink)" strokeWidth="1.5" />
          <path d="M40 44l7 7 16-14" fill="none" stroke="var(--mint-ink)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M70 42h16M70 49h12" stroke="var(--muted)" strokeWidth="1.6" strokeLinecap="round" />
        </>
      );
    case 'sales-manager':
      return (
        <>
          <circle cx="48" cy="28" r="8" fill="var(--sand)" stroke="var(--ink)" strokeWidth="1.6" />
          <path d="M34 56c0-9 6-14 14-14s14 5 14 14" fill="var(--sand)" stroke="var(--ink)" strokeWidth="1.6" />
          <rect x="66" y="24" width="32" height="28" rx="4" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.6" />
          <path d="M72 44l6-8 6 4 8-10" fill="none" stroke="var(--mint-ink)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'engineer-schedule':
      return (
        <>
          <rect x="24" y="20" width="46" height="32" rx="5" fill="var(--sky)" stroke="var(--ink)" strokeWidth="1.7" />
          <path d="M18 54h58" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" />
          <path d="M35 32l-5 4 5 4M51 32l5 4-5 4M45 30l-4 12" fill="none" stroke="var(--ink)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="84" cy="40" r="12" fill="var(--sand)" stroke="var(--ink)" strokeWidth="1.6" />
          <path d="M84 34v6l4 3" fill="none" stroke="var(--ink)" strokeWidth="1.6" strokeLinecap="round" />
        </>
      );
    default:
      return (
        <rect x="30" y="18" width="60" height="40" rx="8" fill="var(--surface-subtle)" stroke="var(--border)" strokeWidth="1.6" />
      );
  }
}

export function ListeningOptionVisual({ visualId }: { visualId: string }) {
  return (
    <div className="listening-opt-visual" aria-hidden="true">
      <svg viewBox="0 0 120 76" width="120" height="76" role="presentation">
        {renderOptionGlyph(visualId)}
      </svg>
    </div>
  );
}

function renderSituationScene(illustration: string): ReactNode {
  switch (illustration) {
    case 'office-proposal-boss':
      return (
        <>
          {/* Desk */}
          <rect x="14" y="76" width="152" height="12" rx="4" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.6" />
          {/* Proposal document */}
          <rect x="74" y="60" width="28" height="20" rx="3" fill="var(--mint)" stroke="var(--ink)" strokeWidth="1.5" />
          <path d="M80 67h16M80 72h11" stroke="var(--ink)" strokeWidth="1.4" strokeLinecap="round" />
          {/* Speaker (left, offering) */}
          <circle cx="48" cy="36" r="10" fill="var(--mint)" stroke="var(--ink)" strokeWidth="1.7" />
          <path d="M32 76c0-13 7-21 16-21s16 8 16 21" fill="var(--mint)" stroke="var(--ink)" strokeWidth="1.7" />
          {/* Boss (right, seated) */}
          <circle cx="132" cy="38" r="10" fill="var(--sand)" stroke="var(--ink)" strokeWidth="1.7" />
          <path d="M116 76c0-12 7-20 16-20s16 8 16 20" fill="var(--sand)" stroke="var(--ink)" strokeWidth="1.7" />
          {/* Speech bubble & arrow from speaker */}
          <rect x="64" y="14" width="40" height="20" rx="8" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.6" />
          <path d="M74 24h20M88 20l6 4-6 4" fill="none" stroke="var(--ink)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'retail-return-counter':
      return (
        <>
          {/* Store counter */}
          <rect x="16" y="72" width="148" height="22" rx="5" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.6" />
          {/* Customer (left) with receipt & bag */}
          <circle cx="48" cy="36" r="10" fill="var(--mint)" stroke="var(--ink)" strokeWidth="1.7" />
          <path d="M32 72c0-12 7-19 16-19s16 7 16 19" fill="var(--mint)" stroke="var(--ink)" strokeWidth="1.7" />
          <rect x="74" y="50" width="24" height="22" rx="4" fill="var(--sand)" stroke="var(--ink)" strokeWidth="1.6" />
          <path d="M80 50c0-6 12-6 12 0" fill="none" stroke="var(--ink)" strokeWidth="1.5" />
          {/* Clerk (right) */}
          <circle cx="132" cy="36" r="10" fill="var(--surface-subtle)" stroke="var(--ink)" strokeWidth="1.7" />
          <path d="M116 72c0-12 7-19 16-19s16 7 16 19" fill="var(--surface-subtle)" stroke="var(--ink)" strokeWidth="1.7" />
          {/* Speech arrow */}
          <rect x="64" y="14" width="42" height="20" rx="8" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.6" />
          <path d="M74 24h22M90 20l6 4-6 4" fill="none" stroke="var(--ink)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'hallway-heavy-box':
      return (
        <>
          {/* Floor line */}
          <path d="M14 94h152" stroke="var(--border)" strokeWidth="2" strokeLinecap="round" />
          {/* Speaker (left, approaching to help) */}
          <circle cx="46" cy="36" r="10" fill="var(--mint)" stroke="var(--ink)" strokeWidth="1.7" />
          <path d="M32 94V66c0-9 6-14 14-14s14 5 14 14v28" fill="var(--mint)" stroke="var(--ink)" strokeWidth="1.7" />
          {/* Colleague carrying stacked boxes */}
          <circle cx="134" cy="38" r="10" fill="var(--sand)" stroke="var(--ink)" strokeWidth="1.7" />
          <path d="M122 94V66c0-8 5-13 12-13s12 5 12 13v28" fill="var(--sand)" stroke="var(--ink)" strokeWidth="1.7" />
          <rect x="86" y="42" width="30" height="22" rx="3" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.6" />
          <rect x="84" y="64" width="34" height="22" rx="3" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.6" />
          <path d="M97 42v22M97 64v22" stroke="var(--muted)" strokeWidth="1.4" />
          {/* Speech bubble */}
          <rect x="62" y="12" width="40" height="20" rx="8" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.6" />
          <path d="M72 22h20M86 18l6 4-6 4" fill="none" stroke="var(--ink)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'lobby-reception-seat':
      return (
        <>
          {/* Lobby sofa */}
          <rect x="104" y="64" width="58" height="22" rx="6" fill="var(--sand)" stroke="var(--ink)" strokeWidth="1.6" />
          <rect x="112" y="50" width="42" height="16" rx="4" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.5" />
          {/* Receptionist (left, gesturing to seat) */}
          <circle cx="44" cy="36" r="10" fill="var(--mint)" stroke="var(--ink)" strokeWidth="1.7" />
          <path d="M30 88V64c0-9 6-14 14-14s14 5 14 14v24" fill="var(--mint)" stroke="var(--ink)" strokeWidth="1.7" />
          {/* Visitor (center-right) */}
          <circle cx="88" cy="40" r="9" fill="var(--surface-subtle)" stroke="var(--ink)" strokeWidth="1.7" />
          <path d="M76 88V66c0-8 5-13 12-13s12 5 12 13v22" fill="var(--surface-subtle)" stroke="var(--ink)" strokeWidth="1.7" />
          {/* Speech bubble */}
          <rect x="58" y="14" width="42" height="20" rx="8" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.6" />
          <path d="M68 24h22M84 20l6 4-6 4" fill="none" stroke="var(--ink)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'phone-stock-callback':
      return (
        <>
          {/* Staff on phone (left) */}
          <circle cx="52" cy="38" r="10" fill="var(--mint)" stroke="var(--ink)" strokeWidth="1.7" />
          <path d="M36 86c0-13 7-22 16-22s16 9 16 22" fill="var(--mint)" stroke="var(--ink)" strokeWidth="1.7" />
          <rect x="68" y="34" width="12" height="22" rx="3" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.6" />
          {/* Signal waves */}
          <path d="M88 41c4 3 4 9 0 12M95 36c7 6 7 16 0 22" fill="none" stroke="var(--ink)" strokeWidth="1.6" strokeLinecap="round" />
          {/* Stock clipboard & clock (right) */}
          <rect x="114" y="24" width="46" height="58" rx="6" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.6" />
          <path d="M124 40h26M124 50h22M124 60h16" stroke="var(--ink)" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="146" cy="70" r="11" fill="var(--sand)" stroke="var(--ink)" strokeWidth="1.6" />
          <path d="M146 65v5l3.5 2.5" fill="none" stroke="var(--ink)" strokeWidth="1.5" strokeLinecap="round" />
        </>
      );
    default:
      return null;
  }
}

export function ListeningSituationIllustration({ illustration }: { illustration: string }) {
  if (!isKnownSituationIllustrationId(illustration)) return null;
  return (
    <div className="listening-situation-visual" aria-hidden="true">
      <svg viewBox="0 0 180 104" width="180" height="104" role="presentation">
        {renderSituationScene(illustration)}
      </svg>
    </div>
  );
}
