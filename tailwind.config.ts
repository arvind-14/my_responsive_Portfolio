import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        head: ['var(--font-head)', 'sans-serif'],
        body: ['var(--font-body)', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      colors: {
        ink:    '#06060a',
        'ink-2':'#0d0d14',
        'ink-3':'#13131c',
        surface:'#1a1a26',
        volt:   '#c8ff00',
        bright: '#f0f0f8',
      },
      screens: {
        xs: '400px',
      },
    },
  },
  plugins: [],
}
export default config
