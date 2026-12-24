/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        parchment: {
          50:  '#fdfbf7',
          100: '#f7f2e7', // vintage paper
          200: '#eee3cf',
          300: '#e0cea8',
          400: '#cdb37e',
          500: '#b89858',
          600: '#9b7b3e',
          700: '#7d612f',
          800: '#4e3b1c',
          900: '#1c150a', // deep ink black
        },
      },
      fontFamily: {
        gothic: ['"Playfair Display"', 'Georgia', 'serif'],
        prophet: ['Inter', 'system-ui', 'sans-serif'],
        serif:   ['"Playfair Display"', 'Georgia', 'serif'],
        mono:    ['"IBM Plex Mono"', 'monospace'],
        sans:    ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'prophet':      '4px 4px 0px #1c150a',
        'prophet-lg':   '8px 8px 0px #1c150a',
        'prophet-dark': '4px 4px 0px #eee3cf',
        'picture-frame':'inset 0 0 15px rgba(0,0,0,0.4), 0 4px 20px rgba(0,0,0,0.3)',
      },
      animation: {
        'marquee-left':  'marqueeLeft 25s linear infinite',
        'marquee-right': 'marqueeRight 25s linear infinite',
        'marquee-fast':  'marqueeLeft 15s linear infinite',
        'portrait-move': 'magicalPortrait 8s ease-in-out infinite',
        'magic-pulse':   'magicPulse 3s ease-in-out infinite',
        'paper-flicker': 'paperFlicker 0.15s infinite',
        'float-slow':    'float 6s ease-in-out infinite',
      },
      keyframes: {
        marqueeLeft: {
          '0%':   { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        marqueeRight: {
          '0%':   { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0%)' },
        },
        magicalPortrait: {
          '0%, 100%': { transform: 'scale(1) rotate(0deg) translateY(0px)', filter: 'brightness(1) contrast(1)' },
          '25%':      { transform: 'scale(1.03) rotate(0.8deg) translateY(-3px)', filter: 'brightness(1.05) contrast(1.08)' },
          '50%':      { transform: 'scale(1.01) rotate(-0.5deg) translateY(2px)', filter: 'brightness(0.97) contrast(1.02)' },
          '75%':      { transform: 'scale(1.04) rotate(0.4deg) translateY(-2px)', filter: 'brightness(1.03) contrast(1.05)' },
        },
        magicPulse: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%':      { opacity: '0.85', transform: 'scale(1.02)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
}
