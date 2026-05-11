import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-display)', 'serif'],
        body: ['var(--font-body)', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      colors: {
        void: '#050508',
        obsidian: '#0a0a0f',
        graphite: '#111118',
        surface: '#16161e',
        'surface-2': '#1c1c26',
        border: '#ffffff0f',
        'border-bright': '#ffffff1a',
        muted: '#ffffff33',
        subtle: '#ffffff66',
        primary: '#e2e2f0',
        accent: '#7b6ef6',
        'accent-2': '#4facfe',
        'accent-glow': '#7b6ef640',
        neon: '#00f5d4',
        electric: '#4facfe',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-mesh': 'radial-gradient(at 40% 20%, #7b6ef620 0px, transparent 50%), radial-gradient(at 80% 0%, #4facfe15 0px, transparent 50%), radial-gradient(at 0% 50%, #00f5d410 0px, transparent 50%)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
        'spin-slow': 'spin 8s linear infinite',
        'drift': 'drift 20s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.05)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        drift: {
          '0%': { transform: 'translateX(-100px) translateY(0)' },
          '100%': { transform: 'translateX(calc(100vw + 100px)) translateY(-200px)' },
        },
      },
      screens: {
        'xs': '380px',
      },
    },
  },
  plugins: [],
}

export default config
