/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Manrope', 'ui-sans-serif', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
      colors: {
        reebelo: {
          bg: '#F9F9F9',
          dark: '#1F2323',
          banner: '#0B2123',
          teal: '#98F6FB',
          mint: '#92FAD5',
          cyan: '#92F7FA',
          crimson: '#E20A45',
          blush: '#FEF0F1',
          trust: '#00B67A',
          border: '#DCDCE6',
        },
      },
      boxShadow: {
        header: '0 4px 12px rgba(0, 0, 0, 0.06)',
        card: '0 2px 10px rgba(31, 35, 35, 0.04)',
      },
    },
  },
  plugins: [],
};
