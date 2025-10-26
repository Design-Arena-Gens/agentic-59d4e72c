import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FDFBF7',
          100: '#FAF6EE',
          200: '#F5EDD9',
          300: '#F0E4C4',
          400: '#EBDBB0',
          500: '#E6D2A0',
          600: '#D4B87D',
          700: '#C29E5A',
          800: '#9A7D47',
          900: '#725D35',
        },
        brown: {
          50: '#F5F3F0',
          100: '#E8E3DC',
          200: '#D1C7B9',
          300: '#BAAB96',
          400: '#9D8A6F',
          500: '#8B7355',
          600: '#6F5C44',
          700: '#5A4A37',
          800: '#453829',
          900: '#30261C',
        },
      },
    },
  },
  plugins: [],
}
export default config
