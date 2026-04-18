/** @type {import('tailwindcss').Config} */
module.exports = {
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
        ink: {
          DEFAULT: '#0f0e0d',
          soft: '#2a2825',
          muted: '#6b6660',
          faint: '#a8a39d',
        },
        paper: {
          DEFAULT: '#faf8f5',
          warm: '#f2ede6',
          card: '#ffffff',
        },
        priority: {
          low: '#4ade80',
          medium: '#fb923c',
          high: '#f43f5e',
        },
        accent: '#c8a96e',
      },
      boxShadow: {
        card: '0 1px 3px rgba(15,14,13,0.06), 0 4px 16px rgba(15,14,13,0.08)',
        'card-hover': '0 4px 8px rgba(15,14,13,0.08), 0 12px 32px rgba(15,14,13,0.12)',
        modal: '0 8px 32px rgba(15,14,13,0.18)',
      },
    },
  },
  plugins: [],
};
