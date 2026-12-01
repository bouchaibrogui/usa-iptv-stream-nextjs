import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        // Quality-meter theme: sky blue + navy, orange accent.
        ink: '#ffffff',
        card: '#ffffff',
        card2: '#f0f9ff',
        brand: { DEFAULT: '#0284c7', light: '#38bdf8', dark: '#0369a1' },
        sky: { DEFAULT: '#0ea5e9', light: '#38bdf8', dark: '#0369a1' },
        navy: { DEFAULT: '#0a1f3d', light: '#123a6b', deep: '#071831' },
        accent: '#ffa51f',
        electric: { DEFAULT: '#0284c7', light: '#38bdf8', dark: '#0369a1' },
      },
      fontFamily: {
        display: ['Sora', 'Inter', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
