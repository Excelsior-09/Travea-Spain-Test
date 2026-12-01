import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        olive: {
          DEFAULT: '#344438',
          hover: '#29362C',
          dark: '#1F2922',
          light: '#425748',
        },
        ivory: {
          DEFAULT: '#F7F2E9',
          tint: '#FBF8F2',
          dark: '#EAE1D2',
        },
        sage: {
          DEFAULT: '#DDE5D6',
          hover: '#CBD7C2',
          light: '#EEF3EA',
          border: '#C4D2BB',
        },
        peach: {
          DEFAULT: '#E8CFC2',
          light: '#F5E8E0',
          dark: '#D4B4A2',
        },
        charcoal: {
          DEFAULT: '#25241F',
          muted: '#5A584F',
          light: '#828076',
        },
        borderLight: '#E3DACD',
      },
      fontFamily: {
        serif: ['var(--font-serif)', 'DM Serif Display', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'Manrope', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 20px -2px rgba(37, 36, 31, 0.05)',
        elevated: '0 16px 36px -6px rgba(37, 36, 31, 0.08), 0 4px 12px -2px rgba(37, 36, 31, 0.03)',
        highlight: '0 0 0 2px #344438, 0 8px 24px -4px rgba(52, 68, 56, 0.15)',
        subtle: '0 2px 8px 0 rgba(37, 36, 31, 0.04)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
    },
  },
  plugins: [],
};

export default config;
