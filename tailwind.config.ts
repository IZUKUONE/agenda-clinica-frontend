import type { Config } from 'tailwindcss';
const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#235e3f', dark: '#1a4a31', light: '#c0e6d0', soft: '#e6f4ec',
          bg: '#f6f9f7', ink: '#16302a', muted: '#4b6358', line: '#cfdad4',
        },
      },
    },
  },
  plugins: [],
};
export default config;
