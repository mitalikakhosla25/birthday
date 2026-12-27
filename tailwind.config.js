/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        sage: {
          50: '#F5F7F0',
          100: '#E8EDE0',
          200: '#D4DFC5',
          300: '#B8CA9F',
          400: '#9BB17E',
          500: '#7D9560',
          600: '#627649',
        },
        cream: {
          50: '#FFFCF6',
          100: '#FBF6EC',
          200: '#F3EADB',
          300: '#E7DAC3',
        },
        kraft: {
          100: '#EEDDC9',
          200: '#DCBE9B',
          300: '#C59A72',
          400: '#AB7B53',
          500: '#94623C',
          600: '#7A4E2E',
          700: '#5D3A21',
        },
        cocoa: {
          700: '#6E503B',
          800: '#523B2B',
          900: '#3D2A1E',
        },
        peach: {
          100: '#FAEDE8',
          200: '#F2D5C8',
          300: '#E8B3A0',
          400: '#DA8F78',
          500: '#C46F59',
        },
        butter: {
          200: '#F8EAC0',
          300: '#F0D78C',
          400: '#E5BF59',
        },
      },
      fontFamily: {
        serif: ['"Fraunces"', 'Georgia', 'serif'],
        hand: ['"Caveat"', 'cursive'],
        note: ['"Patrick Hand"', 'cursive'],
        body: ['"Quicksand"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        paper: '0 10px 28px -8px rgba(75, 54, 38, 0.16), 0 2px 6px rgba(75, 54, 38, 0.08)',
        polaroid: '0 14px 30px -10px rgba(61, 42, 30, 0.24), 0 4px 10px rgba(61, 42, 30, 0.08)',
        sticker: '0 6px 14px -4px rgba(61, 42, 30, 0.22)',
      },
    },
  },
  plugins: [],
};
