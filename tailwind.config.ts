import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  future: { hoverOnlyWhenSupported: true },
  theme: {
    extend: {
      colors: {
        noite: '#0E1611', // carvão esverdeado (base)
        mata: '#172A1F', // verde-floresta profundo
        musgo: '#24402F',
        osso: '#F1EEE4', // off-white quebrado
        nevoa: '#B4BFAF', // texto secundário no escuro
        casca: '#55604F', // texto secundário no claro
        brasa: '#E8A23D', // âmbar fogueira (destaque)
        faisca: '#F6B95A',
      },
      fontFamily: {
        titulo: ['"Young Serif"', 'Georgia', 'serif'],
        corpo: ['"Figtree Variable"', 'system-ui', 'sans-serif'],
      },
      maxWidth: { pagina: '80rem' },
      transitionTimingFunction: { saida: 'cubic-bezier(0.23, 1, 0.32, 1)' },
    },
  },
  plugins: [],
} satisfies Config;
