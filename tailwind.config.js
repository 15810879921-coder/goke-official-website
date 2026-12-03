/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        canopy: {
          950: '#070F0B',
          900: '#0B1610',
          850: '#102018',
          800: '#162A20',
          700: '#213B2D',
        },
        goke: {
          300: '#B5DF5E',
          400: '#9ECC48',
          500: '#8CB241',
          600: '#71962B',
          700: '#55731E',
        },
        mineral: {
          50: '#F7F8F5',
          100: '#EFEFE9',
          200: '#E2E4DC',
          300: '#CDD2C5',
          400: '#9AA395',
          500: '#677367',
          600: '#49544A',
          700: '#2D372F',
          900: '#131B16',
        },
      },
      fontFamily: {
        display: ['"Archivo"', '"Noto Sans SC"', 'system-ui', 'sans-serif'],
        sans: ['"Manrope"', '"Noto Sans SC"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      borderRadius: {
        card: '14px',
      },
      maxWidth: {
        '8xl': '1400px',
      },
    },
  },
  plugins: [],
}
