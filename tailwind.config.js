/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        surface: {
          desktop: 'rgb(var(--surface-desktop) / <alpha-value>)',
          panel: 'rgb(var(--surface-panel) / <alpha-value>)',
          'panel-alt': 'rgb(var(--surface-panel-alt) / <alpha-value>)',
          'panel-hover': 'rgb(var(--surface-panel-hover) / <alpha-value>)',
          border: 'var(--surface-border)',
          'border-hover': 'var(--surface-border-hover)',
        },
        brand: {
          copper: 'rgb(var(--brand-copper) / <alpha-value>)',
          'copper-glow': 'var(--brand-copper-glow)',
        },
        led: {
          cyan: 'rgb(var(--led-cyan) / <alpha-value>)',
          'cyan-glow': 'var(--led-cyan-glow)',
          emerald: 'rgb(var(--led-emerald) / <alpha-value>)',
          'emerald-glow': 'var(--led-emerald-glow)',
          amber: 'rgb(var(--led-amber) / <alpha-value>)',
          'amber-glow': 'var(--led-amber-glow)',
          violet: 'rgb(var(--led-violet) / <alpha-value>)',
          'violet-glow': 'var(--led-violet-glow)',
        },
        text: {
          primary: 'rgb(var(--text-primary) / <alpha-value>)',
          secondary: 'rgb(var(--text-secondary) / <alpha-value>)',
          muted: 'rgb(var(--text-muted) / <alpha-value>)',
          inverse: 'rgb(var(--text-inverse) / <alpha-value>)',
        },
      },
      fontFamily: {
        ui: ["'Plus Jakarta Sans'", "'Inter'", 'system-ui', '-apple-system', 'sans-serif'],
        code: ["'JetBrains Mono'", "'Fira Code'", "'Cascadia Code'", 'monospace'],
      },
      borderRadius: {
        sm: '0.25rem',
        md: '0.375rem',
        lg: '0.5rem',
        xl: '0.625rem',
        '2xl': '0.75rem',
      },
      zIndex: {
        dock: '40',
        window: '50',
        'window-active': '51',
        modal: '60',
        toast: '70',
        'status-bar': '80',
      },
      transitionDuration: {
        instant: '100ms',
        fast: '180ms',
        normal: '260ms',
        slow: '360ms',
      },
    },
  },
  plugins: [],
};
