/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      colors: {
        navy: {
          50: '#f0f4fa',
          100: '#dce6f3',
          200: '#bccfe7',
          300: '#8fadd6',
          400: '#5c85bf',
          500: '#3a66a8',
          600: '#2b5090',
          700: '#244074',
          800: '#1f3a5f',
          900: '#1d3350',
          950: '#141f33',
        },
        plum: {
          50: '#f6f4fb',
          100: '#ede8f7',
          200: '#dcd3ef',
          300: '#c2b1e2',
          400: '#a486cf',
          500: '#8a63bb',
          600: '#7a4ca8',
          700: '#6a3e8c',
          800: '#593471',
          900: '#3f2650',
        },
      },
      boxShadow: {
        card: '0 1px 2px rgba(20, 31, 51, 0.05), 0 4px 16px rgba(20, 31, 51, 0.06)',
        'card-hover': '0 2px 4px rgba(20, 31, 51, 0.06), 0 10px 28px rgba(20, 31, 51, 0.10)',
      },
    },
  },
  plugins: [],
};
