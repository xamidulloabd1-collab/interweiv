import type { Config } from 'tailwindcss';

const token = (name: string) => `rgb(var(--${name}-rgb) / <alpha-value>)`;

const config: Config = {
  darkMode: 'class',
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: token('bg'),
        background: token('bg'),
        surface: token('surface'),
        'surface-2': token('surface-2'),
        muted: token('surface-2'),
        border: token('border'),
        primary: token('primary'),
        'primary-hover': token('primary-hover'),
        secondary: token('secondary'),
        accent: token('accent'),
        success: token('success'),
        warning: token('warning'),
        danger: token('danger'),
        'text-primary': token('text-primary'),
        'text-secondary': token('text-secondary'),
        'text-muted': token('text-muted'),
        foreground: token('text-primary'),
        'foreground-secondary': token('text-secondary'),
        'foreground-muted': token('text-muted')
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace']
      }
    }
  },
  plugins: []
};

export default config;
