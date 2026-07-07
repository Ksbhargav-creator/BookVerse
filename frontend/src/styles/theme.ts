// ============================================================
// BookVerse — Design System Tokens
// ============================================================

export const theme = {
  colors: {
    primary: {
      50: '#f0f7f4',
      100: '#d9ede6',
      200: '#b3dccf',
      300: '#80c4b0',
      400: '#4da88e',
      500: '#1F4D3A', // brand primary
      600: '#1a4132',
      700: '#143329',
      800: '#0e2620',
      900: '#071a16',
    },
    accent: {
      50: '#fef9ec',
      100: '#fdf0ca',
      200: '#fbe099',
      300: '#f8ca5f',
      400: '#E8A317', // brand accent
      500: '#d4920f',
      600: '#b47a09',
      700: '#8f5f07',
      800: '#6a4605',
      900: '#452d03',
    },
    background: '#FAF8F4',
    card: '#FFFFFF',
    text: {
      primary: '#222831',
      secondary: '#5a6475',
      muted: '#9aa3af',
    },
    border: {
      light: '#e8e3db',
      medium: '#d1c9be',
    },
    success: '#16a34a',
    error: '#dc2626',
    warning: '#d97706',
  },
  fonts: {
    sans: '"Inter", system-ui, -apple-system, sans-serif',
    serif: '"Lora", Georgia, serif',
    mono: '"JetBrains Mono", "Fira Code", monospace',
  },
  shadows: {
    card: '0 1px 3px 0 rgba(0, 0, 0, 0.06), 0 1px 2px 0 rgba(0, 0, 0, 0.04)',
    cardHover: '0 10px 25px -5px rgba(0, 0, 0, 0.10), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
    button: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    modal: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
  },
  borderRadius: {
    sm: '0.375rem',
    md: '0.5rem',
    lg: '0.75rem',
    xl: '1rem',
    '2xl': '1.25rem',
    full: '9999px',
  },
  transitions: {
    fast: '150ms ease',
    base: '200ms ease',
    slow: '300ms ease',
    spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
  },
} as const;

export type Theme = typeof theme;
