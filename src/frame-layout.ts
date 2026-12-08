import type { CSSProperties } from 'react';

export function useFrameLayout(count: number): {
  columns: number;
  scrollable: boolean;
  style: CSSProperties;
  'data-columns': number;
} {
  const columns = Math.max(1, Math.min(count || 1, 4));
  const scrollable = count > 4;
  return {
    columns,
    scrollable,
    'data-columns': columns,
    style: { ['--frame-columns' as string]: String(columns) },
  };
}
