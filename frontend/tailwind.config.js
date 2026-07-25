/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        duo: {
          green: '#58cc02',
          'green-dark': '#46a302',
          'green-light': '#d7ffb8',
          blue: '#1cb0f6',
          'blue-dark': '#1899d6',
          'blue-light': '#ddf4ff',
          charcoal: '#4b4b4b',
          pencil: '#777777',
          faded: '#afafaf',
          border: '#e5e5e5',
          red: '#ff4b4b',
          'red-dark': '#ea2b2b',
          'red-light': '#ffdfe0',
          yellow: '#ffc800',
          'yellow-dark': '#e5b200',
          night: '#000437',
          paper: '#ffffff',
        },
      },
      fontFamily: {
        sans: ['Nunito', 'ui-sans-serif', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Nunito', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '16px',
        '3xl': '20px',
        '4xl': '24px',
      },
      animation: {
        'bounce-subtle': 'bounceSubtle 2s infinite',
        shake: 'shake 400ms ease-out',
        'correct-pulse': 'correctPulse 400ms ease-out',
      },
      keyframes: {
        bounceSubtle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-4px)' },
        },
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '20%': { transform: 'translateX(-8px)' },
          '40%': { transform: 'translateX(8px)' },
          '60%': { transform: 'translateX(-4px)' },
          '80%': { transform: 'translateX(4px)' },
        },
        correctPulse: {
          '0%': { transform: 'scale(1)', boxShadow: '0 0 0 0 rgba(88, 204, 2, 0.4)' },
          '50%': { transform: 'scale(1.02)', boxShadow: '0 0 0 12px rgba(88, 204, 2, 0)' },
          '100%': { transform: 'scale(1)', boxShadow: '0 0 0 0 rgba(88, 204, 2, 0)' },
        },
      },
    },
  },
  plugins: [],
};
