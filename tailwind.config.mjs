/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        bncc: {
          dark: '#0a0e17',
          surface: '#121826',
          card: '#1a2234',
          border: '#2a344a',
          gold: '#f59e0b',
          'gold-light': '#fbbf24',
          'gold-dark': '#d97706',
          yellow: '#facc15',
          crimson: '#de1d2c',
          navy: '#1d2b6c',
          sky: '#00a3e0',
        },
        army: {
          base: '#de1d2c',
          accent: '#ef4444',
          dark: '#991b1b',
          bg: 'rgba(222, 29, 44, 0.15)',
          border: '#ef4444',
          glow: 'rgba(239, 68, 68, 0.25)',
        },
        navy: {
          base: '#1d2b6c',
          accent: '#3b82f6',
          dark: '#172554',
          bg: 'rgba(29, 43, 108, 0.25)',
          border: '#3b82f6',
          glow: 'rgba(59, 130, 246, 0.25)',
        },
        air: {
          base: '#00a3e0',
          accent: '#38bdf8',
          dark: '#075985',
          bg: 'rgba(0, 163, 224, 0.18)',
          border: '#38bdf8',
          glow: 'rgba(56, 189, 248, 0.25)',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Outfit', 'Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
