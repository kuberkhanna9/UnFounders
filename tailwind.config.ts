import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        black: '#0a0a0a',
        orange: {
          50: '#fff8f0',
          100: '#ffeee0',
          200: '#ffd9c6',
          300: '#ffb8a3',
          400: '#ff6a00',
          500: '#ff6a00',
          600: '#ff3c00',
          700: '#e63900',
          800: '#b82e00',
          900: '#922600',
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
};

export default config;
