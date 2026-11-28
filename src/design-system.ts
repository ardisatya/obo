/** Airy Focus: the shared source for application chrome and the scriptless EPUB frame. */
export const fontFamilies = {
  ui: "'Plus Jakarta Sans', 'Segoe UI', sans-serif",
  japanese: "'Noto Serif JP', 'Yu Mincho', serif",
} as const;

export const themes = {
  light: {
    canvas: '#F3F5F7', surface: '#FFFFFF', 'surface-subtle': '#F2F4F6',
    ink: '#202124', muted: '#5F6873', border: '#E3E8EC',
    mint: '#D9F8EB', 'mint-ink': '#246B52', sky: '#DDEEFF', sand: '#FFF1D6', focus: '#24765A',
    action: '#202124', 'action-ink': '#FFFFFF', 'action-hover': '#383C40',
    danger: '#B33D43', 'danger-soft': '#FCEBEC', scrim: '#17232D55',
    'scroll-thumb': '#B9C7CB', 'reader-bg': '#FFFFFF', 'reader-ink': '#202124',
    'reader-selection': '#CCF4DE', 'shadow-surface': '0 12px 36px #253D5010',
    'shadow-popover': '0 12px 32px #253D5024',
  },
  dark: {
    canvas: '#171C22', surface: '#232A32', 'surface-subtle': '#2D353E',
    ink: '#F0F4F7', muted: '#B2BEC8', border: '#3C4650',
    mint: '#244C41', 'mint-ink': '#BDEFD5', sky: '#243F54', sand: '#4B3D27', focus: '#8CDCB6',
    action: '#EAF2F4', 'action-ink': '#20272E', 'action-hover': '#CDE8DD',
    danger: '#FFADB3', 'danger-soft': '#482D35', scrim: '#080D16A6',
    'scroll-thumb': '#62737E', 'reader-bg': '#232A32', 'reader-ink': '#F0F4F7',
    'reader-selection': '#244C41', 'shadow-surface': '0 12px 36px #00000024',
    'shadow-popover': '0 16px 36px #00000055',
  },
} as const;

const foundation = {
  'font-ui': fontFamilies.ui, 'font-japanese': fontFamilies.japanese,
  'text-xs': '12px', 'text-sm': '13px', 'text-base': '14px', 'text-lg': '16px',
  'text-title': '24px', 'text-heading': '32px',
  'radius-control': '14px', 'radius-popover': '22px', 'radius-toolbar': '24px',
  'radius-panel': '32px', 'radius-pill': '999px',
  'space-1': '4px', 'space-2': '8px', 'space-3': '12px', 'space-4': '16px',
  'space-5': '20px', 'space-6': '24px', 'space-8': '32px', 'space-10': '40px',
  'duration-fast': '180ms', 'ease-out': 'cubic-bezier(.16, 1, .3, 1)',
  'duration-fluid': '240ms', 'ease-fluid': 'cubic-bezier(.22, 1, .36, 1)',
  'duration-ambient': '520ms',
} as const;
const declarations = (tokens: Record<string, string>) => Object.entries(tokens).map(([key, value]) => `--${key}:${value}`).join(';');
export const designSystemCss = `:root{${declarations(foundation)};${declarations(themes.light)}}:root[data-theme="dark"]{${declarations(themes.dark)}}`;
