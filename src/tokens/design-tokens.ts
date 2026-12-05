// Hearthstack Studio — Dual-Theme Architectural Design Tokens
// Single source of truth for Obsidian Workbench (dark) and Studio Blueprint Paper (light)

export type ThemeMode = 'dark' | 'light';

export const darkPalette = {
  surface: {
    desktop: '#0B0D12',
    panel: '#12151E',
    panelAlt: '#181C28',
    panelHover: '#1F2433',
    border: 'rgba(148, 163, 184, 0.14)',
    borderHover: 'rgba(148, 163, 184, 0.28)',
  },
  brand: {
    copper: '#F97316',
    copperGlow: 'rgba(249, 115, 22, 0.22)',
  },
  led: {
    cyan: '#60A5FA',
    cyanGlow: 'rgba(96, 165, 250, 0.24)',
    emerald: '#34D399',
    emeraldGlow: 'rgba(52, 211, 153, 0.24)',
    amber: '#FBBF24',
    amberGlow: 'rgba(251, 191, 36, 0.24)',
    violet: '#A78BFA',
    violetGlow: 'rgba(167, 139, 250, 0.24)',
  },
  text: {
    primary: '#F3F4F6',
    secondary: '#9CA3AF',
    muted: '#6B7280',
    inverse: '#0B0D12',
  },
} as const;

export const lightPalette = {
  surface: {
    desktop: '#F7F5F0',
    panel: '#FFFFFF',
    panelAlt: '#EFECE6',
    panelHover: '#E7E3DA',
    border: 'rgba(24, 26, 32, 0.12)',
    borderHover: 'rgba(24, 26, 32, 0.24)',
  },
  brand: {
    copper: '#EA580C',
    copperGlow: 'rgba(234, 88, 12, 0.18)',
  },
  led: {
    cyan: '#2563EB',
    cyanGlow: 'rgba(37, 99, 235, 0.18)',
    emerald: '#059669',
    emeraldGlow: 'rgba(5, 150, 105, 0.18)',
    amber: '#D97706',
    amberGlow: 'rgba(217, 119, 6, 0.18)',
    violet: '#7C3AED',
    violetGlow: 'rgba(124, 58, 237, 0.18)',
  },
  text: {
    primary: '#181A20',
    secondary: '#4B5563',
    muted: '#6B7280',
    inverse: '#FFFFFF',
  },
} as const;

export const colors = darkPalette;

export const typography = {
  fontFamily: {
    ui: "'Plus Jakarta Sans', 'Inter', system-ui, -apple-system, sans-serif",
    code: "'JetBrains Mono', 'Fira Code', 'Cascadia Code', monospace",
  },
  fontSize: {
    xs: '0.75rem',
    sm: '0.875rem',
    base: '1rem',
    lg: '1.125rem',
    xl: '1.25rem',
    '2xl': '1.5rem',
    '3xl': '1.875rem',
    '4xl': '2.25rem',
  },
  fontWeight: {
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
  },
  lineHeight: {
    tight: '1.25',
    normal: '1.5',
    relaxed: '1.75',
  },
} as const;

export const motion = {
  duration: {
    instant: 100,
    fast: 180,
    normal: 260,
    slow: 360,
  },
  easing: {
    default: [0.2, 0, 0, 1] as readonly number[],
    easeOut: [0, 0, 0.2, 1] as readonly number[],
    easeIn: [0.4, 0, 1, 1] as readonly number[],
    spring: { stiffness: 360, damping: 32 },
    springBouncy: { stiffness: 420, damping: 24 },
  },
} as const;

export const spacing = {
  xs: '0.25rem',
  sm: '0.5rem',
  md: '1rem',
  lg: '1.5rem',
  xl: '2rem',
  '2xl': '3rem',
  '3xl': '4rem',
} as const;

export const radius = {
  sm: '0.25rem',
  md: '0.375rem',
  lg: '0.5rem',
  xl: '0.625rem',
  full: '9999px',
} as const;

export const breakpoints = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1440,
} as const;

export const zIndex = {
  dock: 40,
  window: 50,
  windowActive: 51,
  modal: 60,
  toast: 70,
  statusBar: 80,
} as const;
