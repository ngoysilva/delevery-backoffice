import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#3F66E0',
          50: '#EEF2FE',
          100: '#DDE5FD',
          200: '#BBCBFB',
          300: '#99B1F9',
          400: '#7797F7',
          500: '#3F66E0',
          600: '#2E4DAA',
          700: '#243A85',
          800: '#1A2860',
          900: '#10153B',
        },
      },
    },
  },
  plugins: [],
};

export default config;
