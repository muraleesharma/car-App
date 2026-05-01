import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        card: 'var(--card)',
        muted: 'var(--muted)',
        border: 'var(--border)',
        accent: 'var(--accent)',
        'accent-soft': 'var(--accent-soft)'
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(255,255,255,0.06), 0 10px 30px rgba(0,0,0,0.4), 0 0 24px rgba(220,38,38,0.25)'
      },
      backgroundImage: {
        'radial-metal': 'radial-gradient(circle at 20% 20%, rgba(220,38,38,0.2), transparent 35%), radial-gradient(circle at 80% 0%, rgba(255,255,255,0.08), transparent 40%)'
      }
    }
  },
  plugins: []
};

export default config;
